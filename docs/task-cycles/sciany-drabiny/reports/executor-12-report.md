# Report — executor of Slice 12 (task cycle `sciany-drabiny`)

**Status:** done with concerns

**Note:** a reference program can name passive branches and gear in `REFERENCE_PROGRAM_NEEDS` (empty in this slice), and the mode `progression` buys the branches, brings the gear out with the take list and puts it on from that stock with `putOnPiece`; no balance measurement of the game's maps was made.

## Commits and files

On `task/sciany-drabiny`, base `72d2db11`, head `9e44840a`, nothing pushed, worktree clean.

- `0b1ca9d4` test: the new cases, with the empty export `REFERENCE_PROGRAM_NEEDS`, failing
- `e26bdb01` test: corrected made-up fixtures of those cases, one case split in two, failing against the instrument of `0b1ca9d4`
- `de046d1c` feat: `balance/character.mjs`, `progression.mjs`, `engine.mjs`, `threads.mjs`, the reference programs file
- `a69e329f` docs: *Verification* of D-438, D-448, D-468, D-477
- `3ef1c05e` docs: both copies of the skill `loop2-balance`
- `9e44840a` docs: comments of `progression.mjs` rewrapped

| File | Added | Removed |
|---|---|---|
| `balance/character.mjs` (new) | 159 | 0 |
| `balance/progression.mjs` | 84 | 86 |
| `balance/engine.mjs` (outside *Change*, see Adaptations) | 11 | 5 |
| `balance/threads.mjs` (header comment only) | 3 | 1 |
| `tests/sim/reference-programs.mjs` | 13 | 3 |
| `tests/balance/progression-character.test.mjs` (new) | 424 | 0 |
| `.claude/skills/loop2-balance/SKILL.md` | 53 | 12 |
| `.agents/skills/loop2-balance/SKILL.md` | 53 | 12 |
| `foundations/decisions.md` | 14 | 21 |

`balance/progression.mjs` holds about 658 lines that are neither blank nor comment (a grep count); the size test passes.

## Checks

Each `npm test -- <file>` builds first. No check ran longer than 15 minutes. The full gate was not run, by the handoff.

Runs of the new file `tests/balance/progression-character.test.mjs`:

| When | Exit | Result |
|---|---|---|
| first form, code of the base plus the empty export | 1 | 1 pass, 7 fail, each an assertion |
| code of the change, fixtures as first written | 1 | 5 pass, 3 fail: preconditions and a stock assertion. Fixture faults: the made-up workshop's best program was not the one that makes the club; the branch „Długi krok” showed nothing in the results; the case of the worn club also named missing items, so its stock ran to the bound |
| after the first two fixture corrections | 1 | 5 pass, 3 fail, the same three cases |
| after the gear case was split and the branch case moved to eating | 0 | 9/9 |
| final test file against the instrument of `0b1ca9d4` (change stashed, then restored) | 1 | 1 pass, 8 fail, each an assertion |
| final | 0 | 9/9, run again after the last commit's content |

The one case that passes on the base („an item of a pocket stays in the chest where the caller's gear leaves no pocket empty”) was seen failing in a copy of the instrument with the pocket rule broken (the first pocket taken where none is empty): `node --test <copy>/tests/balance/progression-character.test.mjs` exit 1 (8 pass, that case fails); the unbroken copy exit 0.

Final state:

| Command | Exit |
|---|---|
| `npm test -- tests/balance/progression-character.test.mjs` | 0 (9/9) |
| `npm test -- tests/balance/progression.test.mjs` | 0 (29/29) |
| `npm test -- tests/balance/progression-feed.test.mjs` | 0 (13/13) |
| `npm test -- tests/balance/threads.test.mjs` | 0 (10/10) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (21/21) |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 errors, 0 warnings) |
| `python -B .the-way/elements/common/foundation_check.py` | 1: 6 errors, all left to other slices by the handoff (`tests/sim/data.test.mjs:460` D-438; `tests/view/end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157` and `:158` D-188). None is new; not run on a copy of the base, the list equals the one Slice 11 reported at this base |

