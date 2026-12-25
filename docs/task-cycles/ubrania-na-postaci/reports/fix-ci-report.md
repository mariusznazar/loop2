# Fix of the red CI (make-change)

**Status:** done

## The finding: fixed

The three imports of `tests/view/worn-layers.test.mjs` that crossed the part map are gone. The
cases that need the script and the picture code moved to `tests/mage-sprites.test.mjs`, a file of
build-tools, whose *Depends on* already names browser-view, simulation and agent-workflow. No change
of the part map.

- Moved: every ready frame laid from the committed files against what the script joins (mage and
  craftsman), every part cell the same way (both), and the envelope of every layer (both). This
  holds the two pixel-equality acceptance criteria as before. The `decision:` line of D-539 moved
  with its test.
- Stayed in `tests/view/worn-layers.test.mjs`: the mirrored ready frame and the nine dress cases
  with made-up layers.
- Assertions, inputs and expected values are unchanged. One helper (`cropped`) was replaced by the
  `crop` of the picture code that the destination already imports. Some names changed to avoid
  clashes (`PART_CELL`, `PART_RULES`, `committedFigure`, `layersFor`, `laidFrame`).

## Commit and files

`b31c790d` on top of db701af3 (not pushed). `git diff --stat` before the commit: 8 files,
294 insertions, 297 deletions.

- `tests/mage-sprites.test.mjs` (+286 -2), `tests/view/worn-layers.test.mjs` (-287)
- `README.md`, `.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md` (1 line each)
- `scripts/mage-sprites.mjs`, `scripts/craftsman-sprites.mjs` (header comment, 2 lines each)
- `guidelines/testing.md` (1 line, the description of the mage test)

## Checks

- `node --test --test-concurrency=2 tests/mage-sprites.test.mjs tests/view/worn-layers.test.mjs`: 65 pass, 0 fail.
- `node --test tests/view/icons.test.mjs`: 52 pass (it reads README.md).
- `python -B scripts/test.py tests/agent_workflow/test_loop2_scene_art_skill.py`: 7 tests, OK.
- `LOOP2_INVARIANT_PROCESSES=2 python <the shared queue script outside the repository> -- python -B scripts/test.py --part 1`
  (the whole of tests/invariants, after a build): exit 0, `Ran 207 tests`, `OK (expected failures=2)`,
  no test skipped, the Docker ones ran. `test_cross_part_imports.py`: 11 tests pass. Log:
  `reports/fix-ci-invariants.log`. About 7 minutes. No failure, so no comparison with main 8f9d9abf
  was needed.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- `npx eslint` on the four changed `.mjs` files: exit 0.
- `npx prettier --check` on the changed files: only `guidelines/testing.md` warns. Its HEAD text
  before this change warns too (checked through stdin).
- Not run: the full gate, the other parts of CI, the browser tests (common.md).

**Own-work check:** the requirement most at risk was that the moved tests still hold what they held.
The diff moves their bodies unchanged apart from the renames above, and they ran in their new file
with their count assertions (frames per outfit, 22 part cells per outfit) passing.

## Choices

- Destination `tests/mage-sprites.test.mjs`, though it now checks the craftsman too: it is the test
  of `scripts/mage-sprites.mjs`, whose `joinFigure` joins both characters. Rejected: a new file
  such as `tests/worn-layers-join.test.mjs`, which needs a new entry in the *Files* of build-tools.
  Cost if wrong: the file is about 1100 lines (the size rule of files is off under `tests/`, D-425).
- Rejected: reading the pictures through `tests/view/png-pixels.mjs` and running the script as a
  child process from the view test. The part-cell case calls `joinFigure` on a made-up probe frame,
  which the command cannot do.

No walk: the change alters no behaviour a user sees (tests, comments and prose only).

**Defects left uncorrected:** none

**Other places that state what changed:** searched `worn-layers`, `worn-coverage` and
`mage-sprites.test`. Changed the step "run the tests that name what is missing" in README.md, both
copies of the skill and both script headers, and the description of the mage test in
`guidelines/testing.md`. The remaining hits of `worn-layers` name the module
`src/browser/view/worn-layers.ts`, which did not change.

**Reach beyond the dispatch:** `tests/quality/eslint-size-rules.mjs`, to learn whether the size rule
covers test files; `scripts/test.py`, to run the invariants as CI part 1 does; `guidelines/testing.md`
by search, for the list of test files.

**Working copies:** `.runs/fix-ci/` held three one-off edit scripts; removed with the directory.

**Unread material:** `guidelines/coding.md` and `guidelines/testing.md` were read only by search and
a truncated preview, not whole. `task.md` was read in part (lines 40-90, truncated). `invariants.md`:
the entry cross-part-imports.

**Searches not found or unclear:** none
