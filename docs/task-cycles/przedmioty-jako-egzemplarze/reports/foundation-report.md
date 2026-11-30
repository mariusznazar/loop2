done with concerns

# Foundation entries — task `przedmioty-jako-egzemplarze`

## Commits

- `a3512c15` on `task/przedmioty-jako-egzemplarze`: `foundations/decisions.md` (8 new decisions in a new section, 13 changed decisions) and the `decision:` lines of 7 test files requoted (comment lines only).

## Checks (command, exit code)

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, `0 errors` (before and after the commit; at the commit, no `--skip-test-citations`).
- `npm ci` in the worktree (needed to run tests; the worktree had no `node_modules`) — exit 0; `node_modules` is ignored by git.
- `npm test -- tests/sim/weapon-wear.test.mjs` 0, `tests/sim/data.test.mjs` 0, `tests/sim/combat.test.mjs` 0 (20 pass), `tests/sim/encounters.test.mjs` 0 (29 pass), `tests/sim/rule-signs.test.mjs` 0 (40 pass), `tests/sim/saved-game.test.mjs` 0 (57 pass), `tests/sim/skills.test.mjs` 0 (26 pass). Only comment lines of these files changed; no full gate run.
- Own-work check: the requirement most likely missed is "every sentence that still holds stays word for word, so no test quotation goes stale except where a sentence truly changed". Check: the foundation check run after the edits listed 18 stale quotations (D-144 sentence 1, D-145 sentence 1) and one error of 626 words in D-311 (limit 600); both fixed (see below); the rerun showed 0 errors. All other tests' quotations of D-22, D-23, D-179, D-379, D-380, D-457, D-458, D-461, D-467 stayed valid because the changes were added as new sentences or paragraphs after the quoted text.

## New numbers and line ranges in the log at `a3512c15`

New section `## Items kept piece by piece` (line 13200), opened at the end of the log before the withdrawn list (no existing section fitted: "Trip plan, chest and items" covers trips and the chest only). The request must name this section.

| Number | Question | Lines | Mark |
|---|---|---|---|
| D-469 | Which items are single pieces with numbers of their own? | 13204-13218 | projected |
| D-470 | Where do the numbers of an item's piece come from? | 13219-13233 | projected |
| D-471 | Which numbers does a piece of a kind kept piece by piece carry? | 13234-13248 | row 2 |
| D-472 | How do the maker's skill and chance set a number of a piece at its making? | 13249-13263 | row 3 (with question 8) |
| D-473 | When does a branch of the tree that the making grows act on a piece? | 13264-13278 | row 4 |
| D-474 | In what order do the chest and the backpack keep pieces, and which piece does the game take where it picks? | 13279-13293 | row 5 |
| D-475 | How do the chest list of Siedziba, the end-of-run window and the lists of the trip plan name pieces? | 13294-13308 | row 7 |
| D-476 | Does the game give a piece of a kind kept piece by piece in a way other than making it? | 13309-13323 | row 9 |

Changed decisions (number, lines, mark):

| Number | Lines | Mark | What changed |
|---|---|---|---|
| D-22 | 5664-5726 | the plan's row | new paragraph (draw of the numbers of a piece is a kind of draw of its own, own generator, seed of the map run); Verification pair; Rationale sentence |
| D-23 | 8247-8299 | the plan's row | new paragraph (first that came, D-474); pair extended; Rationale sentence |
| D-144 | 7110-7151 | the plan's row | sentence 1: damage of the piece in the main hand where kept piece by piece (D-471), 6 for the stick counted in pieces; Relations + D-471; pair; Rationale |
| D-145 | 7152-7197 | the plan's row | paragraph 1: sentence 1 shortened to the strike's blow, new sentence 2 (wear counts at the piece, breaks at its own limit; the character's count is for the counted weapon alone), sentence 3 (the count) word for word; paragraph 2 gets a third sentence (repair gives blows to the piece in the hand); Relations + D-471; pair; Rationale and one word of Rejected ("club" to "stick") |
| D-179 | 8905-8928 | the plan's row | new paragraph („Zabierz” and „Wynieś” take the first that came; newer beyond the count lost); Relations + D-474; pair; Rationale sentence |
| D-311 | 11067-11234 | row 8 (part) | one sentence in the paragraph of the line of the gear (damage of a piece kept piece by piece beside its wear; the backpack counts by kind); pair examples; Rationale; Rejected (backpack line naming each piece) |
| D-379 | 7702-7746 | the plan's row | one sentence added at the end of the third paragraph („Mocne wiązanie” adds at the making, from the maker's ranks, changes no piece made before); Relations + D-473; pair; Rationale |
| D-380 | 8547-8567 | the plan's row | one sentence added to the fourth paragraph ({n} is the wear of the piece in the main hand); pair; Rationale |
| D-451 | 12996-13010 | the plan's row | Relations only: the `TODO` became `derives from D-469`; binding sentences, Verification, Rationale and Rejected untouched |
| D-457 | 13080-13094 | the plan's row | one sentence added (of several fitting pieces, the one that came first, D-474); Relations + D-474; pair; Rationale |
| D-458 | 13095-13109 | the plan's row | one sentence added (the piece that came first; the piece the slot held goes in as the last); Relations + D-474; pair; Rationale |
| D-461 | 13138-13154 | row 6 | new paragraph (a cell for each piece kept piece by piece, in the order of arrival; numbers of the held piece above the pick); Relations + D-474; pair; Rationale |
| D-467 | 13185-13199 | the cycle's | one sentence added (blows left and limit are the piece's; the line of the gear gives that piece's damage beside its wear, one number, fits a page area 360 px wide); Relations + D-471; pair; Rationale |

