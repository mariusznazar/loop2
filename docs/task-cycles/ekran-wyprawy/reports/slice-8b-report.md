Status: done

# Slice 8b — the header of the phone: the sign alone and the menu „⋯”

## Commits (branch `task/ekran-wyprawy`, base `639f3f8d`)

- `0d781882` test: the header in the phone layout (new `tests/view/run-header-phone.test.mjs`, 9 cases, written first)
- `9b523229` test: two corrections of my own test (the `phone` option left undefined meant "phone" through a default; the result of „Zakończ” now takes the focus itself in the case, as the question of D-173 does)
- `2cb04f7d` feat: `src/browser/view/run-header.tsx` (+79 / −15)

Files: `src/browser/view/run-header.tsx`, `tests/view/run-header-phone.test.mjs` (new, about 330 lines). Tree clean after the last commit.

## What was made

`RunHeader` takes an optional prop `phone` (default `false`, so the computer header is untouched where the screen does not tell it). With `phone`:
- „Pauza” / „Wznów” is the same shared main button (`button main dense`) with the sign alone as its text (`❚❚`, `▶︎` with U+FE0E) and the word as `aria-label`;
- the switch of the pace is as before;
- after the end „Koniec przejścia” stays in the header, before „⋯”;
- „⋯” is `ReactMoreMenu` of Slice 3 with „Restart” (focus back to „⋯”), the warning as a line of text in `warning` (only where `tripWarning` gives one) and „Zakończ” (destructive, `takesFocus: true`, so the question of D-173 takes the focus); `shut={ended && windowOpen}` closes an open menu as the end-of-run window opens. „Restart”, the warning and „Zakończ” are not drawn in the row of the header in the phone layout.
A module-level function `menuItems` builds the menu's items. `RunHeader` is well under 200 lines (`tests/quality/test_function_and_file_size.py` passes).

## Checks (command, exit code)

