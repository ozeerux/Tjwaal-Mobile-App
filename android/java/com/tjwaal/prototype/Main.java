package com.tjwaal.prototype;
import android.app.*;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import org.json.*;
import com.tjwaal.preview.R;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.FrameLayout;
public class Main extends Activity {
  WebView w; FrameLayout root; int topPx=0; boolean ready=false;
  static final int BASE=View.SYSTEM_UI_FLAG_LAYOUT_STABLE|View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN;
  void inset(){ if(ready) w.evaluateJavascript("setInsets("+(topPx/getResources().getDisplayMetrics().density)+")",null); }
  void dark(boolean d){ int f=BASE; if(!d){ f|=View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR; if(Build.VERSION.SDK_INT>=26) f|=0x10; } int bg=Color.WHITE; f|=(d&&Build.VERSION.SDK_INT>=26)?0x10:0; getWindow().setNavigationBarColor(Build.VERSION.SDK_INT<26?Color.BLACK:bg); if(root!=null) root.setBackgroundColor(bg); getWindow().getDecorView().setSystemUiVisibility(f); }
  void hap(final int k){ runOnUiThread(new Runnable(){public void run(){ w.performHapticFeedback(k,HapticFeedbackConstants.FLAG_IGNORE_VIEW_SETTING); }}); }
  static final String FEED="https://raw.githubusercontent.com/ozeerux/Tjwaal-Mobile-App/main/release/ https://ozeerux.github.io/Tjwaal-Mobile-App/release/ https://cdn.jsdelivr.net/gh/ozeerux/Tjwaal-Mobile-App@main/release/";
  Updater up; volatile boolean busy=false;
  void tell(final String state,final String data){ runOnUiThread(new Runnable(){public void run(){ w.evaluateJavascript("window.TjUp&&TjUp("+org.json.JSONObject.quote(state)+","+(data==null?"null":org.json.JSONObject.quote(data))+")",null); }}); }
  int bundledBuild(){ try{ java.io.InputStream in=getAssets().open("version.json"); byte[] b=new byte[8192]; int n=in.read(b); in.close(); return Updater.build(new String(b,0,n,"UTF-8")); }catch(Exception e){ return 0; } }
  void open(){ java.io.File f=up.start(); ready=false; started=false; w.loadUrl(f==null?"file:///android_asset/index.html":Uri.fromFile(f).toString()); }
  void work(final boolean install){ if(busy) return; busy=true; new Thread(new Runnable(){public void run(){ try{
      if(!install){ String s=up.check(); tell(s,up.latest); }
      else { up.install(new Updater.Progress(){public void at(int p){ tell("loading",""+p); }}); runOnUiThread(new Runnable(){public void run(){ dark(true); open(); }}); }
    }catch(Exception e){ tell("error",null); } finally{ busy=false; } }}).start(); }
  /* notifications posted by the app itself, so no server is involved */
  static final String PERM="android.permission.POST_NOTIFICATIONS"; String waiting,chName="Offers",goTo; boolean started=false; final Handler hd=new Handler(Looper.getMainLooper());
  void askThenPush(String list,String channel){ waiting=list; chName=channel;
    if(Build.VERSION.SDK_INT>=33&&checkSelfPermission(PERM)!=PackageManager.PERMISSION_GRANTED) requestPermissions(new String[]{PERM},7); else post(); }
  public void onRequestPermissionsResult(int c,String[] p,int[] g){ if(c==7){ if(g.length>0&&g[0]==PackageManager.PERMISSION_GRANTED) post(); else denied(); } }
  void denied(){ waiting=null; w.evaluateJavascript("window.TjPush&&TjPush('denied')",null); }
  boolean allowed(NotificationManager nm){ if(Build.VERSION.SDK_INT<24) return true; try{ return (Boolean)NotificationManager.class.getMethod("areNotificationsEnabled").invoke(nm); }catch(Exception e){ return true; } }
  void post(){ if(waiting==null) return; final NotificationManager nm=(NotificationManager)getSystemService(NOTIFICATION_SERVICE); if(!allowed(nm)){ denied(); return; }
    if(Build.VERSION.SDK_INT>=26) try{ Class<?> k=Class.forName("android.app.NotificationChannel"); Object ch=k.getConstructor(String.class,CharSequence.class,int.class).newInstance("offers",chName,4); NotificationManager.class.getMethod("createNotificationChannel",k).invoke(nm,ch); }catch(Exception e){ denied(); return; }
    hd.removeCallbacksAndMessages(null);
    try{ JSONArray a=new JSONArray(waiting); for(int i=0;i<a.length();i++){ final JSONObject o=a.getJSONObject(i); final int id=100+i; hd.postDelayed(new Runnable(){public void run(){ try{ nm.notify(id,make(id,o)); }catch(Exception e){} }},o.optLong("ms",2000)); } }catch(Exception e){} waiting=null; }
  Notification make(int id,JSONObject o) throws Exception {
    Intent in=new Intent(this,Main.class).setAction("open"+id).putExtra("go",o.getString("go")).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP|Intent.FLAG_ACTIVITY_CLEAR_TOP);
    Notification.Builder b=new Notification.Builder(this).setSmallIcon(R.drawable.plane).setColor(0xFFE0314F).setContentTitle(o.getString("t")).setContentText(o.getString("d")).setStyle(new Notification.BigTextStyle().bigText(o.getString("d"))).setAutoCancel(true).setPriority(Notification.PRIORITY_HIGH).setDefaults(Notification.DEFAULT_ALL)
      .setContentIntent(PendingIntent.getActivity(this,id,in,PendingIntent.FLAG_UPDATE_CURRENT|PendingIntent.FLAG_IMMUTABLE));
    String im=o.optString("im"); if(im.matches("[a-z0-9]+")) try{ java.io.InputStream s=getAssets().open("img/"+im+".jpg"); Bitmap p=BitmapFactory.decodeStream(s); s.close(); int q=Math.min(p.getWidth(),p.getHeight()); b.setLargeIcon(Bitmap.createScaledBitmap(Bitmap.createBitmap(p,(p.getWidth()-q)/2,(p.getHeight()-q)/2,q,q),192,192,true)); }catch(Exception e){}
    if(Build.VERSION.SDK_INT>=26) Notification.Builder.class.getMethod("setChannelId",String.class).invoke(b,"offers");
    return b.build(); }
  void take(Intent i){ String g=i==null?null:i.getStringExtra("go"); if(g!=null){ i.removeExtra("go"); goTo=g; follow(); } }
  void follow(){ if(started&&goTo!=null){ String g=goTo; goTo=null; w.evaluateJavascript("window.openPush&&openPush("+JSONObject.quote(g)+")",null); } }
  protected void onNewIntent(Intent i){ super.onNewIntent(i); setIntent(i); take(i); }
  class Bridge {
    @JavascriptInterface public void check(){ work(false); }
    @JavascriptInterface public void install(){ work(true); }
    @JavascriptInterface public void ready(){ up.ready(); runOnUiThread(new Runnable(){public void run(){ started=true; follow(); }}); }
    @JavascriptInterface public void push(final String list,final String channel){ runOnUiThread(new Runnable(){public void run(){ try{ askThenPush(list,channel); }catch(Exception e){ denied(); } }}); }
    @JavascriptInterface public void tick(){ hap(HapticFeedbackConstants.CLOCK_TICK); }
    @JavascriptInterface public void buzz(){ hap(HapticFeedbackConstants.LONG_PRESS); }
    @JavascriptInterface public void dark(final boolean d){ runOnUiThread(new Runnable(){public void run(){ Main.this.dark(d); }}); }
    @JavascriptInterface public void copy(final String t){ runOnUiThread(new Runnable(){public void run(){ ((android.content.ClipboardManager)getSystemService(CLIPBOARD_SERVICE)).setPrimaryClip(android.content.ClipData.newPlainText("code",t)); }}); }
    @JavascriptInterface public void open(final String u){ if(u==null||!(u.startsWith("https://")||u.startsWith("tel:")||u.startsWith("mailto:"))) return; runOnUiThread(new Runnable(){public void run(){ try{ startActivity(new Intent(u.startsWith("tel:")?Intent.ACTION_DIAL:u.startsWith("mailto:")?Intent.ACTION_SENDTO:Intent.ACTION_VIEW,Uri.parse(u))); }catch(Exception e){} }}); }
  }
  public void onCreate(Bundle b){
    super.onCreate(b);
    Window win=getWindow(); win.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS); win.setStatusBarColor(Color.TRANSPARENT);
    win.setNavigationBarColor(Build.VERSION.SDK_INT>=26?Color.WHITE:Color.BLACK);
    root=new FrameLayout(this); root.setBackgroundColor(Color.WHITE);
    w=new WebView(this); w.setBackgroundColor(0xFFE0314F); w.setOverScrollMode(View.OVER_SCROLL_NEVER); w.setVerticalScrollBarEnabled(false); w.setHorizontalScrollBarEnabled(false); w.setHapticFeedbackEnabled(false);
    w.setOnLongClickListener(new View.OnLongClickListener(){public boolean onLongClick(View v){ WebView.HitTestResult h=w.getHitTestResult(); return h==null||h.getType()!=WebView.HitTestResult.EDIT_TEXT_TYPE; }});
    WebSettings s=w.getSettings(); s.setJavaScriptEnabled(true); s.setDomStorageEnabled(true); s.setTextZoom(100); s.setAllowFileAccess(true);
    w.addJavascriptInterface(new Bridge(),"Native");
    w.setWebViewClient(new WebViewClient(){
      public void onPageFinished(WebView v,String u){ ready=true; inset(); }
      public boolean shouldOverrideUrlLoading(WebView v,String u){ return true; }
    });
    root.addView(w,new FrameLayout.LayoutParams(-1,-1)); setContentView(root); dark(true);
    root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener(){ public WindowInsets onApplyWindowInsets(View v,WindowInsets i){ topPx=i.getSystemWindowInsetTop(); root.setPadding(i.getSystemWindowInsetLeft(),0,i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom()); inset(); return i.consumeSystemWindowInsets(); }});
    up=new Updater(new java.io.File(getFilesDir(),"designs"),bundledBuild(),FEED); open(); if(b==null) take(getIntent());
  }
  public void onBackPressed(){ w.evaluateJavascript("goBack()",new ValueCallback<String>(){ public void onReceiveValue(String r){ if(!"1".equals(r)) moveTaskToBack(true); }}); }
}
