# Executor report: slice 14, the card of a map shows hint 1

**Status:** done with concerns

Concerns, in short: (1) the walk did not check the empty-team sentence on the phone layout; (2) the frame's
placement and the width of the program row are a CSS choice made in `maps-screen.css`, which the handoff's
Change list did not name (see "Reaches beyond the dispatch"); (3) the redraw after mount in `WhoHint` is a
choice made to satisfy a precondition of `tests/view/hints-maps-screen.test.mjs` (see "Choices").

## Files changed and commit

Commit: `79de8d87` on branch `task/samouczek` (base `86a0461184be78678ea65409cfddb232c54d158b`), committed by path.

| File | Added | Removed |
|---|---|---|
| `src/browser/view/maps-entry.ts` | 3 | 1 |
| `src/browser/view/maps-screen.tsx` | 66 | 2 |
| `src/browser/maps-screen.css` | 13 | 0 |

`src/browser/maps-screen.css` is outside the section's Change list; see "Reaches beyond the dispatch".

What the change does:
- `maps-entry.ts`: the entry adds `"hints"` to the store picks and gives the screen `hints: store.hints` among its controls.
- `maps-screen.tsx`: `MapsScreenControls` gets an optional `hints` (`standing`, `stood`, `closed`). `MapsView` asks `standing({ mapCard: open !== null })` while it draws and keeps the hints whose place is `whoGoesProgram`. A new component `WhoHint` draws them with `ReactHints` (shared control, `react-hint.tsx`), with `closed`/`stood` wired to the tracker. `CharacterRow` gets a `hint` prop and renders it as the first child of its `.maps-who-program` div, so it is only drawn for the first character of the team. Nothing is drawn while the team is empty, since there is no row.
- `maps-screen.css`: `.maps-who-program` gets `position: relative` and `width: 100%`; `.maps-who-program > .hint-place` is positioned absolutely with `bottom: 100%`, so the frame stands over the lines above the list „Program:” and does not push the rows down.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Focused, first run (before the redraw in `WhoHint`) | `npm test -- tests/view/hints-maps-screen.test.mjs` | 1 | 3 pass, 1 fail: "after the next Wejdź ..." failed at its precondition "the frame of hint 1 reported that it stood" (no `stood` call after mount, because the screen was not in the page at its first draw) |
| Focused, final | `npm test -- tests/view/hints-maps-screen.test.mjs` | 0 | 4 of 4 pass |
| Focused | `npm test -- tests/view/maps-screen.test.mjs` | 0 | 53 of 53 pass |
| Focused | `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK (FILE_LIMIT 800, FUNCTION_LIMIT 200 in `tests/quality/eslint-size-rules.mjs`; `maps-screen.tsx` is about 700 lines) |
| Format | `npx prettier --check` on the three files | 1 first, then 0 | `maps-screen.tsx` was flagged; `npx prettier --write` on it, then the check passes |
| Lint | `npx eslint src/browser/view/maps-screen.tsx src/browser/view/maps-entry.ts` | 0 | clean |

Not run, on purpose: the whole gate (`npm test` with no file), which the handoff forbids to me. The
foundation check and the instruction check were not run by me either.

## Own-work check

Requirement that my work most likely misses: hint 1 must stand on the card of an open map above the list
„Program:” of the first character, and must end only at the next „Wejdź”, never on leaving Mapy (C21, C12,
To do 1 and 7). Check: the walk below, plus the four cases of the focused test file. The walk found one
fault, now fixed: at first the frame took the width of the program's content, about 144 px, and was tall
and narrow. The fix is `width: 100%` on `.maps-who-program`, after which the frame spans the section.

## Walk (`walkthrough.md`), local start, Playwright CLI 0.1.22

The start: `npm run local`, `https://127.0.0.1:51318`. Stopped with `npm run local:stop` after the walk;
the browser was closed.

Plan and verdicts:

