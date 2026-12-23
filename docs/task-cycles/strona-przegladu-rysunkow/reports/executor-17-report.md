# Executor report — slice 17 (testing guideline knows the ended deferral and the new boundaries)

**Status:** done

**Commit:** `dc90cf1a` — "docs: :memo: take the ended deferral of the sprite files out of the testing guidelines" (branch `task/strona-przegladu-rysunkow`, on top of `c94d951c`).

**Files changed:**
- `guidelines/testing.md` — 33 lines changed in this file.
- `tests/view/scene-picture.test.mjs` — comment only (9 lines changed in this file); no test case changed.
- Both files together: 25 insertions, 17 deletions (`git show --stat dc90cf1a`).

## Changes

`guidelines/testing.md`:
1. "When to read": "jedenaście odstępstw" became "dziesięć odstępstw"; D-273 removed from the list (now D-74, D-75, D-76, D-77, D-78, D-79, D-82, D-163, D-235, D-422).
2. "Trust boundaries", Decision list: D-273 kept (it still governs the sprite boundary); D-600 and D-601 added.
3. "Trust boundaries", Invariant list: `drawings-server-access` added.
4. Table row `assets/sprites/`: the "czasowe odstępstwo D-273" wording is replaced by a line that names a test of both builds (game and drawings page) with `sprite-file-content`, citing D-273.
5. New table row `assets/sprite-variants/` (held by `sprite-file-content`, a test of `npm run drawings`, D-601).
6. New table row `scripts/drawings.mjs` (held by `drawings-server-access`, D-600).
7. Paragraph under the table: "oraz obrazków z `assets/sprites/` (D-273)" removed from the lead-in; the sentence "kolejny plik PNG w `assets/sprites/` nie zmienia granicy obrazków" removed. The deferral paragraph now covers fonts and the preview server only (D-76).
8. "Not tested on purpose", last sentence: "Fonty, podgląd i obrazki z `assets/sprites/` mają …" became "Fonty i podgląd mają czasowe odstępstwa opisane wyłącznie przy Trust boundaries."
9. Integration test recipe, Files: added `tests/drawings-server.test.mjs`, `tests/drawing-variants.test.mjs`, and `tests/view/drawings-list.test.mjs`, `drawings-motion`, `drawings-page`, `drawings-unit` (the last four spawn `tsc` through `tests/view/drawings-modules.mjs`).
10. Unit test recipe, Files: the four `tests/view/drawings-*.test.mjs` files added to the exclusion list, because they run processes and so cannot be unit tests under the recipe's own rule.
11. "Where in code": added `assets/sprite-variants/`, `scripts/drawings.mjs`, `tests/drawings-server.test.mjs`, `tests/drawing-variants.test.mjs`, `tests/view/drawings-modules.mjs`, `tests/invariants/test_sprite_file_content.py`.

`tests/view/scene-picture.test.mjs`, comment above the test "the smaller flame's file holds pixels alone …" (around line 927): it cites D-273 for what does not change the boundary. It now says the boundary is held by the permanent refusal test of `sprite-file-content` for every file the builds take, and that this test still checks the file's content. Reflowed to the file's line width. No assertion, name or case changed.

## Checks

- Required search, `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n "obrazków\s+z\s+.assets/sprites/.\s+\(D-273\)|jedenaście\s+odstępstw"`: no matches printed (before the edits it found the two lines it was meant to find, in `guidelines/testing.md` lines 10 and 227). The exit code 123 is `xargs` reporting a batch with no match, as the method says; the printed output is empty.
- `python -B .the-way/elements/common/foundation_check.py`: "0 errors", exit 0. Run after the last text edit (after the "Where in code" additions).
- `npm test -- tests/view/scene-picture.test.mjs`: exit 0; 83 tests, 83 pass, 0 fail. Log at `.runs/executor-17-scene-picture.log`. Run after the comment reflow; the later edits touched only `guidelines/testing.md`, which the test does not read.
- Invariant test seen failing: not applicable — this slice changes no code and no invariant test.
- Full gate `npm test`: not run, per the handoff.

