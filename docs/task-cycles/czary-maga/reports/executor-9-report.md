# Report — executor of slice 9 (Wyczuj and Odnów) of the task `czary-maga`

**Status:** done with concerns

The one concern: `src/browser/sim/run.ts` now stands at 798 of the 800 lines of code the size rule allows (D-425). The handoff said the base stood at 768. Measured on the base `e5693ae0`, it stood at 782, because slice 8 had already added lines. A later slice that adds more than 2 lines to `run.ts` needs to move code out of it first.

## Commits (on base `e5693ae0b324924c4a8ce99947238483e6bacdf0`, branch `task/czary-maga`)

- `6f03ce82` test: the test of Wyczuj and Odnów at their landing, written first and failing (+ the Stryker entry)
- `5a583e24` feat: Wyczuj and Odnów take effect (spells.ts, wear.ts, run.ts, understanding.ts; one more guard case in the test)

## Files changed (added / removed lines)

| File | + | − |
|---|---|---|
| `tests/sim/sense-renew.test.mjs` (new) | 350 | 0 |
| `stryker.config.json` (reach, as the handoff allows) | 1 | 0 |
| `src/browser/sim/spells.ts` | 88 | 1 |
| `src/browser/sim/understanding.ts` | 25 | 13 |
| `src/browser/sim/run.ts` | 20 | 2 |
| `src/browser/sim/wear.ts` | 10 | 1 |

## What was made

- `spells.ts` `sensed(tiles, character, resource, radius, minute)`. It takes the unrevealed tiles within `radius` steps (`hexDistance`) of the character's tile that hold some of the resource (`stock > 0`, as `walkTarget` reads "lies"); the character's own tile counts, at 0 steps. It sorts them by steps, and ties by their place in the list of the map's tiles. It takes the first `ACTIONS.sense.spell.tiles` + the rank bonus of `senseTiles`. It returns the tiles with those marked as revealed, and one `tileRevealed` event per revealed tile, in the order of the list.
- `spells.ts` `renewed(character, item)`. It returns the character with the piece in the main hand made less worn by `ACTIONS.renew.spell.blows` + the rank bonus of `renewBlows`, never below 0. Every other field stays as it was. It returns null where the main hand does not hold `item`, holds no piece, or the piece has lost no blow. So the stick, which is counted in pieces and has no piece in the hand, is never renewed.
- `wear.ts` `lessWorn(piece, blows)`, the helper that gives back wear on a piece. `repairedPiece` now calls it too; its behaviour is unchanged, and `piece-wear` and `weapon-wear` pass.
- `run.ts` gained only calls:
  - `landUse` has a case `renew` that calls `renewed`. The existing `finishUse` pays the 15 energy and the existing check `used !== landed` gives the practice, both only where the spell takes hold.
  - `minuteBeforePick` has a branch `sense`. Where the energy still reaches the price, it calls `sensed` with `senseRadius(skills)`, then pays the price whatever was found (`paidNatureEnergy`), and gives one practice only where a tile was revealed.
  - The branch `explore` is unchanged, so the invariant `exploring-reveal` stands as it is.
- `understanding.ts` has a helper `tileHoldings`, now shared by `explore` and a new case `sense` of `happened`. A landing „Wyczuj” adds the items lying on the tiles it revealed (`tileHolds`), and no revealing event `explored`.

## Checks (command → exit code)

- `npm run build` → 0, before both runs of the test
- `node scripts/test-node-file.mjs tests/sim/sense-renew.test.mjs`
  - written first, before the code → **1**: 8 failed at their assertions and 1 passed. The one that passed is „Odnów — Patyk”, a guard against renewing the stick, which held before the code too. Output: `.runs/task-cycles/czary-maga/reports/executor-9-first-run.txt`.
  - after the code → 0 (10 pass). The tenth case, „Odnów — Tłuk” with a club that has lost no blow, was added with the code; it guards a behaviour that held before as well.
- `node scripts/test-node-file.mjs tests/sim/piece-wear.test.mjs` → 0 (8 pass)
- `node scripts/test-node-file.mjs tests/sim/weapon-wear.test.mjs` → 0 (12 pass)
- `node scripts/test-node-file.mjs tests/sim/discovery.test.mjs` → 0 (52 pass)
- Beyond *Checks*, tests of the code touched:
  - `tests/sim/spells-discovery.test.mjs` → 0
  - `tests/sim/spells-actions.test.mjs` → 0
  - `tests/sim/otulina.test.mjs` → 0
