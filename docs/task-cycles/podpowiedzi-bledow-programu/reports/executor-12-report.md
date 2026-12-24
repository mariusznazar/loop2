# Slice 12 report: the words of the advice inflect with the number

**Status:** done with concerns

The concern is a difference between the task's example texts and what the module writes: see "Concern for the orchestrator" below.

## Commits (branch `task/podpowiedzi-bledow-programu`, worktree `the task's worktree`)

- `4db9c265` feat: :sparkles: word the advice of a common condition with its number (D-810)
- `fdb5e4fa` style: :art: format the words module as Prettier writes it (the first commit was not Prettier-clean; this commit only reflows one object literal)

## Files changed

- `src/browser/view/shared-condition-words.ts`: new, 55 added lines in `4db9c265`; `fdb5e4fa` +4 −1.
- `tests/view/shared-condition-words.test.mjs`: new, 103 added lines.
- `guidelines/coding-browser-module.md`: +1 line, a row for the new file in "Files of this kind" with status `copy` and decision `—`, placed between `screen-registry.ts` and `stage-camera.ts`.

## Design

- `sharedConditionAdvice(shared, texts)` takes `Pick<SharedCondition, "place" | "count" | "condition">` from `src/browser/sim/shared-condition.ts` and a record `AdviceTexts` keyed by `start`, `end`, `whole`. It replaces `{reguły}` and `{warunek}` in the text of the place and returns the result.
- `{reguły}` value: for `whole` always „Wszystkie reguły tej grupy mają”. For `start` and `end`: the number is „Trzy”/„Cztery” for 3 and 4, digits otherwise; the ordinal, the noun and the verb are chosen by `countedName` from `counted-name.ts` (few: „pierwsze/ostatnie”, „reguły”, „mają”; many: „pierwszych/ostatnich”, „reguł”, „ma”). Teens 12 to 14 take the many form through `countedName`.
- `{warunek}` value: `conditionSentence` from `rule-sentence.ts`, so the condition reads as a rule's row does.
- Replacement uses `split`/`join`, not a regex or `replace` with a string, so a `$` in the condition text stays as it is.
- Choice: one function taking the texts as a record rather than one function per place. Rejected: three functions, one per place, which would make Slice 13 pick the function by place itself. Cost if wrong: Slice 13 must key the texts by the same three names; a mismatch fails at the type level, since `AdviceTexts` requires all three keys.

## Checks

- Failing test first: `node --test --test-concurrency=3 tests/view/shared-condition-words.test.mjs` on a stub module that returned `""`, exit 1, 6 assertion failures (`AssertionError`, not a missing module). Log: `.runs/executor-12-red.log`.
- Same test after the implementation: exit 0, 6 of 6 pass. Log: `.runs/executor-12-green.log`, rerun after formatting in `.runs/executor-12-green2.log`.
- `npm run build`: exit 0 (three runs, the last before the formatting commit: `.runs/executor-12-build3.log`).
- `node --test --test-concurrency=3 tests/view/shared-condition-words.test.mjs tests/view/condition-lines.test.mjs`: exit 0, 15 of 15 pass (`.runs/executor-12-final.log`).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors" (run twice: `.runs/executor-12-foundation.log`, `.runs/executor-12-foundation2.log`).
- `npm run typecheck`: exit 0 (`.runs/executor-12-typecheck.log`), run before the formatting commit.
- `npx prettier --check` on the three files: passes after the formatting commit.
- Not run: `npm test` (the handoff forbids it locally), eslint (not in the handoff's checks).

## Own-work check (section 3)

- Requirement most likely unmet: the placeholders and the inflection for 22 and 12 to 14. Check: the test table includes 12, 14, 22, 23, 25 for start and 12, 22 for end, all with literal expected sentences. Result: all pass.
- Mutation thought-check: a wrong teen rule (12 read as few) fails the 12 and 14 cases; swapping start and end fails the end cases; dropping either placeholder replacement fails every case; a regex-free replace that stops at the first placeholder occurrence is not caught, but no text of the three has a second occurrence.

## Concern for the orchestrator

The task's To do 6 example reads „Temperatura poniżej 36,5”, without the unit. The module fills `{warunek}` with the row's text, which is „Temperatura poniżej 36,5 °C”, because `temperatureBelow` has the unit `°C` in `src/browser/sim/data/conditions.ts` and the spec says the condition stands as the row writes it. The tests expect „36,5 °C”. Two ways to settle this: keep the row text (the module as built), or drop the unit from the advice text. The first is what the spec says; the second would need a different rule for the condition. The orchestrator should confirm which, since Slice 13 writes the texts into the hint data.

## Reaches beyond the dispatch

- `guidelines/styleguide-browser-view.md`, section "Hints of the tutorial" (line 1607), read to check the rules of a tutorial text; the module draws nothing and takes no design value, so no change followed from it. The rule "Before changing a file of the part browser-view, read styleguide-browser-view.md" in `AGENTS.md` asks for the whole file; I read only this section and the headings list. This is the gap in my reading.
- `guidelines/coding-browser-module.md`, table rows only (lines 1–125); its rules section after line 126 was not read whole.
- `guidelines/coding.md`: read through line 150 only.
- `foundations/decisions.md` D-810 (line 15608) read as far as its Verification; its tail was not read.
- `tests/view/rule-fault-words.test.mjs`, the first 30 lines, for the test file's conventions.

## Working copies

None. The checks ran in the worktree itself. The logs listed above are in the worktree's `.runs/` root (ignored). Removed: `.runs/executor-12-base-guideline.md`, a temporary copy of the guideline from `HEAD` used to test whether the guideline was Prettier-clean before the change. No `.runs/executor-12/` directory was made.

## Other places that state what changed

- The new module's existence is stated in `guidelines/coding-browser-module.md`, the table, changed (see Files changed).
- No other file states the words of the advice; the words live in the module and, from Slice 13, in the hint data. I did not run a repository-wide phrase search (the handoff did not ask for one for a new file); the search that matters for Slice 13 is its own.

## Defects left uncorrected

none

## Questions

none

## Searches not found or unclear

- None beyond the concern above on the unit in the example text.
