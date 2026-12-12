# Executor report — slice 9 of task `mapy` („what stands on the strip of a region, as pure functions”)

**Status:** `done`

## Commits

- `f1d01fde` — `test:` the failing cases and a stub of the module (the stub returns empty values, so the cases reach their assertions and fail there).
- `503aa955` — `feat:` the module `src/browser/view/strip-lines.ts`, which makes the cases pass.

Both commits lie on `task/mapy` after the base `649386cf`.

## Files changed

- `tests/view/strip-lines.test.mjs` — new, 356 lines, 9 cases.
- `src/browser/view/strip-lines.ts` — new, 180 lines.

No other file changed. No file of the foundation, of the guidelines or of the styleguide changed.

## Checks run (command and exit code)

- Test first, on the stub: `npm test -- tests/view/strip-lines.test.mjs` → exit 1; 9 failures, each an `AssertionError` on a value (no missing-module error). Output kept at `.runs/task-cycles/mapy/reports/executor-9-red-run.txt`.
- After the module: `npm test -- tests/view/strip-lines.test.mjs` → exit 0; 9 of 9 pass. Output at `.runs/task-cycles/mapy/reports/executor-9-green-run.txt`.
- `npm run typecheck` → exit 0.
- `npm test -- tests/invariants/test_content_identifiers.py` → exit 0.
- `npm test -- tests/quality/test_function_and_file_size.py` → exit 0.
- `node node_modules/prettier/bin/prettier.cjs --check` on the two files → exit 1 at first (formatting only); I ran `--write` on the two files, then `--check` → exit 0.
- `node node_modules/eslint/bin/eslint.js` on the two files → exit 0.
- Not in the slice's *Checks*, run anyway: `python -B .the-way/elements/common/foundation_check.py` → exit 1 with 187 errors, all in other test files (`tests/view/maps-screen.test.mjs`, `account-screen`, `map-lines`, `map-catalog`, `catalog-lines` and others). None names `strip-lines`, so the new `decision:` quotations pass. Those errors sit in files this slice does not touch; they are not caused by this change. Output at `.runs/task-cycles/mapy/reports/executor-9-foundation.txt`.
- Not run: the full `npm test` and the CI run, held back by the handoff.

Outputs kept beside this report: `executor-9-red-run.txt`, `executor-9-green-run.txt`, `executor-9-foundation.txt`, `executor-9-checks.txt` (the first run of typecheck, invariants, size and eslint, and the first prettier run, which failed on formatting).

## Own-work check (section 3)

- Requirement most likely missed: the positions and the scroll count are computed from numbers I took from the decisions and the mockup. The risk is a wrong constant or a swapped 36 % / 62 %, or a counter that leaves out padlocks.
- Check: the cases in `tests/view/strip-lines.test.mjs` write each circle's centre (x, y), each condition text, each icon, the solved counts, the share, the dimmed flag, the opening circle, the tab counters and the count beyond the edge out as literals, for Las and Zbocze in the computer layout and for Pustkowie in the phone layout. The boundary at exactly the edge is covered (a centre on the edge is not counted).
- Showed: all values match the hand-derived expectations on the first run after the stub. Mutations I checked in my head, each caught by a case: swapped 36/62 rows; step or end swapped; `some` in place of `every` for the dimmed flag; the first waiting map replaced by the last solved; a missing `wolf-head` icon; a padlock counter leaving out padlocks; `>=` in place of `>` at the edge; a tab counter showing a number at none.

## Walkthrough

The change alters no behaviour a user sees: the module has no caller yet and draws nothing, so no walk is due (`walkthrough.md` not opened, see Unread material).

## Choices made

