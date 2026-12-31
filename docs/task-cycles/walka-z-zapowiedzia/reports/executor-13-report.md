# executor-13 (Slice 13)

**Status:** done with concerns

## Files and commits

Commit `99ab1b304` (`test: :white_check_mark: hold the tests of the data and of the practice to the new fight`), base `5cb04d001`. No product code changed.

- `tests/sim/data.test.mjs` +185 / -33
- `tests/sim/skills.test.mjs` +27 / -19
- `tests/sim/eating-time.test.mjs` +2 / -2 (only the two D-379 quotes; its tests already passed)

What the tests now hold: the moves, defence, health and strongest blow of the wolf, the bear and the fox; „obronę” as the third pick; the attackers of the seven changed maps and the fox and sentences of Las — głębiej; „Wytrzymałość” (group, words, no suggestion, brought by the first attack) and „Przeciwnik szykuje” (group, order in Inne, suggestion); the fight costs of „Uderz”, „Rzuć”, „Kopnij”, „Odskocz”, the dodge chance, the descriptions of „Kopnij”, „Odskocz”, „Rzuć” and the multiplier of the throw; „Podcięcie” and „Kontra”; „Kopnij w łapę” gone; the thresholds of D-495; one practice for each successful dodge. The cases of „Mocne plecy” are untouched.

Not repeated in `data.test.mjs`, since other files already hold them: the maxima, returns and costs of the resources (`tests/sim/fight-resources.test.mjs`), the descriptions and effects of „Rozbłysk”, „Dłuższy szron” and „Kruchy lód” (`tests/sim/spells-data.test.mjs`, `tests/sim/effect-branches.test.mjs`).

## Checks

- `npm run build` (through `heavy.py`): ran; 12.4 GB free before the first build.
- `node --test --test-concurrency=2 tests/sim/data.test.mjs tests/sim/skills.test.mjs tests/sim/eating-time.test.mjs` before the change: exit 1, 120 tests, 107 pass, 13 fail (11 in `data.test.mjs`, 2 in `skills.test.mjs`, none in `eating-time.test.mjs`). All 13 failed on the old expectations of the fight, the maps or the branches; none is left, so no failing test has another cause.
- Same command after the change: exit 0, 124 pass, 0 fail.
- New tests seen failing: with four breaks made by hand in `dist/` (a failed dodge gives practice, „osłonę” for „obronę”, foxes on Las — jar and its rungs, the old description of „Kontra”), `data.test.mjs` and `skills.test.mjs` exit 1 with exactly the four matching tests failing. `dist/` rebuilt, then 124 pass again. A first try that broke only one rung of Las — jar failed at module load (the composing of maps refuses it) and proved nothing.
- The fox case passed once written; it was not broken by hand.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1 before (55 errors) and after (45 errors). No finding is left in the three files of this slice; all 45 are „the quotation stands in no binding sentence” in other test files.
- `prettier --check` and `eslint` on the three files: exit 0.
- Not run: other test files, the full gate.

## Own-work check

Requirement most likely unmet: „the practice of each successful dodge” (a test that only counts successes would pass where a failure also counts). Check: the break `practice: true ?` in `dist/browser/sim/combat.js`; the practice test failed. The test reads three seeds (3, 2 and 1 successes in three paid dodges) and a fight where the first bite kills after a failed dodge. The draws of seeds 1, 2 and 24 are the ones the header of `tests/sim/counter.test.mjs` states.

## Walk

This slice changes no behaviour a user sees: it changes tests only.

## Choices

- Creature cases keep comparing the whole row (without the pinned words), as before; rejected: separate checks of single fields, which would let a new field pass unnoticed. Cost if wrong: a deliberate change of a creature number fails these cases.
- The attackers test names the creature of each of the seven maps and no chance or cooldown (the maps are tuned at the end). Las — głębiej keeps its numbers 0.048 and 33, which D-142 states.
- The place of „Wytrzymałość” right after „Energia natury” (D-290) is not asserted, only its group; D-290 says that no test checks the place.
- The practice test moved from the wolf to the fox, which has no defence, so that no drawn dodge of the creature decides the damage.
- Quotes: replaced the stale ones (D-142, D-290, D-379, D-495, D-144, D-193; D-140 and D-771 removed) and added D-388, D-498, D-1240, D-1242, D-1261, D-143.

## Other places that state what changed

Only named, all outside this slice's *Change* (`foundations/decisions.md`). The *Verification* sentences that these tests make no longer true:

- D-143 (line 7979): „No invariant and no test checks ... that the first attack brings „Wytrzymałość”” — the table of revealing events in `data.test.mjs` checks it now.
- D-388 (line 6728): „No invariant and no test checks which creature attacks these maps” — now checked.
- D-1240 (line 8297): „No invariant and no test checks any part of this decision” — the three creature cases check moves, health and defence.
- D-1242 (line 8341): the same sentence — the three picks are checked.
- D-498 (line 9053): „No invariant and no test checks what „Podcięcie” gives and costs ...” — its data row (effect, price, description) and that of „Kontra” are checked.

Also: D-771 (line 8255) still says what „Kopnij w łapę” does, with tests named in its *Verification*, while D-498 says the game has no branch „Kop w łapę”. No test quotes D-771 from the files of this slice any more.

## Reaches beyond the dispatch

- Decisions read whole by identifier beyond rows 7, 8, 14, 23, 34: D-140, D-142, D-144, D-147, D-151, D-193, D-379, D-495, D-833, D-1243, D-1260 to D-1264, and the headings or *Verification* of D-498, D-581, D-771 — for the quotes the foundation check refused and the numbers the tests expect.
- `git diff` of `src/browser/sim/data/` against the task base — to find the new data of branches, actions, conditions, maps.
- Parts of `tests/sim/fight-resources.test.mjs`, `counter.test.mjs`, `combat.ts`, `tests/view/shared-controls.test.mjs` — to avoid repeating a case and to take the seeds.

## Working copies

`.runs/executor-13/` in the worktree held two edit scripts, a script that broke `dist/` and the outputs of runs; removed.

## Unread material

`.the-way/task-cycle/change/walkthrough.md`: read only its opening part (no walk for a change with no behaviour). `tests/sim/data.test.mjs` and `skills.test.mjs`: read by ranges and search, as the plan's measure gives. Parts of the diff of `src/browser/sim/data/` for creatures were read as the file itself.

## Searches not found or unclear

none
