# Report 2 — executor of Slice 7, places outside my *Change* (task cycle `sciany-drabiny`)

**Status:** done

**Note:** the *Verification* of eight decisions says what the tests hold at this head about „Plecy”, its item and the raised height; D-188 was already true and is not changed; `guidelines/coding-saved-game.md` names the backpack's height.

## Commits and files

On `task/sciany-drabiny`, base `0937a5fc`, head `6d63a013`, no push, worktree clean. Both files are changed outside my *Change*, on the orchestrator's return.

| Commit | File | Added | Removed |
|---|---|---|---|
| `85e37ff7` | `foundations/decisions.md` (changed outside my *Change*) | 42 | 41 |
| `6d63a013` | `guidelines/coding-saved-game.md` (changed outside my *Change*) | 2 | 2 |

Only *Verification* fields change in the log: no binding sentence and no other field.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py`, before the commits and on the head | 1, 1 | the same 9 errors as at the end of Slice 7, all quotations left to other slices: `progression.test.mjs:577`, `:604` (D-468), `data.test.mjs:460` (D-438), `pieces-transfer.test.mjs:466` (D-439), `end-window.test.mjs:634`, `maps-screen.test.mjs:976`, `run-header.test.mjs:383`, `trip.test.mjs:157`, `:158` (D-188). I ran it without `--skip-test-citations` |
| `python -B .the-way/instruction-files/check_instructions.py`, before the commits and on the head | 0, 0 | 0 error, 0 warn, 120 info |

No run of `npm test`, by the handoff; no code or test file changes. `npm run build` exit 0 for the probe. No check ran longer than 15 minutes.

## Own-work check

**Requirement judged most likely unmet:** "make it say what holds now": a clause calls a part held that no test holds, or calls a part unheld that one does.

**Check:** `reports/executor-7-probe-claims.py` breaks one thing in the built game, runs test files by `node scripts/test-node-file.mjs <file>`, lists the cases that turn red, and restores the file. Exit 0; `executor-7-probe-claims.log`.

- `backpackCap` ignoring the item on „Plecy”: red in `traits` (1 case, the raised cap), `loot` (1, the wolf's loot), `trip` (3: the send, the earning loop's first map run, the completion), `judging` (1) and `saved-game` (28, the load). Each part D-64 and D-439 now call held turns a case red.
- A gathering stopped at the carrying capacity, the item worn or not (`gathering.js`): no case turns red in `gather`, `discovery`, `trip`, `loot`, `traits`, `judging`, `drop`. The unheld part of D-64 and D-187 is unheld in those seven files.

The claims about the data (D-455, D-456, D-479, D-481, D-121) I judged by reading the cases: `data.test.mjs:1155-1218`, `:1315-1344`, `:1378-1455`, `:1575-1682`, `gear-state.test.mjs:47-112`; the refusals of D-456 in a saved game state are those the mask probe of report 1 saw hold. For D-481 worn through map runs and D-121's carrier brought in a map run, a search of `tests/` for the item found no case that plays either; `catalog-loot-weapons.test.mjs:23-31` leaves the carrier out of the items its first beaten wolf is to reveal.

## The entries

Each entry is the cycle's where its examples change; none carries a new binding sentence.

| Entry | Meaning (English) | Znaczenie (po polsku) | Mark |
|---|---|---|---|
| D-64 | Tests hold the raised height in the cap, a send, an earning loop's first map run, a judging, a completion, loot and the load; gathering and the line under the scene with the item worn are unheld. | Testy trzymają podniesioną wysokość w limicie, wysłaniu, pierwszym przejściu pętli, ocenie, ukończeniu, łupie i wczytaniu; zbieranie i wiersz pod sceną z noszonym przedmiotem nie są trzymane. | the cycle's |
| D-456 | Tests hold the ninth slot, which the carrier alone fits, and its refusals in a saved game; only the hatchet part stays unheld. | Testy trzymają dziewiąte miejsce, do którego pasuje samo nosidło, i odmowy w zapisie; niesprawdzona zostaje tylko część o toporku. | the cycle's |
| D-479 | Tests hold the making of the carrier in its tree as every other making, so no pair stays. | Testy trzymają wytworzenie nosidła w jego drzewie jak każde inne, więc para przykładów znika. | the cycle's |
| D-455 | Tests hold the item's name; „Wyrzuć” with its thing in a pocket stays unheld. | Testy trzymają nazwę przedmiotu; „Wyrzuć” z rzeczą w kieszeni zostaje niesprawdzone. | the cycle's |
| D-481 | Tests hold in the data that the item has nothing that wears it and nothing drawn; no test plays it worn through map runs. | Testy trzymają w danych, że przedmiot się nie zużywa i nic nie jest losowane; żaden nie gra go noszonego przez przejścia. | the cycle's |
| D-121 | Tests hold the carrier in the data of a beaten wolf; no test plays a map run that brings it. | Testy trzymają nosidło w danych pokonanego wilka; żaden nie gra przejścia, które je przynosi. | the cycle's |
| D-187 | The unheld part is narrowed to a gathering bounded by the raised height. | Niesprawdzona część zawężona do zbierania ograniczonego podniesioną wysokością. | the cycle's (pair unchanged) |
| D-439 | Tests hold the take list cut by the raised height; the gear the runs start with stays unheld. | Testy trzymają przycięcie listy do podniesionej wysokości; wyposażenie na starcie przejść zostaje niesprawdzone. | the cycle's |

**D-188 is not changed.** It says the role of the line and the height the item raises are held by no test, and that is so: `trip.test.mjs:281-299` passes the number 15 to the comparison, no view test wears the item, and the views still pass the carrying capacity (Slice 21).

Views left to Slices 19 to 21: the entries name the unheld part itself („the line of the backpack under the scene with that item worn” in D-64; D-188 as it stands) and no slice, since an entry says what holds today.

## Reworded pairs of examples, word for word

**D-64**
- complies: a branch of the gathering tree that shortens a gathering, carrying capacity staying 15; a character wearing the item of „Plecy” gathering until its backpack holds its carrying capacity and the pieces that item adds
- violates: „Mocne plecy”, a branch of the gathering tree that raises carrying capacity by 5 pieces for each rank; a gathering stopped at the carrying capacity while the item is worn

**D-456**
- complies: a strike with a club in the main hand and a hatchet in a pocket dealing the damage it deals with no hatchet, and the shield of the second hand taking off a blow what it takes with no hatchet
- violates: a hatchet in a pocket changing the damage of a strike or what the shield takes off a blow

**D-479** — the pair is removed. It read: complies "the making of the hide carrier growing „Wytwarzanie prostych narzędzi”", violates "the making of the hide carrier growing no character skill, or a tree of its own".

**D-455**
- complies: „Wyrzuć — opatrunek” leaving the bandage of a pocket where it is
- violates: „Wyrzuć — opatrunek” taking the bandage out of a pocket

**D-481**
- complies: a cap that breaks in a manual map run, the chronicle of that map run holding no entry of it; the item of „Plecy” raising the backpack by the same pieces after many map runs as when it was made
- violates: a shield that enters its next map run with the blows it took set back to nothing; an entry of the chronicle at the break of a piece of clothing or of a shield; an item of „Plecy” that wears with the minutes it is worn

**D-121**
- complies: a revealed tile that holds a mushroom and an herb bringing both in its game minute; a wolf beaten by a character with a full backpack bringing the leather tunic and the shield; a bear beaten in a map run bringing its fur and the fur tunic in the game minute its turns resolve; a wolf's loot that takes the last free place of the backpack bringing „Wyrzuć” in the game minute the turns resolve; the first wolf beaten in a manual map run bringing the hide carrier with its other things in the game minute its turns resolve
- violates: a mushroom that comes only with the first piece of it gathered and not with a revealed tile that holds it; a wolf beaten by a character with a full backpack bringing nothing, since no skin reached the backpack; „Wyrzuć” brought by a full backpack only where a gathering filled it; the first wolf beaten in a manual map run bringing its other things and not the hide carrier

**D-439**
- complies: a character with a stick in its main hand judged with the stick in the hand in each of the twelve runs; a character in a manual map run judged with the gear it entered with, and one in an earning loop with the gear set for its next map run
- violates: a judging that starts the runs with an empty hand though the character holds a stick

**D-187** — pair unchanged; the sentence before it now reads "For the gear counted toward a cap above 0 and for a gathering bounded by the height that the item worn on „Plecy” raises, an agent compares a change with the part no invariant and no test holds".

## The guideline

In "Wczytanie sprawdza też wobec danych" of `guidelines/coding-saved-game.md` the list gains „wysokość plecaka postaci przebiegu mapy (D-64)”, and after „Broń trzymana egzemplarzami nie ma licznika.” stands: „Wysokość plecaka licz funkcją `backpackCap` z cech i wyposażenia postaci przebiegu mapy, nie z samej cechy `carryingCapacity`: nie mogą jej przekraczać sztuki plecaka tej postaci, wszystkie przedmioty razem, ani w przebiegu ręcznym, ani w przebiegu pętli zarobkowej, sztuki plecaka wyniku walki ani to, z czym postać weszła w przebieg ręczny, a dokument, w którym któraś z tych liczb ją przekracza, dostaje `shape`.” It stands under the rule that already cites D-206, D-213 and D-369 and takes no new decision.

## Other places that state what changed

Searched: every entry of `foundations/decisions.md` whose *Verification* says "no test holds" and names „Plecy” or the hide carrier (a script over the log's entries): D-64, D-479, D-121, D-187, D-188, D-439, D-455, D-456, D-459, D-481. All but two are changed above. D-188 stays as true. D-459 stays: its unheld part is the rule that fills the pockets, and it names „Plecy” among what is held.

Nothing else states what these edits altered. The places of report 1 outside this return (version 18 in the tests of Slice 8, "eight slots" comments and `character-gear.tsx:4`) stay named there.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-479 loses its pair: the data's pairs, the carrier's among them, are held by `data.test.mjs` and `catalog-loot-weapons.test.mjs` | keeping a pair for a making played out | no other item of that clause is held further than the data |
| D-481 counts the data case as holding the item's „does not wear … drawn at no making” in the data, and keeps an example for map runs | leaving the item wholly unheld, against the `decision:` line at `data.test.mjs:1158` | none seen |
| D-121's examples about the carrier now speak of a wolf beaten in a map run | keeping „brought only by a piece of it made”, which the data case now catches | the new examples are the cycle's, for the human at the merge |

## Reaches beyond the dispatch

- `.claude/skills/the-way-record-decision/SKILL.md` and, from `.the-way`: `elements/decisions/skill/SKILL.md`, `read.md`, `template.md`, `examples.md` with WAY-03, `elements/common/rules.md`, `way_of_working.md`, `task-cycle/skill/foundation_step.md`; for the guideline `product-guidelines/template.md` and, as far as it showed that its steps belong to a task's refinement, `product-guidelines/coding/SKILL.md`.
- An index of 45 decisions in full and 349 headings (`decision_index.py`, sections "Gear of a character", "Gathering, campfire and backpack", "Trip plan, chest and items", "Judging a program", parts `simulation` and `browser-view`), read whole; the glossary's `gear`; the invariant trip-transfer; the *Verification* of D-459.
- Tests read in part to judge the clauses: `data`, `gear-state`, `trip`, `judging`, `traits`, `discovery`, `catalog-loot-weapons`, `drop`, and searches of `tests/`.

## Working copies

- `.runs/executor-7/` (the indexes, logs and the probe): removed whole. The probe patched two built files and restored each; `npm run build` ran after.
- Kept beside this report: `executor-7-probe-claims.py` (its log path and run command rewritten for that place) and `executor-7-probe-claims.log`.

## Unread material

none of the entries and the guideline passage the handoff names: D-64, D-456, D-479, D-188, D-455, D-187, D-439, D-481 and D-121 are read whole. Of what the decision skill's reading method would add: the part map's section `browser-view` only in part, and the invariants first-exploration-discovery and new-account-first-pass, which D-121 names, not read, as I changed neither.

## Searches not found or unclear

- The handoff says the fix of Slice 6 named D-187, D-439, D-481 and D-121 and gives no path to its report; I judged the four by reading them and the tests.
