PASS b9bc2d964eba5f7581e54edffaacaa31e1a83e36

# Review of correction 1 (the human's remarks on request #212)

Range: base `a25a672d04e6e0002fc660f0b896fc52536ea2b4`, head `b9bc2d964eba5f7581e54edffaacaa31e1a83e36` (one commit, `b9bc2d96`). `git rev-parse HEAD` in the worktree gave the head; `git -C .the-way rev-parse HEAD` gave `c81d2fa3…`, the commit the gitlink records. Method: `.the-way/task-cycle/review/SKILL.md` with `fix.md`; the remarks (`reports/correction-1-remarks.md`) stand in place of a findings file, and the clashes of remark 2 are M1 to M5 of `reports/correction-1-reading-report.md`.

Counts: blocking 0, Minor 2, out of scope 0.

## Findings

### Critical

none

### Important

none

### Minor

**m1 — D-379 *Rejected* gives a false cost for "a bigger step for each rank of „Długi krok” in place of fewer ranks", and leaves out the way the correction itself offers the human.**
Place: `foundations/decisions.md:8069` (D-379 *Rejected*): „a bigger step for each rank of „Długi krok” in place of fewer ranks — no cost to the product known”.
Why it is wrong: keeping three ranks with a bigger step does not remove the dead rank. With −3 a rank a step of 5 minutes goes 5 → 2 → 1 → 1 (the floor of D-374), so the third rank still gives nothing on every map with a step of 5 minutes (`src/browser/sim/data/maps.ts`: every map but Zbocze and Zbocze — grań, `:548` and `:576`, has `stepMinutes: 5`). The correction's own report rejects this way for exactly that reason („Bigger step alone, three ranks — the third still gives nothing on a 5-minute map”). „no cost to the product known” tells a later reader that the way is free, while it brings back the fault remark 3 asked to remove. Also missing from *Rejected*: two ranks of −3 minutes at 1 and 2 points, which keeps 8 → 2 on the 8-minute maps; the request's description is to name it as the way to take if the human wants those maps kept, so the entry and the description would disagree on what was weighed.
Why Minor: it is reasoning, not a binding sentence; the code and the binding numbers agree („Długi krok” −2 minutes, prices 1, 2; `src/browser/sim/data/skills.ts:367`).
Fix: „— the third rank still gives nothing on a map whose step takes 5 minutes”, and one more item for two ranks of −3 at 1 and 2 with its cost (it changes the step as well as the ranks).

**m2 — The header comment of `tests/sim/shield.test.mjs` is wrapped short.**
Place: `tests/sim/shield.test.mjs:2`–`:5`: the line „// its piece, and breaks at” ends far before the width, and the sentence goes on in the old line „// its blows, leaving its slot…”. Polish only; the words are right.

## Each remark: made or not

1. New effects seen only in tests — let through: asks for nothing; nothing done. Made (nothing to do).
2. Clashes M1 to M5 fixed — made:
   - M1: D-440 *Rationale* (`foundations/decisions.md:13932`) now accepts that a purchase of „Parowanie” or „Podcięcie” can make the character do worse than the judging that stays; binding sentences of D-440 unchanged. Checked against `combat.ts:183`–`:186` (`weakenedAfter` replaces the waiting reduction) and the weakening of 2 a rank below the dodge of 5.
   - M2: D-441 *Rationale* (`:13986`) accepts that a raise of the stored form's version leaves the former values in the storage, and the clause on the storage not growing now speaks of the same version; D-206 *Verification* (`:3920`–`:3924`) narrows to the current version. No binding sentence of D-441 or D-206 changed (compared by word diff).
   - M3: D-438 *Rationale* (`:6290`) reads „buys almost everything its reference program needs”.
   - M4: D-481 *Verification* (`:14257`–`:14258`) says „after any waiting reduction”; the comments at `src/browser/sim/combat.ts:131`–`:133` („after the pending reduction”) and `src/browser/sim/worn.ts:65`–`:66` follow.
   - M5: D-287 *Rationale* (`:11864`) reads „takes the change as any purchase or take-back gives it”.
