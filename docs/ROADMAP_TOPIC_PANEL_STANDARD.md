# Roadmap Topic Panel Standard

## Purpose

Give learners a predictable way to understand a topic, practise it, and decide when they are ready to move on. Keep each roadmap's existing visual identity and teaching format; this is a content and interaction contract, not a mandate to use one giant shared component.

## Core information for a topic

A topic detail view should provide these items, where they apply:

1. **Context** — topic title, roadmap phase, and current learning position.
2. **Introduction** — a plain-language explanation of what the topic is.
3. **Why it matters** — where the concept is used and why the learner needs it.
4. **Learning goals** — the ideas or skills the learner should be able to explain or use.
5. **Prerequisites** — only genuine prerequisites; do not add artificial gates.
6. **Worked example** — a small, relevant example that demonstrates the concept.
7. **Practice** — an exercise, question, or build task the learner can attempt.
8. **Resources** — when available, a named video, a documentation/article resource, and a practical project or exercise. Links must be relevant to the individual topic; do not disguise generic search pages as selected resources.
9. **Completion check** — observable evidence that the learner understands or can apply the topic.
10. **Navigation and progress** — clear previous/next navigation and an understandable completion state where the roadmap supports it.

A topic does not need a separate section for every item. Combine related information when that makes the lesson easier to read. Do not fill missing content with generic filler.

## Preserve roadmap-specific teaching

- **SQL, PostgreSQL, FastAPI, Redis:** keep the existing lesson drawer and its code, sample data, worked output, practice challenge, and project flows. Improve shared interaction behavior without flattening the technical examples.
- **AI Engineer:** retain the milestone-specific explanations, objectives, exercises, resources, project checkpoints, and completion criteria. Do not replace its connected map or milestone detail model.
- **Backend Engineer:** retain its topic graph, status controls, prerequisite relationships, technical depth, and topic-specific panel sections.
- **Protocols:** retain its protocol-focused mechanism and message-flow explanation, concepts, misconception, and takeaway.
- **DSA and Git & GitHub:** retain their distinct learning interfaces. Apply the same learning goals and accessibility principles without forcing them into a drawer.

## Interaction requirements for drawers and panels

- The panel has an accessible dialog name and exposes modal state correctly when it blocks the page.
- Opening a panel moves keyboard focus into it.
- Tab and Shift+Tab stay inside an active modal drawer.
- Closing a panel returns focus to the control that opened it, when that control still exists.
- A visible close control is available and Escape closes the panel.
- The lesson body can scroll independently, including on small screens.
- Motion respects the user's reduced-motion preference.

## Phase 3 implementation notes

The first implementation step adds shared focus management to the SQL, PostgreSQL, FastAPI, and Redis lesson drawers. It adds dialog semantics to Redis, whose drawer previously lacked them. Existing lesson rendering, roadmap data, progress logic, and map geometry are intentionally unchanged.

AI Engineer, Backend Engineer, and Protocols already have separate panel behavior and should be audited individually before any shared behavior is applied. DSA and Git & GitHub are not drawer-based and should not be converted solely for visual consistency.

## Verification still required

Source inspection is not browser QA. Before merging, test mouse and keyboard opening/closing, focus return, Tab wrapping, Escape, completion controls, narrow mobile viewports, and long lesson scrolling in all four affected roadmaps. Also check that opening a project drawer in SQL/PostgreSQL/FastAPI/Redis still behaves as expected.