- `python -B scripts/test.py tests/invariants/test_exploring_reveal.py` → 0
- `python -B scripts/test.py tests/invariants/test_minute_span_split.py` → 0
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py`
  - first run → **1**: `src/browser/sim/run.ts:965: File has too many lines (801)`
  - after `run.ts` was made shorter (`renewed` returns the whole character; the payment written in 2 lines in place of 4) → 0
- `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` → 0, both after the Stryker entry and at the end
- `npm run typecheck` → 0
- `python -B .the-way/elements/common/foundation_check.py` → 0 (0 errors), run after `git add` of every file
- `npx eslint` on the 5 changed source and test files → 0
- `npx prettier --check` on them and `stryker.config.json` → 0
- Not run, as the handoff says: the full gate (`npm test`). No test failed, so nothing was measured on the base.

## Own-work check

- **The requirement I judged weakest:** the whole path through the program, which the test does not cover because it sets the current activity by hand. The *To do* passages 6 and 7 ask that the program picks „Wyczuj — {rzecz}” and „Odnów — {rzecz}”, that each lasts its 5 or 10 minutes, and that each pays and practises at its landing, not at its start.
- **The check:** the probe `.runs/task-cycles/czary-maga/reports/executor-9-probe.mjs`. It was run from `.runs/executor-9/`, so its import paths point two directories up. Its output is in `executor-9-probe.out`.
- **What it showed:**
  - „Wyczuj — Mech” picked at minute 0: the energy stood at 50.5 to 52 through minute 4 and fell to 42.5 at the landing in minute 5, which revealed the one tile with moss and gave practice 1. The next cast found only an unrevealed tile without moss: at minute 10 it paid 10 (44.5 → 35) and revealed nothing, and the practice stayed at 1.
  - „Odnów — Tłuk” on a club with wear 9: wear 5 at minute 10, 1 at minute 20 and 0 at minute 30, 15 energy each time and practice 3. After that the rule is refused and the character waits.

## Walk through the running product

The slice changes what a player sees: a program with „Wyczuj”/„Odnów” now reveals tiles, wears the club down less and spends energy.

- **Where:** `npm run local`, `https://127.0.0.1:57857`, Playwright CLI 0.1.22, Chromium, Windows 11, 1280×720. A made-up account `agent9@example.test`, and a state composed by the simulation's own functions as `.claude/skills/loop2-play/SKILL.md` gives: the whole Understanding, a mage „Agent” with a club piece of wear 9 in the main hand. The document was checked with `loadSavedGame` first.

| Case | By what | Verdict |
|---|---|---|
| „Odnów — Tłuk” renews the club in the hand by 4 at each landing, never below 0, then is refused | Skraj lasu, the gear line read in page text through minute 32; the rule row at minute 80 | pass: „Tłuk — 11 z 20 ciosów” at the start, 15 after minute 10, 19 after 20, 20 after 30; the rule reads „nic do naprawy”, „Wykonano 3×”; practice „Rzucanie czaru Odnowa +3” |
| 15 energy at each landing of „Odnów” | „Energia natury” in page text | pass: 100 → 85 at minute 10; then falls only at the landings |
| „Wyczuj — Mech” on a map without moss (Skraj lasu) takes 10 energy, reveals nothing, gives no practice | page text through minute 80 | pass: 8 landings, the energy fell to 3 and the rule then reads „brak energii natury: 3 z 10”; no practice of „Wyczucie” in the line of practice |
| „Wyczuj — Mech” on Las reveals tiles holding moss within 2 steps, with one practice each | Las, page text at minute 32, then the table under „Teren” | pass: practice „Rzucanie czaru Wyczucie +6”. All 7 revealed rows hold moss; each lies 2 steps or less from the character's tile (1, 1), by hand from the offset coordinates. The character's own tile is not listed, which fits its holding no moss |
| side observation | the rule rows | see below |

**What I did not check:**
- „Szersze wyczucie”, „Dalsze wyczucie” and „Głębsza odnowa” in the browser: the ranks would need a composed purchase; the unit test covers them.
- The phone layout, and the console: no view code changed.
- No screenshot was taken or shown. This slice changes no screen code, so `ui_check.md` does not apply.

**Side observations, outside the scope of this slice, not corrected:**
- The rule row of the copy reads „Wyczuj”, without its target „— Mech”, in the list of rules and in the chronicle. Whether naming the target in those rows belongs to a later slice of the plan I did not check.
- On Skraj lasu, which has no moss, a rule „Zawsze → Wyczuj — Mech” runs the energy down to 3 for nothing. That is the weak point D-25 accepts.

