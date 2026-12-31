# Author report: porzadek-po-walce

**Status:** done

## Commits and files

- `9c18add66` refactor: part one, the five small fixes
- `558ce62c2` refactor: part two, strengths and turns out of the program file

Head `558ce62c2f129d5c71c3b67690a772253f13f455`, base `fb2698582`, tree clean. Not pushed.

Added/removed against base:

| File | + | - |
|---|---|---|
| foundations/decisions.md | 10 | 4 |
| guidelines/coding-saved-game.md | 5 | 3 |
| guidelines/coding-simulation-module.md | 1 | 0 |
| src/browser/sim/combat-rules.ts (new) | 39 | 0 |
| src/browser/sim/combat.ts | 6 | 18 |
| src/browser/sim/data/creatures.ts | 8 | 1 |
| src/browser/sim/fight-resources.ts | 40 | 0 |
| src/browser/sim/game.ts | 2 | 7 |
| src/browser/sim/program.ts | 15 | 52 |
| src/browser/sim/rule-faults.ts | 2 | 6 |
| src/browser/sim/run-readouts.ts | 1 | 1 |
| src/browser/sim/saved-game.ts | 17 | 15 |
| src/browser/sim/skills.ts | 10 | 1 |
| src/browser/view/combat-line.ts | 7 | 3 |
| src/browser/view/rule-pick.tsx | 8 | 8 |
| src/browser/view/rule-row.tsx | 2 | 1 |
| tests/sim/data.test.mjs | 1 | 0 |
| tests/sim/fight-resources.test.mjs | 1 | 0 |
| tests/sim/fight-turns.test.mjs | 19 | 0 |
| tests/sim/rule-signs.test.mjs | 1 | 1 |
| tests/sim/saved-game-fight.test.mjs | 29 | 0 |
| tests/view/combat-line.test.mjs | 20 | 0 |
| tests/view/rule-panel-descriptions.test.mjs | 18 | 2 |

## What changed, per point of the task

1. `answeredActions()` in saved-game.ts: the union of every creature's `defence.against` and `actionsOfEffect("drainsDefence")` (new, sim/skills.ts).
2. `rulesOfRound` in the new sim/combat-rules.ts, called by combat.ts, game.ts and saved-game.ts.
3. `threwOver` asks `actionsOfEffect("throwsOver")`.
4. New field `strikesBackAt` of the counterattack variant of `CreatureDefence`; the bear lists `strike`.
5. rule-pick.tsx asks `conditionTarget`.
6. `shortOfStrength` and the new `fightStrengthRefusal` in fight-resources.ts; `turnOfRule` in combat-rules.ts, importers repointed with no re-export; `dodgeOutOfStrength` stays in program.ts and judges the creature's turn with the new option `strengthAside` instead of comparing the refusal text.

## Checks

Tests written first, run on the unchanged code after `npm run build`:

- `node --test --test-concurrency=2 tests/sim/saved-game-fight.test.mjs tests/view/combat-line.test.mjs tests/sim/fight-turns.test.mjs tests/sim/data.test.mjs tests/sim/fight-resources.test.mjs` (exit code not captured, the output went through a filter): 165 tests, 160 pass, 5 fail, each for its reason: the two data shape tests (no `strikesBackAt`), "a bear strikes back at the actions its data name" (no such list), "a reaction loads after every action..." (`gust` refused as `shape`), "a creature thrown over after any action..." (no throw-over words after a strike). The last is the new invariant `save-version` case among them.

Deliberate breaks, each reverted after:

- `target === "gear"` alone in rule-pick.tsx: the three view test files tried (rule-pick-view, rule-panel-descriptions, opponent-prepares-pick) stayed green, 28 of 28, so the move pick had no cover. I extended "while the switch is on, each cell..." in rule-panel-descriptions; with the same break it failed (TypeError on `description`), restored 4 of 4 pass.
- `strengthAside` ignored in `combatRefusal`: `node --test tests/sim/fight-turns.test.mjs` 39 pass, 1 fail ("a dodge without the strength for it...").

On the final state (`558ce62c2`):

- `npm run build` exit 0; `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` through the heavy queue: exit 0, 9056 tests, 9056 pass (duration 979 s, about 16 minutes).
- A first run of the same command in the foreground under `timeout 590` ended with exit 124, unfinished; its log marked `saved-game.test.mjs` and `simulation-inputs.test.mjs` as failed files. The full rerun above passed both.
- `npm run typecheck` exit 0.
- `npx eslint <changed files of part two>` exit 0 (a first run reported two unused imports in program.ts, removed); `npx eslint` on the changed files of part one exit 0.
- `npx prettier --check` on the changed code and test files: all pass. On `foundations/` it warns on four files; `decisions.md` at the base fails the same check.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn.
- `python -B -m unittest tests/quality/test_function_and_file_size.py tests/quality/test_guideline_tables.py tests/quality/test_quality_invariants.py` through the queue: exit 1, 5 tests, the four of the first two files pass, the third failed to import (`format_support`, my way of calling it). Rerun `python -B -m unittest discover -s tests/quality -p test_quality_invariants.py`: 8 tests, OK. These three ran on the final state.
- Not run: the other tests of `tests/quality`, `tests/invariants`, the server and script tests, `npm test` (handoff: never here; CI runs it).

**Long check:** the simulation and view run, about 16 minutes, `node --test` with `--test-concurrency=2` as the handoff limits it; a higher number of processes is the switch that would shorten it.

