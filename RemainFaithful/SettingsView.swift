import SwiftUI
import StoreKit
import FamilyControls

// MARK: - SettingsView

struct SettingsView: View {
    @AppStorage("hasCompletedOnboarding") private var hasCompletedOnboarding = false
    @AppStorage("userName")             private var userName             = ""
    @AppStorage("userEmail")            private var userEmail            = ""

    @EnvironmentObject private var appState: AppState
    @Environment(\.openURL)       private var openURL
    @Environment(\.requestReview) private var requestReview
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @ObservedObject private var tour = TourController.shared

    @ObservedObject private var auth           = AuthState.shared
    @ObservedObject private var fcManager      = FamilyControlsManager.shared
    @ObservedObject private var lockoutManager = AppLockoutManager.shared
    @ObservedObject private var pinManager     = PartnerPINManager.shared
    @ObservedObject private var selection      = ActivitySelectionManager.shared

    @State private var showScreenTime       = false
    @State private var showCovenant         = false
    @State private var showActivityLog      = false
    @State private var showLeaveConfirm     = false
    @State private var showDeleteConfirm    = false
    @State private var showManagePartners   = false
    @State private var showManageGroups     = false
    @State private var showHowItWorks       = false
    @State private var showFeedback         = false
    @State private var showEditProfile      = false
    @State private var actionError: String?
    // PIN gate — shared across all gated actions in this view.
    @State private var showPINGate          = false
    @State private var pendingGatedAction:  (() -> Void)? = nil
    @State private var showSignOutConfirm   = false
    @State private var showDeepScanConsent  = false
    @State private var showCheckIn          = false
    @State private var showFutureSelf       = false
    @State private var coachOn              = false
    @State private var partnerCheckInsOn    = false
    @State private var awayOn               = false
    @State private var lateStartHour        = CoachEngine.defaultLateStart
    @State private var lateEndHour          = CoachEngine.defaultLateEnd
    @State private var writingHelperOn      = false

    private var initials: String {
        let parts = userName.components(separatedBy: " ").filter { !$0.isEmpty }
        let f = parts.first.flatMap(\.first).map(String.init) ?? ""
        let l = parts.count > 1 ? (parts.last.flatMap(\.first).map(String.init) ?? "") : ""
        return (f + l).uppercased()
    }

    var body: some View {
        ZStack {
            Color.rfNavy.ignoresSafeArea()

            ScrollViewReader { proxy in
            ScrollView(showsIndicators: false) {
                VStack(spacing: 24) {
                    profileCard
                    EmailConfirmBanner()
                    accountabilitySection
                    monitoringSection
                    coachSection
                    screenTimeSection
                    protectionSection
                    privacySection
                    supportSection
                    dangerZone
                }
                .padding(.horizontal, 20)
                .padding(.top, 8)
                .padding(.bottom, 48)
            }
            .onAppear { scrollTour(proxy) }
            .onChange(of: tour.activeAnchor) { _, _ in scrollTour(proxy) }
            }
        }
        .toolbar(.hidden, for: .navigationBar)
        .task {
            await pinManager.refreshStatus()
            await AuthState.shared.refreshFromAPI()
            loadCoach()
        }
        .onAppear { openBlockingSetupIfRequested() }
        .sheet(isPresented: $showFutureSelf) {
            NavigationStack {
                ZStack {
                    Color.rfNavy.ignoresSafeArea()
                    ScrollView {
                        FutureSelfRecordView(onDone: { showFutureSelf = false })
                            .padding(24)
                    }
                }
                .toolbar {
                    ToolbarItem(placement: .topBarTrailing) {
                        Button("Done") { showFutureSelf = false }
                            .foregroundStyle(Color.rfGold)
                    }
                }
            }
        }
        .sheet(isPresented: $showPINGate) {
            PINEntryView(
                title: "Partner PIN Required",
                subtitle: "Your partner set this PIN. They are the one who knows it."
            ) { pin in
                let result = await PartnerPINManager.shared.verifyPIN(pin)
                if result.succeeded {
                    await MainActor.run {
                        pendingGatedAction?()
                        pendingGatedAction = nil
                        showPINGate = false
                    }
                }
                return result
            } onCancel: {
                pendingGatedAction = nil
                showPINGate = false
            }
            .presentationDetents([.fraction(0.78), .large])
            .presentationDragIndicator(.hidden)
        }
        .sheet(isPresented: $showScreenTime) {
            NavigationStack { ScreenTimeMonitoringView() }
        }
        .onChange(of: appState.openBlockingSetup) { _, open in
            if open { openBlockingSetupIfRequested() }
        }
        .sheet(isPresented: $showCovenant)        { SettingsCovenantSheet() }
        .sheet(isPresented: $showActivityLog)     { ActivityLogSheet() }
        .sheet(isPresented: $showManagePartners)  { ManagePartnersView() }
        .sheet(isPresented: $showManageGroups)    { ManageGroupsView() }
        .sheet(isPresented: $showHowItWorks)      { HowItWorksView() }
        .sheet(isPresented: $showFeedback)       { FeedbackSheet(replyEmail: userEmail) }
        .sheet(isPresented: $showEditProfile)    { EditProfileSheet() }
        .sheet(isPresented: $showDeepScanConsent) {
            DeepScanConsentView {
                showDeepScanConsent = false
                lockoutManager.setEnabled(true)
            } onDecline: {
                showDeepScanConsent = false
            }
        }
        .sheet(isPresented: $showCheckIn) { CheckInView() }
        .alert("Couldn't finish", isPresented: Binding(
            get: { actionError != nil },
            set: { if !$0 { actionError = nil } }
        )) {
            Button("OK", role: .cancel) { actionError = nil }
        } message: {
            Text(actionError ?? "")
        }
        .sheet(isPresented: $showLeaveConfirm) {
            DestructiveConfirmSheet(
                title: "Leave All Groups",
                message: "You will be removed from all accountability groups. This cannot be undone.",
                warning: "All members of your accountability groups will be notified that you are leaving.",
                confirmLabel: "Leave All Groups"
            ) {
                Task {
                    do {
                        try await APIClient.shared.leaveAllGroups()
                        UserDefaults.standard.removeObject(forKey: "primaryGroupID")
                    } catch {
                        actionError = UserFacingError.message(for: error)
                    }
                }
            }
        }
        .sheet(isPresented: $showDeleteConfirm) {
            DeleteAccountSheet()
        }
    }

    // MARK: - Profile card

    private var profileEmail: String {
        if auth.emailRequired { return "No email yet" }
        if let pending = auth.pendingEmail, !pending.isEmpty { return pending }
        return userEmail.isEmpty ? "your@email.com" : userEmail
    }

    private var profileCard: some View {
        HStack(spacing: 16) {
            ZStack {
                Circle()
                    .fill(Color.rfGold.opacity(0.14))
                    .frame(width: 64, height: 64)
                Text(initials.isEmpty ? "?" : initials)
                    .font(.system(size: 22, weight: .semibold))
                    .foregroundStyle(Color.rfGold)
            }

            VStack(alignment: .leading, spacing: 4) {
                Text(userName.isEmpty ? "Your Name" : userName)
                    .font(.system(size: 17, weight: .semibold))
                    .foregroundStyle(.white)
                Text(profileEmail)
                    .font(.system(size: 13))
                    .foregroundStyle(Color.white.opacity(0.45))
            }

            Spacer()

            Button { showEditProfile = true } label: {
                Text("Edit")
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(Color.rfGold)
                    .padding(.horizontal, 14)
                    .padding(.vertical, 7)
                    .background(Capsule().fill(Color.rfGold.opacity(0.12)))
            }
        }
        .padding(18)
        .background(
            RoundedRectangle(cornerRadius: 16)
                .fill(Color.white.opacity(0.06))
                .overlay(RoundedRectangle(cornerRadius: 16)
                    .stroke(Color.rfGold.opacity(0.14), lineWidth: 1))
        )
    }

    // MARK: - Accountability

    private var accountabilitySection: some View {
        SettingsSection(title: "ACCOUNTABILITY") {
            SRow(icon: "person.2.fill", tint: Color.rfGold, label: "Manage Partners") { showManagePartners = true }
                .tourAnchor(.settingsPartners)
            rowDivider
            SRow(icon: "person.3.fill", tint: Color.rfGold, label: "Manage Groups")   { showManageGroups = true }
            rowDivider
            SRow(icon: "doc.text.fill", tint: Color.rfGold, label: "View Covenant")   { showCovenant = true }
        }
    }

    // MARK: - Check-ins

    private var coachSection: some View {
        SettingsSection(title: "CHECK-INS") {
            coachToggle(title: "Check-ins", isOn: coachBinding)
            rowDivider
            VStack(alignment: .leading, spacing: 8) {
                coachToggle(title: CoachCopy.partnerTitle, isOn: partnerBinding)
                Text(CoachCopy.partnerBody)
                    .font(.system(size: 12))
                    .foregroundStyle(Color.white.opacity(0.62))
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 12)
            rowDivider
            VStack(alignment: .leading, spacing: 8) {
                coachToggle(title: CoachCopy.awayTitle, isOn: awayBinding)
                Text(CoachCopy.awayBody)
                    .font(.system(size: 12))
                    .foregroundStyle(Color.white.opacity(0.62))
                    .fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 16)
            .padding(.bottom, 12)
            rowDivider
            hourRow(title: "Late night starts", hour: lateStartHour) { delta in
                lateStartHour = (lateStartHour + delta + 24) % 24
                CoachStore.setLateStart(lateStartHour)
            }
            rowDivider
            hourRow(title: "Late night ends", hour: lateEndHour) { delta in
                lateEndHour = (lateEndHour + delta + 24) % 24
                CoachStore.setLateEnd(lateEndHour)
            }
            rowDivider
            coachToggle(title: CoachCopy.writingHelper, isOn: writingBinding)
            rowDivider
            Button { showFutureSelf = true } label: {
                HStack {
                    Text(FutureSelfCopy.title)
                        .font(.system(size: 15, weight: .medium))
                        .foregroundStyle(.white)
                    Spacer()
                    Image(systemName: "chevron.right")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundStyle(Color.white.opacity(0.35))
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 14)
            }
            .accessibilityIdentifier("future-self-settings")
        }
    }

    private func coachToggle(title: String, isOn: Binding<Bool>) -> some View {
        Toggle(title, isOn: isOn)
            .font(.system(size: 15, weight: .medium))
            .foregroundStyle(.white)
            .tint(Color.rfGold)
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
    }

