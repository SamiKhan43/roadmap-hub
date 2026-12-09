# AI Engineer and Backend Engineer Panel Review

## AI Engineer

The milestone panel is intentionally modal: it sets `aria-modal="true"`, has a labelled dialog, and already moves focus to its close button when opened. Its close handler restores focus to the milestone node. The missing behavior was a keyboard focus trap. A small page-specific helper now keeps Tab and Shift+Tab within the open panel.

The page also used Left and Right arrow keys to move between roadmap nodes globally. When a panel was open, those keys could move focus out of the lesson—including while a learner was interacting with panel content. The handler now ignores arrow navigation while the panel is open and while focus is inside an editable control. It also no longer jumps to the first roadmap node when the current focus is not a roadmap node.

## Backend Engineer

The backend topic panel is a non-modal side panel on desktop (`aria-modal="false"`). It deliberately leaves the roadmap available alongside the panel, so applying a modal focus trap would misrepresent its interaction model. It already remembers the previously focused element, restores focus on close, provides an Escape shortcut, and exposes a close control. On narrow screens it uses a scrim; that responsive behavior should be checked in a browser before changing its modal semantics.

## Scope

This review preserves both roadmaps' existing learning content, topic relationships, status controls, checklists, and connected-node layouts. It makes no content or visual redesign changes.

## Verification still required

Source checks confirm the AI panel helper is linked, the panel remains labelled and modal, and the global arrow-key handler no longer hijacks focus while the panel is open. Browser tests are still required for Tab wrapping, Escape, focus return, mobile behavior, and interactions with project checklists.
## Other roadmap interfaces checked

- **Protocols:** its lesson drawer already has a labelled modal dialog, moves focus to the close button, traps Tab and Shift+Tab, closes with Escape, and restores focus to the launching control. No additional generic drawer helper is needed.
- **DSA:** its topic inspector is explicitly non-modal (`aria-modal="false"`) and restores focus when closed. It is part of a larger single-page application with separate knowledge-map, visualizer, and problem-lab views. It should remain an inspector rather than being converted into a modal lesson drawer. Its narrow-screen scrim and keyboard behavior need viewport testing.
- **Git & GitHub:** this is a documentation-style learning guide, not a topic drawer. It moves focus to the lesson or scenario heading after navigation, supports browser history, and closes mobile navigation with Escape. Its navigation and content structure should remain distinct.

These findings complete the source-level interaction review of all 11 roadmap interfaces. They do not replace browser testing.