(() => {
  const thumbnailSelector = 'ytd-watch-flexy #related :is(a.ytLockupViewModelContentImage, a#thumbnail)';
  let settings = { ...quietDefaults };
  let revealedLink = null;
  let currentVideo = null;
  const linkObserver = new MutationObserver(clearReveal);

  function clearReveal() {
    linkObserver.disconnect();
    revealedLink?.removeAttribute('data-quiet-revealed');
    revealedLink = null;
  }

  function applySettings() {
    const root = document.documentElement;
    if (!root) return;
    const video = location.pathname === '/watch' ? new URLSearchParams(location.search).get('v') : null;
    if (video !== currentVideo || !settings.enabled || !settings.clickToReveal) clearReveal();
    currentVideo = video;
    root.toggleAttribute('data-quiet-youtube', Boolean(video && settings.enabled));
    root.style.setProperty('--quiet-youtube-strength', settings.strength + 'px');
  }

  function revealThumbnail(event) {
    if (!currentVideo || !settings.enabled || !settings.clickToReveal || event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const target = event.target;
    if (!(target instanceof Element) || target.closest('button, [role="button"]')) return;
    const link = target.closest(thumbnailSelector);
    if (!link || link === revealedLink) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    clearReveal();
    link.setAttribute('data-quiet-revealed', '');
    revealedLink = link;
    // YouTube sometimes reuses a card for a different video.
    linkObserver.observe(link, { attributes: true, attributeFilter: ['href'] });
  }

  window.addEventListener('click', revealThumbnail, true);
  document.addEventListener('yt-navigate-finish', applySettings);
  window.addEventListener('popstate', applySettings);
  window.addEventListener('pageshow', applySettings);
  document.addEventListener('DOMContentLoaded', applySettings, { once: true });

  chrome.storage.local.onChanged.addListener(changes => {
    for (const key of Object.keys(quietDefaults)) {
      if (key in changes) settings[key] = changes[key].newValue ?? quietDefaults[key];
    }
    applySettings();
  });
  applySettings();
  chrome.storage.local.get(quietDefaults).then(saved => {
    settings = saved;
    applySettings();
  });
})();
