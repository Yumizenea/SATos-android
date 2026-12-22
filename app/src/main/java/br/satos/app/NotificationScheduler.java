package br.satos.app;

import android.app.AlarmManager;
import android.app.PendingIntent;
import android.content.Context;
import android.content.Intent;
import android.os.Build;
import java.util.concurrent.TimeUnit;

final class NotificationScheduler {
    static final String PREFS = "satos_notifications";
    static final String KEY_ENABLED = "enabled";
    static final String KEY_MESSAGES = "messages";
    static final String KEY_MINUTES = "minutes";
    private NotificationScheduler() {}

    static void enable(Context context, String messages, int minutes) {
        int safeMinutes = Math.max(1, Math.min(minutes, 10080));
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
            .putBoolean(KEY_ENABLED, true).putString(KEY_MESSAGES, messages)
            .putInt(KEY_MINUTES, safeMinutes).apply();
        scheduleNext(context, safeMinutes);
    }

    static void disable(Context context) {
        context.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(KEY_ENABLED, false).apply();
        PendingIntent pi = pendingIntent(context);
        AlarmManager alarm = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarm != null) alarm.cancel(pi);
    }

    static void scheduleNext(Context context, int minutes) {
        AlarmManager alarm = (AlarmManager) context.getSystemService(Context.ALARM_SERVICE);
        if (alarm == null) return;
        long when = System.currentTimeMillis() + TimeUnit.MINUTES.toMillis(Math.max(1, minutes));
        PendingIntent pi = pendingIntent(context);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M) alarm.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, when, pi);
        else alarm.set(AlarmManager.RTC_WAKEUP, when, pi);
    }

    static void restore(Context context) {
        android.content.SharedPreferences prefs = context.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        if (prefs.getBoolean(KEY_ENABLED, false)) scheduleNext(context, prefs.getInt(KEY_MINUTES, 120));
    }

    static PendingIntent pendingIntent(Context context) {
        Intent intent = new Intent(context, NotificationReceiver.class);
        return PendingIntent.getBroadcast(context, 7001, intent,
            PendingIntent.FLAG_UPDATE_CURRENT | (Build.VERSION.SDK_INT >= 23 ? PendingIntent.FLAG_IMMUTABLE : 0));
    }
}
