package com.remainfaithful.app.ui

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.media.AudioAttributes
import android.media.MediaPlayer
import android.net.Uri
import androidx.core.content.ContextCompat
import com.remainfaithful.app.voice.VoiceSession
import com.remainfaithful.core.FutureSelfFiles
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.AddCircle
import androidx.compose.material.icons.filled.Group
import androidx.compose.material.icons.filled.Groups
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.RemoveCircle
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Description
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.Send
import androidx.compose.material.icons.filled.List
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Help
import androidx.compose.material.icons.filled.PlayCircle
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.Lightbulb
import androidx.compose.material.icons.filled.ExitToApp
import androidx.compose.material.icons.filled.Delete
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.remainfaithful.app.BuildConfig
import com.remainfaithful.app.theme.RfButton
import com.remainfaithful.app.theme.RfColors
import com.remainfaithful.app.theme.RfMetrics
import com.remainfaithful.app.theme.SectionLabel
import com.remainfaithful.app.theme.SettingsSection
import com.remainfaithful.app.theme.rfCard
import com.remainfaithful.app.theme.rfFieldColors
import com.remainfaithful.core.AuthRules
import com.remainfaithful.core.CategoryLabels
import com.remainfaithful.core.Conversation
import com.remainfaithful.core.CheckInRules
import com.remainfaithful.core.CoachWarmth
import com.remainfaithful.core.Copy
import com.remainfaithful.core.FeedbackRules
import com.remainfaithful.core.GroupPolicy
import com.remainfaithful.core.InviteLinks
import com.remainfaithful.core.PermissionPromptCopy
import com.remainfaithful.core.PinCheck
import com.remainfaithful.core.SessionShieldCopy
import com.remainfaithful.core.StreakMark

@Composable
fun RootScreen(model: AppModel) {
    LaunchChrome(model) {
    Box(Modifier.fillMaxSize()) {
        when (model.phase) {
            Phase.Loading -> Box(Modifier.fillMaxSize())
            Phase.Onboarding -> Onboarding(model)
            Phase.Login -> LoginScreen(model)
            Phase.App -> MainTabs(model)
        }
        model.banner?.let { note ->
            Text(
                note,
                color = RfColors.textPrimary,
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .navigationBarsPadding()
                    .padding(16.dp)
                    .rfCard()
                    .clickable { model.banner = null },
            )
        }
        if (model.sheet == Sheet.Panic) PanicHost(model)
        else if (model.sheet != null) SheetHost(model)
        if (model.tourOn && model.phase == Phase.App) TourCard(model)
    }
    }
}

@Composable
private fun Onboarding(model: AppModel) {
    if (model.step == 0) {
        Welcome(model)
        return
    }
    val total = if (BuildConfig.DEEP_SCAN_ENABLED) 7 else 6
    val shown = if (!BuildConfig.DEEP_SCAN_ENABLED && model.step >= 6) model.step - 1 else model.step
    Column(Modifier.fillMaxSize().statusBarsPadding().navigationBarsPadding().imePadding()) {
        if (model.step in 1..7) StepDots(shown, total)
        when (model.step) {
            1 -> CreateAccount(model)
            2 -> Column(
                Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 24.dp, vertical = 12.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
            ) {
                VoiceStep(model) { model.step = 3 }
            }
            else -> Column(
                Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(RfMetrics.gutter),
                verticalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                when (model.step) {
                    3 -> InviteStep(model)
                    4 -> DisclosureStep(
                        model,
                        Copy.usageLead,
                        Copy.usageTitle,
                        Copy.usageBody,
                        Copy.alertsRow,
                        Copy.blockingRow,
                        PermissionPromptCopy.continueButton,
                        nextStep = if (BuildConfig.DEEP_SCAN_ENABLED) 5 else 6,
                    ) {
                        model.askSystem("usage")
                    }
                    5 -> if (BuildConfig.DEEP_SCAN_ENABLED) DeepScanStep(model) else ChooseStep(model)
                    6 -> ChooseStep(model)
                    else -> DoneStep(model)
                }
            }
        }
    }
}

@Composable
private fun Welcome(model: AppModel) {
    val topInset = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    Column(
        Modifier
            .fillMaxSize()
            .launchReveal()
            .navigationBarsPadding()
            .padding(horizontal = 32.dp)
            .padding(top = topInset + 8.dp, bottom = 44.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(Modifier.fillMaxWidth().heightIn(min = 136.dp), contentAlignment = Alignment.Center) {
            CompactLockup()
        }
        Spacer(Modifier.height(8.dp))
        listOf(Copy.giftCovenant, Copy.giftPartner, Copy.giftCheckIn, Copy.giftShield).forEach { line ->
            Text(
                line,
                color = Color.White.copy(alpha = 0.92f),
                fontFamily = FontFamily.Serif,
                fontSize = 20.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth(),
            )
            Spacer(Modifier.height(6.dp))
        }
        Text(
            Copy.welcomeSubtitle,
            color = Color.White.copy(alpha = 0.75f),
            fontFamily = FontFamily.Serif,
            fontSize = 19.sp,
            textAlign = TextAlign.Center,
            lineHeight = 26.sp,
            modifier = Modifier.fillMaxWidth().padding(top = 22.dp),
        )
        Text(
            "\"${Copy.scripture}\"    ${Copy.scriptureRef}",
            color = Color.White.copy(alpha = 0.72f),
            fontFamily = FontFamily.Serif,
            fontSize = 13.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(top = 24.dp),
        )
        Spacer(Modifier.weight(1f))
        RfButton(Copy.begin, onClick = { model.step = 1 })
        Spacer(Modifier.height(16.dp))
        TextButtonRow(Copy.alreadyAccount, Copy.signIn) { model.phase = Phase.Login }
    }
}

@Composable
private fun CreateAccount(model: AppModel) {
    val context = LocalContext.current
    val canSubmit = model.formName.trim().isNotEmpty() &&
        model.formEmail.contains("@") && model.formEmail.contains(".") &&
        AuthRules.passwordOk(model.formPassword) &&
        model.adult &&
        !model.busy
    Column(
        Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 24.dp)
            .padding(bottom = 52.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Spacer(Modifier.height(12.dp))
        StepHeader(Copy.createLead, Copy.createTitle, Copy.createSubtitle)
        Spacer(Modifier.height(36.dp))
        Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(14.dp)) {
            IconField("Your name", model.formName, FieldIcon.Person) { model.formName = it }
            IconField("Email address", model.formEmail, FieldIcon.Email, KeyboardType.Email) { model.formEmail = it }
            IconField("Password", model.formPassword, FieldIcon.Lock, KeyboardType.Password, password = true) {
                model.formPassword = it
            }
            Text(
                AuthRules.passwordHint(model.formPassword),
                color = if (AuthRules.passwordOk(model.formPassword)) RfColors.success else RfColors.textSecondary,
                fontSize = 13.sp,
                modifier = Modifier.fillMaxWidth(),
            )
            AgeGate(model.adult) { model.adult = !model.adult }
        }
        Column(
            Modifier.fillMaxWidth().padding(top = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Text(Copy.legalLead, color = RfColors.textSecondary, fontSize = 13.sp, textAlign = TextAlign.Center)
            Row(horizontalArrangement = Arrangement.Center, modifier = Modifier.padding(top = 4.dp)) {
                Text(Copy.terms, color = RfColors.gold, modifier = Modifier.clickable {
                    context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(Copy.termsUrl)))
                }.padding(horizontal = 6.dp, vertical = 8.dp))
                Text("and", color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
                Text(Copy.privacy, color = RfColors.gold, modifier = Modifier.clickable {
                    context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(Copy.privacyUrl)))
                }.padding(horizontal = 6.dp, vertical = 8.dp))
            }
            Text(
                Copy.operatorLine,
                color = RfColors.textSecondary,
                fontSize = 13.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth().padding(top = 6.dp),
            )
        }
        if (model.googleConfigured) {
            OrDivider()
            GoogleButton(Copy.googleContinue, enabled = model.adult && !model.busy) {
                model.continueWithGoogle(context, fromCreate = true)
            }
        }
        Spacer(Modifier.height(28.dp))
        RfButton(
            if (model.busy) Copy.creating else Copy.getStarted,
            onClick = { model.register() },
            enabled = canSubmit,
        )
    }
}

