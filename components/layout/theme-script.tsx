/**
 * Runs before first paint so the saved theme, text size, motion, and cursor choices
 * apply immediately (no flash of the wrong theme or font size).
 */
const script = `(function(){
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var key = 'portfolio-preferences';
  function read() {
    try {
      var raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw) || {};
      var legacy = localStorage.getItem('theme');
      if (legacy === 'light' || legacy === 'dark') return { theme: legacy };
    } catch (e) {}
    return {};
  }
  function apply() {
    var prefs = read();
    var theme = prefs.theme === 'light' || prefs.theme === 'dark' ? prefs.theme : (media.matches ? 'dark' : 'light');
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-font-size', prefs.fontSize === 'compact' || prefs.fontSize === 'large' ? prefs.fontSize : 'default');
    root.setAttribute('data-motion', prefs.reducedMotion ? 'reduced' : 'full');
    root.setAttribute('data-cursor', prefs.cursor === false ? 'off' : 'on');
  }
  apply();
  media.addEventListener('change', function(){ if (read().theme !== 'light' && read().theme !== 'dark') apply(); });
  window.addEventListener('storage', function(e){ if (e.key === key || e.key === null) apply(); });
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
