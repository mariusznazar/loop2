PASS 558ce62c2f129d5c71c3b67690a772253f13f455

Range fb2698582..558ce62c2, two commits, computed with `git diff` and `git log`; `git rev-parse HEAD` is the head given.

## Critical

none

## Important

none

## Minor

1. `foundations/decisions.md`, D-213, *Verification*: the sentence „No invariant and no test checks the exemplar, … the agreement of fields of one document, …” does not fit the new binding paragraph of the same entry. The agreement of a creature's reaction with its action is held by tests: `tests/sim/saved-game-fight.test.mjs`, "a reaction loads after every action the data of a creature or of a branch name" (cites that very sentence by `decision:`) and the refusals "a reaction to „Rzuć”" and "a reaction to „Podmuch”". A reader of the entry takes the part for unchecked. The sentence was already too broad at the base, where the same file refused disagreeing rounds, and nothing in the code is wrong, so Minor. Slice: none. Within the task.
2. `src/browser/sim/data/creatures.ts:48`, `strikesBackAt: CreatureDefence["against"]`: the comment says the list holds "those of `against`", but the type takes any action a creature can defend against. A later row that names in `strikesBackAt` an action missing from its `against` compiles and silently never strikes back, since `defenceAgainst` (`src/browser/sim/combat.ts:514`) returns no defence for it. Today's one row is right. A check of the subset in `tests/sim/data.test.mjs` would show it. Slice: none. Within the task.

## Against the task

- Point 1: `ANSWERED_ACTIONS` is gone; `answeredActions()` is the union of `defence.against` of the creatures and the actions of `drainsDefence`. Met.
- Point 2: `rulesOfRound` in `combat-rules.ts`, called by `combat.ts`, `game.ts` and `saved-game.ts`; I found no other copy of that walk in `src/`. Met.
- Point 3: `threwOver` reads `actionsOfEffect("throwsOver")`. Met.
- Point 4: `strikesBackAt` in the bear's defence, read by `reacted`; no action name is left there. Met.
- Point 5: `rule-pick.tsx` asks `conditionTarget`; in the data only `emptyPlace` has the target `gear` and only `opponentPrepares` the target `move`. Met.
- Point 6: `fightStrengthRefusal` and `shortOfStrength` in `fight-resources.ts`, `turnOfRule` in `combat-rules.ts`, no re-export; `dodgeOutOfStrength` compares no text. `energyRefusal`, which stays in `program.ts`, is the price outside a fight, which the task's context names apart. Met.
- `dodgeOutOfStrength`: the old form asked whether a dodge rule was refused in the words of the lack; strength is the last thing `combatRefusal` asks, so "wins with the strength set aside" is the same question. Read in the code and seen in the comparison below.
- Same game, same words, version 47, same shape: held by the comparison below; `SAVED_GAME_VERSION` and the saved types are untouched.
- No reserved choice, no branch or value made for a test, no operation that cannot be undone, no screenshot in the range. No invariant test is changed; one case marked `save-version` is added.
- Author's own-work check fits the weakest place (the dodge without strength). The judgement that no visible behaviour changes agrees with what I saw.
- Structure: `program.ts` 857 to 820 lines, `combat.ts` 849 to 837, `game.ts` 976 to 971, `fight-resources.ts` 69 to 109, `skills.ts` 392 to 401, `saved-game.ts` 2754 to 2756 (an exception of D-425), `combat-rules.ts` new with 39. No function or file over a threshold, no code left without a user, no name that stopped being true.

## Trust boundary: `src/browser/sim/saved-game.ts`

The base and the head gave the same verdict and reason for 7308 crafted rounds: every action kind of the data and `__proto__`, `constructor`, `toString`, an empty text, `null` and a number as the kind, with and without an item, each with six reactions, a foreign kind and a list among them. None threw. A reaction is taken after `strike`, `kick` and `spark` alone, as before.

## Declined to judge

- The counterattack's words `defenceWords` of the bear, a second statement of the rule for the player: the task moves the rule, not the words, and they agree today.
- `if (fightStrengthRefusal(...) === null) return false` in `dodgeOutOfStrength` and the price asked before the cost in `fightStrengthRefusal` change no result of today's data (see the mutation run): the base had the same two, and the task asks for a move.

## Parts neither checked nor named

none. The new paragraph of D-213 has three parts: the refusal of an action the data do not name, the acceptance of one a creature or a branch names, and the refusal after the data lost it. The first is held by the two refusals named in Minor 1, the other two by the new test, which I opened and saw fail on the hand list.

## Checks the product gives this review

