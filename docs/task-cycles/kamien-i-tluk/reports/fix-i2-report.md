# Report - the fix of I-2 by the human's decision (stage `make-change`, variant "the fix of a review's findings")

**Status:** questions

The change of option (a) is made as decided and committed, and everything was measured again. It
does not do what the decision is for: the club row of Las — jar still holds no stone, so it holds no
club. The new test that the handoff asks for, "a widened candidate ... gives the compared programs
the thing", stays red, because with the reference programs and the instrument's rule for picking one
map's stock no fixture of mine makes it pass. Section 2 of the method covers a test that general code
cannot pass, so I commit what I have, leave the test and its expected value as they are, and ask
(below).

## Commits and files

Base `42d44b39`, branch `task/kamien-i-tluk`, not pushed, no amend.

- `3fda9753` feat: :sparkles: the manual runs on a widened candidate start from the stock of its own measurement, counted among the runs; D-468's sentence on the widened candidates (D-468) - `balance/progression.mjs`, `tests/balance/progression.test.mjs`, `foundations/decisions.md`
- `57f6814d` docs: :memo: the loop2-balance skill, both copies (D-468) - `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md`

| File | Added | Removed |
|---|---|---|
| `balance/progression.mjs` | 33 | 10 |
| `tests/balance/progression.test.mjs` | 117 | 4 |
| `foundations/decisions.md` | 2 | 2 |
| `.claude/skills/loop2-balance/SKILL.md` | 3 | 1 |
| `.agents/skills/loop2-balance/SKILL.md` | 3 | 1 |

## What the change does

- `stockOnMap` (`balance/progression.mjs`) takes an optional `start: { chest, runs }` on a candidate. Its manual runs begin from that chest, an empty one where no start is given. It counts the start's runs together with the runs it makes on the map. `maxRuns` still limits the runs on the map alone.
- A map's summary now carries `stockChest`, the chest its best program's stock held.
- `widenedCandidatesOf` gives each widened map its best program and `start: { chest: stockChest, runs: manualRuns }` from the map's own measurement. `comparisonOf` uses `candidatesOf(chain)` (no start, as before) plus `widenedCandidatesOf(widened)`.
- The wall's main check, the opener comparison and every other measurement use the same candidates as before (no start). Their output stays the same byte for byte (see Measurements).
- D-468: I changed its second binding sentence, the one on the widened candidates, which now reads: "The widened candidates leave out the measured map itself, though a map of its chain opens it, and a map that no reference program solves, and the manual runs on each of them start from the stock that its best program took in its own measurement with its chain, while those on a map of the chain start from an empty chest." Every other word of the binding sentences, *Rationale* and *Rejected* stays. *Verification* gains a `tests:` clause for the new part. Meaning in English: a widened map's manual runs in a comparison begin with the stock its own check brought out. In Polish: ręczne przejścia mapy poszerzonej w porównaniu zaczynają się z zapasem, który wyniósł jej własny pomiar. Entry mark: row 10 as amended by the human's decision on I-2 (2026-11-30), not `the cycle's`.
- The decision line of the existing case at `tests/balance/progression.test.mjs:617` lost its final full stop, because the sentence it quotes now goes on. Its words are unchanged, so it is no change of the test.
- Skill, both copies, section "Comparing a wall with and without its thing": one sentence added saying where the manual runs on a widened map start, and that the runs of the stock it starts from count. `cmp` shows the copies equal.

## Measurements (labels only, D-428, D-429)

Outputs: `.runs/fix-i2/progression-all-maps.md` (`npm run --silent balance -- progression --out ...`, 10 min 15 s) and `.runs/fix-i2/comparison-jar-club.md` (`... progression --maps forestRavine --thing-program ravineClub --out ...`, 8 min 46 s). The two ran at the same time. Copies are in `.runs/task-cycles/kamien-i-tluk/reports/fix-i2-tables/`.

- **Main table:** `diff` against `reports/executor-28-tables/progression-all-maps.md` finds no difference, so every map's share is equal to Slice 28's. No map already in the game lost its order or its solvability. Las — matecznik is solved on no seed.
- **Comparison:** `diff` against `reports/executor-28-tables/comparison-jar-club.md` also finds no difference:

| Map | Program | Solved (seeds 1-500) | Median game minutes of solved runs | Deaths by cause | Runs at the cap |
| --- | --- | --- | --- | --- | --- |
| Las — jar | P10 | 6.4 % | 586 | combat 396, cold 72 | 0 |
| Las — jar | P26 | 3.2 % | 603 | combat 305, cold 179 | 0 |

  „… (Las — jar, the stock from Skraj lasu, Las, Las — głębiej, Las — wataha, Las — głębiej II, Zbocze: P10 3 manual runs, P26 100 manual runs, the stock not gathered in full).”

