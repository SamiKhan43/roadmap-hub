/*! Roadmap Hub – shared progressive-rendering helper.
 *
 * Load synchronously in <head> (it is tiny, same-origin and does no network work):
 *     <script src="…/assets/loading.js"></script>
 *
 * What it does
 *   1. Stage tracking on <html data-rh-stage="…">
 *        critical   – set immediately; the page shell (background, nav, hero) renders from HTML + CSS only.
 *        secondary  – set on DOMContentLoaded; deferred scripts have run, page scripts are filling regions.
 *        ready      – set once every [data-rh-region] has real content; skeletons are gone.
 *   2. Region clean-up. A region is any element marked data-rh-region that contains a
 *      .rh-skel-wrap placeholder. Page scripts keep rendering exactly as before (usually innerHTML = …);
 *      this file only removes leftovers, clears aria-busy and handles a failed render gracefully.
 *   3. A harmless lucide.createIcons() stub while the (deferred) Lucide library downloads, so page scripts
 *      that call it during parsing keep working. The real call is made once the library arrives.
 *   4. RHLoad.idle(fn) – run non-critical initialisation when the browser is idle.
 *
 * It never delays rendering, never hides content and has no artificial timers: the only timer is the
 * failure fallback for a region that is still empty long after the page finished parsing.
 */
(function (w, d) {
  "use strict";
  if (w.RHLoad) return;

  var root = d.documentElement;
  root.classList.add("rh-js"); /* skeleton styles only apply when JavaScript can also remove them */
  root.setAttribute("data-rh-stage", "critical");

  /* Lucide is loaded with `defer`; until it arrives createIcons() is a no-op (icon placeholders already
     reserve their size in loading.css, so nothing shifts when the real call runs). */
  if (!w.lucide) w.lucide = { createIcons: function () {}, __rhStub: true };

  var FAIL_AFTER_MS = 12000; /* failure fallback only – never an artificial delay */
  var pending = 0, observed = false;

  function skelOf(region) {
    var out = [], kids = region.children;
    for (var i = 0; i < kids.length; i++) if (kids[i].classList.contains("rh-skel-wrap")) out.push(kids[i]);
    return out;
  }
  function hasContent(region) {
    var kids = region.children;
    for (var i = 0; i < kids.length; i++) if (!kids[i].classList.contains("rh-skel-wrap")) return true;
    return false;
  }
  function finish(region) {
    if (region.hasAttribute("data-rh-ready")) return;
    skelOf(region).forEach(function (n) { if (n.parentNode) n.parentNode.removeChild(n); });
    region.removeAttribute("aria-busy");
    region.setAttribute("data-rh-ready", "");
    if (region.__rhMo) { region.__rhMo.disconnect(); region.__rhMo = null; }
    pending = Math.max(0, pending - 1);
    stage();
  }
  function watch(region) {
    pending++;
    /* Page scripts normally replace the skeleton outright (innerHTML). Cover appends as well. */
    if (!skelOf(region).length || hasContent(region)) return finish(region);
    if (w.MutationObserver) {
      var mo = new MutationObserver(function () {
        if (!skelOf(region).length || hasContent(region)) finish(region);
      });
      mo.observe(region, { childList: true });
      region.__rhMo = mo;
    }
    setTimeout(function () {
      if (region.hasAttribute("data-rh-ready")) return;
      skelOf(region).forEach(function (n) { n.parentNode && n.parentNode.removeChild(n); });
      var note = d.createElement("p");
      note.className = "rh-skel-fail";
      note.setAttribute("role", "status");
      note.textContent = "This section could not be loaded. Reload the page to try again.";
      region.appendChild(note);
      region.removeAttribute("aria-busy");
      region.setAttribute("data-rh-ready", "failed");
      if (region.__rhMo) region.__rhMo.disconnect();
      pending = Math.max(0, pending - 1);
      stage();
    }, FAIL_AFTER_MS);
  }
  function stage() {
    if (!observed) return;
    if (pending === 0 && root.getAttribute("data-rh-stage") !== "ready") {
      root.setAttribute("data-rh-stage", "ready");
      try { d.dispatchEvent(new CustomEvent("rh:ready")); } catch (e) {}
    }
  }
  function scan() {
    root.setAttribute("data-rh-stage", "secondary");
    var list = d.querySelectorAll("[data-rh-region]");
    for (var i = 0; i < list.length; i++) watch(list[i]);
    observed = true;
    stage();
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", scan); else scan();

  w.RHLoad = {
    /* Run non-critical work when the browser is idle (falls back to a short timeout). */
    idle: function (fn) {
      if (w.requestIdleCallback) w.requestIdleCallback(fn, { timeout: 2000 });
      else setTimeout(fn, 1);
    },
    /* Pages that fill a region asynchronously can call this to mark it done explicitly. */
    done: function (region) { if (region) finish(region); }
  };
})(window, document);