- Mutation testing of the changed rules of the simulation (`guidelines/testing.md`, "Mutation testing", D-94): run, 45 s, `stryker.js run --concurrency 2` on the changed statements of seven files with six test files; 92 mutants, 83 killed, 9 survived. Survivors:
  - `fight-resources.ts:44`, the words of the price: no gap; `tests/sim/effect-spells.test.mjs`, not in the run, fails when the words are changed (tried by hand).
  - `fight-resources.ts:48`, `fight-resources.ts:52`, `program.ts:811`, `program.ts:816`: equivalent on today's data; the base had the first three, and the last only saves judging.
  - `combat.ts:568`, `game.ts:127`, `saved-game.ts:1293`, `skills.ts:264`, a made-up text in an empty list: does not compile, or a name no action has.
- The size of functions and files, checked at review (D-425): run, passes.
- Comparison of the comments the change brings with `### Comments`: made, no finding.
- Level of each test, source of its expected value, the error it catches: made, no finding; the expected values are written out by hand and the changed data are restored in `finally`.
- A refusal test at a changed trust boundary: present.
- The conditions of return of deliberate exclusions (D-89): the change touches none of the excluded kinds.
- Review of the borders that are configuration (workflows, compose, Dockerfile, deploy): the change touches none.

## Checks run

In worktrees of the head and of the base; at least 12 GB of memory free before each start I measured.

- `npm run build` in both: exit 0.
- `node --test --test-concurrency=2` through the queue on `tests/sim/` saved-game-fight, fight-turns, data, fight-resources, rule-signs, import-cycles, content-identifiers and `tests/view/` combat-line, rule-panel-descriptions: exit 0, 243 of 243 pass.
- `npm run typecheck`: exit 0. `npx eslint --max-warnings 0` on the 20 changed code and test files: exit 0.
- `python -B -m unittest discover -s tests/quality -p test_function_and_file_size.py`: exit 0, 2 tests.
- `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree: exit 0, 0 error, 0 warn.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors (read through a filter, so its own exit code was not captured).
- `python -B .the-way/task-cycle/change_file_sizes.py fb2698582 558ce62c2`: exit 0, numbers above.
- Comparison of base and head, `node diff-fights.mjs base` and `head`, then `cmp`: identical. 20 000 random fights (three creatures, mage and stamina, random branches, gear, strengths and programs), each with its result, chronicle text, judgements of both turns at six stamina values, refusals outside a fight and rule signs, and the crafted rounds above. The run met 15 836 dodges without strength, 643 counterattacks, 2 576 drains by a kick, 305 by a spark and 510 creatures thrown over. Script kept: `reports/review-whole-diff-fights.mjs`; it stands in a directory with built checkouts `base/` and `head/`.
- Code broken on purpose in the head worktree, each with the one test file meant for it: the hand name `spark` in place of `actionsOfEffect("drainsDefence")` fails saved-game-fight; `kick` by name in `threwOver` fails combat-line; `strike` by name in `reacted` fails fight-turns; `gear` alone in `rule-pick.tsx` fails rule-panel-descriptions.

Not run:

- The author's sweep of 69 reference programs on seeds 1-500: its results were removed, and I did not repeat it, since the comparison above reaches the changed code more densely. It stays the author's claim.
- `npm test`, the rest of `tests/quality`, `tests/invariants`, the server and script tests: held back by the handoff, left to CI.
- The game in a browser: the change draws nothing new.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

`.claude/skills/loop2-balance/SKILL.md`, section "A rebuild of the simulation": the proof the task owes. `reserved_choices.md` of the-way, its rule and examples: the check of section 2.

## Working copies

`.runs/review-whole/head` and `.runs/review-whole/base` (worktrees with a junction to `node_modules`) and the logs in `.runs/review-whole/`, all under ``: junctions deleted first, worktrees removed and pruned, directory removed. `node_modules` of the reviewed worktree is intact and its tree is clean.

## Unread material

Decisions of the index read whole: 12 (D-147, D-177, D-206, D-213, D-386, D-486, D-498, D-1040, D-1070, D-1260, D-1262, D-1263). The index of the selection was read whole: 129 decisions in full, 499 by question.

- `guidelines/styleguide-browser-view.md`: read to line 384 of 1426. The change alters no look, control or text.
- Invariants: read whole those the change reaches (simulation-isolation, simulation-inputs, content-identifiers, program-rule-pick, nature-energy-range, save-version, saved-game-reader, rule-state-from-pick, descriptions-setting-reading, over-limit-game-state, simulation-import-cycles, new-mechanic-entries); the others of the two parts were not read.
- Part map: the entries of browser-view and simulation read to their trust boundaries, not the lines after them. Glossary: only "combat turn" and "round of a fight".
- `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear

none
