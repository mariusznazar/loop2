PASS 9c5350609673dfc54c8cd67d78662b1ad99d9a37

# Review of the whole change — loop2: brakujące warunki reguł

Range `a4ce2d949de5629a41ea07c4f17fba260478d573..9c5350609673dfc54c8cd67d78662b1ad99d9a37`. All ten items of *To do*, the rows of *Settlements to record* and the plan's *Foundation entries* are met by the code, the data and the entries I read. No Critical and no Important finding.

## Findings

### Blocking (Critical, Important)

None.

### Minor, within the task

M1. **`src/browser/sim/rule-faults.ts:251` (Slice 12) — no test holds that „Zapas poniżej N” asks for no pieces.** `lacksOf` counts a condition as a demand for pieces only in the direction „co najmniej” (`condition.kind === "itemBelow" && isOpposite(condition)`). With the direction taken out, a rule „Zapas poniżej 8 szt. · Patyk → Eksploruj” under „Zapas poniżej 4 szt. · Patyk → Zbierz — Patyk” gets a false „!” („needed 8, below 4”), against D-305 („where the game is not certain it shows no mark”), and every test of the marks still passes. Before the change the two stocks were two kinds, so the direction read is new here. The code itself is right: on the head the probe gives no mark. Fix: one case in `tests/sim/condition-contradictions.test.mjs` beside „„Zapas” from a number up asks for pieces and bounds no gathering”: that program gives `{}`. Evidence: `reports/review-whole-probe-stock-below.mjs`; surviving mutants of StrykerJS at the line.

M2. **`tests/view/item-at-least-editor.test.mjs:210-213`, `tests/view/program-editor.test.mjs:846-850`, `tests/view/rule-picks.test.mjs:60-65` (Slices 16-18; R19-1) — filters and comments of a state that is gone.** The filters `!== "itemAtLeast"` take nothing out since Slice 19, and two comments say „The data still hold the old condition of the stock from a number up”, which is false. They would also hide the old kind if it came back. Fix: take the filters and the comments away.

M3. **`foundations/decisions.md:9884` D-376, *Verification* (Slice 24) — says no test checks what tests check.** It names as unchecked „the number field of the rule panel taking each condition's range and step” and „the number a condition starts with in the program editor”. `tests/view/rule-editor.test.mjs:1162` checks the range and the step of the field for eight of the ten kinds with a number (not „Wolne miejsca w plecaku” and „Czas do możliwej napaści”), and `tests/view/item-at-least-editor.test.mjs:78-95` and `tests/view/program-editor.test.mjs:453` check first numbers of „Zapas” and „Tu leży”. The base's entry named both as tested, and those tests stand. Fix: name only those two kinds of the field and the other first numbers as unchecked, or add the two rows to the test.

M4. **`foundations/decisions.md:8082` D-151, last binding sentence (Slice 2; R1-1).** „while ordinary world conditions keep their meaning in combat; the opponent-health condition is false there in both its directions” — „there” reads as „in combat”, where the condition does hold. The start of the sentence and D-376 say it right („outside combat”). Fix: write „outside combat” in place of „there”.

M5. **`foundations/decisions.md:9869` D-376, first sentence (Slice 2; R1-5).** It says that a condition with a number „holds while the value it reads is below the number”, and names the second direction only near the end of the same long sentence; the next paragraph (`:9871`) tells the case of „mam co najmniej N sztuk” again, now one direction of „Zapas” as any other. Fix: name both directions at the start and drop the repeated paragraph.

M6. **`foundations/decisions.md:9892` D-376, *Rejected* (Slice 2; R1-4).** „„Mam co najmniej” starting with 5 and not 1” is rejected because players lower the number, while the first number is now 8 and nothing here says so (D-423 does). Fix: a word that this was weighed for the former separate condition, with a pointer to D-423.