| Check | Exit |
|---|---|
| RED, base of the slice code, tests as in `0d781882`: `npm test -- tests/view/run-header-phone.test.mjs` | 1 (8 failed on assertions or on a missing „⋯” to press, 1 control passed) |
| RED again after the correction `9b523229`, `run-header.tsx` put back to the base for the run and restored: same command | 1 (8 failed, 1 passed: the control case "a header not told it stands in the phone layout … stays the computer header") |
| GREEN: `npm test -- tests/view/run-header-phone.test.mjs` | 0 (9 pass) |
| `npm test -- tests/view/run-header.test.mjs` | 0 (26 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npx eslint src/browser/view/run-header.tsx tests/view/run-header-phone.test.mjs` | 0 |
| `npx prettier --check src/browser/view/run-header.tsx tests/view/run-header-phone.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (after `git add` of the new file) | 0 ("0 errors"); its first run, with `decision:` quotations that began mid-sentence, gave 6 errors, which I corrected (the quotation must begin a sentence of D-515) |

Not run: the full `npm test` and `python -B .the-way/gate/...` (held back, WAY-160). No test failed on my slice that I had to measure on its base; the red runs above are the tests written first.

## Own-work check (WAY-164)

Requirement most likely not met: "„⋯” open when the end-of-run window opens closes, so the header stands with „⋯” closed after „✕”" (D-370, row 20), because it depends on `shut` reaching the control at the very render in which the window opens, with the header hidden. Check: case "a menu „⋯” open when the end-of-run window opens is closed, and after „✕” the header stands with „⋯” closed" opens the menu in a running map run, redraws with the map run ended and `windowOpen` true (menu gone, header hidden), redraws with the window closed (header shown, menu still closed, `aria-expanded="false"`, „Koniec przejścia” present, a click opens the menu again). It passes; with `shut` removed the control would stay open (read from `react-more-menu.tsx`; I did not run that mutation). Mutations considered in my head: warning drawn as a button or left out (case of the menu items), „Zakończ” without `takesFocus` (focus case), word left in the phone text or `aria-label` missing (sign case), phone prop leaking (control case), „Koniec przejścia” moved into the menu (end case). Each has a case.

The focus after „✕” landing on „Koniec przejścia” (second half of row 20 / D-370) is the screen's: `run-screen.tsx:335-345` finds the header button by its text, which still works in the phone layout because „Koniec przejścia” stays a header button. I only wrote the half that is the header's (closed menu).

## Walk (walkthrough.md)

My change alters nothing a user sees in the running product today: `RunHeader` is not told it stands in the phone layout by anything yet (the screen tells it in Slice 17, the game in Slice 18, as my section says), so the product's header is the computer header in every window. The walk of To do point 3 (phone header at 360 px, sizes of 48 × 48 px, the row of 344 px, the menu placed under „⋯”, focus in a real browser, touch) is therefore left to Slice 18, which takes it over; also left to it, and to the stylesheet slices, because jsdom does not apply the phone layout and no CSS is in my *Change*: the 48 × 48 px targets, the row layout and `--space-xs` gaps, the placement of the open menu. Not checked in a browser at all: the phone header; the computer header is covered by the 26 existing cases of `run-header.test.mjs` and by the control case of the new file. No error outside the task's scope seen.

## Other places that state what changed

Searched (whole repository outside `.the-way`, `foundations`, `tests`, `.runs`) for `focusHeaderButton`, `trip-warning`, `.run-header`, and read the header's own comment.
- Changed: the module comment of `run-header.tsx` and the doc of `RunHeaderProps.phone` state the phone layout.
- Named, not changed (outside my *Change*, Slice 17's screen):
  - `src/browser/view/run-entry.ts:142` `runScreen.focusHeaderButton("Restart")` after a restart, and `src/browser/view/run-screen.tsx:117-119` and `:335-338` (finds a `.run-header button` by its text): in the phone layout „Restart” is not a header button, so the call finds nothing; „⋯” takes the focus by its own menu where „Restart” was picked in the menu, but a „Restart” made from the end-of-run window leaves the focus to the screen's handling (the plan's Slice 17 should give it to „⋯”).
  - `src/browser/run-screen.css:240-367` rules of `.run-header` (no rule for the phone row, `.more-menu`, the 48 px targets; the styles of `.more-menu` stand in the shared stylesheet from Slice 3).
  - `guidelines/styleguide-browser-view.md:1173-1176` (the header's „Restart” and „Zakończ” as the buttons of the header in the phone layout too) — a sentence of the screen of a map run that Slice 17/18 or the foundation step may need to read against D-515.
- Repeats of code: the test helpers `sent`, `dead`, `controlsNoting` and `draw` of `run-header-phone.test.mjs` repeat in shape those of `tests/view/run-header.test.mjs` (which is not in my *Change*); `draw` differs (takes `phone`, `onEnd`), `controlsNoting` differs (`onEnd`); I did not merge them into a shared fixture because the second file is outside the slice. The same helper shape stands in several `tests/sim/*.test.mjs` as well.

## Unread material

None of the named material was left unread: read whole `SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`, `guidelines/styleguide-browser-view.md`, `coding.md`, `coding-browser-module.md`, `testing.md`, `src/browser/AGENTS.md`, `run-header.tsx`, `react-more-menu.tsx`, `react-button.tsx`, `tests/view/run-header.test.mjs:1-130` and the parts of it that held the warning and window cases; D-44, D-274, D-370, D-425 and D-515 (D-425 I read only its first 600 characters in the output preview, which hold the limits; the rest of its range I did not open). `loop2-play` and the mock-up: the mock-up lines 60-68, 148-164 and 190-200 only; `loop2-play/SKILL.md` not read, since no walk in a browser was possible.

## Searches not found or unclear

- The plan's *Goal* says "the function `RunHeader` grows by about 40 lines": it grew by about 25 inside the function plus about 45 for `menuItems` and the prop doc; no problem, only a different split.
- D-515 says „Pauza” "drawn by its icon alone" while the task and my section say "by its sign alone" (the sign is text, as D-311 has it after Slice 8a); I followed the task and the code of Slice 8a. The `decision:` quotations quote D-515 as it stands. A reader of D-515 may take "icon" for an icon mask of `assets/icons/`; a word to the foundation step.

## Reaches beyond the dispatch

None beyond the files and entries the handoff names, except: D-274 range read (named by the handoff), `react-button.tsx` whole (not named; read to know what `ReactMoreMenu` composes and how the accessible name is made), `tests/view/shared-controls.test.mjs:4724-4770` and `:4895-4975` (not named; the cases of the menu, for the shape of mine), `src/browser/view/run-screen.tsx:105-125,335-350` and `run-entry.ts` search lines (for the "other places" search).

## Working copies

`.runs/slice-8b/` held a copy of the implementation while I ran the base-state red run; removed before returning. The logs of the check runs (`.runs/slice-8b-*.log`) were removed too. No browser, worktree or screenshot made; no screenshot kept.
