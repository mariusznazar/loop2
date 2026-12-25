FAIL 4090ab056352da5dc787ead12391f20c87458bbe

# Review of slice 21 (41b7b10e..4090ab05)

## Findings

### Important (blocking, 1)

**1. The how-to for a new worn thing misses a list written by hand, so following it leaves 4 tests failing.**

- Places, step 7 of each:
  - `README.md` ("The mage made of parts", step 7)
  - `.claude/skills/loop2-scene-art/SKILL.md` ("A new worn thing", step 7)
  - `.agents/skills/loop2-scene-art/SKILL.md` (the same step)
  - `scripts/mage-sprites.mjs` (head comment, step 7)
  - `scripts/craftsman-sprites.mjs` (head comment, step 7)
- What is wrong: each names the lists in `scene-pictures`, `drawings-list` and `drawings-page` only. `tests/view/standing-figure.test.mjs:11-23` holds another hand list, `LAYERS`, of the same kind. `standingHrefs` in `src/browser/view/standing-strip.ts` asks for every entry of `worn`, and line 148 of the test asserts that the asked files equal that list (lines 181 and 197 assert its length).
- Why it matters: the slice's Goal and item 8 of the task require the documents to say, step by step, how a new worn thing is added, with the tests that name what is missing. A person who follows all the steps gets 4 failures in a test that no step mentions. The executor's claim that the hand lists "are named in the new steps" is false.
- Evidence: probe `reports/review-slice-21-probe.py`, run in a worktree of the head with `dist` copied in. It copies `fiber-cap.png` to `probe-cap.png` for both characters, adds `probe-cap` to `gear.worn`, and adds `probeCap: layer("probe-cap")` to the built `worn-things.js`. Then both sprite scripts and `node --test --test-concurrency=2 "tests/view/*.test.mjs"` were run.
  - `standing-figure.test.mjs` fails 4 tests (lines 142, 159, 185, 255).
  - The other failures are the ones the steps foresee (`scene-pictures`, `icons`, `drawings-list`), or follow from the probe having no item (`worn-coverage`, `worn-layers`).
- Fix: add `standing-figure` (`LAYERS`) to the lists of step 7 in all five places.

### Minor (1, out of scope of the slice's Change)

**2. The plan's `rg` check cannot pass as written.** Files under `tests/view/` (for example `scene-round.test.mjs:41-50`, `scene-timeline.test.mjs`, `scene-host.test.mjs:47-48`) still name `mage-idle.png`, `mage-run.png`, `mage-parts.png` and the like, and `tests/mage-sprites.test.mjs:522-529` makes up an obsolete file of that name. The view tests use these as labels of a drawn figure, not as files on disk: they ran without failing with the files deleted. The Goal (gone from `assets/sprites/`, `README.md`, `PACK_OF_SPRITE`) is met. The labels now read like files that exist, which is beyond this slice.

## Verified

- The eight files are gone. No file of `src/` or `scripts/` names them, and `dist/public/sprites` after a build holds none. The change at the trust boundary `assets/sprites/**` is deletions only, so no new input reaches it.
- Both sprite scripts, run in a worktree of the head, printed no `obsolete` line and changed no file.
- Frame 0 of the old `mage-idle.png` equals the third frame of `mage-bend.png`, pixel for pixel. The skill's `cut`, `measure` and `preview` examples run (`preview` with my own crop inside the default picture).
- The two skill copies are byte-equal.
- The change of `tests/craftsman-sprites.test.mjs`, outside the slice's Change, has a cause in the requirement (the files go). The asserted numbers are unchanged, and the union of the layers over the six depth rows covers what the joined sheet held.

## Declined to judge

- Spec section 11 also asks the style guide and the tables of files in the guidelines to name the new files and say how a worn thing is added. Neither is in this slice's Change. Left to the review of the whole change (out of scope).

## Checks

| Command or method | Result |
|---|---|
| `npm test -- tests/view/icons.test.mjs` | exit 0, 52 pass |
| `npm test -- tests/mage-sprites.test.mjs` | exit 0, 48 pass |
| `npm test -- tests/craftsman-sprites.test.mjs` | exit 0, 7 pass |
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` | exit 0, 9 tests |
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | exit 0, 7 tests |
| `npm test -- tests/invariants/test_sprite_file_content.py` | exit 0, 6 tests |
| `npm run build` | exit 0 |
| `npm run drawings -- --build-only` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0 |
| `npx prettier --check` and `npx eslint` on the changed README and JS | exit 0 |
| the plan's `git ls-files ... rg` check | prints matches in tests only (finding 2) |
| probe of the how-to (above), `tests/view/*.test.mjs` through `heavy.py` | 3976 pass, 29 fail; four `drawings-*` files did not compile there for lack of `node_modules` |
| the same probe, the four `drawings-*` files rerun with a junction to `node_modules` | 91 pass, 2 fail, both in `drawings-list` (a step names it) |
| the same probe, `tests/mage-sprites.test.mjs` and `tests/craftsman-sprites.test.mjs` | exit 0, 55 pass |

Not run: the full gate and `tests/quality` (common.md, CI on the pull request). No walk is due: nothing a user sees changes.

## Reaches beyond the dispatch

- `tests/view/standing-figure.test.mjs`, `src/browser/view/standing-strip.ts`, `worn-things.ts`, `drawings-list.ts` (`outfitsOf`) and `tests/view/worn-coverage.test.mjs`: to test whether the steps are complete.
- `foundations/decisions.md` D-271, its opening part: named in the section's rows with no range.

## Working copies

`.runs/review-slice-21/` under the task's worktree, with the worktree `.runs/review-slice-21/head` and a temporary junction to `node_modules` in it (removed first, `node_modules` intact). All removed. The probe script is kept as `reports/review-slice-21-probe.py`. The build and the tests wrote only ignored files in the reviewed worktree; `git status` is clean.

## Unread material

D-271 was read only in part (about its first 20 lines); it was not in the plan's Read list. Everything else in the dispatch was read; `tests/agent_workflow/test_loop2_scene_art_skill.py` was run, not read.

## Searches not found or unclear

none
