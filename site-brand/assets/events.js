/* Higher Heights: private, cookieless counting for the studio's own use.
   No cookies, no storage on the device, no ids, no address kept. Adds one to a few daily totals
   at office.higherheights.uk (page views, where visits came from, and a handful of clicks).
   Skips browsers that send Do Not Track or Global Privacy Control. */
(function () {
  var nav = navigator;
  if (nav.doNotTrack === "1" || nav.globalPrivacyControl === true) return;
  var URL_ = "https://office.higherheights.uk/api/hit";
  function send(o) {
    try {
      var body = JSON.stringify(o);
      if (nav.sendBeacon && nav.sendBeacon(URL_, new Blob([body], { type: "text/plain" }))) return;
      fetch(URL_, { method: "POST", body: body, keepalive: true, mode: "cors", credentials: "omit", headers: { "Content-Type": "text/plain" } }).catch(function () {});
    } catch (e) {}
  }
  function ev(name) {
    send({ e: name });
    if (window.__hhGtm && window.dataLayer) window.dataLayer.push({ event: "hh_" + name });
  }
  var ref = "";
  try {
    var r = document.referrer;
    if (r && new URL(r).hostname.replace(/^www\./, "") !== location.hostname.replace(/^www\./, "")) ref = r;
  } catch (e) {}
  send({ p: location.pathname, r: ref, v: !!ref });
  var started = false;
  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("a,button,.film") : null;
    if (!t) return;
    var h = (t.getAttribute && t.getAttribute("href")) || "";
    if (/^mailto:/i.test(h)) return ev("email_click");
    if (/^tel:/i.test(h)) return ev("phone_click");
    if (t.classList && t.classList.contains("film")) return ev("film_play");
    if (/^(\/start|\/contact|#enquiry)/.test(h)) ev("cta_click");
  }, true);
  document.addEventListener("focusin", function (e) {
    if (started || !e.target || !e.target.closest || !e.target.closest("#enquiry form, form")) return;
    started = true;
    ev("start_click");
  });
})();
