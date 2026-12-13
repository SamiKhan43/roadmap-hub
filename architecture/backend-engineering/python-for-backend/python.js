(() => {
  "use strict";
  const storageKey = "rh-backend-python-engineering-v1";
  const boxes = [...document.querySelectorAll("[data-lesson]")];
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch {}
  boxes.forEach(box => { box.checked = Boolean(saved[box.dataset.lesson]); });

  function updateProgress() {
    const done = boxes.filter(box => box.checked).length;
    const count = document.getElementById("progress-count");
    const fill = document.getElementById("progress-fill");
    if (count) count.textContent = done + " / " + boxes.length + " lessons";
    if (fill) fill.style.width = (boxes.length ? done / boxes.length * 100 : 0) + "%";
    const state = {};
    boxes.forEach(box => { state[box.dataset.lesson] = box.checked; });
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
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

  const objectActions = {
    alias: {
      a: '[ "book", "pen" ]',
      b: '[ "book", "pen" ]',
      arrows: "↘ same object ↙",
      explanation: "Two names point to the same list. Creating an alias does not copy the object."
    },
    mutate: {
      a: '[ "book", "pen", "notebook" ]',
      b: '[ "book", "pen", "notebook" ]',
      arrows: "↘ same changed object ↙",
      explanation: "Appending through cart_b changes the one shared list. Reading cart_a shows the same mutation."
    },
    rebind: {
      a: '[ "book", "pen" ]',
      b: '[ "replacement" ]',
      arrows: "different objects",
      explanation: "Rebinding cart_b changes what that name refers to. It does not rewrite the original list still referenced by cart_a."
    }
  };
  document.querySelectorAll("[data-object-action]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-object-action]").forEach(item => item.classList.toggle("active", item === button));
      const state = objectActions[button.dataset.objectAction];
      document.getElementById("object-a").textContent = state.a;
      document.getElementById("object-b").textContent = state.b;
      document.getElementById("reference-arrows").textContent = state.arrows;
      document.getElementById("object-explanation").textContent = state.explanation;
    });
  });

  const generated = ["read order row 101", "read order row 102", "read order row 103", "read order row 104"];
  let generatedIndex = 0;
  const generatorNext = document.getElementById("generator-next");
  const generatorReset = document.getElementById("generator-reset");
  function resetGenerator() {
    generatedIndex = 0;
    document.getElementById("generator-state").textContent = "Not started";
    document.getElementById("generator-count").textContent = "0 / 4";
    document.getElementById("generator-output").textContent = "The generator has not run yet.";
    generatorNext.disabled = false;
    generatorNext.textContent = "Request next item →";
  }
  if (generatorNext) generatorNext.addEventListener("click", () => {
    if (generatedIndex < generated.length) {
      document.getElementById("generator-state").textContent = "Paused at yield";
      document.getElementById("generator-output").textContent = "yield " + JSON.stringify(generated[generatedIndex]) + " — execution pauses here until the next request.";
      generatedIndex += 1;
      document.getElementById("generator-count").textContent = generatedIndex + " / 4";
      if (generatedIndex === generated.length) generatorNext.textContent = "Request completion →";
    } else {
      document.getElementById("generator-state").textContent = "Exhausted";
      document.getElementById("generator-output").textContent = "The generator has no more values. In Python, the iterator signals completion with StopIteration.";
      generatorNext.disabled = true;
    }
  });
  if (generatorReset) generatorReset.addEventListener("click", resetGenerator);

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