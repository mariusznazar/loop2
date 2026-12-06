PASS 6d63a013c2f890caf35089888bde5c39ba6d428a

# Review of Slice 7 — the saved game of version 19 (task cycle `sciany-drabiny`)

Range `d162ce56..6d63a013` (five commits: `6bcc5d70`, `d13b70af`, `0937a5fc`, `85e37ff7`,
`6d63a013`), `git rev-parse HEAD` = `6d63a013c2f890caf35089888bde5c39ba6d428a`, as given. `.the-way`
stands at the pin `0e88493b`. The commits `85e37ff7` (`foundations/decisions.md`) and `6d63a013`
(`guidelines/coding-saved-game.md`), outside the slice's *Change*, are reviewed with the range.

Blocking findings: 0. Minor: 3. Out of scope: 0 findings (6 lines under *Declined to judge*).

## Findings

### Critical

none

### Important

none

### Minor

**m-1. At the map run's gear, the three entries of another item on „Plecy” are refused by the
height too, so the slot check is not seen alone there.**
`tests/sim/saved-game.test.mjs:4309-4314` (entries of `NOT_A_GEAR`), applied to every gear at
`tests/sim/saved-game.test.mjs:4355-4358`. The document's map run holds 18 pieces with
„nosidło ze skóry” on „Plecy”, so a bandage, a stick or moss on „Plecy” of the map run's gear also
drops the height from 20 to 15, and `plainMapRun` refuses the backpack
(`src/browser/sim/saved-game.ts:1496`) whether or not `gear()` checks the slot
(`src/browser/sim/saved-game.ts:717`). The author says so in `guidelines/testing.md:176` and in its
report. Why it matters little: `gear()` is one function for the four gears, and the three other
gears hold the same entries with nothing else to refuse them; my mutation probe (below,
"fitsSlot skipped on the slot back") turns the case red at „a character's gear with a bandage, which
fits a pocket, on „Plecy””. The entries at the map run's gear would stand on the slot check alone
if they first took the run to the bare height (`nothingOnBack`), as other entries of this slice do.

**m-2. No crafted entry names the new keys missing or holding a bad count, unlike the earlier
version rises.**
`tests/sim/saved-game.test.mjs` `CRAFTED`: earlier rises added entries such as „the map run's
backpack without the club” (`:4868`), „the game minutes by action without „Napraw”” (`:4897`) and
„… with „Napraw” below 0” (`:4899`); this slice adds none for `hideCarrier` in a backpack or the
chest, nor for `drop` in `minutesByAction`. Why it matters little: the load reads both key sets from
the data (`ITEM_IDS`, `src/browser/sim/saved-game.ts:398`; `MINUTE_KINDS`,
`src/browser/sim/run-record.ts:16`) through `fields`, which wants exactly those keys, and
`count`, so the new keys go through the same code the earlier entries exercise; the document of the
current version, loading whole (`tests/sim/saved-game.test.mjs:2128-2140`), pins the exact key sets,
and the sweep reaches both places (`:5795`, `:5798`, `:5800`) for no throw. Nice-to-have coverage,
not a requirement of the slice's *Goal*.

**m-3. No standing test loads back a game state the game itself made with the carrier worn and a
backpack above 15.**
The new refusal (`src/browser/sim/saved-game.ts:1496`) is a new condition of the load, so D-386
("The load of a saved game state admits every game state the game's own functions make") is where
it could go wrong. The author's one-time probe `reports/executor-7-probe-play.mjs` (150 map runs,
75000 states saved and loaded) and my reading of the code agree that no function of the game
overfills a run's backpack: the loot stops at the height (`src/browser/sim/loot.ts:35-44`), a
gathering at it (`src/browser/sim/gathering.ts:89-96`), each recipe uses at least one piece and makes
one (`src/browser/sim/data/items.ts`), the take of a send and of an earning loop is cut by the height
(`src/browser/sim/loop.ts:80-86`), and nothing takes the carrier off „Plecy” (it does not wear,
D-481; only it fits the slot, D-456). D-386's *Verification* leaves the states no test plays to an
agent's comparison, so this is no gap in a binding sentence; a case in
„a game state the simulation made loads back from its saved document” with the carrier worn and a
full backpack would hold it for later changes.

## What I checked and found right

- **Code.** `SAVED_GAME_VERSION` is 19 with its sentence in the comment
  (`src/browser/sim/saved-game.ts:125-129`); `plainMapRun` computes the height with `backpackCap` from
  the run character's traits and gear and refuses a counted backpack above it, for the manual map run
  and an earning loop's (`:1495-1497`, called at `:1646` and `:1706`); the combat result's backpack and
  what the character entered with are checked against `backpackCap(character)` (`:1582`, `:1632`).
  The slot, the item and the action come from the data with no code (`gearSlots()`, `ITEM_IDS`,
  `MINUTE_KINDS`). `src/browser/sim/previous-programs.ts` is unchanged. Hostile input at the new check:
  every count is a safe integer from 0 before it is summed, so the sum is finite and the comparison
  cannot throw.
