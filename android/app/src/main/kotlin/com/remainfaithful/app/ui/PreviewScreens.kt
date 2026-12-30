package com.remainfaithful.app.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Group
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.remainfaithful.app.theme.RfButton
import com.remainfaithful.app.theme.RfColors
import com.remainfaithful.app.theme.RfMetrics
import com.remainfaithful.app.theme.RfTheme
import com.remainfaithful.app.theme.SectionLabel
import com.remainfaithful.app.theme.rfCard
import com.remainfaithful.core.Copy
import com.remainfaithful.core.SessionShieldCopy

@Preview(name = "Welcome", widthDp = 390, heightDp = 844, showBackground = true)
@Composable
fun WelcomePreview() {
    RfTheme {
        Box(Modifier.fillMaxSize().background(RfColors.page).padding(RfMetrics.gutter)) {
            Column(Modifier.fillMaxSize(), horizontalAlignment = Alignment.CenterHorizontally) {
                Spacer(Modifier.height(72.dp))
                Text(Copy.appName, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 30.sp)
                Spacer(Modifier.height(28.dp))
                listOf(Copy.giftCovenant, Copy.giftPartner, Copy.giftCheckIn, Copy.giftShield).forEach {
                    Text(it, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontSize = 20.sp)
                    Spacer(Modifier.height(6.dp))
                }
                Spacer(Modifier.height(16.dp))
                Text(Copy.welcomeSubtitle, color = RfColors.textSecondary, fontFamily = FontFamily.Serif, fontSize = 18.sp)
                Spacer(Modifier.height(20.dp))
                Text(Copy.scripture, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontSize = 16.sp)
                Text(Copy.scriptureRef, color = RfColors.gold, modifier = Modifier.padding(top = 8.dp))
                Spacer(Modifier.weight(1f))
                RfButton(Copy.begin, onClick = {})
                Spacer(Modifier.height(28.dp))
            }
        }
    }
}

@Preview(name = "Home", widthDp = 390, heightDp = 844, showBackground = true)
@Composable
fun HomePreview() {
    RfTheme {
        Column(Modifier.fillMaxSize().background(RfColors.page)) {
            Column(Modifier.weight(1f).padding(horizontal = RfMetrics.gutter), verticalArrangement = Arrangement.spacedBy(14.dp)) {
                Spacer(Modifier.height(18.dp))
                Text(Copy.morning, color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 32.sp)
                Text(Copy.glad, color = RfColors.textSecondary)
                Column(Modifier.rfCard()) {
                    Text("Monitoring on", color = RfColors.textPrimary, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                    Text("Alerts on. Blocking on. You are not doing this alone.", color = RfColors.textSecondary, modifier = Modifier.padding(top = 6.dp))
                }
                Column(Modifier.rfCard()) {
                    Text("12", color = RfColors.textPrimary, fontSize = 42.sp, fontWeight = FontWeight.Bold, fontFamily = FontFamily.Serif)
                    Text("days you've stayed with it", color = RfColors.textSecondary)
                    Row(Modifier.padding(top = 10.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        repeat(7) { Box(Modifier.size(18.dp).clip(CircleShape).background(RfColors.success)) }
                    }
                }
                RfButton(Copy.panic, onClick = {}, destructive = true)
            }
            PreviewTabs(0)
        }
    }
}

@Preview(name = "Settings", widthDp = 390, heightDp = 844, showBackground = true)
@Composable
fun SettingsPreview() {
    RfTheme {
        Column(Modifier.fillMaxSize().background(RfColors.page).padding(horizontal = RfMetrics.gutter), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Spacer(Modifier.height(18.dp))
            Text("Settings", color = RfColors.textPrimary, fontFamily = FontFamily.Serif, fontWeight = FontWeight.Bold, fontSize = 32.sp)
            SectionLabel("CHECK-INS")
            Column(Modifier.rfCard()) {
                Text("Check-ins", color = RfColors.textPrimary)
                Text(Copy.writingHelper, color = RfColors.textSecondary, modifier = Modifier.padding(top = 8.dp))
            }
            SectionLabel("PROTECTION")
            Column(Modifier.rfCard()) {
                Text(SessionShieldCopy.title, color = RfColors.textPrimary)
                Text(SessionShieldCopy.onDetail, color = RfColors.textSecondary, modifier = Modifier.padding(top = 6.dp))
            }
            SectionLabel("PRIVACY")
            Text(Copy.privacyOnPhone, color = RfColors.textSecondary, modifier = Modifier.rfCard())
        }
    }
}

@Composable
private fun PreviewTabs(selected: Int) {
    NavigationBar(containerColor = RfColors.navy) {
        val colors = NavigationBarItemDefaults.colors(
            selectedIconColor = RfColors.navy,
            selectedTextColor = RfColors.gold,
            indicatorColor = RfColors.gold,
            unselectedIconColor = RfColors.textTertiary,
            unselectedTextColor = RfColors.textTertiary,
        )
        NavigationBarItem(selected = selected == 0, onClick = {}, icon = { Icon(Icons.Filled.Home, null) }, label = { Text("Home") }, colors = colors)
        NavigationBarItem(selected = selected == 1, onClick = {}, icon = { Icon(Icons.Filled.Group, null) }, label = { Text("Group") }, colors = colors)
        NavigationBarItem(selected = selected == 2, onClick = {}, icon = { Icon(Icons.Filled.Settings, null) }, label = { Text("Settings") }, colors = colors)
    }
}
