# Executor report — slice 10 (one invariant holds the refusal of both builds)

**Status:** done

## Files changed and commits

- `tests/invariants/test_sprite_file_content.py`: +53 −8, commit `c61989b7` (author `the address of the branch history`, the address of the branch's history).
- `scripts/drawings.mjs`, `scripts/static-files.mjs`: no change. No case showed a build letting such a file through, so no mend was needed.

## What the test file now is

- The module docstring says it is the permanent refusal test of `sprite-file-content` (D-271, D-273).
- Each of the four tests carries `# invariant: sprite-file-content` and `# decision: D-271 "A sprite file holds pixels alone"`.
- Tests:
  1. `test_the_build_takes_the_sprite_files_of_the_working_tree` — game build succeeds on the working tree (kept from Slice 1).
  2. `test_the_build_refuses_a_sprite_file_with_more_than_pixels_before_it_writes` — `npm run build` refuses `loop2-probe-text.png` (tEXt chunk) and `loop2-probe-upper.PNG` (not a PNG), names each, and leaves a pre-existing `dist/public/kept.txt` in place (kept from Slice 1).
  3. `test_the_drawings_page_refuses_a_sprite_file_with_more_than_pixels` — new: `npm run drawings -- --build-only` refuses the same two probes in `assets/sprites/`, naming each.
  4. `test_the_drawings_page_refuses_a_variant_picture_with_more_than_pixels` — new: a probe at `assets/sprite-variants/things/dust/loop2-probe/picture.png` (text-chunk PNG) and `loop2-probe-upper.PNG` in the same folder; the command refuses each and names it. The text probe is named `picture.png` on purpose, so the refusal comes from the picture check and not from an unknown part name.
- All probes are written into a `TreeCopy` of the working tree, never into the worktree.

## Checks

- `npm test -- tests/invariants/test_sprite_file_content.py` (green, after the commit's content), exit 0: `Ran 4 tests in 50.133s, OK`. Log: `.runs/executor-10/green.log`.
- Red runs, each with one check taken out in the worktree, then restored byte-for-byte (`cmp` confirmed each restore; `git status` afterwards showed only the test file):
  - `scripts/build.mjs`: `await checkSpriteFiles(root);` replaced by `null;` — exit 1, `FAILED (failures=2)`: both build subtests (`loop2-probe-text.png`, `loop2-probe-upper.PNG`) fail; the drawings tests pass. Log: `.runs/executor-10/red-build.log`.
  - `scripts/drawings.mjs`: `await checkSpriteFiles(root);` replaced by `null;` — exit 1, `FAILED (failures=2)`: both sprite subtests of the drawings test fail. Log: `.runs/executor-10/red-drawings.log`.
  - `scripts/drawing-variants.mjs`: `checkPng(bytes, path);` replaced by `null;` — exit 1, `FAILED (failures=1)`: only the `picture.png` variant subtest fails (the upper-case file is refused by name before the picture check). Log: `.runs/executor-10/red-variant.log`.
- `ruff check --config ruff.toml tests/invariants/test_sprite_file_content.py` (ruff from `.runs/quality-venv`, run from the worktree, read-only): exit 0, `All checks passed!`.
- `ruff format --check` on the same file: exit 0, `1 file already formatted`.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0, `0 errors`. Log: `.runs/executor-10/foundation.log`.
- Not run: `npm test` (full gate) — per the dispatch, CI runs it on the pull request. The drawings build was exercised only through the test's own refusal runs, not as a success case.

Time and resources: the focused test took about 50 s green and 67–96 s per red run. Memory was 8.8 GB free at the start. Only one test run was active at a time; the Node tests in the focused run were not started with a concurrency flag, since the file is Python and the test spawns single `node` builds.

## Own-work check (section 3)

- Requirement most likely unmet: the drawings build refuses the variant picture only after `compile(root)` has run; a refusal must still write nothing outside `dist/drawings/`.
- Check: the variant red run and the drawings flow read in `scripts/drawings.mjs` (`writeDrawings`: `checkSpriteFiles`, then `compile`, then `readDrawingVariants` before `bundle` and `copyPage`; `buildDrawings` removes `dist/drawings/` on failure).
- Showed: compile writes only into `dist/drawings/staging/`, which is removed on failure. Nothing outside `dist/drawings/` is written. No failure of this kind.

## Walkthrough

The change alters no behaviour a user sees in the running product: it is a test file only. Walkthrough: not applicable, with that reason.

## Reaches beyond the dispatch

- `guidelines/coding-node-script.md` and `guidelines/testing.md` (whole) — the dispatch named them.
- `scripts/png-check.mjs`, `scripts/build.mjs`, `scripts/static-files.mjs`, `scripts/drawings.mjs`, `scripts/drawing-variants.mjs` (lines 60–200), `assets/sprite-variants/README.md`, `tests/invariants/loop2_invariant_support.py` (lines 240–340) — to find the checks and the variant layout; the dispatch named the scripts' Change files but not their call sites.
- `foundations/invariants.md:1237-1246` and `foundations/decisions.md:5766-5780` (D-273) — read to confirm rows 3 and 6 were already written.
- The dispatch named D-271 (`foundations/decisions.md:5536-5673`); I did not read it. Unread material listed below.

## Working copies

- The test's `TreeCopy` copies (created under the system temp directory by `tempfile.mkdtemp`, as `tests/invariants/loop2_invariant_support.py` does) are removed by each test. Those are the tests' own, not my working copies; no separate copy of mine was made.
- Scratch in `.runs/executor-10/`: the logs listed above and `red-summary.txt` are kept; the three script backups were removed.

## Other places that state what changed

- Searched: `D-273` across the repository, excluding `.the-way`, with `git grep`.
- Changed by me: none outside the test file.
- Named, not changed (in files outside my Change): `guidelines/testing.md`, which still states the deferral:
  - line 11 — the list of eleven deviations ends `… D-235, D-273 i D-422`;
  - line 157 — the Decision list of "Trust boundaries" carries D-273;
  - line 212 — the table row `assets/sprites/` reads `… czasowe odstępstwo D-273.`;
  - lines 226–227 — "Dla fontów i serwera podglądu (D-76) oraz obrazków z `assets/sprites/` (D-273) do pierwszej zmiany danej granicy obowiązuje przegląd zamiast stałego testu";
  - lines 465–466 — "Fonty, podgląd i obrazki z `assets/sprites/` mają czasowe odstępstwa opisane wyłącznie przy Trust boundaries".
  These are the places task item 10 says to remove (its "Odroczenie się kończy" bullet), and they are in `guidelines/testing.md`, which is not in my *Change*. The orchestrator should send me back to them or assign them.
- Found already done: `foundations/invariants.md:1237-1246` (sprite-file-content, method `test`); `foundations/decisions.md:5766-5780` (D-273 without "and only into what `npm run build` writes"); no D-273 in the D-73 entry.
- Other D-273 mentions (comments in `scripts/build.mjs:18`, `scripts/static-files.mjs:45`, `tests/forest-scene.test.mjs:77`, `tests/view/scene-picture.test.mjs`, `tests/invariants/test_application_build_drawings.py:141`) cite the decision as a reason; none states the deferral. Not changed.

## Other places that state what changed — also repeats of taken-over code

- None: my change takes no code over.

## Defects left uncorrected

- `scripts/static-files.mjs`, `copySpriteFiles`: copies only names ending in lowercase `.png`, while `checkSpriteFiles` checks any case. A valid `X.PNG` in `assets/sprites/` passes the check and is then not copied. This is not a leak (nothing unchecked goes out), but the two rules differ. Not corrected; the orchestrator decides.
- `scripts/drawings.mjs`, `buildDrawings`: `rm(out)` runs before `checkSpriteFiles`, so a refused drawings build first removes an earlier `dist/drawings/`. The file's header states this on purpose ("A command that stops leaves no dist/drawings/"). Not a defect against the invariant (which asks for the refusal and the name), but the task text says "before they write anything" for both builds, and the game build checks before its removal. Flagged for the orchestrator's decision; not changed.

## Unread material

- `foundations/decisions.md:5536-5673` (D-271) — named by the dispatch; not read.
- `.runs/task-cycles/strona-przegladu-rysunkow/spec.md:126-134` and `:147-149`, and `task.md:52-56` — the dispatch carries them word for word; I did not open the files.
- `foundations/decisions.md` (D-273 at 5766–5780) — read.
- `guidelines/testing.md` and `coding-node-script.md` — read whole.

## Searches not found or unclear

- `assets/sprite-variants/` holds only `README.md` in the repository, so no variant picture exists to test against; the variant probe is placed in the test's copy.
- Whether a refusal of the drawings build must leave an earlier `dist/drawings/` in place: unclear from the invariant and the task; see the defect above.

## Choices made

- The variant probe is `things/dust/loop2-probe/picture.png` (a known thing with the single part `picture`), so the picture check is what refuses it, not the parts check.
- The drawings tests run `npm run drawings -- --build-only` through `TreeCopy.npm`, as the invariant text names the command; the game build test runs `node scripts/build.mjs` as before.
- No changed invariant test: the existing game-build success test and refusal test were kept; the two drawings tests are new.

## Process remark for the cycle

- The Write hook in this session also quoted the rules for scripts and the git rules; I re-issued the commit after reading them. No change to the commit's content.
