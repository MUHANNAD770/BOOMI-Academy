package com.boomiacademy.app;

import android.Manifest;
import android.app.Activity;
import android.app.ActivityManager;
import android.app.AlertDialog;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.Gravity;
import android.view.ViewGroup;
import android.webkit.PermissionRequest;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import java.io.PrintWriter;
import java.io.StringWriter;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/* تطبيق حروفي: يفتح موقع https://boomi-academy.netlify.app في نافذة كاملة بلا شريط عنوان.
   المحتوى يأتي من الموقع نفسه، فكل تحديث للموقع يظهر في التطبيق تلقائيًا، ويعمل بلا إنترنت بعد أول فتح.
   الإصدار 1.3: لا يُغلق التطبيق إذا توقّف محرّك الصفحة (نفاد الذاكرة في الأجهزة الضعيفة) بل يعيد تشغيله،
   ويحفظ تفاصيل أي توقّف مفاجئ ليعرضها عند الفتح التالي مع زر لمشاركتها. */
public class MainActivity extends Activity {
  static final String HOME = "https://boomi-academy.netlify.app/";
  static final String HOST = "boomi-academy.netlify.app";
  static final String VER = "1.4";
  /* أقل إصدار لمتصفح النظام (Android System WebView / Chrome) يعمل عليه الموقع */
  static final int MIN_CHROME = 80;
  WebView web;
  boolean lite, tablet;
  PermissionRequest pending;
  int restarts = 0;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    final SharedPreferences sp = getSharedPreferences("app", MODE_PRIVATE);
    /* حفظ تفاصيل أي توقّف مفاجئ، لعرضها في الفتح التالي */
    final Thread.UncaughtExceptionHandler prev = Thread.getDefaultUncaughtExceptionHandler();
    Thread.setDefaultUncaughtExceptionHandler(new Thread.UncaughtExceptionHandler() {
      @Override public void uncaughtException(Thread t, Throwable e) {
        try { sp.edit().putString("crash", trace(e)).commit(); } catch (Throwable x) {}
        if (prev != null) prev.uncaughtException(t, e);
      }
    });

    /* التعرّف على الجهاز: ذاكرة قليلة أو جهاز قديم ← وضع خفيف، وشاشة عرضها ٦٠٠ أو أكثر ← جهاز لوحي */
    try {
      ActivityManager am = (ActivityManager) getSystemService(ACTIVITY_SERVICE);
      ActivityManager.MemoryInfo mi = new ActivityManager.MemoryInfo();
      am.getMemoryInfo(mi);
      long ramMb = mi.totalMem / (1024 * 1024);
      lite = am.isLowRamDevice() || ramMb < 3200 || Runtime.getRuntime().availableProcessors() <= 4 || Build.VERSION.SDK_INT < 26;
    } catch (Throwable e) { lite = true; }
    tablet = getResources().getConfiguration().smallestScreenWidthDp >= 600;