Beyond the *Checks*, because `makeState` and `runOnce` changed: `npm test -- tests/balance/engine.test.mjs` (10/10), `gear.test.mjs` (8/8), `pieces.test.mjs` (10/10), `cli.test.mjs` (31/31), each exit 0. `npx prettier --check` and `npx eslint` on `balance`, `tests/balance` and the reference programs file, exit 0. After the last commit (comments only) the new file, `progression.test.mjs`, `threads.test.mjs`, the size test and the foundation check were run again with the results above.

## Own-work check

- **Requirement judged most likely unmet:** with needs named, a measurement gives the same result on any number of threads (`balance/threads.mjs` carries what another thread needs; invariant balance-instrument-threads). No permanent case measures with needs on worker threads.
- **Check:** `reports/executor-12-probe-threads.py` (`python -B .runs/task-cycles/sciany-drabiny/reports/executor-12-probe-threads.py` after `npm run build`): in a copy of the instrument, the made-up programs of the new test and needs for them (branches and gear) written into the copy's reference programs file, so every worker reads them; two maps, five seeds, a thing program, gear `mainHand=stick`, chunks of two seeds; compares results, every run's results and the text on 1 and on 3 threads, and that the measured character wears the first club of its stock.
- **Showed:** exit 0, "same on 1 and 3 threads"; the club worn is the stock's, with 30 blows (made by a program that names „Mocne wiązanie”), and the fed stock of the second program came out on the threads too. Run twice (from my working directory and from the kept file), both exit 0.

## Walk through the running product

The change alters the instrument's command `progression`: the sentence under its first table, and, once a program names needs, the character it measures. Windows 11, Git Bash, the worktree. Shared code: `makeState`, `runOnce` (every mode). No requirement of my slice is left to a later slice. The runs below are small walk runs of a few seconds, not measurements (see Searches not found or unclear). F = `progression --maps forestDeep --seeds 1-8 --programs forestBest,forestLoopWithStock,forestDeepBest --jobs 2`.

| Case | By what | Verdict |
|---|---|---|
| With no program naming a need, the command gives the rows it gave before | `npm run --silent balance -- F` against `node balance/cli.mjs F` of a copy of the base's instrument; `diff` | pass: the one differing line is the sentence under the first table, which now names the gear |
| A program with a passive branch and a stick as gear is measured by the command, on two threads | F in a copy of the instrument with `forestDeepBest: { branches: ["quickMeal"], gear: ["stick"] }` | pass: exit 0; the one differing row is that program's (median 683 to 680 minutes) |
| A gear item the maps before do not give is reported, and the measurement goes on | the same with `gear: ["stick", "bandage"]` | pass: exit 0, the sentence reads "100 manual runs, the stock not gathered in full", the rows as without the bandage |
| Gear no slot holds stops the command before a measurement | the same with `gear: ["moss"]` | pass: exit 1, `progression: no slot of the gear of forestDeepBest is left for moss`, nothing on standard output; it comes out as a code error with a stack, since the fault is in a file of code |
| side observation | | the third case's missing item costs 100 stock runs for each candidate and program; Slices 14 to 17, which name gear, pay that wherever the maps before lack a piece |

**What I did not check:** the whole ladder and its time; whether any run on the game's data brings stone to Las — jar (the comment of `ravineClub` says it is not measured); gear kept piece by piece on the game's own maps (only on made-up maps); `sweep`, `trace`, `loop`, `campaign` and `check-map` from the command line (they read nothing that changed but `makeState` with no `gearPieces`, which behaves as before). **Errors outside the task's scope:** none found.

## Foundation entries written (*Verification* only, no binding sentence)

