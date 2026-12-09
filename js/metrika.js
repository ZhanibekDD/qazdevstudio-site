(() => {
  if (location.hostname !== 'qazdevstudio.kz' || window.qazdevMetrikaLoaded) return;
  window.qazdevMetrikaLoaded = true;

  // Public counter ID; no OAuth credentials or first-party lead data are used.
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js?id=114985271';

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();
  window.ym(114985271, 'init', {
    ssr: true,
    clickmap: false,
    trackLinks: false,
    webvisor: false,
    ecommerce: false,
    disableYtm: true,
    accurateTrackBounce: true
  });
  document.head.appendChild(tag);
})();
