package br.satos.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.core.app.NotificationManagerCompat;
import android.app.NotificationChannel;
import android.app.NotificationManager;

public class MainActivity extends Activity {
    private static final int REQUEST_NOTIFICATIONS = 42;
    private ValueCallback<Uri[]> retorno;
    private WebView webView;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        criarCanal();
        webView = new WebView(this);
        webView.setFitsSystemWindows(true);
        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);
        webView.addJavascriptInterface(new NativeNotifications(), "AndroidNotifications");
        webView.setWebViewClient(new WebViewClient());
        webView.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (retorno != null) retorno.onReceiveValue(null);
                retorno = callback;
                try { startActivityForResult(params.createIntent(), 1); }
                catch (Exception e) { retorno = null; return false; }
                return true;
            }
        });
        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
    }

    private void criarCanal() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
            NotificationChannel channel = new NotificationChannel(
                NotificationReceiver.CHANNEL_ID, "Lembretes SATos", NotificationManager.IMPORTANCE_DEFAULT);
            channel.setDescription("Afirmações automáticas do SATos");
            getSystemService(NotificationManager.class).createNotificationChannel(channel);
        }
    }

    private void responderPermissao(boolean granted) {
        if (webView != null) webView.post(() -> webView.evaluateJavascript(
            "window.__onNativeNotificationPermission && window.__onNativeNotificationPermission(" + granted + ");", null));
    }

    @Override public void onRequestPermissionsResult(int requestCode, String[] permissions, int[] results) {
        super.onRequestPermissionsResult(requestCode, permissions, results);
        if (requestCode == REQUEST_NOTIFICATIONS) {
            boolean granted = results.length > 0 && results[0] == PackageManager.PERMISSION_GRANTED;
            responderPermissao(granted);
        }
    }

    @Override protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == 1 && retorno != null) {
            retorno.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(resultCode, data));
            retorno = null;
        }
    }

    private class NativeNotifications {
        @JavascriptInterface public void requestPermission() {
            runOnUiThread(() -> {
                if (Build.VERSION.SDK_INT < 33 || checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED) {
                    responderPermissao(true);
                } else {
                    requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, REQUEST_NOTIFICATIONS);
                }
            });
        }
        @JavascriptInterface public void schedule(String messagesJson, int minutes) {
            NotificationScheduler.enable(MainActivity.this, messagesJson, minutes);
        }
        @JavascriptInterface public void cancel() {
            NotificationScheduler.disable(MainActivity.this);
        }
    }
}
