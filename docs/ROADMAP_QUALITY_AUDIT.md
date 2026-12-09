# Roadmap Hub Quality Audit

Audit date: 2026-12-09  
Scope: the 11 learning roadmaps linked by the shared navigation.  
Branch: `roadmap-quality-audit`

## Audit approach

This is a source-level audit of the current default-branch HTML, CSS, and JavaScript. It identifies confirmed implementation differences and areas requiring browser verification. It does not claim that a visual/runtime bug is confirmed unless the source proves it. The connected-node/branch/phase roadmap presentation is intentionally out of scope for redesign and must be preserved.

## Roadmap inventory

The shared navigation currently registers these 11 roadmap destinations:

1. AI Engineer — `ai-engineer-roadmap/`
2. Backend Engineer — `backend-engineer-roadmap/`
3. FastAPI — `fastapi-roadmap/`
4. Auth & Authorization — `Auth-roadmap/`
5. SQL — `sql-roadmap/`
6. PostgreSQL — `postgres-roadmap/`
7. Redis — `redis-roadmap/`
8. HTTP — `http-roadmap/`
9. Protocols — `protocols/`
10. Data Structures & Algorithms — `dsa/`
11. Git & GitHub — `git-github/`

AI & Machine Learning is also a separate learning library/module linked in navigation, but it is not one of the 11 roadmap destinations above.

## Findings from source inspection

### P0 — Shared experience is not yet a single system

The 11 pages use several different implementation approaches:

- AI Engineer has a large, self-contained page with bespoke CSS and its own detail-panel implementation.
- Backend Engineer has a separate, large custom page and its own panel, tabs, progress and search implementation.
- DSA is split across a dedicated stylesheet and multiple JavaScript modules.
- Git & GitHub has its own content and UI scripts and a different learning-guide layout.
- Auth, FastAPI, HTTP, PostgreSQL, Redis, SQL and Protocols share some assets, but not a single consistent page structure or identical feature set.
- Some pages load `roadmap-hub-theme.css`; others use `roadmap-ai-design.css`; AI Engineer and DSA use substantially bespoke styling.

**Impact:** a fix or improvement made to one roadmap does not automatically improve the others. Small differences in spacing, typography, panel behavior, navigation and progress presentation can accumulate.

**Action:** define shared visual tokens and reusable interaction contracts first. Do not force a risky full rewrite or flatten the roadmap map into cards.

### P0 — Navigation and catalog need one verified source of truth

The shared navigation maintains its own roadmap registry in `assets/hub-nav.js`. The homepage also has its own roadmap-card markup/data. These can drift apart as roadmaps are added or renamed.

**Action:** compare the homepage cards, shared navigation registry, and actual deployed destinations. Then move the roadmap metadata into one small shared data source (or add a validation script that checks all three) without changing public URLs.

### P1 — Topic detail experiences differ

The source shows different panel/drawer implementations and content conventions:

- AI Engineer detail panel includes learning objectives, concepts, exercises, resources, related projects and completion criteria.
- Backend Engineer has a custom panel and stage/topic-specific content.
- FastAPI, PostgreSQL, SQL and Redis share a similar generated topic-panel pattern.
- Auth and Protocols use a different journey implementation.
- DSA and Git & GitHub use distinct learning interfaces.

**Impact:** learners cannot rely on a consistent pattern when moving between roadmaps.

**Action:** standardize the minimum topic-detail contract: summary, why it matters, learning objectives, prerequisites (when applicable), explanation, practice, resources, and a clear completion check. Keep roadmap-specific advanced sections optional.

### P1 — Progress and persistence require a cross-roadmap test

Several pages load the shared Supabase application scripts, while AI Engineer and Git & GitHub use their own progress code paths and DSA has a dedicated progress module. The pages also contain different milestone and progress UI.

**Impact:** the presence of shared account scripts does not prove that all roadmaps save and restore progress consistently.

