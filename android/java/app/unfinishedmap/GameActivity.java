package app.unfinishedmap;

import android.app.Activity;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.res.AssetManager;
import android.graphics.Color;
import android.media.AudioManager;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.DisplayCutout;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Collections;
import java.util.Locale;

/** The whole game is a web page kept inside the app. This shows it, full screen, and gives it its files. */
public class GameActivity extends Activity {
  /** An address that Google keeps for exactly this. Nothing is ever fetched from it: every request is answered from the app's own files. */
  private static final String HOST = "appassets.androidplatform.net", HOME = "https://" + HOST + "/index.html", TAG = "UnfinishedMap";
  private WebView web;
  private String edges = "";

  @Override protected void onCreate(Bundle saved) {
    super.onCreate(saved);
    setVolumeControlStream(AudioManager.STREAM_MUSIC);
    getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    if (Build.VERSION.SDK_INT >= 28) {
      WindowManager.LayoutParams p = getWindow().getAttributes();
      p.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
      getWindow().setAttributes(p);
    }
    if ((getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true); // only in a DEBUG=1 build
    web = new WebView(this);
    web.setBackgroundColor(Color.rgb(0xf6, 0xf1, 0xe4));
    web.setOverScrollMode(View.OVER_SCROLL_NEVER);
    web.setVerticalScrollBarEnabled(false);
    web.setHorizontalScrollBarEnabled(false);
    web.setLongClickable(false);
    web.setOnLongClickListener(v -> true);
    web.setHapticFeedbackEnabled(false);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
    s.setSupportZoom(false);
    s.setTextZoom(100); // the game has its own setting for the size of the words
    web.setWebViewClient(new Files());
    web.setWebChromeClient(new WebChromeClient() {
      @Override public boolean onConsoleMessage(ConsoleMessage m) {
        if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR) Log.e(TAG, m.message() + " (" + m.sourceId() + ":" + m.lineNumber() + ")");
        return true;
      }
    });
    web.setOnApplyWindowInsetsListener((v, in) -> { keepClear(in); return in; });
    setContentView(web);
    fullScreen();
    web.loadUrl(HOME);
  }

  /** Keep the buttons out from under a camera hole or a rounded notch. */
  private void keepClear(WindowInsets in) {
    int l = 0, t = 0, r = 0, b = 0;
    if (Build.VERSION.SDK_INT >= 28) {
      DisplayCutout c = in.getDisplayCutout();
      if (c != null) { l = c.getSafeInsetLeft(); t = c.getSafeInsetTop(); r = c.getSafeInsetRight(); b = c.getSafeInsetBottom(); }
    }
    float d = getResources().getDisplayMetrics().density;
    edges = String.format(Locale.ROOT, "(function(e){if(!e)return;var s=e.style;s.setProperty('--sl','%.1fpx');s.setProperty('--st','%.1fpx');s.setProperty('--sr','%.1fpx');s.setProperty('--sb','%.1fpx')})(document.documentElement)", l / d, t / d, r / d, b / d);
    if (web != null) web.evaluateJavascript(edges, null);
  }

  @SuppressWarnings("deprecation")
  private void fullScreen() {
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      WindowInsetsController c = getWindow().getInsetsController();
      if (c != null) { c.hide(WindowInsets.Type.systemBars()); c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE); }
    } else {
      getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION);
    }
  }

  @Override public void onWindowFocusChanged(boolean has) { super.onWindowFocusChanged(has); if (has) fullScreen(); }
  @Override protected void onPause() { if (web != null) { web.onPause(); web.pauseTimers(); } super.onPause(); }
  @Override protected void onResume() { super.onResume(); if (web != null) { web.resumeTimers(); web.onResume(); } }
  @Override protected void onDestroy() { if (web != null) { web.destroy(); web = null; } super.onDestroy(); }

  /** Back closes whatever is open, then opens the menu, and only leaves from the title. */
  @SuppressWarnings("deprecation")
  @Override public void onBackPressed() {
    if (web == null) { super.onBackPressed(); return; }
    web.evaluateJavascript("!!(window.UM&&window.UM.back&&window.UM.back())", did -> { if (!"true".equals(did)) moveTaskToBack(true); });
  }

  private class Files extends WebViewClient {
    @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
      Uri u = q.getUrl(); String p = u.getPath();
      if (HOST.equals(u.getHost()) && p != null && !p.contains("..")) {
        String f = "/".equals(p) ? "index.html" : p.substring(1);
        try {
          InputStream in = getAssets().open("www/" + f, AssetManager.ACCESS_STREAMING);
          return new WebResourceResponse(type(f), text(f) ? "utf-8" : null, in);
        } catch (IOException e) { Log.w(TAG, "no such file: " + f); }
      }
      return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", Collections.<String, String>emptyMap(), new ByteArrayInputStream(new byte[0]));
    }
    @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) { return !HOST.equals(q.getUrl().getHost()); }
    @Override public void onPageFinished(WebView v, String url) { if (!edges.isEmpty()) v.evaluateJavascript(edges, null); }
    /** Phones short of memory sometimes stop the page. The place in the story is saved, so begin again from the title. */
    @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
      if (web != null) { web.destroy(); web = null; }
      finish(); startActivity(new Intent(GameActivity.this, GameActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
      return true;
    }
  }

  private static boolean text(String f) { return f.endsWith(".html") || f.endsWith(".js") || f.endsWith(".css") || f.endsWith(".txt"); }
  private static String type(String f) {
    if (f.endsWith(".html")) return "text/html";
    if (f.endsWith(".js")) return "text/javascript";
    if (f.endsWith(".css")) return "text/css";
    if (f.endsWith(".woff2")) return "font/woff2";
    return f.endsWith(".txt") ? "text/plain" : "application/octet-stream";
  }
}
