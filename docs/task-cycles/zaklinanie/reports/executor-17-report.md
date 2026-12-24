# Report — executor of slice 17

## Status

done with concerns

The concern: the printed `progression` report now names an item where a thing was worn enchanted (see Choices, first item).

## Files and commits

- `80b601c1` feat: :sparkles: enchant in the balance instrument the thing a reference program names (D-794)
  - `balance/character.mjs`, `balance/craftwork.mjs`, `balance/progression.mjs`, `tests/balance/craftwork.test.mjs`, `tests/balance/progression-character.test.mjs` (+430 / -42)
- `c9b663d4` docs: :memo: tell how a reference program names an enchantment and add D-793 to the prices that need a full measurement
  - `.claude/skills/loop2-balance/SKILL.md`, `.agents/skills/loop2-balance/SKILL.md` (byte-identical), `AGENTS.md` (+51 / -15)

## Checks

Failing runs first (against stubs `canEnchant` and `enchantWith` that returned undefined):

- `npm test -- tests/balance/craftwork.test.mjs`: exit 1 (16 pass, 2 fail, both new tests)
- `npm test -- tests/balance/progression-character.test.mjs`: exit 1 (14 pass, 6 fail: five new tests and the refusal test with the new cases)
- Two new tests passed already on the stubs, as they assert that nothing is enchanted: "a club the stock did not make, given by the caller, is not enchanted" and "a standing program that names no enchantment keeps its fang and wears its club as made".

After the code:

- `npm test -- tests/balance/craftwork.test.mjs`: exit 0 (18 pass)
- `npm test -- tests/balance/progression-character.test.mjs`: exit 0 (20 pass)
- `npm test -- tests/balance/progression-feed.test.mjs`: exit 0
- `npm test -- tests/balance/progression.test.mjs`: exit 0 (38 pass)
- `npm test -- tests/balance/agreement.test.mjs`: exit 0 (21 pass)
- `npm test -- tests/agent_workflow/test_loop2_balance_skill.py`: exit 0 (3 tests)
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0 (0 error, 0 warn)
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 0 (0 errors)
- `python -B .the-way/elements/common/foundation_check.py` (with test citations, run because of the new `decision:` lines): exit 0 (0 errors)
- `node tests/quality/eslint-size-rules.mjs`: exit 0 (0 over a threshold)
- `npx eslint balance tests/balance`: exit 0
- `npx prettier --check balance tests/balance`: exit 0 (one earlier run flagged `balance/progression.mjs`; fixed with `--write` before the runs of `progression.test.mjs`, `agreement.test.mjs` and the checks after it; `craftwork` and `progression-character` ran before that reformat)

Not run: `tests/balance/cli.test.mjs` and `tests/balance/threads.test.mjs` (not in the slice's *Checks*; `programRow` keeps its arguments, so the call in `balance/threads.mjs` is unchanged), the whole `npm test` (CI only), any full `progression` measurement (the orchestrator runs it). No check ran longer than 15 minutes.

## Own-work check

Requirement most likely to be unmet: "the measured result of every standing program stays as it was". Check: the test "a standing program that names no enchantment keeps its fang and wears its club as made" (`forestLairClub`, a fang in a hand-written stock): the club is worn without an enchantment and the fang stays. It passed. The other standing-program paths are covered by the unchanged tests of `progression`, `progression-feed` and `agreement`, which passed.

Not checked end to end: a stock whose fang is brought out by real manual runs that beat a wolf (the made-up maps of the tests hold no creature). The fang is one more entry of the take list, which the stock code counts as any item.

## Walk

The change alters no behaviour a user sees today: no reference program names an enchantment, so the command `progression` prints what it printed before.

## Settled entries left as they are

The new tests hold sentences of D-794 (three `decision:` lines), whose *Verification* gives only what an agent compares, and they cover the fang of an enchanted thing in the stock, of which D-477 says "No test holds yet". Both entries are left unchanged, as the handoff says.

## Reach beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method names it for a slice.
- `src/browser/sim/data/actions.ts` (the four `enchant*` rows), `src/browser/sim/data/items.ts` (search for `wolfFang`, `fangKnife`, `enchantable`, `clothing`), `src/browser/sim/skills.ts` (`skillBonus`, `branchRank`), `src/browser/sim/pieces.ts` (`pieceOfKind`): to take from the data which power goes into which item and to see that empty skills give the base numbers.
- `balance/cli.mjs` `runProgression`, `balance/threads.mjs` (search and one function), `tests/quality/eslint-size-rules.mjs` with D-425, D-428 and the test of the table's words in `tests/balance/progression.test.mjs`: for what the report may name and the size threshold.
- `tests/agent_workflow/test_loop2_balance_skill.py`: what the check of the two copies asks.

## Working copies

`.runs/executor-17/` held only logs of the check runs; removed (`.runs/executor-17`). No worktree or clone was made.

## Other places that state what changed

Searched (`rg -U` over tracked files, without `.the-way`, `foundations/decisions.md` and `assets`) for: "branches and the gear", "gear, feed", "gear it names", "either list", "names no item", "no skill, branch or item", "D-562, D-581)"; and `REFERENCE_PROGRAM_NEEDS`, "What a reference program names", `D-793`, `D-562`.

Changed: the two copies of the balance skill, `AGENTS.md`, the doc comments of the three files of `balance/`.

Only named, outside my *Change*:

- `tests/sim/reference-programs.mjs:1548-1554`, the comment over `REFERENCE_PROGRAM_NEEDS`: names `branches` and `gear` only and says "either list may be left out"; `enchanted` is missing. Slice 18 changes this file.
- `balance/stock.mjs:342` and `:358`, doc comments of `stocksFor` and `stockFor`: give a candidate as `{ mapId, program, branches, gear, feed }`; a candidate now also holds `enchanted`, which `withThings` reads.

Left as true: skill section on the comparison of walls ("the instrument's printed tables keep the labels alone"): the new line is no table.

No code was taken over from elsewhere.

## Unread material

none

## Searches not found or unclear

- The slice's *Goal* asks that the report of `progression` "shows which thing was worn enchanted", while the doc comment of `renderProgression` said it names no item and the test "... names no condition, action, rule, skill, branch or item" (under D-428) holds that for programs with no enchantment. No decision I read says how the thing is to be shown.

## Choices

- **How the report shows the thing.** A line under the sentence of the first table, only where a row wore an enchanted thing: `Worn enchanted: {map}, {label}: {item name} ({power id}).` The row data holds `enchanted: { item: power }`. Rejected: the data field alone, with the printed text unchanged (keeps "names no item", but the command's user would not see it). Cost if wrong: one function (`enchantedLine`) to drop or reword; the line names a piece of a program's gear, which the request description must not carry over if D-428 is read to cover it.
- **Which powers a first-level mage has** is read from the data: the action whose `enchants` is the power and that no branch opens; the items it goes into are those with the action's `itemTargets.property`. Rejected: a list `flame`, `warmth` in the instrument (a copy of game data).
- **A thing the stock did not give** (such as one `--gear` puts on) is not enchanted in the measured runs. In a run of a fed candidate (`withThings`) a worn thing the program names an enchantment for is enchanted whatever put it on, since the state does not tell where it came from; this differs only with `--gear`. Rejected: tracking the origin of worn pieces across runs.
- **`enchanted` for an item outside `gear`** is refused, also where the item stands on the take list.

## Problems observed

none