- The best program without the club is P10 at 6.4 %. The club program P26 solves 3.2 %.
- **P26 holds no club:** its stock holds no stone. The stock came from a map of the chain: an attempt on Zbocze would read 103 runs (Zbocze's own 3 plus 100), and the row reads 100. In a probe on the fixed code (P23, P10, P24, P25, P26, seeds 1-100), P26's stock came from Las, sticks 7 and berries 3, stone 0, not complete.
- The question whether the jar at 2 beaten foxes is trivial with a club in hand does not arise. No number of any map or weapon was changed.

## Why (a) gives nothing on the game's maps (evidence, verified by probes)

1. **The start is one trip's worth, and the first run loses it.** Zbocze's own measurement gives P25 the stock `{ stick: 8, berry: 7 }` in 3 runs, exactly its take list. The first manual run on Zbocze takes all of it. P25 survives few runs on Zbocze (4.2 % solved), so that run dies and brings nothing out. Every later run then starts from an empty chest, where P25 brings nothing out either.
   - Probe: `stockFor` of P26's take list on Zbocze alone, starting from `{ stick: 8, berry: 7 }` with 3 runs, with the jar's practice (built on seeds 1-20).
   - Result for `maxRuns` 1, 2, 5, 20 and 100: always `{ stick: 0, berry: 0 }`, not complete.
2. **Even when a run survives, the instrument would pick Las anyway.** `stockFor` takes the whole stock from one map. Where no map gives the whole list, it keeps the attempt that holds the most pieces of it. P25 keeps only 3 sticks and 2 berries (its rules eat the rest), so a Zbocze attempt holds about 2 stones + 8 sticks + 2 berries. A map of the chain gives 8 sticks + 5 berries, which is more pieces, so P26's 15-piece take list still goes to the chain.
   - I saw this on made-up maps: a quarry where P25 brings 2 to 9 stones out with its stock, and none from an empty chest. In every variant I tried, the club program's stock came from the map of the chain, because P25 brings out too few berries and sticks.
   - That is why the new test fails. Its preconditions hold: Quarry's best program is P25, and from an empty chest it brings no stone. Its assertion fails: `withThing.stock.mapId` is `quarryStart`, not `quarryQuarry`.

## Questions (each with my recommendation)

1. **The club row still holds no club after (a). What now?** Each way changes a sentence of D-468 again and needs the measurement run again:
   - (a) keep the change as committed. The request says in plain words that the club row holds no club and why. This is option (b) of the review on top of the change. The test case is then rewritten to what holds: the start of the runs. Cost: the request again shows a comparison with no club, and the human ruled that out ("rząd „z tłukiem” bez tłuka to cichy błąd pomiaru").
   - (b) each manual run on a widened map starts with its own measurement's stock filled in again, the stock's runs counted once per run. The chest then gathers what the surviving runs bring out. On top of that, `stockFor` may take a take list from several maps where no single map gives all of it: the stone from Zbocze, the sticks and berries from the chain. Cost: two more rules of the instrument, a further change of D-468's sentence and its *Rejected* ("taking the stock from several maps at once" is rejected there for the check itself, not for the comparison), and a second review. A club then likely reaches P26, if a run of P25 on Zbocze survives within 100 runs (a few percent per run). I did not measure this.
   - (c) the comparison of the jar waits for task 13, and the commits of this fix are reset.
   - **I recommend (b).** It is the only way that gives what the human's decision is for, a club row with a club in it. Its weak point: it builds two new rules of the instrument for one row of a request, and the comparison is no requirement of the game (D-449). If the human holds that not worth the cost, (a) with the plain sentence is the honest fallback.
2. **D-468's *Rationale* and *Rejected* say nothing of the new clause**, because the handoff said to keep every other word. Should the human's reason for (a) go into *Rationale*, quoted from the decision? I recommend yes, if the clause stays.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/balance/progression.test.mjs` before the code (tests written first) | 1 | 22 pass, 2 fail on assertions: the start case (`runs: 2 ... stick 11` against `runs: 3 ... stick 9`) and the D-468 case (`quarryStart` against `quarryQuarry`) |
| the same after the code | 1 | 23 pass, 1 fail: the D-468 case, the same assertion (above) |
| the same, final, after the decision line's full stop | 1 | 23 pass, 1 fail: the same D-468 case |
| `npm test -- tests/balance/agreement.test.mjs` (`instrument-game-agreement`) | 0 | 13 of 13 |
| `npm test -- tests/balance/cli.test.mjs` | 0 | 28 of 28 |
| `npm test -- tests/invariants/test_balance_instrument_file_writes.py` | 0 | OK |
| `npm test -- tests/invariants/test_balance_instrument_repeatability.py` | 0 | OK |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | 0 | OK |
| `python -B .the-way/elements/common/foundation_check.py` (first run) | 1 | 1 error: the quotation at `tests/balance/progression.test.mjs:617` stood in no binding sentence of D-468 (the full stop) |
| the same after the fix of that quotation | 0 | 0 errors |
| `npx eslint balance/progression.mjs tests/balance/progression.test.mjs` | 0 | clean |
| `npx prettier --check` on the same two | 0 | clean |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold in 395 files |
| the two measurements above | 0 | outputs identical to Slice 28's |

- No invariant test was changed or written, so none was seen failing. The agreement and instrument invariants pass on the changed code.
- Not run: the product's gate (`npm test` of the whole), as the handoff says.
- Mutations in mind:
  - a start ignored in `stockOnMap`: caught by the start case (chest and runs);
  - the start's runs not added: caught (runs 3 and 6);
  - `maxRuns` counted from the start's runs: caught (6 against 4);
  - the widened candidates given no start: no green test catches it. The only case for it is the red D-468 case, and the measured outputs of the game do not change either way. That is the finding itself.

## Own-work check

- **Requirement most likely unmet:** the club row holds a club (the purpose of the human's decision).
- **Check:** the full comparison of the jar, read for where P26's stock came from. A probe of `measureProgression` on narrowed programs (seeds 1-100) for P26's stock and Zbocze's own stock. A probe of `stockFor` on Zbocze alone from that stock.
- **What it showed:** not met. There is no stone, for the two causes above.

## Choices (with the way rejected)

- The start's runs count among the runs of a widened attempt. Rejected: counting only the runs on the widened map. That would let a widened map whose start already covers a list beat the chain at 0 runs, and the sentence under the table would read fewer manual runs than the stock took. Cost if wrong: one line.
- `maxRuns` limits the runs on the map, not the total. Rejected: the total, which would give a widened map with an incomplete own stock (100 runs) no run at all.
- D-468 was changed in its second sentence. Rejected: a new third sentence ("change one sentence"), and the first sentence, which a test quotes whole. No sentence of D-468 said where the runs start before. The handoff assumed one did.
- The skill got one sentence. "In the same way as the check" stays as it stood; the new sentence narrows it.

## Reaches beyond the handoff

- `tests/sim/reference-programs.mjs:80-95, 320-520, 630-876`: take and bring lists and the behaviour of P25 and P26, to build the fixture.
- `src/browser/sim/trip.ts:40-110`: how the carry-out and the chest's room clip the loot.
- `src/browser/sim/data/maps.ts:403-445` (Zbocze), `src/browser/sim/data/items.ts:120-175`, `src/browser/sim/data/resources.ts`, `src/browser/sim/data/actions.ts:125-150`, `src/browser/sim/program.ts:480-510`, `src/browser/sim/understanding.ts:130-150`, `src/browser/sim/layout.ts` (grep), `src/browser/sim/game.ts:611-629, 873-900`, `src/browser/sim/run.ts:491-493`: why the stone program gathered no stone on my first made-up maps (a full backpack) and when a manual run ends (at completion or death).
- `balance/engine.mjs:115-160` (`makeState`, which takes `chest`).
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md`, *To do* 12-15, Q6, the joint question, row 10.
- `.the-way/elements/decisions/examples.md` and WAY-03 in the pinned the-way, as the decisions method gives.

## Working copies

- `.runs/fix-i2/`: probes (`probe.mjs`, `probe2.mjs` to `probe5.mjs`), an overlay `ov.json`, traces, a sweep of Zbocze, test logs and a build log. All removed.
- Kept on purpose: `progression-all-maps.md`, `comparison-jar-club.md` and their `.log` files (the timings), with copies in `reports/fix-i2-tables/`.
- No worktree or clone was made. No process is left running: I checked for node processes naming the worktree and found none.

## Problems observed

- The red case named above stands committed, so the branch's gate fails on it until the answer.
- Side observation: on the made-up quarry, P25 brings out more stone from an empty chest than with its stock on fast maps (its full backpack of 15 delays the stone). This is no fault of the change.

## Unread material

- `guidelines/testing.md`: read whole in three reads (1-130, 130-260, 260-510).
- `.the-way/elements/common/reaching_another_skill.md`, `projected_mode.md` and `missing_element_file.md`: not read, because no hand-over, projected mode or missing file arose.
- Otherwise none.

## Searches not found or unclear

- "the one sentence of D-468 that describes where a candidate's manual runs start": not found, since no sentence of D-468, D-438 or D-448 said it (searched `foundations/` for "empty chest", "from an empty" and "manual run"). I settled it as in Choices.
- A fixture of reference programs on made-up maps where the widened candidate's attempt wins P26's take list: not found after about ten variants (see the evidence above).
