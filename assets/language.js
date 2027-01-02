// SPDX-License-Identifier: MPL-2.0
// A shared link affects the current view. Only a manual selection changes the preference.
const WikiLanguage = (() => {
  const key = 'pudding-slimes-lang';
  const valid = value => ['0', '1', '2'].includes(value);

  function resolve(bilingual = false) {
    let value = new URLSearchParams(location.search).get('lang');
    if (!valid(value)) {
      try { value = localStorage.getItem(key); } catch { /* Storage is optional. */ }
    }
    if (valid(value)) {
      // The main wiki uses a Chinese interface in bilingual mode.
      return value === '2' && !bilingual ? '0' : value;
    }
    const primary = navigator.languages?.[0] || navigator.language || '';
    return /^zh(?:[-_]|$)/i.test(primary) ? '0' : '1';
  }

  function remember(value) {
    if (valid(value)) {
      try { localStorage.setItem(key, value); } catch { /* The URL still works. */ }
    }
  }

  return { resolve, remember };
})();
