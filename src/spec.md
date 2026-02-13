# Specification

## Summary
**Goal:** Remove the mini-game progression flow and make the app a fully content-based romantic experience (story/letter content plus proposal), with all key routes accessible directly.

**Planned changes:**
- Remove any route-guard/progression logic that redirects users into `/game*` or `/letter*` routes, ensuring `/`, `/long`, `/story`, `/story/chapter1`..`/story/chapter5`, and `/proposal` are directly accessible.
- Update the Start page to remove game-related navigation and copy; replace with English-only copy and clear navigation into the content experience (e.g., `/long` and/or `/story`) and optionally `/proposal`.
- Remove the global games UI layer by eliminating the ProgressIndicator (or ensuring it never renders) and remove any remaining game/progress UI references across the app.
- Update the proposal page to be English-only and remove any references to playing/completing games, while keeping the celebration interaction working.
- Remove router registration/imports for `/game1`..`/game5` and any letter routes that exist only to support the game flow (retaining letter pages only if they remain directly reachable without prerequisites).

**User-visible outcome:** Users can navigate directly to the long letter/story chapters and the proposal page without being redirected into any game flow, and the UI/text no longer mentions games or progress.
