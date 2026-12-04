import SwiftUI
import UserNotifications
import GoogleSignIn
import BackgroundTasks

@main
struct RemainFaithfulApp: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) var appDelegate
    @AppStorage("hasCompletedOnboarding") private var hasCompletedOnboarding = false
    @StateObject private var appState  = AppState.shared
    @StateObject private var authState = AuthState.shared

    init() {
        // Read this before anything else. A later step can clear the flag in
        // debug builds, and the update prompt needs the value from this launch.
        let finishedSetup = UserDefaults.standard.bool(forKey: "hasCompletedOnboarding")
        ProtectionSetupPrompt.onboardedAtLaunch = finishedSetup
        // Invalidate expired tokens. Keychain persists across app reinstalls on
        // iOS, so a stale token would otherwise skip onboarding. If the JWT is
        // present and past its expiry date, clear the session so the person signs in again.
        if let expiry = AuthState.shared.tokenExpiresAt, expiry < Date() {
            AuthState.shared.clearSession()
        }
        CoachStore.applyUpdateDefaults(onboardingCompleteAtLaunch: finishedSetup)
        // Release builds keep hasCompletedOnboarding. People updating from 1.0
        // sign in on LoginView, and the same account comes back.
        #if DEBUG
        if AuthState.shared.currentUser == nil && !AuthState.shared.isAuthenticated {
            UserDefaults.standard.removeObject(forKey: "hasCompletedOnboarding")
        }
        #endif
    }

    // In DEBUG builds, `xcrun simctl spawn <id> defaults write com.remainfaithful.app
    // debugShowDashboard -bool true` bypasses auth so the Dashboard can be tested
    // in the simulator without a running backend.
    private var showDashboard: Bool {
        guard !authState.isAuthenticated else { return true }
        #if DEBUG
        if appState.isDemoMode { return true }
        return UserDefaults.standard.bool(forKey: "debugShowDashboard")
        #else
        return false
        #endif
    }

    // Compile-time zero cost in release; lets UI tests force a clean onboarding screen.
    private var isUITestReset: Bool {
        #if DEBUG
        return CommandLine.arguments.contains("-UITestReset")
        #else
        return false
        #endif
    }

    @Environment(\.scenePhase) private var scenePhase
    @StateObject private var fcManager = FamilyControlsManager.shared

    var body: some Scene {
        WindowGroup {
            let entry = isUITestReset || !showDashboard
            RFLaunchHost(enabled: entry, skipsIntro: isUITestReset || !entry) {
                Group {
                    if isUITestReset {
                        OnboardingView(isLaunchTarget: true)
                    } else if showDashboard {
                        ContentView()
                    } else if hasCompletedOnboarding || authState.currentUser != nil {
                        LoginView(isLaunchTarget: true)
                    } else {
                        OnboardingView(isLaunchTarget: true)
                    }
                }
            }
            .environmentObject(appState)
            .environmentObject(authState)
            .task {
                APIClient.shared.publishSharedConfig()
                try? await APIClient.shared.refreshTokenIfNeeded()
                await ProtectionAlerts.flush()
                await sendMonitoringHeartbeat()
                await sendPhoneSignals()
                FamilyControlsManager.shared.noteRevocationIfNeeded()
                // Drain any events queued by the broadcast extension while the app was closed.
                await EventProcessor.shared.processPendingEvents()
                if AuthState.shared.isAuthenticated {
                    // Refresh stored user from API so createdAt is always current
                    // (stale Keychain snapshots may predate the createdAt field).
                    await AuthState.shared.refreshFromAPI()
                    NotificationService.shared.ensureRegisteredIfAuthorized()
                    await PartnerPINManager.shared.refreshStatus()
                }
                // Re-sync app lockout shield in case broadcast state changed while
                // the app was closed (Darwin notification would have been missed).
                AppLockoutManager.shared.syncShieldState()
                AppState.shared.presentBlockedOpenIfNeeded()
                CoachScheduler.evaluate()
            }
            .onOpenURL { url in
                guard url.scheme == "remainfaithful" else { return }
                if url.host == "blocked-open" {
                    AppState.shared.presentBlockedOpenIfNeeded()
                } else                 if url.host == "check-in" {
                    AppState.shared.presentCheckIn()
                } else if url.host == "coach" {
                    AppState.shared.presentCoachCheckIn()
                }
            }
            .onChange(of: scenePhase) { _, newPhase in
                if newPhase == .background {
                    Task { await sendMonitoringHeartbeat() }
                }
                if newPhase == .active {
                    AppState.shared.presentBlockedOpenIfNeeded()
                    CoachScheduler.evaluate()
                }
                guard newPhase == .active, AuthState.shared.isAuthenticated else { return }
                Task {
                    try? await APIClient.shared.refreshTokenIfNeeded()
                    await ProtectionAlerts.flush()
                    await sendMonitoringHeartbeat()
                    await sendPhoneSignals()
                    await APIClient.shared.refreshDomainBlocklist()
                }
                NotificationService.shared.ensureRegisteredIfAuthorized()
                // Re-sync lockout shield — catches the case where the broadcast ended
                // while the app was in the background and the Darwin notification was
                // delivered but the shield couldn't be applied (main app suspended).
                AppLockoutManager.shared.syncShieldState()
            }
            // Detect FamilyControls authorization revocation and notify the partner.
            .onChange(of: authState.isAuthenticated) { _, signedIn in
                if signedIn {
                    NotificationService.shared.ensureRegisteredIfAuthorized()
                    FamilyControlsManager.shared.noteRevocationIfNeeded()
                    Task {
                        await sendPhoneSignals()
                        await APIClient.shared.refreshDomainBlocklist()
                    }
                }
            }
            .onChange(of: fcManager.authorizationStatus) { oldStatus, newStatus in
                guard oldStatus.isMonitoringAllowed, !newStatus.isMonitoringAllowed else { return }
                ActivitySelectionManager.shared.clearShielding()
                FamilyControlsManager.shared.noteRevocationIfNeeded()
            }
        }
    }

    /// Heartbeat from the main app only. The payload is the word "monitoring" and carries no usage data.
    private func sendMonitoringHeartbeat() async {
        let mgr = ActivitySelectionManager.shared
        guard mgr.isMonitoringEnabled || mgr.isShieldingEnabled || AppLockoutManager.shared.isEnabled else { return }
        guard APIClient.shared.isAuthenticated else { return }
        try? await APIClient.shared.heartbeat(screen: "monitoring")
    }

    private func sendPhoneSignals() async {
        guard APIClient.shared.isAuthenticated else { return }
        let mgr = ActivitySelectionManager.shared
        let count = mgr.selection.applicationTokens.count + mgr.selection.categoryTokens.count
        let granted = FamilyControlsManager.shared.authorizationStatus.isMonitoringAllowed
        let userID = AuthState.shared.currentUser?.id ?? 0
        await APIClient.shared.sendPhoneSignals(
            screenTimeGranted: granted,
            monitoredAppCount: count,
            supportTaps: PhoneSignals.supportTaps(userID: userID)
        )
    }
}

