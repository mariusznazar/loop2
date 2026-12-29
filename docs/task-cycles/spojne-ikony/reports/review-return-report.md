FAIL f973627edca67a7db69ed09580e8d7e3d294a0e3

Review of the return step, range 163f941c8..f973627ed.

## Critical

none

## Important

1. **D-320, *Verification*, says a checked part is unchecked** (`foundations/decisions.md`, entry D-320). Blocking, within the task: the return step wrote the words.
   - What: the range changed "No invariant and no test checks the background of the badge." to "... the background of the badge **or the role of its words**." A test does check the role of the words: `tests/view/world-look.test.mjs:368-377` carries a line `decision: D-320` whose quotation runs to "in `text-strong`", and asserts `declared(words, "color") === "var(--text-strong)"`.
   - Why it matters: the decisions' template lets *Verification* name only parts that no invariant and no test checks. A reader learns that no run guards the colour of the words, so may add a second test or treat this one as free to drop. An entry whose content does not agree with the files is Important (WAY-263, WAY-364). The row "D-320: the words in `text-strong` | unchecked, named" of the author's report is wrong for the same reason.
   - Evidence: in a copy of the head commit, `color: var(--text-strong)` of `.scene-badge-words` in `src/browser/run-screen.css` changed to `var(--text)`; `node --test tests/view/world-look.test.mjs` then exits 1 with `expected "var(--text-strong)", got "var(--text)"`.
   - Fix: take "or the role of its words" out again. The rest of the sentence is right: with the background of `.scene-badge` removed, `world-look`, `scene-view` and `scene-badge-words` all pass.

## Minor

none

## What was compared and holds

- Settlements 1-10 stand where the task sends them: D-27, D-43, D-291 (3, 5), D-40, D-1060, D-325, and the section "Icons" of the skill `loop2-scene-art` with `reserved_icons.md` (6, 7, 10).
- No binding sentence changed in the range; only *Verification* fields and tests.
- D-40, D-70, D-543: the removed descriptions compared with the tests found by their lines `decision:`. D-70 is held whole, so `none` is right. For D-543 no test with a line holds the icon after a load; the entry names it and gives a pair.
- D-331: the roles of the circles are held by `tests/view/region-strips.test.mjs` (frame, mark, background, outline; no badge on a padlock), so the removal is right.
- D-27, D-43, D-291, D-512: each removed example is held by a test (`icons`, `game-icon`, `world-area`, which asserts no plate on the map).
- The added lines `decision:` stand at tests that hold the quoted sentences.
- The new test of D-43 fails when the rule becomes a mask.
- `shared-controls.test.mjs`: the new name matches the assertions, which are unchanged.
- No changed invariant test, no reserved choice, no screenshot, no change a user sees.

## Declined to judge

none

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=2` over `world-look`, `game-icon`, `icons`, `region-strips`, `world-area`, `shared-controls`, `terrain-picture`, `scene-badge-words`, `scene-view` (tests/view) and `tests/sim/archetype-meeting` | exit 0, 351 pass |
| words of the badge in another role, `world-look` | exit 1, as due: the part is tested |
| badge with no background, `world-look`, `scene-view`, `scene-badge-words` | exit 0: the part is unchecked, as D-320 says |
| drawing shown as a mask, `game-icon` | exit 1, as due |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

The tests ran on a copy of the worktree's `dist/`, not on a fresh build; the range changes no source. Not run: the full `npm test` (CI on the request), eslint and prettier.

## Reach beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification": the rule for the field.
- D-322, D-325, D-1060: to check the settlements.
- `src/browser/run-screen.css`, `src/browser/styles.css`: the rules the tests read.
- `.claude/skills/loop2-scene-art/SKILL.md`, section "Icons": settlements 6, 7, 10.

**Working copies:** `.runs/review-return/`, with a worktree of the head commit in `wt/`, in the root of the task's worktree; removed, `git worktree prune` run. A placeholder of this report written by mistake to the same path under the main checkout was removed at once, with the two empty directories it had made.

**Unread material:** none

**Searches not found or unclear:** none
