package com.boomiacademy.app;

import android.Manifest;
import android.app.Activity;
import android.app.ActivityManager;
import android.content.res.Configuration;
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
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/* تطبيق حروفي: يفتح موقع https://boomi-academy.netlify.app في نافذة كاملة بلا شريط عنوان.
   المحتوى يأتي من الموقع نفسه، فكل تحديث للموقع يظهر في التطبيق تلقائيًا، ويعمل بلا إنترنت بعد أول فتح. */
public class MainActivity extends Activity {
  static final String HOME = "https://boomi-academy.netlify.app/";
  static final String HOST = "boomi-academy.netlify.app";
  WebView web;
  boolean lite, tablet;
  /* أقل إصدار لمتصفح النظام (Android System WebView / Chrome) يعمل عليه الموقع */
  static final int MIN_CHROME = 80;
  PermissionRequest pending;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    /* التعرّف على الجهاز: ذاكرة قليلة أو جهاز قديم ← وضع خفيف، وشاشة عرضها ٦٠٠ أو أكثر ← جهاز لوحي */
    ActivityManager am = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
    ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
    am.getMemoryInfo(mi);
    long ramMb = mi.totalMem / (1024 * 1024);
    lite = am.isLowRamDevice() || ramMb < 3200 || Runtime.getRuntime().availableProcessors() <= 4 || Build.VERSION.SDK_INT < 26;
    tablet = getResources().getConfiguration().smallestScreenWidthDp >= 600;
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
    String ua = s.getUserAgentString();
    s.setUserAgentString(ua + " BoomiApp/1.2" + (lite ? " BoomiLite" : "") + (tablet ? " BoomiTablet" : ""));
    s.setCacheMode(WebSettings.LOAD_DEFAULT);
    /* الأجهزة الحديثة: تجهيز الصفحة مسبقًا ليكون التمرير أنعم. الأجهزة القديمة: توفير الذاكرة */
    if (Build.VERSION.SDK_INT >= 23) s.setOffscreenPreRaster(!lite);
    if (Build.VERSION.SDK_INT >= 26) try { WebView.class.getMethod("setRendererPriorityPolicy", int.class, boolean.class).invoke(web, 2, true); } catch (Exception e) {}
    int chrome = 0;
    Matcher m = Pattern.compile("Chrome/(\\d+)").matcher(ua);
    if (m.find()) try { chrome = Integer.parseInt(m.group(1)); } catch (Exception e) {}
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
        Uri u = Uri.parse(url);
        if (HOST.equals(u.getHost())) return false;
        try { startActivity(new Intent(Intent.ACTION_VIEW, u)); } catch (Exception e) {}
        return true;
      }
      @Override public void onReceivedError(WebView v, int code, String desc, String url) {
        if (Build.VERSION.SDK_INT < 23 && url != null && url.startsWith(HOME)) offline(v);
      }
      @Override public void onReceivedError(WebView v, WebResourceRequest r, WebResourceError e) {
        if (r.isForMainFrame()) offline(v);
      }
    });
    web.setWebChromeClient(new WebChromeClient() {
      @Override public void onPermissionRequest(final PermissionRequest r) {
        /* أندرويد ٥ و٦.٠ قبل الأذونات أثناء التشغيل: الإذن ممنوح عند التثبيت */
        if (Build.VERSION.SDK_INT < 23 || checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) { r.grant(r.getResources()); return; }
        pending = r;
        requestPermissions(new String[]{Manifest.permission.RECORD_AUDIO}, 7);
      }
    });
    if (chrome > 0 && chrome < MIN_CHROME) { oldWebView(chrome); return; }
    if (b != null) web.restoreState(b); else web.loadUrl(HOME);
  }

  void offline(WebView v) {
    v.loadData("<html dir=rtl><body style='background:#221d6e;color:#fff;font:20px sans-serif;padding:40px;text-align:center'><p style='font-size:60px'>🦉</p><p>"
      + getString(R.string.offline) + "</p><button style='font-size:20px;padding:10px 24px;border-radius:12px' onclick=\"location.href='" + HOME + "'\">إعادة المحاولة</button></body></html>",
      "text/html; charset=utf-8", "UTF-8");
  }

  /* متصفح النظام قديم جدًا: شرح تحديثه من المتجر بدل شاشة فارغة */
  void oldWebView(int v) {
    web.setWebViewClient(new WebViewClient() {
      @Override public boolean shouldOverrideUrlLoading(WebView w, String url) {
        try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url))); } catch (Exception e) {
          try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url.replace("market://details", "https://play.google.com/store/apps/details")))); } catch (Exception e2) {}
        }
        return true;
      }
    });
    String b = "style='display:block;margin:14px auto;font-size:19px;padding:12px 20px;border-radius:12px;border:0;background:#ffc94d;color:#221d6e;text-decoration:none;max-width:320px'";
    web.loadDataWithBaseURL(null, "<html dir=rtl><meta name=viewport content='width=device-width'><body style='background:#221d6e;color:#fff;font:19px sans-serif;padding:28px;text-align:center;line-height:1.7'><p style='font-size:60px;margin:0'>🦉</p>"
      + "<p><b>يحتاج التطبيق إلى تحديث «متصفح النظام» في جهازك.</b></p><p>إصدار المتصفح الحالي " + v + "، والتطبيق يحتاج الإصدار " + MIN_CHROME + " أو أحدث. حدّثه مجانًا من متجر Google Play ثم افتح التطبيق من جديد.</p>"
      + "<a " + b + " href='market://details?id=com.google.android.webview'>تحديث Android System WebView</a>"
      + "<a " + b + " href='market://details?id=com.android.chrome'>تحديث Google Chrome</a></body></html>", "text/html", "UTF-8", null);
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
