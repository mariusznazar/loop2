# Report: executor-3 (Slice 3)

**Status:** done

## Change

Commit `b8c5dc8abdfbeb5a834fe051ee6121d5bb3f03dd` (slice base `9129f8d9b`).

| File | Added / removed (lines touched) |
| --- | --- |
| `src/browser/sim/data/creatures.ts` (`MOVE_KINDS`, `MoveKind`, `CreatureMove`, `moves` of the three creatures) | +93 |
| `src/browser/sim/data/conditions.ts` (the condition, the target `move`, two comments) | 22 |
| `src/browser/sim/types.ts` (the member; `announced?` in `ConditionContext`) | 6 |
| `src/browser/sim/new-condition.ts` | 9 |
| `src/browser/sim/program.ts` (`kindHolds`, `chooseCombatRule` takes `announced?`) | 13 |
| `src/browser/sim/program-check.ts` (`checkMoveKind`, one case) | +12 |
| `src/browser/sim/rule-conditions.ts` (`pointedAt`) | +1 |
| `src/browser/sim/carried-programs.ts` (carries `move`; no target word for it) | 9 |
| `tests/sim/opponent-prepares.test.mjs` (new, 9 cases) | +231 |
| `tests/sim/former-names.test.mjs` (register) | +1 |

`src/browser/sim/camp-programs.ts` needed no change: a camp program refuses a condition outside `CAMP_CONDITIONS`.

## Checks

| Command | Result |
| --- | --- |
| `heavy.py -- node --test tests/sim/opponent-prepares.test.mjs`, before the code (on the build of Slice 2) | 9 of 9 failed (7 on assertions, one on a thrown `TypeError` for the missing condition row, and the function case). The exit code was hidden by a pipe |
| `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` on the ten files of *Checks* | exit 0, 182 pass, 0 fail |
| `heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_new_mechanic_entries.py"` | exit 0 |
| `heavy.py -- python -B -m unittest discover -s tests/quality -p "test_function_and_file_size.py"` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 135 errors, all "quotation stands in no binding sentence" in test files of later slices; the same count as Slice 2 reported; none in the files of this slice |
| `npx tsc -p tsconfig.browser.json --noEmit`, `npx eslint` and `npx prettier --check` on the changed files | exit 0 |

16 GB of memory were free before the builds and tests. Not run: the full suite, and the tests the *Goal* announces as left failing (they are not in *Checks*), so which of them fail was not measured. No long check, no long measurement.

## Own-work check

- Requirement: the condition "opens the pick of the actions of combat as the other conditions of a fight do", stands right after „Zdrowie przeciwnika” and is not offered to a camp program. No test of the slice holds the first two. A probe on a knowing game printed the suggestion `{"open":"combat"}` for both conditions, the group „Inne” as „Zawsze, Zdrowie przeciwnika, Przeciwnik szykuje, Czas do możliwej napaści”, the camp pick without it, and `null` for the target pick. The walk showed the first two on the screen.

## Walk

Checked with `npm run local` on Windows 11, Chromium headless through Playwright CLI, `https://127.0.0.1:56025`, computer layout and 360 x 740. State composed: a map run of „Las — głębiej” one minute before the first attack of the wolf, sent by the ordinary save request.

Left to later slices, as the *Goal* says: To do 11 (picking the kind) to Slice 26 and To do 13 (the sign) to Slice 27. To do 2 has no behaviour yet (nothing reads `moves`).

| Case | By what | Verdict |
| --- | --- | --- |
| To do 12: the first attack of a creature reveals the condition with „Uderz”, „Kopnij”, „Odskocz” | discovery sentence on the screen of the map run | passed: „W regułach można teraz sprawdzić: ... Zdrowie przeciwnika, Przeciwnik szykuje, ...” |
| The condition stands in „Inne” right after „Zdrowie przeciwnika” and can be picked | editor of a rule, both layouts | passed |
| A rule with it opens the group „Walka” of the actions | pick of the action | passed |
| The rule is saved in the program and survives a reload | „Zapisz w programie”, reload | passed: „1.2 Przeciwnik szykuje → Odskocz” |
| In a fight it does not hold | mark beside the condition | passed: „niespełniony teraz” |
| A camp program does not offer it | - | unchecked on the screen (the state held no camp program); the pick function and the program check were probed and tested |
| Side observation | console, phone measure | no console error; phone measure with the pick open lists nothing |