## Reach beyond the handoff

- `stryker.config.json`: the new test file in `tap.testFiles`, after `saved-game-spells`, as the handoff allows.
- Read beyond the handoff, to find what to build on (no change to them):
  - `src/browser/sim/program.ts` (`senseRadius`, `natureEnergyCost`, `renewRefusal`, `repaired`, `walkTarget`, the refusal of `sense`)
  - `data/actions.ts` and `data/skills.ts` (the numbers of the spells and their branches)
  - `body.ts` (energy payment; it imports `spells.ts`)
  - `skills.ts` (`skillBonus`), `pieces.ts`, `types.ts` (`Tile`, `Action`), `data/maps.ts`, `data/revelations.ts`
  - D-379 (the effects of the branches, which the test quotes)
  - `tests/sim/otulina.test.mjs`, `piece-wear.test.mjs` and `discovery.test.mjs` (as patterns for the test)
  - `.claude/skills/loop2-play/SKILL.md` and `.the-way/task-cycle/change/walkthrough.md`, for the walk; `ui_check.md` (start)

## Working copies

- `.runs/executor-9/` of the worktree: logs, the probe, a line counter, a copy of the base `run.ts`. Removed by its full path.
- What the report needs is kept in `reports/`: `executor-9-first-run.txt`, `executor-9-probe.mjs`, `executor-9-probe.out`.
- `.playwright-cli/` (the composed state, the scripts of the walk, the start's log): removed. The browser was closed and `npm run local:stop` stopped 1 start. The database the start made under `.runs/local-start/` stays, as the play skill gives: it is no leftover.
- No git worktree was made.

**Unread material:** `guidelines/testing.md`, read whole in two parts. The plan's ranges for D-25 and the other decisions differ from the handoff's; I read each entry whole at the handoff's current range. Nothing else unread.

**Searches not found or unclear:**
- Whether "the discoveries of exploring" (D-25, the plan's *Goal*) include the revealing event `explored`. I read them as the items of the revealed tiles only (the plan's dash says „the items lying on them enter the Understanding”). See choice 3.
- Whether "the thing lies" on a tile means a key in its stock or more than 0 pieces. Settled as more than 0, as `walkTarget` reads it; see choice 2.

## Choices (the way rejected, and the cost if wrong)

1. **The radius and the price of „Wyczuj” come from `run.ts`; `spells.ts` does not import them.**
   - Why: `program.ts` (`senseRadius`, `natureEnergyCost`) and `body.ts` (`paidNatureEnergy`) both import `spells.ts`, and an import back would be circular.
   - Rejected: importing them into `spells.ts` (a cycle), or writing the formula again there (two copies that can drift apart).
   - Cost if wrong: `sensed` trusts the radius its caller passes; the test reaches it through `stepMinute`, so a wrong radius fails the test.
2. **"Lies on" means `stock[resource] > 0`, the reading of `walkTarget`.**
   - Rejected: a key present in the stock.
   - Cost if wrong: an unrevealed tile with the key at 0 pieces would not be revealed. Today such a tile does not happen: stock is taken only from revealed tiles, and the world renews it.
3. **A landing „Wyczuj” gives the items of the tiles it revealed, and not the event `explored`.**
   - Rejected: treating it as an exploration. That brings nothing more today, since „Wyczuj” is itself brought by the first finished exploration, but it would make one spell an exploration in the eyes of D-121.
   - Cost if wrong: one revelation added to one case in `understanding.ts`.
4. **„Wyczuj” whose energy no longer reaches the price at the landing changes nothing and pays nothing, as `finishUse` does for every spell.** This cannot happen in play: the energy only rises outside combat, and an attack cuts the current activity short.
5. **`renewed` works only on a piece in the main hand.** A kind counted in pieces, the stick, is never renewed, whatever its count. I added no separate check of the mark of repair: the editor's targets keep that out.
   - Cost if wrong: a later kind counted in pieces that carries the mark of repair would pass the refusal (`renewRefusal` reads its count) and then take no hold at the landing, again and again. The rule would then never be refused while doing nothing.
6. **Revealed tiles give their events in the order of the list, as an exploring does,** not nearest first.

## Problems as observed

- `run.ts` at 798 of 800 lines of code, measured with ESLint `max-lines` with the options of the size rule (782 on the base). See the status.
- None other.

## Adaptation of the plan to the code

- `senseRadius` already stood in `program.ts` (slice 7), so `run.ts` imports it from there instead of the plan's picture.
- The handoff's count of 768 code lines in `run.ts` was stale: it was 782 on the base.
