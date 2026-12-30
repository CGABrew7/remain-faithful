package com.remainfaithful.core

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class ParityRulesTest {
    @Test
    fun inviteLinksParseTokenAndJoinPaths() {
        val partner = InviteLinks.parse("https://www.remainfaithful.com/invite?token=abc123&type=partner")
        assertEquals("abc123", partner?.token)
        assertEquals("partner", partner?.type)

        val group = InviteLinks.parse("https://remainfaithful.com/accept-invite?token=g1&type=group")
        assertEquals("g1", group?.token)
        assertEquals("group", group?.type)

        val join = InviteLinks.parse("https://www.remainfaithful.com/join/12")
        assertEquals(12L, join?.groupId)
        assertNull(join?.token)

        val custom = InviteLinks.parse("remainfaithful://invite?token=zz&type=partner")
        assertEquals("zz", custom?.token)

        val openApp = InviteLinks.parse("remainfaithful://invite?group=12")
        assertEquals(12L, openApp?.groupId)

        assertNull(InviteLinks.parse("https://example.com/invite?token=abc"))
        assertEquals("https://www.remainfaithful.com/join/12", InviteLinks.groupJoin(12))
    }

    @Test
    fun appleAccountsNeedAPasswordPath() {
        assertTrue(AppleAccountPath.loginHint.contains("Forgot Password"))
        assertTrue(AppleAccountPath.placeholderMailbox("abcdefghijklmnopqrstuvwx@privaterelay.appleid.com"))
        assertFalse(AppleAccountPath.placeholderMailbox("ada@example.com"))
        assertFalse(AppleAccountPath.placeholderMailbox("hidden.user@privaterelay.appleid.com"))
    }

    @Test
    fun writingHelperStaysOnThePhoneAndKeepsTheDefaultWhenOff() {
        assertEquals(Copy.checkInBody, CoachWarmth.checkInBody(false, 10))
        val warm = CoachWarmth.checkInBody(true, 10)
        assertTrue(warm.isNotBlank())
        assertTrue(warm != Copy.checkInBody)
        assertFalse(warm.contains("\u2014"))
        assertFalse(warm.contains("\u2013"))
        assertEquals("Fresh wording for check-ins", Copy.writingHelper)
    }

    @Test
    fun checkInNoteAndPermissionCopyStayNeutral() {
        assertEquals("Steady", CheckInRules.statuses.first().second)
        assertTrue(CheckInRules.validStatus("need_support"))
        assertFalse(CheckInRules.validStatus("secret"))
        assertEquals(140, CheckInRules.cleanNote("a".repeat(200)).length)
        assertEquals("Continue", PermissionPromptCopy.continueButton)
        assertEquals("Session Shield", SessionShieldCopy.title)
        assertEquals("Session Shield", Copy.giftShield)
        assertTrue(Copy.usageBody.contains("Images") || Copy.usageBody.contains("images"))
        assertTrue(Copy.forgotSent("ada@example.com").contains("RemainFaithful.com"))
        assertFalse(Copy.forgotSent("ada@example.com").contains("remainfaithful.com"))
    }

    @Test
    fun permissionActionOnHomeIsContinue() {
        val status = MonitoringStatus.make(false, 0, false, false, false, deepScanAvailable = false)
        assertEquals(PermissionPromptCopy.continueButton, status.actionTitle)
    }
}
