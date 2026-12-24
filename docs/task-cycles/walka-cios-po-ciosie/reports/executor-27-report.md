# Executor report - slice 27

- **Status:** done
- **Commit:** b14d8253 `test: :white_check_mark: hold that no action of a fight and no creature lacks its own picture`

## Files

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` (D-720, Verification) | 3 | 3 |
| `foundations/invariants.md` (scene-picture-coverage) | 1 | 1 |
| `tests/view/action-coverage.test.mjs` (new) | 34 | 0 |
| `tests/view/fight-coverage.test.mjs` (new) | 99 | 0 |
| `tests/view/fight-kinds.mjs` (new, outside the slice's Change) | 27 | 0 |
| `tests/view/fight-movements.test.mjs` | 7 | 76 |

## What was made
- `fight-coverage.test.mjs` took the two coverage tests of `fight-movements.test.mjs` (own movement of each action and state of a fight; the thing in the hand). The second now reads the game's `THINGS`, so an item with no picture fails it. Added: each thing used in a fight has a drawing no other thing has; every creature has a movement for each thing any creature has one for.
- `action-coverage.test.mjs`: every action, on every target the data give it, plays a described movement. It names no action and has no temporary list (the list would be empty).
- Invariant: one sentence added for the actions of a fight and the creatures.
- D-720: binding sentences unchanged; *Verification* names what the tests now hold, and the two held pairs of examples (the new blow and sixth weapon; the creature with no bite and the made-up thing of „Kopnij”) are removed from the agent-compared part. D-832 is unchanged, as the section says.

## Checks

| Command | Exit |
|---|---|
| `npm run build` (direct, per handoff) | 0 |
| `node --test --test-concurrency=2` on fight-coverage, action-coverage, fight-movements, creature-movements, scene-props | 0 (25 of 25) |
| `python the shared queue script of the main checkout -- npm run typecheck` | 0 |
| `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `node_modules/.bin/prettier --check tests/view/*.mjs`, `node_modules/.bin/eslint` on the three test files | 0 |

The handoff runs typecheck and build outside the queue; typecheck went through the queue as the section writes it (started after 0 s), build directly.

Invariant tests seen failing once (the built data under `dist/` broken for a moment, then rebuilt; same `node --test` command):

| Break | Exit | What failed |
|---|---|---|
| invented combat action `invented` and creature `lynx` with no movement (fight-coverage + action-coverage) | 1 | action-coverage; fight-coverage: own movement, thing in hand, creature `lynx` has no movement for bite |
| invented healing item `moss` with no picture (fight-coverage) | 1 | "moss has no picture in THINGS", and the drawing test |
| `THINGS.poultice` set to `THINGS.bandage` (fight-coverage) | 1 | "bandage is drawn as poultice" |

- Not run: the check "an entry of the temporary list whose picture exists" - there is no list.
- Not run: `tests/invariants/test_simulation_isolation.py` - nothing under `src/browser/sim/` changed.
- The first `npm run build` call exited 1 because the log directory did not exist yet; the build had not started. Rerun exit 0.

## Own-work check
Requirement most likely unmet: "each thing an animal does has its own movement". The data-derived test cannot see a doing that every creature lacks; `tests/view/creature-movements.test.mjs` ("every creature has a row for each thing it does or meets in a fight", with a written list) holds that and passed. Nor does the new test ask that two rows of one creature differ: `runIn` and `runOff` hold the same images on purpose.

## Behaviour the user sees
None changed: tests and foundation text only. No walk.

## Choices
- Creature test reads the set of doings from `CREATURE_MOVEMENTS`, not a written list ("no list of names"). Rejected: moving the listed-names test out of `creature-movements.test.mjs` (file outside the Change). Cost if wrong: two similar tests.
- `tests/view/fight-kinds.mjs` holds the constants and `choiceOf` that the two fight test files and action-coverage share. Outside the slice's Change; rejected: copying them. Cost if wrong: one small file to fold back.
- Invariant: a sentence added to the existing entry, which already holds two, rather than a new identifier. *Derives from* stays D-720.
- action-coverage has no uniqueness assertion; the group tests hold it.

## Other places that state what changed
Searched with `rg -U` over tracked files: `fight-movements`, `fight-coverage`, "A test names", `test zatrzymuje`, `scene-picture-coverage`, "test fails/names"; read section "Movements" of `.claude/skills/loop2-scene-art/SKILL.md`.
- The comments "A test names ..." in `src/browser/sim/data/movements-fight.ts`, `movements-doings.ts`, `movements-gathering.ts`, `fight-effects.ts` stay true.
- Nothing states the old thing. Only named (outside the Change): section "Movements" of the skill `loop2-scene-art` (`.claude/skills/...` and `.agents/skills/...`) names the gathering and doing tests but not `tests/view/fight-coverage.test.mjs`.
- Repeat only named: `shownBy` stands in `tests/view/doing-movements.test.mjs`, `gathering-movements.test.mjs` and `fight-coverage.test.mjs` (it stood in three files before this slice too).
- Similar, different on purpose: the creature test of `fight-coverage.test.mjs` and the first test of `creature-movements.test.mjs`.

## Reaches beyond the dispatch
- `.the-way/task-cycle/skill/foundation_step.md`, the invariant skill's `decide_entry.md`, `draft.md`, `write.md`, `template.md`, the decisions skill's `read.md`, `decide_entry.md` and the Verification lines of its template: needed to write the entries.
- D-832 and D-834 whole: to check the exception sentences and the creatures.
- `tests/view/held-things.test.mjs`, `doing-movements.test.mjs`, `gathering-movements.test.mjs`, `creature-movements.test.mjs`, part of `src/browser/view/scene-movement.ts`: to avoid repeating existing tests.

## Working copies
`.runs/executor-27/` held only check logs; removed. `dist/` was broken for the failing runs and rebuilt after each.

## Unread material
- `.the-way/elements/invariants/skill` template: read in part (form, method, sentence; the rest of the saved output not read).
- `.the-way/elements/decisions/template.md`: the lines around "Verification" only.
- `tests/view/scene-props.test.mjs`: lines 1-110 and the test titles after them.
- `spec.md` and `task.md`: the passages the handoff copies, and `task.md` lines 60-75.

## Searches not found or unclear
- The slice says both that the temporary list "would be empty: the test can go without a list" and that each new test is seen failing "with an entry of the temporary list whose picture exists"; the second was read as void.
- The invariant template asks one sentence per entry, while `scene-picture-coverage` already held two; the new words were added as a third.
