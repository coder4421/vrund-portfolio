// Apply the saved preference before paint, then bind the native control once parsed.
export const themeScript = `(() => {
  const system = matchMedia("(prefers-color-scheme: dark)");
  const root = document.documentElement;
  let theme;
  function restore() {
    try { theme = localStorage.getItem("portfolio-theme") || localStorage.getItem("scenario-theme"); } catch {}
    if (theme !== "dark" && theme !== "light") theme = "system";
    apply();
  }
  function apply() {
    root.classList.toggle("dark", theme === "dark" || (theme === "system" && system.matches));
  }
  restore();
  window.addEventListener("pageshow", () => {
    restore();
    document.getElementById("color-theme").value = theme;
  });
  system.addEventListener("change", apply);
  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("color-theme");
    select.value = theme;
    select.addEventListener("change", () => {
      theme = select.value;
      apply();
      try { localStorage.setItem("portfolio-theme", theme); } catch {}
    });
  });
})();`;

export function Theme() {
  return <select aria-label="Color theme" id="color-theme">
    <option value="system">System</option>
    <option value="light">Light</option>
    <option value="dark">Dark</option>
  </select>;
}
