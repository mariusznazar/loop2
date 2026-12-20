PASS 466c6613395995edd50904e1e1db77f1ce40319a

# Review 2 — Slice 2, the other tests of saved games read version 24

Range `2b7844ae..466c6613` (one commit, `466c6613`), branch `task/wiedza`, worktree `the task's worktree`. `git rev-parse HEAD` = `466c6613395995edd50904e1e1db77f1ce40319a`, the head given. `.the-way` at `fad4c659650a3cfa7fe161de0a5dcd2e400fcc6f`, the commit the gitlink records.

Counts: blocking 0 · Minor 1 · out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

1. `tests/sim/saved-game-pieces.test.mjs:279-283` — the comment above „a document of version 13 is refused as version, whatever its game holds” is a chain of versions, each „one before” the next, and the change adds one more link to it („version 22, which is one before version 23, which is one before the current version 24”). The rule „Comments” of `guidelines/coding.md` (lines 312-326) says a comment does not tell the history of changes, and gives as its *Bad* example „komentarz stałej wersji wylicza, co dodała każda wersja”. The chain was there before this slice, and the slice only extends it in the same pattern, so the case still reads correctly; the cost is that every raise of the version adds another link. A comment such as „the pieces of the game of the current version held under any earlier version from 13 on are refused too” would not grow. Minor: polish, with no effect on what the test protects. The same holds in a smaller way for `tests/sim/saved-game-spells.test.mjs:220-223` („versions 17 to 23 are earlier versions the current version 24 refuses too”), which names a range and is fine as it stands.

## Against the task and the plan

- Task, *To do* 9 (the version of the save rises, the save of the earlier version is refused, D-206) and the slice's goal: `tests/sim/previous-programs.test.mjs` now has a document of version 24 (lines 373-389) holding `knowledgeSeen` with the five keys `trees`, `actions`, `conditions`, `items`, `creatures`, each a whole number. The precondition reads 24 (line 400), and the loop over the joined conditions covers `[21, 22, 23, 24]` (line 459). The sweep at line 1409 (`DOCUMENT_OF_VERSION[SAVED_GAME_VERSION]`) and every place that writes `version: SAVED_GAME_VERSION` now reach version 24. The counts 1 to 5 in a document whose game holds no Understanding are not a state the game makes. That does not matter here, because the reader of earlier programs reads nothing but the version and the programs (D-401, invariant `previous-save-programs-reader`). If anything, the fixture shows the reader ignoring the new field.
- `tests/sim/saved-game-pieces.test.mjs:286-287` and `tests/sim/saved-game-spells.test.mjs:226, 267-271, 620` hold 24 as the current version. Each refusal list gains version 23, and the „no second raise of the version” check holds 24. Changing the expected value in an existing test needs a reason in the data or the requirement („Changing an existing test”, `guidelines/testing.md`). Here the reason is the raise to version 24 by Slice 1 (task *To do* 9; D-206), which the commit message names.
- `guidelines/testing.md:175`, the row of `src/browser/sim/previous-programs.ts`, reads „po dokumencie każdej wersji od 1 do 24, a 24 jest bieżącą”. That agrees with the test. The word diff shows exactly two numbers changed (23 → 24, twice), with nothing else touched. The row of `src/browser/sim/saved-game.ts` (line 174) keeps „dla każdej wersji N od 12 do 23”. That is right with 24 current, and `tests/sim/saved-game.test.mjs` (Slice 1) holds the case of version 23.
- Size limit of Q6: the four guideline files of `browser-view` measure 126 864 tokens (≤ 127 000).
- Nothing was added that nobody asked for. No product code changed, so no reserved choice was taken, and no code was found that exists only to make a test pass.

## Against the foundation

- Invariant `save-version` (`foundations/invariants.md:1048-1056`) and `previous-save-programs-reader` (`foundations/invariants.md:1388-1396`): the changed cases still refuse every earlier version and read every version from 1 up to the current one. No invariant entry changed. Changed tests marked with an invariant: „a document of version 13 is refused as version, whatever its game holds” (`save-version`, saved-game-pieces), „a document of version 14 is refused as version, whatever its game holds” (`save-version`, saved-game-spells), and „a document of each readable version, the current one included, …” (previous-programs, which quotes D-401 and D-206). Each change only raises the current version and adds the version just left, so no case got weaker.

## Trust boundary (handoff, step 4)

`src/browser/sim/saved-game.ts` did not change in this range. As the handoff asks, I still checked crafted input at the load with a scratch probe (`.runs/review-2/probe.mjs`, removed) against the built `dist` of the head commit. The base document was a saved new game (`savedGame({ ...newGame(0), saveTimeMs: 0 })`), which loads.

- Version 22, 23, 25, 0 and −1 were refused as `version`; 24.5, `"24"` and `null` as `shape`.
- I set each of the five counts to −1, 0.5, 2^53, Infinity, NaN, text, `null`, a list or one above the length of its list, or left it out. Every one of these was refused as `shape`.
- A count equal to the length of its list, or 0, loads.
- These were refused as `shape`: an extra key, an own `__proto__` (defined property, and from JSON beside the five keys), a key `constructor`, and the field missing, `null`, a list or a number.
- A document of version 23 without the field was refused as `version`. A document of version 24 without it was refused as `shape`.
- Nothing threw.

The refusals agree with the plan's *Choices* („exactly the five keys, own keys alone, each a whole number from 0 up to the length of its list …”).

