package com.remainfaithful.app

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.lifecycle.ViewModelProvider
import com.remainfaithful.app.theme.RfColors
import com.remainfaithful.app.theme.RfTheme
import com.remainfaithful.app.ui.AppModel
import com.remainfaithful.app.ui.RootScreen
import com.remainfaithful.app.ui.ScreenshotMode

/** Debug-only host that renders a real screen with sample data. No network sign-in. */
class ScreenshotActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        ScreenshotMode.enabled = true
        enableEdgeToEdge(statusBarStyle = SystemBarStyle.dark(RfColors.navyArgb))
        super.onCreate(savedInstanceState)
        val model = ViewModelProvider(this)[AppModel::class.java]
        model.seedScreenshot(intent.getStringExtra(EXTRA_SCENE) ?: "welcome")
        setContent {
            RfTheme { RootScreen(model) }
        }
    }

    companion object {
        const val EXTRA_SCENE = "scene"
    }
}
