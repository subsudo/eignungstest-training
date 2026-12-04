/* Dezenter Hinweis «Zum Home-Bildschirm hinzufügen».
   Wird nur auf iPhone, iPad oder Android angezeigt und nie im installierten App-Modus. */
(function () {
  'use strict';

  const DISMISS_KEY = 'et-install-hint-off';

  function isDismissed() {
    try { return localStorage.getItem(DISMISS_KEY) === '1'; } catch (e) { return false; }
  }
  function dismiss() {
    try { localStorage.setItem(DISMISS_KEY, '1'); } catch (e) { /* Speicher nicht verfügbar */ }
  }

  function platform() {
    const standalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    if (standalone || isDismissed()) return null;

    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIOS) return 'ios';
    if (/Android/i.test(ua)) return 'android';
    return null;
  }

  function createHint() {
    const os = platform();
    if (!os) return null;

    const wrap = document.createElement('aside');
    wrap.className = 'tip no-print';

    const text = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = 'Zum Home-Bildschirm hinzufügen: ';
    text.append(title);

    if (os === 'ios') {
      text.append(document.createTextNode(
        'Tippe in Safari auf «Teilen» und dann auf «Zum Home-Bildschirm». So bleiben deine Resultate länger als 7 Tage gespeichert.'
      ));
    } else {
      text.append(document.createTextNode(
        'Öffne das Browser-Menü und wähle «Zum Startbildschirm hinzufügen». So kannst du direkt wie in einer App üben.'
      ));
    }

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'link';
    close.textContent = 'Ausblenden';
    close.addEventListener('click', () => {
      dismiss();
      wrap.remove();
    });

    wrap.append(text, close);
    return wrap;
  }

  window.ET_PWA = { createHint };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-install-hint]').forEach((slot) => {
      const el = createHint();
      if (el) slot.replaceWith(el);
    });
  });
})();