@Composable
private fun InviteStep(model: AppModel) {
    var address by remember { mutableStateOf("") }
    Lead(Copy.inviteLead)
    Text(Copy.inviteTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 34.sp)
    Text("They accept in Settings. Or share a link they can open. They still accept from the email you send. ${Copy.groupCap}", color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    Field("Partner email", address, KeyboardType.Email) { address = it }
    RfButton("Send invite", onClick = { if (address.contains("@")) model.invitePartner(address) })
    val context = LocalContext.current
    RfButton("Share a link", onClick = {
        val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, InviteLinks.partnerShare())
        context.startActivity(Intent.createChooser(send, "Share"))
    }, secondary = true)
    RfButton(Copy.inviteSkip, onClick = { model.step = 4 }, secondary = true)
}

@Composable
private fun DisclosureStep(
    model: AppModel,
    lead: String,
    title: String,
    body: String,
    row1: String,
    row2: String,
    action: String,
    nextStep: Int,
    onAllow: () -> Unit,
) {
    Lead(lead)
    Text(title, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 32.sp)
    Text(body, color = RfColors.textPrimary, modifier = Modifier.padding(vertical = 16.dp))
    Text("Alerts", color = RfColors.gold, fontWeight = FontWeight.Bold)
    Text(row1, color = RfColors.textSecondary, modifier = Modifier.padding(bottom = 12.dp))
    Text("Blocking", color = RfColors.gold, fontWeight = FontWeight.Bold)
    Text(row2, color = RfColors.textSecondary, modifier = Modifier.padding(bottom = 16.dp))
    RfButton(action, onClick = onAllow)
    RfButton(Copy.inviteSkip, onClick = { model.step = nextStep }, secondary = true)
}

