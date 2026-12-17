/* Runs in <head> before first paint so the page never flashes the wrong theme.
   Order of precedence: saved choice, then OS preference, then dark. */
// Don't let the browser restore the old scroll position on refresh.
try {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  // Drop any #section from the address so the page always opens at the top.
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
} catch (e) {}

(function () {
  var theme = 'dark';
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') {
      theme = saved;
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      theme = 'light';
    }
  } catch (e) { /* storage blocked: fall back to dark */ }
  document.documentElement.setAttribute('data-theme', theme);

  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f5f7fa' : '#0a0d12');
})();
