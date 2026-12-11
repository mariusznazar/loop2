Status: done

# Return step of correction 1

Range `a25a672d04e6e0002fc660f0b896fc52536ea2b4..b9bc2d96`, head `b9bc2d964eba5f7581e54edffaacaa31e1a83e36` on `task/specjalizacja-w-drzewach`. No commit and no file changed: what the correction wrote and what its code touched matches the code.

## Settlements written, and where each went

- Decisions: none.
- Invariants: none.
- Glossary terms: none.
- Environment facts: none.
- Part map: none (the correction adds, moves and removes no file).
- Rows of *Settlements to record* or projected entries the correction left unwritten: none.
- Choices of the correction that bind after the merge: none left unwritten. The words of a blocked bite stand in D-147, the two ranks of „Długi krok” in D-379, the order of the shield in D-144 and D-481.

## What was compared

- D-144, D-147, D-199, D-206, D-287, D-374, D-379, D-416, D-438, D-440, D-441, D-481, D-494, each whole, with: the order of reductions in `combat.ts` and `worn.ts`; `creatureTurnWords` in `combat-line.ts` and the blow marker of `body-blow.ts`; the branch data of every tree (the eight branches with no number are the eight D-199 and D-416 list; „Długi krok” has 2 ranks at 1 and 2; „Eksploracja” 7 points of 10, 70 %); the step minutes of the maps (5, and 8 on Zbocze and Zbocze — grań); the 3 minutes of eating a mushroom; the weakening of „Parowanie” and „Podcięcie” (2 a rank, below the 5 of „Odskocz”); the version in the keys of `judging-cache.ts` (D-206, D-441).
- Beyond the entries the correction writes: D-409 (cited by the comments of `character-entry.ts`), D-493, D-495 and D-496 (read around the branch data), the invariant `action-duration-minimum`, the example of `guidelines/styleguide-browser-view.md` for Wiedza.

## Search by the names and words the correction adds

Over the tracked files outside `.the-way` and `assets/`: „cios zablokowany”, "blocked blow", „gryzie”, a strike of damage 0, the order of the shield ("after the/a/any … dodge/reduction", "reduction of a/the dodge", „po uniku”, „po odskoku”, "shield wears"), „Długi krok”, "three ranks", „3 stopnie”, "11 points", "63 %" and "64 %", "two thirds", „1 · 1 · 2”, `longStep`. No place states as of today what the correction altered in the old way. Hits left: tests and comments that speak of a dodge as one case, which stays true; the format example „1 · 1 · 2 pkt” of the styleguide, which names no branch; the D-493 example of a tree of 11 points, which names no tree; the comment above `SAVED_GAME_VERSION` in `saved-game.ts`, whose reasons for version 22 do not name „Długi krok” and are not made false by it.

## Choices

- No general rule "no rank may be bought for nothing" written. The remark's sentence is read as the fault to fix in „Długi krok”: as a rule of the game it would contradict D-494 (a rank of „Tańsza zawierucha” bought without „Zawierucha” gives nothing) and the accepted „Trwała otulina” under „Druga skóra” (D-379). Rejected: a decision or an invariant for it. Cost if wrong: a later task that adds trees may make a rank that never gives anything, and no entry stops it.
- D-199 *Verification*, the pair "the three tiles of a tier standing side by side", left as it stands, though no tier of the data holds more than two branches: it is an example to judge a layout by, the correction altered nothing it states, and it stood in the request before the remarks. Rejected: changing "three" to "two". Cost if wrong: wording of one example.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test` of the 10 test files the correction changed (`cheaper-spells`, `deeper-branches`, `eating-time`, `shield`, `skills`, `character-skills`, `combat-line`, `knowledge-lines`, `knowledge-screen`, `spell-trees`) | exit 0, 109 pass, 0 fail |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 error, 0 warn, 132 info |

Not run: the product's gate (`npm test`), held back by the cycle's rules.

## Working copies

`.runs/return-correction/` (a script that printed the branch data, its output and the outputs of the checks): removed. `dist/` is the product's own build. The main checkout is clean.

## Unread material

none

## Searches not found or unclear

none