**Action:** test each roadmap logged out and logged in (where account features are enabled): mark complete, refresh, revisit, reset, and verify isolation between roadmaps. Do not change persistence keys or migrate saved progress until compatibility is understood.

### P1 — Accessibility and responsive behavior need page-by-page verification

The pages expose different navigation, dialog, tab and search patterns. Some use modal drawers; others use non-modal panels or separate section navigation.

**Action:** verify keyboard access, focus return, Escape handling, visible focus, accessible labels, reduced-motion behavior, touch target sizes, narrow viewport overflow and panel scrolling on every roadmap.

### P2 — Asset loading and dependencies are not uniform

Pages load different combinations of Tailwind CSS, shared theme styles, Lucide, Google Fonts, loading placeholders, Supabase scripts and roadmap-specific assets.

**Action:** inventory dependencies before consolidating. Remove only genuinely unused dependencies after testing; do not delete a script just because another page does not use it.

## Roadmap-specific audit queue

| Roadmap | Source-level characteristics | What to inspect next |
|---|---|---|
| AI Engineer | Bespoke page; custom hero, phase navigation, modal detail panel, learning objectives, exercises and resources. | Confirm node rendering, panel focus/close behavior, mobile map usability, and resource completeness. Preserve its existing road/branch map. |
| Backend Engineer | Large custom implementation; tabs, search, progress, topic panel, projects and system-design content. | Verify the reported empty progress state, all tabs, search/filter behavior, panel semantics, and mobile overflow. |
| FastAPI | Shared theme/navigation assets; generated phase map and topic/project panel. | Compare node and panel styling with SQL/PostgreSQL/Redis; verify resources, progress and mobile layout. |
| Auth & Authorization | Shared theme plus additional roadmap design CSS and a separate journey script. | Check for CSS collisions, phase navigation, topic/project panel consistency, progress and responsive behavior. |
| SQL | Shared theme/navigation and generated roadmap pattern. | Check all five learning levels, topic order, detail panel, resources and progress totals. |
| PostgreSQL | Shared theme/navigation and generated roadmap pattern. | Check all phases, prerequisite order, technical accuracy, topic panel and progress totals. |
| Redis | Shared theme plus additional roadmap design CSS and shared journey script. | Check map rendering, lesson detail completeness, resource links, progress and style consistency. |
| HTTP | Shared theme plus additional roadmap design CSS and a large topic dataset. | Check long-content readability, topic navigation, search, panel scrolling, mobile behavior and source links. |
| Protocols | Shared navigation plus roadmap design CSS and a separate journey script. | Check whether its topic panel and progress interactions match the common roadmap contract. |
| DSA | Dedicated CSS and modular JavaScript for curriculum, lessons, problems, visualizers and progress. | Test every module, search results, visualizer controls, mobile navigation, keyboard behavior and progress restoration. |
| Git & GitHub | Separate content/UI scripts; learning-guide structure, side navigation, progress and interactive Git model. | Check side navigation, search, interactive model, progress behavior and whether the learning-guide format is intentionally distinct. |

## Recommended implementation order

1. Complete a browser QA pass on all 11 pages and record reproducible bugs.
2. Fix the shared navigation/catalog drift without changing any roadmap URLs.
3. Establish shared design tokens and a small set of reusable UI primitives.
4. Standardize topic-panel behavior and accessibility while preserving each map's layout.
5. Fix roadmap-specific bugs in small groups, starting with the most inconsistent implementations.
6. Audit and improve curriculum ordering, prerequisites, explanations and resource links separately from UI changes.
7. Run regression checks for desktop, mobile, keyboard use and progress persistence.

## Non-goals

- Do not replace the connected-node roadmap maps with ordinary cards or a vertical checklist.
- Do not add decorative animations, gradients or dashboard widgets without a clear usability benefit.
- Do not rewrite all 11 pages at once.
- Do not claim that a roadmap has been browser-tested when only its source has been inspected.
- Do not remove or rename existing roadmap routes.
