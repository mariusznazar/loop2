FAIL cd177436a47450552946f2cfceaebf004df63a06

# Review of slice 12: the reader of programs (`312462eb..cd177436`)

The product code does what the slice asks on every input I tried. One blocking finding: the reader's own depth guard, its only protection against a crash on a crafted document, can be removed with every test green.

## Important (blocking)

### I1. No test fails when the reader's depth bound is removed

- Place: `src/browser/sim/carried-programs.ts:244` and `:251`; tests `tests/sim/carried-programs.test.mjs`, "a program that cannot be kept is lost by its name…" and the `saved-game-reader` case "no value at any place…".
- What: the only deep input is 101 lists. The program check refuses it as well, so the program is lost with or without the reader's guard. StrykerJS leaves `if (false)`, the dropped `unkept()` and `depth - 1` alive.
- Why it matters: the slice requires a reader that "throws for no value and goes no deeper than `CONDITION_DEPTH_BOUND`", and `saved-game-reader` says it throws nothing. A regression here would let a crafted saved state crash the opening of the game, and the invariant test would not see it.
- Evidence: `reports/review-12-depth-probe.mjs`, one program with a condition 100000 lists deep. Built reader: `lost [ 'a' ]`. A copy with the guard removed: `threw RangeError`. The fix is a case of that depth, for example in the `saved-game-reader` test.
- Contradiction: no

## Minor

- **M1. Required behaviour of the reader with no assertion** (StrykerJS survivors; the code itself is right):
  - `carried-programs.ts:204-205`: a stored gone part as the action of a rule passes unchanged. With the branch off, such a program is lost, and no test notices. The `saved-game-reader` case holds one but asserts only that the load accepts the result.
  - `:293`: two gone trip positions of different names stay two. The key `gone ${name}` can become empty, merging them, with all tests green.
  - `:171`: a gone condition kind keeps its target in its name. No case has a removed condition with a target.
  - `:376`: `withGone` leaves out a program with no gone part. The filter can be removed.
  - `:66-67`, `:332-333`: an error of the code passes through the reader and is not taken as a refusal (D-213). Both catches can swallow everything. A `FormerSource` whose getter throws would test it.
- **M2.** `tests/sim/carried-programs.test.mjs`, "a check run for a reader gives nothing where it refuses and lets every other error through": no assertion runs a refusing check, so the first half of the title is not checked there.
- **M3.** `carried-programs.ts:364-368`: two nameless broken entries are both reported as „Program 2”, and a later nameless good one then takes „Program 2” too, so the report names as lost a program the list seems to hold. Probe `reports/review-12-probe.mjs`: `lost ['Program 2','Program 2']`, programs `['Program 2']`. Only damaged documents reach it.
- **M4.** `carried-programs.ts:365-366`: `suggestedProgramName(kept)` is rebuilt for every entry with an unreadable name, so the cost is entries times kept programs. A crafted 646 KB list (3000 good programs, 60000 `0` entries) took 31 s; 214 KB took 4 s. Only the owner of the save pays. Same probe.
- **M5.** `carried-programs.ts:142-143`: "no former row" is inferred from `answer.name === id`. A removed row whose name equals its identifier would stay lower case, and a `became` chain ending with no row would be capitalised. Neither can occur with today's identifiers and the register test, so no change is needed now.
- **M6. D-547's example disagrees with D-547's rule** (for the return step, not the code). See below.

## The executor's choice: „Wytwórz — Tłuk”, capitalised

The choice is right; keep it.
- D-547's rule is that the name "is what the player read of the element". Today a rule reads `targetName(...)`, capitalised (`src/browser/view/rule-sentence.ts:146,149`; `rule-picks.ts:334`), and other foundation entries write „Wytwórz” with „Tłuk”, „Wyrzuć — Tłuk”, „Załóż — Tłuk”.
- A trip position stays „tłuk”, as D-547's example of the trip plan and the spec's row for „Zabierz”/„Wynieś” give, so both forms follow one rule.
- The lower-case „Wytwórz — tłuk” stands as an example in D-547's *Verification* (`foundations/decisions.md`, about line 9644), in point 6 of the task document after „np.”, and in the spec's table. It illustrates, and does not override the rule. The return step should correct D-547's example to „Wytwórz — Tłuk”; the request should say so to the human, since the task's example shows the other form. One other decision quotes the same gone part in lower case (`foundations/decisions.md`, about line 11531) and is worth the same correction.

## Checked and found sound

