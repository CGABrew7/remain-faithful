# Remain Faithful — App Store Submission Package

**Version:** 1.0.0  
**Bundle ID:** `com.remainfaithful.app`  
**Target:** iOS 17+ iPhone  
**Account:** Jeff Brewer / CGABrew7 Apple Developer Team  
**EOW goal:** TestFlight internal → Submit for Review

This file is the paste-ready App Store Connect package plus the steps only Jeff can perform. Agents cannot click Submit in App Store Connect, cannot approve the Family Controls distribution entitlement, and cannot archive from Xcode.

---

## Honest status (2026-09-22)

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

2. **App Store Connect → New App**  
   Name: Remain Faithful  
   Primary language: English (US)  
   Bundle ID: `com.remainfaithful.app`  
   SKU: `remainfaithful-ios-001`  
   User access: Full Access for Jeff

3. **Archive in Xcode**  
   Scheme: `RemainFaithful`  
   Destination: Any iOS Device (arm64)  
   Product → Archive → Distribute App → App Store Connect → Upload  
   Include all extensions: screenshare (`com.remainfaithful.app.screenshare`), activity monitor (`com.remainfaithful.app.activitymonitor`), shield config (`com.remainfaithful.app.blockscreen`), and Shield Action (`com.remainfaithful.app.blockaction`). Team ID `JM3RX5M7J9`.

4. **TestFlight internal**  
   Add Jeff + 1–2 partners as internal testers. Walk the protection checklist below on a real iPhone before submitting.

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

Remain Faithful is an adult self-accountability app. It is not parental control for children.

Screen Time / Family Controls
We request the Family Controls entitlement in individual (self) mode so an adult can block apps and categories on their own iPhone. Authorization is requested in-app via AuthorizationCenter.requestAuthorization(for: .individual). Shields use ManagedSettingsStore. Usage signals use DeviceActivityMonitor. Revoking Screen Time in iOS Settings clears shields and notifies the user’s chosen partners that protection is off.

Broadcast / Deep Scan
The ReplayKit Broadcast Upload extension (“Remain Faithful Deep Scan”) is optional and user-started every session. Frames are classified on-device with Vision OCR and SensitiveContentAnalysis. Screenshots, OCR text, and raw frames are never uploaded. Partners receive only category, severity, timestamp, and a short system-generated summary. DRM video frames are black and are not classified.

Demo account
Email: review@remainfaithful.com
Password: (Jeff: set a review account before submit and paste it here)

How to test the core flow
1. Sign in with the demo account.
2. Settings → App Restrictions → Enable Screen Time Access → approve individual Family Controls.
3. Choose a harmless category or app, enable Block Selected Apps.
4. Confirm the iOS shield appears if that app is opened.
5. Invite flow: Group tab → New Group or partner invite. Alerts show metadata only.

Contact for review questions: support@remainfaithful.com

---

## Protection checklist (TestFlight, real device)

Run this on a physical iPhone before Submit.

- [ ] Family Controls individual authorization succeeds
- [ ] Selected apps show the system Screen Time shield
- [ ] Force-quit Remain Faithful — shield still holds
- [ ] Reboot — shield still holds
- [ ] Turning blocking off sends `shielding_disabled` to partner
- [ ] Revoking Screen Time in iOS Settings sends `family_controls_revoked`
- [ ] Deep Scan starts only after system broadcast permission
- [ ] Pausing or stopping Deep Scan sends `deep_scan_stopped` even when App Lockout is off. Lockout still re-applies the shield.
- [ ] Partner PIN required to change protected settings; wrong PIN alerts partner
- [ ] Heartbeat posts while Deep Scan / monitoring is active
- [ ] After HEARTBEAT_SILENCE_MINUTES (default 30) of no heartbeat, partner receives `heartbeat_silence`
- [ ] Alert detail in partner UI shows category / severity / time / summary — never a screenshot
- [ ] Sign in with Apple works
- [ ] Delete Account in Settings cascades server-side

---

## Screenshot shot list (6.7" and 6.1")

1. Hero — Onboarding covenant line + “Free forever”
2. Dashboard — protection ON, streak, partner count
3. App Restrictions — Screen Time approved, apps selected, Block enabled
4. Group — invite code + member list (3–12)
5. Alert — metadata card, no screenshot, “Start a conversation” prompt

Do not show explicit content, blocked-site pages, or any real person’s alert about adult content in screenshots. Use a generic “Restricted app opened” fixture if needed.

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
- Family Controls + App Group. This bundle ID is unchanged.

---

## Known review risks (do not hide these)

1. Family Controls distribution entitlement missing → signing / upload failure.
2. Reviewer treats Deep Scan as surveillance → rejection under 5.1.1 / 2.5.14. Mitigate with review notes above and the privacy site.
3. Donations called tax-deductible if Stripe account legal name / EIN is wrong → legal risk, not just review.
4. 18+ rating required. Do not market as a kids’ Screen Time app.

---

## After upload

Typical first-review window: 24–48 hours, longer if Family Controls is new on the account. If Apple asks for a screen recording of Deep Scan, record a session on Settings or Safari home — never on adult content — and show the partner alert metadata card.
