# Report — slice 5, executor

**Status:** done with concerns (two files changed outside the slice's *Change*; one reader file near the size limit; see "Choices" and "Concerns")

**Commit:** 021c664d2 "feat: :sparkles: carry the variables of functions and the values of their uses from older saves"

| File | + | - |
|---|---|---|
| src/browser/sim/carried-programs.ts | 327 | 54 |
| src/browser/sim/carried-save.ts (outside *Change*) | 12 | 2 |
| tests/sim/carried-fields-44.test.mjs (new) | 8 | 0 |
| tests/sim/carried-fields-fixture.mjs | 7 | 2 |
| tests/sim/carried-functions.test.mjs | 435 | 26 |
| tests/sim/carried-versions.test.mjs | 67 | 3 |
| tests/sim/saved-game-documents.mjs (outside *Change*) | 29 | 0 |
| tests/sim/saved-game.test.mjs | 16 | 0 |

## Checks

- Before the code, `node --test tests/sim/carried-functions.test.mjs`: 12 of the 29 cases failed, 17 passed. The first is the version 45 document with unreadable values. 11 failed on an assertion; the case of the renumbered variable failed on a TypeError, as its function was lost whole. After the code: 29 pass, exit 0.
- Before the change, `carried-fields-versions`, `carried-fields` and `carried-save` each had one red test, and `carried-versions` and `carried-fields-43` were green.
- `npm run build`: passes.
- Through the queue, one run of 21 named test files: exit 1. One failure: `carried-fields-44.test.mjs`, for `game.run.copy.baseFunctions.*.rules.*.condition.kind` and `.value`. Cause: no full document of the current version had a single condition in a function of the base. I corrected `saved-game-documents.mjs`. After that, `carried-fields-44`, `carried-fields-43`, `carried-fields` and `saved-game-fed`: 19 pass; `saved-game.test.mjs`: 104 pass. The other files of the 21 were green in the queued run and were not run again; those that do not import `saved-game-documents.mjs` are not touched by the correction.
  - The 21 files: carried-functions, -versions, -fields-43, -fields-44, -fields-versions, -fields, -save, -programs, -outings, -waiting-loop; enchanted-piece, furnace-walk; saved-game, saved-game-camp, -dish, -extracted-here, -fed, -functions, -made-here, -meal, -waiting. No other test of `tests/sim/` among them was red.
- Sweep through the queue, `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 "tests/sim/carried-sweep-*.test.mjs"`: exit 0, 4 pass, 172 s. It ran on the final `src/`.
- `python -B .the-way/elements/common/foundation_check.py`: first 4 errors (quotations of D-1209 that did not begin a sentence), corrected; then 0 errors, exit 0.
- `npx eslint src/browser/sim tests/sim`, Prettier on the changed files, `node tests/quality/eslint-size-rules.mjs`: nothing reported.
- Not run: `npm test` (left to CI), `tests/quality` as a directory, the files `carried-fields-26` to `-42`. Those 17 read the full documents I changed in `saved-game-documents.mjs`, so CI is the first run that shows them.
- No check ran longer than 15 minutes. No long measurement is left to the orchestrator.

## Own-work check

Requirement most likely missed: "for every value a document can hold the reader refuses or gives a game the load accepts, and throws nothing", with several bad values at once, which the sweep (one place at a time) does not try. A script put 1 to 6 bad or misplaced values at once into the functions, the uses and the copy of the map run: 25000 documents, 0 throws, 0 games the load refused. It is kept as `reports/executor-5-fuzz.mjs`; to run it, put it in a directory directly under `.runs/`.

By reading I found one more case and wrote its test: the program kept from a closed map run shares a function the run did not change, whose variables the list may hold otherwise by now. Its values would then not match and the load would refuse the whole game, so the reader would throw. `withUsesOf` reads the uses of the kept program against the list.

## Walk through the running product

Windows 11, headless Chromium of playwright-core, computer layout 1280 x 720, `scripts/local-start.mjs` at https://127.0.0.1:58977. Script: `reports/executor-5-walk.test.mjs`, to be run from a directory directly under `.runs/`.

**What I did not check:** the phone layout; a map run started with a carried function; the rows of „Las nocą”, so the words „nie działa w tej wersji” for a gone value were not seen on a screen. Screenshots were taken but I did not look at them; the verdicts rest on the text of the page and the stored save. The screens do not show variables or values yet: the function page shows the plain thing and number. I take that as work of a later slice, which I have not verified.

| Case | Verdict |
|---|---|
| Document of version 44 opened | Passed. Notice of a new version, programs and the three functions listed, function 2 with its rules; the save written is version 45, uses `{use: 2}` and `{use: 5}` unchanged |
| The current document, with variables, under version 44 | Passed. All variables and values stand in the save written, the gone value among them |
| Version 45 with values `{1: "tallow", 2: "x"}` and a variable `5` | Passed. „Zapis był uszkodzony…”; the use is saved with `{1: {gone: "tallow"}, 2: 30}`, the function with its two readable variables |

No page error. Nothing fell wrong. No errors outside the task's scope seen.

## Choices

1. **`carried-save.ts` changed outside *Change*** (`withCopyKept` calls `withUsesOf`), since the goal "throws nothing" is not met without it. Rejected: the correction in `function-copy.ts`, which „Zapisz jako nowy program” uses too. The same mismatch looks possible there and in `savedIntoProgram`: they compare functions by `rules` alone and leave the values of uses alone. I read this in the code and did not reproduce it. If a later slice settles it there, `withUsesOf` becomes redundant and harmless.
2. **`saved-game-documents.mjs` changed outside *Change***: initial values, counters and one rule set off what the reader puts in for a missing one, as the header of that file asks; otherwise the test of the fields cannot see those fields carried.
3. **A marked rule whose own thing is gone, or whose own number cannot be read, stays marked** and takes the variable's initial value, or else the first thing of the data that the rule takes. Rejected: the whole rule as a gone part, which would pass the rule over in every use, also one with a good thing. Cost if wrong: a thing the player did not pick stands under the mark. **The current function page shows that plain thing.**
4. A variable whose name cannot be read becomes „rzecz” or „liczba” (the names of D-1200) and a taken name gets „(n)”, as a function's does. Rejected: leaving the variable out for its name.
5. A variable whose number cannot be read takes a new one; its marks and values follow only where the document's number is a number. Of two with one number, the first keeps the marks and the values.
6. Of more than ten variables the first ten readable stay. A list of variables that cannot be read gives an empty list.
7. A variable whose initial value cannot be read is left out. An initial number outside today's range stays, as a number of a plain condition does. A value off the step but within the range stays too.
8. The player is not told of a variable that was left out: the notice has no kind of loss for it and the plan names none.
9. Skipped in the fields fixture, with the reason: `game.run.copy.baseFunctions.*.variables.*.name` and `game.run.copy.baseFunctions.*.nextVariableId`.

`admitted` in `carried-programs.ts` was replaced by `unlessLost`, which did the same and gives the value. No invariant test had its expectation changed. The former-names tables of `carried-functions.test.mjs` became a helper, `formerly`; `carried-versions.test.mjs` has a similar one of its own, which I did not merge (its tables are also used apart from it).

## Concerns

- `carried-programs.ts` has about 776 lines of code by a rough count; the limit of D-425 is 800. The next addition will need the variables moved to a file of their own.

## Other places that state what changed

- Searched: `versions\s+24\s+to\s+4`, `24\s+do\s+4[34]`, `carried-document-43`, `carriedUse`. Changed: the header of `carried-versions.test.mjs`.
- The comments of `saved-game.test.mjs` that name the current version already named 45 (Slice 4), so only `DOCUMENT_OF_VERSION` got its entries, 41 to 44: it stopped at 40.
- Named, not changed, outside *Change*: the *Verification* of D-1209, D-1200, D-1204 and D-1205 in `foundations/decisions.md` ("No invariant and no test checks any part of this decision") and of D-547 ("or a value that the game no longer has") no longer hold, as tests of this slice now check parts of them. I did not search for other prose on the reader and variables.

## Mismatches with the plan

- The plan says Slice 4 left `carried-versions` and `carried-fields-43` red; both were green on the base.

## Reaches beyond the dispatch

- `carried-save.ts`, `carried-outings.ts`, `kept-copy.ts`, `function-copy.ts`, `programs.ts`: how the reader uses functions and keeps the copy.
- `variable-check.ts`, `program-check.ts`, `gone-parts.ts`, `document-checks.ts`, `carried-numbers.ts`, `former-names-lookup.ts`, `program-functions.ts`: what the load accepts.
- D-1200 to D-1208: names, limits and values of variables. D-425: the size limit.
- `tests/browser/local-game.mjs`, `screens.mjs`, `src/browser/view/screen-address.ts`: for the walk.

## Working copies

`.runs/executor-5/` (scripts, logs, screenshots) was removed. The two scripts named above are kept in `reports/`. No worktree or clone was made. The local game's own directory was removed by its end.

## Unread material

- `carried-save.ts`, which I changed, was read only around `withCopyKept` and in lines 500-650, not whole.
- `carried-versions.test.mjs` and `saved-game.test.mjs` were read by ranges, not whole.
- `.claude/skills/loop2-play/SKILL.md`: only its first section and headings; the walk used the helpers of `tests/browser/`. Of `walkthrough.md`, the lines from about 60 up to the end of section 5 were not all shown to me.

## Searches not found or unclear

none