    private func hourRow(title: String, hour: Int, change: @escaping (Int) -> Void) -> some View {
        HStack {
            Text(title)
                .font(.system(size: 15, weight: .medium))
                .foregroundStyle(.white)
            Spacer()
            Button { change(-1) } label: {
                Image(systemName: "minus.circle.fill")
                    .font(.title3)
                    .foregroundStyle(Color.rfGold)
                    .frame(width: 44, height: 44)
            }
            .accessibilityLabel("Earlier \(title)")
            Text(CoachEngine.hourLabel(hour))
                .font(.system(size: 15, weight: .semibold))
                .foregroundStyle(Color.rfGold)
                .frame(minWidth: 64)
            Button { change(1) } label: {
                Image(systemName: "plus.circle.fill")
                    .font(.title3)
                    .foregroundStyle(Color.rfGold)
                    .frame(width: 44, height: 44)
            }
            .accessibilityLabel("Later \(title)")
        }
        .padding(.horizontal, 16)
    }

    private var coachBinding: Binding<Bool> {
        Binding(get: { coachOn }, set: { coachOn = $0; CoachStore.setEnabled($0) })
    }
    private var partnerBinding: Binding<Bool> {
        Binding(get: { partnerCheckInsOn }, set: { partnerCheckInsOn = $0; CoachStore.setPartnerNudge($0) })
    }
    private var awayBinding: Binding<Bool> {
        Binding(get: { awayOn }, set: { awayOn = $0; CoachStore.setAway($0) })
    }
    private var writingBinding: Binding<Bool> {
        Binding(get: { writingHelperOn }, set: { writingHelperOn = $0; CoachStore.setWritingHelper($0) })
    }

    private func openBlockingSetupIfRequested() {
        guard appState.openBlockingSetup else { return }
        showScreenTime = true
        appState.openBlockingSetup = false
    }

    private func loadCoach() {
        let signals = CoachStore.signals()
        coachOn = signals.enabled
        partnerCheckInsOn = signals.partnerNudgeEnabled
        awayOn = signals.imAway
        lateStartHour = signals.lateStartHour
        lateEndHour = signals.lateEndHour
        writingHelperOn = CoachStore.writingHelperOn
    }

    // MARK: - Monitoring

    private var monitoringSection: some View {
        SettingsSection(title: "MONITORING") {
            SRow(icon: "bell.fill",
                 tint: Color(red: 0.28, green: 0.56, blue: 0.95),
                 label: "Notifications") {
                if let url = URL(string: UIApplication.openNotificationSettingsURLString) {
                    openURL(url)
                }
            }
            .accessibilityHint("Opens iPhone Settings for Remain Faithful")
        }
    }

    // MARK: - Screen Time

    private var screenTimeSection: some View {
        SettingsSection(title: "BLOCKING") {
            Button { withPINGate { showScreenTime = true } } label: {
                HStack(spacing: 14) {
                    iconBadge("hand.raised.fill",
                              tint: Color(red: 0.52, green: 0.36, blue: 0.92))
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Blocking")
                            .font(.system(size: 15, weight: .medium))
                            .foregroundStyle(.white)
                        Text(screenTimeStatusLabel)
                            .font(.system(size: 12))
                            .foregroundStyle(screenTimeStatusColor)
                    }
                    Spacer()
                    Image(systemName: "chevron.right")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(Color.white.opacity(0.20))
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 14)
            }
            .tourAnchor(.settingsRestrictions)
        }
    }

    private var screenTimeStatusLabel: String {
        switch fcManager.authorizationStatus {
        case .approved, .approvedWithDataAccess:
            let count = selection.selection.applicationTokens.count
                + selection.selection.categoryTokens.count
            if count == 0 { return "No apps selected" }
            if selection.isShieldingEnabled { return "Blocking \(selection.selectionSummary)" }
            if selection.isMonitoringEnabled { return "Alerts on · \(selection.selectionSummary)" }
            return "Apps chosen · monitoring off"
        case .denied:        return "Denied — tap to review"
        case .notDetermined: return "Tap to set up"
        @unknown default:    return "Unknown"
        }
    }

    private var screenTimeStatusColor: Color {
        switch fcManager.authorizationStatus {
        case .approved, .approvedWithDataAccess:      return Color(red: 0.20, green: 0.78, blue: 0.45)
        case .denied:        return Color(red: 0.90, green: 0.30, blue: 0.30)
        case .notDetermined: return Color.rfGold.opacity(0.75)
        @unknown default:    return Color.white.opacity(0.40)
        }
    }

    // MARK: - Protection (Feature 1 & 2)

    private var protectionSection: some View {
        SettingsSection(title: "PROTECTION") {
            HStack(spacing: 14) {
                iconBadge("lock.shield.fill", tint: Color(red: 0.52, green: 0.36, blue: 0.92))
                VStack(alignment: .leading, spacing: 3) {
                    Text("Session Shield")
                        .font(.system(size: 15, weight: .medium))
                        .foregroundStyle(.white)
                    Text(lockoutManager.isEnabled
                         ? "Chosen apps open while Deep Scan is running"
                         : "Off. Blocking follows the switch you set.")
                        .font(.system(size: 12))
                        .foregroundStyle(lockoutManager.isEnabled
                                         ? Color(red: 0.52, green: 0.36, blue: 0.92).opacity(0.80)
                                         : Color.white.opacity(0.38))
                }
                Spacer()
                Toggle("Session Shield", isOn: lockoutToggleBinding)
                    .toggleStyle(RFToggleStyle(showsLabel: false))
                    .accessibilityLabel("Session Shield")
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
            if lockoutManager.isEnabled || DeepScanConsent.hasAccepted {
                rowDivider
                HStack(spacing: 14) {
                    iconBadge("record.circle", tint: Color.rfGold)
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Start Deep Scan")
                            .font(.system(size: 15, weight: .medium))
                            .foregroundStyle(.white)
                        Text("Opens the system broadcast picker. iOS shows the recording indicator.")
                            .font(.system(size: 12))
                            .foregroundStyle(Color.white.opacity(0.45))
                    }
                    Spacer()
                    SystemBroadcastPicker()
                        .frame(width: 52, height: 52)
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 8)
            }
            rowDivider
            Button { showCheckIn = true } label: {
                HStack(spacing: 14) {
                    iconBadge("paperplane.fill", tint: Color(red: 0.28, green: 0.56, blue: 0.95))
                    VStack(alignment: .leading, spacing: 3) {
                        Text("Send a check-in")
                            .font(.system(size: 15, weight: .medium))
                            .foregroundStyle(.white)
                        Text("You choose the status and the note. Sending happens when you tap.")
                            .font(.system(size: 12))
                            .foregroundStyle(Color.white.opacity(0.45))
                    }
                    Spacer()
                    Image(systemName: "chevron.right")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(Color.white.opacity(0.20))
                }
                .padding(.horizontal, 16)
                .padding(.vertical, 12)
            }
            rowDivider
            // Feature 2 — Partner PIN status (read-only for the monitored user)
            HStack(spacing: 14) {
                iconBadge(pinManager.isPINSet ? "lock.fill" : "lock.open.fill",
                          tint: pinManager.isPINSet ? Color.rfGold : Color.white.opacity(0.35))
                VStack(alignment: .leading, spacing: 3) {
                    Text("Partner PIN")
                        .font(.system(size: 15, weight: .medium))
                        .foregroundStyle(.white)
                    Text(pinManager.isPINSet
                         ? "Active. Your partner controls gated actions."
                         : "Not set. Ask your partner to enable it in Manage Partners.")
                        .font(.system(size: 12))
                        .foregroundStyle(pinManager.isPINSet
                                         ? Color(red: 0.20, green: 0.78, blue: 0.45).opacity(0.80)
                                         : Color.white.opacity(0.38))
                }
                Spacer()
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 12)
        }
    }

    // Binding that intercepts turning OFF the lockout (requires PIN).
    private var lockoutToggleBinding: Binding<Bool> {
        Binding(
            get: { lockoutManager.isEnabled },
            set: { newValue in
                if newValue {
                    if DeepScanConsent.hasAccepted {
                        lockoutManager.setEnabled(true)
                    } else {
                        showDeepScanConsent = true
                    }
                } else {
                    withPINGate {
                        lockoutManager.setEnabled(false)
                        ProtectionAlerts.send(
                            type: "lockout_disabled",
                            detail: "Session Shield was turned off."
                        )
                    }
                }
            }
        )
    }

    // If a partner PIN is set, stores the action and shows the PIN sheet.
    // If no PIN is set, executes the action immediately.
    private func withPINGate(_ action: @escaping () -> Void) {
        Task {
            if !pinManager.statusKnown {
                await pinManager.refreshStatus()
            }
            await MainActor.run {
                if !pinManager.statusKnown {
                    actionError = "Couldn't check the PIN. Check your connection and try again."
                    return
                }
                if pinManager.isPINSet {
                    pendingGatedAction = action
                    showPINGate = true
                } else {
                    action()
                }
            }
        }
    }

    // MARK: - Privacy

    private var privacySection: some View {
        SettingsSection(title: "PRIVACY") {
            SRow(icon: "list.bullet.rectangle",
                 tint: Color.rfGold,
                 label: "View My Activity Log") { showActivityLog = true }
        }
    }

    // MARK: - Help & Support

    private var supportSection: some View {
        SettingsSection(title: "SUPPORT") {
            SRow(icon: "heart.fill",
                 tint: Color.rfGold,
                 label: "Support Remain Faithful",
                 detail: "Remain Faithful is free, and supported by gifts to Woodfield Foundation, Inc.",
                 opensInBrowser: true) {
                if let url = URL(string: "https://www.remainfaithful.com/#donate") {
                    openURL(url)
                }
            }
            rowDivider
            SRow(icon: "questionmark.circle.fill",
                 tint: Color(red: 0.28, green: 0.56, blue: 0.95),
                 label: "How It Works") { showHowItWorks = true }
            rowDivider
            SRow(icon: "play.circle.fill",
                 tint: Color(red: 0.28, green: 0.56, blue: 0.95),
                 label: "Replay App Tour") {
                NotificationCenter.default.post(name: .replayAppTour, object: nil)
            }
            rowDivider
            SRow(icon: "bubble.left.fill",
                 tint: Color(red: 0.28, green: 0.56, blue: 0.95),
                 label: "Contact Support") {
                if let url = URL(string: "mailto:support@remainfaithful.com?subject=Remain%20Faithful%20Support%20Request") {
                    UIApplication.shared.open(url)
                }
            }
            rowDivider
            SRow(icon: "star.fill",
                 tint: Color(red: 0.95, green: 0.62, blue: 0.10),
                 label: "Rate the App") { requestReview() }
            rowDivider
            SRow(icon: "lightbulb.fill",
                 tint: Color(red: 0.28, green: 0.56, blue: 0.95),
                 label: "Send Ideas or Report a Problem") { showFeedback = true }
                .tourAnchor(.settingsFeedback)
        }
    }

    // MARK: - Danger zone

    private static let red = Color(red: 0.90, green: 0.30, blue: 0.30)

    private var dangerZone: some View {
        VStack(spacing: 12) {
            Text("DANGER ZONE")
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(Self.red.opacity(0.75))
                .kerning(1.2)
                .frame(maxWidth: .infinity, alignment: .leading)
                .padding(.leading, 4)

            VStack(spacing: 0) {
                DRow(icon: "rectangle.portrait.and.arrow.right.fill",
                     label: "Leave All Groups") { showLeaveConfirm  = true }
                rowDivider
                DRow(icon: "trash.fill",
                     label: "Delete Account")   { showDeleteConfirm = true }
            }
            .background(
                RoundedRectangle(cornerRadius: 16)
                    .fill(Self.red.opacity(0.06))
                    .overlay(RoundedRectangle(cornerRadius: 16)
                        .stroke(Self.red.opacity(0.20), lineWidth: 1))
            )
            .clipShape(RoundedRectangle(cornerRadius: 16))

            RFButton(title: "Sign Out", role: .destructive) {
                showSignOutConfirm = true
            }
            .confirmationDialog(
                "Sign out?",
                isPresented: $showSignOutConfirm,
                titleVisibility: .visible
            ) {
                Button("Sign Out", role: .destructive) {
                    withPINGate { performSignOut() }
                }
                Button("Cancel", role: .cancel) {}
            } message: {
                Text("Signing out stops monitoring on this phone. Your partners will be told. Blocking on this phone is separate from the account and turns off until you sign back in.")
            }
        }
    }

    private func performSignOut() {
        Task {
            let result = await ProtectionAlerts.confirmDelivery(
                type: "signed_out",
                detail: "Signed out. Monitoring on this phone has stopped."
            )
            if result == .failed {
                await MainActor.run {
                    actionError = "Couldn't sign out. Check your connection and try again."
                }
                return
            }
            do {
                try await APIClient.shared.revokeSession()
            } catch {
                await MainActor.run {
                    actionError = "Couldn't sign out. Check your connection and try again."
                }
                return
            }
            await MainActor.run {
                ActivitySelectionManager.shared.resetForSignOut()
                AppLockoutManager.shared.clearLocally()
                ProtectionAlerts.dropCurrentUser()
                AuthState.shared.clearSession()
                userName = ""
                userEmail = ""
            }
        }
    }

    private func scrollTour(_ proxy: ScrollViewProxy) {
        guard let anchor = tour.activeAnchor else { return }
        switch anchor {
        case .settingsPartners, .settingsRestrictions, .settingsFeedback:
            if reduceMotion {
                proxy.scrollTo(anchor, anchor: .center)
            } else {
                withAnimation(.easeInOut(duration: 0.35)) {
                    proxy.scrollTo(anchor, anchor: .center)
                }
            }
        default:
            break
        }
    }

    // MARK: - Helpers

    private var rowDivider: some View { RFRowDivider(inset: 64) }
}

