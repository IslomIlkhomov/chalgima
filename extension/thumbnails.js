(() => {
  function videoRoute(url) {
    if (url.origin !== location.origin) return null;
    if (url.pathname === '/watch') {
      const id = url.searchParams.get('v');
      return id ? { key: id, player: 'watch' } : null;
    }
    const match = url.pathname.match(/^\/(shorts|live|clip|embed)\/([^/]+)/);
    if (!match) return null;
    const kind = match[1];
    return {
      key: kind === 'clip' ? 'clip/' + match[2] : match[2],
      player: kind === 'live' || kind === 'clip' ? 'watch' : kind
    };
  }

  let settings = { ...quietDefaults };
  let route = videoRoute(new URL(location.href));
  let opened = Boolean(route); // Opening a watch URL directly is a selection.
  let mini = false;
  let selectedKey = null;
  let advanceUntil = 0;

  function updatePage() {
    const root = document.documentElement;
    if (!root) return;
    root.toggleAttribute('data-chalgima-disabled', !settings.enabled);
    root.style.setProperty('--quiet-youtube-strength', settings.strength + 'px');
    if (route && opened) root.setAttribute('data-chalgima-player', route.player);
    else root.removeAttribute('data-chalgima-player');
    root.toggleAttribute('data-chalgima-mini', mini && !route);
    if (settings.enabled) document.querySelectorAll('video').forEach(pausePreview);
  }

  function syncRoute(fromHistory = false) {
    const next = videoRoute(new URL(location.href));
    if (next?.key !== route?.key) {
      if (next) {
        opened = fromHistory || next.key === selectedKey || performance.now() < advanceUntil;
        mini = false;
      } else if (route) {
        mini = opened && route.player === 'watch';
        opened = false;
      }
      selectedKey = null;
      advanceUntil = 0;
    } else if (fromHistory && next) {
      opened = true;
    }
    route = next;
    updatePage();
  }

  function pausePreview(video) {
    if (settings.enabled && !video.paused &&
        getComputedStyle(video).getPropertyValue('--chalgima-playback-filter').trim() !== 'none') {
      video.pause();
    }
  }

  function allowAdvance() {
    // Shorts swipes and next/previous buttons do not always expose a destination URL.
    advanceUntil = performance.now() + 3000;
  }

  document.addEventListener('click', event => {
    if (!event.isTrusted || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = event.target;
    if (!(target instanceof Element)) return;
    const link = target.closest('a[href]');
    if (link && link.target !== '_blank') {
      const url = new URL(link.href, location.href);
      const choice = videoRoute(url);
      if (choice) selectedKey = choice.key;
      else if (url.origin === location.origin && url.pathname === '/shorts') allowAdvance();
    }
    if (target.closest('.ytp-next-button, .ytp-prev-button, #navigation-button-down, #navigation-button-up')) allowAdvance();
    // The viewer can explicitly start a video that YouTube advanced to by itself.
    if (route && !opened && target.closest('video, .ytp-play-button, .ytp-large-play-button')) {
      opened = true;
      updatePage();
    }
  }, true);

  document.addEventListener('keydown', event => {
    if (!event.isTrusted || event.target.closest?.('input, textarea, [contenteditable="true"]')) return;
    if ((event.shiftKey && ['N', 'P'].includes(event.key.toUpperCase())) ||
        (route?.player === 'shorts' && ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key))) allowAdvance();
    if (route && !opened && [' ', 'k', 'K'].includes(event.key)) {
      opened = true;
      updatePage();
    }
  }, true);

  function shortsGesture(event) {
    if (event.isTrusted && route?.player === 'shorts') allowAdvance();
  }
  document.addEventListener('wheel', shortsGesture, { capture: true, passive: true });
  document.addEventListener('touchend', shortsGesture, { capture: true, passive: true });
  for (const type of ['play', 'playing']) {
    document.addEventListener(type, event => {
      if (event.target instanceof HTMLVideoElement) pausePreview(event.target);
    }, true);
  }

  window.navigation?.addEventListener('currententrychange', event => syncRoute(event.navigationType === 'traverse'));
  window.addEventListener('popstate', () => syncRoute(true));
  document.addEventListener('yt-navigate-finish', () => syncRoute());
  document.addEventListener('DOMContentLoaded', () => syncRoute(), { once: true });
  chrome.storage.local.onChanged.addListener(changes => {
    for (const key of Object.keys(quietDefaults)) {
      if (key in changes) settings[key] = changes[key].newValue ?? quietDefaults[key];
    }
    updatePage();
  });
  updatePage();
  chrome.storage.local.get(quietDefaults).then(saved => {
    settings = saved;
    updatePage();
  });
})();
