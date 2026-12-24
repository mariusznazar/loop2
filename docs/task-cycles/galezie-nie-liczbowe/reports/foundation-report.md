# Foundation entries — report

- **Status:** done

## Files and commit

- `foundations/decisions.md` +301 −104, `foundations/environment_facts.md` +30 −0, `foundations/invariants.md` +1 −1; commits 3d0559c2 (these counts) and 731f7423 (D-144 alone, the correction below). No product code and no test changed. Most removed lines are lines of *Verification*, *Relations* and *Rejected* rejoined with their additions; the binding sentences of standing entries were kept and got sentences of their own beside them. Not added but reworded: the titles of D-376 and D-379, and one clause of the *Rationale* of D-290 („holds the three spells” → „holds the spells”, no longer three).

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors" (it also checks the sentences the tests quote). Run on the working tree right before the commit; the same content was committed.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, "0 errors".
- Not run: `npm test`, build, type check, any test and any `progression` measurement — the handoff forbids the gate and the measurement, and only `foundations/` changed.
- No check ran longer than 15 minutes.
- Own-work check: limits of 600 words and 3 sentences a paragraph — the foundation check reports none over. Tightest now: D-145 596, D-144 587, D-363 556, D-121 541, D-289 521. The three archived icon pages left unconfirmed at first were fetched again and hold the titles. A script of my own that compared the quotations a second time failed on the encoding of its input and gave no result; the foundation check above is the evidence for them.
- No behaviour a user sees changes: only documents did.

## Entries

`projected` marks an entry that comes from *Decisions in play* or *To do* of the task through the plan, with no row of *Settlements to record*. The test files are the ones the plan names; the slice that makes each stands in brackets.