    String crash = sp.getString("crash", null);
    if (crash != null) { sp.edit().remove("crash").apply(); showCrash(crash); }
    start(b);
  }

  static String trace(Throwable e) {
    StringWriter w = new StringWriter();
    e.printStackTrace(new PrintWriter(w));
    String s = w.toString();
    return s.length() > 3000 ? s.substring(0, 3000) : s;
  }

  String deviceInfo() {
    return "حروفي " + VER + " · " + Build.MANUFACTURER + " " + Build.MODEL + " · Android " + Build.VERSION.RELEASE + " (API " + Build.VERSION.SDK_INT + ")" + (lite ? " · lite" : "") + (tablet ? " · tablet" : "");
  }

  void showCrash(final String t) {
    try {
      new AlertDialog.Builder(this)
        .setTitle("توقّف التطبيق في المرة السابقة")
        .setMessage("أعدنا تشغيله. إن تكرّر التوقف، اضغط «مشاركة التفاصيل» وأرسلها إلى صاحب الموقع ليصلحه.")
        .setPositiveButton("متابعة", null)
        .setNeutralButton("مشاركة التفاصيل", new android.content.DialogInterface.OnClickListener() { @Override public void onClick(android.content.DialogInterface d, int w) {
          Intent i = new Intent(Intent.ACTION_SEND);
          i.setType("text/plain");
          i.putExtra(Intent.EXTRA_TEXT, deviceInfo() + "\n\n" + t);
          try { startActivity(Intent.createChooser(i, "مشاركة تفاصيل التوقف")); } catch (Exception e) {}
        } })
        .show();
    } catch (Throwable e) {}
  }

  void start(Bundle b) {
    try {
      web = new WebView(this);
    } catch (Throwable e) {
      /* متصفح النظام غير مثبّت أو معطّل أو قيد التحديث */
      noWebView(trace(e));
      return;
    }
    web.setBackgroundColor(Color.parseColor("#221d6e"));
    setContentView(web);
    WebSettings s = web.getSettings();
    s.setJavaScriptEnabled(true);
    s.setAllowFileAccess(false);
    s.setAllowContentAccess(false);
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
    s.setUserAgentString(ua + " BoomiApp/" + VER + (lite ? " BoomiLite" : "") + (tablet ? " BoomiTablet" : ""));
    s.setCacheMode(WebSettings.LOAD_DEFAULT);
    if (Build.VERSION.SDK_INT >= 23) s.setOffscreenPreRaster(false);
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
      /* أندرويد ٨ فما فوق: إذا توقّف محرّك الصفحة (غالبًا نفاد الذاكرة) يُغلق النظام التطبيق كله ما لم نعالجه هنا.
         نعيد إنشاء الصفحة بوضع خفيف بدل الإغلاق. */
      public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
        recover(v);
        return true;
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

  void recover(WebView v) {
    try {
      ViewGroup p = (ViewGroup) v.getParent();
      if (p != null) p.removeView(v);
      v.destroy();
    } catch (Throwable e) {}
    web = null;
    restarts++;
    lite = true;
    if (restarts > 3) { noWebView("renderer gone x" + restarts); return; }
    start(null);
  }

  void noWebView(final String why) {
    LinearLayout box = new LinearLayout(this);
    box.setOrientation(LinearLayout.VERTICAL);
    box.setGravity(Gravity.CENTER);
    box.setPadding(48, 48, 48, 48);
    box.setBackgroundColor(Color.parseColor("#221d6e"));
    TextView t = new TextView(this);
    t.setTextColor(Color.WHITE);
    t.setTextSize(19);
    t.setGravity(Gravity.CENTER);
    t.setText("🦉\n\nتعذّر تشغيل «متصفح النظام» في جهازك، والتطبيق يحتاج إليه.\n\nحدّث «Android System WebView» و«Google Chrome» من متجر Google Play، ثم أعد تشغيل الجهاز وافتح التطبيق.");
    box.addView(t);
    String[][] bt = {{"تحديث Android System WebView", "com.google.android.webview"}, {"تحديث Google Chrome", "com.android.chrome"}};
    for (final String[] x : bt) {
      Button btn = new Button(this);
      btn.setText(x[0]);
      btn.setOnClickListener(new android.view.View.OnClickListener() { @Override public void onClick(android.view.View v) { openStore(x[1]); } });
      box.addView(btn);
    }
    Button share = new Button(this);
    share.setText("مشاركة التفاصيل");
    share.setOnClickListener(new android.view.View.OnClickListener() { @Override public void onClick(android.view.View v) {
      Intent i = new Intent(Intent.ACTION_SEND);
      i.setType("text/plain");
      i.putExtra(Intent.EXTRA_TEXT, deviceInfo() + "\n\n" + why);
      try { startActivity(Intent.createChooser(i, "مشاركة التفاصيل")); } catch (Exception e) {}
    } });
    box.addView(share);
    setContentView(box);
  }

  void openStore(String pkg) {
    try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg))); }
    catch (Exception e) { try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + pkg))); } catch (Exception e2) {} }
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
        openStore(url.contains("chrome") ? "com.android.chrome" : "com.google.android.webview");
        return true;
      }
    });
    String b = "style='display:block;margin:14px auto;font-size:19px;padding:12px 20px;border-radius:12px;border:0;background:#ffc94d;color:#221d6e;text-decoration:none;max-width:320px'";
    web.loadDataWithBaseURL(null, "<html dir=rtl><meta name=viewport content='width=device-width'><body style='background:#221d6e;color:#fff;font:19px sans-serif;padding:28px;text-align:center;line-height:1.7'><p style='font-size:60px;margin:0'>🦉</p>"
      + "<p><b>يحتاج التطبيق إلى تحديث «متصفح النظام» في جهازك.</b></p><p>إصدار المتصفح الحالي " + v + "، والتطبيق يحتاج الإصدار " + MIN_CHROME + " أو أحدث. حدّثه مجانًا من متجر Google Play ثم افتح التطبيق من جديد.</p>"
      + "<a " + b + " href='market://webview'>تحديث Android System WebView</a>"
      + "<a " + b + " href='market://chrome'>تحديث Google Chrome</a></body></html>", "text/html", "UTF-8", null);
  }

  @Override public void onRequestPermissionsResult(int code, String[] p, int[] res) {
    if (pending == null) return;
    try {
      if (res.length > 0 && res[0] == PackageManager.PERMISSION_GRANTED) pending.grant(pending.getResources()); else pending.deny();
    } catch (Throwable e) {}
    pending = null;
  }

  @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); if (web != null) try { web.saveState(o); } catch (Throwable e) {} }

  @Override public void onBackPressed() {
    if (web != null && web.canGoBack()) web.goBack(); else super.onBackPressed();
  }

  @Override protected void onPause() { super.onPause(); if (web != null) web.onPause(); }
  @Override protected void onResume() { super.onResume(); if (web != null) web.onResume(); }
  @Override protected void onDestroy() { if (web != null) try { web.destroy(); } catch (Throwable e) {} super.onDestroy(); }
}
