// Local Hugo Blox override. Switching colours does not have to save a preference.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".theme-toggle");
  const remember = document.getElementById("remember-theme");
  const status = document.getElementById("theme-status");
  if (!toggle || !remember || !status) return;
  const key = "wc-color-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const dark = () => document.documentElement.classList.contains("dark");
  let manual = false;
  function blocked() {
    remember.checked = false;
    remember.disabled = true;
    status.textContent = "Storage is unavailable. You can still change the colours on this page.";
  }
  function apply(mode) {
    if (mode) window.hbb.setDarkTheme(); else window.hbb.setLightTheme();
    toggle.dataset.theme = mode ? "dark" : "light";
    toggle.setAttribute("aria-pressed", String(mode));
    document.dispatchEvent(new CustomEvent("hbThemeChange", { detail: { isDarkTheme: dark } }));
  }
  function save() {
    try {
      if (remember.checked) {
        localStorage.setItem(key, dark() ? "dark" : "light");
        status.textContent = "Colour choice saved in this browser.";
      } else {
        localStorage.removeItem(key);
        status.textContent = "Saved choice removed. Other pages will use your device setting.";
      }
    } catch { blocked(); }
  }
  function sync() {
    try {
      const value = localStorage.getItem(key);
      remember.checked = value === "dark" || value === "light";
      if (remember.checked) apply(value === "dark");
      status.textContent = "";
    } catch { blocked(); }
  }
  sync();
  apply(dark());
  toggle.addEventListener("click", () => {
    manual = true;
    apply(!dark());
    if (remember.checked) save();
  });
  remember.addEventListener("change", save);
  system.addEventListener("change", e => {
    if (!remember.checked && !manual) apply(e.matches);
  });
  window.addEventListener("storage", e => { if (!e.key || e.key === key) sync(); });
  window.addEventListener("pageshow", e => { if (e.persisted) sync(); });
});
