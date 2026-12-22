package br.satos.app;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import androidx.core.app.NotificationCompat;
import org.json.JSONArray;
import org.json.JSONException;
import java.util.Random;

public class NotificationReceiver extends BroadcastReceiver {
    public static final String CHANNEL_ID = "satos_reminders";
    @Override public void onReceive(Context context, Intent intent) {
        android.content.SharedPreferences prefs = context.getSharedPreferences(NotificationScheduler.PREFS, Context.MODE_PRIVATE);
        if (!prefs.getBoolean(NotificationScheduler.KEY_ENABLED, false)) return;
        String raw = prefs.getString(NotificationScheduler.KEY_MESSAGES, "[]");
        String message = "Sua afirmação está esperando por você.";
        try {
            JSONArray list = new JSONArray(raw);
            if (list.length() > 0) message = list.optString(new Random().nextInt(list.length()), message);
        } catch (JSONException ignored) {}
        boolean allowed = Build.VERSION.SDK_INT < 33 || context.checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED;
        if (allowed) {
            Notification notification = new NotificationCompat.Builder(context, CHANNEL_ID)
                .setSmallIcon(R.mipmap.icone)
                .setContentTitle("SATos")
                .setContentText(message)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(message))
                .setPriority(NotificationCompat.PRIORITY_DEFAULT)
                .setAutoCancel(true)
                .build();
            NotificationManager manager = (NotificationManager) context.getSystemService(Context.NOTIFICATION_SERVICE);
            if (manager != null) manager.notify(7002, notification);
        }
        NotificationScheduler.scheduleNext(context, prefs.getInt(NotificationScheduler.KEY_MINUTES, 120));
    }
}
