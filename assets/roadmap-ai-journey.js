(() => {
  "use strict";

  const root = document.getElementById("road") || document.getElementById("phases");
  if (!root || root.dataset.aiJourneyReady === "true") return;

  const colors = [
    "#e6cd76", "#c8f36a", "#74d7d0", "#78a9ff", "#b79cff",
    "#ef91ba", "#f2ad70", "#ef8d87", "#e6cd76", "#86b7e8", "#c5a6ef"
  ];
  const svgNS = "http://www.w3.org/2000/svg";
  const isProtocolLibrary = root.id === "phases";
  const main = root.closest("main");
  let phases = [];
  let resizeFrame = 0;
  let phaseObserver;

  document.body.classList.add("ai-journey-page");
  main?.classList.add("journey-main");
  root.dataset.aiJourneyReady = "true";

  function makeStat(label, value, progress) {
    const stat = document.createElement("div");
    stat.className = "journey-stat";
    const strong = document.createElement("strong");
    strong.dataset.journeyStat = value;
    const caption = document.createElement("span");
    caption.textContent = label;
    stat.append(strong, caption);
    if (progress) {
      const track = document.createElement("div");
      track.className = "journey-progress";
      const fill = document.createElement("i");
      fill.dataset.journeyProgress = "";
      track.append(fill);
      stat.append(track);
    }
    return stat;
  }

  function makeStats() {
    const stats = document.createElement("aside");
    stats.className = "journey-stats";
    stats.setAttribute("aria-label", "Roadmap progress summary");
    stats.append(
      makeStat("Topics completed", "completed"),
      makeStat("Overall progress", "percent", true),
      makeStat("Current phase", "phase"),
      makeStat("Topics remaining", "remaining")
    );
    return stats;
  }

  function setupHero() {
    if (!main) return;
    const intro = isProtocolLibrary
      ? main.querySelector(".hero")
      : main.querySelector("#how-it-works") ||
        main.querySelector("#legend")?.previousElementSibling;
    if (!intro || intro.classList.contains("journey-hero")) return;

    intro.classList.add("journey-hero");
    const stats = makeStats();
    const existingGrid = intro.querySelector(".http-hero");
    if (existingGrid) {
      existingGrid.classList.add("journey-hero-grid");
      const children = [...existingGrid.children];
      const copy = children.find(child => !child.matches(".wire-preview")) || children[0];
      copy?.classList.add("journey-hero-copy");
      const wire = children.find(child => child.matches(".wire-preview"));
      if (wire) {
        const aside = document.createElement("aside");
        aside.className = "journey-hero-aside";
        wire.replaceWith(aside);
        aside.append(wire, stats);
      } else {
        existingGrid.append(stats);
      }
    } else {
      const grid = document.createElement("div");
      grid.className = "journey-hero-grid";
      const copy = document.createElement("div");
      copy.className = "journey-hero-copy";
      while (intro.firstChild) copy.append(intro.firstChild);
      const aside = document.createElement("aside");
      aside.className = "journey-hero-aside";
      aside.append(stats);
      grid.append(copy, aside);
      intro.append(grid);
    }

    if (!intro.querySelector("#cta, .journey-cta")) {
      const copy = intro.querySelector(".journey-hero-copy");
      if (copy) {
        const link = document.createElement("a");
        link.className = "journey-cta";
        link.href = "#journeyStart";
        link.textContent = "Explore the journey";
        copy.append(link);
      }
    }
  }

  function setupToolbar() {
    const before = isProtocolLibrary
      ? root
      : document.getElementById("progress") || root;
    let toolbar = document.querySelector(".journey-toolbar");
    let nav = isProtocolLibrary
      ? document.getElementById("phase-nav-bottom")
      : document.getElementById("jump");

    if (!toolbar) {
      toolbar = document.createElement("div");
      toolbar.className = "journey-toolbar";
      toolbar.id = "journeyStart";
      const status = document.createElement("div");
      status.className = "journey-toolbar-status";
      status.innerHTML = 'Current phase: <strong data-journey-current></strong>';
      toolbar.append(status);
      if (nav) {
        nav.classList.add("journey-phase-jump");
        toolbar.append(nav);
      } else {
        nav = document.createElement("nav");
        nav.className = "journey-phase-jump";
        nav.setAttribute("aria-label", "Jump to roadmap phase");
        toolbar.append(nav);
      }
      before.parentElement?.insertBefore(toolbar, before);
    } else {
      nav = toolbar.querySelector(".journey-phase-jump");
    }

    if (!nav) return;
    if (nav.id === "phase-nav-bottom") nav.setAttribute("aria-label", "Jump to protocol phase");
    nav.classList.add("journey-phase-jump");
    if (!nav.children.length) {
      phases.forEach((phase, index) => {
        const link = document.createElement("a");
        link.href = `#${phase.id}`;
        link.textContent = `${String(index + 1).padStart(2, "0")} · ${phase.title}`;
        nav.append(link);
      });
    }

    nav.querySelectorAll("a,button").forEach((link, index) => {
      const target = link.getAttribute("href")?.slice(1);
      const phaseIndex = phases.findIndex(phase => phase.id === target);
      if (phaseIndex >= 0) {
        const phase = phases[phaseIndex];
        link.classList.add("journey-phase-link");
        link.setAttribute("aria-label", `Jump to ${phase.title}`);
        link.title = phase.title;
        link.textContent = String(phaseIndex + 1).padStart(2, "0");
      } else {
        link.classList.add("journey-utility-link");
        if (!link.hasAttribute("aria-label") && !link.textContent.trim()) {
          link.setAttribute("aria-label", `Roadmap navigation ${index + 1}`);
        }
      }
    });
  }

  function sourcePhases() {
    return [...root.children].filter(section =>
      section.tagName === "SECTION" &&
      (section.querySelector(".row > button.card") ||
        section.querySelector(".cards > .topic"))
    );
  }

  function textFrom(node, selectors) {
    for (const selector of selectors) {
      const found = node.querySelector(selector);
      if (found?.textContent.trim()) return found.textContent.trim();
    }
    return "";
  }

  function collectPhases(sections) {
    return sections.map((section, phaseIndex) => {
      const protocolPhase = section.classList.contains("phase");
      const phaseHeader = section.querySelector(".phasehead") ||
        section.querySelector(":scope > .flex");
      const heading = phaseHeader?.querySelector("h2, h3");
      const sourceCards = protocolPhase
        ? [...section.querySelectorAll(".cards > .topic")]
        : [...section.querySelectorAll(".row > button.card")];
      const items = sourceCards.map((card, index) => {
        const row = card.closest(".row");
        const project = /project/i.test(textFrom(card, [".eyebrow"]));
        const completed = Boolean(row?.classList.contains("done") ||
          card.querySelector(".done"));
        return {
          card,
          title: textFrom(card, [".topic-title", ".font-semibold"]) || card.textContent.trim(),
          summary: textFrom(card, [".topic-subtitle", ".text-slate-400"]),
          completed,
          project,
          number: index + 1
        };
      });
      return {
        id: section.id || `journey-phase-${phaseIndex + 1}`,
        title: heading?.textContent.trim() || `Phase ${phaseIndex + 1}`,
        kicker: textFrom(phaseHeader || section, [".phase-num", ".eyebrow"]) ||
          `PHASE ${String(phaseIndex + 1).padStart(2, "0")}`,
        description: textFrom(section, [".phase-desc", ":scope > p"]),
        items
      };
    });
  }

  function curve(points) {
    if (!points.length) return "";
    let path = `M ${points[0].x} ${points[0].y}`;
    for (let index = 1; index < points.length; index += 1) {
      const previous = points[index - 1];
      const point = points[index];
      const middleY = (previous.y + point.y) / 2;
      path += ` C ${previous.x} ${middleY} ${point.x} ${middleY} ${point.x} ${point.y}`;
    }
    return path;
  }

  function addPath(svg, name, pathData) {
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("class", name);
    path.setAttribute("d", pathData);
    path.setAttribute("aria-hidden", "true");
    svg.append(path);
    return path;
  }

  function makePhaseLabel(phase, index, done, count, compact, x, y, width) {
    const label = document.createElement("div");
    label.className = `road-phase ${compact ? "" : index % 2 === 0 ? "left" : "right"}`;
    label.id = phase.id;
    label.style.setProperty("--phase", colors[index % colors.length]);
    label.style.top = `${y}px`;
    if (compact) {
      label.style.left = "104px";
      label.style.right = "12px";
    } else if (index % 2 === 0) {
      label.style.right = `${width - x}px`;
    } else {
      label.style.left = `${x}px`;
    }

    const kicker = document.createElement("div");
    kicker.className = "phase-kicker";
    kicker.textContent = `${phase.kicker} · ${done}/${count}`;
    const heading = document.createElement("h2");
    heading.textContent = phase.title;
    label.append(kicker, heading);
    if (phase.description) {
      const description = document.createElement("p");
      description.textContent = phase.description;
      label.append(description);
    }
    return label;
  }

  function decorateCard(item, phaseIndex, milestoneIndex, x, y, compact, width) {
    const card = item.card;
    card.type = "button";
    card.className = `milestone ${item.project ? "project " : ""}${item.completed ? "completed " : ""}${isProtocolLibrary ? "topic " : ""}`.trim();
    card.style.cssText = `left:${x}px;top:${y}px;--accent:${colors[phaseIndex % colors.length]}`;
    card.setAttribute("aria-label", `${item.title}${item.completed ? ", completed" : ""}`);
    card.dataset.journeyMilestone = "";

    const ring = document.createElement("span");
    ring.className = "node-ring";
    const number = document.createElement("span");
    number.textContent = item.project ? "◆" : String(milestoneIndex + 1).padStart(2, "0");
    ring.append(number);

    const label = document.createElement("span");
    label.className = "node-label";
    if (compact) {
      label.style.cssText = `left:calc(${104 - x}px + 50%);width:${width - 116}px;text-align:left`;
    } else if (x < width / 2) {
      label.style.cssText = "right:calc(100% + 18px);text-align:right";
    } else {
      label.style.cssText = "left:calc(100% + 18px);text-align:left";
    }

    const title = document.createElement("strong");
    title.textContent = item.title;
    const summary = document.createElement("small");
    summary.textContent = item.project ? "Project checkpoint" : item.summary;
    label.append(title, summary);
    card.replaceChildren(ring, label);
    return card;
  }

  function renderJourney(nextPhases) {
    if (!nextPhases.length) return;
    phases = nextPhases;
    const width = root.clientWidth || 1000;
    const compact = width < 720;
    const center = compact ? 50 : width / 2;
    const amplitude = compact ? 20 : Math.min(140, width * .13);
    const step = compact ? 88 : 110;
    const gap = compact ? 160 : 190;
    let y = 0;
    let milestoneIndex = 0;
    const points = [{ x: center, y: 10 }];
    const canvas = document.createElement("div");
    canvas.className = "journey-canvas road";
    canvas.classList.toggle("compact", compact);

    phases.forEach((phase, phaseIndex) => {
      y += gap;
      const labelX = compact
        ? 104
        : phaseIndex % 2 === 0
          ? center - amplitude - 80
          : center + amplitude + 80;
      const labelY = y - gap + (compact ? 4 : 14);
      const phaseDone = phase.items.filter(item => item.completed).length;
      canvas.append(makePhaseLabel(
        phase, phaseIndex, phaseDone, phase.items.length,
        compact, labelX, labelY, width
      ));

      phase.items.forEach((item, index) => {
        const side = milestoneIndex % 2 === 0 ? -1 : 1;
        const x = center + side * amplitude;
        points.push({ x, y });
        canvas.append(decorateCard(item, phaseIndex, milestoneIndex, x, y, compact, width));
        milestoneIndex += 1;
        y += step;
      });
    });

    const destination = { x: center, y: y + (compact ? 70 : 110) };
    points.push(destination);
    const height = destination.y + (compact ? 170 : 210);
    canvas.style.height = `${height}px`;

    const svg = document.createElementNS(svgNS, "svg");
    svg.classList.add("road-svg");
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.setAttribute("width", String(width));
    svg.setAttribute("height", String(height));
    svg.setAttribute("aria-hidden", "true");
    const fullPath = curve(points);
    addPath(svg, "road-edge", fullPath);
    addPath(svg, "road-base", fullPath);
    const progressPath = addPath(svg, "road-progress", "");
    addPath(svg, "road-center", fullPath);
    canvas.prepend(svg);

    const completedSequence = phases.flatMap(phase => phase.items)
      .reduce((sequence, item) => {
        if (sequence.open && item.completed) sequence.count += 1;
        else sequence.open = false;
        return sequence;
      }, { count: 0, open: true }).count;
    if (completedSequence > 0) {
      const progressPoints = points.slice(0, completedSequence + 1);
      progressPath.setAttribute("d", curve(progressPoints));
      try {
        const length = progressPath.getTotalLength();
        progressPath.style.strokeDasharray = String(length);
        progressPath.style.strokeDashoffset = "0";
      } catch {
        progressPath.style.strokeDasharray = "none";
      }
    }

    const destinationLink = document.createElement("a");
    destinationLink.className = "destination";
    destinationLink.href = document.getElementById("mile") ? "#mile" : "#progress";
    destinationLink.style.left = `${destination.x}px`;
    destinationLink.style.top = `${destination.y}px`;
    const core = document.createElement("span");
    core.className = "destination-core";
    const mark = document.createElement("span");
    mark.textContent = "✓";
    core.append(mark);
    const destinationText = document.createElement("span");
    const destinationTitle = document.createElement("h2");
    destinationTitle.textContent = document.getElementById("mile") ? "Final milestone" : "Protocol fluency";
    const destinationCaption = document.createElement("p");
    destinationCaption.textContent = document.getElementById("mile")
      ? "Continue to your final checkpoint"
      : "Review your learning progress";
    destinationText.append(destinationTitle, destinationCaption);
    destinationLink.append(core, destinationText);
    canvas.append(destinationLink);

    root.replaceChildren(canvas);
    root.setAttribute("aria-busy", "false");
    updateSummary();
    updateToolbarStatus();
    observePhases();
  }

  function sourceProgress() {
    const countText = document.getElementById("pct")?.textContent.trim() ||
      document.getElementById("completed-count")?.textContent.trim() || "";
    const [completedText, totalText] = countText.match(/\d+/g) || [];
    const completed = Number(completedText || 0);
    const total = Number(totalText || 0);
    const progressBar = document.getElementById("bar");
    const overallProgress = document.getElementById("overall-progress");
    const percent = Number(overallProgress?.getAttribute("aria-valuenow")) ||
      Number.parseFloat(progressBar?.style.width || "0") ||
      (total ? Math.round(completed / total * 100) : 0);
    return { completed, total, percent };
  }

  function updateSummary() {
    const { completed, total, percent } = sourceProgress();
    const currentIndex = phases.findIndex(phase => phase.items.some(item => !item.completed));
    const phaseIndex = currentIndex < 0 ? Math.max(0, phases.length - 1) : currentIndex;
    const values = {
      completed: total ? `${completed}/${total}` : "0",
      percent: `${percent}%`,
      phase: String(phaseIndex + 1).padStart(2, "0"),
      remaining: total ? String(Math.max(total - completed, 0)) : "0"
    };
    document.querySelectorAll("[data-journey-stat]").forEach(node => {
      node.textContent = values[node.dataset.journeyStat] || "0";
    });
    document.querySelectorAll("[data-journey-progress]").forEach(node => {
      node.style.width = `${percent}%`;
    });
  }

  function updateToolbarStatus(phaseIndex) {
    const index = phaseIndex ?? phases.findIndex(phase => phase.items.some(item => !item.completed));
    const current = phases[Math.max(0, index)] || phases[0];
    const status = document.querySelector("[data-journey-current]");
    if (status && current) status.textContent = current.title;
  }

  function observePhases() {
    phaseObserver?.disconnect();
    const nav = document.querySelector(".journey-phase-jump");
    if (!nav || !("IntersectionObserver" in window)) return;
    phaseObserver = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      if (!visible) return;
      const index = phases.findIndex(phase => phase.id === visible.target.id);
      updateToolbarStatus(index);
      nav.querySelectorAll("a").forEach(link => {
        const active = link.hash === `#${visible.target.id}`;
        if (active) link.setAttribute("aria-current", "step");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    root.querySelectorAll(".road-phase[id]").forEach(phase => phaseObserver.observe(phase));
  }

  function enhance() {
    const sections = sourcePhases();
    if (!sections.length) return;
    setupHero();
    phases = collectPhases(sections);
    setupToolbar();
    renderJourney(phases);
  }

  function scheduleEnhance() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(enhance);
  }

  setupHero();
  const initialSections = sourcePhases();
  if (initialSections.length) {
    phases = collectPhases(initialSections);
    setupToolbar();
    renderJourney(phases);
  }

  const observer = new MutationObserver(scheduleEnhance);
  observer.observe(root, { childList: true });

  window.addEventListener("resize", () => {
    if (phases.length) {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => renderJourney(phases));
    }
  });
})();
