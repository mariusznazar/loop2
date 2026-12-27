# Report — executor of slice 12

**Status:** done

## Commit and files

- `69eb6669` feat: :sparkles: let an extracted material reveal what a gathered one reveals
  - `src/browser/sim/revealing-events.ts` +7 -4
  - `stryker.config.json` +1 -0 (the new test file in `tap.testFiles`)
  - `tests/sim/completed-understanding.test.mjs` +8 -0
  - `tests/sim/discovery.test.mjs` +2 -2
  - `tests/sim/extraction-discovery.test.mjs` +159 -0 (new)

The code change: `case "chip"` and `case "split"` join the gather, patrol and summon branch of `happened`, and the comments there say so. The other moments of spec decision 7 (ore, „Odłup”, „Rozłup”, the tree, the pickaxe) already follow from the data of earlier slices; the new and changed tests hold them.

`tests/sim/data.test.mjs` and `tests/sim/understanding-order.test.mjs`, both in *Change*, are unchanged: the rows of the data test already hold the whetstone, the pickaxe, „Odłup” and „Rozłup”, and nothing about the order changes (adaptation of the plan's list).

## Checks

| Command | Result |
|---|---|
| `npm test -- tests/sim/extraction-discovery.test.mjs` before the code | failed: 3 pass, 2 fail (the first hit of „Odłup” and the first „Rozłup” got no discovery). The run was piped through `grep`, so its exit code was not captured |
| `npm test -- tests/sim/extraction-discovery.test.mjs` | exit 0, 5 pass |
| `npm test -- tests/sim/discovery.test.mjs` | exit 0, 75 pass |
| `npm test -- tests/sim/understanding-order.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/completed-understanding.test.mjs` | exit 0, 21 pass |
| `npm test -- tests/sim/data.test.mjs` | exit 0, 80 pass |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors, one `listed:` line (see Problems) |
| `npx prettier --check` and `npx eslint` on the four changed `.ts` and `.mjs` files | pass, eslint exit 0 |

Not run: the full suite (the cycle's run); Stryker (the reviewer's).

**Failing test on the base:** `npm test -- tests/sim/discovery.test.mjs`, run before any change of this slice, failed in „the first gathered stone reveals exactly its row of the table” — the product revealed `pickaxe`, the row did not list it. The slice's *Goal* gives this repair to this slice („the present test of discoveries holds the pickaxe beside the hatchet”); it passes now.

The test of the carried game (no pickaxe from a held hatchet) passed from the start, since carrying already adds no play event; it was not seen failing. The test of a missed „Odłup” also passed before the code.

## Own-work check

The requirement most likely unmet: „The mage who reveals ore learns „Odłup” too and sees it greyed with „robi to rzemieślnik””. The tests run the reveal with the mage of a new game (the discovery holds `chip`). A probe script asked `outsideReason(reachOf(state), Zawsze → Odłup — ruda)` for a state with the mage alone and `chip` known: exit 0, output `robi to rzemieślnik`.

## Walk

Left to slice 20, as the slice's *Goal* gives: ore lies on no map before it, so none of these moments can be reached in the running game. Requirements left to slice 20: task, To do, item 1 and spec decision 7 (ore and „Odłup” with the revealed tile; the tree and „Rozłup”; the whetstone, „Wytwórz” and „Mam co najmniej” with the first ore; the mage's greyed „Odłup”). The pickaxe with the first gathered stone is already reachable, comes from the data of an earlier slice, and this slice changes only its test; I did not walk it. Slice 20 can walk it too.

## Reaches beyond the dispatch

- `foundations/decisions.md:9707-9720`, D-958: it states what this slice builds; the new tests quote it.
- `src/browser/sim/extraction.ts`, parts of `run.ts` and `understanding.ts`, `data/revelations.ts`, parts of `data/actions.ts`: to see how the data already declare the revealing events and how an extraction lands.
- `tests/sim/extraction.test.mjs` (head), `laid-map.mjs`, `understanding-fixture.mjs`, `program-fixture.mjs`: for the fixtures of the new test.

## Other places that state what changed

Searched with `rg -U` over tracked files: the ways a piece reaches the backpack for „Wytwórz” („Obchód” followed by or/albo, „gathering, a patrol”, „brought by a patrol”), „The first piece of the item gathered”, and the two Verification sentences saying no test checks these moments.

Changed: the doc comment of `happened` in `src/browser/sim/revealing-events.ts`; the comment of the stone row in `tests/sim/discovery.test.mjs`.

Named only, outside my *Change*:

- `src/browser/sim/data/revelations.ts:17` — „The first piece of the item gathered.”: an extracted piece is now such an event too (D-958).
- `src/browser/sim/data/revelations.ts:19-22` — `ingredientCollected` lists gathered, patrol and loot; it leaves out extraction (and already „Przywołaj”).
- `foundations/decisions.md:9325` (D-121, *Verification*) — „No invariant and no test checks … or the pickaxe brought by the first gathered stone”: `tests/sim/discovery.test.mjs` now checks it.
- `foundations/decisions.md:9716` (D-958, *Verification*) — „No invariant and no test checks what brings the ore, extraction, the pickaxe and the whetstone”: `tests/sim/extraction-discovery.test.mjs` now does, with `decision:` lines quoting D-958.
- `foundations/decisions.md:9316` (D-121, the sentence of „Wytwórz”) names „Zbierz”, „Obchód” and loot; its last paragraph refers extraction to D-958, so I read it as still true. The quotations of it in test files are quotations.

No code was taken over. The new test has its own small local setup (a game sent to Las, an activity ending in the next minute, a draw search), the same shape as local helpers of `tests/sim/discovery.test.mjs`, `understanding-order.test.mjs` and `extraction.test.mjs`, none of which is a shared fixture; named here for the reviewer.

## Working copies

`.runs/executor-12/` (the probe and its output) and five logs `.runs/executor-12-*.log`, all inside the worktree; removed. No worktree or clone was made.

## Unread material

- Read in part, by the ranges or the passages needed: `tests/sim/data.test.mjs` (about 2015-2600 and matches by word), `foundations/part_map.md:37-53` not read (the file of the change is listed in `guidelines/coding-simulation-module.md` as simulation), Foundation entries row 15 read as the handoff copies it.

## Searches not found or unclear

none

## Choices

- The new cases drive `advanceMinutes` with an activity ending in the next minute, not `happened` alone; rejected: a unit case of `happened`, which would miss the tree and the whetstone's chain.
- Expected `actions: ["craft", "sharpen"]` and `trees: ["toolCrafting"]` with the whetstone: making it grows „Wytwarzanie narzędzi”, whose tree brings „Naostrz” (D-195), as the hatchet does for the stone.

## Problems

- The foundation check prints `foundations/invariants.md:1027: listed: trip-plan-progress reads test and its sentence is changed by this change, while no file citing it changed (tests/sim/trip.test.mjs): name it in the request`. This slice does not touch `foundations/`; I guess it comes from an earlier commit of the branch (not verified).
- I staged with `git add -A tests src stryker.config.json`; the staged list held only the five files above, checked with `git status` before the commit.

## Follow-up, sent by the orchestrator: two comments

- Commit `0d5a8adf` docs: :memo: say that extracted pieces reveal and are counted as made ones are.
- Changed outside my *Change*, because the orchestrator sent me back to them: `src/browser/sim/data/revelations.ts` (the comments of `gathered` and `ingredientCollected`, named above) and `src/browser/sim/types.ts` (the comment of `MapRun.madeHereCounts`). Comments only, +4 -4.
- `npx prettier --check` on the two files: exit 0. `npx eslint` on the two files: exit 0.