@Composable
private fun DeepScanStep(model: AppModel) {
    Lead(Copy.deepScanLead)
    Text(Copy.deepScanTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 32.sp)
    Text(Copy.deepScanSubtitle, color = RfColors.gold, modifier = Modifier.padding(vertical = 8.dp))
    Text(Copy.deepScanSummary, color = RfColors.textPrimary)
    Text(Copy.deepScanStep, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    Text(Copy.deepScanLimits, color = RfColors.textSecondary)
    Spacer(Modifier.height(16.dp))
    if (com.remainfaithful.core.BlurPolicy.weightsReady()) {
        Text(Copy.blurTitle, color = RfColors.gold, modifier = Modifier.padding(top = 12.dp))
        Text(Copy.blurBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
        Text(Copy.blurSensitivity, color = RfColors.textPrimary)
    }
    RfButton("Continue", onClick = { model.step = 6 })
    RfButton(Copy.setUpLater, onClick = { model.step = 6 }, secondary = true)
}

@Composable
private fun ChooseStep(model: AppModel) {
    Lead(Copy.chooseLead)
    Text("Choose apps", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 32.sp)
    Text("Pick the apps that tempt you. The names stay on this phone.", color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
    if (model.apps.isEmpty()) {
        RfButton("Show my apps", onClick = { model.loadApps() })
    }
    model.apps.take(40).forEach { app ->
        val on = app.packageName in model.chosen
        Row(
            Modifier.fillMaxWidth().heightIn(min = RfMetrics.minTap).clickable {
                model.saveChosen(if (on) model.chosen - app.packageName else model.chosen + app.packageName)
            },
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Checkbox(checked = on, onCheckedChange = {
                model.saveChosen(if (it) model.chosen + app.packageName else model.chosen - app.packageName)
            }, colors = CheckboxDefaults.colors(checkedColor = RfColors.gold, checkmarkColor = RfColors.navy))
            Text(app.label, color = RfColors.textPrimary)
        }
    }
    RfButton(PermissionPromptCopy.continueButton, onClick = { model.askSystem("notifications") }, secondary = true)
    RfButton("I'll do this later", onClick = { model.step = 7 }, secondary = true)
    RfButton("Continue", onClick = { model.step = 7 })
}

@Composable
private fun DoneStep(model: AppModel) {
    Lead(Copy.doneLead)
    Text(Copy.youAreSet, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 34.sp)
    if (BuildConfig.DEEP_SCAN_ENABLED) {
        Text(Copy.deepScanHomeNote, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 16.dp))
    }
    RfButton(Copy.goHome, onClick = { model.finishOnboarding() })
}

@Composable
private fun LoginScreen(model: AppModel) {
    val topInset = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val canSubmit = model.formEmail.contains("@") && model.formEmail.contains(".") &&
        model.formPassword.isNotEmpty() && !model.busy
    Column(
        Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .launchReveal()
            .navigationBarsPadding()
            .imePadding()
            .padding(horizontal = 24.dp)
            .padding(top = topInset + 28.dp, bottom = 48.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        CompactLockup()
        Spacer(Modifier.height(16.dp))
        Text(
            Copy.welcomeBack,
            color = RfColors.textPrimary,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Bold,
            fontSize = 34.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth(),
        )
        Text(
            Copy.signInSubtitle,
            color = RfColors.textSecondary,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(top = 6.dp, bottom = 28.dp),
        )
        Column(Modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(14.dp)) {
            IconField("Email address", model.formEmail, FieldIcon.Email, KeyboardType.Email) { model.formEmail = it }
            IconField("Password", model.formPassword, FieldIcon.Lock, KeyboardType.Password, password = true) {
                model.formPassword = it
            }
        }
        Spacer(Modifier.height(20.dp))
        RfButton(Copy.signIn, onClick = { model.login() }, enabled = canSubmit)
        Text(
            Copy.forgot,
            color = RfColors.gold,
            fontWeight = FontWeight.SemiBold,
            modifier = Modifier.clickable { model.sheet = Sheet.Forgot }.padding(vertical = 14.dp),
        )
        Text(
            Copy.appleSignInHint,
            color = RfColors.textSecondary,
            fontSize = 13.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(top = 4.dp),
        )
        Text(
            Copy.appleHideMyEmail,
            color = RfColors.textTertiary,
            fontSize = 13.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(top = 6.dp),
        )
        if (model.googleConfigured) {
            OrDivider()
            val context = LocalContext.current
            GoogleButton(Copy.google, enabled = !model.busy) {
                model.continueWithGoogle(context, fromCreate = false)
            }
        }
        TextButtonRow(Copy.newHere, Copy.createAccount) {
            model.phase = Phase.Onboarding
            model.step = 1
        }
    }
}

@Composable
private fun Lead(text: String) {
    Text(
        text,
        color = RfColors.gold,
        fontFamily = FontFamily.Serif,
        fontSize = 18.sp,
        modifier = Modifier.padding(bottom = 8.dp),
    )
}

@Composable
private fun MainTabs(model: AppModel) {
    Column(Modifier.fillMaxSize()) {
        Box(Modifier.weight(1f).statusBarsPadding()) {
            when (model.tab) {
                0 -> HomeScreen(model)
                1 -> GroupScreen(model)
                else -> SettingsScreen(model)
            }
        }
        NavigationBar(containerColor = RfColors.navy) {
            val colors = NavigationBarItemDefaults.colors(
                selectedIconColor = RfColors.navy,
                selectedTextColor = RfColors.gold,
                indicatorColor = RfColors.gold,
                unselectedIconColor = RfColors.textTertiary,
                unselectedTextColor = RfColors.textTertiary,
            )
            NavigationBarItem(selected = model.tab == 0, onClick = { model.tab = 0 }, icon = { Icon(Icons.Filled.Home, null) }, label = { Text("Home") }, colors = colors)
            NavigationBarItem(selected = model.tab == 1, onClick = { model.tab = 1 }, icon = { Icon(Icons.Filled.Group, null) }, label = { Text("Group") }, colors = colors)
            NavigationBarItem(selected = model.tab == 2, onClick = { model.tab = 2 }, icon = { Icon(Icons.Filled.Settings, null) }, label = { Text("Settings") }, colors = colors)
        }
    }
}

@Composable
private fun HomeScreen(model: AppModel) {
    LazyColumn(
        Modifier.fillMaxSize().padding(horizontal = RfMetrics.gutter),
        verticalArrangement = Arrangement.spacedBy(14.dp),
        contentPadding = androidx.compose.foundation.layout.PaddingValues(bottom = 28.dp),
    ) {
        item { Spacer(Modifier.height(18.dp)) }
        item {
            val first = model.name.trim().substringBefore(" ").ifBlank { "there" }
            Row(Modifier.fillMaxWidth().padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(model.greeting(), color = Color.White.copy(alpha = 0.62f), fontSize = 13.sp, fontWeight = FontWeight.Medium)
                    Text(first, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 28.sp)
                    Text(Copy.glad, color = Color.White.copy(alpha = 0.78f), fontSize = 15.sp)
                }
                Box(
                    Modifier.size(44.dp).clip(CircleShape).background(RfColors.gold.copy(alpha = 0.14f)),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(first.take(1).uppercase(), color = RfColors.gold, fontWeight = FontWeight.SemiBold, fontSize = 18.sp)
                }
            }
            if (!model.verified) {
                Text("Confirm your email.", color = RfColors.gold, modifier = Modifier.clickable { model.resend() }.padding(top = 8.dp))
            }
        }
        item {
            Column(Modifier.fillMaxWidth().rfCard()) {
                Text(model.status.title, color = RfColors.textPrimary, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                Text(model.status.detail, color = RfColors.textSecondary, modifier = Modifier.padding(top = 6.dp))
                if (model.status.deepScanLine.isNotBlank()) {
                    Text(model.status.deepScanLine, color = RfColors.gold, fontSize = 13.sp, modifier = Modifier.padding(top = 8.dp))
                }
                model.status.actionTitle?.let { title ->
                    Spacer(Modifier.height(10.dp))
                    RfButton(title, onClick = { model.openMonitoring() })
                }
            }
        }
        item {
            val verse = model.verse()
            Column(Modifier.fillMaxWidth().rfCard()) {
                Text(Copy.verseLabel, color = RfColors.gold, fontSize = 11.sp, fontWeight = FontWeight.Bold, letterSpacing = 1.2.sp)
                Text(verse.text, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, modifier = Modifier.padding(top = 8.dp))
                Text(verse.ref, color = RfColors.gold, modifier = Modifier.padding(top = 8.dp))
            }
        }
        item {
            Column(Modifier.fillMaxWidth().rfCard()) {
                Text(model.streak.toString(), color = RfColors.textPrimary, fontSize = 42.sp, fontWeight = FontWeight.Bold, fontFamily = FontFamily.Serif, style = androidx.compose.ui.text.TextStyle(fontFeatureSettings = "tnum"))
                Text("days you've stayed with it", color = RfColors.textSecondary)
                Text("Best: ${model.best}d", color = RfColors.gold, fontSize = 13.sp)
                Row(Modifier.padding(top = 10.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    model.week.forEach { mark ->
                        val color = when (mark) {
                            StreakMark.Clean -> RfColors.success
                            StreakMark.Flagged -> RfColors.flag
                            StreakMark.BeforeSignup -> RfColors.hairline
                            StreakMark.Off -> RfColors.stroke
                        }
                        Box(Modifier.size(18.dp).clip(CircleShape).background(color))
                    }
                }
            }
        }
        item { SectionLabel("ALERTS") }
        if (model.alerts.isEmpty()) item { Text(Copy.partnerEmpty, color = RfColors.textSecondary) }
        items(model.alerts, key = { it.key }) { event -> EventRow(event) { model.openAlert(event) } }
        item { SectionLabel("YOUR ACTIVITY") }
        if (model.mine.isEmpty()) item { Text(Copy.noActivity, color = RfColors.textSecondary) }
        items(model.mine, key = { it.key }) { event -> EventRow(event) { model.openAlert(event) } }
        item {
            Spacer(Modifier.height(8.dp))
            Text(Copy.pauseNotice, color = RfColors.textTertiary, fontSize = 13.sp)
            Spacer(Modifier.height(20.dp))
            SupportButton { model.sheet = Sheet.Panic }
            Spacer(Modifier.height(28.dp))
        }
    }
}

@Composable
private fun EventRow(event: UiEvent, onClick: () -> Unit) {
    Column(Modifier.fillMaxWidth().rfCard().clickable(onClick = onClick)) {
        Text(CategoryLabels.label(event.category), color = RfColors.gold, fontWeight = FontWeight.Bold)
        Text(event.summary, color = RfColors.textPrimary, modifier = Modifier.padding(top = 4.dp))
        Text(event.timeLabel, color = RfColors.textTertiary, fontSize = 12.sp, modifier = Modifier.padding(top = 4.dp))
    }
}

@Composable
private fun GroupScreen(model: AppModel) {
    var groupName by remember { mutableStateOf("") }
    Column(Modifier.fillMaxSize()) {
        LazyColumn(
            Modifier.weight(1f).padding(horizontal = RfMetrics.gutter),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            item { Spacer(Modifier.height(8.dp)) }
            if (model.groupInvites.isNotEmpty()) {
                item { SectionLabel("INVITES") }
                items(model.groupInvites, key = { it.id }) { inviteRow ->
                    Column(Modifier.rfCard()) {
                        Text("${inviteRow.inviterName} invited you to ${inviteRow.groupName}.", color = RfColors.textPrimary)
                        Text("You join after you accept.", color = RfColors.textSecondary, fontSize = 13.sp)
                        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            RfButton("Accept", onClick = { model.acceptGroup(inviteRow.id) }, modifier = Modifier.weight(1f))
                            RfButton("Decline", onClick = { model.declineGroup(inviteRow.id) }, secondary = true, modifier = Modifier.weight(1f))
                        }
                    }
                }
            }
            val current = model.group
            if (current == null) {
                item {
                    Text("Start a group here. A name is enough. ${Copy.groupCap}", color = RfColors.textSecondary)
                    Field("Group name", groupName) { groupName = it }
                    RfButton("Create group", onClick = { if (groupName.isNotBlank()) model.createGroup(groupName) }, enabled = groupName.isNotBlank())
                }
            } else {
                item {
                    Row(Modifier.fillMaxWidth().rfCard(), verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            Modifier.size(54.dp).clip(RoundedCornerShape(14.dp)).background(RfColors.gold.copy(alpha = 0.12f)),
                            contentAlignment = Alignment.Center,
                        ) {
                            Icon(Icons.Filled.Group, contentDescription = null, tint = RfColors.gold)
                        }
                        Column(Modifier.weight(1f).padding(horizontal = 14.dp)) {
                            Text(current.name, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 22.sp, maxLines = 2)
                            Text("${current.members.size} members", color = RfColors.textTertiary, fontSize = 13.sp)
                        }
                        Text(
                            "Rename",
                            color = RfColors.gold,
                            fontWeight = FontWeight.SemiBold,
                            modifier = Modifier.clickable { model.sheet = Sheet.RenameGroup }.padding(8.dp),
                        )
                    }
                }
                item { Text("Members", color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold, fontSize = 16.sp) }
                items(current.members, key = { it.userId }) { member ->
                    val health = GroupPolicy.healthLabel(member.flagsLast30)
                    val healthColor = when (health) {
                        "Strong" -> RfColors.success
                        "Watchful" -> RfColors.gold
                        else -> RfColors.flag
                    }
                    Row(Modifier.fillMaxWidth().rfCard(), verticalAlignment = Alignment.CenterVertically) {
                        Box(
                            Modifier.size(44.dp).clip(CircleShape).background(RfColors.gold.copy(alpha = 0.14f)),
                            contentAlignment = Alignment.Center,
                        ) {
                            Text(GroupPolicy.initials(member.name), color = RfColors.gold, fontWeight = FontWeight.SemiBold)
                        }
                        Column(Modifier.weight(1f).padding(horizontal = 12.dp)) {
                            Text(member.name, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold)
                            Text(health, color = healthColor, fontSize = 13.sp)
                            if (member.userId != model.userId) {
                                Text(
                                    "Encourage",
                                    color = RfColors.gold,
                                    modifier = Modifier.padding(top = 4.dp).clickable { model.encourage(member) },
                                )
                            }
                        }
                        Column(horizontalAlignment = Alignment.End) {
                            Text("${member.streakDays}", color = RfColors.gold, fontWeight = FontWeight.Bold, fontSize = 22.sp)
                            Text("day streak", color = RfColors.textTertiary, fontSize = 12.sp)
                        }
                    }
                }
                item {
                    Row(
                        Modifier.fillMaxWidth().rfCard().clickable { model.sheet = Sheet.Covenant },
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text("Group Covenant", color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold)
                            Text("The agreement all members signed", color = RfColors.textTertiary, fontSize = 12.sp)
                        }
                        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, contentDescription = null, tint = RfColors.textTertiary)
                    }
                }
            }
            item { Spacer(Modifier.height(24.dp)) }
        }
        if (model.group != null) {
            RfButton(
                "Invite Member",
                onClick = { model.sheet = Sheet.InviteMember },
                modifier = Modifier.padding(horizontal = RfMetrics.gutter, vertical = 12.dp),
            )
        }
    }
}

