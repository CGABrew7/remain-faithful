package com.remainfaithful.app.data

import android.content.Context
import android.content.SharedPreferences
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey
import com.remainfaithful.core.CoachKeys
import com.remainfaithful.core.CoachPolicy
import com.remainfaithful.core.DayOffset
import com.remainfaithful.core.CoachSignals
import com.remainfaithful.core.DevicePolicy
import com.remainfaithful.core.FutureSelfFiles
import com.remainfaithful.core.HeartbeatPolicy
import com.remainfaithful.core.Payloads
import java.time.LocalDate
import java.time.ZonedDateTime

class Repository private constructor(context: Context) {
    private val app = context.applicationContext
    private val prefs: SharedPreferences = openPrefs(app)
    private val api = ApiClient(
        baseUrl = com.remainfaithful.app.BuildConfig.API_BASE_URL,
        tokenProvider = { token },
        onToken = { saveToken(it) },
    )

    var token: String?
        get() = prefs.getString(KEY_TOKEN, null)
        private set(value) {
            val editor = prefs.edit()
            if (value == null) editor.remove(KEY_TOKEN) else editor.putString(KEY_TOKEN, value)
            editor.apply()
        }

    val isSignedIn: Boolean get() = !token.isNullOrBlank()

    fun saveSession(session: AuthSession) {
        val previous = userId
        if (previous != 0L && previous != session.user.id) wipePersonal()
        token = session.token
        prefs.edit()
            .putLong(KEY_USER_ID, session.user.id)
            .putString(KEY_NAME, session.user.name)
            .putString(KEY_EMAIL, session.user.email)
            .putBoolean(KEY_VERIFIED, session.user.emailVerified != false)
            .putString(KEY_PENDING, session.user.pendingEmail)
            .putString(KEY_CREATED, session.user.createdAt)
            .apply()
    }

    fun saveUser(user: RemoteUser) {
        prefs.edit()
            .putLong(KEY_USER_ID, user.id)
            .putString(KEY_NAME, user.name)
            .putString(KEY_EMAIL, user.email)
            .putBoolean(KEY_VERIFIED, user.emailVerified != false)
            .putString(KEY_PENDING, user.pendingEmail)
            .putString(KEY_CREATED, user.createdAt)
            .apply()
    }

    fun saveToken(value: String) {
        token = value
    }

    val userId: Long get() = prefs.getLong(KEY_USER_ID, 0L)
    val userName: String get() = prefs.getString(KEY_NAME, "").orEmpty()
    val userEmail: String get() = prefs.getString(KEY_EMAIL, "").orEmpty()
    val emailVerified: Boolean get() = prefs.getBoolean(KEY_VERIFIED, true)
    val pendingEmail: String? get() = prefs.getString(KEY_PENDING, null)

    var onboardingDone: Boolean
        get() = prefs.getBoolean(KEY_ONBOARDING, false)
        set(value) { prefs.edit().putBoolean(KEY_ONBOARDING, value).apply() }

    var tourVersion: Int
        get() = prefs.getInt(KEY_TOUR, 0)
        set(value) { prefs.edit().putInt(KEY_TOUR, value).apply() }

    var alertsOn: Boolean
        get() = prefs.getBoolean(KEY_ALERTS, false)
        set(value) { prefs.edit().putBoolean(KEY_ALERTS, value).apply() }

    var blockingOn: Boolean
        get() = prefs.getBoolean(KEY_BLOCKING, false)
        set(value) { prefs.edit().putBoolean(KEY_BLOCKING, value).apply() }

    var lockoutOn: Boolean
        get() = prefs.getBoolean(KEY_LOCKOUT, false)
        set(value) { prefs.edit().putBoolean(KEY_LOCKOUT, value).apply() }

    var deepScanRunning: Boolean
        get() = prefs.getBoolean(KEY_SCAN, false)
        set(value) { prefs.edit().putBoolean(KEY_SCAN, value).apply() }

    var lastFrameAt: Long
        get() = prefs.getLong(KEY_FRAME, 0L)
        set(value) { prefs.edit().putLong(KEY_FRAME, value).apply() }

    var primaryGroupId: Long
        get() = prefs.getLong(KEY_GROUP, 0L)
        set(value) { prefs.edit().putLong(KEY_GROUP, value).apply() }

    var supportTaps: Int
        get() = prefs.getInt(KEY_TAPS, 0)
        set(value) { prefs.edit().putInt(KEY_TAPS, value).apply() }

    var revocationSent: Boolean
        get() = prefs.getBoolean(KEY_REVOKED, false)
        set(value) { prefs.edit().putBoolean(KEY_REVOKED, value).apply() }

