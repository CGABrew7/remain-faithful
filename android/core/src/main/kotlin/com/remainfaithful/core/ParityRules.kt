package com.remainfaithful.core

/** Screens shown before a system permission keep a neutral button. */
object PermissionPromptCopy {
    const val continueButton = "Continue"
    const val waiting = "Waiting for permission"
    const val usageTitle = "Usage access"
    const val overlayTitle = "Display over other apps"
    const val notifyTitle = "Notifications"
    const val foregroundTitle = "Keep Alerts and Blocking running"
    const val foregroundBody =
        "Remain Faithful uses a visible notification so Alerts and Blocking can stay on while you use other apps. The notice stays on this phone. Your partner receives an alert category, a short summary, and a heartbeat."
    const val leaveOff = "Skip for now. Monitoring stays off"
    const val leaveOffDetail = "Without usage access, Alerts and Blocking stay off."
}

object AppleAccountPath {
    const val loginHint =
        "If you created this account with Sign in with Apple, use Forgot Password with the email on that account. That sets a password you can use on this phone."
    const val hideMyEmail =
        "If Apple hid your email, use the Hide My Email address shown for Remain Faithful on the iPhone."
    const val noMailbox =
        "This Apple account has no mailbox on file. Open Remain Faithful on the iPhone, add an email in Edit Profile, then use Forgot Password here."

    fun placeholderMailbox(email: String): Boolean {
        val value = email.trim().lowercase()
        if (!value.endsWith("@privaterelay.appleid.com")) return false
        val local = value.substringBefore("@")
        return local.isNotEmpty() && local.none { it == '.' } && local.length >= 20
    }
}

object CoachWarmth {
    private val warmLines = listOf(
        "A quiet minute with Remain Faithful can help you stay steady.",
        "You are not walking this alone. A short check-in is enough.",
        "Take a breath. A brief check-in can keep the day on track.",
        "Remain Faithful is here. A short check-in can keep you steady.",
    )

    fun checkInBody(helperOn: Boolean, dayOfYear: Int): String {
        if (!helperOn) return Copy.checkInBody
        val index = ((dayOfYear - 1).coerceAtLeast(0)) % warmLines.size
        return warmLines[index]
    }
}

object CheckInRules {
    val statuses = listOf(
        "steady" to "Steady",
        "need_support" to "Asking for support",
        "slipped" to "Had a slip",
    )
    const val maxNote = 140
    const val reminderHour = 20
    const val reminderTitle = "Daily check-in"
    const val reminderBody = "Open Remain Faithful to send today's check-in."
    const val notificationType = "DAILY_CHECK_IN"
    const val sendTitle = "Send a check-in"
    const val sendBody =
        "Your partner receives the status you pick, the note you write, whether Blocking and Session Shield are on, whether Alerts are on, whether Deep Scan is running, and the time."
    const val remindOnce = "Remind me once a day"
    const val sendButton = "Send check-in"
    const val sent = "Sent."
    const val retry = "Still on this phone. Try again when you have a connection."

    fun cleanNote(note: String): String =
        note.replace('\n', ' ').replace('\r', ' ').trim().take(maxNote)

    fun validStatus(status: String): Boolean = statuses.any { it.first == status }
}

object SessionShieldCopy {
    const val title = "Session Shield"
    const val onDetail = "Chosen apps stay covered until you enter the Partner PIN."
    const val offDetail = "Off. Blocking follows the switch you set."
    const val turnedOff = "Session Shield was turned off."
}
