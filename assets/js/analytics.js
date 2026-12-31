(function () {
  'use strict';
  const id = 'G-H8KDDTGB8R';
  // A new host-specific key prevents old default-on preferences from granting consent.
  const key = 'aqua_website_analytics_v2';
  const banner = document.getElementById('aqua-analytics-banner');
  const settings = document.getElementById('aqua-analytics-settings');
  const accept = document.getElementById('aqua-analytics-accept');
  const reject = document.getElementById('aqua-analytics-reject');
  let loaded = false;
  let allowed = false;
  let settingsOpened = false;
  let returnFocus = settings;
  function restoreFocus() {
    if (settingsOpened) returnFocus.focus({preventScroll:true});
    else document.getElementById('main-content').focus({preventScroll:true});
    settingsOpened = false;
  }
  window['ga-disable-' + id] = true;
  function read() {
    const m = document.cookie.match(/(?:^|; )aqua_website_analytics_v2=(accept|reject)(?:;|$)/);
    return m ? m[1] : null;
  }
  function save(value) {
    document.cookie = key + '=' + value + '; Max-Age=15552000; Path=/; SameSite=Lax' +
      (location.protocol === 'https:' ? '; Secure' : '');
  }
  function panel(open) {
    banner.hidden = !open;
    settings.setAttribute('aria-expanded', String(open));
  }
  function start() {
    if (read() !== 'accept') return;
    allowed = true;
    window['ga-disable-' + id] = false;
    if (loaded) {
      if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'granted' });
      return;
    }
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied',
      ad_user_data: 'denied', ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', id, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: location.hostname,
      cookie_prefix: 'aquawebsite',
      cookie_expires: 15552000,
      cookie_update: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }
  function stop() {
    allowed = false;
    window['ga-disable-' + id] = true;
    document.cookie.split(';').forEach(function (c) {
      const n = c.split('=')[0].trim();
      if (n.startsWith('aquawebsite_')) {
        const flags = '; Max-Age=0; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
        document.cookie = n + '=' + flags;
        document.cookie = n + '=' + flags + '; Domain=' + location.hostname;
      }
    });
  }
  window.aquaAnalyticsEvent = function (name, params) {
    if (allowed && read() === 'accept' && typeof window.gtag === 'function') window.gtag('event', name, params || {});
  };
  if (read() === 'accept') start();
  else if (read() === null) panel(true);
  accept.addEventListener('click', function () { save('accept'); start(); panel(false); restoreFocus(); });
  reject.addEventListener('click', function () {
    save('reject'); stop(); panel(false); restoreFocus();
    if (loaded) location.reload();
  });
  settings.addEventListener('click', function () {
    panel(banner.hidden);
    settingsOpened = !banner.hidden;
    returnFocus = settings;
    if (!banner.hidden) reject.focus();
  });
  const policyButton = document.getElementById('policy-preferences');
  if (policyButton) policyButton.addEventListener('click', function () {
    panel(true); settingsOpened = true; returnFocus = policyButton; reject.focus();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && settingsOpened && !banner.hidden) {
      panel(false); restoreFocus();
    }
  });
  window.addEventListener('focus', function () {
    if (read() !== 'accept' && allowed) { stop(); if (loaded) location.reload(); }
    else if (read() === 'accept' && !allowed) start();
  });
})();
