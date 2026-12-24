(function () {
  'use strict';
  var COLLECTOR = 'https://aviv-analytics.avivashke95.workers.dev/collect';
  var SITE = 'lomda';

  function loggedIn() {
    try { return !!(localStorage.getItem('auth_token') || localStorage.getItem('admin_token')); }
    catch (e) { return false; }
  }

  function sessionId() {
    try {
      var key = 'aviv_analytics_session';
      var today = new Date().toISOString().slice(0, 10);
      var stored = null;
      try { stored = JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { stored = null; }
      if (stored && stored.day === today && stored.id) return stored.id;
      var id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      try { localStorage.setItem(key, JSON.stringify({ day: today, id: id })); } catch (e) {}
      return id;
    } catch (e) { return null; }
  }

  function send(payload) {
    if (loggedIn()) return;
    payload.site = SITE;
    payload.session = sessionId();
    if (payload.referrer == null) payload.referrer = (document.referrer || '').slice(0, 512);
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        var blob = new Blob([body], { type: 'application/json' });
        navigator.sendBeacon(COLLECTOR, blob);
      } else {
        fetch(COLLECTOR, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true }).catch(function () {});
      }
    } catch (e) {}
  }

  function trackPageview() {
    if (loggedIn()) return;
    send({ type: 'pageview', path: (location.pathname + location.hash).slice(0, 512), ts: Date.now() });
  }

  trackPageview();
  window.addEventListener('hashchange', trackPageview);
  window.addEventListener('popstate', trackPageview);

  document.addEventListener('click', function (e) {
    if (loggedIn()) return;
    var node = e.target;
    var target = null;
    for (var i = 0; i < 6 && node && node !== document; i++) {
      if (node.getAttribute) {
        var da = node.getAttribute('data-analytics');
        if (da) { target = String(da).slice(0, 64); break; }
        var act = node.getAttribute('data-act');
        var tag = (node.tagName || '').toUpperCase();
        if (act || tag === 'BUTTON' || tag === 'A' || node.getAttribute('role') === 'button') {
          var label = node.getAttribute('aria-label') || node.getAttribute('title') || (node.textContent || '').trim();
          label = (label || '').replace(/\s+/g, ' ').trim().slice(0, 64);
          if (label) { target = label; break; }
          if (act) { target = act; break; }
        }
      }
      node = node.parentElement;
    }
    if (!target) return;
    send({ type: 'click', path: (location.pathname + location.hash).slice(0, 512), target: target, ts: Date.now() });
  }, true);
})();