# Report: fix of slice 21's review

**Status:** done

## Findings

**Important 1 — fixed** in commit d9c925ae. Step 7 now names `tests/view/standing-figure.test.mjs` (`LAYERS`) among the hand lists, in all five places: `README.md`, both copies of the skill `loop2-scene-art` (still byte-equal), and the head comments of `scripts/mage-sprites.mjs` and `scripts/craftsman-sprites.mjs`.

Check that shows it: in a working copy of the head with `dist` copied in, after the reviewer's probe (`review-slice-21-probe.py`), `node --test --test-concurrency=2 tests/view/standing-figure.test.mjs`:
- `LAYERS` without the new thing: 7 tests, 3 pass, 4 fail (the finding);
- with `"probe-cap"` added to `LAYERS`: 7 tests, 7 pass, 0 fail.

Finding 2 is out of scope (handoff) and was left.

## Files and commits

d9c925ae — docs: :memo: name the standing figure's list in the steps for a new worn thing
- `.agents/skills/loop2-scene-art/SKILL.md` +2 -2
- `.claude/skills/loop2-scene-art/SKILL.md` +2 -2
- `README.md` +1 -1
- `scripts/craftsman-sprites.mjs` +2 -1
- `scripts/mage-sprites.mjs` +2 -1

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` | 0 (7 tests) |
| `npm test -- tests/agent_workflow/test_scene_art_sheet_frames.py` | 0 (9 tests) |
| `npm test -- tests/mage-sprites.test.mjs` | 0 (48 pass) |
| `npm test -- tests/craftsman-sprites.test.mjs` | 0 (7 pass) |
| `npx prettier --check README.md scripts/mage-sprites.mjs scripts/craftsman-sprites.mjs` | 0 |
| `npx eslint scripts/mage-sprites.mjs scripts/craftsman-sprites.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 2 warnings) |
| `cmp` of the two skill copies | 0 |

Checks ran on the edited files before the commit. Not run: the full gate and `tests/quality` (common.md, CI on the pull request); `npm run build` and `npm run drawings` (only prose and comments changed).

Own-work check: the requirement most at risk is that a person who follows the steps finds every hand list; the probe run above covers the list the finding names. That no other hand list is missing rests on the reviewer's probe over `tests/view/*.test.mjs` and the sprite script tests, which I did not repeat whole.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: `GAME_LAYERS`, `` `scene-pictures` ``, `lists written by hand`, ``the lists of ` ``, and `drawings-list|drawings-page|drawings page` in README, the skills and the two scripts (without `foundations/`). The places that list the hand lists of a new worn thing are the five changed; the other hits state other things.

## Defects left uncorrected

None beyond the review's finding 2 (out of scope): view tests use the removed files' names as labels, so the plan's `rg` check prints matches in `tests/`.

## Working copies

`.runs/fix-slice-21/head` (a detached worktree of the head with `dist` copied in, modules resolved from the task's worktree). Removed with `git worktree remove --force` and `git worktree prune`; `.runs/fix-slice-21/` removed too.

## Reaches beyond the dispatch

`tests/view/standing-figure.test.mjs` (lines 1-50) and `reports/review-slice-21-probe.py`, both to check the fix.

## Unread material

The plan's Read list in the handoff (task, spec, foundation entries, guidelines) was not read: the fix adds one name to existing steps. Of the changed files, `README.md`, both skill copies and the two scripts were read only around the changed steps.

## Searches not found or unclear

none

## Choices

`standing-figure` is placed right after `scene-pictures` in each list; no other wording changed.