- `x` is the centre of each circle, not its left edge. The mockup sets `left` to the position and the centre is taken as the point; the view must translate the circle by half its width. If the view uses the left edge, the counter beyond the edge is off by half a circle at the border. Cost if wrong: a small fix in the view, and a test of the count to match.
- `share` is in percent (0–100), as the mockup writes `100*done/n`. Cost if wrong: the view multiplies or divides once.
- The tab counter „lista po zasobach” under „Co daje” is constant text and is not in this module; the view writes it. The module returns only the two counters the slice names (`krainy`, `postep`).
- `openAt` returns the map identifier. The scroll offset the mockup uses (`step × 1.5` before the circle) is not here; the view chooses it. Cost: none for this slice; the view must add it when wiring.
- `icon` returns the icon's file name from the creature data (for example `wolf-head`), as the existing catalog code does, not the creature identifier.
- The tests write Polish conditions and map names literally. That is allowed in a test file (the content-identifiers invariant scans only the module); the module itself names nothing.
- The `decision:` lines quote sentences that begin a sentence of D-331 and D-149 (the binding paragraphs), and D-134 for the solved state. The foundation check accepts them.

## Reaches beyond the dispatch (section 1)

- `foundations/decisions.md` D-466 (plan row 11): I read the start of its first paragraph (about 700 characters) through a `sed` range and the code comments in `maps.ts`; I did not read the whole entry.
- The plan's *Choices* section: I did not open it. I used the Choices sentences that Slice 1's *Goal* and Slice 9's *Goal* quote word for word.

## Working copies

- I made one directory, `.runs/executor-9/`, meant for working copies. It stayed empty; I removed it (the removal listed zero entries before deletion, and the path no longer exists).
- No worktree, clone or script of my own was made. The test runs used the worktree itself.

## Other places that state what changed (section 1 search)

- Searched the tracked files (outside `.the-way`) for names of view modules: `catalog-lines`, `map-lines.ts`, `team-lines.ts`. Hits: `guidelines/coding-browser-module.md` (its table of files of the kind), `src/browser/view/headquarters.tsx`, `team-cards.tsx`, `resurrection-plaque.tsx`, `map-catalog.tsx`, `map-card.tsx`, `tests/view/catalog-lines.test.mjs`, `tests/view/map-catalog.test.mjs`. None lists the new file, and none states a count, name or rule my change alters. The table in `guidelines/coding-browser-module.md` has no row for a module added after its audit, as its own text says, so I left it as it is.
- The invariant text in `tests/invariants/test_content_identifiers.py` names maps only in its own entries list; the module is not in that list's scope to change.
- Result: my change alters nothing that a file states; no other place was changed.

## Unread material

- `.the-way/task-cycle/change/ui_check.md` — not read; the slice changes no screen, so the method does not require it.
- `.the-way/task-cycle/change/walkthrough.md` — not read; same reason.
- `foundations/decisions.md`, D-466 (6449 onward) — read in part only, as above.
- The plan's *Choices* section — not opened; only the quotations in the slice texts.
- `.runs/task-cycles/mapy/task.md` — read lines 30–36, 245 and 613 only, as the handoff's *Read* names. Other lines not read.
- Everything else the handoff's *Read* names was read whole or in the range it gives: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md` (whole, in parts), `src/browser/AGENTS.md`, `guidelines/styleguide-browser-view.md` 100–168 and 1359–1558, `src/browser/sim/data/maps.ts`, `src/browser/view/map-lines.ts` 1–40, `src/browser/view/catalog-lines.ts` 183–340, mockup M lines 260–310 (the range asked was 267–303), `foundations/decisions.md` D-134 (6143–6157), D-136 (6141–6177 as given), D-149 (6214–6228), D-331 (11622–11638), D-465 (6434–6447).

## Searches not found or unclear

- The handoff gives D-465 as `foundations/decisions.md:6400-6414`. That range is the entry D-449. D-465 stands at 6434–6447. I read both.
- The handoff's base is `649386cf`; the plan's header says `Base: d88545cf`. I used `649386cf`, the head of the worktree when I started.
- The handoff says D-504 and D-505 replace the parts of D-329 that the plan names. I did not quote D-329 in my tests, so this did not matter for my slice.
- The foundation check's 187 errors in other test files (see Checks). Not my slice's; present on the base because this change touches neither file.

## Questions and concerns

- The handoff's D-465 range and the plan's base commit disagree with the worktree; the orchestrator may want to correct the handoff for later slices.
- The strip module returns geometry and counters; the view that draws the strip (a later slice) must add the scroll offset and the translation of each circle by its half width, as the choices above say.
