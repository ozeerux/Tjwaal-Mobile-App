package com.tjwaal.prototype;
import android.app.Activity;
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
  void open(){ java.io.File f=up.start(); ready=false; w.loadUrl(f==null?"file:///android_asset/index.html":Uri.fromFile(f).toString()); }
  void work(final boolean install){ if(busy) return; busy=true; new Thread(new Runnable(){public void run(){ try{
      if(!install){ String s=up.check(); tell(s,up.latest); }
      else { up.install(new Updater.Progress(){public void at(int p){ tell("loading",""+p); }}); runOnUiThread(new Runnable(){public void run(){ dark(true); open(); }}); }
    }catch(Exception e){ tell("error",null); } finally{ busy=false; } }}).start(); }
  class Bridge {
    @JavascriptInterface public void check(){ work(false); }
    @JavascriptInterface public void install(){ work(true); }
    @JavascriptInterface public void ready(){ up.ready(); }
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
    up=new Updater(new java.io.File(getFilesDir(),"designs"),bundledBuild(),FEED); open();
  }
  public void onBackPressed(){ w.evaluateJavascript("goBack()",new ValueCallback<String>(){ public void onReceiveValue(String r){ if(!"1".equals(r)) moveTaskToBack(true); }}); }
}
