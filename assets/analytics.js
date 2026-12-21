// LightKit Tools - Cookie-free, GDPR-safe funnel tracking helper (backed by Cloudflare Web Analytics)
(function () {
  var fired = {};
  window.lkTrack = function (eventName, detail) {
    try {
      var slug = String(eventName || 'event').toLowerCase().replace(/[^a-z0-9_-]/g, '_');
      var sub = detail ? '/' + String(detail).toLowerCase().replace(/[^a-z0-9_-]/g, '_') : '';
      var key = slug + sub;
      if (fired[key]) return;
      fired[key] = true;
      var orig = window.location.pathname + window.location.search + window.location.hash;
      var virtualPath = '/_ev/' + key;
      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState({ lkEv: key }, '', virtualPath);
        setTimeout(function () {
          try { window.history.replaceState(null, '', orig); } catch (_) {}
        }, 120);
      }
    } catch (_) {}
  };
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href*="pancake.waffo.ai"]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var label = (a.textContent || 'checkout').trim().slice(0, 32);
    var prod = (href.match(/PROD_[A-Za-z0-9]+/) || [label])[0];
    window.lkTrack('waffo_checkout', prod);
  }, true);
})();
