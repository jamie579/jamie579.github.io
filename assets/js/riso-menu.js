document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-menu");
  if (!button || !links) return;
  const expanded = () => button.getAttribute("aria-expanded") === "true";
  const show = open => button.setAttribute("aria-expanded", String(open));
  button.addEventListener("click", () => show(!expanded()));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && expanded()) {
      show(false);
      button.focus();
    }
  });
  const dismiss = event => {
    if (!links.contains(event.target) && !button.contains(event.target)) show(false);
  };
  document.addEventListener("focusin", dismiss);
  document.addEventListener("click", dismiss);
  window.matchMedia("(min-width: 80rem)").addEventListener("change", () => show(false));
});

// Direct links at the enquiry point must expand the notice before moving focus.
function openSiteInformation() {
  const panel = document.getElementById("privacy");
  if (location.hash === "#privacy" && panel) {
    panel.open = true;
    panel.querySelector("summary").focus();
    panel.scrollIntoView({block: "start"});
  }
}
window.addEventListener("hashchange", openSiteInformation);
window.addEventListener("DOMContentLoaded", openSiteInformation);
document.addEventListener("click", event => {
  if (location.hash === "#privacy" && event.target.closest('a[href="#privacy"]')) {
    event.preventDefault();
    openSiteInformation();
  }
});