| Case | By what | Verdict |
|---|---|---|
| Desktop, new account, team empty: card of Skraj lasu shows „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” and no hint | Playwright CLI, 1280 × 720, no touch, account `walk14@example.test` | PASS (0 `.hint`) |
| Desktop: after Ala is created, the card shows one hint with its data text above the first character's „Program:”; „Wejdź: Ala, mapa Skraj lasu” is reachable | same page, measured with `getBoundingClientRect` and `elementFromPoint` | PASS. Frame 379–427 px high, name 383–401, resurrection line 405–423, „Program:” 431, „Wejdź” 479–501 is the top element at its centre |
| Desktop: leave Mapy (Siedziba), come back to the card before any „Wejdź”: hint stands again, no `closed` | same page | PASS (1 frame) |
| Desktop: click „Wejdź”: the run starts (`#/postac/1/przejscie`) | same page | PASS |
| Desktop: after the first map run starts, Mapy with the card open: no visible hint | same page | PASS (0 visible; the run screen's own hints are hidden, not visible on Mapy) |
| Phone 360 × 740 with touch, new account `walk14b@example.test`, team empty: card with no hint | `.playwright/cli.phone.config.json` | NOT CHECKED: I created the account and Ala before opening the card, so no empty-team reading on the phone |
| Phone: card with Ala: one hint 318 px wide (x 21–339) in a 360 px window, no horizontal scroll, no text overflow inside the frame; name 878–926, hint 872–953, „Program:” 968; „Wejdź” (scrolled into view) is the top element at its centre; „✕” 48 × 48 | `run-code` with `tap`, `eval` | PASS |
| Phone: leave and come back by tap: hint stands again | same | PASS |
| Phone: tap „Wejdź”: the run starts | same | PASS |
| Phone: Mapy card after the run: no visible hint, no sideways scroll | same | PASS |
| Side observation | the login card before sign-in shows „2 errors” in the console; not investigated (likely the mail `ESOCKET` the skill calls expected, unverified). Also `.first()` on text „Skraj lasu” hit a hidden element of the run screen once; I used `a[href="#/mapy/forestEdge"]` instead. That is my probe's quirk, not the product's | noted |

Not checked: the phone empty-team case (above); Firefox and Edge; the whole page measurement of
`loop2-play` (`controlsSmallerThan48` for the whole screen), only the frame and its „✕” were measured;
the hint's out-of-reach effect on the name link (accepted by the styleguide, not measured); no screenshot was
taken, so nothing was shown to the human and no `ui_check.md` place was needed.

## Reaches beyond the dispatch

- `src/browser/maps-screen.css`, changed by me: outside the section's Change list. The styleguide's rule
  "A stylesheet of its own for each screen" puts screen rules in the screen's sheet, and the placement
  needs them. It is the sheet of Mapy, not of the shared part.
- `.claude/skills/loop2-play/SKILL.md`: read lines 1–250 only; see "Unread material".
- Read in part only: `react-hint.tsx` (lines 1–60, 120–160, 300–374), `run-screen.tsx` (lines 80–280),
  `tests/view/page-document.mjs` (lines 93–118, from a grep), `tests/quality/eslint-size-rules.mjs` (thresholds, by grep).
- Read whole: the three guidelines the section names (`styleguide-browser-view.md`, `coding.md`,
  `coding-browser-module.md`), `src/browser/AGENTS.md`, `hint-tracker.ts`, `maps-entry.ts`,
  `maps-screen.tsx`, `tests/view/hints-maps-screen.test.mjs`, D-482 (`foundations/decisions.md:13974-14055`),
  `walkthrough.md`, `ui_check.md`, `.the-way/task-cycle/change/SKILL.md`, `slice.md`.

## Choices

1. **Placement by CSS, not by DOM order alone.** The frame is an absolutely positioned place with its
   bottom edge at the top of the program row, so it stands over the name and the lines above. Rejected: the
   stack's usual zero-height place in the flow (the `.hint-place` default), which would start the frame at
   the program row and cover „Wejdź” when the frame is tall. Cost if wrong: a taller frame (longer words,
   narrow phone) may reach the program row, which is still above „Wejdź”; the walk saw no such case.
2. **`.maps-who-program` takes `width: 100%`.** Rejected: a frame of the program's content width (144 px
   at desktop, too narrow). Cost if wrong: the program row fills the width of the member, which the walk did
   not show as a visible change (label and select stay at the left); a narrower design would need another rule.
3. **`WhoHint` draws once more after mount** (a `useEffect` that bumps a state, so `ReactHints` measures again
   when the frame stands in the page). Reason: `createMapsScreen` draws before the page places the element,
   and `react-hint.tsx` counts no stood for a frame outside the page. The test's precondition needs the
   stood call without a later update. Rejected: changing `react-hint.tsx` to measure in a passive effect,
   since it is a shared control used by the run screen and outside this slice. Cost if wrong: one extra
   render per mount of the screen; a frame could be counted a moment late if the page placed the element
   after the effect ran (the walk did not see that).
4. **The screen asks `standing({ mapCard: open !== null })`** and keeps only `whoGoesProgram`. Rejected: asking
   for `mapCard: team non-empty`; with an empty team no row is drawn, so no frame and no `stood` follow,
   which the test expects.

## Other places that state what changed

none. The change alters no count, name, list or path that a file states. The styleguide's „Hints of the tutorial”
already states the place of hint 1 (above „Program:”, over the name and lines, so that „Wejdź” stays uncovered).

## Working copies

- `.runs/executor-14/` (check logs, a copy of `maps-screen.tsx` from before prettier, the local start's log):
  removed with `rm -rf` before this report was written.
- `.playwright-cli/` in the worktree (browser session files of the walk): removed.
- `dist/` in the worktree is the product's build output of `npm run build` / `npm run local`, not a copy of mine;
  it stays as the build leaves it, and is ignored by git.

## Unread material

- `.claude/skills/loop2-play/SKILL.md` lines 251–499 (the Playwright MCP way, the screenshot section).
- `foundations/decisions.md` D-04, D-207, D-329 (named by the handoff, not read).
- `foundations/invariants.md:1428-1437` (function-and-file-size) and `foundations/part_map.md:3-33` (browser-view): not read.
- `src/browser/view/react-hint.tsx` lines 60–120 and 160–300; `run-screen.tsx` lines 1–80 and 280–399.
- `plan.md` and `task.md`: not read, as the handoff copied the needed passages.

## Searches not found or unclear

- The login card's console errors before sign-in: not identified (see the walk).
- Whether a frame counted in a late effect is counted once per mount in the real page: not verified in the page
  beyond the walk.
