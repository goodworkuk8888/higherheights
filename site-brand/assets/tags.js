/* Google Tag Manager for Higher Heights. NOTHING loads until the visitor agrees: no Tag Manager, no Analytics, no cookies.
   "No thanks" is as easy as "Accept"; the choice is remembered in this browser only; the footer's "Cookie settings" brings it back.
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
    window.__hhGtm = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM);
    document.head.appendChild(s);
  }

  var css = '.hh-ck{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483000;display:flex;align-items:center;gap:8px 18px;width:max-content;max-width:calc(100vw - 24px);padding:10px 10px 10px 20px;border:1px solid rgba(138,154,134,.26);border-radius:999px;background:linear-gradient(160deg,#0F1D19,#070D0B);color:rgba(233,229,219,.78);font:400 14px/1.4 Jost,-apple-system,Segoe UI,Helvetica,Arial,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.5);animation:hh-ck-in .5s cubic-bezier(.2,.7,.2,1) both}' +
    '@keyframes hh-ck-in{from{opacity:0;transform:translate(-50%,12px)}to{opacity:1;transform:translate(-50%,0)}}' +
    '.hh-ck__b{padding:10px 22px;border:0;border-radius:999px;background:linear-gradient(135deg,#17805F,#0E5A44);color:#fff;font:500 14px Jost,sans-serif;cursor:pointer;transition:filter .2s}.hh-ck__b:hover{filter:brightness(1.15)}' +
    '.hh-ck__l{padding:6px 4px;border:0;background:none;color:rgba(233,229,219,.55);font:inherit;font-size:13px;cursor:pointer}.hh-ck__l:hover{color:#E9E5DB}' +
    '.hh-ck__b:focus-visible,.hh-ck__l:focus-visible{outline:2px solid #17805F;outline-offset:2px}' +
    '@media(max-width:560px){.hh-ck{bottom:84px;flex-wrap:wrap;justify-content:center;border-radius:22px;padding:14px 16px;text-align:center}.hh-ck__t{flex:1 1 100%}}' +
    '@media(prefers-reduced-motion:reduce){.hh-ck{animation:none}}';

  var box = null;
  function close() { if (box) { box.remove(); box = null; } }
  function open() {
    if (box) return;
    if (!document.getElementById('hh-ck-css')) { var st = document.createElement('style'); st.textContent = css; st.id = 'hh-ck-css'; document.head.appendChild(st); }
    box = document.createElement('section');
    box.className = 'hh-ck'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Cookies');
    box.innerHTML = '<span class="hh-ck__t">We use cookies to see what\u2019s working.</span><button type="button" class="hh-ck__b" data-a="all">Accept</button><button type="button" class="hh-ck__l" data-a="none">No thanks</button>';
    box.addEventListener('click', function (e) {
      var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
      if (!a) return;
      set(a === 'all' ? { analytics: true, ads: true } : { analytics: false, ads: false });
      close();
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
    var end = f.querySelector('.foot__end'), stamp = end && end.querySelector('.foot__stamp');
    if (end) end.insertBefore(b, stamp || null); else f.appendChild(b);
  }

  function start() {
    footerLink();
    var c = get();
    if (c) apply(c); else open();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
