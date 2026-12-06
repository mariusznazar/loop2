# Report — correction 1, part C (task cycle `sciany-drabiny`)

**Status:** done

## Commits

- `6d33ef90` docs: D-448 lets Pustkowie through, the comment of Pustkowie and both copies of `loop2-balance` say so. Files: `foundations/decisions.md` (5 lines added, 3 removed), `src/browser/sim/data/maps.ts` (3/2), `.claude/skills/loop2-balance/SKILL.md` and `.agents/skills/loop2-balance/SKILL.md` (2/0 each, byte for byte equal).
- `c8ef0355` docs: the comment of `forestLairClub` says when its club reaches its stock (`tests/sim/reference-programs.mjs`).

Nothing pushed; worktree clean.

## 1. Pustkowie let through (way a)

**The entry.** D-448, a new fourth paragraph, marked **the cycle's**:

> Pustkowie is let through as the one map that is not harder than the map that opens it, Las. The exception ends with the change that adds a reference program written for Las or for a map before it that casts „Otul”, or that changes the numbers of Pustkowie so that it measures harder than Las.

- *Rationale* gains the numbers of part B, marked as the product's own measurement whose record is not open:
  - with Las's character, the programs that count on Pustkowie (its own program with „Otul” and the programs of Las — wyręb) solved 100 %, against Las's best 94 %;
  - the variants of streak, cold and stock left the best at 98.6 % or more;
  - accepted with it: the check says nothing of Pustkowie until the exception ends.
- *Verification* gains a pair:
  - complies: Pustkowie reading „not harder” with its own numbers while no program written for Las or before it casts „Otul”;
  - violates: a second map let in not harder with no change of the decision, or Pustkowie still let through after the exception ends.
- *Rejected* is unchanged: the ways weighed were weighed by the orchestrator, and no statement of the human names them.
- **Meaning (English):** Pustkowie is the one map allowed to be not harder than the map that opens it, Las, until a program written for Las or an earlier map casts „Otul” or Pustkowie's numbers change.
- **Meaning (Polish):** Pustkowie to jedyna mapa, która może nie być trudniejsza od mapy, która ją otwiera (Las), dopóki program napisany dla Lasu albo wcześniejszej mapy nie rzuca „Otul” albo nie zmienią się liczby Pustkowia.

No number of Pustkowie changed. No sentence a test quotes changed; the new paragraph has no test.

**Sentences that said the whole ladder is harder, or that Slice 17's numbers hold.** I searched `foundations/` (all files), `guidelines/`, both skill copies, `src/`, `balance/` and `tests/` for: „harder”, „every map / each map … harder”, `0.35`, `900`, „4 °C”, „Piętnaście”, `196`, `54.8`, `49.6`. What I found:

- **D-448**, the second paragraph: „A map is harder than the map that opens it…” — the rule, now with its one exception in the fourth paragraph. No other decision, invariant or glossary entry says that every map is harder; the other hits of „harder” are about other matters or in *Rejected*/*Rationale* of their day.
- **D-388**: main's text since part A. No sentence of Slice 17's numbers is left: no `0.35` berries, no 900 minutes, no 4 °C, no 480 for Pustkowie.
- **`src/browser/sim/data/maps.ts`, the comment of Pustkowie**, false and changed. It said its streak is shorter than the old game's 480, „with which the map cannot be solved with what the maps before it give” — part B measured 98.6 %-99.8 % at 480 with Las's character. It now says the streak is 196, shorter than that game's 480, and that Pustkowie is the one map let through as not harder than its opener (D-448).
- **The data comments of the walls and of Martwa strefa** (Las — wyręb, Zbocze — grań, Martwa strefa: „harder than … (D-448)”): true on part B's ladder, unchanged.
- **Both copies of `loop2-balance`**: the definition of the verdict stays. A sentence is added after it: Pustkowie reads `no` and is let through, the one map D-448 names, until a program written for Las or before it casts „Otul” or its numbers change; any other `no` is a failure. The section on adding a rung (a rung passes where `Harder than the opener` is `yes`) is a rule for new rungs and stays.
- **Tests.** No test of `tests/balance/` walks the game's ladder and says every map is harder. `progression.test.mjs` measures the opener comparison on Skraj lasu, Las and Las — głębiej (8 seeds, `forestBest` and a few programs) and on made-up maps. `cli.test.mjs` measures Las alone. None reaches Pustkowie, and I wrote no test of it.

## 2. The club of Las — matecznik

D-477 claims no origin of the club. Its binding sentences give the rule of the fed attempt; its *Rationale* says the stone of Zbocze reached no list from an empty chest in its day's measurement, and that a fed attempt can bring it. So D-477 is not changed, and the request carries the finding:

- Matecznik measures 38.6 % now, against 54.8 % with the club in Slice 17.
- The club no longer reaches the stock: Zbocze's runs from an empty chest bring stone and no club, so no fed attempt is made (part B, question 2).

D-468's *Rationale* („the stone that runs of Zbocze bring out, fed by the map that supplies Zbocze, can reach the row with the club”) says „can”, which stays true of the rule. Unchanged.

One place stated the origin as fact: the comment of `forestLairClub`, „it makes the balance instrument bring stone out of Zbocze … in the same fed attempt that brings the club (D-477)”. It now says the club comes through a fed attempt of Zbocze only where Zbocze's runs from an empty chest bring no stone, and otherwise does not reach the stock. This is a comment; no code changed.

## 3. The numbers of Matecznik quoted

| Place | Quotes | True after part B |
|---|---|---|
| `src/browser/sim/data/creatures.ts:55-58` | bear 70 health, strike 12 | yes |
| `tests/sim/data.test.mjs:669` | „70 health, strikes for 12” | yes |
| `tests/sim/loot.test.mjs:225` | the club beats the bear's 70 in 6 strikes, its 12 a turn | yes |
| `tests/view/catalog-lines.test.mjs:129, 561-570`, `map-catalog.test.mjs:622-649`, `maps-record.test.mjs:145-498` | „niedźwiedź: … z 70” | yes |
| `src/browser/view/map-lines.ts:234`, `guidelines/styleguide-browser-view.md:1069, 1116` | „z 70” | yes |
| `tests/sim/reference-programs.mjs`, the comment of `forestLairClub` | the club by a fed attempt | was false, changed (above) |
| the share of Matecznik (`54.8`, `49.6`) | — | quoted nowhere in the repository; the request carries 38.6 % |

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |
| `npm run --silent typecheck` | 0 |
| `npx prettier --check src/browser/sim/data/maps.ts tests/sim/reference-programs.mjs`, `npx eslint tests/sim/reference-programs.mjs` | 0 |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` (the two copies of the skill) | 0 |
| `cmp` of the two skill copies | 0 |

No test quotes a sentence I changed (I added a paragraph and changed no sentence). No measurement and no full gate were run, by the handoff.

## Own-work check

- **Requirement judged most likely unmet:** „find every sentence that says the whole ladder is solvable and each map harder”.
- **Check:** a search of every foundation file, the guidelines, both skills, `src/`, `balance/` and `tests/` for „harder” and „every map”/„each map”, each hit read.
- **Showed:** the hits above. The false one, the comment of Pustkowie, is changed; the rest are rules, definitions or true comments.

## Working copies

None: no file outside the commits and this report. The commit message file I wrote under `reports/` was removed after the commit.

## Other places that state what changed

Searched as above. Changed: D-448, the comment of Pustkowie, both copies of the skill, the comment of `forestLairClub`. Named, not mine: the request's description (Pustkowie's verdict, Matecznik's 38.6 % and the club, the margins of part B).

## Defects left uncorrected

- D-477's fed attempt does not cover the club (part B, question 2).

## Unread material

none — the handoff names no file beyond those read.

## Searches not found or unclear

- D-448's *Rejected* takes no way for the exception: the orchestrator weighed ways (b) and (c), and the template gives *Rejected* of a cycle's entry from a statement of the human alone.