@Composable
private fun SettingsScreen(model: AppModel) {
    val context = LocalContext.current
    LazyColumn(Modifier.fillMaxSize().padding(horizontal = RfMetrics.gutter), verticalArrangement = Arrangement.spacedBy(18.dp)) {
        item { Spacer(Modifier.height(8.dp)) }
        item {
            Row(Modifier.fillMaxWidth().rfCard(), verticalAlignment = Alignment.CenterVertically) {
                Box(
                    Modifier.size(64.dp).clip(CircleShape).background(RfColors.gold.copy(alpha = 0.14f)),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(GroupPolicy.initials(model.name), color = RfColors.gold, fontWeight = FontWeight.SemiBold, fontSize = 22.sp)
                }
                Column(Modifier.weight(1f).padding(horizontal = 14.dp)) {
                    Text(model.name.ifBlank { "Your Name" }, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold, fontSize = 17.sp)
                    Text(model.email.ifBlank { "your@email.com" }, color = RfColors.textTertiary, fontSize = 13.sp)
                    if (!model.verified) {
                        Text("Confirm your email.", color = RfColors.gold, modifier = Modifier.clickable { model.resend() }.padding(top = 4.dp))
                    }
                }
                Text(
                    "Edit",
                    color = RfColors.gold,
                    fontWeight = FontWeight.SemiBold,
                    fontSize = 13.sp,
                    modifier = Modifier
                        .clip(RoundedCornerShape(20.dp))
                        .background(RfColors.gold.copy(alpha = 0.12f))
                        .clickable { model.sheet = Sheet.Profile }
                        .padding(horizontal = 14.dp, vertical = 7.dp),
                )
            }
        }
        item {
            SettingsSection("ACCOUNTABILITY") {
                SettingsRow("Manage Partners", Icons.Filled.Person) { model.sheet = Sheet.Partners }
                SettingsDivider()
                SettingsRow("Manage Groups", Icons.Filled.Groups) { model.sheet = Sheet.Groups }
                SettingsDivider()
                SettingsRow("View Covenant", Icons.Filled.Description) { model.sheet = Sheet.Covenant }
            }
        }
        item {
            SettingsSection("CHECK-INS") {
                SettingsToggle("Check-ins", model.coachOn) { model.setCoach(it) }
                SettingsDivider()
                SettingsToggle(Copy.partnerTitle, model.partnerOn, Copy.partnerBody) { model.setPartnerNudge(it) }
                SettingsDivider()
                SettingsToggle(Copy.awayTitle, model.awayOn, Copy.awayBody) { model.setAway(it) }
                SettingsDivider()
                HourRow("Late night starts", model.lateStart, { model.shiftLateStart(-1) }, { model.shiftLateStart(1) })
                SettingsDivider()
                HourRow("Late night ends", model.lateEnd, { model.shiftLateEnd(-1) }, { model.shiftLateEnd(1) })
                SettingsDivider()
                SettingsToggle(Copy.writingHelper, model.writingOn) { model.setWriting(it) }
                SettingsDivider()
                SettingsRow(Copy.voiceTitle, Icons.Filled.Mic) { model.sheet = Sheet.Voice }
                SettingsDivider()
                SettingsRow(CheckInRules.sendTitle, Icons.Filled.Send) { model.sheet = Sheet.CheckIn }
            }
        }
        item {
            SettingsSection("MONITORING") {
                SettingsRow("Notifications", Icons.Filled.Notifications) { model.sheet = Sheet.Notify }
            }
        }
        item {
            SettingsSection("BLOCKING") {
                SettingsRow("Blocking", Icons.Filled.Lock) { model.openMonitoring() }
            }
        }
        item {
            SettingsSection("PROTECTION") {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(SessionShieldCopy.title, color = RfColors.textPrimary)
                        Text(
                            if (model.lockoutOn) SessionShieldCopy.onDetail else SessionShieldCopy.offDetail,
                            color = RfColors.textSecondary,
                            fontSize = 13.sp,
                        )
                    }
                    Switch(
                        checked = model.lockoutOn,
                        onCheckedChange = { model.setLockout(it) },
                        colors = SwitchDefaults.colors(checkedTrackColor = RfColors.gold, checkedThumbColor = RfColors.navy),
                    )
                }
                Text("Partner PIN", color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 12.dp))
                Text(if (model.pinSet) Copy.pinActive else Copy.pinMissing, color = RfColors.textSecondary)
            }
        }
        item {
            SettingsSection("MY DEVICES") {
                Text(Copy.myDevicesBody, color = RfColors.textSecondary)
                if (model.devicesUnavailable) {
                    Text(Copy.devicesUnavailable, color = RfColors.textSecondary, modifier = Modifier.padding(top = 8.dp))
                } else if (model.devices.isEmpty()) {
                    Text(Copy.devicesEmpty, color = RfColors.textSecondary, modifier = Modifier.padding(top = 8.dp))
                } else {
                    model.devices.forEach { row ->
                        Column(Modifier.padding(top = 10.dp)) {
                            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                                Text(row.label, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold)
                                if (row.current) Text(Copy.thisPhone, color = RfColors.gold, fontSize = 13.sp)
                            }
                            Text(
                                if (row.monitoring) Copy.monitoringOnLabel else Copy.monitoringOffLabel,
                                color = RfColors.textSecondary,
                                modifier = Modifier.padding(top = 4.dp),
                            )
                            Text(row.lastCheckIn, color = RfColors.textSecondary, fontSize = 13.sp, modifier = Modifier.padding(top = 2.dp))
                            Text(
                                Copy.removeDevice,
                                color = RfColors.gold,
                                modifier = Modifier.padding(top = 8.dp).clickable { model.askRemoveDevice(row) },
                            )
                        }
                    }
                }
            }
        }
        item {
            SettingsSection("PRIVACY") {
                Text(Copy.privacyOnPhone, color = RfColors.textSecondary)
                SettingsDivider()
                SettingsRow("View My Activity Log", Icons.Filled.List) { model.sheet = Sheet.Activity }
            }
        }
        item {
            SettingsSection("APP") {
                Column(
                    Modifier
                        .fillMaxWidth()
                        .heightIn(min = RfMetrics.minTap)
                        .clickable {
                            val view = Intent(Intent.ACTION_VIEW, Uri.parse(Copy.supportUrl))
                            runCatching { context.startActivity(view) }
                        },
                ) {
                    Text(Copy.supportProject, color = RfColors.textPrimary)
                    Text(Copy.supportProjectBody, color = RfColors.textSecondary, fontSize = 13.sp, modifier = Modifier.padding(top = 4.dp))
                }
                SettingsDivider()
                SettingsRow(Copy.how, Icons.Filled.Help) { model.sheet = Sheet.How }
                SettingsDivider()
                SettingsRow(Copy.contact, Icons.Filled.Email) {
                    val mail = Intent(Intent.ACTION_SENDTO, Uri.parse("mailto:${Copy.supportEmail}"))
                    runCatching { context.startActivity(mail) }
                }
                SettingsDivider()
                SettingsRow(Copy.replay, Icons.Filled.PlayCircle) { model.replayTour() }
                SettingsDivider()
                SettingsRow(Copy.rate, Icons.Filled.Star) {
                    val market = Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=${context.packageName}"))
                    runCatching { context.startActivity(market) }.onFailure {
                        context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=${context.packageName}")))
                    }
                }
                SettingsDivider()
                SettingsRow(Copy.ideas, Icons.Filled.Lightbulb) { model.sheet = Sheet.Feedback }
            }
        }
        item {
            SettingsSection("DANGER ZONE") {
                SettingsRow("Leave All Groups", Icons.Filled.ExitToApp, destructive = true) { model.leaveAll() }
                SettingsDivider()
                SettingsRow("Delete Account", Icons.Filled.Delete, destructive = true) { model.sheet = Sheet.Delete }
            }
        }
        item {
            var confirm by remember { mutableStateOf(false) }
            if (!confirm) {
                RfButton("Sign Out", onClick = { confirm = true }, destructive = true)
            } else {
                Text(Copy.signOutBody, color = RfColors.textSecondary)
                RfButton("Sign Out", onClick = { model.signOut() }, destructive = true)
                RfButton("Cancel", onClick = { confirm = false }, secondary = true)
            }
        }
        item { Spacer(Modifier.height(24.dp)) }
    }
}

