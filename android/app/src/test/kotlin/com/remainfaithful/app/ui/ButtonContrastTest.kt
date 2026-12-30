package com.remainfaithful.app.ui

import android.graphics.BitmapFactory
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onRoot
import com.github.takahirom.roborazzi.captureRoboImage
import com.remainfaithful.app.theme.RfButton
import com.remainfaithful.app.theme.RfTheme
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import org.robolectric.annotation.GraphicsMode
import java.io.File

@RunWith(RobolectricTestRunner::class)
@GraphicsMode(GraphicsMode.Mode.NATIVE)
@Config(sdk = [34], qualifiers = "w411dp-h200dp-420dpi")
class ButtonContrastTest {
    @get:Rule
    val compose = createComposeRule()

    @Test
    fun filledYellowButtonUsesNavyText() {
        compose.setContent {
            RfTheme { RfButton("Begin Your Journey", onClick = {}) }
        }
        compose.waitForIdle()
        val file = File("/tmp/rf-shots/button-contrast.png")
        file.parentFile?.mkdirs()
        compose.onRoot().captureRoboImage(file.path)
        val bitmap = BitmapFactory.decodeFile(file.path)
        var white = 0
        var navy = 0
        for (y in 0 until bitmap.height) {
            for (x in 0 until bitmap.width) {
                val pixel = bitmap.getPixel(x, y)
                val r = (pixel shr 16) and 0xFF
                val g = (pixel shr 8) and 0xFF
                val b = pixel and 0xFF
                if (r > 230 && g > 230 && b > 230) white += 1
                if (r < 40 && g < 55 && b in 60..100) navy += 1
            }
        }
        assertTrue("Yellow button text rendered white ($white white pixels, $navy navy pixels)", navy > 40 && white < navy)
    }
}
