(() => {
  "use strict";

  const panel = document.getElementById("detailPanel");
  if (!panel) return;

  function focusableItems() {
    return Array.from(panel.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )).filter((element) => element.getClientRects().length > 0);
  }

  document.addEventListener("keydown", (event) => {
    if (!panel.classList.contains("open") || event.key !== "Tab") return;

    const items = focusableItems();
    if (!items.length) {
      event.preventDefault();
      panel.focus();
      return;
    }

    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }, true);
})();
