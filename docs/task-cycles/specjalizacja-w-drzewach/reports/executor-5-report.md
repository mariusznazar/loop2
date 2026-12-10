# Report: executor of slice 5

**Status:** done with concerns (two, both below under Concerns).

**Commit:** `aafe7184` on `task/specjalizacja-w-drzewach`, base `85e488d9`; worktree clean.

## Concerns

1. `tests/sim/spells-data.test.mjs:357` fails, and failed already on the slice's base, so the full gate will fail until it is changed. It expects 7 preview units with three forms; the base holds 9 (`9 !== 7`, from „Parowanie” and „Podcięcie” of slice 4) and this slice makes it 10 (`10 !== 7`, „Kontra”). The number that holds after this slice is 10. The file is not in my *Change*, so I did not change it; it is a one-number edit.
2. A saved game with two ranks of „Zwinny odskok” is now refused whole as `shape` (the player would read that the save is damaged). `SAVED_GAME_VERSION` stands at 21 on this branch, and nothing in my handoff says which slice raises it. Probe, after `npm run build`: `node .runs/task-cycles/specjalizacja-w-drzewach/reports/executor-5-old-save-probe.mjs` gives `untouched: ok true`, `agileDodge 1: ok true`, `agileDodge 2: ok false shape`. If no slice raises the version, the task's carried question on it is open.

## Files and commits

| File | + | − |
|---|---|---|
| `src/browser/sim/data/skills.ts` | 15 | 1 |
| `src/browser/sim/combat.ts` | 16 | 1 |
| `tests/sim/counter.test.mjs` (new) | 227 | 0 |
| `tests/sim/combat-spells.test.mjs`, `shield.test.mjs`, `skills.test.mjs`, `tiers.test.mjs`, `tests/view/character-skills.test.mjs` | see `git show --stat aafe7184` | |
| `balance/players/edge-daily-best.json`, `edge-daily-decent.json`, `edge-daily-decent-stock.json` | 0 | 1 each |

In total 11 files, 286 lines added, 18 removed.

What changed: the branch `counter` („Kontra”, tier 4, prices 2, 2, 2 damage a rank, new kind of effect `dodgeDamage`); „Zwinny odskok” has one rank at 2; „Odskocz” takes the counter's damage from the creature at the moment of the dodge when `shieldReduction` of the character is 0 then; the three players buy „Zwinny odskok” once.

## Computation of the numbers (To do 14)

Command, from the worktree's root after `npm run build` (exit 0, condition holds in every row):

```
node .runs/task-cycles/specjalizacja-w-drzewach/reports/executor-5-computation.mjs > .runs/task-cycles/specjalizacja-w-drzewach/reports/executor-5-computation.txt
```

Liczby: „Zwinny odskok” 1 stopień za 2; „Kontra” 2 stopnie po 2, od poziomu 4, 2 obrażenia na stopień; progi Uniku 4, 15, 35, 65. Strata zdrowia (ze 100), bez tarczy. Z = stopnie „Zwinnego odskoku”, K = „Kontry”; przy broni M = „Mocniejszy cios”, P = „Parowanie” (podział, który traci najmniej).

| Stworzenie | Stopnie | Sam „Odskocz” (każdy układ) | patyk | tłuk | kamienny nóż | włócznia | nóż z kła | Najlepsza broń | Warunek |
|---|---|---|---|---|---|---|---|---|---|
| wilk | 1 | Z0+K1: 23; Z1+K0: nie pokonuje (traci 46) | 17 (M0+P1) | 12 (M0+P1) | 14 (M1+P0) | 12 (M0+P1) | 12 (M0+P1) | tłuk 12 | trzyma |
| wilk | 2 | Z0+K2: 15; Z1+K1: 15 | 13 (M0+P2) | 10 (M0+P2) | 12 (M1+P1) | 7 (M2+P0) | 10 (M0+P2) | włócznia 7 | trzyma |
| niedźwiedź | 1 | Z0+K1: ginie; Z1+K0: ginie | ginie | 60 (M1+P0) | 84 (M1+P0) | 52 (M0+P1) | 72 (M0+P1) | włócznia 52 | trzyma |
| niedźwiedź | 2 | Z0+K2: ginie; Z1+K1: ginie | 84 (M2+P0) | 52 (M0+P2) | 72 (M1+P1) | 44 (M0+P2) | 60 (M0+P2) | włócznia 44 | trzyma |
| lis | 1 | Z0+K1: 59; Z1+K0: nie pokonuje (traci 86) | 38 (M0+P1) | 20 (M0+P1) | 32 (M0+P1) | 20 (M0+P1) | 24 (M1+P0) | tłuk 20 | trzyma |
| lis | 2 | Z0+K2: 32; Z1+K1: 42 | 28 (M0+P2) | 16 (M0+P2) | 24 (M0+P2) | 16 (M0+P2) | 20 (M0+P2) | tłuk 16 | trzyma |

Do opisu prośby:

- Przy liczbach z zadania sam „Odskocz” z „Kontrą” w każdym wierszu traci więcej zdrowia niż najlepsza broń przy tej samej liczbie stopni albo stworzenia nie pokonuje; remisu nie ma. Najbliżej jest na wilku przy 2 stopniach: 15 wobec 7 włócznią.
- Wilka i lisa sam „Odskocz” pokonuje (23 i 15, 59 i 32 zdrowia), niedźwiedzia nie, a broń pokonuje wszystkie trzy. Liczb nie trzeba było zmieniać.
- Rachunek liczy walkę kodem gry, przy pełnym zdrowiu i bez tarczy; nie jest pomiarem przyrządu balansu.

The weapon side holds the weapon in hand with 5 spare pieces; with one piece and no spare the best weapon's loss is the same in every row (the script prints this).

## Checks

| Command | Exit | Note |
|---|---|---|
| `npm test -- tests/sim/counter.test.mjs`, before the product change | 1 | assertions failing for the expected reason (wolf's health stays 24; „dodging: 4 points for a tree of 2”); the purchase case stopped on a TypeError, the branch not existing yet |
| `npm test -- tests/sim/counter.test.mjs` | 0 | 10 of 10 |
| `npm test -- tests/sim/weakening.test.mjs` | 0 | |
| `npm test -- tests/sim/combat.test.mjs` | 0 | |
| `npm test -- tests/sim/combat-spells.test.mjs` | 0 | |
| `npm test -- tests/sim/shield.test.mjs` | 0 | |
| `npm test -- tests/sim/skills.test.mjs` | 0 | |
| `npm test -- tests/sim/judging.test.mjs` | 0 | |
| `npm test -- tests/view/character-skills.test.mjs` | 0 | |
| `npm test -- tests/balance/campaign.test.mjs` | 0 | |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 13 errors, output identical (sorted diff) to the run on the base `85e488d9`; quotations of D-287, D-416, D-463 |
| `npm test -- tests/sim/tiers.test.mjs` | 0 | |
| `npm test -- tests/sim/spells-data.test.mjs` | 1 | final `10 !== 7`. Earlier run with my then edit 7 → 8: exit 1, `10 !== 8`; I reverted the edit. On the base, in a working copy: exit 1, `9 !== 7` |
| `npm run build`, then `node --test` on `tests/sim/{action-targets,actions,cheaper-spells,craft-and-tend,data,deeper-branches,eating-time,encounters,gear-wear,joined-program,judging-record,pressure,previous-programs,rozblysk,rule-signs,run-record,saved-game-spells,saved-game,team,tending,weapon-wear}.test.mjs`, `tests/view/{body-blow,combat-line,combat-line-spells,icons,program-editor,scene-picture,spell-trees,spells-pick,chronicle-entries}.test.mjs` (those that exist), `tests/balance/{overlay,progression,progression-character}.test.mjs` | 0 | 817 of 817 |
| `npx prettier --check` on the changed files; `npx eslint` on the changed `.ts` and `.mjs` | 0, 0 | the first Prettier run exit 1 on `counter.test.mjs`, fixed with `--write` |

Not run: the full gate `npm test` (held back by the handoff); StrykerJS (the reviewer's); the full `progression` measurement (not this slice).

No command ran over 15 minutes.

## Own-work check

Requirement: „Kontra”'s damage counts in the damage a judging remembers; no test of the slice reads a judging. Check: `judgeOnSeeds` on Las — głębiej with the program „Zawsze → Odskocz” and 65 practice of the dodge. With no rank: 0 on all twelve seeds. With one rank of „Kontra”: `[2,0,0,12,0,0,0,0,16,0,12,0]` (the character, with no fire and no food, dies inside some fights). It holds.

## Walk

Windows 11, Playwright CLI 0.1.22 (Chromium), `npm run local` at `https://127.0.0.1:65127`; states composed with the game's own functions and sent by the ordinary save request (a warm character on Las — głębiej, saved in the minute 220 in which the wolf attacks).

| Case | By what | Verdict |
|---|---|---|
| The dodge tree reads „Zwinny odskok 0/1 … 5 → 6 obrażeń · cena 2” and „Kontra 0/2 — Odskok bez tarczy rani stworzenie · teraz 0 obrażeń → po kupnie 2 obrażenia · cena 2” | screen Postać | pass |
| Buying „Kontra” then „Zwinny odskok” takes 4 → 2 → 0 points; „Kontra” 1/2 reads „2 → 4 obrażenia”, „Zwinny odskok” 1/1 „teraz 6 obrażeń”, both „Kup” disabled | screen Postać | pass |
| Both branches with their ranks, prices, description and values | screen Wiedza | pass |
| The two lines of the tree at 360 px wide wrap and nothing scrolls sideways | screen Postać, `scrollWidth` read | pass (360 px window, no touch) |
| A fight with only „Odskocz”, no shield: the creature loses health | map run, paragraph of the encounter | pass: bites 7 then 1, twelve dodges, „Wilk pokonany.”, „Pokonane napaści 1/2”, hide and fang in the backpack, „Unik przed ciosem +8” |
| A shield of 20 blows that breaks in the fight: the counter starts after it | map run | pass: bites 5, then 0 up to the 20th, then 1; „Wilk pokonany.” |
| A shield that lasts: no damage to the wolf | map run | pass: 40 turns, „Wilk odszedł.”, „0/2” |
| Side observation | console | only the expected 401 before sign-in |

What I did not check: the words of the dodge turn with the creature's health („Mag odskakuje: wilk 20/24”), left to Slice 6, so the paragraph still reads „Mag odskakuje”; the tier „od poziomu 4” on the screens and the take-back of a rank, later slices; a refused purchase of „Kontra” below level 4 on the screen (the game's refusal is held by a test); touch.

Screenshots (made-up character „Agent”), pushed as D-418 and D-419 give:

- ![Postać: the dodge tree with „Zwinny odskok” and „Kontra” bought](https://github.com/mariusznazar/screenshots/blob/d74eead1449fb4e3d3f1ffb6e9b91f209dadad36/loop2/specjalizacja-w-drzewach/slice5-dodge-tree.png?raw=true)
- ![Wiedza: the dodge tree](https://github.com/mariusznazar/screenshots/blob/d74eead1449fb4e3d3f1ffb6e9b91f209dadad36/loop2/specjalizacja-w-drzewach/slice5-knowledge-dodge.png?raw=true)

## Choices and adaptations

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `dodgeDamage` names no actions, as `reduction` does | `actions: ["dodge"]` | a second action with such damage needs the list added |
| „holds no shield” is `shieldReduction(character) === 0`, as the task says | a separate test of the piece's kind | a shield of reduction 0, which the data cannot draw, would count as none |
| `combat-spells.test.mjs`, „Druga skóra”: one rank and a shield of 2 in the second hand, so a bite is still brought to 0; bites 5, 0, 0 | keeping two ranks, a state the game no longer allows | none seen |
| `shield.test.mjs`: the dodge of 6 with the shield; the shield now wears at all 40 strikes | the same | a blow that a dodge takes whole wearing no shield is no longer reachable with the data (largest dodge 6, smallest strike 7) and no test holds it |
| `skills.test.mjs`: health after the dodge fight 54 in place of 93 | the same | none seen |

The cause of the three test changes is the requirement: „Zwinny odskok” has one rank (To do 1).

## Reaches beyond the dispatch

- `src/browser/sim/skills.ts` (`skillBonus`, `tierReached`), `types.ts` (turn records), `judging.ts`, `saved-game.ts` (reading of skills, turns, `loadSavedGame`), `game.ts` (`send`, `advanceMinutes`), `run.ts` (`newMapRun`), `data/maps.ts` (attackers), `src/browser/view/combat-line.ts`, `chronicle-entries.ts`, `judging-cache.ts`: to see every reader of a turn's damage and to compose the walk.
- Tests `tiers`, `weakening`, `combat-spells`, `shield`, `spells-data`, `cheaper-spells`, `campaign`, `judging`, `character-skills`; the fixtures `program-fixture.mjs`, `understanding-fixture.mjs`.
- D-492, D-493, D-494 and parts of the decisions template: for the `decision:` line of the tree test.
- `task.md` lines 56 to 119 read in one range, wider than the named ranges, and a search of it for „wersj” (it showed lines 106, 179, 237, 247–256, 290, 315): for concern 2.
- `walkthrough.md`, `ui_check.md`, `compose-state.mjs`: named by the method and the play skill.

## Working copies

All stood under `.runs/executor-5/` (a worktree of the base `base/`, a clone of the screenshots repository `screenshots/`, scripts, composed states, logs) and `.playwright-cli/`; the worktree was removed with `git worktree remove --force` and pruned, the directories removed. Kept: the computation, its output and the probe of concern 2 in `reports/`; the walk's console in `.runs/checks/slice5-walk-console*.txt`, which stays until the end of the cycle. The local start was stopped; its database stands in `.runs/local-start/` until the next start.

## Other places that state what changed

Searched, over the files git lists without `.the-way`: „Zwinny odskok”, `agileDodge`, `Kontra`, „deals none”, „deals no damage”, „„Odskocz”, „Ucisk””, „Odskakuje”.

- Changed, in my *Change*: the doc comment of `characterTurn` in `src/browser/sim/combat.ts`; the tests and the three players above. Changed outside the files my section names: `tests/sim/tiers.test.mjs` (named by the *Goal*).
- Named only, outside my *Change*:
  - `src/browser/sim/types.ts:230`, the comment on the field `damage`: „0 for one that deals none, „Odskocz”, …” is no longer true of „Odskocz” with „Kontra” (To do 1 asks for it; likely Slice 6).
  - `tests/sim/spells-data.test.mjs:357`: concern 1.
  - `foundations/decisions.md`, *Verification* of D-493 and of D-498 („which no test holds yet”) and the pair of D-144 („„Kontra” hurting the creature at a dodge made with a shield”): `tests/sim/counter.test.mjs` now holds these parts by `decision:` lines.

## Unread material

none

## Searches not found or unclear

- Which slice, if any, raises `SAVED_GAME_VERSION` for the new number of ranks: nothing in my handoff says.