@Composable
private fun SettingsRow(
    label: String,
    icon: ImageVector,
    destructive: Boolean = false,
    onClick: () -> Unit,
) {
    val tint = if (destructive) Color(0xFFE64D4D) else RfColors.gold
    Row(
        Modifier.fillMaxWidth().heightIn(min = RfMetrics.minTap).clickable(onClick = onClick).padding(vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier.size(34.dp).clip(RoundedCornerShape(8.dp)).background(tint.copy(alpha = 0.15f)),
            contentAlignment = Alignment.Center,
        ) {
            Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size(18.dp))
        }
        Text(label, color = if (destructive) tint else RfColors.textPrimary, modifier = Modifier.weight(1f).padding(horizontal = 14.dp))
        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, contentDescription = null, tint = tint.copy(alpha = 0.45f))
    }
}

@Composable
private fun SettingsDivider() {
    Box(Modifier.fillMaxWidth().padding(start = 48.dp).height(1.dp).background(RfColors.hairline))
}

@Composable
private fun SettingsToggle(title: String, checked: Boolean, detail: String? = null, onChange: (Boolean) -> Unit) {
    Column(Modifier.padding(vertical = 4.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(title, color = RfColors.textPrimary, modifier = Modifier.weight(1f))
            Switch(
                checked = checked,
                onCheckedChange = onChange,
                colors = SwitchDefaults.colors(checkedTrackColor = RfColors.gold, checkedThumbColor = RfColors.navy),
            )
        }
        if (detail != null) {
            Text(detail, color = RfColors.textSecondary, fontSize = 12.sp, modifier = Modifier.padding(bottom = 6.dp))
        }
    }
}

@Composable
private fun HourRow(title: String, hour: Int, onEarlier: () -> Unit, onLater: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(title, color = RfColors.textPrimary, modifier = Modifier.weight(1f))
        Icon(
            Icons.Filled.RemoveCircle,
            contentDescription = "Earlier $title",
            tint = RfColors.gold,
            modifier = Modifier.size(44.dp).clickable(onClick = onEarlier).padding(8.dp),
        )
        Text(com.remainfaithful.core.CoachPolicy.hourLabel(hour), color = RfColors.gold, fontWeight = FontWeight.SemiBold)
        Icon(
            Icons.Filled.AddCircle,
            contentDescription = "Later $title",
            tint = RfColors.gold,
            modifier = Modifier.size(44.dp).clickable(onClick = onLater).padding(8.dp),
        )
    }
}

@Composable
private fun PanicHost(model: AppModel) {
    Column(
        Modifier
            .fillMaxSize()
            .background(Color(0xFF0A122E))
            .statusBarsPadding()
            .navigationBarsPadding()
            .padding(horizontal = 24.dp),
    ) {
        Row(Modifier.fillMaxWidth().padding(top = 16.dp, bottom = 8.dp), horizontalArrangement = Arrangement.End) {
            Text(
                "Close",
                color = RfColors.gold,
                fontWeight = FontWeight.SemiBold,
                modifier = Modifier.clickable { model.sheet = null }.padding(8.dp),
            )
        }
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(bottom = 32.dp)) {
            PanicSheet(model)
        }
    }
}

@Composable
private fun SheetHost(model: AppModel) {
    Box(Modifier.fillMaxSize().background(RfColors.scrim).clickable { model.sheet = null }) {
        Column(
            Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .clip(RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp))
                .background(RfColors.navyMid)
                .clickable(enabled = false) {}
                .navigationBarsPadding()
                .imePadding()
                .verticalScroll(rememberScrollState())
                .padding(20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            when (model.sheet) {
                Sheet.Panic -> PanicSheet(model)
                Sheet.Feedback -> FeedbackSheet(model)
                Sheet.Pin -> PinSheet(model)
                Sheet.Activity -> ActivitySheet(model)
                Sheet.How -> HowSheet { model.sheet = null }
                Sheet.Delete -> DeleteSheet(model)
                Sheet.Partners -> PartnersSheet(model)
                Sheet.Monitoring -> MonitoringSheet(model)
                Sheet.DeepScan -> DeepScanManage(model)
                Sheet.Alert -> AlertSheet(model)
                Sheet.Profile -> ProfileSheet(model)
                Sheet.Forgot -> ForgotSheet(model)
                Sheet.RemoveDevice -> RemoveDeviceSheet(model)
                Sheet.Coach -> CoachSheet(model)
                Sheet.Voice -> VoiceStep(model) { model.sheet = null }
                Sheet.CheckIn -> CheckInSheet(model)
                Sheet.Notify -> PermissionSheet(
                    PermissionPromptCopy.notifyTitle,
                    Copy.notifyBody,
                    onContinue = { model.askSystem("notifications"); model.sheet = null },
                    onClose = { model.sheet = null },
                )
                Sheet.Overlay -> PermissionSheet(
                    PermissionPromptCopy.overlayTitle,
                    Copy.overlayBody,
                    onContinue = { model.askSystem("overlay"); model.sheet = null },
                    onClose = { model.sheet = null },
                )
                Sheet.Foreground -> PermissionSheet(
                    PermissionPromptCopy.foregroundTitle,
                    PermissionPromptCopy.foregroundBody,
                    onContinue = { model.confirmForeground(); model.sheet = null },
                    onClose = { model.sheet = null },
                )
                Sheet.Covenant -> CovenantSheet(model)
                Sheet.RenameGroup -> RenameGroupSheet(model)
                Sheet.InviteMember -> InviteMemberSheet(model)
                Sheet.Groups -> ManageGroupsSheet(model)
                null -> Unit
            }
        }
    }
}