| Plan row | Entry | Mark | Meaning (English) | Znaczenie (po polsku) | Tests the plan names |
|---|---|---|---|---|---|
| Foundation entries, row 1 | D-770 (new) | row 1 | Every tree of a character skill has at least one branch that is no number. | Każde drzewo umiejętności ma co najmniej jedną gałąź, która nie jest liczbą. | `tests/sim/skills.test.mjs`, `tests/sim/tiers.test.mjs`, `tests/view/knowledge-trees.test.mjs` (1), `tests/view/character-skills.test.mjs` (22) |
| Foundation entries, row 2 | D-771 (new) | row 4 | „Kopnij w łapę” lowers each blow of the creature by a third of its strength until the encounter ends, once, and never to zero by itself. | „Kopnij w łapę” osłabia każdy cios stworzenia o jedną trzecią do końca walki, raz na walkę, i samo nie sprowadza ciosu do zera. | `tests/sim/paw-kick.test.mjs` (7) |
| Foundation entries, row 3 | D-772 (new) | row 8 | The seven new branches cost 3 points each, have one rank, and give the named action, condition or rule. | Siedem nowych gałęzi kosztuje po 3 punkty, ma jeden stopień i daje nazwaną czynność, warunek albo zasadę. | `tests/sim/skills.test.mjs`, `tests/sim/tiers.test.mjs` (1, 17), `tests/view/character-skills.test.mjs`, `tests/view/knowledge-trees.test.mjs` (22) |
| Foundation entries, row 4 | D-773 (new) | rows 10, 13, 16, 17 | „Wielka odnowa” takes 40 minutes and 30 nature energy and brings the weapon and the shield in the hands back to half of their wear. | „Wielka odnowa” za 40 minut i 30 energii natury cofa zużycie broni i tarczy w rękach do połowy. | `tests/sim/great-renewal.test.mjs` (5) |
| Foundation entries, row 5 | D-774 (new) | rows 11, 14 | „Rzuć” deals three times the damage of a made weapon, which is then lost. | „Rzuć” zadaje trzykrotne obrażenia zrobionej broni, która potem przepada. | `tests/sim/throw.test.mjs` (8) |
| Foundation entries, row 6 | D-775 (new) | rows 12, 15, 17 | „Przywołaj” brings one berry or mushroom from the nearest revealed tile in reach for 35 nature energy. | „Przywołaj” za 35 energii natury sprowadza jedną jagodę albo grzyb z najbliższego odkrytego kafelka w zasięgu. | `tests/sim/summon.test.mjs` (6) |
| Foundation entries, row 7 | D-68 | row 2 | A campfire that does not burn can be taken apart in 10 minutes for 3 sticks. | Niepalące się ognisko można rozebrać w 10 minut za 3 patyki. | `tests/sim/dismantle.test.mjs`, `tests/sim/campfire.test.mjs` (4) |
| Foundation entries, row 8 | D-58 | row 3 | Food eaten at a burning campfire slows cooling by 50 % for 60 minutes, under the cap clothing has. | Jedzenie zjedzone przy palącym się ognisku spowalnia stygnięcie o 50 % na 60 minut, pod wspólnym limitem z ubraniem. | `tests/sim/warm-meal.test.mjs` (12) |
| Foundation entries, row 9 | D-71 | row 18 | The order of a game minute now names clothing, the minute of the warm meal and the loot before the completion. | Kolejność minuty gry wymienia teraz ubranie, minutę ciepłego posiłku i łup przed sprawdzeniem ukończenia. | `tests/sim/warm-meal.test.mjs`, `tests/sim/clothing.test.mjs` (12), `tests/sim/held-items.test.mjs` (24) |
| Foundation entries, row 10 | D-480 | projected | Linked to D-71; no new meaning. | Dopisane powiązanie z D-71, bez nowej treści. | none |
| Foundation entries, row 10 | D-481 | projected | Linked to D-71; „Wielka odnowa” takes back wear of a shield. | Powiązanie z D-71; „Wielka odnowa” cofa zużycie tarczy. | `tests/sim/great-renewal.test.mjs` (5) |
| Foundation entries, row 11 | D-119 | row 5 | A condition a branch opens is open only to the character that bought the branch. | Warunek z gałęzi ma tylko postać, która ją kupiła. | `tests/sim/branch-condition.test.mjs`, `tests/sim/repertoire.test.mjs` (10) |
| Foundation entries, row 11 | D-120 | row 5 | A rule holding such a condition is passed over like one with an action of a branch not bought. | Regułę z takim warunkiem program pomija jak regułę z czynnością niekupionej gałęzi. | `tests/sim/branch-condition.test.mjs` (10) |
| Foundation entries, row 11 | D-195 | row 5 | Such a condition enters the Understanding with its tree. | Taki warunek wchodzi do Zrozumienia razem ze swoim drzewem. | `tests/sim/tree-entry.test.mjs`, `tests/sim/discovery.test.mjs` (20), `tests/view/discovery-band.test.mjs` (22) |
| Foundation entries, row 12 | D-376 | row 6 | „Napaść możliwa za mniej niż” takes 1 to 240 minutes, 40 at first, and says when an attack becomes possible, not when it comes. | „Napaść możliwa za mniej niż” przyjmuje od 1 do 240 minut, na początku 40, i mówi, kiedy napaść stanie się możliwa, a nie kiedy przyjdzie. | `tests/sim/attack-possible.test.mjs` (9), `tests/sim/conditions.test.mjs` (9, 18), `tests/sim/data.test.mjs` (18) |
| Foundation entries, row 13 | D-495 | row 7 | Seven skills give two more points, at further thresholds. | Siedem umiejętności daje dwa punkty więcej, przy dalszych progach. | `tests/sim/skills.test.mjs` (1, 17) |
| Foundation entries, row 13 | D-496 | row 7 | The seven new branches open at level 4. | Siedem nowych gałęzi otwiera się na poziomie 4. | `tests/sim/tiers.test.mjs` (1, 17) |
| Foundation entries, row 14 | D-379 | projected | Its title names D-772 among the decisions with other branches. | Tytuł wymienia D-772 wśród decyzji o innych gałęziach. | none |
| Foundation entries, row 15 | D-479 | row 17 | Taking a campfire apart grows „Wytwarzanie ogniska”. | Rozebranie ogniska rozwija „Wytwarzanie ogniska”. | `tests/sim/dismantle.test.mjs` (4) |
| Foundation entries, row 15 | D-150 | row 17 | The kick at the paw grows „Kopanie”, a throw „Walka bronią jednoręczną”. | Kop w łapę rozwija „Kopanie”, a rzut „Walkę bronią jednoręczną”. | `tests/sim/paw-kick.test.mjs` (7), `tests/sim/throw.test.mjs` (8) |
| Foundation entries, row 16 | D-147 | row 19 | The fight's paragraph names the weapon thrown. | Akapit walki nazywa rzuconą broń. | `tests/view/combat-line.test.mjs` (15) |
| Foundation entries, row 17 | D-140 | projected | An effect may last to the end of the encounter with no number of turns. | Skutek może trwać do końca walki bez liczby tur. | `tests/sim/paw-kick.test.mjs`, `tests/sim/combat-effects.test.mjs` (7) |
| Foundation entries, row 17 | D-141 | projected | The minutes of a warm meal stand still in an encounter. | Minuty ciepłego posiłku stoją podczas walki. | `tests/sim/warm-meal.test.mjs` (12) |
| Foundation entries, row 17 | D-309 | projected | A second „Kopnij w łapę” reads „trwa walka”. | Drugie „Kopnij w łapę” ma powód „trwa walka”. | `tests/sim/paw-kick.test.mjs` (7) |
| Foundation entries, row 18 | D-143 | projected | The first attack also brings the kick, the throw and the new condition. | Pierwsza napaść odsłania też kopa w łapę, rzut i nowy warunek. | `tests/sim/combat-discovery.test.mjs` (19) |
| Foundation entries, row 18 | D-121 | projected | A summoned thing reveals what a gathered one does. | Przywołana rzecz odsłania to samo co zebrana. | `tests/sim/summon.test.mjs` (6), `tests/sim/discovery.test.mjs` (20) |
| Foundation entries, row 19 | D-144 | projected | Points to D-774 and D-771. | Odsyła do D-774 i D-771. | none |
| Foundation entries, row 19 | D-145 | projected | „Wielka odnowa” also gives wear back; a thrown weapon leaves the hand unbroken. | „Wielka odnowa” też cofa zużycie; rzucona broń opuszcza rękę bez pęknięcia. | `tests/sim/great-renewal.test.mjs` (5), `tests/sim/throw.test.mjs` (8) |
| Foundation entries, row 19 | D-451 | projected | „Wielka odnowa” acts on the hands only, not on the backpack or the chest. | „Wielka odnowa” działa tylko na rzeczy w rękach, nie w plecaku ani w skrzynce. | `tests/sim/great-renewal.test.mjs` (5) |
| Foundation entries, row 20 | D-25 | projected | „Przywołaj” has the reach of „Wyczuj”. | „Przywołaj” ma zasięg „Wyczuj”. | `tests/sim/summon.test.mjs` (6) |
| Foundation entries, row 21 | D-289 | projected | The condition of a branch not bought is greyed; „Rzuć” and „Przywołaj” are greyed with no known target. | Warunek niekupionej gałęzi jest wyszarzony; „Rzuć” i „Przywołaj” są wyszarzone bez znanego celu. | `tests/view/branch-picks.test.mjs` (16) |
| Foundation entries, row 21 | D-300 | projected | The sign beside such a condition is always ✗. | Znak przy takim warunku to zawsze ✗. | `tests/sim/condition-marks.test.mjs`, `tests/sim/rule-signs.test.mjs` (10), `tests/view/rule-signs.test.mjs` (16) |
| Foundation entries, row 21 | D-310 | projected | A rule with such a condition reads „gałąź niewykupiona”. | Reguła z takim warunkiem ma powód „gałąź niewykupiona”. | `tests/sim/branch-condition.test.mjs`, `tests/sim/rule-signs.test.mjs` (10) |
| Foundation entries, row 22 | D-290 | projected | Gives the five actions and the condition their places in the picks. | Daje pięciu czynnościom i warunkowi miejsca w wyborach. | `tests/view/branch-picks.test.mjs` (16), `tests/sim/rule-pick-data.test.mjs` (17), `tests/view/rule-picks.test.mjs` (21) |
| Foundation entries, row 22 | D-306 | projected | „Przywołaj” has the map note under its targets, „Rzuć” none. | Pod celami „Przywołaj” stoi uwaga o mapie, pod celami „Rzuć” żadna. | `tests/view/branch-picks.test.mjs` (16) |
| Foundation entries, row 22 | D-363 | projected | The price of „Rzuć” is one piece of its target. | Ceną „Rzuć” jest jedna sztuka celu. | `tests/view/branch-picks.test.mjs` (16) |
| Foundation entries, row 23 | D-318 | projected | The mage goes to the campfire to take it apart, and stays for the two spells. | Mag idzie do ogniska, żeby je rozebrać, a przy obu czarach zostaje na miejscu. | `tests/view/scene-picture.test.mjs` (14) |
| Foundation entries, row 24 | D-365 | projected | The icon of a summoned thing flies to the mage. | Ikona przywołanej rzeczy leci do maga. | `tests/view/scene-picture.test.mjs` (14) |
| Foundation entries, row 24 | D-367 | projected | „Przywołaj” counts as a gathering; „Rozbierz — ognisko” shuts the effect out. | „Przywołaj” liczy się jak zbieranie, a „Rozbierz — ognisko” wyklucza efekt. | `tests/view/scene-picture.test.mjs` (14) |
| Foundation entries, row 25 | D-380 | projected | The reason about the place stands before „plecak pełny”. | Powód o miejscu stoi przed „plecak pełny”. | `tests/sim/dismantle.test.mjs` (4), `tests/sim/summon.test.mjs` (6) |
| Foundation entries, row 26 | D-450 | projected | The explanation of temperature ends with the sentence of the warm meal. | Objaśnienie temperatury kończy się zdaniem o ciepłym posiłku. | `tests/view/body-row-explanation.test.mjs` (15) |
| Foundation entries, row 27 | D-443 | projected | *Verification* only: a new weapon or food becomes a target of „Rzuć” or „Przywołaj” from its data. | Tylko *Verification*: nowa broń albo jedzenie z danych staje się celem „Rzuć” albo „Przywołaj”. | `tests/sim/action-targets.test.mjs` (18) |
| Foundation entries, row 28 | `game-icons-crowbar-title`, `game-icons-foot-trip-title`, `game-icons-anvil-impact-title`, `game-icons-thrown-knife-title`, `game-icons-magnet-title` (new) | projected | The titles of the five icons on their pages, each read today and in an archived copy. | Tytuły pięciu ikon na ich stronach, odczytane dziś i w kopiach archiwalnych. | none |
| Foundation entries, row 29 | `icon-credits` | projected | *Rests on* names the five facts; its sentence is unchanged. | *Rests on* wymienia pięć faktów; zdanie bez zmian. | `tests/view/icon-credits.test.mjs` (13) |
| Foundation entries, row 30 | `program-closed-lists` | projected | Stands already; not changed. | Stoi już; bez zmian. | `tests/sim/program-closed-lists.test.mjs` (17) |
| none | D-196 | the cycle's | Outside a map run a bought branch opens no condition in the editor's offer, as it opens no action. | Poza przejściem mapy kupiona gałąź nie otwiera w edytorze warunku, tak jak nie otwiera czynności. | `tests/view/branch-picks.test.mjs` (16) |
| none | D-387 | the cycle's | Its number of cooling is the one of a body with no warm meal. | Podana tam liczba stygnięcia dotyczy ciała bez ciepłego posiłku. | `tests/sim/warm-meal.test.mjs` (12) |