| Entry | Mark | Meaning (English) | Meaning (Polish) |
|---|---|---|---|
| D-438 | rows 1 and 2; **the cycle's** for one violating example | The tests now hold the maps before a map in a given order and the named branches and gear; the pair stays for the requirement on maps and for the order the instrument takes by default on the game's maps. | Testy trzymają już mapy przed mapą w podanej kolejności oraz nazwane gałęzie i wyposażenie; para zostaje dla wymagania wobec map i dla domyślnej kolejności przyrządu na mapach gry. |
| D-448 | row 1 | The tests also hold the comparison with a character built from every map before the opener, those not opening it among them. | Testy trzymają też porównanie postacią zbudowaną ze wszystkich map przed mapą otwierającą, także tych, które jej nie otwierają. |
| D-468 | row 1 | The tests hold the candidates of the comparison too, so no pair of examples remains. | Testy trzymają też kandydatów porównania, więc para przykładów odpada. |
| D-477 | rows 1 and 2 | The tests hold the candidate maps and the gear of the list; the pair stays for the runs of a supplier. | Testy trzymają mapy kandydatów i wyposażenie na liście; para zostaje dla przebiegów dostawcy. |

D-438's pair word for word (the last violating example is the one I wrote, in place of "a map measured with the practice or the stock of the maps that open it one after another alone", which a test now holds on made-up maps):

> - complies: a new map whose requirement of practice, items and equipment is met by what the first solutions and the manual runs of the maps before it gave, a measurement of the balance instrument showing it with the best reference program and no earning loop; Las — jar measured with the practice and the stock of every map that stands before it in the data, Zbocze among them, though Zbocze opens none of the maps that open Las — jar one after another
> - violates: a new map whose requirement is met only by what an earning loop gathers over hours of real time; a requirement of pace counted in days; a map that no reference program solves; the balance instrument, where the caller gives it no order, measuring the game's maps in another order than that of the rows of their data

New lines `decision:` stand in the new test file: two sentences of D-438 and one of D-477.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `neededBranches` and `skillsFor` moved to `balance/character.mjs` and are exported again by `progression.mjs`; `skillsFor` takes the named branches as a third argument | tests importing them from the new file (two test files outside my *Change*) | one re-export to remove |
| Each thread reads a program's needs by its identifier from its own copy of the reference programs file, as it reads the take list; the candidates and the feed carry the branches as data, the chunks of map runs the gear put on | a needs object carried in each measurement, with a default beside it | a caller that wants needs other than the file's needs a parameter |
| `checkNeeds` refuses every entry of `REFERENCE_PROGRAM_NEEDS` before any measurement (no reference program, unknown branch or item, gear the slots cannot hold at once), programs not measured among them | no refusal, or only for the programs measured | a bad entry stops a narrowed run too |
| Either list of an entry may be left out | both keys required | none seen |
| A pocket item with no empty pocket (only `--gear` can cause it) stays in the chest | put over the first pocket; refuse the run | a manual measurement with three pockets given silently wears none of the program's pocket gear |
| A `--gear` piece that the program's gear displaces goes back into the chest, as `putOnPiece` does (C15, C17), and the take list may take it | dropping the piece | with `--gear` a run may take one piece the maps did not give; without `--gear` nothing of this applies |
| The fill target of a feed stays cut from the candidate's take list, not its gear | the gear added to the target | none seen: the stock runs do not wear that gear |
| The sentence under the first table names the gear | left as it was, silent on the gear | wording only |
| In the new tests a named branch is shown by measured results (minutes of eating, „Szybki posiłek”) and the order of the data by `skillsFor` („Wprawne oko” before „Obchód”) | ranks asserted on the instrument's inner start of a run | none seen |

## Adaptations

- `balance/engine.mjs`, outside my *Change*: `makeState` and `runOnce` take `gearPieces` ({ slot: piece }), so the piece put on keeps its numbers and wear (D-474, D-469). Without it the engine gives the gear fresh pieces of the kind. Rejected: a map run of its own in `character.mjs`, a copy of `runOnce`.
- `balance/threads.mjs`: no code change was needed, since a measurement and its chunks go to the workers whole; its header comment says what they carry.
- Changed invariant test: none.

