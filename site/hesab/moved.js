/* «آدرس عوض شد» (owner, 2026-12-29): this copy of «حساب من» on the old GitHub address is frozen. Whoever still opens it
   (an icon made from it, a bookmark, the Android app 1.1 or 1.2) is told to go to leongold.net/hesab/, take the new app
   and remove the old one. «فعلاً» puts the message off until the page is opened again: nobody is locked out. */
(function () {
  if (window.__lgMoved) return; window.__lgMoved = 1;
  try { if (sessionStorage.getItem("lg-moved-later")) return; } catch (e) {}
  var NEW = "https://leongold.net/hesab/", APK = "https://leongold.net/apps/leon-gold.apk";
  var ua = navigator.userAgent, app = /LeonGoldApp/.test(ua), android = /Android/.test(ua),
    ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1),
    alone = navigator.standalone === true;
  var OLD = "آیکنی که این پیام را نشان می‌دهد قدیمی است. انگشتتان را روی آن نگه دارید و حذفش کنید.",
    ALLOW = " اگر گوشی اجازه خواست، «اجازهٔ نصب از این منبع» را بزنید.", SAME = "با همان نام کاربری و رمز قبلی وارد شوید.";
  var steps, go, url, second = null;
  if (app) {
    // the old app keeps every https link of leongold.net inside itself, where a file cannot be downloaded;
    // the plain address goes to the phone's browser, and the server sends it straight on to https
    url = APK.replace("https:", "http:"); go = "دانلود نسخهٔ تازهٔ اپ";
    steps = ["نسخهٔ تازه را از دکمهٔ پایین دانلود و نصب کنید." + ALLOW, "نسخهٔ تازه جای همین اپ را می‌گیرد. " + SAME,
      "اگر دو آیکن روی گوشی ماند، آنی را که این پیام را نشان می‌دهد حذف کنید."];
  } else if (android) {
    url = APK; go = "دانلود اپ تازه"; second = "باز کردن در مرورگر";
    steps = ["اپ تازه را از دکمهٔ پایین دانلود و نصب کنید." + ALLOW, SAME, OLD];
  } else if (ios) {
    url = NEW; go = "باز کردن آدرس تازه";
    steps = ["آدرس تازه را از دکمهٔ پایین باز کنید.", "در سافاری دکمهٔ اشتراک و بعد «افزودن به صفحهٔ اصلی» (Add to Home Screen) را بزنید.",
      "از آیکن تازه " + SAME, OLD];
  } else {
    url = NEW; go = "باز کردن آدرس تازه";
    steps = ["آدرس تازه را از دکمهٔ پایین باز کنید و " + SAME, "نشانک یا برنامهٔ قدیمی «حساب من» را از دستگاه پاک کنید."];
  }
  var css = ".lgm{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;overscroll-behavior:contain;display:grid;direction:rtl;"
    + "font-family:Vazirmatn,Tahoma,sans-serif;color:#efe7d6;background:radial-gradient(90% 46% at 50% 0,#1a4d39,transparent 70%),#07130e;"
    + "padding:calc(20px + env(safe-area-inset-top,0px)) 20px calc(20px + env(safe-area-inset-bottom,0px))}"
    + ".lgm *{box-sizing:border-box}.lgm-in{width:100%;max-width:440px;margin:auto;display:grid;gap:18px}"
    + ".lgm img{width:44px;height:auto;margin:0 auto;display:block}"
    + ".lgm h2{margin:0;font:700 25px/1.5 Vazirmatn,Tahoma,sans-serif;text-align:center;color:#efe0b5;letter-spacing:0;outline:0}"
    + ".lgm p{margin:0;font-size:15.5px;line-height:1.9;text-align:center}"
    + ".lgm-ad{display:block;direction:ltr;text-align:center;font:600 20px/1.4 Vazirmatn,Tahoma,sans-serif;color:#efe0b5;padding:13px;"
    + "border:1px solid rgba(201,162,76,.5);border-radius:16px;background:rgba(0,0,0,.22);user-select:all;-webkit-user-select:all}"
    + ".lgm ol{margin:0;padding:0;list-style:none;display:grid;gap:12px}"
    + ".lgm li{display:grid;grid-template-columns:30px 1fr;gap:12px;font-size:15.5px;line-height:1.85}"
    + ".lgm li b{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:700 15px/1 Vazirmatn,Tahoma,sans-serif;color:#efe0b5;border:1px solid rgba(201,162,76,.6)}"
    + ".lgm-go{display:grid;place-items:center;min-height:54px;padding:10px 20px;border-radius:999px;text-decoration:none;font:700 17px/1.5 Vazirmatn,Tahoma,sans-serif;"
    + "color:#0b2a1e;background:linear-gradient(180deg,#f0d999,#c9a24c)}"
    + ".lgm-two{display:grid;gap:2px;justify-items:center}"
    + ".lgm-two>*{min-height:44px;padding:9px 16px;border:0;background:none;cursor:pointer;font:600 15px/1.7 Vazirmatn,Tahoma,sans-serif;color:#efe7d6;text-decoration:underline;"
    + "text-decoration-color:rgba(201,162,76,.6);text-underline-offset:6px}"
    + ".lgm :is(a,button):focus-visible{outline:2px solid #efe0b5;outline-offset:3px}"
    + "html[data-theme=light] .lgm{color:#2a2118;background:radial-gradient(90% 46% at 50% 0,#f4e6cd,transparent 70%),#fffdfb}"
    + "html[data-theme=light] .lgm :is(h2,.lgm-ad,li b){color:#133423}html[data-theme=light] .lgm-ad{background:#fff}"
    + "html[data-theme=light] .lgm-two>*{color:#5b431a}html[data-theme=light] .lgm :is(a,button):focus-visible{outline-color:#133423}";
  var FA = "۱۲۳۴";
  function show() {
    var st = document.createElement("style"); st.textContent = css;
    var b = document.createElement("div"); b.className = "lgm"; b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); b.setAttribute("aria-labelledby", "lgm-h");
    b.innerHTML = '<div class="lgm-in"><img src="../leaf.webp" alt="" width="44">'
      + '<h2 id="lgm-h" tabindex="-1">آدرس «حساب من» عوض شد</h2>'
      + "<p>این نسخه قدیمی است و دیگر به‌روز نمی‌شود. حساب شما همان است و از این به بعد این‌جا باز می‌شود:</p>"
      + '<span class="lgm-ad">leongold.net/hesab</span>'
      + "<ol>" + steps.map(function (t, i) { return "<li><b>" + FA[i] + "</b><span>" + t + "</span></li>"; }).join("") + "</ol>"
      + '<a class="lgm-go" href="' + url + '">' + go + "</a>"
      + '<div class="lgm-two">' + (second ? '<a href="' + NEW + '">' + second + "</a>" : "")
      + '<button type="button">فعلاً در همین نسخه ادامه می‌دهم</button></div></div>';
    var root = document.documentElement, body = document.body, was = body.style.overflow;
    // beside <body>, so the page's own script never meets it
    root.appendChild(st); root.appendChild(b); body.inert = true; body.style.overflow = "hidden";
    b.querySelector("h2").focus({ preventScroll: true });
    b.querySelector("button").addEventListener("click", function () {
      try { sessionStorage.setItem("lg-moved-later", "1"); } catch (e) {}
      body.inert = false; body.style.overflow = was; b.remove(); st.remove();
    });
    // an iPhone icon opens other addresses in a small window of its own; Safari itself is where the new icon is made
    if (ios && alone) b.querySelector(".lgm-go").addEventListener("click", function (e) {
      e.preventDefault(); var gone = false, out = function () { if (document.visibilityState === "hidden") gone = true; };
      document.addEventListener("visibilitychange", out); location.href = "x-safari-" + NEW;
      setTimeout(function () { document.removeEventListener("visibilitychange", out); if (!gone) location.href = NEW; }, 1500);
    });
  }
  if (document.body) show(); else addEventListener("DOMContentLoaded", show);
})();
