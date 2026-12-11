/**
 * Runs before first paint so the stored theme is applied without a flash.
 * Dark is the default; a saved "light" preference overrides it.
 */
const script = `(function(){try{var t=localStorage.getItem("theme");var d=t!=="light";var c=document.documentElement.classList;d?c.add("dark"):c.remove("dark");document.documentElement.style.colorScheme=d?"dark":"light"}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
