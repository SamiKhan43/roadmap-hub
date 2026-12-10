(() => {
  const key = "rh-backend-http-web-architecture-v1";
  const boxes = [...document.querySelectorAll("[data-lesson]")];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch {}
  boxes.forEach(box => { box.checked = Boolean(saved[box.dataset.lesson]); });
  function updateProgress() {
    const done = boxes.filter(box => box.checked).length;
    const count = document.getElementById("progress-count");
    const fill = document.getElementById("progress-fill");
    if (count) count.textContent = done + " / " + boxes.length + " lessons";
    if (fill) fill.style.width = (boxes.length ? done / boxes.length * 100 : 0) + "%";
    const state = {};
    boxes.forEach(box => state[box.dataset.lesson] = box.checked);
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
  }
  boxes.forEach(box => box.addEventListener("change", updateProgress));
  updateProgress();

  document.querySelectorAll("[data-reveal]").forEach(button => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.dataset.reveal);
      if (!panel) return;
      const opening = panel.hidden;
      panel.hidden = !opening;
      button.setAttribute("aria-expanded", String(opening));
      const icon = button.querySelector("span");
      if (icon) icon.textContent = opening ? "−" : "＋";
    });
  });

  const methodNotes = {
    GET: "A retrieval request. It should not ask the server to change the resource state.",
    POST: "A submission for the server to process. It may create an order or cause another state change.",
    PATCH: "A partial modification. The API contract must define which fields can change.",
    DELETE: "A request to remove the target resource. Its intended effect is idempotent."
  };
  const build = document.getElementById("build-request");
  if (build) build.addEventListener("click", () => {
    const method = document.getElementById("lab-method").value;
    const format = document.getElementById("lab-format").value;
    const path = method === "POST" ? "/api/orders" : method === "PATCH" ? "/api/orders/731" : method === "DELETE" ? "/api/saved-books/42" : "/api/books/42";
    const body = method === "POST" ? '\nContent-Type: application/json\n\n{\n  "book_id": 42,\n  "quantity": 1\n}' : method === "PATCH" ? '\nContent-Type: application/json\n\n{\n  "delivery_note": "Leave at reception"\n}' : "";
    const output = document.getElementById("lab-output");
    output.innerHTML = "<strong>What you designed</strong><pre>" + method + " " + path + " HTTP/1.1\nHost: api.bookshop.example\nAccept: " + format + body + "</pre><p>" + methodNotes[method] + "</p>";
  });

  const links = [...document.querySelectorAll(".side-link")];
  const targets = links.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) links.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    targets.forEach(target => observer.observe(target));
  }
})();