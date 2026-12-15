/* Google Tag Manager for Higher Heights. NOTHING loads until the visitor agrees: no Tag Manager, no Analytics, no cookies.
   "Reject all" is as easy as "Accept all"; the choice is remembered in this browser only; the footer's "Cookie settings" brings it back.
   Consent Mode is told what they chose, so the tags inside the container can respect it. */
(function () {
  'use strict';
  var GTM = 'GTM-KNFXLNBD';
  var KEY = 'hh_consent', VERSION = 1, YEAR = 365 * 86400000;
  var loaded = false;

  function get() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== VERSION || Date.now() - Date.parse(c.at || 0) > YEAR) return null;
      return { analytics: c.analytics === true, ads: c.ads === true };
    } catch (e) { return null; }
  }
  function set(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: VERSION, analytics: v.analytics, ads: v.ads, at: new Date().toISOString() })); } catch (e) { /* still applies for this page */ }
    apply(v);
  }
  function apply(c) {
    if (!c || !(c.analytics || c.ads)) return;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'update', { analytics_storage: c.analytics ? 'granted' : 'denied', ad_storage: c.ads ? 'granted' : 'denied', ad_user_data: c.ads ? 'granted' : 'denied', ad_personalization: c.ads ? 'granted' : 'denied' });
    if (loaded) return;
    loaded = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM);
    document.head.appendChild(s);
  }

  var css = '.hh-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:2147483000;display:flex;flex-wrap:wrap;align-items:center;gap:12px 24px;max-width:820px;margin-inline:auto;padding:16px 20px;border:1px solid rgba(138,154,134,.28);border-radius:14px;background:linear-gradient(160deg,#0F1D19,#070D0B);color:#E9E5DB;font:400 14px/1.5 Jost,-apple-system,Segoe UI,Helvetica,Arial,sans-serif;box-shadow:0 18px 50px rgba(0,0,0,.5)}' +
    '.hh-ck__t{flex:1 1 280px;min-width:0}.hh-ck h2{margin:0 0 2px;font:400 15px Marcellus,Jost,serif;letter-spacing:.04em}.hh-ck p{margin:0;color:rgba(233,229,219,.62)}' +
    '.hh-ck__p{flex:1 1 100%;display:grid;gap:8px;color:rgba(233,229,219,.7)}.hh-ck__p label{display:flex;gap:10px;align-items:flex-start}.hh-ck__p input{margin-top:4px;accent-color:#17805F}.hh-ck__p[hidden]{display:none}' +
    '.hh-ck__a{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-left:auto}' +
    '.hh-ck__b{min-width:108px;padding:11px 18px;border-radius:999px;border:1px solid rgba(233,229,219,.34);background:transparent;color:#E9E5DB;font:500 14px Jost,sans-serif;cursor:pointer}.hh-ck__b:hover{background:rgba(233,229,219,.08)}' +
    '.hh-ck__b--m{border-color:transparent;background:linear-gradient(135deg,#17805F,#0E5A44);color:#fff}.hh-ck__b--m:hover{background:linear-gradient(135deg,#1c9470,#0E5A44)}' +
    '.hh-ck__l{padding:8px 6px;border:0;background:none;color:rgba(233,229,219,.6);font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}.hh-ck__l:hover{color:#E9E5DB}' +
    '.hh-ck__b:focus-visible,.hh-ck__l:focus-visible{outline:2px solid #17805F;outline-offset:2px}' +
    '@media(max-width:560px){.hh-ck{left:8px;right:8px;bottom:8px}.hh-ck__a{width:100%;margin-left:0}.hh-ck__b{flex:1 1 0;min-width:0}.hh-ck__l{flex:1 1 100%;text-align:center}}';

  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  function open() {
    if (box) return;
    var st = document.createElement('style'); st.textContent = css; st.id = 'hh-ck-css';
    if (!document.getElementById('hh-ck-css')) document.head.appendChild(st);
    box = document.createElement('section');
    box.className = 'hh-ck'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'hh-ck-t');
    box.innerHTML = '<div class="hh-ck__t"><h2 id="hh-ck-t">Cookies, your call</h2><p>A couple of cookies help us see what’s working and make our adverts better. Nothing is switched on until you choose.</p></div>' +
      '<div class="hh-ck__p" hidden><label><input type="checkbox" checked disabled><span>Necessary. Keeps the site working. Always on.</span></label>' +
      '<label><input type="checkbox" id="hh-ck-an"><span>Analytics. To see which pages help.</span></label>' +
      '<label><input type="checkbox" id="hh-ck-ad"><span>Advertising. To measure and improve our adverts.</span></label></div>' +
      '<div class="hh-ck__a"><button type="button" class="hh-ck__b hh-ck__b--m" data-a="all">Accept all</button><button type="button" class="hh-ck__b" data-a="none">Reject all</button><button type="button" class="hh-ck__l" data-a="pick">Choose</button></div>';
    box.addEventListener('click', function (e) {
      var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
      if (!a) return;
      if (a === 'all') { set({ analytics: true, ads: true }); close(); }
      else if (a === 'none') { set({ analytics: false, ads: false }); close(); }
      else if (a === 'pick') {
        var p = box.querySelector('.hh-ck__p');
        if (p.hidden) { p.hidden = false; e.target.textContent = 'Save my choice'; }
        else { set({ analytics: box.querySelector('#hh-ck-an').checked, ads: box.querySelector('#hh-ck-ad').checked }); close(); }
      }
    });
    document.body.appendChild(box);
  }

  function footerLink() {
    var f = document.querySelector('footer');
    if (!f || f.querySelector('.hh-ck__fl')) return;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'hh-ck__l hh-ck__fl'; b.textContent = 'Cookie settings';
    b.style.cssText = 'display:block;margin:12px auto 18px;font-size:13px';
    b.addEventListener('click', function () { try { localStorage.removeItem(KEY); } catch (e) { /* nothing to forget */ } open(); });
    f.appendChild(b);
  }

  function start() {
    footerLink();
    var c = get();
    if (c) apply(c); else open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