// MARK: - Section wrapper

private struct SettingsSection<Content: View>: View {
    let title:   String
    let content: Content

    init(title: String, @ViewBuilder content: () -> Content) {
        self.title   = title
        self.content = content()
    }

    var body: some View {
        VStack(alignment: .leading, spacing: RFMetrics.labelGap) {
            RFSectionHeader(title: title)
            VStack(spacing: 0) { content }
                .rfGroupedCard()
        }
    }
}

// MARK: - Standard settings row

private struct SRow: View {
    let icon:   String
    let tint:   Color
    let label:  String
    var value:  String? = nil
    var detail: String? = nil
    var opensInBrowser: Bool = false
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            HStack(spacing: 14) {
                iconBadge(icon, tint: tint)
                if let detail {
                    VStack(alignment: .leading, spacing: 3) {
                        Text(label)
                            .font(.system(size: 15, weight: .medium))
                            .foregroundStyle(.white)
                            .multilineTextAlignment(.leading)
                        Text(detail)
                            .font(.system(size: 13))
                            .foregroundStyle(Color.white.opacity(0.72))
                            .multilineTextAlignment(.leading)
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                } else {
                    Text(label)
                        .font(.system(size: 15, weight: .medium))
                        .foregroundStyle(.white)
                    Spacer()
                    if let value {
                        Text(value)
                            .font(.system(size: 14))
                            .foregroundStyle(Color.white.opacity(0.40))
                    }
                }
                Image(systemName: opensInBrowser ? "arrow.up.right" : "chevron.right")
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundStyle(Color.white.opacity(0.20))
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 14)
        }
        .modifier(ExternalBrowserHint(enabled: opensInBrowser))
    }
}

private struct ExternalBrowserHint: ViewModifier {
    let enabled: Bool

    @ViewBuilder
    func body(content: Content) -> some View {
        if enabled {
            content.accessibilityHint("Opens in Safari")
        } else {
            content
        }
    }
}

// MARK: - Danger row

private struct DRow: View {
    let icon:   String
    let label:  String
    let action: () -> Void

    private let red = Color(red: 0.90, green: 0.30, blue: 0.30)

    var body: some View {
        Button(action: action) {
            HStack(spacing: 14) {
                iconBadge(icon, tint: red)
                Text(label)
                    .font(.system(size: 15, weight: .semibold))
                    .foregroundStyle(red)
                Spacer()
                Image(systemName: "chevron.right")
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundStyle(red.opacity(0.35))
            }
            .padding(.horizontal, 16)
            .padding(.vertical, 14)
        }
    }
}

// MARK: - Shared icon badge

private func iconBadge(_ name: String, tint: Color) -> some View {
    ZStack {
        RoundedRectangle(cornerRadius: 8)
            .fill(tint.opacity(0.15))
            .frame(width: 34, height: 34)
        Image(systemName: name)
            .font(.system(size: 15))
            .foregroundStyle(tint)
    }
}

// MARK: - Delete Account Sheet

private struct DeleteAccountSheet: View {
    @AppStorage("hasCompletedOnboarding") private var hasCompletedOnboarding = false
    @AppStorage("userName")               private var userName                = ""
    @AppStorage("userEmail")             private var userEmail               = ""
    @Environment(\.dismiss)              private var dismiss

    @State private var confirmText = ""
    @State private var isLoading   = false
    @State private var errorMsg: String?

    private let red = Color(red: 0.90, green: 0.30, blue: 0.30)
    private var canConfirm: Bool { confirmText == "DELETE" && !isLoading }

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                RoundedRectangle(cornerRadius: 3)
                    .fill(Color.white.opacity(0.18))
                    .frame(width: 40, height: 4)
                    .padding(.top, 12)
                    .padding(.bottom, 28)

                ZStack {
                    Circle()
                        .fill(red.opacity(0.12))
                        .frame(width: 64, height: 64)
                    Image(systemName: "exclamationmark.triangle.fill")
                        .font(.system(size: 28))
                        .foregroundStyle(red)
                }
                .padding(.bottom, 20)

                Text("Delete Account")
                    .font(.system(size: 20, weight: .bold, design: .serif))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 24)
                    .padding(.bottom, 12)

                Text("This will permanently delete your account, all your data, and notify your accountability partners that you've left. This cannot be undone.")
                    .font(.system(size: 14))
                    .foregroundStyle(Color.white.opacity(0.65))
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 24)
                    .lineSpacing(3)
                    .padding(.bottom, 20)

                TextField("Type DELETE to confirm", text: $confirmText)
                    .textInputAutocapitalization(.characters)
                    .autocorrectionDisabled()
                    .font(.system(size: 15, weight: .semibold, design: .monospaced))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 16)
                    .padding(.vertical, 13)
                    .background(
                        RoundedRectangle(cornerRadius: 12)
                            .fill(Color.white.opacity(0.07))
                            .overlay(RoundedRectangle(cornerRadius: 12)
                                .stroke(confirmText == "DELETE" ? red : Color.white.opacity(0.15),
                                        lineWidth: 1))
                    )
                    .padding(.horizontal, 24)

                if let error = errorMsg {
                    Text(error)
                        .font(.system(size: 12))
                        .foregroundStyle(red)
                        .multilineTextAlignment(.center)
                        .padding(.horizontal, 24)
                        .padding(.top, 8)
                }

                Spacer()

                Divider().overlay(Color.white.opacity(0.08))
                    .padding(.bottom, 20)

                VStack(spacing: 12) {
                    Button {
                        Task { await performDelete() }
                    } label: {
                        ZStack {
                            RoundedRectangle(cornerRadius: 14)
                                .fill(canConfirm ? red : red.opacity(0.30))
                                .frame(height: 52)
                            if isLoading {
                                ProgressView().tint(.white)
                            } else {
                                Text("Delete Account")
                                    .font(.system(size: 16, weight: .semibold))
                                    .foregroundStyle(.white)
                            }
                        }
                        .frame(maxWidth: .infinity)
                    }
                    .disabled(!canConfirm)

                    Button { dismiss() } label: {
                        Text("Cancel")
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(Color.white.opacity(0.70))
                            .frame(maxWidth: .infinity)
                            .frame(height: 52)
                            .background(
                                RoundedRectangle(cornerRadius: 14)
                                    .fill(Color.white.opacity(0.08))
                                    .overlay(RoundedRectangle(cornerRadius: 14)
                                        .stroke(Color.white.opacity(0.12), lineWidth: 1))
                            )
                    }
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 36)
            }
        }
        .presentationDetents([.large])
    }

    private func performDelete() async {
        isLoading = true
        errorMsg  = nil
        do {
            try await APIClient.shared.deleteAccount()
            await MainActor.run {
                ActivitySelectionManager.shared.resetForSignOut()
                AppLockoutManager.shared.clearLocally()
                ProtectionAlerts.dropCurrentUser()
                AuthState.shared.clearSession()
                userName               = ""
                userEmail              = ""
                hasCompletedOnboarding = false
                dismiss()
            }
        } catch {
            await MainActor.run {
                isLoading = false
                errorMsg  = UserFacingError.message(for: error)
            }
        }
    }
}

// MARK: - Destructive confirm sheet

private struct DestructiveConfirmSheet: View {
    let title:        String
    let message:      String
    let warning:      String
    let confirmLabel: String
    let onConfirm:    () -> Void
    @Environment(\.dismiss) private var dismiss

    private let red = Color(red: 0.90, green: 0.30, blue: 0.30)

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                RoundedRectangle(cornerRadius: 3)
                    .fill(Color.white.opacity(0.18))
                    .frame(width: 40, height: 4)
                    .padding(.top, 12)
                    .padding(.bottom, 28)

                ZStack {
                    Circle()
                        .fill(red.opacity(0.12))
                        .frame(width: 64, height: 64)
                    Image(systemName: "exclamationmark.triangle.fill")
                        .font(.system(size: 28))
                        .foregroundStyle(red)
                }
                .padding(.bottom, 20)