3. Both faults — made:
   - „Długi krok”: costs `[1, 2]` (`skills.ts:367`); the tree of „Eksploracja” costs 3 + 3 + 3 + 1 = 10 against 7 points from its seven thresholds (D-495), 70 %, within „about two thirds” (D-493); the second rank reaches the floor on a 5-minute step (5 → 3 → 1), so no rank is dead there. A price changed (the second rank 1 → 2), and the full `progression` measurement ran (`reports/correction-1-progression.md`: 29 maps „Can be solved” yes, 28 „Harder than the opener” yes, „29 maps checked, none failed”). The saved-game load refuses a rank above the prices whole (`src/browser/sim/saved-game.ts:493`), so a document with a third rank is refused; version 22 is only on this branch (`main` holds `SAVED_GAME_VERSION = 21`, merge base `aaa97ac4` = `main`), so no deployed save holds one. "Say in the description what you changed and why": the Polish text stands at the end of `reports/correction-1-report.md`; request #212 still shows head `a25a672d` and the old text, so the description is the cycle's step after this review, not yet done.
   - The bite: `src/browser/view/combat-line.ts:103`–`:106` writes „{Stworzenie} gryzie: cios zablokowany” for a strike of 0 damage; D-147 has the new paragraph (`:7436`), its *Verification* and *Rationale*; held by `tests/view/combat-line.test.mjs:438` (wolf, bear, and a blow of 1 still „−1”).
4. Findings outside the scope 3 to 6 — made: D-144's shield sentence (`:7275`) „taken after any waiting reduction”, its *Verification* and *Rationale*, every test quotation, and a new case `tests/sim/shield.test.mjs:84` (Podcięcie and a shield of 2: 5, then 3); the D-59 line of `tests/sim/deeper-branches.test.mjs:274` quotes the satiety cap; `src/browser/view/character-entry.ts:40` and `:46` cite D-409, whose sentence says a purchase and a take-back catch up no time; „Naprawa” listed in D-199 (`:7864`, *Verification* `:7882`) and D-416 (`:4862`), held by `tests/view/character-skills.test.mjs:368` and `tests/view/knowledge-lines.test.mjs:233`.
5. Minor finding 3 — made: `tests/sim/cheaper-spells.test.mjs:222` buys „Tańsza zawierucha” through `buyBranch` with „Zawierucha” unbought (price stays 30), then buys „Zawierucha” (25); the title now says what the test holds. D-494 *Verification* names it, and the pair of examples that stood for the untested part is gone, as the test now holds that part.

## Review of the diff (section 2)

- Code passing a test without meeting the requirement: none found. `creatureTurnWords` branches on `damage === 0` alone, which is the requirement (no cause is in the record of a turn); no value of a test input is written into product code.
- Changed invariant test: `action-duration-minimum`, `tests/sim/skills.test.mjs:315`–`:342`. With two ranks a 5-minute step lands exactly on 1 and no longer reaches the floor, so the fixture writes `stepMinutes: 3` on its tiles (3 − 4 held at 1). Reason on the side of the data, named in the comment; the mutation probe below shows it still fails without the floor.
- Lost coverage checked: the comment of `tests/view/knowledge-lines.test.mjs:178` no longer claims the floor in Wiedza's line of steps; the floor of the preview stays held by `tests/view/character-skills.test.mjs:175`–`:181` with a made-up preview (D-199 *Verification*: „the value taken after the floor of the data”).
- Trust boundary (the load): the generic refusal „a rank above the branch's prices” (`tests/sim/saved-game.test.mjs`, case with „Pełna garść”) covers a third rank of „Długi krok” with the new data; no new branch of the load.
- Guidelines: Prettier and ESLint pass on the 15 changed code and test files; no file grows past the size rule in the changed lines (`creatureTurnWords` gains three lines); no content identifier written in view code; test expectations written out from the foundation (D-144, D-147, D-379, D-494, D-498).
- The author's own-work check ("no rank bought for nothing" beyond „Długi krok”) fits the weakest place; its finding — the third rank of „Szybki posiłek” gives nothing on a mushroom of 3 minutes — agrees with the data (`src/browser/sim/data/items.ts:304`) and with D-374's new *Rationale*.
- The author's walk: its judgment that the change alters what a player sees (the tile of „Długi krok”, Wiedza, the blocked bite) agrees with the diff; cases follow the remarks.
- No screenshot file in the range.

## Declined to judge

