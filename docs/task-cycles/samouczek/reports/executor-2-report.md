Status: done

# Executor report — slice 2 of task cycle "samouczek": the screen Mapy without the old hint

## Status

`done`. One commit: `ce7772fb` (`refactor: :recycle: the screen Mapy holds no hint of the old tutorial`), on branch `task/samouczek`, base `462c6916`. Committed by path. No hook skipped, nothing pushed (the branch has no upstream configured). No full gate run (`npm test` without a file), as instructed.

## Files changed

| File | Lines (+/-) | What |
|---|---|---|
| `src/browser/view/maps-screen.tsx` | +2 / -46 | `WhoHint` removed; the `hints` prop and the `MapsScreenHints` type removed from `MapsScreenControls`; the reading of the tracker (`useStandingHints`, `whoHints`) removed; imports of `HINTS`, `HintId`, `ReactHints`, `useStandingHints`, `HintTracker`, `StandingHint` removed; `SendCard`'s `hint` prop now `hint={null}` (see Choices). `focusClearOfHints` import kept, it is still used by `useJudging`. |
| `src/browser/maps-screen.css` | +0 / -13 | Comment and rule `.send-card-program > .hint-place` removed. |
| `tests/view/hints-maps-screen.test.mjs` | +0 / -448 | Deleted (`git rm`); it tested only that hint. |

Total: 3 files changed, 2 insertions, 507 deletions.

## Checks (each command and exit code)

- `npm test -- tests/view/maps-screen.test.mjs` — exit 0; tests 5, pass 5, fail 0 (about 5 s).
- `npm test -- tests/view/map-page.test.mjs` — exit 0; tests 13, pass 13, fail 0 (about 6 s).
- `npm test -- tests/view/send-card.test.mjs` — exit 0; tests 62, pass 62, fail 0 (about 36 s).
- `npx eslint src/browser/view/maps-screen.tsx` — exit 0.
- `npx prettier --check src/browser/view/maps-screen.tsx src/browser/maps-screen.css` — exit 0.
- `node scripts/build.mjs --check` (the project's `typecheck` script) — exit 0, no output, about 1 s. The speed is short enough that I did not confirm it type-checks by planting an error; treat it as exit 0 with that caveat.
- No failing run occurred, so there is no failing-on-base result to report. No test was written or changed in this slice (the slice deletes one test, and its checks are the three above).
- Not run: `python -B .the-way/elements/common/foundation_check.py` (the slice does not name it); the full gate (by instruction). No check was reported as passing without running.
- Long checks (over 15 minutes): none.

## Own-work check (section 3 of the method)

Requirement: no change a player sees. Check: the page gives the screen no tracker since Slice 1 (`src/browser/view/maps-entry.ts`, the `createMapsScreen` controls, carry no `hints`), so `WhoHint` drew nothing before this slice and draws nothing after it; the removed CSS rule matched only `.send-card-program > .hint-place`, which the screen no longer creates (`hint={null}` makes the card render no slot). The three focused test files pass; `npm run typecheck` script exit 0 (see caveat above); eslint and prettier pass. Walkthrough and UI check: this slice alters no behaviour a user sees, so I did not read `walkthrough.md` or `ui_check.md` (their rules apply only where behaviour changes). Reason: the hint was already not drawn since Slice 1.

## Choices

- **`hint={null}` in `maps-screen.tsx`.** `SendCard` declares `hint: ReactNode` as a required prop, and its comment (`send-card.tsx` line 77) says the card has the hint "built by the screen", null with none. Options: (a) pass `null` now, keeping the slot in `send-card.tsx` (chosen; touches only my *Change*; cost: a dead slot stays until a later slice removes it); (b) delete the `hint` prop in `send-card.tsx` (rejected: that file is outside my *Change*, and the send-card tests still pass a value through it).

## Other places that state what changed

Search: `WhoHint|MapsScreenHints|hints?|controls\.hints|useStandingHints|ReactHints|hint-place|hint-reading|hint-tracker|hints-maps-screen|whoHints` over the worktree (excluding `node_modules`), then a search of `send-card.tsx` for `hint`.

- Changed in my *Change*: `src/browser/view/maps-screen.tsx` and `src/browser/maps-screen.css` as in the table above; `tests/view/hints-maps-screen.test.mjs` deleted. No other file mentions the deleted test.
- Named, not changed (outside my *Change*; the orchestrator decides):
  - `src/browser/view/send-card.tsx` line 181, a comment: "The hint over the list is the screen's." After this slice the screen gives none, so the sentence is now false.
  - `guidelines/styleguide-browser-view.md` line 1607, the "Where in code" pointer of the section "The screen Mapy": "podpowiedź 1 z `src/browser/view/controls/react-hint.tsx`" lists hint 1 among the screen's files. That is stale for the screen; `react-hint.tsx` itself stays (other screens use it). Found in the unread part of the file (see Unread material).
  - `src/browser/styles.css` line 2053, `.hint-place`: unchanged; it is the shared frame rule used by other screens. The removed comment in `maps-screen.css` referred to it, and that reference went with the comment.
- Not stated elsewhere: `src/browser/view/maps-entry.ts` (no `hints` key); `src/browser/kitchen-sink/hint-samples.tsx` and `kitchen-sink.css` (other screens' samples, unrelated).

## Reaches beyond the handoff

- Read `.the-way/task-cycle/change/SKILL.md` and `slice.md` whole (the method's variant "a slice").
- Read `src/browser/AGENTS.md`, which the handoff names, in the session's loaded form (it is the browser-view token rule).
- Ran a grep of `guidelines/styleguide-browser-view.md` for the Mapy card and hint wording (see the search above); this reached its line 1607, outside the part I read whole.

## Working copies

None made. My scratch logs (five files under `.runs/`) were removed; nothing remains from them.

## Defects left uncorrected

- `src/browser/view/send-card.tsx` line 181 comment: now false (named above; outside my *Change*, the orchestrator sends me back or carries it).
- `guidelines/styleguide-browser-view.md` line 1607 pointer: now stale for the screen (named above).

## Unread material

- `guidelines/styleguide-browser-view.md`: read lines 1–930 of 1748 only. The file was truncated at 930. Lines 931–1748 (including the section "The screen Mapy", which this slice touches) are unread; I searched them only by one grep, which found line 1607.
- Read whole: `guidelines/testing.md`, `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, `src/browser/view/maps-screen.tsx`, `tests/view/hints-maps-screen.test.mjs`.
- Read in part: `src/browser/maps-screen.css` lines 620–654 (the handoff's range 628–645 is inside it); `.runs/task-cycles/samouczek/task-frozen.md` lines 38–45 (the handoff's line 42 is inside it).
- Not opened, as the handoff says: `.runs/task-cycles/samouczek/plan.md`.

## Searches not found or unclear

- The project's `typecheck` (`node scripts/build.mjs --check`) finished in about 1 s with no output and exit 0. I did not confirm it actually type-checks the file; this is unclear to me and is the reason for the caveat above.
- `git commit` was first blocked by a PreToolUse hook that printed the repository's git rules; I read them and recommitted with an English-only message and per-line `-m` options. The commit then succeeded. Not a search result, but recorded here for the cycle's process remarks.