## Entries: meaning in English and Polish, mark

- **D-469** (projected, in the words approved): The game's data say, for each kind of item, whether it is counted or kept piece by piece, and a piece of the latter carries numbers of its own. / Dane gry mówią o każdym rodzaju przedmiotu, czy jest liczony w sztukach, czy trzymany sztuka po sztuce z własnymi liczbami; dwa miecze to dwa różne miecze, a patyki i jagody zostają liczbą sztuk.
- **D-470** (projected, in the words approved): The numbers of a piece come from its maker and from chance at its making or winning. / Liczby sztuki biorą się z umiejętności wytwórcy i z losu przy wytworzeniu albo zdobyciu.
- **D-471** (row 2): Every number the data give a kind kept piece by piece is a number of the piece, and the wear counts at the piece. / Każda liczba, którą dane dają rodzajowi trzymanemu sztuka po sztuce, jest liczbą sztuki z wytwórcy i z losu, a zużycie liczy się przy sztuce.
- **D-472** (row 3, with question 8): The kind's number is the centre of an interval the width of which stands in the data, chance draws within it, and each skill level above the first moves it up by a bonus from the data. / Liczba rodzaju jest środkiem przedziału o szerokości z danych, los losuje w nim, a każdy poziom umiejętności ponad pierwszy przesuwa przedział w górę o premię z danych.
- **D-473** (row 4): A branch of the tree the making grows that raises a number acts at the making, for good, from the maker; combat branches act at the blow, from the striker. / Gałąź drzewa, którą rośnie wytworzenie, a która podnosi liczbę, działa przy wytworzeniu, na zawsze, z wytwórcy; gałęzie walki działają przy ciosie, z postaci, która uderza.
- **D-474** (row 5): Chest and backpack keep pieces in order of arrival, the game takes the first where it picks, „Wynieś” brings out the oldest and loses the newer. / Skrzynka i plecak trzymają sztuki w kolejności przybycia, gra bierze pierwszą, „Wynieś” wynosi najstarsze, a nowsze przepadają.
- **D-475** (row 7): The chest list of Siedziba names each piece with its numbers in order of arrival; the end-of-run window and the trip lists count pieces by kind. / Lista skrzynki w Siedzibie wymienia każdą sztukę z jej liczbami w kolejności przybycia; okno końca przejścia i listy planu wyprawy liczą sztuki po rodzaju.
- **D-476** (row 9): The game gives pieces by making only; one chance mechanism serves a made and a won piece. / Gra daje sztuki samym wytworzeniem; jeden mechanizm losu obsługuje sztukę zrobioną i zdobytą.
- **D-22** (the plan's row): The draw of a piece's numbers is a kind of draw of its own from the seed of the map run. / Losowanie liczb sztuki jest osobnym rodzajem losowania, z ziarna przejścia.
- **D-23** (the plan's row): Where the simulation picks among pieces of one kind it takes the one that came first. / Gdy symulacja wybiera spośród sztuk jednego rodzaju, bierze tę, która trafiła pierwsza.
- **D-144** (the plan's row): A strike deals the damage of the piece in the main hand where the weapon is kept piece by piece, and the kind's damage for the stick. / Cios zadaje obrażenia sztuki w ręce głównej, gdy broń jest trzymana sztuka po sztuce, a patyk — obrażenia rodzaju.
- **D-145** (the plan's row): The wear of a weapon kept piece by piece counts at the piece and breaks it at its own limit, repair gives blows back to the piece in the hand, and the character's count stays for the stick. / Zużycie broni trzymanej sztuka po sztuce liczy się przy sztuce i łamie ją przy jej własnej granicy, naprawa cofa ciosy sztuce w ręce, a licznik postaci zostaje dla patyka.
- **D-179** (the plan's row): „Zabierz” takes the pieces that came first to the chest, „Wynieś” brings those that came first to the backpack. / „Zabierz” bierze sztuki, które najwcześniej trafiły do skrzynki, „Wynieś” odkłada te, które najwcześniej trafiły do plecaka.
- **D-311** (row 8, with D-467): The line of the gear gives the damage of a piece kept piece by piece beside its wear, one number, within 360 px; the backpack line counts by kind. / Wiersz wyposażenia podaje obrażenia sztuki obok zużycia, jedną liczbą, i mieści się przy 360 px; wiersz plecaka liczy po rodzaju.
- **D-379** (the plan's row): „Mocne wiązanie” adds its blows at the making, from the maker's ranks, and changes no piece made before. / „Mocne wiązanie” dodaje ciosy przy wytworzeniu, ze stopni wytwórcy, i nie zmienia sztuk zrobionych wcześniej.
- **D-380** (the plan's row): {n} of „za małe zużycie: {n} z 10 ciosów” is the wear of the piece in the main hand. / {n} w „za małe zużycie: {n} z 10 ciosów” to zużycie sztuki w ręce głównej.
- **D-451** (the plan's row, relation only): its `TODO` relation became `derives from D-469`. / Relacja `TODO` zamieniona na `derives from D-469`.
- **D-457** (the plan's row): the fitting piece the action takes from the backpack is the one that came first to it. / Pasująca sztuka, którą czynność bierze z plecaka, to ta, która trafiła do niego pierwsza.
- **D-458** (the plan's row): „Załóż” takes the piece that came first to the backpack, and the piece the slot held goes into the backpack as the last. / „Załóż” bierze sztukę, która najwcześniej trafiła do plecaka, a sztuka z miejsca trafia do plecaka jako ostatnia.
- **D-461** (row 6): the pick holds a cell for each piece of the chest, with icon, name and its numbers, in order of arrival, and the numbers of the held piece stand above the pick. / Wybór ma komórkę dla każdej sztuki ze skrzynki, z ikoną, nazwą i jej liczbami, w kolejności przybycia, a liczby trzymanej sztuki stoją nad wyborem.
- **D-467** (the cycle's): the blows left and the limit read are those of the piece in the main hand where its weapon is kept piece by piece, and the line of the gear of a map run gives that piece's damage beside its wear, one number, within 360 px. / Pozostałe ciosy i granica to te sztuki w ręce głównej, gdy broń jest trzymana sztuka po sztuce, a wiersz wyposażenia na ekranie przejścia podaje jej obrażenia obok zużycia, jedną liczbą, i mieści się przy 360 px.

## Parts added that no row or projected entry gave (`the cycle's`)

- **D-467** is marked `the cycle's` (the plan lists it, no task row carries it). Beyond that, the sentence of row 8 about the damage "one number" and "360 px" stands in D-467, not in D-311, since D-311 had 580 binding words of 600 and the whole sentence did not fit (a first draft gave 626, an error). D-311 keeps the short sentence "The line gives the damage of a piece kept piece by piece beside its wear; the backpack counts by kind." (599 words in all). The orchestrator may prefer the request to say so: row 8 lands in two decisions.
- Pairs of examples (`- complies:` / `- violates:`) were added to D-22, D-23, D-144, D-145, D-179, D-311, D-379, D-380, D-457, D-458, D-461, D-467 and to the eight new decisions. They are kept only until a test of a later slice holds the sentence (each stands in the *Verification* of its entry at the line ranges above; the return step removes the part a test holds). They make no entry `the cycle's`, except as noted for D-467. The pair of D-467, word for word:
  - complies: a club of 22 blows that has lost 6 in the main hand reading „Tłuk — 16 z 22 ciosów” in the line of the gear of a map run and on the screen Postać, whatever limit and wear the other clubs of the character hold, and the line of the gear of a map run giving that club's damage beside its wear as one number within a page area 360 px wide
  - violates: the same club reading „Tłuk — 14 z 20 ciosów”, the limit of the data of its kind and the blows of the character's count for the kind; the line of the gear giving no damage of the club in the hand, or breaking over the width of a page area 360 px wide

## Choices (with the way rejected and its cost if wrong)

- New section instead of placing the eight decisions in "Trip plan, chest and items": that section's sentence covers trips and the chest only; cost if wrong: moving entries between sections changes no number.
- D-145: sentence 3 (the count) kept word for word and scoped by the new sentence 2 ("the count of blows that the next sentence gives is that of a weapon counted in pieces alone"), instead of inserting "counted in pieces" into it; the rejected way would have staled 16 test quotations. Cost if wrong: a reader may read sentence 3 first; it is clear from sentence 2 above it.
- D-144 and D-145 test quotations: 15 + 3 `decision:` lines were trimmed to the unchanged start of the sentence (D-144: "…and deals the damage"; D-145: "The stick and the club lose one blow of wear with each strike they deal"). The tests hold less now; slices 5, 6 and 8 rewrite them. I did not requote them to the new sentences, since they test the old behaviour of the club.
- D-461 *Rejected* and D-451 *Rejected* left untouched; D-474's Rationale says the order of arrival is no rule of the kind D-451 refuses (a pick by a property such as the best one), without changing D-451.
- D-476 states "has no way of winning one" as today's state (WAY-26 allows it where later work builds on it); the plan test may be read against its first sentence, since a later change that adds a way of winning replaces that sentence. Concern, not blocking.
- D-472 states no distribution of the draw (the row gives none); the exact numbers (width, bonus) are left to the data, as the row says.

## Concerns for the orchestrator and later steps

- D-451's *Verification* still says its second sentence "binds only once items are kept piece by piece and which no test can hold before they are", and carries a pair; after slice 4 or 5 holds it by a test, the return step should rewrite that part (the handoff allowed only *Relations* now).
- The *Verification* `tests:` clauses of D-145, D-379 and D-467 still describe the present tests (counts for the kind, effect of „Mocne wiązanie” at the blow, limit from the data); they stay true until slices 1, 5, 6, 8 and 10 rewrite those tests, then the return step must update them.
- D-461's *Rejected* has no way added for the pieces' pick (the source keeps none specific to the pick); D-475 holds Q7 a, D-311 holds the part of Q7 c that was not taken.
- The plan holds no invariant, glossary, environment-fact or part-map entry, and I found none needed: "kept piece by piece" is defined by D-469 itself and no glossary term uses "piece" in another meaning.

## Reach beyond this handoff

- `.the-way/elements/decisions/template.md`, `.the-way/elements/common/rules.md`, `.the-way/elements/common/way_of_working.md`, `.the-way/elements/decisions/examples.md` and `.the-way/elements/decisions/skill/{read,decide_entry,projected}.md` — named by the decisions skill; `foundations/decisions.md` WAY-03 of the-way as the example form.
- `.the-way/elements/common/foundation_check.py` (lines 60-130, 755-830) — to learn when a changed decision counts as held and how quotations and word limits are checked.
- `foundations/invariants.md` (`map-run-repeatability`, `simulation-randomness`, `trip-transfer`) and `foundations/glossary.md` (grep for "piece") — to check that no invariant sentence or glossary term collides with the changed decisions.
- `guidelines/testing.md` lines 355-380 (running one test file); `package.json`/`npm ci` to run tests in the worktree.
- `a note in the author's private notes` — personal rules read before scripts and commit.
- Scripts under `.runs/foundation/` (`quotes.py`, `quotes2.py`, `fixq.py`, `wc.py`, outputs `check*.txt`, `newsection.txt`, `quotes*.txt`, `npm-ci.txt`) stay as working copies in the ignored directory; no worktree or clone was made, so nothing to remove. Remainder: none.

## Unread material

- `guidelines/testing.md`: read lines 355-380 only (90 KB); my test changes are comment lines only.
- `.runs/task-cycles/przedmioty-jako-egzemplarze/task.md`: read whole. The handoff's index (`.runs/orchestrator/index.md`) read lines 1-824 (whole).
- Decisions D-183, D-190, D-455, D-456 and D-452 *Rejected*: read in the whole-log pass of the Gear section (D-451 to D-467 whole); D-183 and D-190 only from the index text.

## Searches not found or unclear

- none that blocked; one unclear point: row 8 says the line "holds at the page area of 360 px"; I wrote "fits a page area 360 px wide" and gave no rule beyond it (no reading of "fits" as "does not break into several lines" was added, since the row does not say it).