What I did not check: the camp editor on the screen; the pick by keyboard; the chronicle of a whole fight. The screenshots were looked at and not kept or shown: the slice's look is transitional (name alone until Slices 26 and 27).

## Choices (with the way rejected and the cost if wrong)

- `frame` of a move is counted from 0, as `CreatureImage.frame` is: wolf 0, 4, 3; bear 0, 0, 5; fox 0, 3. The task counts the frames from the first as 1. Rejected: storing the task's numbers. Cost if a later slice assumes 1-based: a pose off by one.
- Words of the moves (`announced` / `carriedOut`), written after the name of the creature. Only „szykuje się do skoku” is from the task: wolf „szykuje się do ugryzienia”/„gryzie”, „szykuje się do skoku”/„skacze”, „szykuje się do krążenia”/„krąży”; bear „szykuje się do ciosu łapą”/„bije łapą”, „szykuje się do przygniecenia”/„przygniata”; fox „szykuje się do ukąszenia”/„kąsa”, „szykuje się do uskoku”/„uskakuje”. Slice 16 reads them; changing them there is cheap.
- A move's `id` names the move, so the bear's two paw blows share `paw`; the place in the sequence tells them apart.
- `announced` is an optional last argument of `chooseCombatRule` and an optional field of `ConditionContext`; Slice 7 passes it. Rejected: a required `MoveKind | null`, which would touch `combat.ts`, outside *Change*.
- The health of the creatures stays as it was; only the damage numbers of Foundation entries row 1 stand in `moves` (the *Goal* of Slice 7 sets the health).
- `conditionName` in the reader of old documents gives a gone „Przeciwnik szykuje” without its kind; the form with the kind is Slice 26's. If Slice 26's words do not reach `carried-programs.ts`, add the file to it.

## For the orchestrator

- A program can now hold a new condition while the saved game is still version 45; the bump to 46 must be in a later slice before the merge.

## Other places that state what changed

Searched: the list of what a condition points at, "takes the first item the character knows", `opponentHealthBelow`, `strikeDamage`, the kinds handled by switch over `condition.kind`.

- Changed: the comments of `ConditionTarget`, `defaultItem`, `CONDITIONS` and `newCondition`.
- Named only, outside *Change*: `src/browser/sim/action-targets.ts`, comment of `conditionTarget` (about lines 26-28), lists a resource, an item, a place of the gear or nothing; it now lacks a kind of a move.
- No repeat of code was added.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-1240 to D-1243 whole, the start of D-1244, for the sentences the test quotes and the frames and names.
- `task.md` lines 140-175 and lines on the chronicle, `plan.md` by search for Slices 16, 26, 27: frames of the poses and the words.
- `src/browser/sim/data/creature-movements.ts`, `action-targets.ts`, `shared-condition.ts`, `element-words.ts`, parts of `view/combat-line.ts`, `view/rule-picks.ts`, `view/action-suggestion.ts`, and several tests as patterns.
- `.claude/skills/loop2-play/SKILL.md`, `tests/browser/local-game.mjs` and `known-game.mjs` (parts), `ui_check.md`: the walk.

## Working copies

`.runs/executor-3/` (edit script, compose script, state, probe, logs) and `.playwright-cli/` under the worktree: removed. The local start was stopped. Left: `.runs/checks/executor-3-console.txt` (the console of the walk, empty of errors; the play skill keeps it to the end of the cycle). `.runs/local-start/` is the product tool's own.

## Unread material

The entries of the handoff's ranges, the task passages and the Foundation rows were read. `tests/browser/` helpers and `ui_check.md` are reaches, read in part.

## Searches not found or unclear

- The task gives no words for the moves beyond „szykuje się do skoku” (see Choices).

## Added after the report, on the orchestrator's message

`src/browser/sim/action-targets.ts` was changed outside the slice's *Change*, since no slice of the plan holds it: the comment of `conditionTarget` now names a kind of a creature's move (2 lines added, 2 removed). This replaces the "Named only" line under "Other places that state what changed". Commit `281707fc66f11f007dab0d6230cc1aeeb21a6f69`, on top of `b8c5dc8ab`.

| Command | Exit |
| --- | --- |
| `npx prettier --check src/browser/sim/action-targets.ts` | 0 |
| `npx eslint src/browser/sim/action-targets.ts` | 0 |
| `npx tsc -p tsconfig.browser.json --noEmit` | 0 |

No build or test was run again, as only a comment changed.
