package com.boomiacademy.app;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

/* تطبيق حروفي: يفتح موقع https://boomi-academy.netlify.app في نافذة كاملة بلا شريط عنوان.
   المحتوى يأتي من الموقع نفسه، فكل تحديث للموقع يظهر في التطبيق تلقائيًا، ويعمل بلا إنترنت بعد أول فتح. */
public class MainActivity extends Activity {
  static final String HOME = "https://boomi-academy.netlify.app/";
  static final String HOST = "boomi-academy.netlify.app";
  WebView web;
  PermissionRequest pending;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.setBackgroundColor(Color.parseColor("#221d6e"));
    setContentView(web);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setDomStorageEnabled(true);
    s.setDatabaseEnabled(true);
    s.setMediaPlaybackRequiresUserGesture(false);
    /* عرض الصفحة بعرض الشاشة نفسه، بلا تكبير أو تصغير تلقائي يكبّر شاشة البداية ويقصّها */
    s.setLoadWithOverviewMode(false);
    s.setUseWideViewPort(false);
    s.setSupportZoom(false);
    s.setBuiltInZoomControls(false);
    s.setTextZoom(100);
    s.setUserAgentString(s.getUserAgentString() + " BoomiApp/1.1");
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
        Uri u = Uri.parse(url);
        if (HOST.equals(u.getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) {}
        return true;
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (Build.VERSION.SDK_INT >= 21 && r.isForMainFrame())
          v.loadData("<html dir=rtl><body style='background:#221d6e;color:#fff;font:20px sans-serif;padding:40px;text-align:center'><p style='font-size:60px'>🦉</p><p>"
            + getString(R.string.offline) + "</p><button style='font-size:20px;padding:10px 24px;border-radius:12px' onclick=\"location.href='" + HOME + "'\">إعادة المحاولة</button></body></html>",
            "text/html; charset=utf-8", "UTF-8");
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public void onPermissionRequest(final PermissionRequest r) {
        if (checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(r.getResources()); return; }
        pending = r;
        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 7);
      }
    });
    if (b != null) web.restoreState(b); else web.loadUrl(HOME);
  }

  @Override public void onRequestPermissionsResult(int code, String[] p, int[] res) {
    if (pending == null) return;
    if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) pending.grant(pending.getResources()); else pending.deny();
    pending = null;
  }

  @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }

  @Override public void onBackPressed() {
    if (web.canGoBack()) web.goBack(); else super.onBackPressed();
  }

  @Override protected void onPause() { super.onPause(); web.onPause(); }
  @Override protected void onResume() { super.onResume(); web.onResume(); }
}