M7. **`guidelines/coding-saved-game.md:92-95` (Slice 8; R8-1).** The list of the keys a saved document may leave out („nieobowiązkowe są tylko `enchantment` …, `madeHere` …, `creatureEffects` … i `power` …”) lacks `opposite` of a condition, which this change adds, so „tylko” is no longer true. Fix: add it.

M8. **`src/browser/sim/carried-programs.ts:183-186` and `:264` (Slice 11; R11-1).** A carried `itemAtLeast` whose `opposite` is a value other than `true` becomes a gone part named „Zapas poniżej 3 szt. · Patyk”, the reverse of what it was; `tests/sim/carried-programs.test.mjs:201` fixes that name. Only a crafted document reaches it, and the rule is passed over either way, so nothing acts wrongly. Seen in the probe of crafted documents (rows `atLeastFalse`, `atLeastObj`).

M9. **`balance/describe.mjs:32-38` (Slice 13; R25-1).** Its own `directionPiece` repeats the one `src/browser/sim/element-words.ts:43` exports since Slice 25, in a file that already imports from that module (`describe.mjs:18`). `guidelines/coding-balance-instrument.md` asks for one place of a shared thing. Fix: import it.

M10. **`src/browser/view/rule-sentence.ts:101` and `src/browser/view/rule-pick.tsx:306` (Slices 9 and 13).** Both write out again the test `"opposite" in condition && condition.opposite…`, which `isOpposite` of `src/browser/sim/rule-conditions.ts:70` holds. Fix: call it.

M11. **`src/browser/view/condition-edits.ts:93-109` (Slice 1; R1-2).** `newCondition` builds a condition with four casts `as Condition`, so the compiler no longer says when a new kind needs a field the function does not give. The walk „every program the editor builds passes setProgram” in `tests/view/program-editor.test.mjs` catches it for every kind of today, so this is polish.

M12. **`tests/sim/carried-decisions.test.mjs:308-321` (Slice 22; R22-1).** The title says „keeps every other condition”, while the body checks `always` and `healthBelow` alone. The task's point 8 asks that the other known conditions stay known. The code keeps them. Fix: compare the whole list, starting from all conditions of version 33.

