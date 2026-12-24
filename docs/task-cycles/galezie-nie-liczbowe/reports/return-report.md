# Return step — report

- **Status:** done
- **Head:** fc4ebfe9 (from 467cec9c), not pushed; `main` not fetched or merged.

## Files and commit

fc4ebfe9 `docs: :memo: correct what two Verifications leave to an agent and name the throw and the warm meal in two comments (D-58, D-147, D-195, D-306)`

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 6 | 7 |
| `src/browser/sim/data/balance.ts` | 3 | 2 |
| `src/browser/view/rule-picks.ts` | 2 | 1 |

- D-147, *Verification*: the weapon that a throw takes out of the backpack moved into `tests:` (held by `tests/view/combat-line.test.mjs`, "a throw of a weapon taken from the backpack names it twice"); its example left the pair.
- D-195, *Verification*: the `complies` example of the condition that a branch opens removed, since `tests:` already names it (`tests/sim/branch-condition.test.mjs`, `tests/view/discovery-band.test.mjs`); the pair holds `violates` alone, as before this change.
- `balance.ts`, comment of `insulationCap`: the cap bounds worn clothing and a warm meal together (D-58).
- `rule-picks.ts`, comment of `TAKE_FROM_BACKPACK`: „Rzuć” takes none of the notes (D-306).

No binding sentence changed.

## Comparison of the foundation with the code

- The *Verification* of the entries the change writes or changes: I read the passages that still say "no test holds" or carry a pair; beyond the two above I changed none. For most of them I did not reread the tests; I rest on `review-whole-b-report.md`, which compared the moved clauses with their tests. Checked against the tests myself: D-147, D-195, D-775 (renewal of the tile: still no test), D-770 (no test holds that every tree has such a branch, so its pair stays).
- Binding sentences: not reread entry by entry against the code; the review of the whole change (`review-whole-report.md`) found them to agree.
- Part map: `foundation_check.py` 0 errors; unchanged.
- Settlements to record: the foundation step wrote rows 1–8 and 10–19 to the decision log (row 9 already stood); the code made no further row or projected entry due. This step writes no settlement.
- Choices of the plan and the executors: none newly written. The identifiers of the new kinds bind saved games and stand in the register of `tests/sim/former-names.test.mjs`.
- No new decision number, invariant, glossary entry or environment fact.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `npm run build` | 0 |
| `npx prettier --check` on the two changed `.ts` files | 0 |
| `npx eslint` on the two changed `.ts` files | 0 |

Not run: `npm run typecheck` as its own command and any test file (the code changes are comments only; the build compiled them); `npm test` and the whole gate (forbidden; CI is the gate); `check_instructions.py` (no instruction file changed here); the `progression` measurement (the human's signal); a browser. No check ran longer than 15 minutes.

**Own-work check:** the requirement most likely missed was a tested sentence still left to an agent, the known D-147 one first. The test at `combat-line.test.mjs` asserts the whole example sentence; after the edits the foundation check passes.

The change of this step alters no behaviour a user sees: two comments and two *Verification* fields.

## Other places that state what changed

- Searched `src`, `guidelines`, `.claude/skills` for the cap of clothing ("worn clothing takes/slows/bounds", "cap of clothing"): one more hit, `src/browser/sim/data/branch-effects.ts:80`, which states the shared cap correctly; unchanged.
- Searched the tracked files (without `.the-way`, `foundations/decisions.md`, assets, carried documents) for statements that only an action is opened by a branch, that only a blow or „Odnów” does what the throw or „Wielka odnowa” now does, and that a campfire never leaves its tile: nothing further to change.
- Searched `src`, `guidelines`, `.claude/skills`, `scripts`, `balance` for lists naming „Kopnij”, „Uderz”, „Odnów”, „Wyczuj”, „Otul”: `rule-picks.ts` changed. `.claude/skills/loop2-play/SKILL.md:441` and its twin in `.agents/` name „Uderz”, „Kopnij” and „Odskocz” as cells of „Żywność i walka”; the group of the composed state now holds more cells („Rzuć”, „Kopnij w łapę” among them), but the sentence already named only some of the group (not „Zjedz” or „Iskra”) and says nothing untrue; unchanged.
- The places the executors and reviews named for this step (the *Verification* sentences, `balance.ts`, the register of identifiers, the table of simulation files, the lists of price decisions) stand done.

## Not corrected, already going to the request

From `review-whole-b-report.md`, not part of this step: the last fight of `tests/sim/saved-game-fixture.mjs` is one the game cannot make (and the message of e0a8323b says it can); the D-71 quotation in `tests/sim/warm-meal.test.mjs` also speaks of the wear of clothing, which that case does not assert.

## Reaches beyond the dispatch

`task.md`, `plan.md` (*Foundation entries*, *Choices*), `cycle.md`, the executors' and reviewers' reports; `.the-way/elements/decisions/skill/SKILL.md` and passages of its `template.md`; the files read for the search. Of the executors' reports I read the parts on other places, not each whole.

## Working copies

`.runs/return/` (extract scripts, a composed state, build logs): removed. No worktree. Seen and not mine: directories and logs of earlier agents remain under the worktree's `.runs/` (`executor-1/`, `executor-3/`, `executor-13/`, `executor-20/`, `executor-21/`, `executor-22/`, `executor-21-*.log`, `planner/`, `checks/`, `local-start/`).

## Unread material

`plan.md` beyond *Foundation entries* and *Choices*; the whole of `.the-way/elements/decisions/skill/read.md` and `template.md` (passages only), for an edit of *Verification* alone.

**Searches not found or unclear:** none
