PASS 05729ecab3513fe55709c4f4149da20608cbde6e

# Review of the return step: mapy-z-potrawa, 368d64818..05729ecab

## Critical

none

## Important

none

## Minor

1. **The author's report names one of two parts of D-1292 that settlement row 3 does not give.**
   - Place: `reports/author-return-report.md`, the paragraph under the added pairs. It says "D-1292 also holds one part that row 3 does not give and To do 5 of the task does", the list that binds the entry alone.
   - The entry holds a second such part: "on that map and on those before it a dish leaves the list of a program of the mage or of the craftsman, and stays, uncooked, on that of the cook". Row 3 says only that dishes are cooked on the maps after the meeting map; the rest comes from To do 5 too.
   - Why it matters: the request shows the human what an entry adds to the settlement he accepted. The entry itself is right, agrees with To do 5 and is tested, so the request needs only to name both parts. No commit is needed.
2. **Comments wrapped with a stub line in the middle of a sentence.**
   - Place: `balance/progression.mjs` (the comments of `What partedStocks is given`, `What each map run ... starts from`, `feedOf`, `The candidates a map is measured with`), `balance/stock.mjs` (the head comment, the comment on the fed attempts, the comment on `takes`), and the passage on the fed attempt in both copies of the balance skill.
   - Lines such as "each count cut to" and "map," stand alone. Reading is a little harder; no meaning is lost and Prettier accepts it.

## What was checked and holds

- **D-542.** The changed *Verification* names Zbocze — grań and Las — młodnik, the craftsman and the cook. The new assertion of `tests/sim/archetype-meeting.test.mjs` holds it: with the rows of the order maps moved before Las — głębiej, the test fails on exactly that line. The binding sentence is unchanged. In the data Las — głębiej, with the cook's figure, is row 2 and Las — młodnik row 23.
- **D-466.** The sentence and the list agree with the order of the data (Las — polana II, Las — młodnik, Zbocze — rumowisko), held by `tests/sim/data.test.mjs`. The sentence added to the *Rationale* agrees with the task: question 6 was answered by the adviser and not confirmed by the author.
- **D-1290, D-1291, D-1292.** Each entry agrees with the code and the task. The pairs in the author's report are word for word those of the entries. The mark `the cycle's` is right for D-1290 and D-1291, whose pairs the cycle added, and for D-1292, which goes beyond its row. D-1291 rightly carries no note of an unconfirmed answer, since question 4 was answered by the author of the game. The tests the report names were opened and hold their parts.
- **The table "Parts and their checks"** of the author's report: every named test was opened; none is misnamed.
- **Comments and the skill.** Each new statement was compared with `balance/craftwork.mjs`, `balance/character.mjs`, `balance/extraction-stock.mjs` and `feedOf`: a fed attempt does cook the dishes, only for the maps after the cook's meeting map, and the fill target does count a dish as its ingredients. The two copies of the skill are identical.
- **The one changed line of code** in `balance/` is the sentence printed under the table. It is true, within points 5 and 7 of the task, and changes no number. No other place of the repository repeats the old wording.
- **Search repeated** for "craftsman's thing(s)" in `balance/`, `tests/balance/` and the skill, and for D-542 in `src/`: the places left alone still say what is true.
- **Tests.** No existing expectation was weakened; one assertion was added. No invariant test was changed. No reserved choice, no trust boundary, no operation that cannot be undone, no screenshot among the commits.
- **Walk.** The range changes nothing a player sees, so no walk through the game is due.

## Declined to judge

none

## Checks

| Command or method | Result |
|---|---|
| `node --test tests/sim/archetype-meeting.test.mjs` | exit 0 |
| `node --test tests/sim/kept-out-items.test.mjs` | exit 0 |
| `node --test tests/sim/data.test.mjs` | exit 0 |
| `node --test tests/balance/dishes.test.mjs` | exit 0 |
| `node --test tests/balance/progression-feed.test.mjs` | exit 0 |
| `node --test tests/balance/progression.test.mjs` | exit 0 |
| `node --test tests/balance/fingerprint.test.mjs` in the task's worktree | 19 of 19 pass |
| the same file in the working copy | 18 of 19; the one failure is `esbuild` not found, as the copy had no `node_modules`; no fault of the change |
| Mutation in the working copy: in `dist/browser/sim/data/maps.js` the line `...ORDER_ROWS,` moved before `forestDeep: {`, then `node --test tests/sim/archetype-meeting.test.mjs` | exit 1, on the new assertion `forestDeep` before `forestSaplings` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| Prettier and ESLint on the four changed `.mjs` files | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` through `heavy.py` | 0 functions and files over a threshold |
| `cmp` of the two copies of the balance skill | identical |

The tests ran on the `dist/` already built in the task's worktree; I did not build it again. The range changes no file of `src/`, and the built data hold the present row of the map (9 sticks, layout `forest5`).

Not run: the full gate, which is the CI's. No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-477 whole: D-1292 rests on it and the report states its rewording.
- `guidelines/coding.md`, `guidelines/coding-balance-instrument.md`, `guidelines/testing.md`, whole: the range changes `balance/` and a test, and the handoff names no guideline.
- Passages of `balance/`, `src/browser/sim/data/maps.ts` and `map-defs.ts`, and of the balance skill: to compare the comments with the code.

## Working copies

`.runs/review-return/`, with a worktree of the head commit in `wt`: removed, and `git worktree prune` run. Nothing remains.

## Unread material

none

## Searches not found or unclear

none
