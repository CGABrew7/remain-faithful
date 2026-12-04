# Remain Faithful App Store Submission Package

**Version:** 1.0.5 (148)  
**Bundle ID:** `com.remainfaithful.app`  
**Target:** iOS 17+ iPhone  
**Account:** Woodfield Foundation, Inc., team JM3RX5M7J9  
**EOW goal:** TestFlight internal, then Submit for Review

This file is the paste-ready App Store Connect package plus the steps only Jeff can perform. Agents cannot click Submit in App Store Connect, cannot approve the Family Controls distribution entitlement, and cannot archive from Xcode.

---

## Current status (2026-09-22)

| Item | Status |
|---|---|
| Website `https://www.remainfaithful.com` | Live |
| API `https://remain-faithful-api.fly.dev/health` | Live `{"status":"ok"}` |
| Protection stack (Family Controls + DeviceActivity + Shield + Deep Scan + Partner PIN + App Lockout) | In source |
| Heartbeat silence sweep (every 5 min, default 30 min) | Wired in `main.go` |
| Woodfield Stripe Payment Links (8 amounts) | Live on `donate.stripe.com` (PR #19) |
| App Store listing | **Not submitted** |
| Family Controls **distribution** entitlement | **Jeff must confirm Apple approved it for this Team ID** |
| TestFlight build | **Jeff must archive + upload from Xcode** |

---

## What only Jeff can do (do these in order)

1. **Apple Developer → Certificates, Identifiers & Profiles**  
   Confirm App ID `com.remainfaithful.app` has:
   - Push Notifications
   - Sign in with Apple
   - App Groups `group.org.woodfieldfoundation.remainfaithful`
   - **Family Controls** (distribution, not just development)
   If Family Controls shows “Development only,” request the distribution entitlement from Apple *today*. Without it, TestFlight external and App Store will fail signing.

2. **Open the existing app (Apple ID 6774615426) and add version 1.0.5.**  
   Name: Remain Faithful  
   Primary language: English (US)  
   Bundle ID: `com.remainfaithful.app`  
   The live app record stays in place. Add version 1.0.5 on that record.

3. **Archive in Xcode**  
   Scheme: `RemainFaithful`  
   Destination: Any iOS Device (arm64)  
   Product → Archive → Distribute App → App Store Connect → Upload  
   Include all extensions: screenshare (`com.remainfaithful.app.screenshare`), activity monitor (`com.remainfaithful.app.activitymonitor`), shield config (`com.remainfaithful.app.blockscreen`), and Shield Action (`com.remainfaithful.app.blockaction`). Team ID `JM3RX5M7J9`.

4. **TestFlight internal**  
   Add Jeff and one or two partners as internal testers. Walk the protection checklist below on a real iPhone before submitting.

5. **Confirm Woodfield Stripe account name**  
   Open any Payment Link. The Stripe Checkout header must show Woodfield Foundation, Inc. Receipts that will be called tax-deductible must show the 501(c)(3) legal name and EIN.

6. **Paste listing copy** from this file into App Store Connect (name, subtitle, description, keywords, what’s new, review notes, privacy nutrition).

7. **Screenshots**  
   Required: 6.7" (iPhone 16 Pro Max / 15 Pro Max) and 6.1" (iPhone 16 / 15). Optional 5.5".  
   Capture from TestFlight: Onboarding, Dashboard (protection on), Group / partner invite, App Restrictions (FamilyActivityPicker after auth), Alert detail (metadata only).

8. **Submit for Review**  
   Only after TestFlight protection checklist is green and Family Controls distribution entitlement is approved.

---

## App Store Connect listing (paste-ready)

### Name
Remain Faithful

### Subtitle (30 characters max)
Free peer accountability

### Promotional text (170 characters, optional)
Always-on app blocking for the apps you choose. Partners receive a category, and the time. Free forever.

### Description

Remain Faithful is free peer accountability for adults who want to stay faithful, with a spouse, a friend, or a mentor.

HOW IT WORKS

1. Invite a trusted partner, or a small group of up to 12.
2. Turn on Apple Screen Time. The apps you choose stay covered, and your partner stands with you.
3. When you open a blocked app, you can tell your partner. They receive the time, and the words a blocked app was opened.

YOUR PHONE KEEPS THE DETAILS

Screenshots, screen text, and the picture on your phone stay on this phone. Deep Scan is a session you start, with the system recording indicator on, and classification stays on the phone.

You choose your partners. You can pause protection, and your partners are told.

WHAT 1.0.5 ADDS

A check-in can reach you before a hard stretch. You can record a short message to yourself, and you can hear it when a blocked app opens. Partner check-ins are yours to turn on. Your partner then sees the time, and one warm sentence.

PROTECTION

Apple Screen Time shields the apps you chose. Alerts tell your partner when you turn the schedule off. Session Shield keeps those apps covered until you start Deep Scan. A Partner PIN lets your partner hold the gate for setting changes.

FREE

No subscription, no premium tier, and no ads.

Remain Faithful is free, and supported by gifts to Woodfield Foundation, Inc.

Remain Faithful is for adults 18 and older.

### Keywords (100 characters max, comma-separated, no spaces after commas if tight)
accountability,purity,faithful,christian,screen time,blocker,partner,marriage,recovery

Count check: accountability,purity,faithful,christian,screen time,blocker,partner,marriage,recovery = 85 characters.

### What’s New (1.0.5)
Check in with Remain Faithful before a hard stretch. Record a short message to yourself, and you can hear it when a blocked app opens. Turn on partner check-ins, and your partner receives one warm sentence, and the time.

### Support URL
https://www.remainfaithful.com

### Marketing URL
https://www.remainfaithful.com

### Privacy Policy URL
https://www.remainfaithful.com/privacy

### Category
Primary: Lifestyle  
Secondary: Health & Fitness

### Age rating
18+  
Reason: frequent/intense mature/suggestive themes, discussed as part of staying faithful. The app is for adults 18 and older.

### Pricing
Free. No In-App Purchases.

---

## Privacy nutrition labels (App Store Connect)

Match `RemainFaithful/PrivacyInfo.xcprivacy`:

| Data type | Linked to identity | Used for tracking | Purpose |
|---|---|---|---|
| Name | Yes | No | App Functionality |
| Email Address | Yes | No | App Functionality |
| Device ID (APNs token) | Yes | No | App Functionality |
| Other Usage Data (alert category, severity, timestamp, short summary) | Yes | No | App Functionality |

Not collected: precise location, contacts, photos, browsing history, screenshots, product interaction for advertising, tracking.

NSPrivacyTracking = false.

---

## Review notes (paste into App Store Connect)

# Remain Faithful 1.0.5 App Review notes

Paste this into App Store Connect for version 1.0.5, build 148.

Remain Faithful 1.0.5 is an update to our live app (Apple ID 6774615426, bundle com.remainfaithful.app), now published by Woodfield Foundation, Inc. after an App Store Connect app transfer. People who update sign in once and choose their apps again.

New in 1.0.5:

1. Daily check-ins. A gentle local prompt invites the adult to reflect, and an optional partner check-in sends one fixed sentence once a day after the person turns it on and taps Check in now.
2. Future Self recording. The person records a short message to themselves, the clip stays on the phone, and it plays after a blocked app is opened.
3. On supported iPhones, the phone's own model can warm the wording of the local check-in.
4. On iOS 26.5 and later, the shield button brings the adult back to Remain Faithful on their own phone.
5. Support Remain Faithful in Settings opens our website in Safari for optional gifts to our nonprofit.

Family Controls uses individual authorization for adults 18 and older who choose their own accountability partners.

After this update the person signs in once and chooses their apps again.

The Shield Configuration extension (com.remainfaithful.app.blockscreen) returns a ShieldConfiguration. The main app is the place that contacts the server. App names, bundle ids, and domains stay on the phone.

The Shield Action extension (com.remainfaithful.app.blockaction) handles the primary button. On iOS 26.5 and later, the response is ShieldActionResponse.openParentalControlsApp. That response returns the adult to Remain Faithful on their own phone. Authorization is FamilyControlsMember.individual, for adults who choose their own partners. There is no child account and no parent pairing. On earlier versions the extension closes the shield, and it posts a local notification that opens Remain Faithful. The app then shows "A blocked app was opened" with Tell my partner and Not now. The network call happens after Tell my partner, from the main app. A short recording the user made for themselves can play on that screen. Skip leaves the partner notice for the Tell my partner button. The recording stays on the phone.

The Device Activity monitor extension (com.remainfaithful.app.activitymonitor) applies and removes shields on the phone. It may write a local timestamp when a scheduled threshold is reached. The main app is the place that contacts the server. Deep Scan broadcast is com.remainfaithful.app.screenshare. The shared container is group.org.woodfieldfoundation.remainfaithful.

Server calls from the main app, in addition to the live 1.0 app:

- POST /protection/alerts with type coach_nudge after the user turns on partner check-ins and taps Check in now. Fields: type, detail. Detail is the fixed sentence "Your partner would welcome a word from you today." The phone's UTC offset may be sent as offset_minutes so the one-a-day cap follows the local calendar day. The account record keeps the sentence, and the time. Not now leaves the partner notice unsent.

Apple Screen Time keeps the apps you chose shielded. Deep Scan is an optional session you start, with the system recording indicator on, and classification stays on the phone.

On an iPhone where Apple Intelligence is on and the on-device model is ready, Remain Faithful may warm the local check-in words on the phone. The partner sentence stays the fixed sentence. When the model is still getting ready, the fixed check-in words are used. Settings names this as "Warm the check-in words on this iPhone."

The microphone is used so the user can record a short message to themselves. The files live in the app sandbox, are excluded from backup, and are deleted on sign-out and account deletion.

Contact for review questions: support@remainfaithful.com

---

## Protection checklist (TestFlight, real device)

Run this on a physical iPhone before Submit.

- [ ] Family Controls individual authorization succeeds
- [ ] Selected apps show the system Screen Time shield
- [ ] Force-quit Remain Faithful. The shield still holds
- [ ] Reboot. The shield still holds
- [ ] Turning blocking off sends `shielding_disabled` to partner
- [ ] Revoking Screen Time in iOS Settings sends `family_controls_revoked`
- [ ] Deep Scan starts only after system broadcast permission
- [ ] Pausing or stopping Deep Scan sends `deep_scan_stopped` even when App Lockout is off. Lockout still re-applies the shield.
- [ ] Partner PIN required to change protected settings; wrong PIN alerts partner
- [ ] Heartbeat posts while Deep Scan / monitoring is active
- [ ] After HEARTBEAT_SILENCE_MINUTES (default 30) of no heartbeat, partner receives `heartbeat_silence`
- [ ] Alert detail in partner UI shows category, severity, time, and summary
- [ ] Sign in with Apple works
- [ ] Delete Account in Settings cascades server-side

---

## Screenshot shot list (6.7" and 6.1")

1. Hero. Onboarding covenant line, and "Free forever"
2. Dashboard. Protection on, streak, partner count
3. App Restrictions. Screen Time approved, apps selected, Block enabled
4. Group. Invite code and member list (3 to 12)
5. Alert. Metadata card, and a prompt to start a conversation

Screenshots use a generic "Restricted app opened" fixture. They show the app, the group, and the alert card.

---

## Entitlements inventory

Main app (`RemainFaithful.entitlements`)
- `aps-environment` production
- Sign in with Apple
- App Group `group.org.woodfieldfoundation.remainfaithful`
- `com.apple.developer.family-controls`

Device Activity (`com.remainfaithful.app.activitymonitor`) and Shield Config (`com.remainfaithful.app.blockscreen`)
- Family Controls + App Group

Broadcast (`com.remainfaithful.app.screenshare`)
- App Group only (no Family Controls; writes `isBroadcasting` to the group)

Shield Action (`com.remainfaithful.app.blockaction`)
- Family Controls + App Group.

---

## Review items to confirm

1. Family Controls distribution entitlement is approved before archive. The upload needs it on the signing profile.
2. Review notes and the privacy site describe Deep Scan as a session the user starts.
3. Receipts for gifts show Woodfield Foundation, Inc. as the legal name, with the EIN.
4. The age rating is 18 and older. The listing speaks to adults.

---

## After upload

Typical first-review window is 24 to 48 hours, and longer when Family Controls is new on the account. If Apple asks for a screen recording of Deep Scan, record a session on Settings or the Safari home page, and show the partner alert metadata card.