@Composable
private fun RemoveDeviceSheet(model: AppModel) {
    val label = model.pendingDevice?.label ?: "device"
    Text(Copy.removeDeviceTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 26.sp)
    Text(label, color = RfColors.textPrimary, modifier = Modifier.padding(top = 8.dp))
    if (model.pendingDevice?.current == true) {
        Text(Copy.thisPhone, color = RfColors.gold, modifier = Modifier.padding(top = 4.dp))
    }
    Text(Copy.removeDeviceBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    RfButton(Copy.removeDeviceConfirm, onClick = { model.confirmRemoveDevice() }, destructive = true)
    RfButton("Cancel", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun PanicSheet(model: AppModel) {
    val partner = model.rels.firstOrNull { it.status == "accepted" && it.isPrimary }
        ?: model.rels.firstOrNull { it.status == "accepted" }
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
        Box(Modifier.size(140.dp), contentAlignment = Alignment.Center) {
            Box(Modifier.size(140.dp).clip(CircleShape).background(RfColors.gold.copy(alpha = 0.07f)))
            Box(Modifier.size(100.dp).clip(CircleShape).background(RfColors.gold.copy(alpha = 0.11f)))
            FilledShield(Modifier.size(36.dp, 42.dp))
        }
        Text(
            "You Are Not Alone",
            color = RfColors.textPrimary,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Bold,
            fontSize = 32.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(top = 22.dp),
        )
        Text(
            "Your accountability partners want to hear from you right now. Reaching out is a sign of strength.",
            color = Color.White.copy(alpha = 0.58f),
            fontSize = 15.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth().padding(top = 10.dp, bottom = 28.dp),
        )
        Column(
            Modifier
                .fillMaxWidth()
                .clip(RoundedCornerShape(16.dp))
                .background(RfColors.gold.copy(alpha = 0.07f))
                .border(1.dp, RfColors.gold.copy(alpha = 0.20f), RoundedCornerShape(16.dp))
                .padding(18.dp),
        ) {
            Text("HOLD ON TO THIS", color = RfColors.gold.copy(alpha = 0.75f), fontSize = 10.sp, fontWeight = FontWeight.Bold, letterSpacing = 1.4.sp)
            Text(
                "\"No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear. But when you are tempted, he will also provide a way out so that you can endure it.\"",
                color = RfColors.textPrimary,
                fontFamily = FontFamily.Serif,
                fontSize = 14.sp,
                modifier = Modifier.padding(top = 10.dp),
            )
            Text("1 Corinthians 10:13", color = Color.White.copy(alpha = 0.45f), fontSize = 12.sp, modifier = Modifier.padding(top = 10.dp))
        }
        Text(
            "YOUR ACCOUNTABILITY PARTNER",
            color = Color.White.copy(alpha = 0.38f),
            fontSize = 10.sp,
            fontWeight = FontWeight.Bold,
            letterSpacing = 1.2.sp,
            modifier = Modifier.fillMaxWidth().padding(top = 28.dp, bottom = 12.dp),
        )
        if (partner != null) {
            Row(Modifier.fillMaxWidth().rfCard(), verticalAlignment = Alignment.CenterVertically) {
                Box(
                    Modifier.size(52.dp).clip(CircleShape).background(RfColors.gold.copy(alpha = 0.14f)),
                    contentAlignment = Alignment.Center,
                ) {
                    Text(GroupPolicy.initials(partner.partnerName), color = RfColors.gold, fontWeight = FontWeight.SemiBold, fontSize = 18.sp)
                }
                Column(Modifier.padding(start = 16.dp)) {
                    Text(partner.partnerName, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold, fontSize = 16.sp)
                    Text("Accountability Partner", color = Color.White.copy(alpha = 0.42f), fontSize = 12.sp)
                }
            }
        } else {
            Text(
                "Add an accountability partner to use this feature",
                color = Color.White.copy(alpha = 0.55f),
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth().rfCard(),
            )
        }
        Spacer(Modifier.height(28.dp))
        RfButton("Alert Partners and Group", onClick = { model.panic() })
        Spacer(Modifier.height(12.dp))
        RfButton("I'm okay, close this", onClick = { model.sheet = null }, secondary = true)
    }
}

@Composable
private fun FeedbackSheet(model: AppModel) {
    var type by remember { mutableStateOf(FeedbackRules.types.first()) }
    var summary by remember { mutableStateOf("") }
    var details by remember { mutableStateOf("") }
    var device by remember { mutableStateOf(false) }
    Text(Copy.ideas, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(vertical = 8.dp)) {
        FeedbackRules.types.forEach { item ->
            Text(
                item,
                color = if (item == type) RfColors.navy else RfColors.textPrimary,
                modifier = Modifier
                    .clip(RoundedCornerShape(12.dp))
                    .background(if (item == type) RfColors.gold else RfColors.card)
                    .clickable { type = item }
                    .padding(horizontal = 12.dp, vertical = 8.dp),
            )
        }
    }
    Field("Summary", summary) { summary = it }
    Field("Details", details) { details = it }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Checkbox(checked = device, onCheckedChange = { device = it }, colors = CheckboxDefaults.colors(checkedColor = RfColors.gold, checkmarkColor = RfColors.navy))
        Text("Include app version and device", color = RfColors.textSecondary)
    }
    RfButton("Send", onClick = { model.feedback(type, summary, details, device) })
}

@Composable
private fun PinSheet(model: AppModel) {
    var pin by remember { mutableStateOf("") }
    var note by remember { mutableStateOf<String?>(null) }
    Text(Copy.pinTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text(Copy.pinBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
    Field("4 digit PIN", pin, KeyboardType.NumberPassword, password = true) { if (it.length <= 4) pin = it.filter { c -> c.isDigit() } }
    note?.let { Text(it, color = RfColors.flag) }
    RfButton("Continue", onClick = {
        model.submitPin(pin) { check: PinCheck -> note = check.message.ifBlank { null } }
    }, enabled = pin.length == 4)
}

@Composable
private fun ActivitySheet(model: AppModel) {
    Text("Activity", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    model.mine.forEach { event ->
        Text("${CategoryLabels.label(event.category)}: ${event.summary}", color = RfColors.textPrimary, modifier = Modifier.padding(vertical = 6.dp))
    }
    if (model.mine.isEmpty()) Text(Copy.noActivity, color = RfColors.textSecondary)
}

@Composable
private fun HowSheet(onClose: () -> Unit) {
    Text(Copy.how, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text("Three steps to freedom", color = RfColors.gold, modifier = Modifier.padding(bottom = 8.dp))
    Copy.howSteps(BuildConfig.DEEP_SCAN_ENABLED).forEach { (title, body) ->
        Text(title, color = RfColors.gold, fontWeight = FontWeight.Bold, modifier = Modifier.padding(top = 10.dp))
        Text(body, color = RfColors.textPrimary)
    }
    Spacer(Modifier.height(12.dp))
    RfButton("Close", onClick = onClose, secondary = true)
}

@Composable
private fun DeleteSheet(model: AppModel) {
    var confirm by remember { mutableStateOf("") }
    Text("Delete Account", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text(Copy.deleteBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
    Field("Type DELETE to confirm", confirm) { confirm = it }
    RfButton("Delete Account", onClick = { model.deleteAccount(confirm) }, destructive = true, enabled = confirm == "DELETE")
    RfButton("Cancel", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun PartnersSheet(model: AppModel) {
    var email by remember { mutableStateOf("") }
    var pinFor by remember { mutableStateOf<Long?>(null) }
    var pin by remember { mutableStateOf("") }
    Text("Partners", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    model.partnerInvites.forEach { invite ->
        Column(Modifier.padding(vertical = 6.dp)) {
            Text("${invite.inviterName} invited you.", color = RfColors.textPrimary)
            Row {
                RfButton("Accept", onClick = { model.acceptPartner(invite.id) }, modifier = Modifier.weight(1f))
                Spacer(Modifier.width(8.dp))
                RfButton("Decline", onClick = { model.declinePartner(invite.id) }, secondary = true, modifier = Modifier.weight(1f))
            }
        }
    }
    if (model.rels.isEmpty()) Text("No partners yet. Invite someone below. They must accept before alerts start.", color = RfColors.textSecondary)
    model.rels.forEach { rel ->
        Column(Modifier.padding(vertical = 8.dp)) {
            Text(rel.partnerName, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold)
            Text(rel.status, color = RfColors.textTertiary, fontSize = 12.sp)
            if (rel.isPrimary) Text("Primary", color = RfColors.gold, fontSize = 12.sp)
            if (!rel.isPrimary && rel.userId == model.userId) {
                RfButton("Make primary", onClick = { model.makePrimary(rel) }, secondary = true)
            }
            if (rel.partnerId == model.userId && rel.status == "accepted") {
                if (pinFor == rel.id) {
                    Field("4 digit PIN", pin, KeyboardType.NumberPassword, password = true) { if (it.length <= 4) pin = it.filter(Char::isDigit) }
                    RfButton("Save PIN", onClick = { model.setPartnerPin(rel.id, pin); pinFor = null }, enabled = pin.length == 4)
                } else {
                    RfButton(if (rel.pinSet) "Change Partner PIN" else "Set Partner PIN", onClick = { pinFor = rel.id }, secondary = true)
                }
                if (rel.pinSet) RfButton("Remove PIN", onClick = { model.removePartnerPin(rel.id) }, secondary = true)
            }
            RfButton("Remove", onClick = { model.removePartner(rel) }, destructive = true)
        }
    }
    Field("Partner email", email, KeyboardType.Email) { email = it }
    RfButton("Invite", onClick = { model.invitePartner(email) }, enabled = email.contains("@"))
    val context = LocalContext.current
    RfButton("Share a link", onClick = {
        val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, InviteLinks.partnerShare())
        context.startActivity(Intent.createChooser(send, "Share"))
    }, secondary = true)
}

@Composable
private fun MonitoringSheet(model: AppModel) {
    Text("Blocking", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text(Copy.pauseNotice, color = RfColors.textTertiary, fontSize = 13.sp, modifier = Modifier.padding(vertical = 8.dp))
    if (!model.usageGranted) {
        Text(Copy.usageBody, color = RfColors.textPrimary)
        RfButton(PermissionPromptCopy.continueButton, onClick = { model.askSystem("usage") })
    }
    if (!model.overlayGranted) {
        Text(Copy.overlayBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
        RfButton(PermissionPromptCopy.continueButton, onClick = { model.sheet = Sheet.Overlay }, secondary = true)
    }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("Alerts", color = RfColors.textPrimary, modifier = Modifier.weight(1f))
        Switch(checked = model.alertsOn, onCheckedChange = { model.setAlerts(it) }, colors = SwitchDefaults.colors(checkedTrackColor = RfColors.gold, checkedThumbColor = RfColors.navy))
    }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text("Blocking", color = RfColors.textPrimary, modifier = Modifier.weight(1f))
        Switch(checked = model.blockingOn, onCheckedChange = { model.setBlocking(it) }, colors = SwitchDefaults.colors(checkedTrackColor = RfColors.gold, checkedThumbColor = RfColors.navy))
    }
    if (model.apps.isEmpty()) RfButton("Show my apps", onClick = { model.loadApps() }, secondary = true)
    model.apps.forEach { app ->
        val on = app.packageName in model.chosen
        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.fillMaxWidth()) {
            Checkbox(checked = on, onCheckedChange = {
                model.saveChosen(if (it) model.chosen + app.packageName else model.chosen - app.packageName)
            }, colors = CheckboxDefaults.colors(checkedColor = RfColors.gold, checkmarkColor = RfColors.navy))
            Text(app.label, color = RfColors.textPrimary)
        }
    }
    if (BuildConfig.DEEP_SCAN_ENABLED) {
        RfButton("Deep Scan", onClick = { model.sheet = Sheet.DeepScan }, secondary = true)
    }
    RfButton("Done", onClick = { model.sheet = null })
}

@Composable
private fun DeepScanManage(model: AppModel) {
    Text(Copy.deepScanTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text(Copy.deepScanSummary, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
    Text(Copy.deepScanLimits, color = RfColors.textSecondary)
    if (com.remainfaithful.core.BlurPolicy.weightsReady()) {
        Text(Copy.blurTitle, color = RfColors.gold, modifier = Modifier.padding(top = 12.dp))
        Text(Copy.blurBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
        Text("${Copy.blurSensitivity}: ${model.blurLabel()}", color = RfColors.textPrimary)
        Row {
            RfButton("Lower", onClick = { model.shiftBlur(-0.1f) }, secondary = true, modifier = Modifier.weight(1f))
            Spacer(Modifier.width(8.dp))
            RfButton("Higher", onClick = { model.shiftBlur(0.1f) }, secondary = true, modifier = Modifier.weight(1f))
        }
    }
    RfButton(if (model.deepScanOn) "Deep Scan is running" else "Start Deep Scan", onClick = { model.askSystem("capture") }, enabled = !model.deepScanOn)
}

@Composable
private fun AlertSheet(model: AppModel) {
    val event = model.selectedAlert
    if (event == null) {
        model.sheet = null
        return
    }
    Text(CategoryLabels.label(event.category), color = RfColors.gold, fontWeight = FontWeight.Bold)
    Text(event.summary, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontSize = 20.sp, modifier = Modifier.padding(vertical = 8.dp))
    Text(event.timeLabel, color = RfColors.textTertiary)
    Conversation.forCategory(CategoryLabels.starterKey(event.category)).forEach { line ->
        Text(line, color = RfColors.textPrimary, modifier = Modifier.padding(top = 10.dp))
    }
    if (event.alertId != null && !event.discussed) {
        RfButton("Mark as discussed", onClick = { model.discuss(event) })
    }
    RfButton("Close", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun ProfileSheet(model: AppModel) {
    var name by remember { mutableStateOf(model.name) }
    var email by remember { mutableStateOf(model.email) }
    Text("Edit Profile", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Field("Name", name) { name = it }
    Field("Email", email, KeyboardType.Email) { email = it }
    RfButton("Save", onClick = { model.updateProfile(name, email) })
}

@Composable
private fun ForgotSheet(model: AppModel) {
    var email by remember { mutableStateOf(model.formEmail) }
    Text(Copy.forgot, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Field("Email", email, KeyboardType.Email) { email = it }
    RfButton("Send reset email", onClick = { model.forgot(email) }, enabled = email.contains("@"))
}

@Composable
private fun TourCard(model: AppModel) {
    val steps = model.tourSteps
    val step = steps.getOrNull(model.tourIndex) ?: return
    Box(Modifier.fillMaxSize().background(RfColors.scrim)) {
        Column(Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(16.dp).rfCard()) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(step.title, color = RfColors.gold, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 20.sp, modifier = Modifier.weight(1f))
                Text(Copy.skipTour, color = RfColors.textPrimary, modifier = Modifier.clickable { model.skipTour() }.padding(8.dp))
            }
            Text(step.body, color = RfColors.textPrimary, modifier = Modifier.padding(vertical = 8.dp))
            Text("${model.tourIndex + 1} of ${steps.size}", color = RfColors.gold, fontSize = 13.sp)
            Row {
                if (model.tourIndex > 0) Text("Back", color = RfColors.textPrimary, modifier = Modifier.clickable { model.backTour() }.padding(12.dp))
                Spacer(Modifier.weight(1f))
                RfButton(if (model.tourIndex + 1 >= steps.size) "Done" else "Next", onClick = {
                    model.tab = steps.getOrNull(model.tourIndex + 1)?.tab ?: model.tab
                    model.nextTour()
                }, modifier = Modifier.width(140.dp))
            }
        }
    }
}

@Composable
private fun CovenantSheet(model: AppModel) {
    var editing by remember { mutableStateOf(false) }
    var covenant by remember(model.group?.id) { mutableStateOf(model.group?.covenant.orEmpty()) }
    Text("Group Covenant", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    if (model.group == null) {
        Text("Start a group to write a covenant.", color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
        RfButton("Close", onClick = { model.sheet = null }, secondary = true)
        return
    }
    Text(model.group?.name.orEmpty(), color = RfColors.gold, modifier = Modifier.padding(top = 4.dp, bottom = 12.dp))
    if (editing) {
        Field("Covenant", covenant) { covenant = it }
        RfButton("Save covenant", onClick = {
            model.updateCovenant(covenant)
            editing = false
            model.sheet = null
        })
    } else {
        Text(
            covenant.ifBlank { "Add a covenant for this group." },
            color = RfColors.textPrimary,
            fontFamily = FontFamily.Serif,
            modifier = Modifier.padding(bottom = 12.dp),
        )
        RfButton("Edit covenant", onClick = { editing = true }, secondary = true)
    }
    RfButton("Close", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun ManageGroupsSheet(model: AppModel) {
    var pendingLeave by remember { mutableStateOf<Long?>(null) }
    Text("Manage Groups", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text("Groups you belong to", color = RfColors.textSecondary)
    if (model.groups.isEmpty()) {
        Text("You're not in any groups yet.", color = RfColors.textSecondary)
    }
    model.groups.forEach { group ->
        Column(Modifier.fillMaxWidth().rfCard()) {
            Text(group.name, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold)
            Row(Modifier.padding(top = 12.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                GroupChip("Invite Member", destructive = false) {
                    model.sheet = Sheet.InviteMember
                }
                GroupChip("Leave Group", destructive = true) { pendingLeave = group.id }
            }
        }
    }
    val leaving = pendingLeave
    if (leaving != null) {
        Text("Leave this group? The other members will be told.", color = RfColors.textSecondary)
        RfButton("Leave Group", onClick = {
            model.leaveGroup(leaving)
            pendingLeave = null
            model.sheet = null
        }, destructive = true)
        RfButton("Cancel", onClick = { pendingLeave = null }, secondary = true)
    }
    RfButton("Close", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun GroupChip(label: String, destructive: Boolean, onClick: () -> Unit) {
    val tint = if (destructive) Color(0xFFE64D4D) else RfColors.gold
    Text(
        label,
        color = tint,
        fontWeight = FontWeight.SemiBold,
        fontSize = 12.sp,
        modifier = Modifier
            .clip(RoundedCornerShape(20.dp))
            .background(tint.copy(alpha = 0.12f))
            .clickable(onClick = onClick)
            .padding(horizontal = 10.dp, vertical = 6.dp),
    )
}

@Composable
private fun RenameGroupSheet(model: AppModel) {
    var name by remember(model.group?.id) { mutableStateOf(model.group?.name.orEmpty()) }
    Text("Rename Group", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text("Choose a new name for this group", color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
    Field("Group name", name) { name = it }
    RfButton("Save", onClick = { model.renameGroup(name) }, enabled = name.isNotBlank())
    RfButton("Cancel", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun InviteMemberSheet(model: AppModel) {
    var invite by remember { mutableStateOf("") }
    val context = LocalContext.current
    val full = GroupPolicy.fullMessage(model.group?.members?.size ?: 0)
    Text("Invite a Member", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text("They accept in the app after you send the email. ${Copy.groupCap}", color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    if (full != null) Text(full, color = RfColors.gold, modifier = Modifier.padding(bottom = 8.dp))
    Field("Member email", invite, KeyboardType.Email) { invite = it }
    RfButton("Send Invite", onClick = { model.inviteMember(invite) }, enabled = full == null && invite.contains("@"))
    RfButton("Share Invite Link", onClick = {
        val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, model.inviteLink())
        context.startActivity(Intent.createChooser(send, "Share"))
    }, secondary = true)
    RfButton("Close", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun Field(
    label: String,
    value: String,
    keyboard: KeyboardType = KeyboardType.Text,
    password: Boolean = false,
    onChange: (String) -> Unit,
) {
    OutlinedTextField(
        value = value,
        onValueChange = onChange,
        label = { Text(label, color = RfColors.textTertiary) },
        modifier = Modifier.fillMaxWidth().padding(vertical = 6.dp),
        singleLine = label != "Details" && label != "Covenant",
        visualTransformation = if (password) PasswordVisualTransformation() else androidx.compose.ui.text.input.VisualTransformation.None,
        keyboardOptions = KeyboardOptions(keyboardType = keyboard),
        colors = rfFieldColors(),
        shape = RoundedCornerShape(RfMetrics.control),
    )
}

@Composable
private fun OrDivider() {
    Row(Modifier.fillMaxWidth().padding(vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.weight(1f).height(1.dp).background(RfColors.hairline))
        Text("or", color = RfColors.textTertiary, modifier = Modifier.padding(horizontal = 12.dp), fontSize = 13.sp)
        Box(Modifier.weight(1f).height(1.dp).background(RfColors.hairline))
    }
}

@Composable
private fun GoogleButton(title: String, enabled: Boolean, onClick: () -> Unit) {
    Button(
        onClick = onClick,
        enabled = enabled,
        modifier = Modifier.fillMaxWidth().heightIn(min = RfMetrics.minTap),
        shape = RoundedCornerShape(RfMetrics.control),
        colors = ButtonDefaults.buttonColors(
            containerColor = RfColors.textPrimary,
            contentColor = RfColors.navy,
            disabledContainerColor = RfColors.textPrimary.copy(alpha = 0.45f),
            disabledContentColor = RfColors.navy.copy(alpha = 0.6f),
        ),
    ) {
        Text("G", color = RfColors.info, fontWeight = FontWeight.Bold, modifier = Modifier.padding(end = 10.dp))
        Text(title, color = RfColors.navy, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
private fun CoachSheet(model: AppModel) {
    Text(Copy.checkInTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 28.sp)
    Text(model.checkInBody(), color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    RfButton(Copy.checkInNow, onClick = { model.acceptCoach() })
    RfButton(Copy.notNow, onClick = { model.dismissCoach() }, secondary = true)
}

@Composable
private fun PermissionSheet(title: String, body: String, onContinue: () -> Unit, onClose: () -> Unit) {
    Text(title, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text(body, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    RfButton(PermissionPromptCopy.continueButton, onClick = onContinue)
    RfButton("Not now", onClick = onClose, secondary = true)
}

@Composable
private fun CheckInSheet(model: AppModel) {
    var status by remember { mutableStateOf(CheckInRules.statuses.first().first) }
    var note by remember { mutableStateOf("") }
    Text(CheckInRules.sendTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 24.sp)
    Text(CheckInRules.sendBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 12.dp))
    CheckInRules.statuses.forEach { (id, label) ->
        Text(
            label,
            color = if (status == id) RfColors.navy else RfColors.textPrimary,
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 4.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(if (status == id) RfColors.gold else RfColors.card)
                .clickable { status = id }
                .padding(horizontal = 12.dp, vertical = 12.dp),
        )
    }
    Field("A short note", note) { note = it.take(CheckInRules.maxNote) }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Text(CheckInRules.remindOnce, color = RfColors.textPrimary, modifier = Modifier.weight(1f))
        Switch(
            checked = model.reminderOn,
            onCheckedChange = { model.setReminder(it) },
            colors = SwitchDefaults.colors(checkedTrackColor = RfColors.gold, checkedThumbColor = RfColors.navy),
        )
    }
    RfButton(CheckInRules.sendButton, onClick = { model.sendCheckIn(status, note) })
    RfButton("Close", onClick = { model.sheet = null }, secondary = true)
}

@Composable
private fun VoiceStep(model: AppModel, onDone: () -> Unit) {
    val context = LocalContext.current
    val session = remember { VoiceSession(context.applicationContext) }
    var recording by remember { mutableStateOf(false) }
    DisposableEffect(session) {
        onDispose {
            if (session.recording) model.voiceNote = session.stop(save = true)
        }
    }
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
   
    Text(Copy.voiceTitle, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 28.sp)
    Text(Copy.voiceBody, color = Color.White.copy(alpha = 0.78f), modifier = Modifier.padding(top = 4.dp))
    model.voiceNote?.let { Text(it, color = RfColors.gold) }
    val allowed = model.micGranted || ContextCompat.checkSelfPermission(
        context,
        Manifest.permission.RECORD_AUDIO,
    ) == PackageManager.PERMISSION_GRANTED
    RfButton(if (recording) Copy.voiceStop else Copy.voiceRecord, onClick = {
        if (!allowed) {
            model.voiceNote = Copy.voiceLater
            model.askSystem("record")
            return@RfButton
        }
        if (session.recording) {
            model.voiceNote = session.stop(save = true)
            recording = false
        } else {
            runCatching {
                session.start(FutureSelfFiles.whyName)
                recording = true
            }.onFailure { model.voiceNote = Copy.voiceLater }
        }
    })
    if (java.io.File(FutureSelfFiles.directory(context.filesDir), FutureSelfFiles.whyName).isFile) {
        RfButton(Copy.voicePlayAgain, onClick = { playClip(context, FutureSelfFiles.whyName) }, secondary = true)
    }
    Text(Copy.voiceRemember, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold, fontSize = 17.sp, modifier = Modifier.padding(top = 8.dp, bottom = 8.dp))
    RfButton(if (recording) Copy.voiceStop else Copy.voiceRecord, onClick = {
        if (!allowed) {
            model.askSystem("record")
            return@RfButton
        }
        if (session.recording) {
            model.voiceNote = session.stop(save = true)
            recording = false
        } else {
            runCatching {
                session.start(FutureSelfFiles.rememberName)
                recording = true
            }.onFailure { model.voiceNote = Copy.voiceLater }
        }
    }, secondary = true)
    if (java.io.File(FutureSelfFiles.directory(context.filesDir), FutureSelfFiles.whyName).isFile ||
        java.io.File(FutureSelfFiles.directory(context.filesDir), FutureSelfFiles.rememberName).isFile
    ) {
        RfButton(Copy.voiceDelete, onClick = {
            if (session.recording) {
                session.stop(save = false)
                recording = false
            }
            FutureSelfFiles.wipe(context.filesDir)
            model.voiceNote = null
        }, secondary = true)
    }
    Text(Copy.partnerTitle, color = RfColors.textPrimary, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 12.dp))
    Text(Copy.partnerBody, color = RfColors.textSecondary, modifier = Modifier.padding(vertical = 8.dp))
    RfButton(if (model.partnerOn) "Partner check-ins are on" else Copy.partnerButton, onClick = {
        model.setPartnerNudge(true)
    }, secondary = true)
    RfButton("Continue", onClick = {
        if (session.recording) model.voiceNote = session.stop(save = true)
        onDone()
    })
    RfButton(Copy.inviteSkip, onClick = {
        if (session.recording) model.voiceNote = session.stop(save = true)
        onDone()
    }, secondary = true)
    }
}

private fun playClip(context: android.content.Context, name: String) {
    val file = java.io.File(FutureSelfFiles.directory(context.filesDir), name)
    if (!file.isFile) return
    val player = MediaPlayer()
    player.setAudioAttributes(
        AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
            .build(),
    )
    runCatching {
        player.setDataSource(file.absolutePath)
        player.setOnCompletionListener { it.release() }
        player.prepare()
        player.start()
    }.onFailure {
        player.release()
    }
}

@Composable
private fun TextButtonRow(lead: String, action: String, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(top = 12.dp), horizontalArrangement = Arrangement.Center) {
        Text(lead, color = RfColors.textSecondary)
        Text(action, color = RfColors.gold, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(start = 6.dp).clickable(onClick = onClick))
    }
}