// MARK: - App Delegate

final class AppDelegate: NSObject, UIApplicationDelegate, UNUserNotificationCenterDelegate {

    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]?
    ) -> Bool {
        #if DEBUG
        if CommandLine.arguments.contains("-UITestReset") {
            UserDefaults.standard.removePersistentDomain(forName: Bundle.main.bundleIdentifier!)
            KeychainHelper.shared.delete("authToken")
            KeychainHelper.shared.delete("currentUser")
        }
        #endif
        UNUserNotificationCenter.current().delegate = self
        configureGoogleSignIn()
        BGTaskScheduler.shared.register(
            forTaskWithIdentifier: "com.remainfaithful.app.fetch",
            using: nil
        ) { [weak self] task in
            NotificationService.shared.performBackgroundFetch { result in
                task.setTaskCompleted(success: result != .failed)
            }
            self?.scheduleBackgroundFetch()
        }
        scheduleBackgroundFetch()
        if let payload = launchOptions?[.remoteNotification] as? [AnyHashable: Any] {
            handlePayload(payload)
        }
        return true
    }

    private func scheduleBackgroundFetch() {
        let request = BGAppRefreshTaskRequest(identifier: "com.remainfaithful.app.fetch")
        request.earliestBeginDate = Date(timeIntervalSinceNow: 15 * 60)
        try? BGTaskScheduler.shared.submit(request)
    }

    private func configureGoogleSignIn() {
        guard GIDSignIn.sharedInstance.configuration == nil else { return }
        if let path = Bundle.main.path(forResource: "GoogleService-Info", ofType: "plist"),
           let plist = NSDictionary(contentsOfFile: path),
           let clientID = plist["CLIENT_ID"] as? String {
            GIDSignIn.sharedInstance.configuration = GIDConfiguration(clientID: clientID)
        }
    }

    // MARK: - Google Sign In URL handling

    func application(
        _ app: UIApplication,
        open url: URL,
        options: [UIApplication.OpenURLOptionsKey: Any] = [:]
    ) -> Bool {
        GIDSignIn.sharedInstance.handle(url)
    }

    // MARK: - Remote notification registration

    func application(
        _ application: UIApplication,
        didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data
    ) {
        NotificationService.shared.handleDeviceToken(deviceToken)
    }

    func application(
        _ application: UIApplication,
        didFailToRegisterForRemoteNotificationsWithError error: Error
    ) {
        print("[APNs] didFailToRegisterForRemoteNotifications: \(error)")
    }

    // MARK: - UNUserNotificationCenterDelegate

    /// Intercept foreground notifications.
    /// CONTENT_FLAGGED → show our own in-app banner; all others → system banner.
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        let userInfo = notification.request.content.userInfo
        let type = userInfo["notification_type"] as? String

        if type == NotificationType.contentFlagged {
            let senderName = userInfo["sender_name"] as? String ?? "Your partner"
            let category   = userInfo["category"]    as? String ?? "content"
            let event      = ActivityEvent.from(notificationPayload: userInfo)
            AppState.shared.showPartnerAlert(senderName: senderName,
                                             category: category,
                                             event: event)
            completionHandler([.sound])
        } else {
            completionHandler([.banner, .sound, .badge])
        }
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        NotificationService.shared.handleTap(response)
        completionHandler()
    }

    // MARK: - Private

    private func handlePayload(_ payload: [AnyHashable: Any]) {
        let type = payload["notification_type"] as? String ?? ""
        switch type {
        case NotificationType.contentFlagged:
            if let event = ActivityEvent.from(notificationPayload: payload) {
                AppState.shared.navigate(to: .alertDetail(event))
            }
        case NotificationType.panicAlert:
            AppState.shared.navigate(to: .panicView)
        default:
            break
        }
    }
}