                Text(title)
                    .font(.system(size: 20, weight: .bold, design: .serif))
                    .foregroundStyle(.white)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 24)
                    .padding(.bottom, 12)

                Text(message)
                    .font(.system(size: 14))
                    .foregroundStyle(Color.white.opacity(0.65))
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 24)
                    .lineSpacing(3)
                    .padding(.bottom, 14)

                Text(warning)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(red)
                    .multilineTextAlignment(.center)
                    .padding(.horizontal, 24)
                    .lineSpacing(3)
                    .padding(.bottom, 28)

                Divider().overlay(Color.white.opacity(0.08))
                    .padding(.bottom, 20)

                VStack(spacing: 12) {
                    Button {
                        onConfirm()
                        dismiss()
                    } label: {
                        Text(confirmLabel)
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(.white)
                            .frame(maxWidth: .infinity)
                            .frame(height: 52)
                            .background(RoundedRectangle(cornerRadius: 14).fill(red))
                    }

                    Button { dismiss() } label: {
                        Text("Cancel")
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(Color.white.opacity(0.70))
                            .frame(maxWidth: .infinity)
                            .frame(height: 52)
                            .background(
                                RoundedRectangle(cornerRadius: 14)
                                    .fill(Color.white.opacity(0.08))
                                    .overlay(RoundedRectangle(cornerRadius: 14)
                                        .stroke(Color.white.opacity(0.12), lineWidth: 1))
                            )
                    }
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 36)
            }
        }
        .presentationDetents([.medium])
    }
}

// MARK: - Manage Partners

private struct ManagePartnersView: View {
    @Environment(\.dismiss) private var dismiss
    @ObservedObject private var auth = AuthState.shared
    @FocusState private var emailFocused: Bool
    @State private var inviteEmail   = ""
    @State private var isSending     = false
    @State private var sentSuccess   = false
    @State private var errorMsg: String?
    @State private var partnerToRemove: PartnerItem? = nil
    @State private var showRemoveConfirm = false
    // Partner PIN management
    @State private var pinPartner:       PartnerItem? = nil
    @State private var showSetPINSheet   = false
    @State private var showRemovePINConfirm = false

    private let green = Color(red: 0.20, green: 0.78, blue: 0.45)
    private let red   = Color(red: 0.90, green: 0.30, blue: 0.30)

    @State private var partners:         [PartnerItem] = []
    @State private var isLoadingPartners = false
    @State private var isSettingPrimary  = false
    @State private var inviteListCode: String?
    @State private var resendNote: String?
    @State private var showAddEmail = false

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                dragIndicator()
                sheetHeader(title: "Manage Partners", subtitle: "Your one-to-one accountability partners")
                Divider().overlay(Color.white.opacity(0.08))
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 20) {
                        partnersListSection
                        inviteSection
                    }
                    .padding(.horizontal, 24)
                    .padding(.vertical, 20)
                }
            }
        }
        .task { await loadPartners() }
        .sheet(isPresented: $showAddEmail) {
            EditProfileSheet()
                .presentationDetents([.medium])
        }
        .alert("Remove Partner", isPresented: $showRemoveConfirm) {
            Button("Remove", role: .destructive) {
                guard let p = partnerToRemove else { return }
                Task {
                    do {
                        try await APIClient.shared.deleteRelationship(id: p.relationshipID)
                        await MainActor.run { partners.removeAll { $0.id == p.id } }
                    } catch {
                        await MainActor.run { errorMsg = UserFacingError.message(for: error) }
                    }
                }
            }
            Button("Cancel", role: .cancel) { }
        } message: {
            Text("This will end your accountability partnership. \(partnerToRemove?.name ?? "") will be notified.")
        }
        .alert("Remove Protection PIN", isPresented: $showRemovePINConfirm) {
            Button("Remove PIN", role: .destructive) {
                guard let p = pinPartner else { return }
                Task {
                    do {
                        try await APIClient.shared.removeRelationshipPIN(relationshipID: p.relationshipID)
                    } catch {
                        await MainActor.run { errorMsg = UserFacingError.message(for: error) }
                        return
                    }
                    try? await APIClient.shared.sendProtectionAlert(
                        type: "pin_removed",
                        detail: "Protection PIN removed by accountability partner."
                    )
                    await loadPartners()
                }
            }
            Button("Cancel", role: .cancel) { }
        } message: {
            Text("This will remove the protection PIN for \(pinPartner?.name ?? "this person"). They will be able to change protection settings without a PIN.")
        }
        .sheet(isPresented: $showSetPINSheet) {
            if let p = pinPartner {
                SetPINSheet(
                    relationshipID: p.relationshipID,
                    partnerName: p.name,
                    hasExistingPIN: p.pinSet
                ) {
                    Task { await loadPartners() }
                }
                .presentationDetents([.fraction(0.82), .large])
                .presentationDragIndicator(.hidden)
            }
        }
    }

    private var partnersListSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            HStack {
                Text("CURRENT PARTNERS")
                    .font(.system(size: 11, weight: .bold))
                    .foregroundStyle(Color.rfGold.opacity(0.75))
                    .kerning(1.2)
                if isLoadingPartners {
                    ProgressView().tint(Color.rfGold).scaleEffect(0.7).padding(.leading, 4)
                }
            }

            if !isLoadingPartners && partners.isEmpty {
                Text("No partners yet. Invite someone below. They must accept before alerts start.")
                    .font(.subheadline)
                    .foregroundStyle(Color.white.opacity(0.72))
                    .padding(.vertical, 12)
            } else {
                VStack(spacing: 0) {
                    ForEach(partners) { partner in
                        HStack(spacing: 14) {
                            ZStack {
                                Circle()
                                    .fill(Color.rfGold.opacity(0.14))
                                    .frame(width: 40, height: 40)
                                Text(partner.initials)
                                    .font(.system(size: 14, weight: .semibold))
                                    .foregroundStyle(Color.rfGold)
                            }
                            VStack(alignment: .leading, spacing: 3) {
                                HStack(spacing: 6) {
                                    Text(partner.name)
                                        .font(.system(size: 15, weight: .semibold))
                                        .foregroundStyle(.white)
                                    if partner.isPrimary {
                                        Text("Primary")
                                            .font(.system(size: 10, weight: .semibold))
                                            .foregroundStyle(Color.rfGold)
                                            .padding(.horizontal, 6)
                                            .padding(.vertical, 2)
                                            .background(Capsule().fill(Color.rfGold.opacity(0.14)))
                                    }
                                }
                                Text(partner.email)
                                    .font(.footnote)
                                    .foregroundStyle(Color.white.opacity(0.66))
                                if needsAddedEmail(partner) {
                                    Text("Add an email in your profile")
                                        .font(.footnote.weight(.semibold))
                                        .foregroundStyle(Color.rfGold)
                                } else if needsEmailConfirm(partner) {
                                    Text("Confirm your email to accept")
                                        .font(.footnote.weight(.semibold))
                                        .foregroundStyle(Color.rfGold)
                                } else if partner.status.lowercased() != "accepted" {
                                    Text(partner.isMonitoringThem
                                         ? "Waiting for you to accept"
                                         : "Waiting for \(partner.name) to accept")
                                        .font(.footnote.weight(.semibold))
                                        .foregroundStyle(Color.rfGold)
                                }
                            }
                            Spacer()
                            Button {
                                setPrimary(partner: partner)
                            } label: {
                                Image(systemName: partner.isPrimary ? "star.fill" : "star")
                                    .font(.system(size: 15))
                                    .foregroundStyle(partner.isPrimary ? Color.rfGold : Color.white.opacity(0.55))
                                    .frame(width: 44, height: 44)
                            }
                            .accessibilityLabel(partner.isPrimary ? "Primary partner" : "Make primary partner")
                            .padding(.trailing, 2)
                            if PartnerRow.showsPin(isPartner: partner.isMonitoringThem, status: partner.status) {
                                Button {
                                    pinPartner = partner
                                    if partner.pinSet {
                                        showRemovePINConfirm = true
                                    } else {
                                        showSetPINSheet = true
                                    }
                                } label: {
                                    Image(systemName: partner.pinSet ? "lock.fill" : "lock.open.fill")
                                        .font(.system(size: 14))
                                        .foregroundStyle(partner.pinSet ? Color.rfGold : Color.white.opacity(0.55))
                                        .frame(width: 44, height: 44)
                                        .background(Circle().fill(Color.white.opacity(0.07)))
                                }
                                .accessibilityLabel(partner.pinSet ? "Partner PIN is set" : "Set partner PIN")
                                .padding(.trailing, 2)
                            }
                            Button {
                                partnerToRemove = partner
                                showRemoveConfirm = true
                            } label: {
                                Text("Remove")
                                    .font(.footnote.weight(.semibold))
                                    .foregroundStyle(red)
                                    .frame(minWidth: 44, minHeight: 44)
                                    .background(Capsule().fill(red.opacity(0.12)))
                            }
                            .accessibilityLabel("Remove \(partner.name)")
                        }
                        .padding(.vertical, 8)
                        .padding(.horizontal, 16)
                        if needsAddedEmail(partner) {
                            Button("Add email") { showAddEmail = true }
                                .font(.footnote.weight(.semibold))
                                .foregroundStyle(Color.rfNavy)
                                .padding(.horizontal, 14)
                                .frame(minHeight: 44)
                                .background(Capsule().fill(Color.rfGold))
                                .padding(.horizontal, 16)
                                .padding(.bottom, 12)
                        } else if needsEmailConfirm(partner) {
                            VStack(alignment: .leading, spacing: 6) {
                                Button("Resend") { resendConfirmation() }
                                    .font(.footnote.weight(.semibold))
                                    .foregroundStyle(Color.rfNavy)
                                    .padding(.horizontal, 14)
                                    .frame(minHeight: 44)
                                    .background(Capsule().fill(Color.rfGold))
                                if let resendNote {
                                    Text(resendNote)
                                        .font(.footnote)
                                        .foregroundStyle(Color.white.opacity(0.78))
                                }
                            }
                            .padding(.horizontal, 16)
                            .padding(.bottom, 12)
                        } else if partner.inviteID != nil {
                            HStack(spacing: 10) {
                                RFButton(title: "Accept") {
                                    respondToInvite(partner, accept: true)
                                }
                                RFButton(title: "Decline", role: .secondary) {
                                    respondToInvite(partner, accept: false)
                                }
                            }
                            .padding(.horizontal, 16)
                            .padding(.bottom, 12)
                        }
                        if partner.id != partners.last?.id {
                            Divider().overlay(Color.white.opacity(0.07)).padding(.leading, 70)
                        }
                    }
                }
                .background(
                    RoundedRectangle(cornerRadius: 16)
                        .fill(Color.white.opacity(0.06))
                        .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(RFStroke.lit, lineWidth: 1))
                )
                .clipShape(RoundedRectangle(cornerRadius: 16))
            }
        }
    }

    private var inviteSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("ADD NEW PARTNER")
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(Color.rfGold.opacity(0.75))
                .kerning(1.2)

            HStack(spacing: 12) {
                Image(systemName: "envelope.fill")
                    .font(.system(size: 15))
                    .foregroundStyle(emailFocused ? Color.rfGold : Color.white.opacity(0.45))
                    .frame(width: 22)
                TextField("", text: $inviteEmail,
                          prompt: Text("Partner's email address").foregroundColor(Color.white.opacity(0.38)))
                    .keyboardType(.emailAddress)
                    .textInputAutocapitalization(.never)
                    .autocorrectionDisabled()
                    .foregroundStyle(.white)
                    .focused($emailFocused)
                    .submitLabel(.send)
                    .onSubmit { sendInvite() }
            }
            .padding(.horizontal, 18)
            .frame(height: 54)
            .background(
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color.white.opacity(emailFocused ? 0.11 : 0.07))
                    .overlay(RoundedRectangle(cornerRadius: 14)
                        .stroke(emailFocused ? Color.rfGold : Color.white.opacity(0.10), lineWidth: 1.5))
            )
            .animation(.easeInOut(duration: 0.18), value: emailFocused)

            if let err = errorMsg {
                Text(err)
                    .font(.subheadline)
                    .foregroundStyle(sentSuccess ? Color(red: 0.55, green: 0.85, blue: 0.55) : Color(red: 0.95, green: 0.55, blue: 0.50))
                    .fixedSize(horizontal: false, vertical: true)
                    .transition(.opacity)
            }

            Button(action: sendInvite) {
                HStack(spacing: 10) {
                    Image(systemName: sentSuccess ? "checkmark.circle.fill" : "paperplane.fill")
                        .font(.system(size: 16))
                    Text(sentSuccess ? "Sent" : "Send Invitation")
                        .font(.system(size: 16, weight: .semibold))
                }
                .foregroundStyle(sentSuccess ? green : Color.rfNavy)
                .frame(maxWidth: .infinity)
                .frame(height: 52)
                .background(
                    RoundedRectangle(cornerRadius: 14)
                        .fill(sentSuccess ? green.opacity(0.15) : (canSendInvite ? Color.rfGold : Color.rfGold.opacity(0.35)))
                )
            }
            .disabled(!canSendInvite)
            .animation(.easeInOut(duration: 0.2), value: sentSuccess)
        }
    }

    private var canSendInvite: Bool {
        inviteEmail.contains("@") && inviteEmail.contains(".") && !sentSuccess && !isSending
    }

    @MainActor
    private func loadPartners() async {
        guard APIClient.shared.isAuthenticated else { return }
        isLoadingPartners = true
        defer { isLoadingPartners = false }
        if let rels = try? await APIClient.shared.listRelationships() {
            var invites: [PendingPartnerInvite] = []
            var listCode: String?
            do {
                invites = try await APIClient.shared.listPendingPartnerInvites()
            } catch let error as APIError {
                listCode = error.code
                if error.code == "email_required" {
                    AuthState.shared.noteEmailRequired()
                }
                invites = []
            } catch {
                invites = []
            }
            inviteListCode = listCode
            let myID = AuthState.shared.currentUser?.id ?? 0
            partners = rels.map { r in
                let awaitingMe = r.partnerId == myID && r.status.lowercased() != "accepted"
                let inviteID = awaitingMe ? invites.first(where: { $0.inviterId == r.userId })?.id : nil
                return PartnerItem(
                    relationshipID: r.id,
                    name: r.partner.name,
                    email: r.partner.email,
                    status: r.status,
                    isPrimary: r.isPrimary,
                    isMonitoringThem: r.partnerId == myID,
                    pinSet: r.pinSet,
                    inviteID: inviteID
                )
            }
        }
    }

    private func setPrimary(partner: PartnerItem) {
        guard !partner.isPrimary, !isSettingPrimary else { return }
        isSettingPrimary = true
        errorMsg = nil
        Task {
            do {
                try await APIClient.shared.setPrimaryPartner(relationshipID: partner.relationshipID)
                await MainActor.run {
                    for i in partners.indices {
                        partners[i].isPrimary = (partners[i].id == partner.id)
                    }
                    isSettingPrimary = false
                }
            } catch {
                await MainActor.run {
                    errorMsg = UserFacingError.message(for: error)
                    isSettingPrimary = false
                }
            }
        }
    }

    private func sendInvite() {
        guard canSendInvite else { return }
        emailFocused = false
        errorMsg = nil
        isSending = true
        let email = inviteEmail
        Task {
            do {
                let result = try await APIClient.shared.invitePartner(email: email)
                await MainActor.run {
                    withAnimation { sentSuccess = true }
                    errorMsg = result.message
                    isSending = false
                    inviteEmail = ""
                }
                await loadPartners()
            } catch {
                await MainActor.run {
                    errorMsg = UserFacingError.message(for: error)
                    isSending = false
                }
            }
        }
    }

    private func respondToInvite(_ partner: PartnerItem, accept: Bool) {
        errorMsg = nil
        guard let inviteID = partner.inviteID else {
            errorMsg = "This invite can't be accepted from here. Open the link in the email."
            return
        }
        Task {
            do {
                if accept {
                    try await APIClient.shared.acceptPartnerInvite(id: inviteID)
                } else {
                    try await APIClient.shared.declinePartnerInvite(id: inviteID)
                }
                await loadPartners()
            } catch {
                await MainActor.run {
                    errorMsg = UserFacingError.message(for: error)
                    if let api = error as? APIError, api.code == "email_not_verified" || api.code == "email_required" {
                        inviteListCode = api.code
                        if api.code == "email_required" {
                            AuthState.shared.noteEmailRequired()
                        }
                    }
                }
            }
        }
    }

    private func needsEmailConfirm(_ partner: PartnerItem) -> Bool {
        PartnerRow.needsEmailConfirm(
            awaitingMe: partner.isMonitoringThem && partner.status.lowercased() != "accepted",
            inviteID: partner.inviteID,
            emailVerified: auth.currentUser?.emailVerified,
            listCode: inviteListCode
        )
    }

    private func needsAddedEmail(_ partner: PartnerItem) -> Bool {
        partner.isMonitoringThem
            && partner.status.lowercased() != "accepted"
            && partner.inviteID == nil
            && PartnerRow.needsAddedEmail(listCode: inviteListCode)
    }

    private func resendConfirmation() {
        Task {
            do {
                let message = try await APIClient.shared.resendVerification()
                await MainActor.run { resendNote = message }
            } catch {
                await MainActor.run { errorMsg = UserFacingError.message(for: error) }
            }
        }
    }
}

