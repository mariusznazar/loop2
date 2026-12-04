# Report — executor of slice 29 of the task katalog-przedmiotow

**Status:** done with concerns. The slice is made. One check of its section, `test_quality_invariants.py`, fails on four test files the slice does not touch; the same Prettier check fails on the same four files on the slice's base.

## Files changed and commits

| File | Added | Removed |
|---|---|---|
| `guidelines/coding-simulation-module.md` | 9 | 0 |
| `guidelines/coding-saved-game.md` | 1 | 1 |

Commit `c9a49db001620212c2a3acdc95f1d5e220cf2744` on `task/katalog-przedmiotow`, base `588701a0`.

- The table *Files of this kind* gains the rows `combat-spells.ts`, `gear.ts`, `judging-record.ts`, `judging.ts`, `loot.ts`, `solving.ts`, `spells.ts`, `wear.ts` and `worn.ts`, each `copy`, Decision `—`.
- `coding-saved-game.md`: two sentences of one paragraph (line 127) rewritten. One now says the wear of every piece, clothing and shields included, is a whole number from 0 below the number the piece breaks at (blows of a weapon and a shield, minutes of clothing). The other now says the load reads the numbers of a piece as its kind names them, each from its least (damage and reduction 0, blows and minutes 1, insulation 0 and at most 100), with no comparison with the interval of the making.

## Status of the nine modules against the exemplar

Criterion (`.the-way/product-guidelines/coding/kinds.md`): `do not copy` for a file that breaks a rule the product holds or the task settles, `copy` for every other. I read each of the nine whole beside `game.ts` and found no break:

- Isolation (D-04): each imports simulation files only; no page, timer, system time or environment global. `test_simulation_isolation.py` passes.
- Unchanged arguments (D-04): each exported function writes only into objects and lists it made itself. `test_simulation_inputs.py` passes.
- Explicit inputs, own result types where no `GameResult` is due (D-35): `gear.ts` and `judging.ts` return `GameResult` extended where they are acts; the others return their own smaller results.
- Linter and formatter: the ESLint case of `test_quality_invariants.py` passes, and its Prettier case names none of the nine.
- Size (D-425): `test_function_and_file_size.py` passes.
- Content identifiers: `test_content_identifiers.py` passes.
- Failures (D-252, by reading): none of the nine catches an error.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/quality/test_quality_invariants.py` | 1 | 8 tests, 7 pass; `test_prettier_source_format` fails: `tests/sim/catalog-food-fire.test.mjs`, `tests/sim/catalog-maps.test.mjs`, `tests/view/chronicle.test.mjs`, `tests/view/program-editor.test.mjs` |
| On the base: `node node_modules/prettier/bin/prettier.cjs --check --no-config --no-editorconfig --ignore-path .gitignore` with the seven patterns of `PRETTIER_PATTERNS`, in a worktree of `588701a0` holding a copy of `node_modules/prettier` | 1 | the same four files. This is the command of the failing case, run directly, not through unittest |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 | 5 tests |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 | 2 tests |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 | 5 tests |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 19 tests; it also built `dist/` for the probe below |

Each ran in the foreground, one file per call, with the two changed files in their committed content.

Not run: the full `npm test` (the cycle's limit: it waits for a start signal). No test was written: the change is prose of guidelines.

## Own-work check

- Requirement most likely missed: the sentences of `coding-saved-game.md` state what the load really admits and refuses for every kind of piece, and the table lacks no module.
- Check: a probe, kept as `reports/executor-29-probe.mjs`, run from the worktree's root after a build. It compares the tracked modules of `src/browser/sim/` (outside `data/` and `saved-game.ts`) with the table's rows, and loads crafted saved games with a piece of every kept-piece kind of the data at, below and above the bounds written out from the new sentences.
- First run, `node .runs/executor-29/probe.mjs`: exit 1, 60 of 165 load cases wrong, every one a case expected to load. Cause, verified: the probe's base document was `savedGame(newGame())`, which the load refuses untouched with `shape` (a one-off `node -e` printed `false shape`). The refusal cases of that run therefore showed nothing.
- I changed the probe's base document to `savedGame(withSaveTime(newGame(), 1000))` and added a case that the untouched document loads.
- Second run, same command: exit 0. 30 tracked modules, 30 rows, none missing, extra or twice; 1 exemplar row; 10 kinds of piece, 166 load cases, 0 wrong.

## Walk

There is no walk: the slice changes only two guideline files that agents read, so no behaviour a user sees in the running product changes.

## Reaches beyond the dispatch

- `src/browser/sim/loot.ts`, `src/browser/sim/worn.ts`, whole: the Goal names them for a status, and neither *Read* nor the handoff's file list does.
- `.the-way/product-guidelines/reading.md` and `coding/kinds.md` whole, `coding/template.md` lines 230-300, a search for `do not copy` there: what the three statuses mean, which the product's guideline file does not say.
- `foundations/decisions.md`, D-35 (search): the decision that designates the exemplar.
- `foundations/invariants.md`, `simulation-isolation`, `simulation-inputs`, `content-identifiers`, `function-and-file-size` (search): the rules a status is judged by.
- `src/browser/sim/pieces.ts` whole; `saved-game.ts` lines 215-238, 712-755, 806-818 and searches; `types.ts` lines 326-334: the bounds and the wear the load reads, which the new sentences state.
- `tests/quality/eslint-size-rules.mjs`, parts of `test_function_and_file_size.py` and `test_quality_invariants.py`, the head of `tests/invariants/test_simulation_inputs.py`, search hits of `tests/sim/saved-game-pieces.test.mjs`: what the checks cover, and how a loadable document is made.
- The history of `guidelines/coding-simulation-module.md` (git log): how earlier rows entered.

## Working copies

- `.runs/executor-29/base/` (worktree of `588701a0` with a copy of `node_modules/prettier`): removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/executor-29/probe.mjs`: removed with its directory `.runs/executor-29/`; a copy is kept as `.runs/task-cycles/katalog-przedmiotow/reports/executor-29-probe.mjs`.

