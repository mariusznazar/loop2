# Report — executor of Slice 17

**Status:** done

Base: `d7fe94448`. Commits: `9e8ca2290` and the one of the section "Sent back by the orchestrator" at the end, which supersedes the failing check and the concern named above it.

## Files changed (added / removed lines in total: 58 / 17)

- `src/browser/view/rule-fault-words.ts` (+9): words of the reason `notBrought`: „Ta reguła nigdy nie ruszy. Trzeba wpisać tuszę wilka na listę „Wynieś”. Zadziała to od następnego przejścia.”
- `src/browser/view/camp-lines.ts` (net of `24` changed lines): `doingWords`; a dressing is „W obozie · robi: mięso”, from `madeBy` of `sim/dressing.ts`.
- `src/browser/view/rule-fault.tsx` (+2 / -1): doc comment of `causeOf`. **Outside the slice's *Change*; the *Goal* asks for it.**
- `tests/view/rule-fault-words.test.mjs` (+17), `tests/view/camp-lines.test.mjs` (+9), `tests/view/rule-picks.test.mjs` (+3), `tests/view/program-editor.test.mjs`.
- `foundations/decisions.md`: **D-1315**, *Verification* is now `none` (the new test holds the sentence on the explanation by its `decision:` line, so the unchecked part and its pair are gone).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/rule-fault-words.test.mjs` (written first, before the code) | 1 (`no words for the fault notBrought`) |
| `npm test -- tests/view/camp-lines.test.mjs` (written first, before the code) | 1 (actual „W obozie · robi: Opraw — Tusza wilka”) |
| `npm test -- tests/view/rule-fault-words.test.mjs` | 0 (40 pass) |
| `npm test -- tests/view/camp-lines.test.mjs` | 0 (8 pass) |
| `npm test -- tests/view/camp-report.test.mjs` | 0 (11 pass) |
| `npm test -- tests/view/camp-programs.test.mjs` | **1** (16 pass, 1 fail; fails on the base too) |
| `npm test -- tests/view/rule-picks.test.mjs` | 1 before the test update (3 fail), then 0 (19 pass) |
| `npm test -- tests/view/program-editor.test.mjs` | 1 before the test update (2 fail), then 0 (61 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| eslint and `prettier --check` on the 7 code and test files | 0 |

`npx eslint ... tests/view/*.test.mjs` once answered "The command line is too long" and linted nothing; the run on the named files replaced it.

### The failing test that is not this slice's

`tests/view/camp-programs.test.mjs:114`, "the picks of a camp program hold the closed lists of the camp alone, in the groups that hold any of them". Run on the base `d7fe94448` in a worktree: exit 1, the same test, 16 pass, 1 fail. The expected „Żywność” list of the camp pick is `["Zjedz","Ugotuj","(Ugotuj w garnku)"]`; the pick also gives a fourth cell beginning „Op…” (the message is cut; a guess: „Opraw”, which Slice 14 added to the camp program). The file is in no earlier slice's *Change* that I read (Slice 14 lists `tests/sim/camp-programs.test.mjs`, not the view one), no *Goal* I read announces it, and it is not in my *Change*, so I left it. It needs a fix: the expected list gets „Opraw”.

## Concern: dried meat on the camp card

The camp card names a making by `plural.few`, so while a character dries meat at the camp it reads „W obozie · robi: suszone mięsa” (`ITEMS.driedMeat.plural.few`; read from the data and `doingWords`, not run). Meat is a mass noun, so this is wrong Polish. My *Goal* covers the dressing only, so I changed nothing there. A fix needs a decision on where the mass-noun form stands (a field of the item, or the name for such items). D-447 gives only „suszone jagody” as its example.

## Own-work check

Requirement most likely unmet: To do, 3, the explanation of the mark names the list „Wynieś” and that it works from the next map run, and the mark offers no „Pokaż obie reguły” for it. The first is the new test (both carcasses). The second: `causeOf` returns null for every kind but `threshold` and `covered` (read in the code, not tested here).

„on the plate of fire and food” of the *Goal*: the group and the order are asserted in `rule-picks.test.mjs` and `program-editor.test.mjs`; I added no assertion of the plate itself, which is the `plate: "fire"` field of the action's data. I did not check whether `tests/sim/data.test.mjs` holds it for `dress`.

## Walk and screenshot

The walk is left to Slice 18 by the slice's *Goal*: To do, 3 (the mark, its explanation, „Opraw” in the editor) and To do, 7 (the camp card and report). Screenshot of the changed texts (mark explanation, camp card) in both layouts: **not checked**, left to the walk of Slice 18; no browser was opened.

## Other places that state what changed

Searched tracked files (without `.the-way`) for `contradictory\s+rule`, `which\s+has\s+no\s+cause`, `named\s+by\s+the\s+things\s+it\s+makes` and the old D-1315 sentence on the unchecked part. Found: the `causeOf` comment (changed) and the `campLine` comment (changed); `tests/view/rule-fault-both.test.mjs:182` names a contradictory rule only, which stays true. No other place of the D-1315 sentence.

Repeats: none taken over.

## Reach beyond the dispatch

- `.the-way/elements/decisions/template.md`, "Verification": to edit D-1315 as the handoff asks.
- `src/browser/view/rule-fault.tsx`, `src/browser/sim/dressing.ts`, the meat rows of `src/browser/sim/data/item-rows-meat.ts`: the comment to correct, the helper of Slice 12, the forms of the names.
- The plan's sections of Slices 12, 14 (head), 15, 16, 18: to learn which tests were announced as failing.
- `.the-way/task-cycle/change/ui_check.md`: the method asks for it.

## Working copies

`.runs/executor-17/base` (worktree of `d7fe94448` with a junction to `node_modules`): junction removed first, then the worktree, then `git worktree prune`. The edit scripts and logs under `.runs/executor-17/` removed with the directory.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The explanation keeps the opening „Ta reguła nigdy nie ruszy.” of the other reasons and is declarative | an imperative „Wpisz …”; dropping „nigdy” since the next run can start it | one string and its test |
| The carcass is named in the accusative from its data row | the bare word „tuszę” | one string |
| A dressing is named on the camp card by the meat's `name` | `plural.few`, which gives „mięsa” | one line |
| D-1315 *Verification* edited directly by the template, as the handoff gives, not through `the-way-record-decision` | running that skill for a field upkeep | the field is re-done |

## Unread material

- The task and plan passages of the handoff: read as copied. `foundations/decisions.md:12557-12574` D-1315 read whole (and D-305).
- `tests/view/program-editor.test.mjs`: not read whole before changing it (2402 lines): lines 1-80, 820-980 and 1170-1290, then changed by exact-match replacement.
- `tests/view/rule-picks.test.mjs`, `camp-lines.test.mjs`, `rule-fault-words.test.mjs`: read whole. The guideline files of *Read* and `src/browser/AGENTS.md`: read whole.
- `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`: read.

## Searches not found or unclear

- The *Read* range "program-editor.test.mjs:850-960 the plates of the actions" holds the list of action kinds, not plates; no view test of the pick asserts a plate.

## Sent back by the orchestrator

Commit `f4fd687bf`. **All files below except `camp-lines.ts` and its test are outside the slice's *Change*; they were changed because the orchestrator sent me back.**

### 1. `tests/view/camp-programs.test.mjs`

The fourth cell of „Żywność” is „Opraw”, open (not greyed). Slice 14 (`57b46f6fc`) put it on the camp program, and D-992 asks it: "It holds „Opraw — {tusza}” with every carcass too, last on that list, after the cookings". The pick is right; the expected list gained „Opraw” (the exact list is still compared) and the test a `decision:` line of that sentence. No code change.

### 2. Meat named in the plural

Confirmed by running `campLine` over every recipe made at the camp: `driedMeat` read „W obozie · robi: suszone mięsa”; the others are countable nouns and read well („sznury”, „suszone jagody”, „krzesiwa”, „nosidła ze skóry”). The report from the camp (`camp-report.ts`) used the same form and read „zrobione mięsa ×8, suszone mięsa ×2”, against To do, 7 („raport po powrocie wymienia zrobione mięso”), so it is fixed with the card. Fix: a field `mass` of an item's row (`items.ts`; set on `meat` and `driedMeat` in `item-rows-meat.ts`) and one function, `madeName` of `camp-lines.ts`, that the card and the report both use. The `plural` forms stay, since counts read them.

Choice: a field of the data (D-18: what a thing is stands in its row). Rejected: changing `plural.few`, which the counted forms read; a list of names in the view. Cost if wrong: one field and one function.

Not changed: sentences that count pieces (`countedName`, such as „Czeka na 3 mięsa” in the mark of a threshold) still use `plural.few` for meat.

### Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/camp-lines.test.mjs`, before the fix | 1 („suszone mięsa”) |
| `npm test -- tests/view/camp-report.test.mjs`, before the fix | 1 („zrobione mięsa ×8, suszone mięsa ×2”) |
| `npm test --` `tests/view/camp-lines` (9 pass), `camp-report` (12), `camp-programs` (17), `rule-fault-words` (40), `tests/sim/data` (94), `rule-pick-data` (4), `dressing` (10), `camp-dressing` (10), each `.test.mjs` | 0 |
| `npm test -- tests/invariants/test_new_mechanic_entries.py` | 0 |
| `tests/quality/test_function_and_file_size.py` through the heavy queue | 0 (2 tests) |
| `foundation_check.py` | 0 (0 errors) |
| eslint and `prettier --check` on the 7 files | 0 |

Guideline read for the data change: `guidelines/coding-content-data.md`, whole. `items.ts` read only around the plural field. The walk of the card and report stays with Slice 18. The probe script under `.runs/executor-17/` was removed with the directory.
