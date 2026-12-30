package com.remainfaithful.app.ui

import android.app.Application
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onRoot
import androidx.test.core.app.ApplicationProvider
import com.github.takahirom.roborazzi.captureRoboImage
import com.remainfaithful.app.theme.RfTheme
import org.junit.Before
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File

@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w411dp-h891dp-420dpi", application = com.remainfaithful.app.RfApplication::class)
class ScreenCaptureTest {
    @get:Rule
    val compose = createComposeRule()

    @Before
    fun seedMode() {
        ScreenshotMode.enabled = true
    }

    @Test fun welcome() = capture("welcome")
    @Test fun createAccount() = capture("create")
    @Test fun signIn() = capture("signin")
    @Test
    @Config(sdk = [34], qualifiers = "w411dp-h1100dp-420dpi", application = com.remainfaithful.app.RfApplication::class)
    fun home() = capture("home")
    @Test fun group() = capture("group")
    @Test
    @Config(sdk = [34], qualifiers = "w411dp-h1400dp-420dpi", application = com.remainfaithful.app.RfApplication::class)
    fun settings() = capture("settings")
    @Test fun recordWhy() = capture("voice")
    @Test fun support() = capture("support")
    @Test fun invite() = capture("invite")
    @Test fun disclosure() = capture("disclosure")
    @Test fun choose() = capture("choose")
    @Test fun done() = capture("done")

    private fun capture(scene: String) {
        val app = ApplicationProvider.getApplicationContext<Application>()
        val model = AppModel(app)
        model.seedScreenshot(scene)
        compose.setContent {
            RfTheme { RootScreen(model) }
        }
        compose.waitForIdle()
        val dir = File("/tmp/rf-shots")
        dir.mkdirs()
        compose.onRoot().captureRoboImage(File(dir, "$scene.png").path)
    }
}