No pair of examples was added to the two entries marked `the cycle's`.

**For the return step.** The pairs `complies:` / `violates:` in D-770 to D-775 and the clauses „For …, which no test holds yet, an agent compares …” added to the changed entries are temporary: they stand until the tests above hold their sentences, and then a `tests:` clause takes their place. Where a pair was joined to an older one, only the part after the last semicolon is this task's. Of D-770 and D-772 the return step checks whether the planned tests hold every example; one they do not hold stays and makes the entry `the cycle's`.

## Reaches beyond the dispatch

- D-196 and D-387, one sentence each, outside the 30 rows: both would have said something untrue once the condition and the warm meal exist.
- Read beside the named files: the slices of the plan, for the test files; entries near the changed ones, for collisions. No collision was found.

## Choices

- Test files stand in this report and not in *Verification*: the handoff asks for the names, while the decisions' template forbids a path or a test name there. Way rejected: names in the entries. Cost if wrong: one edit of the entries.
- D-770 stands at the end of its section and links to D-493, not right beside it, because the template puts a new entry at the end of its section. Cost if wrong: moving one block.
- D-144, corrected on the orchestrator's message after 3d0559c2: the pointer sentence of 10 words is gone, so its binding sentences are those of `main` (587 words, 13 left for the enchanting task), and its *Relations* gained `derives from D-771 · derives from D-774`. These two links run against the decisions' template, which writes a relation in the entry that depends on the other: D-771 and D-774 already name D-144, so each pair now names each other. The foundation check does not report it. Way rejected: no link in D-144, the two reverse links alone. Cost if wrong: taking the two links out.
- The titles: D-376 names the next attack, since its question now covers it.
- *Rejected* of an addition reads „what was weighed is unknown” where the task keeps no ways for it.

## Working copies

- `.runs/foundation` — helper scripts and extracts; removed before the return.

## Other places that state what changed

Searched, outside the-way: the list of decisions in the title of D-379, the old title of D-376, „holds the three spells”, and the identifiers of the changed decisions in every tracked file.

- Named only, outside my files: `AGENTS.md:19`, `.claude/skills/loop2-balance/SKILL.md:446`, `.agents/skills/loop2-balance/SKILL.md:446` list the decisions of the branches' prices without D-772 (Slice 25 changes them).
- Named only, outside my files: comments in `src/browser/` cite the changed decisions in about 65 files. I did not read each against the new text; those I saw in `src/browser/sim/combat.ts` and `src/browser/sim/program.ts` describe today's code and are for the slices that change it.
- Changed: D-196 and D-387, as above.
- Code taken over: none.

**Unread material:** none

**Searches not found or unclear:**

- The handoff file did not exist at the first read and appeared moments later.
- The handoff asks to name the test files in *Verification*, while the decisions' template allows no path, test name or number there.
- D-387 and D-196 state what the task changes and stand in no row of the plan's *Foundation entries*.

## Problems

- The first runs of my helper script failed before it wrote anything (a faulty regular expression); the entries come from one clean run after the repair.