    var chosenPackages: Set<String>
        get() = prefs.getStringSet(KEY_PACKAGES, emptySet()).orEmpty()
        set(value) { prefs.edit().putStringSet(KEY_PACKAGES, value.toSet()).apply() }

    fun alertedToday(): Set<String> {
        val today = LocalDate.now().toString()
        if (prefs.getString(KEY_ALERT_DAY, "") != today) return emptySet()
        return prefs.getStringSet(KEY_ALERTED, emptySet()).orEmpty()
    }

    fun markAlerted(packages: Set<String>) {
        if (packages.isEmpty()) return
        val today = LocalDate.now().toString()
        val current = if (prefs.getString(KEY_ALERT_DAY, "") == today) alertedToday() else emptySet()
        prefs.edit()
            .putString(KEY_ALERT_DAY, today)
            .putStringSet(KEY_ALERTED, current + packages)
            .apply()
    }

    fun clearSession() {
        alertsOn = false
        blockingOn = false
        deepScanRunning = false
        wipePersonal()
        token = null
        prefs.edit()
            .remove(KEY_USER_ID)
            .remove(KEY_NAME)
            .remove(KEY_EMAIL)
            .apply()
    }

    fun api(): ApiClient = api

    val deviceId: String
        get() {
            val existing = prefs.getString(KEY_DEVICE, null)
            if (existing != null && DevicePolicy.validId(existing)) return existing
            val created = DevicePolicy.newId()
            prefs.edit().putString(KEY_DEVICE, created).apply()
            return created
        }

    var removedNotice: Boolean
        get() = prefs.getBoolean(KEY_REMOVED, false)
        set(value) { prefs.edit().putBoolean(KEY_REMOVED, value).apply() }

    fun sendHeartbeat() {
        if (!isSignedIn) return
        val since = if (lastFrameAt == 0L) null else System.currentTimeMillis() - lastFrameAt
        val screen = HeartbeatPolicy.screen(alertsOn, blockingOn, deepScanRunning, since) ?: return
        try {
            api.heartbeat(HeartbeatPolicy.body(screen, deviceId))
        } catch (e: ApiException) {
            if (DevicePolicy.removed(e.status, e.code)) parkRemoved()
            throw e
        }
    }

    fun reclaim() {
        if (!isSignedIn) return
        api.reclaimDevice(DevicePolicy.reclaimBody(deviceId))
        removedNotice = false
    }

    fun reportMonitoring(on: Boolean) {
        if (!isSignedIn) return
        try {
            api.reportDevice(DevicePolicy.reportBody(deviceId, on))
        } catch (e: ApiException) {
            if (DevicePolicy.removed(e.status, e.code)) parkRemoved()
            throw e
        }
    }

    fun listDevices(): List<RemoteDevice> = api.listDevices()

    fun removeDevice(id: String) {
        if (!DevicePolicy.validId(id)) return
        api.removeDevice(id)
    }

    fun parkRemoved() {
        alertsOn = false
        blockingOn = false
        deepScanRunning = false
        removedNotice = true
    }

    fun sendSignals(usageGranted: Boolean) {
        if (!isSignedIn) return
        api.signals(
            Payloads.signals(
                usageGranted = usageGranted,
                monitoredCount = chosenPackages.size,
                appVersion = com.remainfaithful.app.BuildConfig.VERSION_NAME,
                supportTaps = supportTaps,
            ),
        )
    }

    fun registerPush(pushToken: String) {
        if (!isSignedIn || pushToken.isBlank()) return
        api.registerDevice(Payloads.deviceToken(pushToken))
    }

    fun protection(type: String, detail: String) {
        if (!isSignedIn) return
        val offset = if (type == CoachPolicy.alertType) {
            DayOffset.minutes(ZonedDateTime.now().offset.totalSeconds)
        } else {
            null
        }
        val named = if (type == CoachPolicy.alertType) null else deviceId
        api.protection(Payloads.protection(type, detail, named), offset)
    }

    fun wipePersonal() {
        val hadCoach = prefs.contains(KEY_COACH)
        val coach = prefs.getBoolean(KEY_COACH, false)
        val editor = prefs.edit()
        CoachKeys.all.forEach { editor.remove(it) }
        editor.remove(KEY_BLUR)
        editor.apply()
        FutureSelfFiles.wipe(app.filesDir)
        if (hadCoach) {
            prefs.edit().putBoolean(KEY_COACH, coach).apply()
        } else {
            applyCoachInstallDefaults()
        }
    }