private struct GroupItem: Identifiable {
    let id:   Int
    let name: String
}

// MARK: - Group Invite Sheet

private struct GroupInviteSheet: View {
    let group: GroupItem
    @Environment(\.dismiss) private var dismiss
    @FocusState private var emailFocused: Bool
    @State private var inviteEmail  = ""
    @State private var isSending    = false
    @State private var sentSuccess  = false
    @State private var errorMsg: String?

    private let green = Color(red: 0.20, green: 0.78, blue: 0.45)

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                dragIndicator()
                sheetHeader(title: "Invite Member", subtitle: "Add someone to \(group.name)")
                Divider().overlay(Color.white.opacity(0.08))
                VStack(spacing: 16) {
                    HStack(spacing: 12) {
                        Image(systemName: "envelope.fill")
                            .font(.system(size: 15))
                            .foregroundStyle(emailFocused ? Color.rfGold : Color.white.opacity(0.45))
                            .frame(width: 22)
                        TextField("", text: $inviteEmail,
                                  prompt: Text("Member's email address").foregroundColor(Color.white.opacity(0.38)))
                            .keyboardType(.emailAddress)
                            .textInputAutocapitalization(.never)
                            .autocorrectionDisabled()
                            .foregroundStyle(.white)
                            .focused($emailFocused)
                            .submitLabel(.send)
                            .onSubmit { sendInvite() }
                    }
                    .padding(.horizontal, 18)
                    .frame(height: 54)
                    .background(
                        RoundedRectangle(cornerRadius: 14)
                            .fill(Color.white.opacity(emailFocused ? 0.11 : 0.07))
                            .overlay(RoundedRectangle(cornerRadius: 14)
                                .stroke(emailFocused ? Color.rfGold : Color.white.opacity(0.10), lineWidth: 1.5))
                    )
                    .animation(.easeInOut(duration: 0.18), value: emailFocused)

                    if let err = errorMsg {
                        Text(err)
                            .font(.subheadline)
                            .foregroundStyle(sentSuccess ? Color(red: 0.55, green: 0.85, blue: 0.55) : Color(red: 0.95, green: 0.55, blue: 0.50))
                            .fixedSize(horizontal: false, vertical: true)
                    }

                    Button(action: sendInvite) {
                        HStack(spacing: 10) {
                            Image(systemName: sentSuccess ? "checkmark.circle.fill" : "paperplane.fill")
                                .font(.system(size: 16))
                            Text(sentSuccess ? "Sent" : "Send Invitation")
                                .font(.system(size: 16, weight: .semibold))
                        }
                        .foregroundStyle(sentSuccess ? green : Color.rfNavy)
                        .frame(maxWidth: .infinity)
                        .frame(height: 52)
                        .background(RoundedRectangle(cornerRadius: 14)
                            .fill(sentSuccess ? green.opacity(0.15) : (canSend ? Color.rfGold : Color.rfGold.opacity(0.35))))
                    }
                    .disabled(!canSend)
                    .animation(.easeInOut(duration: 0.2), value: sentSuccess)
                }
                .padding(24)
                Spacer()
            }
        }
    }

    private var canSend: Bool {
        inviteEmail.contains("@") && inviteEmail.contains(".") && !sentSuccess && !isSending
    }

    private func sendInvite() {
        guard canSend else { return }
        emailFocused = false
        errorMsg = nil
        isSending = true
        let email = inviteEmail
        Task {
            do {
                let outcome = try await APIClient.shared.groupEmailInvite(groupID: group.id, email: email)
                await MainActor.run {
                    withAnimation { sentSuccess = true }
                    errorMsg = outcome.message
                    isSending = false
                    inviteEmail = ""
                }
            } catch {
                await MainActor.run {
                    errorMsg = UserFacingError.message(for: error)
                    isSending = false
                }
            }
        }
    }
}

// MARK: - Edit Profile Sheet

struct EditProfileSheet: View {
    @Environment(\.dismiss) private var dismiss
    @FocusState private var nameFocused:  Bool
    @FocusState private var emailFocused: Bool
    @State private var name:      String
    @State private var email:     String
    @State private var isSaving   = false
    @State private var saveError: String?

