# Executor report — slice 10, The reference program of Martwa strefa

**Status:** `done`

**Worktree:** `the task's worktree`, branch `task/mapy-maga`
**Base of the slice:** `359aa7900bcf8cb69f88e862f25d30327d253d60`
**Commits (on the task branch, in order):**

- `40bf2bd7` — test: the failing test first, a placeholder program at the end of the reference programs, the new test file in the StrykerJS list.
- `6221af7e` — feat: the program of Martwa strefa.
- `cd08d0af` — feat: the order of "Zapasy" restored to `deadZoneNoFire`'s, and the fibre rules moved into "Narzędzia" (orchestrator's answer on the order).

The worktree is clean after the second commit.

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `tests/sim/dead-zone-program.test.mjs` | 46 | 0 | new file, two tests |
| `tests/sim/reference-programs.mjs` | 58 | 0 | the program `deadZoneClubAndBandages`, last in `REFERENCE_PROGRAMS` (line 991) |
| `stryker.config.json` | 1 | 0 | the new test file, between `data.test.mjs` and `death.test.mjs` |

Totals from `git diff --numstat 359aa790 HEAD`: 105 added, 0 removed.

## What the slice does

- `deadZoneClubAndBandages` is the last entry of `REFERENCE_PROGRAMS`, so the labels `P1`, `P2`… of the older programs do not move (D-428).
- Its list "Zabierz" is `[ ["stone", 2] ]` alone (decision 5). Its list "Wynieś" is `ALL_OUT`, as `ravineClub` has it.
- Groups in order:
  1. "Jedzenie": eat below 60 % satiety.
  2. "Walka": pressure below 50 health (the rule of `FIGHT_WITH_BANDAGES`), equip the club, strike with the club, then the stick strike and kick of `FIGHT`.
  3. "Opatrunek": `DRESSING`, tend a bandage below 70 health.
  4. "Opatrunki": present only while the backpack holds fewer than 2 bandages (group `when`); gather moss while it holds fewer than 2, walk to moss, then craft a bandage.
  5. "Narzędzia": craft the club, then the rope, as `ravineClub` does; then gather fibre below 3 and walk to fibre, the rope's materials.
  6. "Zapasy": exactly `deadZoneNoFire`'s rules in its order, explore first included.
- The test file runs on `deadZone` through the instrument's `runOnce` (which steps with the game's `startOf`/`stepMinute`), with `chest: { stone: 2 }`, seeds 1 to 500, stopping at the first seed that satisfies the check:
  - "makes a bandage from the moss of the map and dresses with it": `minutesBy.tend > 0` and `gatherMinutes.moss > 0`. A bandage is the only item tended here, since the chest holds only stones.
  - "makes a club and strikes with it": `gearPieces.mainHand` is a club with `wear > 0`. A club can only come from a stone of the chest, since the map lays none.

## Checks run

