(() => {
  const key = "rh-backend-network-fundamentals-v1";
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
      const icon = button.querySelector("span");
      if (icon) icon.textContent = opening ? "−" : "＋";
    });
  });

  const labs = [
    ["dns-run", "dns-case", "dns-result", {
      known: ["Cached answer", "The resolver can return the cached record while it remains valid. Your device can move on to contacting the destination; it does not need to repeat the full lookup."],
      miss: ["Resolver needs an answer", "The recursive resolver may query other DNS servers in the hierarchy, follow referrals, obtain the needed record and cache it according to its TTL."],
      bad: ["Name resolution did not provide a usable address", "The client cannot proceed using that result. The cause might be a missing record, a typo, a DNS configuration issue or another resolution problem."]
    }],
    ["transport-run", "transport-case", "transport-result", {
      file: ["TCP is a natural fit", "A file transfer normally needs complete, ordered data. TCP provides a reliable ordered byte stream, although application protocols can also choose other transports and reliability mechanisms."],
      voice: ["UDP can be a useful fit", "For real-time media, late data may be less useful than fresh data. UDP avoids providing transport-level retransmission and ordering guarantees by itself; the media application decides how to handle loss."],
      db: ["TCP is commonly used", "Many database protocols use TCP because they benefit from a reliable ordered byte stream between the client and database server."]
    }],
    ["journey-run", "journey-case", "journey-result", {
      dns: ["Not necessarily DNS", "The name already resolved. Investigate the next stages: network reachability, the destination address, firewall or routing behavior, and whether the expected service is listening."],
      port: ["Correct: investigate the next layer", "A resolved IP address does not prove that a service is reachable. Check the network path and whether the expected service is listening on the expected port. Then continue upward through TLS and the application protocol."],
      tls: ["Do not skip verification", "Disabling certificate verification weakens security and does not fix the underlying connection problem. Diagnose the failing stage instead."]
    }]
  ];
  labs.forEach(([buttonId, selectId, resultId, cases]) => {
    const button = document.getElementById(buttonId);
    if (!button) return;
    button.addEventListener("click", () => {
      const item = cases[document.getElementById(selectId).value];
      const result = document.getElementById(resultId);
      result.innerHTML = "<strong>" + item[0] + "</strong><br>" + item[1];
    });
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