    init() {
        let user = AuthState.shared.currentUser
        let storedEmail = user?.email ?? UserDefaults.standard.string(forKey: "userEmail") ?? ""
        _name  = State(initialValue: user?.name  ?? UserDefaults.standard.string(forKey: "userName")  ?? "")
        _email = State(initialValue: AuthState.shared.emailRequired ? "" : storedEmail)
    }

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                dragIndicator()
                HStack {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("Edit Profile")
                            .font(.system(size: 20, weight: .bold, design: .serif))
                            .foregroundStyle(.white)
                        Text(AuthState.shared.emailRequired ? "Add an email and confirm it" : "Update your name or email")
                            .font(.system(size: 13))
                            .foregroundStyle(Color.white.opacity(0.45))
                    }
                    Spacer()
                    RFCloseButton { dismiss() }
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 24)

                Divider().overlay(Color.white.opacity(0.08))

                VStack(spacing: 14) {
                    inputField(icon: "person.fill", placeholder: "Full name",
                               text: $name, focused: $nameFocused,
                               keyboardType: .default, caps: .words)
                    inputField(icon: "envelope.fill", placeholder: "Email address",
                               text: $email, focused: $emailFocused,
                               keyboardType: .emailAddress, caps: .never)

                    if let err = saveError {
                        Text(err).font(.system(size: 13)).foregroundStyle(Color(red: 0.90, green: 0.35, blue: 0.35))
                    }

                    RFButton(
                        title: isSaving ? "Saving…" : "Save Changes",
                        isEnabled: canSave,
                        isLoading: isSaving,
                        action: save
                    )
                }
                .padding(24)
                Spacer()
            }
        }
        .presentationDetents([.medium])
    }

    private var canSave: Bool {
        !name.trimmingCharacters(in: .whitespaces).isEmpty &&
        email.contains("@") && email.contains(".") && !isSaving
    }

    private func save() {
        guard canSave else { return }
        nameFocused  = false
        emailFocused = false
        saveError = nil
        isSaving = true
        let n = name.trimmingCharacters(in: .whitespaces)
        let e = email.trimmingCharacters(in: .whitespaces).lowercased()
        Task {
            do {
                let updated = try await APIClient.shared.updateMe(name: n, email: e)
                AuthState.shared.updateProfile(name: updated.name, email: updated.email)
                if let pending = updated.pendingEmail, !pending.isEmpty {
                    AuthState.shared.notePendingEmail(pending)
                }
                await MainActor.run { isSaving = false }
                dismiss()
            } catch {
                await MainActor.run {
                    saveError = UserFacingError.message(for: error)
                    isSaving = false
                }
            }
        }
    }

    private func inputField(icon: String, placeholder: String,
                            text: Binding<String>,
                            focused: FocusState<Bool>.Binding,
                            keyboardType: UIKeyboardType,
                            caps: TextInputAutocapitalization) -> some View {
        HStack(spacing: 12) {
            Image(systemName: icon)
                .font(.system(size: 15))
                .foregroundStyle(focused.wrappedValue ? Color.rfGold : Color.white.opacity(0.45))
                .frame(width: 22)
            TextField("", text: text,
                      prompt: Text(placeholder).foregroundColor(Color.white.opacity(0.38)))
                .keyboardType(keyboardType)
                .textInputAutocapitalization(caps)
                .autocorrectionDisabled()
                .foregroundStyle(.white)
                .focused(focused)
        }
        .padding(.horizontal, 18)
        .frame(height: 54)
        .background(
            RoundedRectangle(cornerRadius: 14)
                .fill(Color.white.opacity(focused.wrappedValue ? 0.11 : 0.07))
                .overlay(RoundedRectangle(cornerRadius: 14)
                    .stroke(focused.wrappedValue ? Color.rfGold : Color.white.opacity(0.10), lineWidth: 1.5))
        )
        .animation(.easeInOut(duration: 0.18), value: focused.wrappedValue)
    }
}

private struct PartnerItem: Identifiable {
    let id              = UUID()
    let relationshipID:  Int
    let name:            String
    let email:           String
    var status:          String = "accepted"
    var isPrimary:       Bool   = false
    var isMonitoringThem: Bool  = false  // current user is the accountability partner
    var pinSet:          Bool   = false  // a protection PIN exists for this relationship
    var inviteID:        Int?   = nil    // relationship_invites.id when this person invited me
    var initials: String {
        name.components(separatedBy: " ")
            .compactMap(\.first).prefix(2).map(String.init).joined().uppercased()
    }
}

// MARK: - Manage Groups

private struct ManageGroupsView: View {
    @AppStorage("primaryGroupID") private var primaryGroupID = 0
    @Environment(\.dismiss) private var dismiss
    @State private var newGroupName      = ""
    @State private var isCreating        = false
    @State private var createError: String?
    @State private var groupToLeave: GroupItem?
    @State private var showLeaveConfirm  = false
    @State private var leaveError: String?
    @State private var groupForInvite: GroupItem?
    @State private var showInviteSheet   = false
    @State private var groups: [GroupItem] = []
    @State private var pendingInvites: [PendingGroupInvite] = []
    @State private var inviteError: String?
    @State private var inviteListCode: String?
    @State private var inviteListMessage: String?
    @State private var showAddEmail = false
    @State private var resendNote: String?
    @FocusState private var groupNameFocused: Bool

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                dragIndicator()
                sheetHeader(title: "Manage Groups", subtitle: "Groups you belong to")
                Divider().overlay(Color.white.opacity(0.08))
                ScrollView(showsIndicators: false) {
                    VStack(spacing: 20) {
                        pendingInvitesSection
                        groupsListSection
                        createGroupSection
                    }
                    .padding(.horizontal, 24)
                    .padding(.vertical, 20)
                }
            }
        }
        .alert("Leave Group", isPresented: $showLeaveConfirm) {
            Button("Leave", role: .destructive) {
                guard let g = groupToLeave else { return }
                Task {
                    do {
                        try await APIClient.shared.leaveGroup(groupID: g.id)
                        await MainActor.run {
                            groups.removeAll { $0.id == g.id }
                            if primaryGroupID == g.id {
                                UserDefaults.standard.removeObject(forKey: "primaryGroupID")
                            }
                        }
                    } catch {
                        await MainActor.run { leaveError = UserFacingError.message(for: error) }
                    }
                }
            }
            Button("Cancel", role: .cancel) { }
        } message: {
            Text("You will be removed from \(groupToLeave?.name ?? "this group") and all members will be notified.")
        }
        .alert("Couldn't leave", isPresented: Binding(
            get: { leaveError != nil },
            set: { if !$0 { leaveError = nil } }
        )) {
            Button("OK", role: .cancel) { leaveError = nil }
        } message: {
            Text(leaveError ?? "")
        }
        .sheet(isPresented: $showInviteSheet) {
            if let g = groupForInvite {
                GroupInviteSheet(group: g)
                    .presentationDetents([.medium])
            }
        }
        .task { await reloadGroups() }
        .sheet(isPresented: $showAddEmail) {
            EditProfileSheet()
                .presentationDetents([.medium])
        }
    }

    @MainActor
    private func reloadGroups() async {
        if let remoteGroups = try? await APIClient.shared.listMyGroups() {
            groups = remoteGroups.map { GroupItem(id: $0.id, name: $0.name) }
            primaryGroupID = GroupSelection.resolvePrimaryGroupID(stored: primaryGroupID,
                                                                  memberGroupIDs: groups.map(\.id))
        }
        do {
            pendingInvites = try await APIClient.shared.listPendingGroupInvites()
            inviteListCode = nil
            inviteListMessage = nil
        } catch let error as APIError {
            inviteListCode = error.code
            inviteListMessage = UserFacingError.message(for: error)
            if error.code == "email_required" {
                AuthState.shared.noteEmailRequired()
            }
            pendingInvites = []
        } catch {
            pendingInvites = []
        }
    }

    private var pendingInvitesSection: some View {
        Group {
            if inviteListCode == "email_not_verified" || inviteListCode == "email_required" {
                VStack(alignment: .leading, spacing: 10) {
                    Text(inviteListCode == "email_required" ? "Add an email in your profile" : "Confirm your email to accept")
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(.white)
                    if let inviteListMessage {
                        Text(inviteListMessage)
                            .font(.footnote)
                            .foregroundStyle(Color.white.opacity(0.78))
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    if inviteListCode == "email_required" {
                        Button("Add email") { showAddEmail = true }
                            .font(.footnote.weight(.semibold))
                            .foregroundStyle(Color.rfNavy)
                            .padding(.horizontal, 14)
                            .frame(minHeight: 44)
                            .background(Capsule().fill(Color.rfGold))
                    } else {
                        Button("Resend") { resendGroupConfirmation() }
                            .font(.footnote.weight(.semibold))
                            .foregroundStyle(Color.rfNavy)
                            .padding(.horizontal, 14)
                            .frame(minHeight: 44)
                            .background(Capsule().fill(Color.rfGold))
                        if let resendNote {
                            Text(resendNote)
                                .font(.footnote)
                                .foregroundStyle(Color.white.opacity(0.78))
                        }
                    }
                }
                .padding(16)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(
                    RoundedRectangle(cornerRadius: 16)
                        .fill(Color.rfGold.opacity(0.12))
                        .overlay(RoundedRectangle(cornerRadius: 16).stroke(Color.rfGold.opacity(0.55), lineWidth: 1))
                )
            }
            if !pendingInvites.isEmpty {
                VStack(alignment: .leading, spacing: 12) {
                    Text("GROUP INVITES")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundStyle(Color.rfGold.opacity(0.75))
                        .kerning(1.2)
                    VStack(spacing: 0) {
                        ForEach(pendingInvites) { invite in
                            VStack(alignment: .leading, spacing: 10) {
                                Text(invite.groupName)
                                    .font(.system(size: 15, weight: .semibold))
                                    .foregroundStyle(.white)
                                Text("\(invite.inviterName) invited you. You join after you accept.")
                                    .font(.system(size: 13))
                                    .foregroundStyle(Color.white.opacity(0.55))
                                HStack(spacing: 10) {
                                    RFButton(title: "Accept") {
                                        respondToGroupInvite(invite, accept: true)
                                    }
                                    RFButton(title: "Decline", role: .secondary) {
                                        respondToGroupInvite(invite, accept: false)
                                    }
                                }
                            }
                            .padding(16)
                            if invite.id != pendingInvites.last?.id {
                                Divider().overlay(Color.white.opacity(0.07))
                            }
                        }
                    }
                    .background(
                        RoundedRectangle(cornerRadius: 16)
                            .fill(Color.white.opacity(0.06))
                            .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(RFStroke.lit, lineWidth: 1))
                    )
                    .clipShape(RoundedRectangle(cornerRadius: 16))
                    if let inviteError {
                        Text(inviteError)
                            .font(.system(size: 13))
                            .foregroundStyle(Color(red: 0.90, green: 0.35, blue: 0.35))
                    }
                }
            }
        }
    }

    private func respondToGroupInvite(_ invite: PendingGroupInvite, accept: Bool) {
        inviteError = nil
        Task {
            do {
                if accept {
                    try await APIClient.shared.acceptGroupInvite(id: invite.id)
                } else {
                    try await APIClient.shared.declineGroupInvite(id: invite.id)
                }
                await reloadGroups()
            } catch {
                await MainActor.run {
                    inviteError = UserFacingError.message(for: error)
                    if let api = error as? APIError, api.code == "email_not_verified" || api.code == "email_required" {
                        inviteListCode = api.code
                        inviteListMessage = inviteError
                        if api.code == "email_required" {
                            AuthState.shared.noteEmailRequired()
                        }
                    }
                }
            }
        }
    }

    private func resendGroupConfirmation() {
        Task {
            do {
                let message = try await APIClient.shared.resendVerification()
                await MainActor.run { resendNote = message }
            } catch {
                await MainActor.run { inviteListMessage = UserFacingError.message(for: error) }
            }
        }
    }

    private var groupsListSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("YOUR GROUPS")
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(Color.rfGold.opacity(0.75))
                .kerning(1.2)

            if groups.isEmpty {
                Text("You're not in any groups yet.")
                    .font(.system(size: 14))
                    .foregroundStyle(Color.white.opacity(0.45))
                    .padding(.vertical, 12)
            } else {
                VStack(spacing: 0) {
                    ForEach(groups) { group in
                        VStack(spacing: 0) {
                            HStack(spacing: 14) {
                                ZStack {
                                    RoundedRectangle(cornerRadius: 10)
                                        .fill(Color.rfGold.opacity(0.14))
                                        .frame(width: 40, height: 40)
                                    Image(systemName: "person.3.fill")
                                        .font(.system(size: 16))
                                        .foregroundStyle(Color.rfGold)
                                }
                                Text(group.name)
                                    .font(.system(size: 15, weight: .semibold))
                                    .foregroundStyle(.white)
                                Spacer()
                            }
                            .padding(.vertical, 14)
                            .padding(.horizontal, 16)

                            HStack(spacing: 10) {
                                actionChip(label: "Invite Member", icon: "person.badge.plus") {
                                    groupForInvite = group
                                    showInviteSheet = true
                                }
                                actionChip(label: "Leave Group", icon: "rectangle.portrait.and.arrow.right", isDestructive: true) {
                                    groupToLeave = group
                                    showLeaveConfirm = true
                                }
                            }
                            .padding(.horizontal, 16)
                            .padding(.bottom, 14)
                        }
                    }
                }
                .background(
                    RoundedRectangle(cornerRadius: 16)
                        .fill(Color.white.opacity(0.06))
                        .overlay(RoundedRectangle(cornerRadius: 16).strokeBorder(RFStroke.lit, lineWidth: 1))
                )
                .clipShape(RoundedRectangle(cornerRadius: 16))
            }
        }
    }

    private var createGroupSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("CREATE NEW GROUP")
                .font(.system(size: 11, weight: .bold))
                .foregroundStyle(Color.rfGold.opacity(0.75))
                .kerning(1.2)

            HStack(spacing: 12) {
                Image(systemName: "person.3.fill")
                    .font(.system(size: 15))
                    .foregroundStyle(groupNameFocused ? Color.rfGold : Color.white.opacity(0.45))
                    .frame(width: 22)
                TextField("", text: $newGroupName,
                          prompt: Text("Group name (e.g. Iron Brotherhood)").foregroundColor(Color.white.opacity(0.38)))
                    .textInputAutocapitalization(.words)
                    .foregroundStyle(.white)
                    .focused($groupNameFocused)
                    .submitLabel(.done)
                    .onSubmit { createGroup() }
            }
            .padding(.horizontal, 18)
            .frame(height: 54)
            .background(
                RoundedRectangle(cornerRadius: 14)
                    .fill(Color.white.opacity(groupNameFocused ? 0.11 : 0.07))
                    .overlay(RoundedRectangle(cornerRadius: 14)
                        .stroke(groupNameFocused ? Color.rfGold : Color.white.opacity(0.10), lineWidth: 1.5))
            )
            .animation(.easeInOut(duration: 0.18), value: groupNameFocused)

            if let err = createError {
                Text(err)
                    .font(.system(size: 13))
                    .foregroundStyle(Color(red: 0.90, green: 0.35, blue: 0.35))
                    .transition(.opacity)
            }

            Button(action: createGroup) {
                HStack(spacing: 10) {
                    if isCreating {
                        ProgressView().tint(Color.rfNavy).scaleEffect(0.9)
                    } else {
                        Image(systemName: "plus.circle.fill")
                            .font(.system(size: 16))
                    }
                    Text(isCreating ? "Creating…" : "Create Group")
                        .font(.system(size: 16, weight: .semibold))
                }
                .foregroundStyle(canCreate ? Color.rfNavy : Color.white.opacity(0.35))
                .frame(maxWidth: .infinity)
                .frame(height: 52)
                .background(
                    RoundedRectangle(cornerRadius: 14)
                        .fill(canCreate ? Color.rfGold : Color.white.opacity(0.08))
                )
            }
            .disabled(!canCreate)
        }
    }

    private var canCreate: Bool {
        !newGroupName.trimmingCharacters(in: .whitespaces).isEmpty && !isCreating
    }

    private func createGroup() {
        guard canCreate else { return }
        groupNameFocused = false
        createError = nil
        isCreating = true
        let name = newGroupName.trimmingCharacters(in: .whitespaces)
        Task {
            do {
                let group = try await APIClient.shared.createGroup(name: name)
                await MainActor.run {
                    primaryGroupID = group.id
                    groups.append(GroupItem(id: group.id, name: group.name))
                    newGroupName = ""
                    isCreating = false
                }
            } catch {
                await MainActor.run {
                    createError = UserFacingError.message(for: error)
                    isCreating = false
                }
            }
        }
    }

    private func actionChip(label: String, icon: String, isDestructive: Bool = false, action: @escaping () -> Void) -> some View {
        let tint = isDestructive ? Color(red: 0.90, green: 0.30, blue: 0.30) : Color.rfGold
        return Button(action: action) {
            HStack(spacing: 5) {
                Image(systemName: icon)
                    .font(.system(size: 11, weight: .semibold))
                Text(label)
                    .font(.system(size: 12, weight: .semibold))
            }
            .foregroundStyle(tint)
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(Capsule().fill(tint.opacity(0.12)))
        }
    }
}

