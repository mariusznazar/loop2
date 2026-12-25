PASS cefbfabaf5971e6ed3f7bbe7658962f0b0cff25c

Review of the return step, range 25a56f39..cefbfaba (5 commits, 25 files). The corrected entries agree with the code, and the merged test code behaves as before. Nothing blocks. No invariant test changed and no binding sentence of a decision changed in the range.

## Critical

None.

## Important

None.

## Minor

Both within the task.

- **R1.** `foundations/decisions.md`, D-438, *Verification*, *violates*: the example "the balance instrument, where the caller gives it no order, measuring the game's maps in another order than that of the rows of their data" stayed, while the step took out two others because tests hold their part. A test holds this one too. With the default order of `measureProgression` reversed, tests of `tests/balance/progression.test.mjs` and `cli.test.mjs` fail, among them one with a line `decision: D-438` ("a map whose best program solves one seed of eight…"). By the template a pair stands only for a part no test holds. It is a matter of form: the example is true and misleads nobody (WAY-364). Remove it when the entry is next touched.
- **R2.** `tests/sim/saved-game.test.mjs:160-161`: `allOf` and `anyOf` are the same two builders as `all` and `any` of `tests/sim/reference-programs.mjs`, under other names. The step merged 12 copies and its report does not name this one. The code is right; it is only a copy left over. Import the two under these names, or leave it.

## What I checked in the change

| Change | Result |
|---|---|
| The sentence under the comparison of walls, `balance/progression-text.mjs:227` | True now. `takenBefore` in `balance/counted-programs.mjs` gives a map the archetype of the measured character where that one measures it, else the archetype of its data, and gives the mage no map measured only with another. This is D-468 and D-982, and it settles N1 of the fix review. No other tracked file states the old sentence. |
| D-136, *complies* shortened | Right. Pieces brought in, broken or thrown away are held by tests with lines for D-136, in `tests/sim/` made-here, made-here-reset, made-here-leaves and order-run. The unchecked part keeps its examples. |
| D-438, the pieces of a met archetype no longer named unchecked | Right. The test of the leather tunic fails both when the things never stand for the mage and when they stand on the meeting map already. |
| D-448, the example of the wrong practice removed | Right. With the map's own practice in place of its opener's, exactly the test that carries the line for that sentence fails. |
| D-448, "a map of the game measures harder" named unchecked | Right: the tests hold the instrument, and only a measurement shows it of the game's maps. |
| New line for D-982 in `tests/balance/craftwork.test.mjs` | The test holds the quoted part: it fails when the things stand on the meeting map. |
| `tests/balance/progression-fixture.mjs` | `WARM_MAP` equals the four copies; the two files that add their own solving condition still do. `medianOf` equals both copies. |
| `all` and `any` in 12 tests | Same definitions as those removed. |
| Skills `loop2-balance` and `loop2-scene-art` | The path and the rule are true: the rows of the order maps and their rungs stand in `map-rows-orders.ts`, and `maps.ts` joins them. Both copies of each skill are identical. |
| D-370 and D-982, *Verification*, left as they are | Agreed. |
| The report's list of parts and their checks | Compared with the foundation diff of the whole task: no altered part is missing. I opened the tests of the parts this range touches, and of the others checked the lines `decision:` for D-136, D-438, D-448 and D-982 only. |

The step's judgement that nothing a player sees changed is right: only a printed sentence of the instrument, tests, entries and skills. Its own-work check fits the weakest place, and my probes gave the same result.

## Declined to judge

- `progression-text.mjs` belongs to the code the instrument's fingerprint covers, so the next measurement may count anew (D-981). It is a consequence for the cycle, named in the step's report, and no fault of the change.

## Parts neither checked nor named

none

## Checks

Head and clean tree confirmed before and after; 20.6 GB of memory free. Tests ran in a separate worktree of the head, through the shared queue, one at a time.

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings |
| `node scripts/build.mjs` | exit 0 |
| `npx prettier --no-config --no-editorconfig --check` and `npx eslint` on the changed `.mjs` files | exit 0 each |
| `node --test` on `tests/balance/` craftwork, progression-archetype, progression-character, progression-feed, progression, quick-progression | exit 0 |
| `node --test` on the 12 changed tests of `tests/sim/` and `tests/view/` | exit 0, 228 pass |
| Break: the opener's practice replaced by the map's own (`balance/progression.mjs`) | 1 test fails, the one for that sentence of D-448 |
| Break: the default order of the maps reversed | many tests of progression and cli fail (R1) |
| Break: the craftsman's things never stand for the mage (`balance/craftwork.mjs`) | progression-character fails, the tunic among others |
| Break: they stand on the meeting map already | craftwork and progression-character fail, both tests with the new lines among them |

Not run, by the handoff: the full gate and any `progression` measurement of all maps. Not run by choice: `tests/browser/`, since nothing the browser loads changed. `tests/quality` was not repeated; the step reports exit 0, and I ran Prettier and ESLint on the changed files myself.

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-136, D-438, D-448, D-466, D-468, D-477 and D-982 in `foundations/decisions.md`: binding sentences and *Verification*, to compare with the code.
- `.the-way/elements/decisions/template.md`, "Verification": what a pair of examples may stand for.
- `balance/counted-programs.mjs`, `balance/craftwork.mjs` and parts of `balance/progression.mjs`: to judge the sentence and place the probes.
- `cycle.md`, in part.

## Working copies

`.runs/reviewer/head` in the reviewed worktree's ignored `.runs/`, a worktree of the head with a link to `node_modules`; removed, the link first.

## Unread material

- `task.md`: read *Need*, *To do*, *Acceptance criteria* and the start of *Questions to settle*; the rest not.
- The entries above: their *Rationale* and *Rejected* only where the diff shows them.
- `guidelines/testing.md`: its opening, some table lines cut, and lines 80 to about 270; the rest, on levels, exemplars and mutation testing, not. `guidelines/coding-content-data.md`: its table of files only. `guidelines/coding.md`: some long lines cut. `guidelines/coding-balance-instrument.md` read whole; the changes keep its rules.
- The changed test files: the diff and the tests named above.

## Searches not found or unclear

none
