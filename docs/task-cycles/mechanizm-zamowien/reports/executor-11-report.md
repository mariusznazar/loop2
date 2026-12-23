# Report: executor of slice 11

**Status:** done with concerns (the foundation check exits 1 on an error outside the slice; the two-line layout was not seen in a browser).

## Commits and files

Commits `ab3f554a`, `511d6910` and `1ebf8732` (the last: stylesheet comments, outside *Change*; `maps-screen.css` 2 / 1, `run-screen.css` 2 / 2, `styles.css` 1 / 1) (base `6372d1bb`). Lines added / removed in `ab3f554a`; `511d6910` changes only the new test file, dropping an assertion that fixed the block markup of the lines:

- `src/browser/view/trip-lines.ts` 13 / 5
- `src/browser/view/send-card.tsx` 10 / 6
- `src/browser/view/run-header.tsx` 26 / 21
- `src/browser/view/end-window.tsx` 12 / 3
- `guidelines/styleguide-browser-view.md` 1 / 1
- `tests/view/trip.test.mjs` 6 / 7
- `tests/view/entry-warnings.test.mjs` 195 / 0 (new)

## Checks

- Test written first: `npm test -- tests/view/entry-warnings.test.mjs` exit 1 before the code (assertions failed: the list sentence was missing, and the header and end window had no block of lines).
- After `1ebf8732`: `npx prettier --check` on the three stylesheets exit 0; `npm test --` for `entry-warnings` (16/16), `run-controls-look` (12/12) and `shared-controls` (183/183) each exit 0; the foundation check exit 1 with the same single error.
- After `511d6910`: `tests/view/entry-warnings.test.mjs` exit 0, 16/16; `npx eslint` on it exit 0; the foundation check exit 1 with the same single error.
- After the code, each `npm test -- <path>`, run one at a time:
  - `tests/view/entry-warnings.test.mjs` exit 0, 16/16 (run again after the quotation fix below: exit 0)
  - `tests/view/trip.test.mjs` exit 0, 8/8
  - `tests/view/send-card.test.mjs` exit 0, 62/62
  - `tests/view/run-header.test.mjs` exit 0, 26/26
  - `tests/view/run-header-phone.test.mjs` exit 0, 9/9
  - `tests/view/end-window.test.mjs` exit 0, 17/17
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 with 2 errors. One was mine (`entry-warnings.test.mjs:161`, the D-515 quotation did not begin a sentence); fixed by quoting the whole sentence. Second run exit 1 with 1 error: `foundations/invariants.md:1551: craftsman-first-maps reads test and no test cites it`. `git grep "invariant: craftsman-first-maps" 6372d1bb -- . ':!*.md'` finds no line, so the base has the same state; I did not run the check itself on a copy of the base.
- `npx eslint src/browser/view tests/view/entry-warnings.test.mjs tests/view/trip.test.mjs` exit 0; `npx prettier --check` on the changed test exit 0.
- Not run: full `npm test` (forbidden by the handoff).

## Own-work check

The requirement I judged most likely unmet: the list sentence stands whatever the chest holds, and the listed items are left out of the clipped total. The new test runs all four places with an empty chest; the case "the list alone" has 3 sticks and 4 listed stones under a cap of 5, so counting the stones would add the clipped sentence. It passed (16/16). "Wejdzie: …" leaving out listed items comes from `sendTake` of an earlier slice; I did not change or re-test it in the card.

## Walk and screen

No walk: the section of the plan gives none, since no map of the game has a list, so a player sees no new behaviour. Some maps do have `carryIn`, so the clipped line can show in the running game; its text is the same, now inside an unstyled `div` in the header and the end window.
**Screenshot unchecked:** I started no browser. That two sentences stand one under another in the header and in the end window rests on block layout of the `div`; jsdom lays nothing out, and the state with two lines is not reachable in the game without laid data.

## Choices

- `tripWarning` renamed to `tripWarnings`, as it now returns a list; rejected: keeping the name. Cost if wrong: a rename in four files.
- The list sentence is taken from `keptOutSentence` of `map-lines.ts` (slice 10), so the words stand once.
- Header and end window wrap the lines in one plain `div`, only where there is a line, so that in their flex rows each sentence takes its own line with no change of a stylesheet (none is in *Change*). Rejected: a CSS rule. The card is a column and needs none.
- Menu keys are `trip-warning: <sentence>`.
- Existing assertions in `trip.test.mjs` now expect `[]` and a one-item list instead of `null` and a string; the cause is the requirement (a list in place of one or none). The sentences and conditions are unchanged.

## Other places that state what changed

Searched with `rg -U` over tracked files for "warning of a cut", "cut trip plan", "clipped-plan line/warning", "przyciętym planie", "o przyciętym", `tripWarning`.