- The third rank of „Szybki posiłek” giving nothing on a mushroom: remark 3 names „Długi krok” alone; the return step chose not to write a general rule.
- Whether losing 4 → 2 minutes on the 8-minute maps (Zbocze, Zbocze — grań and their rungs) is acceptable: a cost the author puts before the human, with the alternative; the human's choice.
- D-206's trigger („looked at again when … players other than the game's author hold saved game states”), a note of the reading, not one of M1 to M5.
- Whether the full measurement was taken on exactly the head's data: taken from the report and its file, not rerun (7.5 minutes; the cycle's run).

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` vs `git ls-files --stage -- .the-way` | head as given; `c81d2fa3` both |
| `git diff a25a672d..b9bc2d96` (code, tests, guidelines) and `--word-diff` of `foundations/decisions.md` | read whole |
| `node --test` of 13 files (the 10 changed, plus `tests/sim/tiers.test.mjs`, `tests/sim/saved-game.test.mjs`, `tests/view/combat-line-spells.test.mjs`) on the worktree's `dist/` (built 01:36 after the last source change 01:14, and holding „cios zablokowany”) | exit 0, 195 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn, 132 info |
| `npx prettier --check` and `npx eslint` on the 15 changed code and test files | exit 0, exit 0 |
| Mutation probes, `reports/correction-1-review-mutations.sh` (output `reports/correction-1-review-mutations.txt`), each built and run in a worktree of the head: blow of 0 written „−0” → `combat-line.test.mjs` | exit 1, the new case fails |
| — „cios zablokowany” for every blow → `combat-line.test.mjs` | exit 1, five cases fail |
| — shield takes nothing off a blow a weakening lowered → `shield.test.mjs` | exit 1, the new Podcięcie case fails |
| — no floor of one minute → `skills.test.mjs` | exit 1, the changed invariant test fails |
| — „Długi krok” costs `[1, 1, 2]` again → `knowledge-lines.test.mjs` | exit 1, two cases fail |
| StrykerJS, `node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "src/browser/sim/data/skills.ts:360-375,src/browser/sim/combat.ts:150-172"` (01:42:50–01:45:52, 3 min, 4 runner processes; output `reports/correction-1-review-stryker.txt`) | exit 0; 30 mutants, 26 killed, 4 survived, all in lines the correction did not change: `combat.ts:159` (three mutants of `Math.min(pendingReduction, strikeDamage) > 0`) and `combat.ts:166` (`pendingDodge: true` after a strike). Classified equivalent: a dodge always sets a reduction of 5 or more and every strike is above 0, so the comparison is always true where `pendingDodge` holds; after a strike the reduction is 0, so a stale `pendingDodge` counts no practice, and a weakening or a dodge sets it anew. No mutant was reported for the data lines. |

Not run: the product's gate (`npm test`), held back by the cycle's rules; the full `progression` measurement (the cycle's, its result read from `reports/correction-1-progression.md`). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-409 (sentence) and D-493, D-495 (whole): cited by the changed comments and needed for the share of the tree.
- `foundations/invariants.md`, entry `action-duration-minimum`: its test changed.
- `src/browser/sim/combat.ts:125`–`:215`, `src/browser/sim/skills.ts:160`–`:180`, `src/browser/sim/data/maps.ts` (`stepMinutes`), `src/browser/sim/data/items.ts:304`, `src/browser/sim/data/skills.ts` (gale branches), `src/browser/sim/saved-game.ts:142`, `:493` and `main`'s `SAVED_GAME_VERSION`: to check the claims.
- `tests/sim/saved-game.test.mjs:4000`–`:4045`: the refusal of a rank above the prices.
- `gh pr view 212`: whether the description already says what changed.

## Working copies

- `.runs/review-correction-1/` held a detached worktree of the head (`wt/`, its `node_modules` a junction to the task worktree's), the probe script, its outputs and the Stryker output. The junction was removed with `rmdir` first, the worktree with `git worktree remove --force`, then `git worktree prune`, then the directory with `rm -rf` by its full path. Kept in `reports/`: `correction-1-review-mutations.sh`, `correction-1-review-mutations.txt`, `correction-1-review-stryker.txt`. Remainder: none. The reviewed worktree has no change (`git status` clean).

## Unread material

- `guidelines/testing.md`: read whole except lines 166 to 234, rows of the table of trust boundaries of the account server, which this change does not reach.
- The other guideline files and the thirteen entries the handoff names: read whole.

## Searches not found or unclear

none