| Check | Command | Exit | Result |
|---|---|---|---|
| Red run, before the program (placeholder program, empty groups) | `npm test -- tests/sim/dead-zone-program.test.mjs` | 1 | 2 of 2 failed, both on their assertions ("some seed dressed…", "some seed struck…"). Log: `.runs/executor-10/red-run.txt`, copy `reports/executor-10-red-run.txt`. |
| Green run, with the program | `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 | 2 of 2 pass |
| Green run after Prettier wrote my new test file | same command | 0 | 2 of 2 pass |
| Formatting of the two JS files | `node node_modules/prettier/bin/prettier.cjs --check tests/sim/reference-programs.mjs tests/sim/dead-zone-program.test.mjs` | 1 before, 0 after | Before: the new test file had style issues; I ran `--write` on that file only, then the check passed ("All matched files use Prettier code style!"). |
| Balance CLI | `npm test -- tests/balance/cli.test.mjs` | 0 | 28 of 28 pass |
| Balance map check | `npm test -- tests/balance/check-map.test.mjs` | 0 | 8 of 8 pass |
| Judging | `npm test -- tests/sim/judging.test.mjs` | 0 | 20 of 20 pass |
| Mutation test selection | `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK |
| Node test selection (the new file is in the gate's glob) | `npm test -- tests/quality/test_node_test_selection.py` | 0 | 1 test, OK |
| Foundation check | `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors" |

Not run:
- The full `npm test`. My session rule forbids a full run without a file; the orchestrator runs it.
- A Stryker mutation run. The change touches no file under `src/`, so `testing.md` "Mutation testing" does not ask for it here.
- The walk of `walkthrough.md` and `ui_check.md`. The change alters no behaviour a user sees: it adds a test program and a test, and changes no screen, answer or command.

## Failing tests and their result on the base

- The two tests named in the red run are new, so the file `tests/sim/dead-zone-program.test.mjs` does not exist on the base `359aa790`. There is no base result for them.
- Their red run was on the base plus the new test file, the placeholder program and the StrykerJS entry (the tree of commit `40bf2bd7`). Both failed on their assertions there, not on a missing module or export.
- I did not make a separate worktree of the base to run them. The program is the only difference between the red and the green tree.
- No other test failed in my checks.

## Own-work check (section 3 of make-change)

- Requirement: on Martwa strefa, with two stones in the chest, some seed of 1 to 500 makes a bandage from the map's moss and dresses with it; some seed makes a club and strikes with it. Also: the list "Zabierz" holds stone alone, and the program stands last on the list.
- Check: the two tests above, plus reading `tests/sim/reference-programs.mjs` (the take list at the program, and line 991 for the last entry).
- What it showed: both tests pass; the take list is `[ ["stone", 2] ]`; the program is the last entry of `REFERENCE_PROGRAMS`.
- Mutation thinking, not run as real mutations: removing `DRESSING` or the bandage group would fail the first test; removing the club craft or the equip rule would fail the second; removing the stone from the take list would leave the second test with no club.

## Working copies

- I made no worktree, clone or copy. My directory `.runs/executor-10/` holds run logs only: `red-run.txt`, `green-run.txt`, `green-run-2.txt`, `check-cli.test.mjs.txt`, `check-check-map.test.mjs.txt`, `check-judging.test.mjs.txt`, `check-test_mutation_test_selection.py.txt`, `check-node-selection.txt`, `check-foundation.txt`, and `checks-summary.txt`. They are not copies, so nothing was removed.
- The red-run log is also copied to `reports/executor-10-red-run.txt`, beside this report.

## Choices made, with the way rejected and the cost if wrong

1. **Identifier `deadZoneClubAndBandages`.** The spec names no identifier. Cost if wrong: none; the instrument reads programs by label, not identifier (D-428).
2. **Group "Walka" carries the pressure rule first, then the club rules.** Way rejected: dropping the pressure rule as dead, since the test character lacks the branch "Ucisk". Cost if wrong: none measured here; the rule is kept to mirror `FIGHT_WITH_BANDAGES` as the spec asks. Without the branch the rule is passed over; I took that from the comment on `forestBandages`, not from the engine code (see the searches below).
3. **Bandage making gated by the group's `when`, not by each rule.** Way rejected: a threshold on each rule, which would keep gathering moss even when two bandages are held. Cost if wrong: the group-level gate holds only while bandages are below 2, which is the spec's "while it holds fewer than its threshold".
4. **"Zapasy" is `deadZoneNoFire`'s, in its order, explore first.** Settled from the engine by the orchestrator's answer: `explore` is refused on an already revealed tile (`src/browser/sim/program.ts`, `worldRefusal`, case `explore`), and a rule whose action cannot start is passed over for the next one (`judgeProgram`: the winner is the first rule whose bar is `go`). So explore first costs nothing on known tiles. The fibre rules sit in "Narzędzia", before "Zapasy", without reordering any base rule.
5. **Thresholds written once, not tuned:** eat below 60 % (from `deadZoneNoFire`), sticks 2 and berries 4 (from `deadZoneNoFire`), fibre 3 (the cost of a rope), bandages 2 and moss 2 (one bandage costs 2 moss), club 1 and rope 1 (as `ravineClub`), dressing below 70 and pressure below 50 health (as `forestBandages`). No run chose any value.
6. **Test through `runOnce`, not through `send` and `advanceMinutes`.** Way rejected: the send path used by the agreement tests, which takes more setup for the same stepping. Cost if wrong: `runOnce` is the instrument's function; the test measures the game's own steps through it.
7. **Placeholder program in the first commit.** Way rejected: committing the test without any export, which would fail on import rather than on its assertions (section 2 of make-change). Cost: the history has one commit with a placeholder program that is then replaced.
8. **Prettier `--write` on my new test file.** Way rejected: leaving the style issue for CI. Cost: none; the file has no content change beyond line breaks.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`: read whole.
- `tests/balance/agreement.test.mjs`: read lines 1–80 and 270–609, which contain the named range 279–326. Lines 81–269 and 610–624 unread; they are not in the handoff's ranges.
- `tests/sim/reference-programs.mjs`: read lines 1–330 and 630–934, and the new code. Lines 331–629 unread; they hold other programs, not named.
- Foundation entries: D-427, D-428, D-469 and the invariant `mutation-test-selection` read within their named ranges. The spec, task and plan were not opened; their passages came with the handoff.

## Searches not found or unclear

- The spec names no identifier for the new program: none found, so I chose one.
- Settled after the first report, from `src/browser/sim/program.ts`: `explore` is refused on a revealed tile, and a rule whose action cannot start passes to the next rule. See choice 4.

## Reaches beyond the handoff

- `balance/engine.mjs`, lines 150–362 (`makeState`, `startOf`, `runOnce`): to write the test through `runOnce` and read its return fields (`minutesBy`, `gatherMinutes`, `gearPieces`). Why: the test needed the instrument's return shape.
- `src/browser/sim/data/items.ts`, lines 160–215 (the rope, club and bandage rows) and `src/browser/sim/data/maps.ts`, lines 500–540 (the `deadZone` row): to confirm the recipes and that the map lays no stone. Why: the program's take list and the test's expectations depend on them.
- `tests/quality/test_mutation_test_selection.py` and `stryker.config.json`: to place the new file in the list. Why: invariant `mutation-test-selection`.
- `the author's rules file on git`: read after a hook blocked my first commit, before the commit was repeated. Why: the rule for commit messages and `git add` by path.

## Observed, not a problem of the slice

- The commits carry the author address `the author's private address`, which the repository's conditional git config supplies. The orchestrator may want to check it, as the git rule asks.

## Background work at return

- Background tasks I started, all finished except one, which I stopped:
  - The focused-check batch (`cli`, `check-map`, `judging`, `test_mutation_test_selection.py`, foundation check), run one after another in the background. It finished with exit 0 for each step; the results are in the table above.
  - Monitor waits that only watched for that batch to end. They have finished.
  - A `sleep 240` wait, task `bceodcyh7`, was still running at return. I stopped it with TaskStop.
- No working copy of mine remains. `git status --short` in the worktree is empty.
- I checked the process list but could not attribute the Node and Python processes it showed to my work with certainty, so I did not stop any of them.

## Rerun after the order change

Commit `cd08d0af`. Checks rerun, all exit 0; `checks-summary-2.txt` in `.runs/executor-10/`:

| Check | Exit | Result |
|---|---|---|
| Prettier check of the two JS files | 0 | style ok |
| `npm test -- tests/sim/dead-zone-program.test.mjs` | 0 | 2 of 2 |
| `npm test -- tests/balance/cli.test.mjs` | 0 | 28 of 28 |
| `npm test -- tests/balance/check-map.test.mjs` | 0 | 8 of 8 |
| `npm test -- tests/sim/judging.test.mjs` | 0 | 20 of 20 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 | OK |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | OK |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |

Thresholds are unchanged.