// MARK: - How It Works

private struct HowItWorksView: View {
    @Environment(\.dismiss) private var dismiss
    @Environment(\.openURL) private var openURL

    private let steps: [(icon: String, title: String, body: String)] = [
        ("person.2.fill",
         "Choose Your Partners",
         "Invite a partner or join a covenant group of up to 12. You choose the people who receive your notices."),
        ("shield.fill",
         "Turn on Alerts and Blocking",
         "Choose the apps you want help with. Alerts keep an on-device schedule, and your partner is told when you turn that off. Blocking shows Apple's Screen Time shield and turns on Apple's adult web filter. Open Remain Faithful on the shield, then tap Tell my partner to send the time and the words A blocked app was opened. Session Shield keeps those apps shielded until you start Deep Scan. Protected video such as Netflix stays in its own player."),
        ("checkmark.shield.fill",
         "Stay Accountable",
         "Send a check-in when you want to, and review notices with the people you chose."),
    ]

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                dragIndicator()

                HStack {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("How It Works")
                            .font(.system(size: 24, weight: .bold, design: .serif))
                            .foregroundStyle(.white)
                        Text("Three steps to freedom")
                            .font(.system(size: 13))
                            .foregroundStyle(Color.rfGold.opacity(0.75))
                    }
                    Spacer()
                    RFCloseButton { dismiss() }
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 24)

                Divider().overlay(Color.white.opacity(0.08))

                ScrollView(showsIndicators: false) {
                    VStack(spacing: 20) {
                        ForEach(Array(steps.enumerated()), id: \.offset) { index, step in
                            stepCard(number: index + 1, icon: step.icon, title: step.title, body: step.body)
                        }

                        Text("\"Iron sharpens iron, and one man sharpens another.\"")
                            .font(.system(size: 14, weight: .medium, design: .serif))
                            .foregroundStyle(Color.white.opacity(0.55))
                            .multilineTextAlignment(.center)
                            .lineSpacing(4)
                            .padding(.top, 8)

                        Text("— Proverbs 27:17")
                            .font(.system(size: 12))
                            .foregroundStyle(Color.rfGold.opacity(0.65))

                        Button {
                            if let url = URL(string: "https://www.remainfaithful.com/app-guide") {
                                openURL(url)
                            }
                        } label: {
                            Text("See every button explained at remainfaithful.com/app-guide")
                                .font(.system(size: 14, weight: .medium))
                                .foregroundStyle(Color.rfGold)
                                .multilineTextAlignment(.center)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .accessibilityLabel("See every button explained at remain faithful dot com slash app guide")
                        .padding(.top, 8)
                    }
                    .padding(.horizontal, 24)
                    .padding(.vertical, 24)
                }
            }
        }
    }

    private func stepCard(number: Int, icon: String, title: String, body: String) -> some View {
        HStack(alignment: .top, spacing: 16) {
            ZStack {
                Circle()
                    .fill(Color.rfGold.opacity(0.13))
                    .frame(width: 52, height: 52)
                Image(systemName: icon)
                    .font(.system(size: 20))
                    .foregroundStyle(Color.rfGold)
            }

            VStack(alignment: .leading, spacing: 8) {
                HStack(spacing: 8) {
                    Text("0\(number)")
                        .font(.system(size: 11, weight: .bold))
                        .foregroundStyle(Color.rfGold.opacity(0.70))
                        .kerning(1.0)
                    Text(title)
                        .font(.system(size: 16, weight: .bold, design: .serif))
                        .foregroundStyle(.white)
                }
                Text(body)
                    .font(.system(size: 13))
                    .foregroundStyle(Color.white.opacity(0.60))
                    .lineSpacing(4)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(18)
        .background(
            RoundedRectangle(cornerRadius: 16)
                .fill(Color.white.opacity(0.06))
                .overlay(RoundedRectangle(cornerRadius: 16)
                    .stroke(Color.rfGold.opacity(0.14), lineWidth: 1))
        )
    }
}

// MARK: - Shared sheet helpers

private func dragIndicator() -> some View {
    RoundedRectangle(cornerRadius: 3)
        .fill(Color.white.opacity(0.18))
        .frame(width: 40, height: 4)
        .padding(.top, 12)
        .padding(.bottom, 20)
}

private func sheetHeader(title: String, subtitle: String) -> some View {
    HStack {
        VStack(alignment: .leading, spacing: 4) {
            Text(title)
                .font(.system(size: 20, weight: .bold, design: .serif))
                .foregroundStyle(.white)
            Text(subtitle)
                .font(.system(size: 13))
                .foregroundStyle(Color.white.opacity(0.45))
        }
        Spacer()
    }
    .padding(.horizontal, 24)
    .padding(.bottom, 20)
}

// MARK: - Covenant sheet

private let settingsCovenantText = """
We, the members of this accountability group, covenant together before God and one another to:

1. PURSUE PURITY — We commit to actively pursue sexual purity in thought, word, and deed, recognizing that our bodies are temples of the Holy Spirit.

2. WALK IN HONESTY — We will be completely truthful about our struggles, failures, and victories, refusing to hide in shame or deceive those who stand with us.

3. PRAY FAITHFULLY — We commit to pray regularly for each member of this group, lifting one another up in times of temptation and weakness.

4. RESPOND QUICKLY — When a brother sends an alert, we will respond promptly with encouragement, prayer, and accountability — no judgment, only grace.

5. GUARD ONE ANOTHER — We take responsibility for one another's spiritual health. We will reach out when we see a brother struggling, not waiting for them to ask.

6. HOLD CONFIDENCE — What is shared in this group stays in this group. We maintain trust by protecting each other's vulnerabilities.

7. PRESS FORWARD — We refuse to be defined by our failures. We will spur one another toward the grace of Jesus Christ and the freedom He provides.

Signed and agreed upon this day, before God and this brotherhood.
"""

private struct SettingsCovenantSheet: View {
    @Environment(\.dismiss) private var dismiss
    @AppStorage("primaryGroupID") private var primaryGroupID = 0
    @State private var bodyText = settingsCovenantText
    @State private var subtitle = "Loading…"
    @State private var isLoading = true

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                RoundedRectangle(cornerRadius: 3)
                    .fill(Color.white.opacity(0.18))
                    .frame(width: 40, height: 4)
                    .padding(.top, 12)
                    .padding(.bottom, 20)

                HStack {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("Group Covenant")
                            .font(.system(size: 20, weight: .bold, design: .serif))
                            .foregroundStyle(.white)
                        Text(subtitle)
                            .font(.system(size: 13))
                            .foregroundStyle(Color.rfGold.opacity(0.75))
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    Spacer()
                    RFCloseButton { dismiss() }
                    .accessibilityLabel("Close")
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 20)

                Divider().overlay(Color.white.opacity(0.08))

                if isLoading {
                    Spacer()
                    ProgressView().tint(Color.rfGold)
                    Spacer()
                } else {
                    ScrollView(showsIndicators: false) {
                        Text(bodyText)
                            .font(.system(size: 14, design: .serif))
                            .foregroundStyle(Color.white.opacity(0.85))
                            .lineSpacing(6)
                            .padding(24)
                    }
                }
            }
        }
        .task { await load() }
    }

    @MainActor
    private func load() async {
        guard primaryGroupID > 0, APIClient.shared.isAuthenticated else {
            bodyText = settingsCovenantText
            subtitle = "You are not in a group yet. This is a sample."
            isLoading = false
            return
        }
        do {
            let group = try await APIClient.shared.getGroup(id: primaryGroupID)
            let saved = (group.covenant ?? "").trimmingCharacters(in: .whitespacesAndNewlines)
            if saved.isEmpty {
                bodyText = settingsCovenantText
                subtitle = "Your group has not saved its own wording yet. This is a sample."
            } else {
                bodyText = saved
                subtitle = "Saved for your group"
            }
        } catch {
            bodyText = settingsCovenantText
            subtitle = "Could not load your group's covenant. This is a sample."
        }
        isLoading = false
    }
}

