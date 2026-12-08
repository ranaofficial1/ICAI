/* =====================================================================
   LAYOUT  ,   हेडर, मोबाइल मेन्यू और फुटर यहीं से बनते हैं।
   आम तौर पर इस फ़ाइल को बदलने की ज़रूरत नहीं है;
   लिंक / फ़ोन / रजिस्टर URL वगैरह  site-config.js  में बदलें।

   हर पेज में ये दो लाइनें होती हैं:
     <script src="assests/js/layout.js" data-part="header"></script>   (हेडर की जगह)
     <script src="assests/js/layout.js" data-part="footer"></script>   (फुटर की जगह)
   ===================================================================== */
(function () {
  "use strict";

  var script = document.currentScript;
  if (!script) return;
  var C = window.SITE_CONFIG;
  if (!C) {
    document.write('<p style="padding:12px;background:#fee;color:#900">site-config.js load nahi hui ,  pehle <code>assests/js/site-config.js</code> include karein.</p>');
    return;
  }
  var part = script.getAttribute("data-part");
  /* .../assests/  (layout.js ke folder ka parent) ,  images yahin se load hoti hain */
  var ROOT = script.src.replace(/js\/layout\.js(\?.*)?$/, "");

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function attr(s) { return esc(s); }

  var P = { /* icons (SVG paths) */
    chevD: '<path d="m6 9 6 6 6-6" />',
    chevR: '<path d="m9 18 6-6-6-6" />',
    phone: '<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />',
    mail: '<path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" /><rect x="2" y="4" width="20" height="16" rx="2" />',
    login: '<path d="m10 17 5-5-5-5" /><path d="M15 12H3" /><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" />',
    calendar: '<path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="m9 15 2 2 4-4" />',
    menu: '<path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" />',
    close: '<path d="M18 6 6 18" /><path d="m6 6 12 12" />',
    android: '<rect width="14" height="20" x="5" y="2" rx="2" ry="2" /><path d="M12 18h.01" />',
    facebook: '<path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8.1v3h2.5V21h2.9z" />',
    youtube: '<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />'
  };
  /* line icon wrapped in <span class="ic"> */
  function ic(name) {
    return '<span class="ic"><svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + P[name] + '</svg></span>';
  }
  /* filled brand icon (facebook / youtube) */
  function icFill(name) {
    return '<span class="ic"><svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">' + P[name] + '</svg></span>';
  }
  function a(href, label, extra) {
    return '<a href="' + attr(href) + '"' + (extra || "") + '>' + esc(label) + '</a>';
  }

  /* ---------- DESKTOP MENU ---------- */
  function desktopLeaf(it) { return a(it.href, it.label); }
  function desktopSub(it) {
    return '<div class="has-sub">' + a(it.href, it.label) +
      '<button type="button" class="sub-tg" aria-expanded="false" aria-label="Show ' + attr(it.label) + ' options">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P.chevR + '</svg></button>' +
      '<div class="sub">' + it.children.map(desktopLeaf).join("") + '</div></div>';
  }
  function desktopItem(it) {
    var btn = it.linkParent
      ? '<a href="' + attr(it.href) + '" class="nav-btn" aria-expanded="false">' + esc(it.label) + ic("chevD") + '</a>'
      : '<button class="nav-btn" aria-expanded="false">' + esc(it.label) + ic("chevD") + '</button>';
    var kids = (it.children || []).map(function (c) { return c.children ? desktopSub(c) : desktopLeaf(c); }).join("");
    return '<div class="nav-item">' + btn + '<div class="dropdown">' + kids + '</div></div>';
  }

  /* ---------- MOBILE MENU ---------- */
  function mobileGroup(it, sub) {
    var kids = "";
    if (it.linkParent) kids += a(it.href, it.label);
    kids += (it.children || []).map(function (c) { return c.children ? mobileGroup(c, true) : a(c.href, c.label); }).join("");
    return '<details' + (sub ? ' class="mm-sub"' : "") + '><summary>' + esc(it.label) + ic("chevD") + '</summary><div>' + kids + '</div></details>';
  }

  /* ---------- HEADER (skip link + top bar + header + mobile menu) ---------- */
  function renderHeader() {
    var T = C.topBar, K = C.contact, S = C.social;
    var isHome = script.hasAttribute("data-home");
    var eventsHref = isHome ? "#events" : "/index.html#events";

    var top =
      '<div class="util"><div class="wrap">' +
        '<div class="util-l">' +
          '<a href="tel:' + attr(K.phoneTel) + '">' + ic("phone") + esc(K.phoneTop) + '</a>' +
          '<a href="mailto:' + attr(K.email) + '">' + ic("mail") + esc(K.email) + '</a>' +
        '</div>' +
        '<div class="util-r">' +
          '<a href="' + eventsHref + '">Upcoming events <span class="count" id="evCount">' + esc(T.upcomingEventsCount) + '</span></a>' +
          T.links.map(function (l) { return a(l.href, l.label); }).join("") +
          '<a class="util-login" href="' + attr(T.loginHref) + '">' + ic("login") + esc(T.loginLabel) + '</a>' +
          '<span class="social">' +
            '<a href="' + attr(S.facebook) + '" aria-label="Facebook">' + icFill("facebook") + '</a>' +
            '<a href="' + attr(S.youtube) + '" aria-label="YouTube">' + icFill("youtube") + '</a>' +
          '</span>' +
        '</div>' +
      '</div></div>';

    /* NOTE: search button/bar abhi band hai (original design mein bhi band tha).
       Wapas chalu karna ho to pehle ke HTML se #searchBtn / #searchPanel yahan jodein. */
    var header =
      '<header class="header"><div class="wrap header-in">' +
        '<a class="brand" href="/index.html" aria-label="' + attr(C.logoHomeLabel) + '">' +
          '<img class="brand-emblem" src="' + attr(ROOT + C.logos.emblem) + '" alt="" width="54" height="52" />' +
          '<span class="brand-divider" aria-hidden="true"></span>' +
          '<span class="brand-text"><span class="brand-name">' + esc(C.brandName) + '</span>' +
          '<span class="brand-org">' + esc(C.orgName) + '</span></span></a>' +
        '<nav class="nav" aria-label="Main">' + C.menu.map(desktopItem).join("") + '</nav>' +
        '<div class="h-actions">' +
          '<a class="btn btn-primary btn-sm h-register" href="' + attr(C.registerUrl) + '" data-register>' + ic("calendar") + esc(C.registerLabelHeader) + '</a>' +
          '<button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu">' + ic("menu") + '</button>' +
        '</div>' +
      '</div></header>';

    var mobile =
      '<div class="mmenu" id="mobileMenu" aria-label="Menu">' +
        '<div class="mmenu-top"><span>' + esc(C.brandName) + '</span>' +
          '<button class="icon-btn" id="menuClose" aria-label="Close menu">' + ic("close") + '</button></div>' +
        C.menu.map(function (it) { return mobileGroup(it, false); }).join("") +
        '<a class="btn btn-primary" href="' + attr(C.registerUrl) + '" data-register>' + esc(C.registerLabelMobile) + '</a>' +
        '<div class="mmenu-contact">' +
          '<a href="tel:' + attr(K.phoneTel) + '">' + ic("phone") + esc(K.phoneTop) + '</a>' +
          '<a href="mailto:' + attr(K.email) + '">' + ic("mail") + esc(K.email) + '</a>' +
        '</div>' +
      '</div>';

    document.write('<a class="skip" href="#main">Skip to content</a>' + top + header + mobile);
  }

  /* ---------- FOOTER ---------- */
  function footerList(items) {
    return '<ul>' + items.map(function (l) {
      return '<li>' + (l.label === "@register"
        ? '<a href="' + attr(C.registerUrl) + '" data-register>' + esc(C.registerLabelFooter) + '</a>'
        : a(l.href, l.label)) + '</li>';
    }).join("") + '</ul>';
  }

  function renderFooter() {
    var K = C.contact, S = C.social, N = C.newsletterBox;
    var html =
      '<footer class="footer"><div class="wrap">' +
        '<div class="footer-grid">' +
          '<div>' +
            '<div class="f-logos">' +
              '<img src="' + attr(ROOT + C.logos.footerIcai) + '" alt="The Institute of Chartered Accountants of India" />' +
              '<img src="' + attr(ROOT + C.logos.footerCa) + '" alt="CA India" />' +
            '</div>' +
            '<h3 class="f-name">' + esc(C.brandName) + '</h3>' +
            '<div class="f-line">' + ic("pin") + '<span>' + esc(K.address) + '</span></div>' +
            '<div class="f-line">' + ic("phone") + '<a href="tel:' + attr(K.phoneTel) + '">' + esc(K.phoneFooter) + '</a></div>' +
            '<div class="f-line">' + ic("mail") + '<a href="mailto:' + attr(K.email) + '">' + esc(K.email) + '</a></div>' +
            '<div class="f-social">' +
              '<a href="' + attr(S.facebook) + '" aria-label="Facebook">' + icFill("facebook") + '</a>' +
              '<a href="' + attr(S.youtube) + '" aria-label="YouTube">' + icFill("youtube") + '</a>' +
              '<a href="' + attr(S.androidApp) + '" aria-label="Android app">' + ic("android") + '</a>' +
            '</div>' +
          '</div>' +
          '<div><h3>Quick links</h3>' + footerList(C.footerQuickLinks) + '</div>' +
          '<div><h3>More</h3>' + footerList(C.footerMoreLinks) + '</div>' +
          '<div><h3>' + esc(N.title) + '</h3><p>' + esc(N.text) + '</p>' +
            '<form class="sub" id="subForm" novalidate>' +
              '<label class="sr" for="subEmail">Email address</label>' +
              '<input id="subEmail" type="email" placeholder="' + attr(N.placeholder) + '" autocomplete="email" />' +
              '<button class="btn" type="submit">' + esc(N.button) + '</button>' +
            '</form><p id="subMsg" role="status"></p></div>' +
        '</div>' +
        '<div class="footer-bottom"><span>' + esc(C.copyright) + '</span>' +
          '<nav aria-label="Policies">' + C.footerPolicyLinks.map(function (l) { return a(l.href, l.label); }).join("") + '</nav></div>' +
      '</div></footer>';
    document.write(html);

    /* Page ke andar (jaise Home page ke buttons) jahan bhi  data-register  likha ho,
       un sab ka link registerUrl se set ho jata hai. */
    var els = document.querySelectorAll("a[data-register]");
    for (var i = 0; i < els.length; i++) els[i].setAttribute("href", C.registerUrl);
  }

  if (part === "header") renderHeader();
  else if (part === "footer") renderFooter();
})();