## Tests changed

No existing test changed. The new file was changed between its first and second commit for fixture faults listed under Checks.

## Other places that state what changed

Searched the repository without `.the-way`, `.runs`, `dist` and `node_modules` for "branches … open/need", "ranks of the branches", "passive branch", "with the stock its program", `--gear`, the users of `REFERENCE_PROGRAMS` and `makeState`, the files table of the balance guidelines, "reference program" in the glossary, and the four *Verification* passages.

Changed, in my *Change*: the header and doc comments of `balance/progression.mjs`; the sentence under its table; the header of `balance/threads.mjs`; the comment of `ravineClub` and the doc of the new export in `tests/sim/reference-programs.mjs`; both copies of the skill (the flag `--gear`, the note under `check-map`, the building of the character, a new section "What a reference program names", the comparison of walls); *Verification* of D-438, D-448, D-468, D-477. Changed outside my *Change* (adaptation): the doc comments of `makeState` and `runOnce` in `balance/engine.mjs`.

Named only, outside my *Change*:

- `guidelines/coding-balance-instrument.md:15-27`, the table "Files of this kind": it lists each file of `balance/` and lacks `balance/character.mjs`.
- `balance/cli.mjs:126`, the help of `--gear` ("the gear of the character at the start of each map run"): in `progression` the gear a program names now goes over it.

## Reaches beyond the dispatch

- `balance/engine.mjs` (whole), `worker.mjs`, `overlay.mjs`, parts of `cli.mjs` (lines 1-24, 90-200, 595-640): to change and to write the cases.
- `tests/balance/progression.test.mjs`, `progression-feed.test.mjs`, `threads.test.mjs` (whole), part of `pieces.test.mjs`: how the cases lay maps and programs.
- `src/browser/sim/`: `gear.ts` lines 1-150 beside the range given, `data/gear.ts`, `skills.ts` (`buyBranch`), `character.ts` (`fitsSlot`), `trip.ts` (`takeTrip`), `pieces.ts` (first 140 lines), `data/maps.ts` (`SolvingDef`), and a dump of the data of branches, skills, items and maps.
- `tests/quality/eslint-size-rules.mjs`, `tests/agent_workflow/test_loop2_balance_skill.py`, the head of `test_balance_instrument_file_writes.py`: what the checks hold.
- `.the-way`: `task-cycle/change/walkthrough.md`, `task-cycle/skill/foundation_step.md` (head), `elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`), `elements/decisions/template.md`, `examples.md`, `elements/common/way_of_working.md`, `rules.md`: for the *Verification* edits. I read no index of decisions for them.
- `reports/executor-11-report.md`, which the handoff allows; the computer's rule files `scripts.md` and `git.md`, which a hook put before a script and a git command.

## Working copies

All in `.runs/executor-12/`: edit scripts, logs, a dump of the game data, probe fixtures, a copy of the instrument with the built game (`probe/`) and one of the base's instrument (`base/`); no worktree or clone. The directory was removed whole. Kept beside this report: `executor-12-probe-threads.py`, which, when run, makes its copy under that directory again and removes the copy and its generated script when it ends, leaving the directory empty. I put no file into the session's scratch directory or the system's temporary directory; the existing case of `threads.test.mjs` makes and removes its own temporary directory when it runs.

## Unread material

none

## Searches not found or unclear

- The handoff allows "balance runs your slice's *Checks* name", and the *Checks* name none, while the method asks for a walk through the command whose behaviour the slice alters. I made walk runs of a few seconds (eight seeds, three programs) and no measurement.
- The *Goal* writes an entry of `REFERENCE_PROGRAM_NEEDS` as `{ branches, gear }` and does not say whether both keys are required; I let either be left out.
