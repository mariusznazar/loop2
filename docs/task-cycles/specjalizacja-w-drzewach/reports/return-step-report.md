# Report: the return step

- **Status:** done
- **Commits:** `00a0ec1811c44fe246961d394e307111f5eb06db` (docs: say that a take-back catches up no time, name the tests of the trees and correct what still stated the old ones); 20 files, +70 −59.

## Where each settlement went

- **Decisions** (`foundations/decisions.md`):
  - **D-409**, changed binding sentence, *Relations* (`derives from D-492`), *Verification* and one word of *Rationale*. The task, the spec's *Foundation entries* and the handoff do not name it; the search by `actWithoutCatchUp` found it. It said that only a new character and a purchase skip the catch-up, and the change adds the take-back. Mark: **the cycle's**, so the request puts it before the human. Outcome accepted by the task ("na tych samych zasadach co kupowanie") and spec, decision 4 ("The screen sends it as it sends a purchase"). *Rejected* stays `unknown`; no pair added.
    - English: A new character, the purchase of a branch rank and the take-back of a rank do not catch up time.
    - Polish: Utworzenie postaci, kupno stopnia gałęzi i cofnięcie stopnia nie doliczają czasu gry.
  - **D-379**, *Verification* only. `tests:` now names the six branches of the second paragraph and the one rank of „Zwinny odskok” at 2 points; the pair lost the parts those tests hold. This is the point the earlier agent noted.
  - **D-494**, *Verification* only: `tests:` names „Tańsza zawierucha” giving nothing without „Zawierucha”. The pair stays for the purchase.
  - **D-495**, *Verification* only: the thresholds of all fifteen skills are held by a test, so the pair about „Kopanie” is gone and the pair keeps where the thresholds stand.
- **Invariants:** none.
- **Environment facts:** none.
- **Glossary terms:** none.
- **Part-map changes:** none.
- **Projected entries:** none.
- **Rows of *Settlements to record*:** none; the foundation holds all ten already.

Compared and left as they are: D-144, D-199, D-200, D-287, D-416, D-440, D-441, D-463, D-492, D-493, D-496, D-497, D-498, `tier`, the unchanged decisions in play and the part map of the touched parts.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (also after the commit) | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `npm run build` | 0 |
| `npm test -- tests/sim/cheaper-spells.test.mjs` (6/6) | 0 |
| `npm test -- tests/sim/counter.test.mjs` (10/10) | 0 |
| `npm test -- tests/sim/skills.test.mjs` (27/27) | 0 |
| `npm test -- tests/sim/tending.test.mjs` (8/8) | 0 |
| `npm test -- tests/view/character-screen.test.mjs` (28/28) | 0 |
| `npm test -- tests/view/state-store.test.mjs` (17/17) | 0 |
| `npm test -- tests/balance/progression.test.mjs` (38/38) | 0 |
| `npm test -- tests/balance/progression-character.test.mjs` (9/9) | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` (8) | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` (2) | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (3) | 0 |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` (8) | 0 |
| `git diff --check` | 0 |

The full gate (`npm test` with no file) was not run, as the cycle's rules give. No walk: the commit changes no behaviour a user sees.

## Other places that state what changed

Searched, and changed:

- Acts that skip the catch-up: D-409; the doc comment of `actWithoutCatchUp` in `src/browser/view/state-store.ts`; the two quotations and one comment in `tests/view/state-store.test.mjs`; a `decision:` line for D-409 in `tests/view/character-screen.test.mjs`.
- `decision:` lines for the newly named parts: `tests/sim/cheaper-spells.test.mjs` (D-494), `tests/sim/counter.test.mjs` (D-379).
- „Dłuższa otulina” as the only branch that lengthens Otulina: `src/browser/sim/spells.ts` (two comments), `src/browser/sim/saved-game.ts` (comment of `wrap`), `guidelines/coding-saved-game.md` (the load's bound of the minutes).
- Practice of the dodge from any waiting reduction: the comment of `creatureTurn` in `src/browser/sim/combat.ts`.
- Order of the spell branches "of D-379 and D-497": comment in `src/browser/sim/data/skills.ts`.
- Points alone bounding a purchase: `balance/character.mjs`, `balance/progression.mjs`, both copies of `loop2-balance/SKILL.md` (equal byte for byte), one test name in each of `tests/balance/progression.test.mjs` and `progression-character.test.mjs`.
- Thresholds cited as D-379, now D-495: file headers of `tests/sim/tending.test.mjs` and `tests/sim/skills.test.mjs`.
- `guidelines/styleguide-browser-view.md`: the Wiedza example said „3 gałęzie” for „Eksploracja” (now 4); the rule of the right area of Postać spoke of the bought rank alone.

Searched, nothing to change:

- The old names of the count, `branchText` and judging version 3: only fixtures of older saved versions, the refusal case of a version 3 key and *Rejected* prose.
- "no undo", „Restart” zaczyna bez niego, saved version 21: nothing stale.
- `.claude/skills/loop2-play/compose-state.mjs` (and its copy) buys „Obchód” with 160 practice, which is level 4, its tier; by the data, not run.
- `guidelines/testing.md` names „Dłuższa otulina” only to describe what an existing test case buys.

## Observed, not corrected

- `tests/sim/cheaper-spells.test.mjs`, the test „„Tańsza zawierucha” lowers „Zawierucha” only with …, and is bought without it and gives nothing": it writes the ranks into the skills and buys nothing. D-494 keeps its pair for the purchase for that reason.
- D-199 and D-416 list the branches with no number and leave out „Naprawa”; this is not of this change.
- D-144, third paragraph, says the shield is taken "after the reduction of a dodge". The code takes it after any waiting reduction, a weakening included. The sentence stays true and the damage is the same either way.

## Unread material

- Files edited for a comment, a test name or a `decision:` line were read in the passages around the edit, not whole: the files of `src/`, `balance/`, `tests/`, both `loop2-balance/SKILL.md` and `guidelines/styleguide-browser-view.md` outside lines 1208-1490.
- The kind guidelines `coding-simulation-module.md`, `coding-content-data.md` and `coding-balance-instrument.md` were not read, and `coding-browser-module.md` only in lines 250-345 beside the diff; the edits in their files are comments. `src/browser/AGENTS.md` was read after the edits.
- The unchanged decisions in play (D-63, D-140, D-145, D-146, D-147, D-150, D-177, D-191, D-206, D-289, D-310, D-374, D-387, D-438, D-448, D-449, D-473, D-488): binding sentences and *Verification* read, *Rationale* and *Rejected* not.

Read whole: the task, the spec, the entries the handoff names and D-409, the part map entries of the five parts, `guidelines/coding.md`, `guidelines/testing.md`, `guidelines/coding-saved-game.md`, styleguide lines 1208-1490.

## Searches not found or unclear

none

## Working copies

`.runs/return-step/` held extracts of entries, diff dumps and logs; removed. `npm run build` wrote the ignored `dist/`, a product file. The main checkout's `git status --short` prints nothing.
