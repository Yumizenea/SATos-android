package br.satos.app;
import android.app.*; import android.content.*; import org.json.JSONArray;
public class Aviso extends BroadcastReceiver {
  static SharedPreferences dados(Context c){ return c.getSharedPreferences("aviso",Context.MODE_PRIVATE); }
  static PendingIntent alvo(Context c){ return PendingIntent.getBroadcast(c,1,new Intent(c,Aviso.class),PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE); }
  static void programar(Context c){
    int min=dados(c).getInt("min",0); if(min<=0)return;
    AlarmManager a=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
    a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,System.currentTimeMillis()+min*60000L,alvo(c));
  }
  static void cancelar(Context c){ dados(c).edit().clear().apply(); ((AlarmManager)c.getSystemService(Context.ALARM_SERVICE)).cancel(alvo(c)); }
  static void mostrar(Context c){
    try{
      JSONArray l=new JSONArray(dados(c).getString("frases","[]")); if(l.length()==0)return;
      NotificationManager n=c.getSystemService(NotificationManager.class);
      n.createNotificationChannel(new NotificationChannel("afirmacoes","SATos",NotificationManager.IMPORTANCE_DEFAULT));
      String frase=l.getString((int)(Math.random()*l.length()));
      PendingIntent abrir=PendingIntent.getActivity(c,2,new Intent(c,MainActivity.class),PendingIntent.FLAG_IMMUTABLE);
      n.notify(1,new Notification.Builder(c,"afirmacoes").setSmallIcon(R.drawable.aviso).setContentTitle("SATos").setContentText(frase)
        .setStyle(new Notification.BigTextStyle().bigText(frase)).setContentIntent(abrir).setAutoCancel(true).build());
    }catch(Exception e){}
  }
  static void eventos(Context c,String json){
    SharedPreferences p=c.getSharedPreferences("eventos",Context.MODE_PRIVATE);
    AlarmManager a=(AlarmManager)c.getSystemService(Context.ALARM_SERVICE);
    try{
      JSONArray velhos=new JSONArray(p.getString("l","[]"));
      for(int i=0;i<velhos.length();i++)a.cancel(evento(c,velhos.getJSONObject(i)));
      p.edit().putString("l",json).apply();
      JSONArray l=new JSONArray(json);
      for(int i=0;i<l.length();i++){ org.json.JSONObject e=l.getJSONObject(i);
        if(e.getLong("q")>System.currentTimeMillis())a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,e.getLong("q"),evento(c,e)); }
    }catch(Exception x){}
  }
  static PendingIntent evento(Context c,org.json.JSONObject e) throws org.json.JSONException{
    Intent i=new Intent(c,Aviso.class).setAction("ev"+e.getInt("id")).putExtra("t",e.getString("t"));
    return PendingIntent.getBroadcast(c,3,i,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE);
  }
  static void avisarEvento(Context c,String titulo){
    NotificationManager n=c.getSystemService(NotificationManager.class);
    n.createNotificationChannel(new NotificationChannel("eventos","SATos · agenda",NotificationManager.IMPORTANCE_HIGH));
    PendingIntent abrir=PendingIntent.getActivity(c,4,new Intent(c,MainActivity.class),PendingIntent.FLAG_IMMUTABLE);
    n.notify(titulo.hashCode(),new Notification.Builder(c,"eventos").setSmallIcon(R.drawable.aviso).setContentTitle("SATos").setContentText(titulo).setContentIntent(abrir).setAutoCancel(true).build());
  }
  @Override public void onReceive(Context c,Intent i){
    if(i.getAction()!=null&&i.getAction().startsWith("ev")){avisarEvento(c,i.getStringExtra("t"));return;}
    if(Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()))eventos(c,c.getSharedPreferences("eventos",Context.MODE_PRIVATE).getString("l","[]"));
    if(!Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()))mostrar(c);
    programar(c);
  }
}
