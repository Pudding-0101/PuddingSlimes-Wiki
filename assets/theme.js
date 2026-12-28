(function () {
  'use strict';

  var STORAGE_KEY = 'pudding-slimes-theme';
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var preference = null;
  var current = 'light';

  function valid(theme) { return theme === 'dark' || theme === 'light'; }

  try {
    var saved = window.localStorage.getItem(STORAGE_KEY);
    if (valid(saved)) preference = saved;
  } catch (error) {
    // Browsers may disable local storage for local files; the theme still works for this page.
  }

  function preferred() {
    if (preference) return preference;
    return media && media.matches ? 'dark' : 'light';
  }

  function applyRoot(theme) {
    current = theme;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
  }

  applyRoot(preferred());

  function english() { return /^en(?:\b|-)/i.test(root.lang || ''); }

  function updateControls() {
    var dark = current === 'dark';
    var en = english();
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      var icon = button.querySelector('.theme-icon');
      var label = button.querySelector('.theme-label');
      if (icon) icon.textContent = dark ? '☾' : '☀';
      if (label) label.textContent = dark ? (en ? 'Dark' : '暗色') : (en ? 'Light' : '亮色');
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
      button.setAttribute('aria-label', dark ? (en ? 'Dark theme' : '暗色主题') : (en ? 'Light theme' : '亮色主题'));
      button.title = dark ? (en ? 'Switch to light theme' : '切换到亮色主题') : (en ? 'Switch to dark theme' : '切换到暗色主题');
    }
    document.dispatchEvent(new CustomEvent('puddingthemechange', { detail: { theme: current } }));
  }

  function broadcast(theme) {
    var frames = document.querySelectorAll('iframe');
    for (var i = 0; i < frames.length; i++) {
      try { frames[i].contentWindow.postMessage({ type: 'pudding-slimes-theme', theme: theme }, '*'); } catch (error) {}
    }
  }

  function setTheme(theme) {
    if (!valid(theme)) return;
    applyRoot(theme);
    preference = theme;
    try { window.localStorage.setItem(STORAGE_KEY, theme); } catch (error) {}
    updateControls();
    broadcast(theme);
    if (window.parent !== window) {
      try { window.parent.postMessage({ type: 'pudding-slimes-theme-change', theme: theme }, '*'); } catch (error) {}
    }
  }

  function applyRemote(theme, persist) {
    if (!valid(theme)) return;
    applyRoot(theme);
    if (persist) {
      preference = theme;
      try { window.localStorage.setItem(STORAGE_KEY, theme); } catch (error) {}
    }
    updateControls();
  }

  window.addEventListener('message', function (event) {
    var data = event.data;
    if (!data || typeof data !== 'object' || typeof data.type !== 'string') return;
    if (data.type === 'pudding-slimes-theme-request') {
      if (event.source) {
        try { event.source.postMessage({ type: 'pudding-slimes-theme', theme: current }, '*'); } catch (error) {}
      }
    } else if (data.type === 'pudding-slimes-theme' && valid(data.theme)) {
      applyRemote(data.theme, false);
    } else if (data.type === 'pudding-slimes-theme-change' && valid(data.theme) && event.source === window.parent) {
      applyRemote(data.theme, true);
      broadcast(data.theme);
    }
  });

  if (window.parent !== window) {
    try { window.parent.postMessage({ type: 'pudding-slimes-theme-request' }, '*'); } catch (error) {}
  }

  function initControls() {
    var buttons = document.querySelectorAll('[data-theme-toggle]');
    for (var i = 0; i < buttons.length; i++) {
      (function (button) {
        if (button.dataset.themeBound) return;
        button.dataset.themeBound = 'true';
        button.addEventListener('click', function () { setTheme(current === 'dark' ? 'light' : 'dark'); });
      })(buttons[i]);
    }
    updateControls();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initControls);
  else initControls();

  if (window.MutationObserver) {
    new MutationObserver(updateControls).observe(root, { attributes: true, attributeFilter: ['lang'] });
  }

  if (media) {
    var followSystem = function (event) {
      if (!preference && window.parent === window) {
        applyRoot(event.matches ? 'dark' : 'light');
        updateControls();
        broadcast(current);
      }
    };
    if (media.addEventListener) media.addEventListener('change', followSystem);
    else if (media.addListener) media.addListener(followSystem);
  }

  window.addEventListener('storage', function (event) {
    if (event.key === STORAGE_KEY && valid(event.newValue)) {
      applyRemote(event.newValue, true);
      broadcast(event.newValue);
    }
  });

  window.PuddingTheme = Object.freeze({
    get: function () { return current; },
    set: function (theme) { setTheme(theme); }
  });
})();