- **Tests against the *Goal*.** The document of version 18 is kept and refused as version in
  „the document of version 18 is refused as version, whatever its game holds”
  (`tests/sim/saved-game.test.mjs:2688-2711`), also with no manual map run and with the content of
  version 19, and its game under the current version is refused as shape. The document of version 19
  holds „nosidło ze skóry” on „Plecy” of Ala, of her map run and of its combat's result, 18 pieces in
  the run's backpack, one carrier in the chest and 3 minutes of „Wyrzuć”, with sums I recomputed
  (backpack 10 + 8 = 18; 42 + 3 minutes in place of 45, summing to 212), and loads whole
  (`:2128-2140`, `:2147-2165`, `:2713-2733`). Crafted entries: the carrier in a pocket and on the head,
  a bandage, a stick and moss on „Plecy”, „Plecy” missing, at four gears; the run's backpack at 21 and
  16, the earning loop's at 16 and 21, the combat result's at 16 and 21, what it entered with above 15
  and above 20; edges loading at 20 and 15 at each place. The quotation of D-456 is its current binding
  sentence (`:5188`), and `foundation_check.py` reports nothing in this file. The sweep asserts it
  reaches the nine new places (`:5788-5806`).
- **Written first, failing.** At `6bcc5d70` (tests only) the file ran 27 pass, 40 fail, as the author
  says; at the head 67 pass.
- **Mutation probe of the built load** (`reports/review-7-probe-mutations.mjs`, log
  `reports/review-7-probe-mutations.log`): each of four mutations turns the file red — the height
  refusal removed (red at „the map run's backpack of 21 pieces, above its height with „nosidło ze
  skóry” on „Plecy””), the height taken from the carrying capacity alone (26 cases red, the document
  of the current version among them), the slot check skipped on „Plecy” (red at „a character's gear
  with a bandage, which fits a pocket, on „Plecy””), and the carrier admitted in any slot (red at
  „a character's gear with „nosidło ze skóry”, which fits „Plecy” alone, in a pocket”).
- **Changed tests.** Each changed expectation has its cause in the version rise or the raised height:
  entries about the carrying capacity first take the run to the bare height (`nothingOnBack`,
  `:2951-2963`), so they still test 15; the 16-piece combat-result entry now counts its club beside
  the club piece, so it is refused by the height rather than by the piece count — a repair that
  strengthens it. No assertion is weakened.
- **`guidelines/testing.md:176-177`.** The row of `saved-game.ts` gains „od wersji 19 także przypadek
  „the document of version 18 is refused as version, whatever its game holds”” after the case of
  version 17, and names the crafted entries of „Plecy” and of the height by their names in the test,
  which I matched against the test. The row of `previous-programs.ts` says „po dokumencie każdej wersji
  od 1 do 19, a 19 jest bieżącą”.
- **`guidelines/coding-saved-game.md:120`, `:128`** (`6d63a013`). The new sentence says what the code
  does: the height from `backpackCap`, not exceeded by the run's backpack in a manual run or an
  earning loop's, the combat result's backpack or what the character entered with, else `shape`. It
  stands under the rule that already cites D-206, D-213 and D-369 and takes no new decision; compared
  with `.the-way/product-guidelines/template.md`, it is how to apply the rule and lists no state.
- **`foundations/decisions.md`** (`85e37ff7`). Only *Verification* fields change. I checked the new
  "held" clauses against the tests: D-64 (`tests/sim/traits.test.mjs:138-162`,
  `tests/sim/trip.test.mjs:803-850`, `tests/sim/loot.test.mjs:172-180`,
  `tests/sim/judging.test.mjs:326-346`, and the load in this slice), D-456 and D-455
  (`tests/sim/data.test.mjs:1155-1218`, `tests/sim/gear-state.test.mjs:104-108`, and this slice's
  crafted entries), D-479 (`tests/sim/data.test.mjs:1424-1440`), D-481 and D-121
  (`tests/sim/data.test.mjs:1173-1195`), D-439 (`tests/sim/judging.test.mjs:326-346`). Each held part
  has its test; the pairs left stand for parts no test holds. No binding sentence changed.
- **Other places.** No reserved choice is taken, no screenshot file is among the commits, the
  changed files keep LF, Prettier and ESLint pass on the two code files.
- **The author's own-work check** names the right weak spots (a crafted entry refused by another check
  than its name gives; D-386 against the new refusal), and its mask probe would catch the first; my
  probe agrees with it. **The walk** judges rightly that the slice alters which saves load and no
  screen; its cases follow from the *Goal*, and its unchecked cases give reasons.

## Declined to judge

- Review 6's M-2, the combat result's backpack checked against the run's height and not against the
  gear the combat ended with — outside this slice by its handoff; the code at
  `src/browser/sim/saved-game.ts:1582` is as before.
- The run character's carrying capacity is read from the document with no comparison to the data
  (`src/browser/sim/saved-game.ts:417-420`), so a crafted document can raise the height it is checked
  against — present on the base, and D-64's *Verification* has tests with a capacity other than 15, so
  whether the load should compare it is a question beyond this slice.