## Tests

The three changed tests fail when the version is not raised: the executor reports the failing run of `previous-programs.test.mjs` on the slice base (2 failures). Slice 1 left the pieces and spells files failing, which the plan states. Each `assert.equal(SAVED_GAME_VERSION, 24)` is a precondition against a value the code under test does not compute. Each refusal of version 23 would fail if the load accepted the previous version.

## Author's own-work check and walk

The executor checks that saved games of version 24 load, that 23 is refused and that there is no second raise. That fits where this change is weakest, a stale version number, and the focused runs plus the repository search would catch it. The executor judged that no behaviour a user sees changes and made no walk. That agrees with the change: tests and a row of a guideline only.

## Other places that state what changed

I repeated the executor's search by the old value: `git grep` for `SAVED_GAME_VERSION … 2x`, „current version 2[0-3]”, „bieżąc… 2[0-3]”, „od 1 do 2[0-3]”, `version: 2[34]`, „version/wersja 2[34]” across `tests`, `src`, `scripts`, `foundations`, `guidelines` and the instruction files. Hits beyond the changed lines:

- `src/browser/sim/saved-game.ts:117` (= 24).
- `tests/sim/saved-game.test.mjs:2411, 3155`: version 23 as the refused previous version (Slice 1).
- `tests/sim/saved-game-tiers.test.mjs:1`: version 22 as the version that added its checks, which is history and correct.
- `foundations/invariants.md:7`: Node.js 24, unrelated.

Nothing stale remains.

## Declined to judge

- The load code of `knowledgeSeen` in `src/browser/sim/saved-game.ts` and its cases in `tests/sim/saved-game.test.mjs` belong to Slice 1, outside this range. I only probed them, as the handoff asks, and found nothing.

## Checks run

| Check | Result |
|---|---|
| `npm test -- tests/sim/previous-programs.test.mjs` (reviewed worktree; writes only the ignored build output) | exit 0, 39 tests, 39 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | exit 0, 0 fail |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | exit 0, 0 fail |
| The slice's size check (four guideline files of `browser-view` ÷ 2.5) | prints 126864, ≤ 127000 |
| `npx prettier --check` on the three test files | exit 0 |
| `git ls-files --eol` on the four changed files | all `i/lf w/lf` |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 7 errors, none in this range: six quotations of D-416 in `tests/view/knowledge-lines.test.mjs` and `tests/view/knowledge-screen.test.mjs`, which Slices 18 and 21 remove by the plan, and `understanding-order` with no citing test, which Slice 3 writes. No line about `guidelines/testing.md` or the three changed test files. |
| Scratch probe of the load (`node .runs/review-2/probe.mjs`) | exit 0; the results are listed under „Trust boundary” |
| `npm test` with no file | not run: held back by the human's instruction (handoff) |
| StrykerJS | not run: no file of `simulation` changed in this range („Mutation testing” applies to changed simulation files) |

No command ran longer than 15 minutes; the three focused runs took 16 s together.

## Reaches beyond the dispatch

- `guidelines/testing.md`, read whole: required before reviewing tests (`AGENTS.md`), and the range changes it.
- `foundations/invariants.md:1388-1396` (`previous-save-programs-reader`): the slice's *Risk* names it.
- `src/browser/sim/saved-game.ts:117-140, 1850-1900`: the version constant and the reading of `knowledgeSeen`, for the probe.
- `.the-way/product-guidelines/reading.md:1-80` and `.the-way/product-guidelines/testing/SKILL.md:1-56`, the latter to see what „through the project skill `the-way-maintain-testing-guidelines`” of the plan asks (see the last section).
- `tests/sim/saved-game.test.mjs:2437-2462`: how a loadable document is built, for the probe.

## Working copies

- `.runs\review-2\` held the logs of the three focused runs, the probe script `probe.mjs`, its output `probe.txt` and the output of the foundation check `fc.txt`. Removed whole before returning.
- The logs were first written one level up, as `.runs/review-2-*.log`, then moved into that directory and removed with it.
- The focused runs rebuilt the ignored `dist/` of the reviewed worktree. That is build output, and `git status` stays clean.

## Unread material

- `guidelines/coding.md`, `guidelines/testing.md`, the frozen task, the plan's *Foundation entries*, *Choices* and Slice 1–2 sections, the executor's report, `foundations/invariants.md:1048-1057` and the full diff of the range were read whole.
- Not read: the plan's sections of Slices 3–23 and *Coverage* (outside this slice).
- Not read: the foundation entries written at `00b5a86b` (D-416, D-531–D-535, `understanding-order`). The range touches none of their sentences, and the task's *Decisions in play* carries the wording of D-531 that bears on the counts.

## Searches not found or unclear

- The plan's slice says the guideline row is changed „through the project skill `the-way-maintain-testing-guidelines`”. That skill (`.the-way/product-guidelines/testing/SKILL.md:41-44`) leads a refinement and never writes `guidelines/testing.md`; in the task cycle the author writes the file. So the wording of the plan is unclear. The executor's report does not say it went through the skill, and the edit (two numbers) needs nothing the skill gives. No finding against the change; noted for the orchestrator.
- The executor did not record failing runs of `saved-game-pieces.test.mjs` and `saved-game-spells.test.mjs` on the slice base; it took them from the handoff. I did not rerun the base either. The plan's Slice 1 states that it leaves them failing.
