(() => {
  "use strict";

  const root = document.getElementById("root");
  const drawer = document.getElementById("dr");
  if (!root || !drawer) return;

  let wasOpen = false;
  let returnFocus = null;

  const isOpen = () => root.classList.contains("open");
  const getFocusable = () => Array.from(drawer.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  )).filter((element) => element.getClientRects().length > 0);

  function syncState() {
    const open = isOpen();
    if (open && !wasOpen) {
      returnFocus = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
      drawer.setAttribute("role", "dialog");
      drawer.setAttribute("aria-modal", "true");
      drawer.setAttribute("aria-labelledby", "dtitle");
      drawer.setAttribute("tabindex", "-1");
      const first = getFocusable()[0];
      (first || drawer).focus({ preventScroll: true });
    } else if (!open && wasOpen) {
      if (returnFocus && returnFocus.isConnected) {
        returnFocus.focus({ preventScroll: true });
      }
      returnFocus = null;
    }
    wasOpen = open;
  }

  const observer = new MutationObserver(syncState);
  observer.observe(root, { attributes: true, attributeFilter: ["class"] });
  syncState();

  document.addEventListener("keydown", (event) => {
    if (!isOpen() || event.key !== "Tab") return;
    const items = getFocusable();
    if (!items.length) {
      event.preventDefault();
      drawer.focus();
      return;
    }

    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  }, true);
})();