- Four entries of `CRAFTED` about „Załóż”, „Wytwórz” and „Opatrz” (`tests/sim/saved-game.test.mjs:4245-4272`)
  set `gather` so that the counts do not sum to the game minute, so the sum would refuse them whatever
  the checked count does — present on the base, as the author reports; not changed by this slice.
- `tests/sim/team.test.mjs` failing one case for a gear without `back` — the author reports the same
  failure on the base; not in this slice's files.
- The row of `previous-programs.ts` in `guidelines/testing.md:177` names version 19, which
  `tests/sim/previous-programs.test.mjs` reaches only with Slice 8, as the plan gives; the five files
  left failing are Slice 8's by the plan.
- D-188 left unchanged by `85e37ff7`, which the author judges still true — the lines under the scene
  and the views belong to Slices 19 to 21.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game.test.mjs` (reviewed worktree, head) | 0 | 67 pass, 0 fail |
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 | 5 pass |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 | 4 tests OK |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 9 errors, the same as the author names: quotations in `progression.test.mjs:577`, `:604` (D-468), `data.test.mjs:460` (D-438), `pieces-transfer.test.mjs:466` (D-439), `end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158` (D-188); none in a file of this range |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 120 info |
| `node node_modules/prettier/bin/prettier.cjs --check src/browser/sim/saved-game.ts tests/sim/saved-game.test.mjs` | 0 | formatted |
| `node node_modules/eslint/bin/eslint.js src/browser/sim/saved-game.ts tests/sim/saved-game.test.mjs` | 0 | no report |
| In a worktree of `6bcc5d70`: `npm run build`, then `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0, 1 | 27 pass, 40 fail (`reports/review-7-at-6bcc5d70.log`) |
| In a worktree of the head: `npm run build`, then `node .runs/review-7/probe-mutations.mjs <worktree> <log>` (kept as `reports/review-7-probe-mutations.mjs`, run as `node reports/review-7-probe-mutations.mjs <worktree root> <log path>` after `npm run build` there) | 0, 0 | four mutations, each exit 1 of the test file; log `reports/review-7-probe-mutations.log` |

Not run: the full gate, by the handoff; StrykerJS on `src/browser/sim/saved-game.ts`, which
`guidelines/testing.md` (Mutation testing) gives the reviewer — a run over that file of about 2000
lines would take far longer than this review allows, and the four hand mutations above stand for the
lines this slice changed; the check is unverified for the rest of the file. No check ran longer than
15 minutes (the probe ran 2.5 minutes, 22:05 to 22:07).

## Reaches beyond the dispatch

- `src/browser/sim/saved-game.ts` around `gear`, `pieceList`, `combatResult`, `plainMapRun`, `record`,
  `traits`: the code the change touches.
- `src/browser/sim/character.ts:26-82`, `src/browser/sim/loot.ts`, `src/browser/sim/loop.ts:60-104`,
  searches of `backpackCap` in `src/browser/`, the recipes in `src/browser/sim/data/items.ts`,
  `src/browser/sim/run-record.ts:16`: whether the game can make a state the new refusal discards
  (D-386).
- `tests/sim/data.test.mjs:1155-1218`, `:1378-1447`, and searches of `hideCarrier` in `tests/`: to
  judge the *Verification* clauses of `85e37ff7`.
- `.the-way/product-guidelines/template.md`: the guideline changes.
- `scripts/test-node-file.mjs`, `package.json`: how to run one file after a build in my worktree.
- The computer's rule files `scripts.md` and `git.md`, before the probe and the worktree.

## Working copies

- `.runs/review-7/` held the saved diffs, the probe, its logs and a worktree `.runs/review-7/head`
  (detached, first at `6d63a013`, then `6bcc5d70`, then back), with `node_modules` linked to the
  reviewed worktree's by a junction. The junction was removed first (`rmdir`), the worktree with
  `git worktree remove --force`, then `git worktree prune`, and the directory `.runs/review-7/` was
  removed whole. The reviewed worktree, its index and branch were not changed; its `dist/` was rebuilt
  by `npm test`, the product's own output.
- Kept beside this report: `review-7-probe-mutations.mjs`, `review-7-probe-mutations.log`,
  `review-7-at-6bcc5d70.log`.
- No file was put into the session's scratch directory or the system's temporary directory.

## Unread material

none. The ranges of `tests/sim/saved-game.test.mjs` the *Read* names were read at their current
places (the file grew by about 190 lines above them: `:1-190`, `:1038-1062`, `:1513-1542`,
`:5168-5212`) besides the whole diff of the file; `guidelines/coding.md`,
`guidelines/coding-saved-game.md` and `guidelines/testing.md` were read whole; D-206, D-213, D-386,
D-64, D-456, D-484 and the invariants save-version and previous-save-programs-reader and the part-map
section simulation were read whole at the ranges the handoff gives.

## Searches not found or unclear

- The plan's *Goal* asks for „a run's backpack above its height” refused; before this slice the load
  had no such check on the counted backpack, and the slice adds it (`d13b70af`). I read the phrase as
  the author did.