- Changed: the comments in `run-header.tsx` and `send-card.tsx`, the styleguide point of the end window.
- Changed outside my *Change*, sent back by the orchestrator (comments only, commit `1ebf8732`): `src/browser/styles.css:1730`, `src/browser/run-screen.css:233`, `src/browser/maps-screen.css:536`, each now naming the list of items that do not go in beside the clipped plan.
- Named only, outside my *Change*:
  - `src/browser/kitchen-sink/run-control-samples.tsx:126` — sample of the menu with the warning of a cut plan (still true of the sample)
  - `foundations/decisions.md:12342, 12423, 12884, 12899` and D-515 (around line 13120) — „Restart” with "the warning of a cut trip plan"; D-188 holds the list sentence, these entries name only the first
  - `foundations/decisions.md:7385` — the height the warning of a cut trip plan reads (still true)
  - test comments and names in `run-header.test.mjs`, `run-header-phone.test.mjs`, `end-window.test.mjs`, `send-card.test.mjs` (still true of their cases)
- Repeat: the map of sentences to `<p className="trip-warning">` stands in `send-card.tsx`, `run-header.tsx` and `end-window.tsx` (the last two with the `div`). It was one line repeated in the same three places before. Not merged: a shared component would need a new file outside *Change*.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `ui_check.md`, `walkthrough.md` — the method names them.
- `src/browser/view/map-lines.ts` (`keptOutSentence`) — the sentence of slice 10.
- `tests/view/map-page-setup.mjs`, `tests/sim/laid-map.mjs` — setup of the new test.
- Grep of `src/browser/run-screen.css` and `styles.css` for rules of the two rows — to decide on the `div`.

## Working copies

`.runs/executor-11/` (an edit script and check logs) — removed. An edit script written by a first, refused command did not reach the disk.

## Unread material

- none. The first output of `guidelines/styleguide-browser-view.md:1-104` and `guidelines/testing.md:1-154` was truncated by the tool; both ranges were then read with Read, after the first commit.
- `src/browser/AGENTS.md` and both coding guidelines: read whole.
- `.runs/task-cycles/...` passages: as copied in the handoff.

## Searches not found or unclear

none

## Three follow-ups sent by the orchestrator

Commits, each by path, on top of slice 12's `91b1ec35`:

1. `3fa3d58f` — `EndWindowView` was over the 200 lines of D-425 (put over by `ab3f554a`, which the earlier checks of this report did not cover). The buttons at the bottom moved into `EndWindowButtons` in the same file, with the warnings they draw; no change of behaviour. `npm test --` for `tests/quality/test_function_and_file_size.py` (2 tests), `end-window` (17/17), `end-window-lines` (12/12) and `entry-warnings` (16/16) each exit 0.
2. `58554b27` — the card comment of `src/browser/maps-screen.css` and the head of `tests/view/send-card.test.mjs` name the three `trip-warning` lines. `send-card` 62/62 exit 0. Both files are outside my *Change*.
3. `46a81f11` — `src/browser/run-screen.css` (outside my *Change*): each column of the header's bars has `min-width: max-content` in the computer layout, and the phone block resets it to 0. In the computer layout the column of an order is then wider than the other one, so the two are not of equal width there.
   - Headless Chromium (`playwright-cli`, 11 GB free) on a static page: `RunHeader` rendered from the build with orders laid on Las and the stylesheets of `dist/public`; this is not the running game. Widths 1280, 1344 and 1920 (computer) and 360, 390 and 800 (phone).
   - Before: the order's label took two lines at every computer width. After: every label on one line, the header one row (40 px; 90 px with the two warnings of an entry, one under the other), no element past the header's right edge, no page scroll to the side.
   - Phone layout: figures the same before and after. Hatchet and kit labels on one line. With three requirements (streak, beaten attacks, kit), laid only, two labels wrap at 360 and 390 px; left as is, since one line each does not fit the width.
   - No test added: jsdom lays nothing out. `run-header-look` 13/13, `run-header` 26/26, `run-header-phone` 9/9, `run-screen` 27/27, `run-screen-phone-look` 9/9, `run-controls-look` 12/12, `end-window` 17/17, `tutorial-first-run-steps` 5/5, `tutorial-step` 32/32, `shared-controls` 183/183, `tests/quality/test_quality_invariants.py` 8 tests, each exit 0.
   - Styleguide: I found no point that fixes equal widths or the lines of a label; it says the name and numbers stand over the bar. Tried and dropped: `flex-shrink: 0` on the group (no effect) and a grid (worked, but contradicted the declarations `run-header-look.test.mjs` holds).

The "Screenshot unchecked" line above: the measurement of 3 also showed the two warnings of an entry one under the other in the computer header. The end window was not looked at, and no screenshot was taken.

Working copies of this round (`.runs/executor-11/` and the `.playwright-cli/` snapshots my two sessions wrote) are removed.