    fun coachSignals(now: ZonedDateTime = ZonedDateTime.now()): CoachSignals {
        val clock = CoachPolicy.clock(now)
        val day = CoachPolicy.dayKey(clock)
        val prompt = prefs.getLong(KEY_PROMPT, 0L)
        val nudge = prefs.getLong(KEY_NUDGE, 0L)
        val threshold = prefs.getLong(KEY_THRESHOLD, 0L)
        val opens = if (prefs.getString(KEY_BLOCK_DAY, "") == day) prefs.getInt(KEY_BLOCK_COUNT, 0) else 0
        return CoachSignals(
            enabled = prefs.getBoolean(KEY_COACH, true),
            partnerNudgeEnabled = prefs.getBoolean(KEY_PARTNER, false),
            imAway = prefs.getBoolean(KEY_AWAY, false),
            lateStartHour = prefs.getInt(KEY_LATE_START, CoachPolicy.defaultLateStart),
            lateEndHour = prefs.getInt(KEY_LATE_END, CoachPolicy.defaultLateEnd),
            missedCheckIn = prefs.getString(KEY_CHECKED, "") != day,
            shieldOpensToday = opens,
            thresholdFresh = threshold > 0L && now.toInstant().toEpochMilli() - threshold <= 12L * 60 * 60 * 1000,
            recentSession = deepScanRunning || (lastFrameAt > 0L && System.currentTimeMillis() - lastFrameAt <= 2L * 60 * 60 * 1000),
            lastPromptAt = prompt.takeIf { it > 0L },
            lastNudge = nudge.takeIf { it > 0L }?.let { millis ->
                CoachPolicy.clock(java.time.Instant.ofEpochMilli(millis).atZone(now.zone))
            },
        )
    }

    fun setCoach(on: Boolean) { prefs.edit().putBoolean(KEY_COACH, on).apply() }

    private fun applyCoachInstallDefaults() {
        if (!prefs.getBoolean(KEY_COACH_APPLIED, false)) {
            val existingAccount = onboardingDone || userId != 0L || !token.isNullOrBlank()
            if (existingAccount) prefs.edit().putBoolean(KEY_COACH_UPDATER, true).apply()
            prefs.edit().putBoolean(KEY_COACH_APPLIED, true).apply()
        }
        if (prefs.getBoolean(KEY_COACH_UPDATER, false) && !prefs.contains(KEY_COACH)) {
            prefs.edit().putBoolean(KEY_COACH, false).apply()
        }
    }
    fun setPartnerNudge(on: Boolean) { prefs.edit().putBoolean(KEY_PARTNER, on).apply() }
    fun setAway(on: Boolean) { prefs.edit().putBoolean(KEY_AWAY, on).apply() }
    fun setLateStart(hour: Int) { prefs.edit().putInt(KEY_LATE_START, hour).apply() }
    fun setLateEnd(hour: Int) { prefs.edit().putInt(KEY_LATE_END, hour).apply() }

    var writingHelper: Boolean
        get() = prefs.getBoolean(KEY_WRITING, false)
        set(value) { prefs.edit().putBoolean(KEY_WRITING, value).apply() }

    var checkInReminder: Boolean
        get() = prefs.getBoolean(KEY_REMINDER, false)
        set(value) { prefs.edit().putBoolean(KEY_REMINDER, value).apply() }

    var foregroundDisclosed: Boolean
        get() = prefs.getBoolean(KEY_FOREGROUND, false)
        set(value) { prefs.edit().putBoolean(KEY_FOREGROUND, value).apply() }

    var pendingInviteToken: String?
        get() = prefs.getString(KEY_INVITE_TOKEN, null)
        set(value) {
            val editor = prefs.edit()
            if (value.isNullOrBlank()) editor.remove(KEY_INVITE_TOKEN) else editor.putString(KEY_INVITE_TOKEN, value)
            editor.apply()
        }

    var pendingInviteType: String?
        get() = prefs.getString(KEY_INVITE_TYPE, null)
        set(value) {
            val editor = prefs.edit()
            if (value.isNullOrBlank()) editor.remove(KEY_INVITE_TYPE) else editor.putString(KEY_INVITE_TYPE, value)
            editor.apply()
        }

    fun markCoachPrompt(now: ZonedDateTime = ZonedDateTime.now()) {
        prefs.edit().putLong(KEY_PROMPT, now.toInstant().toEpochMilli()).apply()
    }

    fun markCoachNudge(now: ZonedDateTime = ZonedDateTime.now()) {
        prefs.edit().putLong(KEY_NUDGE, now.toInstant().toEpochMilli()).apply()
    }

    fun markCheckedIn(now: ZonedDateTime = ZonedDateTime.now()) {
        prefs.edit().putString(KEY_CHECKED, CoachPolicy.dayKey(CoachPolicy.clock(now))).apply()
    }

