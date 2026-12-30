package com.remainfaithful.app.monitoring

import android.app.AlarmManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import com.remainfaithful.core.CheckInRules
import java.util.Calendar

object CheckInReminder {
    private const val REQUEST = 7105

    fun restore(context: Context) {
        val repo = com.remainfaithful.app.data.Repository.get(context)
        schedule(context, repo.isSignedIn && repo.checkInReminder)
    }

    fun schedule(context: Context, on: Boolean) {
        val app = context.applicationContext
        val alarm = app.getSystemService(AlarmManager::class.java)
        val pending = pending(app)
        alarm.cancel(pending)
        if (!on) return
        val next = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, CheckInRules.reminderHour)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
            if (timeInMillis <= System.currentTimeMillis()) add(Calendar.DAY_OF_YEAR, 1)
        }
        alarm.setRepeating(AlarmManager.RTC_WAKEUP, next.timeInMillis, AlarmManager.INTERVAL_DAY, pending)
    }

    private fun pending(context: Context): PendingIntent {
        val intent = Intent(context, CheckInReminderReceiver::class.java)
        return PendingIntent.getBroadcast(
            context,
            REQUEST,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE,
        )
    }
}

class CheckInReminderReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent?) {
        Notify.alert(
            context,
            CheckInRules.reminderTitle,
            CheckInRules.reminderBody,
            CheckInRules.notificationType,
        )
    }
}