**Proof of the rebuild** ("A rebuild of the simulation" of loop2-balance), done, not left to the orchestrator: `sweep` of all 69 reference programs on seeds 1-500, on a checkout of `fb2698582` and on `558ce62c2`, same flags; `diff -rq` of the two result directories exit 0, 0 programs failed on either side. Flags per program: its map, the branches of `needsOf` and those opening an action its rules use at top rank, its gear, its take list, and a `measuredBy` overlay where its archetype differs from the map's. The change touches no code of enchanted things, so no `--full` progression.

**Long measurements left:** none.

## Own-work check

Requirement most likely unmet: "Gra działa tak samo" for the reworked recognition of a dodge without strength and the moved refusal. Check: the sweep comparison above (identical) plus the deliberate break of `strengthAside` (caught). Second: "Test pada, gdy dane ... wymieniają czynność, której czytnik nie przyjmuje": the new test adds `gust` to a creature's data and `throwWeapon` to a branch's, and failed on the hand list.

## Walk

The change alters no behaviour a user sees: the same words, results, events and saves, shown by identical sweeps and the unchanged chronicle, sign and save tests; the actions the load accepts are the same three today.

## Foundation entries

- D-213, `the cycle's` (no row of the task carries it; the task says the entry gets a sentence if derivation needs one). It does: the entry said agreement of fields reads no game data.
  - EN: One agreement of fields reads the game's data, that of a creature's reaction with the action it follows: the load refuses it where the data name that action neither as one a creature defends against nor as one that takes its defence, also where a later data change took the action out.
  - PL: Jedna zgodność pól czyta dane gry, ta między odpowiedzią stworzenia a czynnością, po której stoi: wczytanie odrzuca zapis, gdy dane nie wymieniają tej czynności ani jako takiej, przed którą stworzenie się broni, ani jako takiej, która zabiera mu obronę, także gdy usunęła ją późniejsza zmiana danych.
  - Also edited in the entry: one sentence of *Rationale* narrowed and extended (reason and accepted cost from the task's question 2) and one way added to *Rejected* (the hand list beside the data). It is a new paragraph of binding sentences, so the old sentences and the test lines quoting them stay word for word.

## Reaches beyond the dispatch

- D-425 and `tests/quality/eslint-size-rules.mjs`, read for the size thresholds.
- `tests/view/rule-panel-descriptions.test.mjs`: a case added, because no test covered the move pick of point 5.
- `guidelines/coding-simulation-module.md`: a row for the new file in its table of files.
- `foundations/decisions.md`, `guidelines/coding-saved-game.md`: statements the derivation made false.

## Working copies

- `.runs/author/` (edit helper, sweep driver, backups) and `.runs/author/base/` (detached worktree of `fb2698582` with a `node_modules` junction): junction removed first, worktree removed with `git worktree remove --force` and pruned, directory removed.
- `.runs/sweeps/` (results of the side after the change) and `.runs/author-tests.log`: removed.
- All paths under ``. `node_modules` intact.

## Other places that state what changed

- Searched tracked files outside `.the-way` for `ANSWERED_ACTIONS`, `rulesStarted`, `startedRules`, `shortOfStrength`, `strengthRefusal`, `turnOfRule`, the wording of "only Uderz" in Polish and English, and of a comparison of refusal texts; `grep` over src, tests, balance, scripts, foundations, guidelines and .claude for the function names and the effect names.
- Changed: `guidelines/coding-saved-game.md` (the paragraph before the list of round agreements and the bullet naming „Uderz”, „Kopnij”, „Iskra”), D-213, doc comments of `reacted` and `threwOver`, the table in `coding-simulation-module.md`.
- Named only: the creatures' `defenceWords` ("na cios bronią odpowiada ciosem") state the counterattack to the player and are data that today agrees with `strikesBackAt`; a later change of that list needs those words changed too.
- Repeats taken over: the walk over the rules of a round stood in combat.ts, game.ts and saved-game.ts, all three merged into `rulesOfRound`, none had drifted. game.ts keeps `startedRules`, which now only adds the case of an activity event.

## Choices

- `rulesOfRound` and `turnOfRule` in a new file `combat-rules.ts`: combat.ts imports program.ts, so putting them into combat.ts would close a cycle. Rejected: fight-resources.ts, which is about strength. Cost if wrong: one more small file.
- `strengthAside` as an option of `judgeProgram`. Rejected: a field on `RuleJudgement` naming the kind of refusal, which changes a shape the view and tests read. Cost if wrong: one option only `dodgeOutOfStrength` uses.
- `energyRefusal`, the price of a spell or a making outside a fight, stays in program.ts and calls `shortOfStrength`; the price asked in a fight moved into `fightStrengthRefusal`. Rejected: moving the out-of-fight refusal too, which is no refusal of a fight.
- The counterattack list is a second list beside `against` (`strikesBackAt`). Rejected: a flag per action; same information, a shape less like its neighbour.
- The derived list is the union over all creatures, not the list of the fight's creature, as the task words it; it is the more lenient load.
- Part one is one commit, not five: two of the fixes share `actionsOfEffect` and two share hunks of saved-game.ts and combat.ts.
- Invariant tests: none changed; one `save-version` case added.

## Problems observed

- None in the product beyond the above.

**Unread material:** none of the dispatch list.

**Searches not found or unclear:** none
