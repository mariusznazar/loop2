# Executor-39 report — slice 39, the scene takes the four new actions where their like stand

**Status:** done with concerns (the walk in the running game was not performed; see "Walk and screenshot").

**Commit:** `a433af13` on `task/wytwarzanie-rzemieslnika`, on top of the slice base `e7940623`. No commit was rewritten.

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/view/scene-actions.ts` | 1 | 0 |
| `src/browser/view/scene-gathering.ts` | 8 | 1 |
| `tests/view/scene-picture.test.mjs` | 52 | 5 |
| `tests/view/scene-timeline.test.mjs` | 24 | 0 |

The task text names `scene-picture.ts` for `USES_BACKPACK`; the set is in `src/browser/view/scene-gathering.ts`, so the change went there (adaptation of a mismatch, one line).

## What the change does

- `goalOf` (`scene-actions.ts`): `flintCampfire` („Skrzesaj — ognisko”) joins the campfire cases, so the mage walks to `SCENE_FIRE.mageAt`. `flintItem` („Skrzesaj — {rzecz}”), `sharpen` („Naostrz”) and `patch` („Załataj”) fall to the default and stay where they stand, as before.
- `USES_BACKPACK` (`scene-gathering.ts`): gains `repair`, `flintCampfire`, `flintItem`, `sharpen`, `patch`. Its comment names them.
- No picture or effect was added.

## Checks

Commands run from the worktree. The test runner takes one file, so `npm test -- tests/view` was not usable; the directory was run per file.

| Check | Command | Result |
|---|---|---|
| Red run, sources at the slice base, new tests | `npm test -- tests/view/scene-picture.test.mjs` | exit 1: 2 failing: "Skrzesaj — ognisko walks the mage…" (`stays` instead of `at 80`) and "a gathering of a stone that ends in the same reading as „Naostrz”…" (the loop failed first at `sharpen`, a `flight` instead of `null`) |
| Green run | `npm test -- tests/view/scene-picture.test.mjs` | exit 0, 85 pass, 0 fail |
| Green run | `npm test -- tests/view/scene-timeline.test.mjs` | exit 0, 32 pass, 0 fail |
| Badge test, the one red at the start | same file | was red from `badgeWords` reading `name` of an undefined item (the test's `TARGETS` lacked `flintItem`, `sharpen`, `patch`); now green |
| Formatting | `npx prettier --check` on the four files | exit 0 (after `prettier --write` on `scene-timeline.test.mjs`) |
| Lint | `npx eslint` on the four files | exit 0 |
| Content identifiers (TS under `src/browser/` changed) | `npm test -- tests/sim/content-identifiers.test.mjs` | exit 0, 0 fail |
| Rules (TS under `src/browser/` changed) | `npm test -- tests/sim/rules.test.mjs` | exit 0, 0 fail |
| All of `tests/view`, 222 files | `npm run build`, then `node scripts/test-node-file.mjs <file>` for each file, three at a time (`xargs -P 3`) | 222 files, 222 with 0 fail, exit 0 |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |

The full gate (`npm test` with no argument) was not run, as the handoff binds.

## Test-first and what was seen failing

- Goal: `Skrzesaj — ognisko` walks to the campfire. Seen red (`stays`) before the code, green after.
- Goal: `Naostrz`, `Załataj`, `Skrzesaj — {rzecz}` stay. The new test passes on the base: the default branch already did this. Not new code, so no red seen.
- Goal: the five actions in `USES_BACKPACK`. Seen red on the base through the stone-gathering test; the loop stopped at the first failing kind (`sharpen`), so `repair`, `patch`, `flintCampfire` and `flintItem` were not each seen failing on their own. This is a gap in what the run showed.
- Goal: the gathering of a stone while „Naostrz” ends in the same reading shows no effect. Seen red on the base (a `flight` appeared), green after. A control assertion in the same test checks that a stone alone flies.
- Goal: the comment over the list names the actions. Prose; no test.
- Goal (D-540): the character drawn in the frames of its archetype. The mage's idle, run, bend and death frames are covered by existing tests (`scene-timeline.test.mjs`, `scene-timeline-moments.test.mjs`). The craftsman's idle, run and bend frames are covered by an existing test. The craftsman's death frames had no test; I added one ("the craftsman falls in the frames of its own death sheet…", 8 frames of 160 ms, grey on the last). It passes on the base because the scene already draws it; no red seen, by design of the rule for existing behaviour.

## Choices

- The badge test's `TARGETS` table gained `flintItem: "stick"`, `sharpen: "stoneHatchet"`, `patch: "fiberTunic"`. Cause: the data gained these actions; the table had no target for them, so the badge's words read an undefined item. This is an input fix, not a weakening; the expected icon per action is unchanged.
- The new comment in `scene-gathering.ts` is in English with Polish action names, as the file's comments are.
- The new test for the stone is in `scene-picture.test.mjs` beside the existing "no effect where an action that takes pieces out of the backpack ended" test; the handoff's list of files was followed.

## Walk and screenshot

- Walk of `walkthrough.md`: **not performed.** The cycle's memory rule forbids opening a browser in this slice, so the four actions were not seen in the running game. Cases, by layer:
  - Mage's place for `Skrzesaj — ognisko`, `Skrzesaj — Patyk`, `Naostrz`, `Załataj`: checked by Node tests on the built module (`goalOf`), not in the running product.
  - Stone-gathering effect under `Naostrz` and the others: checked by Node tests on `sceneEffect`, not in the running product.
  - Badge icons and words for the four actions: checked by the badge test, not in the running product.
  - Side observation: none recorded.
- Screenshot of `ui_check.md`: **not taken**, same reason. The slice changes what the screen shows (the mage walks to the fire for `Skrzesaj — ognisko`), so the running-product check is left to the human or a later run.

## Working copies

No working copy was made. Logs and the source copies used for the red run were written to the session scratchpad (`the session scratchpad`) and are not part of the change. The source files were restored to the new version before the green run and the commit.

## Other places that state what changed

- Searched tracked files (excluding `.the-way`) for the fire actions and `USES_BACKPACK`, and for "Zapal — ognisko"-style wording in the scene code. Found only `src/browser/view/scene-actions.ts`, `src/browser/view/scene-gathering.ts` and the tests named above, which are all changed. `foundations/decisions.md` mentions the actions in D-318, D-367, D-540 and D-562; these are decision texts and were not changed by this slice (foundation entries are not in this slice's *Change*; row 27 of the plan is the foundation step's work).
- Searches not found or unclear: none in the code. The foundation's D-318 sentence was not checked against the decision text beyond the handoff's quote, since the foundation check passed.

## Unread material

- `guidelines/styleguide-browser-view.md` lines 1-104 and 1715-1758: not read in this slice (the handoff's *Read* list named them). The change does not alter a styleguide rule; this is a gap in the reading.
- `.claude/skills/loop2-scene-art/SKILL.md`: not read; no picture or effect was added or changed.
- `src/browser/sim/data/scene.ts`, `scene-archetype.ts`, `src/browser/AGENTS.md`, `guidelines/coding-browser-module.md`: partly read (the parts needed for the change); `coding.md` read in part (its opening and rules headings).
- `guidelines/testing.md` read lines 1-154 as the handoff gives.
- `.claude/skills/loop2-play/SKILL.md`: not read, since no browser was run.

## Searches not found or unclear

- Task text named `scene-picture.ts` for `USES_BACKPACK`: it is in `scene-gathering.ts` (see Files).
- None else.
