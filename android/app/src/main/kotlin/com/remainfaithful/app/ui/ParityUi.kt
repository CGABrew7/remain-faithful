package com.remainfaithful.app.ui

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Email
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Visibility
import androidx.compose.material.icons.filled.VisibilityOff
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.remainfaithful.app.theme.RfColors
import com.remainfaithful.app.theme.RfMetrics
import com.remainfaithful.core.Copy

@Composable
fun FilledShield(modifier: Modifier = Modifier) {
    Canvas(modifier) {
        val sx = size.width / 32f
        val sy = size.height / 36f
        fun x(v: Float) = v * sx
        fun y(v: Float) = v * sy
        val shield = Path().apply {
            moveTo(x(16f), y(0f))
            lineTo(x(2f), y(6f))
            lineTo(x(2f), y(18f))
            cubicTo(x(2f), y(26.284f), x(8.268f), y(33.916f), x(16f), y(36f))
            cubicTo(x(23.732f), y(33.916f), x(30f), y(26.284f), x(30f), y(18f))
            lineTo(x(30f), y(6f))
            close()
        }
        drawPath(shield, RfColors.gold)
        drawLine(
            color = RfColors.navy,
            start = Offset(x(16f), y(12f)),
            end = Offset(x(16f), y(26f)),
            strokeWidth = 2.4.dp.toPx(),
            cap = StrokeCap.Round,
        )
        drawLine(
            color = RfColors.navy,
            start = Offset(x(11f), y(16.5f)),
            end = Offset(x(21f), y(16.5f)),
            strokeWidth = 2.4.dp.toPx(),
            cap = StrokeCap.Round,
        )
    }
}

@Composable
fun CompactLockup() {
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
        Box(contentAlignment = Alignment.Center) {
            Box(
                Modifier
                    .size(64.dp)
                    .background(RfColors.gold.copy(alpha = 0.18f), RoundedCornerShape(32.dp)),
            )
            FilledShield(Modifier.size(44.dp, 50.dp))
        }
        Spacer(Modifier.height(12.dp))
        Text(
            Copy.appName,
            color = RfColors.textPrimary,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Bold,
            fontSize = 30.sp,
        )
    }
}

@Composable
fun StepHeader(lead: String? = null, title: String, subtitle: String) {
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
        if (!lead.isNullOrBlank()) {
            Text(
                lead,
                color = RfColors.gold,
                fontFamily = FontFamily.Serif,
                fontSize = 20.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier.fillMaxWidth(),
            )
            Spacer(Modifier.height(10.dp))
        }
        Text(
            title,
            color = RfColors.textPrimary,
            fontFamily = FontFamily.Serif,
            fontWeight = FontWeight.Bold,
            fontSize = 34.sp,
            textAlign = TextAlign.Center,
            lineHeight = 40.sp,
            modifier = Modifier.fillMaxWidth(),
        )
        Spacer(Modifier.height(10.dp))
        Text(
            subtitle,
            color = RfColors.textSecondary,
            fontSize = 16.sp,
            textAlign = TextAlign.Center,
            modifier = Modifier.fillMaxWidth(),
        )
    }
}

@Composable
fun StepDots(step: Int, total: Int) {
    Row(
        Modifier.fillMaxWidth().padding(top = 16.dp),
        horizontalArrangement = Arrangement.Center,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        for (i in 1..total) {
            Box(
                Modifier
                    .padding(horizontal = 3.5.dp)
                    .height(7.dp)
                    .width(if (i == step) 20.dp else 7.dp)
                    .background(
                        if (i == step) RfColors.gold else Color.White.copy(alpha = 0.25f),
                        RoundedCornerShape(4.dp),
                    ),
            )
        }
    }
}

enum class FieldIcon { Person, Email, Lock }

@Composable
fun IconField(
    placeholder: String,
    value: String,
    icon: FieldIcon,
    keyboard: KeyboardType = KeyboardType.Text,
    password: Boolean = false,
    onChange: (String) -> Unit,
) {
    var focused by remember { mutableStateOf(false) }
    var visible by remember { mutableStateOf(false) }
    val tint = if (focused) RfColors.gold else Color.White.copy(alpha = 0.45f)
    Row(
        Modifier
            .fillMaxWidth()
            .heightIn(min = 52.dp)
            .background(Color.White.copy(alpha = if (focused) 0.11f else 0.07f), RoundedCornerShape(14.dp))
            .border(
                1.5.dp,
                if (focused) RfColors.gold else Color.White.copy(alpha = 0.10f),
                RoundedCornerShape(14.dp),
            )
            .padding(horizontal = 18.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(
            imageVector = when (icon) {
                FieldIcon.Person -> Icons.Filled.Person
                FieldIcon.Email -> Icons.Filled.Email
                FieldIcon.Lock -> Icons.Filled.Lock
            },
            contentDescription = null,
            tint = tint,
            modifier = Modifier.size(18.dp),
        )
        Spacer(Modifier.width(12.dp))
        BasicTextField(
            value = value,
            onValueChange = onChange,
            singleLine = true,
            textStyle = TextStyle(color = RfColors.textPrimary, fontSize = 16.sp),
            cursorBrush = SolidColor(RfColors.gold),
            visualTransformation = if (password && !visible) PasswordVisualTransformation() else VisualTransformation.None,
            keyboardOptions = KeyboardOptions(keyboardType = keyboard),
            modifier = Modifier
                .weight(1f)
                .padding(vertical = 14.dp)
                .onFocusChanged { focused = it.isFocused },
            decorationBox = { inner ->
                Box {
                    if (value.isEmpty()) {
                        Text(placeholder, color = Color.White.copy(alpha = 0.38f), fontSize = 16.sp)
                    }
                    inner()
                }
            },
        )
        if (password) {
            Icon(
                imageVector = if (visible) Icons.Filled.VisibilityOff else Icons.Filled.Visibility,
                contentDescription = if (visible) "Hide password" else "Show password",
                tint = Color.White.copy(alpha = 0.72f),
                modifier = Modifier
                    .size(44.dp)
                    .clickable { visible = !visible }
                    .padding(10.dp),
            )
        }
    }
}

@Composable
fun AgeGate(checked: Boolean, onToggle: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onToggle)
            .padding(top = 4.dp),
        verticalAlignment = Alignment.Top,
    ) {
        Box(
            Modifier
                .size(44.dp)
                .padding(10.dp)
                .border(1.5.dp, if (checked) RfColors.gold else Color.White.copy(alpha = 0.72f), RoundedCornerShape(4.dp))
                .background(if (checked) RfColors.gold else Color.Transparent, RoundedCornerShape(4.dp)),
            contentAlignment = Alignment.Center,
        ) {
            if (checked) {
                Text("✓", color = RfColors.navy, fontWeight = FontWeight.Bold, fontSize = 14.sp)
            }
        }
        Text(
            Copy.ageGate,
            color = Color.White.copy(alpha = 0.85f),
            fontSize = 14.sp,
            modifier = Modifier.padding(top = 12.dp).weight(1f),
        )
    }
}

@Composable
fun SupportButton(onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .height(54.dp)
            .background(
                brush = androidx.compose.ui.graphics.Brush.linearGradient(
                    listOf(Color(0xFF7333B3), Color(0xFF471F80)),
                ),
                shape = RoundedCornerShape(14.dp),
            )
            .border(1.dp, Color.White.copy(alpha = 0.12f), RoundedCornerShape(14.dp))
            .clickable(onClick = onClick),
        horizontalArrangement = Arrangement.Center,
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text("I Need Support Right Now", color = Color.White, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
    }
}
