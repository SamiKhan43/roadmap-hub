(() => {
  const key = "rh-backend-fundamentals-phase1-v1";
  const boxes = [...document.querySelectorAll("[data-lesson]")];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch {}
  boxes.forEach(box => { box.checked = Boolean(saved[box.dataset.lesson]); });
  function updateProgress() {
    const done = boxes.filter(box => box.checked).length;
    const count = document.getElementById("progress-count");
    const fill = document.getElementById("progress-fill");
    if (count) count.textContent = done + " / " + boxes.length + " lessons";
    if (fill) fill.style.width = (done / boxes.length * 100) + "%";
    const state = {};
    boxes.forEach(box => state[box.dataset.lesson] = box.checked);
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
  }
  boxes.forEach(box => box.addEventListener("change", updateProgress));
  updateProgress();

  document.querySelectorAll("[data-reveal]").forEach(button => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.dataset.reveal);
      const opening = panel.hidden;
      panel.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
      button.querySelector("span").textContent = opening ? "−" : "＋";
    });
  });

  const scenarios = {
    ok: ["200 · Request completed", "The server identifies the user, checks access, reads their orders and returns the result. The client can now display the order history."],
    missing: ["404 · Resource not found", "The server understood the request, but the requested order does not exist (or is not available to this requester). The client should show a useful not-found message."],
    unauthorized: ["403 · Access denied", "The server must not return another person's private orders. It checks permissions and refuses the operation. Protecting data matters more than satisfying the request."],
    offline: ["No response · Connection failed", "The client could not reach the server. No application response arrived. A good client explains the problem and may offer a safe retry."]
  };
  const run = document.getElementById("run-scenario");
  if (run) run.addEventListener("click", () => {
    const result = document.getElementById("scenario-result");
    const item = scenarios[document.getElementById("scenario-select").value];
    result.innerHTML = "<strong>" + item[0] + "</strong><br>" + item[1];
  });

  const links = [...document.querySelectorAll(".side-link")];
  const targets = links.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    targets.forEach(target => observer.observe(target));
  }
})();