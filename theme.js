/* Shared dark-first theme controller: applies before first paint, persists choice. */
(function () {
  const root = document.documentElement;
  let theme = 'dark';
  try { if (localStorage.getItem('ec-theme') === 'light') theme = 'light'; } catch (_) {}
  const icons = {
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>',
    light: '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.7" stroke-linecap="round"><path d="M20.9 13.4A9 9 0 0 1 10.6 3.1 9 9 0 1 0 20.9 13.4Z"/></svg>'
  };
  function apply(value) {
    theme = value;
    root.dataset.theme = value;
    document.querySelectorAll('[data-theme-toggle]').forEach(button => {
      button.innerHTML = icons[value];
      button.setAttribute('aria-label', value === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      button.title = button.getAttribute('aria-label');
    });
    try { localStorage.setItem('ec-theme', value); } catch (_) {}
  }
  root.dataset.theme = theme;
  document.addEventListener('DOMContentLoaded', () => apply(theme));
  document.addEventListener('click', e => {
    if (e.target.closest('[data-theme-toggle]')) apply(theme === 'dark' ? 'light' : 'dark');
  });
  addEventListener('storage', e => { if (e.key === 'ec-theme') apply(e.newValue === 'light' ? 'light' : 'dark'); });
})();
