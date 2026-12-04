# Executor report: slice 23, a shield in the second hand lowers a creature's blow and wears by the blows

**Status:** done with concerns

Concerns: the walk of `walkthrough.md` and the screenshot check of `ui_check.md` were not performed (see "Walk"); the change alters a number a user sees in a fight. Three test files fail on the base too, and are reported below with their results on the base.

## Commits

- `77c12495` on `task/katalog-przedmiotow`, on the base `f38a7d24`. Pushed nothing.

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `src/browser/sim/worn.ts` | 38 | 0 | `shieldReduction`, `shieldBlow` |
| `src/browser/sim/combat.ts` | 14 | 8 | `creatureTurn`: shield reduction after the dodge, shield wear, dodge practice condition |
| `tests/sim/shield.test.mjs` | 238 | 0 | new, 11 tests |
| `stryker.config.json` | 1 | 0 | the new file in the list of `tap.testFiles` |

## Checks, each as command and exit code

Test written first, run on the base code (`combat.ts` and `worn.ts` checked out from `f38a7d24` in the worktree, then restored to `HEAD`):

- `npm test -- tests/sim/shield.test.mjs`: exit 1, 8 failing, 3 passing. The 8 failing are assertion failures on the expected values (wolf with and without the shield, bear, dodge then shield, dodge-to-zero with the rank of „Zwinny odskok”, the wear, the wear of a blow the reduction takes all of, the break, the wear across encounters). The 3 passing are: a shield in the backpack lowers no blow; bites reduced by a shield with no dodge add no practice of „Unik przed ciosem”; the practice grows by one per strike the dodge's reduction takes damage from. These three also hold on the base code, so they guard the breaks a naive implementation would make (the first of them is the shield-in-backpack break, the second is the practice break, the third is the dodge-practice count); they are not new behaviour.
- Note on the first red run: before this record, I ran the file once with a wrong creature identifier (`niedźwiedź`) in the bear test; that run failed with a TypeError, not an assertion. I corrected the identifier to `bear` before any code change, and the base run above is the record for it.

After the code:

- `npm test -- tests/sim/shield.test.mjs`: exit 0, 11 of 11 pass (after the last edit of the test file).
- `npm test -- tests/sim/combat.test.mjs`: exit 1, 18 pass, 2 fail: "a weapon laid on the data is a target of the strike and deals the damage its own row gives" and "the program check accepts the strike with a weapon of the data and refuses it with any other target or none". Base (same run with my source edits stashed): exit 1, 18 pass, 2 fail, the same two. Cause: the expected target list lacks `stoneKnife`, `spear`, `fangKnife`, which earlier slices added to the data. Not this slice's; not changed.
- `npm test -- tests/sim/encounters.test.mjs`: exit 0, 29 of 29.
- `npm test -- tests/sim/otulina.test.mjs`: exit 0, 14 of 14.
- `npm test -- tests/sim/gear-combat-wear.test.mjs`: exit 1, 9 pass, 1 fails: "the map run takes the gear and the backpack the turns of „Załóż” left, when the turns resolve". Base: exit 1, 9 pass, 1 fails, the same test. Cause: the backpack gains `wolfFang` and `wolfHide` counts that the test's expected object lacks (NaN), items of later slices. Not this slice's.
- `npm test -- tests/sim/saved-game-pieces.test.mjs`: exit 0, 19 of 19.
- `npm test -- tests/quality/test_mutation_test_selection.py`: exit 0 (after the stryker edit).
- `python -B .the-way/elements/common/foundation_check.py`: first run exit 1 with 11 errors. The quotations in the new test stood in no binding sentence, or did not begin a sentence, of D-144, D-193 and D-478 (the rule is in `.the-way/elements/common/foundation_check.py` lines 70 to 95). I fixed the quotations to whole sentences of the binding paragraphs. Final run after the commit's last test edit: exit 0, "0 errors".
- Further tests of the code the change touches: `tests/sim/clothing.test.mjs` exit 0 (17 of 17; it reads `worn.ts`), `tests/sim/combat-spells.test.mjs` exit 0 (9 of 9), `tests/sim/gear-combat.test.mjs` exit 0 (8 of 8), `tests/sim/rules.test.mjs` exit 0 (6 of 6; it reads the source text), `tests/invariants/test_minute_span_split.py` exit 0 (9 tests OK; the invariant minute-span-split), `tests/quality/test_function_and_file_size.py` exit 0 (2 tests OK).
- `tests/sim/actions.test.mjs` (not in the handoff's list, run because it reads the same fixtures): exit 1, 34 pass, 1 fails: "the targets of „Napraw” are the items whose row carries the mark of repair…". Base: exit 1, 34 pass, 1 fails, the same test. Not this slice's.
- `npx prettier --check src/browser/sim/worn.ts src/browser/sim/combat.ts tests/sim/shield.test.mjs`: all pass (I ran `--write` on the three files once before the first run, then `--check` on the final files).

Not run:
- The full `npm test` with no file: the handoff forbids it on this stage.
- StrykerJS mutation run on the simulation files: the simulation part adopts it (`guidelines/testing.md`, Mutation testing), and the reviewer runs it. I checked mutations in my head instead; the list is in the own-work check.
- Nothing else is unchecked among the handoff's *Checks*: all listed commands were run, the three in the handoff's list at their stated result above.

## Own-work check

Requirement the work most likely does not meet: the shield wears by a blow that reaches it with damage above 0 after the dodge, not by the final damage (D-481, D-144); the dodge practice counts only where the pending reduction took damage (D-193); the damage is floored at 0 after both reductions; the break leaves no trace in the record of the turn (D-481).

Checks and what they showed (all on the final code):
- Wear on the after-dodge damage: "a shield wears by a blow that its reduction takes all of, and the damage stays 0" (reduction 9 against a wolf's 7: the damage is 0, the wear is 6 after six bites). Passes.
- Wear with no wear from a blow the dodge brought to 0: the rank-of-„Zwinny odskok” test now also asserts the wear is 1 (only the first strike, which met no dodge, wears it). Passes. This assertion was added after the first full run; it guards the mutation "every strike wears the shield".
- Practice: "bites reduced by a shield with no dodge add no practice" (the old code's damage-below-strike condition would count six); "the practice of „Unik przed ciosem” grows by one at each strike that the dodge's reduction takes damage from" (39 of 40). Both pass.
- Floor and order: "a dodge of 5 and a shield of 2 leave the blow after the dodge at 0" and the rank-of-„Zwinny odskok” test (dodge 7, shield 2: 0). Both pass. A mutation that reorders the two subtractions is equivalent here (both are subtractions followed by the same floor), so no test can catch it; I did not count that as a gap.
- Break and record: "a shield with its last blow left breaks at that blow..." asserts the slot and the piece are empty, the health is 64, and each turn's record is exactly `{kind, damage, characterHealth}`. Passes.
- Mutations I checked in my head: `afterDodge > 0` replaced by `true` (caught by the wear assertion in the rank test); `dodged` replaced by a condition on `>= 0` (caught by the no-dodge practice test); no shield reduction (caught by the first test); shield in backpack counted (caught by its test).

## Walk (`walkthrough.md`) and screenshot (`ui_check.md`)

Judged: the change alters behaviour a user sees. The damage of a creature's blow, shown in a fight's record, changes when a shield is held in the second hand, and a shield that breaks leaves its slot on the character screen. So a walk and a screenshot check apply.

Not performed. The way to the running product is `.claude/skills/loop2-play/SKILL.md` (`npm run local` over HTTPS, a Playwright browser, a composed save with a hide shield in the second hand and a wolf rule, sent by `PUT /api/saved-game`). I did not start it: it needs a build, a local server and a browser on a computer the handoff says is short of memory, and the handoff limits this stage to focused checks. Whether to run it on this commit is the orchestrator's decision.

Plan of cases I would check, unchecked:
1. A wolf's bite with a hide shield in the second hand: the record shows 5 where the empty hand shows 7.
2. A bear's bite with the shield: 17 where it shows 20.
3. The shield's break after its last blow: the second hand is empty on the character screen, and the chronicle has no line for it.
4. Side observation: none recorded (not run).

Stated plainly: the tests drive the same `resolveCombat` the screen reads, so the number on screen follows from the result; what the walk would add is the join to the view, which no test here crosses.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md`: the method's own reading, required by the method.
- `.the-way/elements/common/foundation_check.py` lines 70 to 95: the rule on quotations, to fix the eleven errors.
- `.claude/skills/loop2-play/SKILL.md` lines 23 to 36 and 285 to 340: the way to the running product, to judge the walk.
- `tests/sim/combat.test.mjs` lines 1 to 160, `tests/sim/gear-combat-wear.test.mjs` lines 1 to 80, `tests/sim/clothing.test.mjs` lines 1 to 80, `tests/sim/program-fixture.mjs`: the test helpers and the fixtures.
- `src/browser/sim/wear.ts`, `src/browser/sim/pieces.ts`, `src/browser/sim/data/items.ts` (the shield row, lines 450 to 480 and the comments at 98 to 110), `src/browser/sim/data/creatures.ts` (wolf and bear rows), `src/browser/sim/data/skills.ts` (`dodging`, `kicking`, `agileDodge`), `src/browser/sim/skills.ts` (`practiced`, `skillBonus`): the code the change meets.
- `stryker.config.json` lines 1 to 60: the list the new file goes into.
- `a private note of the author`: read before the commit, as the user's instructions require.

## Working copies

- `.runs/executor-23/`: log files of the runs. Removed at the end of this stage, with its full path.
- No worktree or clone was made. For the red run, the base versions of `combat.ts` and `worn.ts` were checked out into the task worktree (`git checkout f38a7d24 -- …`) and restored with `git checkout HEAD -- …`. For the base runs of `combat`, `gear-combat-wear` and `actions`, my uncommitted source edits were stashed with `git stash push` and popped afterwards. Both were restored before the next step; `git stash list` is empty.

## Other places that state what changed

Searched for `shield` and `tarcz` in `foundations/`, `guidelines/`, `tests/`, `src/`, `README.md` and `AGENTS.md`, and for "no test holds" and "unheld" beside a shield. Places found, none in my *Change*, none changed by me:

- `foundations/decisions.md` lines 7215 to 7227, D-144 *Verification*, the "Unheld" paragraph and its complies and violates lines: names "a shield in the second hand" and "damage a shield takes away growing „Unik przed ciosem”" as no test holds yet. Now partly held by `tests/sim/shield.test.mjs`.
- `foundations/decisions.md` lines 13817 to 13822, D-478 *Verification*: "the damage of a blow taken with the shield held, which no test holds yet". Now held.
- `foundations/decisions.md` lines 13646 to 13653, D-481 *Verification*: "the wear of a shield by the blows it takes and its break, and … the chronicle at a break, which no test holds yet". The wear and the break are now held; the chronicle part stays as it was (no chronicle entry exists to test).
- `foundations/decisions.md` lines 13707 to 13710, D-471 *Verification*: "the counting of the blows a shield takes in a map run … which no test holds yet". The count across encounters is held; the map-run carry is not, see gap below.
- `tests/sim/clothing.test.mjs` lines 161 to 166: says a held shield bears no wear in map minutes; still true, not changed.
- `guidelines/testing.md` trust-boundary row for `src/browser/sim/saved-game.ts`: mentions shield numbers for the load only; still true.

None of these was changed. Per the handoff, the foundation entries stay for the orchestrator.

## Defects left uncorrected

Not applicable: this is a slice, not a fix or a correction. The three failing tests above belong to earlier slices.

## Unread material

- `foundations/decisions.md` D-140 (lines 7038 to 7091) and D-141 (lines 7093 to 7118): read with each line cut to 400 characters for display; the tails of the long *Rationale* and *Rejected* lines of both were not read. Their *Verification* and binding paragraphs were read whole.
- The passages of `task.md` (46 and 250): taken from the handoff's copies; the file was not opened (the dispatch says it is not mine to read).
- All other files and entries the handoff names were read whole.

## Searches not found or unclear

- The task's *Read* for D-471 gives `foundations/decisions.md:13433-13445`; the entry sits at lines 13700 to 13714, as the handoff's range says. The task's range is stale.
- The walk's way (`loop2-play`) was found; the method's "where the foundation settles no way" did not apply.

## Choices made

1. The dodge's practice counts where `min(pending reduction, strike damage) > 0` (`combat.ts`), instead of the old `damage < strike damage`. Rejected: keeping the old condition, which would let a shield grow „Unik przed ciosem” (against D-193). Cost if wrong: the practice of a dodge that removes damage from a strike it does not reach.
2. A shield wears when the blow's damage after the dodge is above 0, before the shield's own reduction (D-481's wording). Rejected: wear on the final damage above 0, under which a shield larger than the blow never wears. Cost if wrong: the wear of big shields.
3. The shield's reduction and blow are in `worn.ts` (`shieldReduction`, `shieldBlow`), as the slice gives, and `combat.ts` calls them. Rejected: writing them in `combat.ts`, which would grow a file already long. Cost: none known.
4. The shield is recognised by its data row (`ITEMS[kind].shield`), not by the name of the item. Rejected: a fixed name. Cost: none known.
5. Between-encounter wear is tested by chaining two `resolveCombat` calls. The carry of the wear through a map run (the combat result applied to the run) is not tested in this slice. That is a gap, named here; `tests/sim/gear-combat-wear.test.mjs` covers the same path for the stick and clubs.
6. `tests/sim/shield.test.mjs` is listed in `stryker.config.json` after `sense-renew.test.mjs`, keeping the list in order.

## Problems observed

- Three tests fail on the base as well (`combat.test.mjs` ×2, `gear-combat-wear.test.mjs` ×1, `actions.test.mjs` ×1). Their causes are data added by later slices (weapon targets, wolf items) that their expected values lack. They will fail the full gate until the slice that adds them repairs them, which the orchestrator should know before the merge.
- The walk and the screenshot check were not performed (see "Walk").