- No value of a document makes the reader throw (the fuzz case, and the deep probe on the real code). Own data properties only; identifiers looked up with `Object.hasOwn`; `__proto__` and `constructor` answer as gone.
- The exported checks of `saved-game.ts` behave as before: `gearSlot` and `skillEntry` are moved, not copied, the tree agreement is equivalent, `orNothing` passes other errors. No surviving mutant in the changed ranges of `saved-game.ts` or `programs.ts`.
- The program shape of version 24 is today's without gone parts, so an old program is not lost for its shape.
- Numbers (2^52, safe-integer sum), D-169 numbering, D-442 revision 0, the part map's two new lines, the comment now naming D-213, and the changes to `saved-game-archetypes.test.mjs`.
- Invariant tests changed: a new `saved-game-reader` case in `document-checks.test.mjs` and in `carried-programs.test.mjs`; a renamed `save-version` case in `saved-game-archetypes.test.mjs`, its assertion unchanged.
- The executor's walk: nothing calls the reader yet, so no behaviour a user sees changes. Agreed.
- The missing `decision:` line for row 22 (D-441): agreed, nothing in this slice does what D-441 says. The slice that sets the new moment of making has to carry it.

## Declined to judge

- `guidelines/coding-saved-game.md` still cites the withdrawn D-403 and does not list the reader's files: outside the slice.
- `guidelines/testing.md` (trust boundary table) and `guidelines/coding.md` still speak of `previous-programs.ts`: outside the slice.
- Comments of `appendPrograms` speaking of the removed pull: outside the slice.
- A list of one closed condition at the top costs its program: the load refuses that form and the game does not write it.
- A crafted action with `kind: ""` and a target becomes a gone part „ — Patyk” with a leading space: crafted input only, the load accepts it.

## Checks

| Check | Result |
|---|---|
| `npm test -- tests/sim/carried-programs.test.mjs` | exit 0, 15 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | exit 0, 80 pass |
| `npm test -- tests/sim/document-checks.test.mjs` | exit 0, 16 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 48 errors; none names a file of this slice's *Change* |
| `npx prettier --check`, `npx eslint` on the changed files | exit 0 |
| StrykerJS on the changed ranges (both new files whole) | 330 mutants, 299 killed, 31 survived (I1, M1; the rest equivalent or messages); 12 min |
| `node` probes (two, kept in `reports/`) | as given under I1, M3, M4 |

StrykerJS notes: the first run failed on `--tempDirName` two levels deeper (the build command is relative); the second, with `stryker.config.json` as it stands, hit "Initial test run timed out" after 5 minutes with all sim tests. The finished run used a copy of the config with `tap.testFiles` cut to `carried-programs`, `document-checks`, `program-list` and `saved-game*`, and `--dryRunTimeoutMinutes 10`. A test outside that set could in principle kill a survivor of `saved-game.ts` or `programs.ts`, but there was none; nothing outside `carried-programs.test.mjs` imports the two new files.

Not run: the whole gate, a `progression` measurement.

## Reaches beyond the dispatch

- `former-names-lookup.ts`, `element-words.ts`, `gone-parts.ts`, `document-checks.ts`, `program-check.ts`, `action-targets.ts`, data of conditions and items: what the reader composes.
- `src/browser/view/rule-sentence.ts`, `rule-picks.ts` and a search for `targetName`: how a rule reads today.
- `spec.md` lines 40-180 and a search of `task.md` for „tłuk” and „Wytwórz”: the dispatch asked to judge the capitalisation against the task.
- `git diff` of `types.ts` from the commit of saved version 24 (`f5225cf9`): the older program shape.
- `ls` of the record directory (names only).

## Working copies

`.runs/review-12/` (probes, a mutated copy of `dist`, the Stryker config and log): removed; the two probes are copied to `reports/` (their import paths are relative to `.runs/review-12/`). `.runs/stryker/` (report of my run) and `.stryker-tmp/` (sandbox of the timed-out run; its `node_modules` junction removed first): removed. No process left running.

## Unread material

`saved-game.ts` read in the changed ranges and around the reading of programs, not whole; `types.ts` only through the diff and the program types; `spec.md` outside lines 40-180 not read. The foundation entries at the current ranges and the guideline files the slice names were read; of `testing.md` the sections from *Rules* to *Test files in the gate*.

## Searches not found or unclear

- The handoff's range "simulation: not found": the part map entry stands under `## simulation` in `foundations/part_map.md`; I read its diff only.

## Review of the fix of I1 (`cd177436..ca5dcaec`)

PASS ca5dcaecbaa78590cdf9b810fbb195ffebd9ffa7

The first line of this file stays the verdict of the slice review at `cd177436`.

- **I1: fixed.** The new case, `saved-game-reader`, "a condition 100000 lists deep costs its program and makes the reader throw nothing", passes on the head and fails with `RangeError: Maximum call stack size exceeded` in a copy of the build with the guard of `carriedList` removed.
- **New defects in the fix diff:** none. The diff adds 14 lines to `tests/sim/carried-programs.test.mjs` and nothing else; no product code changed.
- Minor findings M1-M6 are untouched and block nothing.
- **Declined to judge:** nothing.

| Check | Result |
|---|---|
| `npm test -- tests/sim/carried-programs.test.mjs` | exit 0, 16 pass |
| `node --test` on a copy of that file against a copy of `dist` with the guard removed | exit 1, 15 pass, the new case fails |
| `npx prettier --check`, `npx eslint` on the test file | exit 0 |

No mutation run, as the orchestrator asked. Working copy: `.runs/review-12/`, removed. No process left running.
