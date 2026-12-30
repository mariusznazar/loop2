# Report — slice 1, executor

- **Status:** done with concerns (three places outside this slice's *Change* need the orchestrator: see "Other places" and "Concerns")
- **Commit:** 55ea53f7b133db42c853dbcf165f1f593aaa1723 on `task/zmienne-w-funkcjach`, not pushed

## Files (added / removed)

| File | + | − |
|---|---|---|
| foundations/invariants.md | 1 | 1 |
| src/browser/sim/camp-programs.ts | 1 | 2 |
| src/browser/sim/function-variables.ts (new) | 203 | 0 |
| src/browser/sim/gone-parts.ts | 54 | 15 |
| src/browser/sim/program-functions.ts | 28 | 18 |
| src/browser/sim/program.ts | 2 | 1 |
| src/browser/sim/types.ts | 61 | 9 |
| src/browser/sim/understanding.ts | 13 | 7 |
| src/browser/view/condition-edits.ts (outside *Change*) | 11 | 3 |
| tests/sim/program-functions.test.mjs | 519 | 4 |

## What later slices stand on

- `types.ts`: `VariableId`, `FunctionVariable` (`{ id, name, kind: "thing", initial }` or `{ id, name, kind: "number", condition, initial }`, `condition` being the kind of condition), `ProgramFunction.variables?` and `nextVariableId?`, `FunctionUse.values?` (by the variable's number), `VariableValue` (a thing, `{ gone }` or a number). The marks are `thingVariable?` beside `item` or `resource`, and `numberVariable?` beside `value`; the type gives none to a place of the gear. `MisfitPart` is `{ gone: <name>, misfit: true }`.
- `function-variables.ts`: `MOST_VARIABLES`, `variablePlaces(rules, id)`, `thingsFitting(function, id)` (does not look at what is discovered), `filledRule(rule, function, use)`, `unfitRules(function, use)`.
- `gone-parts.ts`: `passedOverPart(part)` gives cause and words for a gone or a misfit part; `holdsMisfit(rule)`; `goneRuleReason` now answers for both, while `goneInCondition`, `goneParts` and `groupHoldsGone` count gone parts alone.

## Checks

| Command | Exit code |
|---|---|
| `node --test --test-name-pattern="functions with variables give on a map" tests/sim/program-functions.test.mjs`, with the filling switched off in `dist` | failed, 1 test of 1, on the assertion of the course: `sense moss` with its mark in place of `sense berry` |
| the same file, code restored | 0, 29 tests |
| `npm run build` | 0 |
| `node --test --test-concurrency=2` with the eight files of *Checks* | 0, 153 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0, "0 errors", also after the commit |
| `npx tsc --noEmit -p tsconfig.browser.json` | 0 |
| `npx eslint` on `src/browser/sim`, `condition-edits.ts` and the test | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 reports |

- **Order of the first test:** the code of the filling was written before the test, not after it. The failing run was made on the behaviour broken for a moment, in the built file only. It was piped, so its exit code was not read; the run reported `fail 1`.
- **Same for the invariant's other tests** (camp, data for data, a misfit thing's course): with the values of a use ignored, the camp test and the data test failed. The misfit course test was not seen failing on its own.
- After the run of 153 one more use was added to the camp test and that file alone was run again: 29 pass.
- **During writing** three tests failed on their own preconditions (the character never reached a rule the test wanted carried out). I changed the inputs of the tests, not the code.
- **Not run:** the full gate (CI). Tests outside *Checks* that read files changed here: `tests/sim/gone-parts.test.mjs`, `tests/sim/unusable-rules.test.mjs` and the tests of the view. No check ran longer than 15 minutes.

## Own-work check

The requirement most likely unmet: at the camp a misfit thing is passed over by a path of its own (`camp-pick.ts` reads no reason, it cuts the program to the repertoire). I added to the camp test a use of which nothing fits (stick to eat, rope to feed the fire with inside a „lub” rule, sword to craft with no furnace), over a twin without those rules. Course equal for 600 minutes: pass. It is now a permanent part of the test.

## Walk

None: the change alters nothing a user sees, since no check, save or screen can make a variable yet.

## Choices

- **Misfit part is a gone part with a `misfit` key.** Rejected: a separate kind of part, which would need an entry in about thirty places that ask `isGonePart`, many in the view. Cost if wrong: a reader that words the part itself with `goneWords` says the wrong sentence (see Concerns).
- **`misfit` is a cause of its own in `CAUSES`, right after `gone`.** One line more than "only change the function they call": without it a misfit thing in the condition would win over a gone one in the action on the send card (D-310).
- **`unfitRules` keeps a rule that holds both a misfit and a gone thing, with the reason „nie działa w tej wersji”.** Rules with only a gone value are not in the list. Rejected: leaving the double rule out. If the folded row must show only „tu nie pasuje”, the later slice filters it.
- **`useJudgement` changed only in its comment.** The reason that always stands on the folded row comes from `unfitRules`, since Programy has no judgement to read.
- **A use that lacks a value** takes the variable's initial value (as D-1209 does for the reader); a mark of a variable the function does not have leaves the plain thing or number.
- **A resource place takes every resource of the data.** Today each of them lies on some map, so this equals what the program check allows; checked against `allowedResources(null)`.
- **`camp-programs.ts` and `gone-parts.ts` ask `"use" in action` themselves**, which breaks the circle of imports.
- **The invariant's sentence** names the values and the rules left out for a misfit thing, with D-1202 in the sentence. D-1202 is not in *Derives from*, since that would need its *Verification* changed, and this slice writes no other entry.

## Adaptation

`src/browser/view/condition-edits.ts` was not in *Change*. A type check there fails for any new key of a condition, so the build could not pass. I added the two marks to its list of known keys and a clause to its comment. No behaviour changes.

## Changed invariant test

`tests/sim/program-functions.test.mjs` (program-functions-as-rules): tests added; of the existing ones only "a program is expanded without a change of what it is given" was altered, to cover a program with variables too.

## Concerns

1. **The view would word a misfit part wrongly.** `conditionParts` and `actionSentence` in `src/browser/view/rule-sentence.ts`, and `src/browser/view/condition-field.tsx:651` and `rule-pick.tsx:293`, call `goneWords(part.gone)`, so an expanded rule drawn by them would read „nie działa w tej wersji: patyk”. They should take `passedOverPart(part).reason`. `subjectOf` in `src/browser/view/unusable-rule-words.ts` would give „patyk — patyk tu nie pasuje” on the send card. Not reachable until a variable can be made.
2. **„Rozwiń na reguły”** (`unfoldRefusal` in `src/browser/sim/function-acts.ts:221`) reads the unfilled rules, so it does not yet refuse a gone or misfit value; the program check would then turn a misfit part into a gone one. Not reachable yet; the slice of unfolding has to close it.

## Other places that state what changed

Searched, with any whitespace between the words: `plain program rules`, `program-functions-as-rules`, `goneRuleReason`, `tu nie pasuje`, `gone part comes`, `under the condition of the rule that used`, `gone-parts.ts`.

- Changed: the comments of the files in *Change*.
- Named only, `foundations/decisions.md`: the *Verification* of D-126, D-310, D-547, D-992, D-1141, D-1202 and D-1206 says that no test checks parts which tests of this slice now hold by a line `decision:`. The foundation check reports no error for it. D-1140 and its rows need nothing.
- Named only, `guidelines/coding-simulation-module.md`, "Files of this kind": the table has no row for `function-variables.ts`. The foundation check does not ask for one.
- Repeated code: `isFunctionUse` is now also written as `"use" in action` in `gone-parts.ts` and `camp-programs.ts`, on purpose (see Choices).

## Reaches beyond the dispatch

- D-1201, D-1203, D-1204, D-1206, D-1207, D-1208 and D-1209 (`foundations/decisions.md:10762-10960`): the initial value, what the pick shows, what a missing value becomes.
- `program-check.ts`, `rule-conditions.ts`, `rule-faults.ts`, `unusable-rules.ts`, `camp-pick.ts` (parts), `run-readouts.ts`, `function-acts.ts`, `programs.ts` (parts), `judging-record.ts` (parts), `shared-condition.ts`, `data/camp-programs.ts`: every reader of the expanded program and of gone parts.
- `src/browser/AGENTS.md`, `guidelines/coding-browser-module.md` and `guidelines/styleguide-browser-view.md`, for the one view file.

## Working copies

`.runs/executor-1/` held scripts, a log and one copy of a built file; removed. `dist/` stays, made by `npm run build`.

## Unread material

- `guidelines/styleguide-browser-view.md`: read to about line 400 of 1405 and the list of headings; the change there is a list of keys in a type.
- `guidelines/coding-browser-module.md`: the first 28 of 34 KB.
- `src/browser/sim/understanding.ts`: lines 60-70 and the end after line 1060 not read.

## Searches not found or unclear

- The handoff names `.the-way/elements/<element>/SKILL.md`; it lies at `.the-way/elements/<element>/skill/SKILL.md`.
- The plan says `understanding.ts` stands at 776 of 800 lines; the file has over 1000, and the number counts lines without comments and blanks.

## Defects outside the slice

None met.
