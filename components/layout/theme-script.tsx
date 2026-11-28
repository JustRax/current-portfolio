/**
 * Runs before first paint to set data-theme, which prevents a flash of the wrong theme.
 * - A saved manual choice ("light" or "dark" in localStorage) wins.
 * - Otherwise the operating system preference is used, and it updates live if it changes.
 */
const script = `(function(){
  var root = document.documentElement;
  var media = window.matchMedia('(prefers-color-scheme: dark)');
  function saved() {
    try {
      var value = localStorage.getItem('theme');
      return value === 'light' || value === 'dark' ? value : null;
    } catch (e) { return null; }
  }
  function apply() {
    root.setAttribute('data-theme', saved() || (media.matches ? 'dark' : 'light'));
  }
  apply();
  media.addEventListener('change', apply);
})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