M13. **Old names of conditions left in tests (none; the plan's slices pass them over).** `tests/sim/element-words.test.mjs:43-49` („Puste — Głowa”), `tests/sim/completed-understanding.test.mjs:171` and `tests/sim/carried-versions.test.mjs:456` („Napaść możliwa za mniej niż”), `tests/view/extraction-pick.test.mjs:58,60` („Tu leży mniej niż” as the name of the condition). In `src/`, `balance/`, `guidelines/` and the skills none is left, and in the decisions only in *Rejected*.

M14. **`src/browser/sim/data/conditions.ts:200` (Slice 10).** The description „Porównuje liczbę wolnych miejsc w plecaku z liczbą. Poniżej 1: plecak jest pełny.” is two sentences, and the only such one among the conditions, actions, items, resources and creatures, while D-487 asks for „one short sentence”. What it says is what the task's point 4 asks for, and it stays true whatever the numbers of the data are. Fix: join the two, for example with „, a poniżej 1 znaczy, że plecak jest pełny”.

M15. **`foundations/decisions.md:9149` D-121 (Slice 21).** A space is left at the end of the paragraph on „Wytwórz” where a sentence was taken out. No effect on a reader.

### Findings of the slice reviews that no longer stand

R1-3, R8-2, R11-2, R11-3, R19-2 and R22-2 are fixed on the head. Of R11-4 the repeated composition in `src/browser/` is merged; its remark on comment lines over 100 characters I drop, since the files hold many such lines from before the change and no check forbids them.

### Out of scope

None.

## Declined to judge

- The Polish wording of the „!” sentences the task gives no pattern for (a resource on the tile, free places, places of a masculine or plural name, one condition in the group and one in the rule): chosen by the cycle, the resource sentence on the day advisor's word. No person has confirmed it. The sentences are grammatical and name both numbers; „W warunku jej grupy patyk: na kafelku postaci …” is the least smooth.
- The order in which one of several contradictory pairs of one rule is named (`pairRank`, `rule-conditions.ts:129`): not fixed by the task or a decision, and as before the change.
- „co najmniej” a number no backpack can reach (for example 50 pieces) gives no contradiction mark: outside point 7, which speaks of a condition and its opposite.

## Parts neither checked nor named:

none

## Checks the product gives this review:

- StrykerJS over the changed functions of `simulation` (`guidelines/testing.md`): **run**, with two departures. (1) Its set of tests was cut to the 28 files of `tests/sim/` that bear on the change, by a config of my own in the copy, so that it could end within 30 minutes; what the cut set kills, the whole set kills. (2) Mutants evaluated once at the load of a module (`ignoreStatic`), and so the rows of `data/conditions.ts`, `data/former-names.ts` and `data/hints.ts`, were left out: they are data, whose labels, directions, groups, ranges, first numbers and events `data.test.mjs` compares literally. Result: 826 mutants, 727 killed, 4 timed out (loops), 91 survived, 4 with no coverage, 88.5 %. `gear-places.ts`, `element-words.ts` and `former-names-lookup.ts` 100 %.
- Survivors, classified:
  - real gap: `rule-faults.ts:251` — M1;
  - held by tests outside the cut set, each run by hand with the change made in `dist/`: `rule-faults.ts:126` (`rule-faults-reference.test.mjs`, 6 fail), `program-check.ts:229-231` (2 tests of edits of a loaded program fail in the run of the 175 files of `tests/sim` and `tests/view` that edit a program), `understanding.ts:745-753` (`fox.test.mjs` 1 fail, `archetype-meeting.test.mjs` 5 fail);
  - equivalent: `attack-cooldown.ts:18, 36`; `carried-programs.ts:172, 192, 256, 266`; `completed-understanding.ts:139`; `data/conditions.ts:51`; `rule-conditions.ts:71` (the check admits `true` alone), `149, 177` (one kind has or lacks a number on both sides); `rule-faults.ts:124, 316` (a lacking stock raised to the number still holds „co najmniej”); `understanding.ts:301`; `program.ts:364, 368, 381`;
  - not worth fixing in a test: the texts of errors no player sees (`program-check.ts:106, 282, 293, 298, 302`), the order of `pairRank` (`rule-conditions.ts:131`), guards for documents or programs no part of the game makes (`program-check.ts:102, 237`, `rule-conditions.ts:78`, `rule-faults.ts:100, 103, 120, 133, 249, 310-314`), names of gone parts of odd shape that the change did not touch (`carried-programs.ts:228, 240, 244, 259`), and `completed-understanding.ts:61, 92`, lines as before the change;
  - `understanding.ts:914-923` (`chillRuleGroupName`): read by the view's tests of the band and the chronicle, which StrykerJS does not run; I did not run those by hand against the changed code.
- Comments against `### Comments`: read in the diff; the findings are M2 and M13.
- Trust boundary: crafted documents, below.

## Checks

| Check | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`, `git status --short` | 0 | the head of the dispatch, clean |
| `python -B .the-way/instruction-files/check_instructions.py` in the reviewed worktree | 0 | 0 errors, 0 warnings, 146 infos |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `.the-way` against its gitlink | 0 | both `bc3ad67ededbeea53e6687c27bc387b96603abf7` |
| `python -B .the-way/task-cycle/change_file_sizes.py <base> <head>` | 0 | largest growths: `rule-fault-words.ts` 212 to 277, `data/conditions.ts` 243 to 290, `rule-pick.tsx` 501 to 543, `carried-programs.ts` 447 to 478; `program.ts` 1082 to 1071 lines, about 790 of code, under the 800 of D-425 |
| `npm run typecheck` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | nothing over a threshold, so no run on the base |
| `npm test --` each of `tests/view/condition-direction-switch`, `rule-fault-words`, `item-at-least-editor`, `program-editor`, `rule-picks`, `tests/balance/cli`, `tests/sim/carried-fields`, `saved-game-admitted`, `tutorial` `.test.mjs` | 0 | nine runs, all pass |
| The 28 files of the StrykerJS set on the unchanged code (its first run) | 0 | pass, among them `carried-decisions`, `condition-directions`, `condition-contradictions`, `condition-direction-check`, `free-places`, `data`, `discovery`, `former-names`, `program-closed-lists` |
| Crafted conditions through `loadSavedGame`, `carriedSave` (versions 34, 33, 24) and `checkJoinedCondition`: `opposite` on a list and on „Zawsze”, values other than `true`, kinds `__proto__`, `constructor`, `toString`, an own `__proto__` key, a foreign key, a number of 1e308 and `null`, a target of 5000 characters, a list 5000 deep, `null` and a number in place of a condition | 0 | no exception but `ProgramCheckError` of the check; the load refuses each as `shape`, save 1e308, which it takes as D-376 gives; the reader carries, makes a gone part or loses the program with its name |

The move of `fittedPlaces` and `placeHasEmptySlot` to `gear-places.ts` agrees with WAY-365: first slice, the estimate in the plan, no re-export, neither file uses the other's definitions but by `program.ts` importing the new one.

The `sweep` of point 9 I did not repeat: `reports/executor-23-report.md` shows 59 of 59 result files alike on both sides with the old code proven on the old side, and no later commit changes what the instrument runs.

Not run: the full gate (CI, by the dispatch). The game in a browser: the walks of the executors cover the switch in both layouts, the names, the „!” and the tutorial, and I found nothing that asked for another; the walks taken over between slices stand in those reports with cases and verdicts.

### Commands longer than 15 minutes

- StrykerJS, first run with the static mutants: stopped by me after 17 minutes, unfinished; it writes no progress. Second run: 17 min 30 s. It runs in 4 processes (`concurrency`); a mutant evaluated at the load of a module runs every test file, which makes `ignoreStatic` the largest saving seen.

## Reaches beyond the dispatch

- Decisions D-300, D-310, D-345, D-486, D-487, D-546, D-547, D-548: what the changed names, the description and the carrying rest on.
- `.runs/heavy/heavy.py`, its first lines: how the queue takes a command.
- `.the-way/foundations/decisions.md` WAY-365, as `whole_change.md` asks.

## Working copies

`.runs/review-whole/head`, a detached worktree of the head with `.the-way` and `npm ci`, and the scripts and logs beside it in `.runs/review-whole/`: removed with `git worktree remove --force`, `git worktree prune` and the removal of the directory. The probe of M1 is kept in `reports/`.

## Unread material

23 decisions of my selection read whole: D-121, D-128, D-143, D-151, D-175, D-206, D-288, D-289, D-290, D-300, D-305, D-306, D-345, D-376, D-423, D-459, D-486, D-487, D-491, D-546, D-547, D-548, D-549. I took the selection from the task's „Decisions in play”, the plan's *Foundation entries* and the decisions the diff changes, not from an index of whole sections. Read in part: D-122, D-213, D-310, D-425 (their first paragraphs) and, in the diff alone, the decisions that only carry new names (D-125, D-140, D-144, D-145, D-178, D-291, D-295, D-309, D-316, D-380, D-404, D-455, D-772, D-958). Unread: D-64, D-142.

Guidelines: `coding-browser-module.md` was read without the rows `copy` of its table. Plan: read to Slice 4, Slices 23-25, *Coverage* and *Choices*; the other slices through their executors' reports. `tests/sim/carried-document-33.mjs`, a frozen document of 2754 lines, was not read, only used through the tests. `reports/foundation-1-report.md` was not read, since Slice 1 had a review of its own.

## Searches not found or unclear

none