    fun noteShieldOpen(now: ZonedDateTime = ZonedDateTime.now()) {
        val day = CoachPolicy.dayKey(CoachPolicy.clock(now))
        val count = if (prefs.getString(KEY_BLOCK_DAY, "") == day) prefs.getInt(KEY_BLOCK_COUNT, 0) else 0
        prefs.edit().putString(KEY_BLOCK_DAY, day).putInt(KEY_BLOCK_COUNT, count + 1).apply()
    }

    fun queueCoachNudge() {
        if (userId == 0L) return
        prefs.edit().putLong(KEY_PENDING_NUDGE, userId).apply()
    }

    fun pendingCoachNudgeFor(user: Long): Boolean {
        val pending = prefs.getLong(KEY_PENDING_NUDGE, 0L)
        if (pending == 0L) return false
        if (pending != user) {
            prefs.edit().remove(KEY_PENDING_NUDGE).apply()
            return false
        }
        return true
    }

    fun clearCoachNudge() {
        prefs.edit().remove(KEY_PENDING_NUDGE).apply()
    }

    var blurSensitivity: Float
        get() = prefs.getFloat(KEY_BLUR, 0.55f)
        set(value) { prefs.edit().putFloat(KEY_BLUR, value).apply() }

    init {
        applyCoachInstallDefaults()
    }

    companion object {
        @Volatile private var instance: Repository? = null

        fun get(context: Context): Repository =
            instance ?: synchronized(this) {
                instance ?: Repository(context.applicationContext).also { instance = it }
            }

        private const val KEY_TOKEN = "auth_token"
        private const val KEY_USER_ID = "user_id"
        private const val KEY_NAME = "user_name"
        private const val KEY_EMAIL = "user_email"
        private const val KEY_VERIFIED = "email_verified"
        private const val KEY_PENDING = "pending_email"
        private const val KEY_CREATED = "created_at"
        private const val KEY_ONBOARDING = "onboarding_done"
        private const val KEY_TOUR = "tour_version"
        private const val KEY_ALERTS = "alerts_on"
        private const val KEY_BLOCKING = "blocking_on"
        private const val KEY_LOCKOUT = "lockout_on"
        private const val KEY_SCAN = "deep_scan"
        private const val KEY_FRAME = "last_frame"
        private const val KEY_GROUP = "primary_group"
        private const val KEY_TAPS = "support_taps"
        private const val KEY_REVOKED = "revocation_sent"
        private const val KEY_PACKAGES = "chosen_packages"
        private const val KEY_ALERT_DAY = "alert_day"
        private const val KEY_ALERTED = "alerted_packages"
        private const val KEY_DEVICE = "device_id"
        private const val KEY_REMOVED = "device_removed_notice"
        private const val KEY_COACH = "coachEnabled"
        private const val KEY_COACH_APPLIED = "coachInstallDefaultsApplied"
        private const val KEY_COACH_UPDATER = "coachUpdateDefaults"
        private const val KEY_PARTNER = "coachPartnerNudgeEnabled"
        private const val KEY_LATE_START = "coachLateNightStart"
        private const val KEY_LATE_END = "coachLateNightEnd"
        private const val KEY_AWAY = "imAway"
        private const val KEY_PROMPT = "coachLastLocalPromptAt"
        private const val KEY_NUDGE = "coachLastPartnerNudgeAt"
        private const val KEY_THRESHOLD = "coachThresholdReachedAt"
        private const val KEY_BLOCK_COUNT = "blockedOpenCountToday"
        private const val KEY_BLOCK_DAY = "blockedOpenDay"
        private const val KEY_CHECKED = "coachCheckedInDay"
        private const val KEY_PENDING_NUDGE = "coachPendingNudgeUser"
        private const val KEY_BLUR = "blurSensitivity"
        private const val KEY_WRITING = "coachWritingHelper"
        private const val KEY_REMINDER = "dailyCheckInReminderOn"
        private const val KEY_INVITE_TOKEN = "pendingInviteToken"
        private const val KEY_INVITE_TYPE = "pendingInviteType"
        private const val KEY_FOREGROUND = "foregroundDisclosed"
    }
}

private fun openPrefs(context: Context): SharedPreferences {
    return try {
        val masterKey = MasterKey.Builder(context)
            .setKeyScheme(MasterKey.KeyScheme.AES256_GCM)
            .build()
        EncryptedSharedPreferences.create(
            context,
            "rf_secure",
            masterKey,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM,
        )
    } catch (_: Exception) {
        context.getSharedPreferences("rf_secure_fallback", Context.MODE_PRIVATE)
    }
}