No remainder.

**Other places that state what changed:**

- Searched the tracked files outside `.the-way` for other statements of the numbers and wear a load checks on a piece (Polish and English wordings of "damage and blows", "below the blows", "wear equal to the blows", "numbers of a piece"). Found `foundations/decisions.md:13718` (D-471, *Verification*) and `guidelines/testing.md:176`, both already naming all three kinds; the comment above `PIECE_NUMBER_BOUNDS` and `piece` in `src/browser/sim/saved-game.ts` and the comment of `Wear` in `types.ts`, both true. Nothing there to change.
- Searched `guidelines`, `foundations`, `AGENTS.md`, `.claude`, `.agents` and `src/browser/AGENTS.md` for the nine file names and for the two guideline files' names: no other list of the simulation modules and no count of them. `guidelines/coding.md:17-18` names the two kinds and stays true. Every tracked file of `src/browser/sim/data/` has its row in `guidelines/coding-content-data.md`.
- Named only, inside my *Change* but outside what the Goal lets me change: `guidelines/coding-saved-game.md:127`, between the two sentences I rewrote, says „a broń w ręce ma egzemplarz wtedy i tylko wtedy, gdy jest to rodzaj trzymany egzemplarzami”. It is true but narrower than the load: `agreeGearWithPieces` (`src/browser/sim/saved-game.ts:810-818`) holds this for every slot of the gear, so for clothing and the shield too. My change did not alter what it states.
- No file outside my *Change* states an old thing because of my change.

**Unread material:** none.

**Searches not found or unclear:** none.

## Choices

- Insulation's upper bound of 100 is stated beside the leasts, though the Goal says "each from its least". Rejected: leasts alone, which would leave a reader thinking insulation has no most while the load refuses 101. Cost if wrong: one clause to drop.
- The two existing sentences that spoke of the weapon alone were rewritten. Rejected: adding a third sentence for clothing and shields beside them, which would leave the old two reading as the whole rule. The rewrite adds the references D-469, D-471 and D-58. No other sentence of either file changed.
- All nine modules are `copy`. Rejected: `do not copy` for any, as no break of a rule was found. Cost if wrong: an agent copies a flawed module until the cell is changed. Limit of the evidence: the inputs test calls the modules its table does not name with values from a pool, so for those it is weaker than the reading of their code.
- Rows stand in the table's alphabetical order, a hyphenated name before the plain one, as `run-record.ts` stands before `run.ts`.

## Problems observed

- The Prettier check fails on the branch at the slice's base `588701a0` and so at its head, on `tests/sim/catalog-food-fire.test.mjs` (last commit touching it `66da491a`), `tests/sim/catalog-maps.test.mjs` (`3f810ec1`), `tests/view/chronicle.test.mjs` (`c73c36f1`) and `tests/view/program-editor.test.mjs` (`d8c823cd`). I did not establish which commit broke the format of each. These files are outside my *Change*, so I did not format them. The full gate runs this check, so it will fail until they are formatted.