// MARK: - Activity log sheet

private struct ActivityLogSheet: View {
    @Environment(\.dismiss) private var dismiss
    @State private var events:    [ActivityEvent] = []
    @State private var isLoading = false
    @State private var loadError: String?

    var body: some View {
        ZStack {
            Color(red: 0.07, green: 0.11, blue: 0.24).ignoresSafeArea()
            VStack(spacing: 0) {
                RoundedRectangle(cornerRadius: 3)
                    .fill(Color.white.opacity(0.18))
                    .frame(width: 40, height: 4)
                    .padding(.top, 12)
                    .padding(.bottom, 20)

                HStack {
                    VStack(alignment: .leading, spacing: 4) {
                        Text("My Activity Log")
                            .font(.system(size: 20, weight: .bold, design: .serif))
                            .foregroundStyle(.white)
                        Text("Your complete monitoring history")
                            .font(.system(size: 13))
                            .foregroundStyle(Color.white.opacity(0.45))
                    }
                    Spacer()
                    RFCloseButton { dismiss() }
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 24)

                Divider().overlay(Color.white.opacity(0.08))

                if isLoading {
                    Spacer()
                    ProgressView().tint(Color.rfGold).scaleEffect(1.2)
                    Spacer()
                } else if let err = loadError {
                    Spacer()
                    VStack(spacing: 12) {
                        Image(systemName: "exclamationmark.triangle")
                            .font(.system(size: 32))
                            .foregroundStyle(Color.rfGold.opacity(0.55))
                        Text(err)
                            .font(.system(size: 14))
                            .foregroundStyle(Color.white.opacity(0.5))
                            .multilineTextAlignment(.center)
                        Button("Try Again") { Task { await load() } }
                            .font(.system(size: 14, weight: .semibold))
                            .foregroundStyle(Color.rfGold)
                    }
                    .padding(.horizontal, 40)
                    Spacer()
                } else if events.isEmpty {
                    Spacer()
                    VStack(spacing: 12) {
                        Image(systemName: "checkmark.shield.fill")
                            .font(.system(size: 38))
                            .foregroundStyle(Color(red: 0.20, green: 0.78, blue: 0.45).opacity(0.55))
                        Text("No flagged activity")
                            .font(.system(size: 16, weight: .semibold))
                            .foregroundStyle(.white)
                        Text("Your monitoring history will appear here.")
                            .font(.system(size: 14))
                            .foregroundStyle(Color.white.opacity(0.45))
                            .multilineTextAlignment(.center)
                    }
                    Spacer()
                } else {
                    ScrollView(showsIndicators: false) {
                        LazyVStack(spacing: 8) {
                            ForEach(events) { event in
                                LogRow(event: event)
                            }
                        }
                        .padding(.horizontal, 20)
                        .padding(.vertical, 16)
                    }
                }
            }
        }
        .task { await load() }
    }

    @MainActor
    private func load() async {
        guard APIClient.shared.isAuthenticated else { return }
        isLoading = true
        loadError = nil
        defer { isLoading = false }
        do {
            let remote = try await APIClient.shared.listEvents()
            events = remote.compactMap { ActivityEvent.from(remote: $0) }
        } catch {
            loadError = "Couldn't load history. Tap to retry."
        }
    }
}

private struct LogRow: View {
    let event: ActivityEvent

    var body: some View {
        HStack(spacing: 14) {
            ZStack {
                Circle()
                    .fill(event.category.tint.opacity(0.14))
                    .frame(width: 42, height: 42)
                Image(systemName: event.category.icon)
                    .font(.system(size: 16))
                    .foregroundStyle(event.category.tint)
            }

            VStack(alignment: .leading, spacing: 3) {
                Text(event.category.rawValue)
                    .font(.system(size: 14, weight: .semibold))
                    .foregroundStyle(.white)
                Text(event.description)
                    .font(.system(size: 12))
                    .foregroundStyle(Color.white.opacity(0.48))
                    .lineLimit(1)
            }

            Spacer(minLength: 8)

            VStack(alignment: .trailing, spacing: 5) {
                Text(event.severity.rawValue.uppercased())
                    .font(.system(size: 10, weight: .bold))
                    .kerning(0.5)
                    .foregroundStyle(event.severity.color)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 3)
                    .background(Capsule().fill(event.severity.color.opacity(0.14)))
                Text(event.fullTimestamp)
                    .font(.system(size: 11))
                    .foregroundStyle(Color.white.opacity(0.32))
            }
        }
        .padding(14)
        .background(
            RoundedRectangle(cornerRadius: 14)
                .fill(Color.white.opacity(0.06))
                .overlay(RoundedRectangle(cornerRadius: 14)
                    .stroke(Color.white.opacity(0.07), lineWidth: 1))
        )
    }
}

// Shown on Home and Settings while an email still needs to be added or confirmed.
struct EmailConfirmBanner: View {
    @ObservedObject private var auth = AuthState.shared
    @State private var note: String?
    @State private var sending = false
    @State private var showProfile = false

    var body: some View {
        Group {
            if let pending = auth.pendingEmail, !pending.isEmpty {
                card(
                    title: "Confirm your new email",
                    detail: "We sent a link to \(pending). Open it, then come back.",
                    buttonTitle: nil,
                    action: nil
                )
            } else if auth.emailRequired {
                card(
                    title: "Add an email",
                    detail: "This sign-in does not have an email yet. Add one in your profile and confirm it.",
                    buttonTitle: "Add email",
                    action: { showProfile = true }
                )
            } else if auth.currentUser?.emailVerified == false {
                card(
                    title: "Confirm your email",
                    detail: "Open the link we sent. Then you can accept a partner.",
                    buttonTitle: sending ? "Sending" : "Resend",
                    action: resend
                )
            }
        }
        .task { await auth.refreshFromAPI() }
        .sheet(isPresented: $showProfile) {
            EditProfileSheet()
                .presentationDetents([.medium])
        }
    }

    private func card(title: String, detail: String, buttonTitle: String?, action: (() -> Void)?) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            Text(title)
                .font(.system(size: 16, weight: .semibold))
                .foregroundStyle(.white)
            Text(detail)
                .font(.subheadline)
                .foregroundStyle(Color.white.opacity(0.78))
                .fixedSize(horizontal: false, vertical: true)
            if let note {
                Text(note)
                    .font(.footnote)
                    .foregroundStyle(Color.rfGold)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if let buttonTitle, let action {
                Button(action: action) {
                    Text(buttonTitle)
                        .font(.footnote.weight(.semibold))
                        .foregroundStyle(Color.rfNavy)
                        .padding(.horizontal, 16)
                        .frame(minHeight: 44)
                        .background(Capsule().fill(Color.rfGold))
                }
                .disabled(sending && buttonTitle != "Add email")
            }
        }
        .padding(16)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .fill(Color.rfGold.opacity(0.12))
                .overlay(
                    RoundedRectangle(cornerRadius: 16, style: .continuous)
                        .stroke(Color.rfGold.opacity(0.55), lineWidth: 1)
                )
        )
    }

    private func resend() {
        guard !sending else { return }
        sending = true
        Task {
            do {
                let message = try await APIClient.shared.resendVerification()
                await MainActor.run {
                    note = message
                    sending = false
                }
            } catch {
                await MainActor.run {
                    note = UserFacingError.message(for: error)
                    sending = false
                }
            }
        }
    }
}

#Preview {
    SettingsView()
        .environmentObject(AppState.shared)
}
