PASS 88b3215cdd49a554b40cfbab9b76bd68b3eb36f6

Review of slice 24, range `7f806f1cf..88b3215cd` (one commit). HEAD was the given head when the review began; a separate agent committed `9b996afb4` (`tests/view/strip-lines.test.mjs` alone) meanwhile, outside the range.

## Findings

**Critical:** none. **Important:** none.

**Minor**

1. `src/browser/sim/saved-game.ts:1584` (`fedPeople`, `finite(read.satiety, 0)`; code of slice 7, first saved under version 43 here). A crafted satiety near the largest number (1e308) loads, becomes `Infinity` at the first game minute, is saved as `null`, and the next strict load refuses that save as `shape`. Only a hand-made document of the player's own game reaches it, nothing throws, and the refused document goes to the reader. The satiety of the character does exactly the same today (`body.satiety`), so it is no new class of fault; a bound would have to be set for both together, against D-386. Evidence: `reports/review-24-probe.mjs`, cases "huge satiety", run from the worktree's root with `node`.
2. `reports/executor-24-report.md`, the walk: "the report after a long absence with such a loop" is left unchecked with no reason of its own. No product consequence seen: the loop's fed are held after a load by `saved-game-fed.test.mjs`, 43 minutes on.

Out of scope: none counted as findings; see below.

## The author's adaptations, judged

- Point 1, the map runs of an old game end: right. D-206 names the end of the map runs and loops at a raise as accepted, and task item 14 asks nothing else. The sentence of the plan ("carried over with every map run as it was") contradicts D-206; the code follows the decision.
- Point 2, another order is not refused: right. The state of one of the fed holds no name, so another order is a well-formed document, and D-213 allows a refusal only of a badly formed one. The refusal the plan asks for cannot be made without a change of the shape's types; the tests refuse one too few, one too many, a gap and an entry with a name.
- Point 3, a satiety above 100 loads: as the plan's addition and D-386 say.
- `carried-save.ts` unchanged: right. It reads nothing of a run's course, and `carried-fields-fixture.mjs` lists the new fields as skipped, which the fields test compares.

## Declined to judge

- A count of the fed above 0 on a map without them loads (author's point 4): the code of slice 7, and no refusal of it is asked. Probed: the count falls to 0 at the next minute and nothing throws.
- A walk to those fed or a feeding in progress on a map without them loads: impossible under the rules, yet well formed (D-213). Probed: nothing throws in 60 minutes, and the save loads again.
- D-1090 *Verification* says no test checks any part of it, while several tests, one of this slice among them, now cite it: the entry is not in this range. To be looked at when the foundation is reconciled.
- Heads of `tests/sim/fed.test.mjs:3`, `tests/view/fed-row.test.mjs:3` and `tests/sim/furnace-walk.test.mjs:2` that say no map holds those fed or a furnace: made untrue before this slice; the author names them.

## Checks run

| Check | Result |
|---|---|
| `node --test --test-concurrency=2` on `carried-fields`, `-41`, `-42`, `carried-fields-versions`, `carried-versions`, `carried-save`, `former-names`, every `saved-game*`, `enchanted-piece`, `furnace-walk`, `carried-sweep-1` to `-4`, through the heavy queue | exit 0, 433 of 433 pass, 204 s |
| `DOCUMENT_OF_42` compared (`deepEqual`) with `DOCUMENT` of `tests/sim/saved-game-fixture.mjs` on `origin/main` | the same; `origin/main` holds version 42, so 43 is one up |
| Eight breaks of the built `saved-game.js` in a copy, each with `saved-game-fed.test.mjs`: number of people, satiety under 0, null on a map with them, a value on a map without them, the dish dropped, the count above the minute, the longest under the present one, version 42 | every one fails the test; the unbroken copy passes (one break first hit another field and passed; aimed again at `fedPeople`, it failed) |
| Crafted input at the trust boundary, 8 cases in each of the two runs, loaded, played on up to 60 minutes and saved | nothing throws; finding 1 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold; run on the working tree, which held the other agent's uncommitted fix of `strip-lines.test.mjs`, so it does not contradict the failure the author reports at the head |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `prettier --check` and `eslint` on the changed code files (eslint on four of them) | exit 0 |
| Search for other places that state version 42 or the two dishes, by the old value | none left stale by this change |
| The new identifiers in `tests/sim/former-names.test.mjs` | all five registered |

Not run: `npm run build` (the built `dist` held version 43 and was used as it stood; the author reports exit 0); the walk through the browser was not repeated; the older `carried-fields-26` to `-40`, `carried-waiting-loop` (the author reports them passing); `npm test`, by the rule of this computer. No command ran longer than 15 minutes.

Changed tests of invariants: `save-version` and `saved-game-reader` (`carried-versions`, `saved-game`, `saved-game-pieces`, `saved-game-spells`, `saved-game-dish`): numbers raised, versions 41 and 42 added, no check loosened.

## Reaches beyond the dispatch

`src/browser/sim/fed.ts`, `landing.ts`, `run.ts`, `walk-targets.ts`, `program-check.ts` in passages: what the loaded values do in the simulation. `origin/main`: the version it holds. `tests/sim/former-names.test.mjs`: the registry.

## Working copies

`.runs/review-24/` (probe scripts, a copy of `dist` and `tests/sim`), removed. The probe is kept as `reports/review-24-probe.mjs`.

**Unread material:** none of the guidelines. Of `saved-game.test.mjs` and the fixture I read the changed passages and the heads, not the whole; of the executor's walk script the first 60 lines.

**Searches not found or unclear:** none