## Own-work check (section 3)

- Requirement: the four places of `guidelines/testing.md` the task names no longer state the ended deferral; the new boundaries have rows; the comment names what holds now, with no case changed.
- Check: `git diff` review of both files; the grep above; foundation check; the scene-picture test run.
- Result: as listed above. Nothing failed. I found no place that still states the sprite deferral in the testing guideline.

## Reaches beyond the dispatch (section 1)

- Read `tests/view/drawings-modules.mjs` (named by the new recipe, to decide whether those tests spawn a process): it does, via `spawnSync` of `tsc`.
- Read the first lines of `tests/drawing-variants.test.mjs` and `tests/invariants/test_sprite_file_content.py`, and grepped `scripts/drawings.mjs`, `scripts/drawing-variants.mjs` and `scripts/static-files.mjs` for process and server use and for the sprite check. Only to choose the Files and Where-in-code entries.
- Read `guidelines/coding.md` whole and `.the-way/task-cycle/change/slice.md` whole, as the method and `AGENTS.md` require.

## Other places that state what changed

- Searched: "jedenaście odstępstw", "obrazków z `assets/sprites/` (D-273)" over tracked files, and "D-273" over tracked files.
- Found, and changed: all in `guidelines/testing.md` and `tests/view/scene-picture.test.mjs` as above.
- Found, not changed (outside my *Change*): none stating the deferral. The "D-273" hits elsewhere are a decision's own text (`foundations/decisions.md`, `foundations/invariants.md`), code comments that cite D-273 for the check (`scripts/static-files.mjs:45`, `scripts/build.mjs:18`, `scripts/png-check.mjs:3`, `src/browser/kitchen-sink/kitchen-sink.css:417`, `src/browser/kitchen-sink/control-samples.tsx:381`, `tests/forest-scene.test.mjs:77`) and test quotations of D-273 (`tests/invariants/test_application_build_drawings.py:174`). None says the deferral is open.
- Not checked: the `static-files.mjs` comment that the spec says changes with the sprite recipient (another slice's *Change*).
- `guidelines/styleguide-browser-view.md:879` mentions `assets/sprite-variants/`; it is not in my *Change*, and it does not state the deferral.

## Choices made

- D-273 kept in the Trust boundaries Decision list: it still governs the sprite boundary, so removing it would hide the rule.
- The `assets/sprites/` row names the test by the invariant and the two builds, not by a file path, because the table's own sentence says the table names no tests. The plan asked for "names a test of both builds"; this is the reading I took.
- Last sentence of "Not tested on purpose" rewritten, not deleted: fonts and the preview server still carry their deferral.
- The sentence "kolejny plik PNG w `assets/sprites/` nie zmienia granicy obrazków" dropped with the pictures from the D-76 paragraph, as the plan's "without the pictures" asks. The rule it stated still holds under D-273; it now lives with the test, not with the deferral.
- `tests/drawing-variants.test.mjs` listed under integration tests, though it spawns no process: it reads files, which the "Choosing the level" table makes integration. The handoff described it as running processes or a server.
- The four `tests/view/drawings-*.test.mjs` added to the unit exclusion list: the handoff did not state this, but the unit recipe excludes process-running files by name, so without it the recipe would contradict the integration list.

## Unread material

- None of the passages or entries the dispatch names were skipped. The foundation entries (D-273, D-73, D-76, sprite-file-content, drawings-server-access, D-600, D-601) were read at the dispatch's ranges, not the plan's. The `scene-picture.test.mjs` comment was read at lines 920-935.

## Searches not found or unclear

- None that changed the work. The handoff's line "tests/drawing-variants.test.mjs … run processes or a server" does not match its code (see Choices).

## Working copies

- None made. The edits and checks ran in the worktree itself; the test log `.runs/executor-17-scene-picture.log` sits in the ignored `.runs/` of the worktree. `.runs/executor-17/` was not created.
