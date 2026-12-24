package br.satos.app;
import android.Manifest; import android.app.*; import android.content.Intent; import android.content.pm.PackageManager; import android.net.Uri; import android.os.*; import android.webkit.*;
public class MainActivity extends Activity {
  private ValueCallback<Uri[]> retorno; private WebView v;
  @Override public void onCreate(Bundle b){ super.onCreate(b);
    v=new WebView(this);
    v.getSettings().setJavaScriptEnabled(true); v.getSettings().setDomStorageEnabled(true);
    v.addJavascriptInterface(new Ponte(),"SATosAndroid");
    v.setWebViewClient(new WebViewClient());
    v.setWebChromeClient(new WebChromeClient(){ @Override public boolean onShowFileChooser(WebView w,ValueCallback<Uri[]> c,FileChooserParams f){
      if(retorno!=null)retorno.onReceiveValue(null); retorno=c;
      try{startActivityForResult(f.createIntent(),1);}catch(Exception e){retorno=null;return false;} return true; }});
    v.setOverScrollMode(android.view.View.OVER_SCROLL_NEVER); setContentView(v); v.loadUrl("file:///android_asset/index.html"); }
  boolean liberado(){ return getSystemService(NotificationManager.class).areNotificationsEnabled(); }
  class Ponte {
    @JavascriptInterface public boolean permitido(){ return liberado(); }
    @JavascriptInterface public void pedir(){ runOnUiThread(()->{
      if(Build.VERSION.SDK_INT>=33 && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)
        requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS},2);
      else responder(); }); }
    @JavascriptInterface public void agendar(int min,String frases){
      int antes=Aviso.dados(MainActivity.this).getInt("min",0);
      Aviso.dados(MainActivity.this).edit().putInt("min",min).putString("frases",frases).apply();
      if(antes==0)Aviso.mostrar(MainActivity.this);
      if(antes!=min)Aviso.programar(MainActivity.this); }
    @JavascriptInterface public void eventos(String json){ Aviso.eventos(MainActivity.this,json); }
    @JavascriptInterface public void cancelar(){ Aviso.cancelar(MainActivity.this); }
  }
  void responder(){ v.evaluateJavascript("window.permResposta&&window.permResposta("+liberado()+")",null); }
  @Override public void onRequestPermissionsResult(int q,String[] p,int[] r){ if(q==2)responder(); }
  @Override public void onBackPressed(){
    v.evaluateJavascript("(function(){var d=document.querySelector('dialog[open]');if(!d)return false;if(d.id=='sono')acordar();else d.close();return true})()",
      r->{ if(!"true".equals(r))finish(); }); }
  @Override protected void onActivityResult(int q,int r,Intent d){ if(q==1&&retorno!=null){retorno.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(r,d));retorno=null;} }
}
