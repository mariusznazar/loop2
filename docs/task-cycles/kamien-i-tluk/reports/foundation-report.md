# Foundation report — the plan's *Foundation entries* (foundation step), task kamien-i-tluk

**Status:** done with concerns

## Commits (branch `task/kamien-i-tluk`, range from `71cb1f1c`)

- `3b95cc34` — docs: the five game-icons title facts, `icon-credits` resting on them, the fox in `lpc-bears-deer-lions-licence`
- `14b879ea` — docs: the decisions of the task and the `decision:` lines of the tests that quote a changed sentence
- `dea58c3d` — docs: a wording fix in D-145 (the repair takes nothing from the backpack into an empty hand)

Files changed (`git diff --numstat 71cb1f1c..HEAD`): `foundations/decisions.md` +218 −98 · `foundations/environment_facts.md` +32 −2 · `foundations/invariants.md` +1 −1 · 18 test files, comment lines `// decision:` only (66 lines rewritten, no other line of a test touched): `tests/sim/combat.test.mjs`, `completion.test.mjs`, `data.test.mjs`, `discovery.test.mjs`, `encounters.test.mjs`, `gear-combat-wear.test.mjs`, `gear-combat.test.mjs`, `gear-state.test.mjs`, `gear-wear.test.mjs`, `pressure.test.mjs`, `rule-signs.test.mjs`, `saved-game.test.mjs`, `skills.test.mjs`, `tending.test.mjs`, `tests/view/character-skills.test.mjs`, `pressure-pick.test.mjs`, `run-header.test.mjs`, `status-row.test.mjs`. Total +317 −167.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` (no switch) — exit 1, **6 errors**, all of one kind: a test's `decision: D-145` line quoting the removed sentence „A stick stays in the main hand after a strike, with its condition unchanged.” Left alone as the handoff says (see *Citations left for the slices*). No other error: every entry, every limit of sentences and words, every other citation passes. Run after the last commit.
- `npx prettier --check` on the 18 changed test files — exit 0. `npx eslint` on the same files — exit 0.
- No product test run (not mine, as the handoff says).

## Citations left for the slices

Each quotes „A stick stays in the main hand after a strike, with its condition unchanged.”, a sentence D-145 no longer holds; no sentence of the new D-145 says what these tests assert (a stick serving strikes with no change), so only the slice that changes what the test holds can make the line true — by removing the D-145 line where the test holds only the strike's taking of its weapon (D-144, D-457, which these tests already cite beside it), or by quoting the wear sentence where the slice adds an assertion of wear:

- `tests/sim/combat.test.mjs:46` („four stick strikes defeat the wolf…”) — Slice 4 (changes this file) or Slice 13
- `tests/sim/encounters.test.mjs:373` — Slice 6
- `tests/sim/gear-combat.test.mjs:63`, `:80`, `:219` — Slice 6
- `tests/sim/gear-combat-wear.test.mjs:154` — Slice 13

Recommendation: the orchestrator names these six lines in the handoffs of Slices 4, 6 and 13; until then the foundation check fails with these 6 errors.

## Entries written

Each with one sentence of its meaning in English and in Polish, and its mark.

1. **D-136** — *projected* (written whole as the definition gives it: text, *Rationale*, *Rejected*; *Verification* the log's, with a pair of examples for the pieces in the backpack, kept until Slice 17's test holds it).
   - EN: A map's solving condition may also be a number of pieces of an item in the backpack at the completion, alone or with a streak and beaten attacks.
   - PL: Warunek rozwiązania mapy może być też liczbą sztuk przedmiotu w plecaku w chwili domknięcia, sam albo z passą i napaściami.
2. **D-145** — *rows 1 and 2* (plus „Restart”/„Zakończ” leaving the counts, To do 6, and the repair taking nothing into an empty hand, To do 8 — both given by the task, not by me).
   - EN: The stick and the club lose a blow with each strike and break at their data's limit; the character holds one count per kind of weapon across map runs, reset by a break and by a death that takes the gear; the branch „Naprawa” opens „Napraw — {rzecz}”, which out of combat uses a rope, lasts 10 minutes, gives back 10 blows and waits for 10 lost blows.
   - PL: Patyk i tłuk tracą cios zużycia z każdym ciosem i pękają na granicy z danych; postać trzyma jeden licznik na rodzaj broni między przejściami, zerowany pęknięciem i śmiercią, która zabiera wyposażenie; gałąź „Naprawa” otwiera „Napraw — {rzecz}”, która poza walką zużywa sznur, trwa 10 minut, cofa 10 ciosów i czeka na 10 straconych ciosów.
   - *Rejected* removed „importing weapon breakage together with combat”, as the task says it stops being a reason.
3. **D-144** — *row 6* (the damage 6 and 12 and the wear per strike from To do 5 and *Decisions in play*, D-144).
   - EN: The strike is „Uderz — {rzecz}” with the data's weapons as targets, takes the named weapon from the main hand (from the backpack into an empty hand), is not carried out with another weapon in the hand, deals the weapon's damage (stick 6, club 12) plus ranks, and the swap is made by „Załóż”.
   - PL: Cios to „Uderz — {rzecz}” z bronią z danych jako celami, bierze nazwaną broń z ręki głównej (z plecaka do pustej ręki), nie wykonuje się przy innej broni w ręce, zadaje obrażenia broni (patyk 6, tłuk 12) z gałęziami, a zamianę robi „Załóż”.
4. **D-150** — *row 7*. EN: „Uderz — {rzecz}” with every target grows „Walka bronią jednoręczną”. PL: „Uderz — {rzecz}” z każdym celem rozwija „Walka bronią jednoręczną”.
5. **D-379** — *rows 3, 4 and 8* (heading „nine” → „ten”).
   - EN: The tenth skill „Wytwarzanie prostych narzędzi” gives levels at 5, 15 and 35 with „Mocne wiązanie”, „Sprawne ręce” and „Naprawa”, the two numerical branches taking their targets from the data, and „Mocniejszy cios” adds 2 to a blow with any weapon.
   - PL: Dziesiąte drzewo „Wytwarzanie prostych narzędzi” daje poziomy przy 5, 15 i 35 z gałęziami „Mocne wiązanie”, „Sprawne ręce” i „Naprawa”, gałęzie liczbowe biorą cele z danych, a „Mocniejszy cios” dodaje 2 każdej broni.
6. **D-380** — *row 23* and *row 6* (the strike's reason).
   - EN: The strike with another weapon in the hand reads „w ręku: {rzecz}”; „Napraw — {rzecz}” reads „w ręku: {rzecz}”, „w ręku: nic”, „za małe zużycie: {n} z 10 ciosów” and „brakuje 1 × sznur”, in that order.
   - PL: Cios przy innej broni w ręce mówi „w ręku: {rzecz}”; „Napraw — {rzecz}” mówi „w ręku: {rzecz}”, „w ręku: nic”, „za małe zużycie: {n} z 10 ciosów” i „brakuje 1 × sznur”, w tej kolejności.
7. **D-290** — *row 14*. EN: „Uderz” replaces „Uderz — patyk” in „Żywność i walka”, and „Napraw” stands after „Wytwórz” in „Wytwarzanie”. PL: „Uderz” zastępuje „Uderz — patyk” w „Żywność i walka”, a „Napraw” stoi za „Wytwórz” w „Wytwarzanie”.
8. **D-363** — *the cycle's* (from the task's *Decisions in play*, D-363, Q2; no row). EN: The price of „Napraw”, one rope, is read at the target, the cell showing none, as „Napraw — Tłuk (1 sznur)”. PL: Cenę „Napraw”, jeden sznur, gracz czyta przy celu, komórka jej nie ma, jak „Napraw — Tłuk (1 sznur)”.
9. **D-121** — *row 13* (stone among the items a revealed tile adds, from To do 4). EN: The first gathered fibre reveals the rope, the first gathered stone the club, the first fox attack the fox, and „Napraw” comes with its tree. PL: Pierwsze zebrane włókno odsłania sznur, pierwszy kamień — tłuk, pierwsza napaść lisa — lisa, a „Napraw” przychodzi z drzewem.
10. **D-133** — *row 11*. EN: The bar's third requirement is „{Przedmiot} w plecaku {count}/{required}”, after the streak and the attacks. PL: Trzeci wymóg paska to „{Przedmiot} w plecaku {count}/{required}”, za passą i napaściami.
11. **D-327** — *row 12*. EN: „Żąda” holds a row „{n} × {przedmiot} w plecaku” with the item's icon and the sentence of the same minute under it. PL: „Żąda” ma wiersz „{n} × {przedmiot} w plecaku” z ikoną i pod nim zdanie o tej samej minucie. To fit the limit of 300 words a paragraph, I reworded the first paragraph shorter with no change of meaning (no test quotes past its first words).
12. **D-456** — *row 15*. EN: The club fits the main hand, stone and rope fit no slot, and „Uderz — {rzecz}” takes its weapon from the main hand alone. PL: Tłuk pasuje do ręki głównej, kamień i sznur do żadnego miejsca, a „Uderz — {rzecz}” bierze broń tylko z ręki głównej.
13. **D-340** — *row 16* (the order of the entries in an encounter from To do 6). EN: A break gives „{Przedmiot} pękł” at the strike's minute after the encounter's paragraph, the refill reads „Bierze {przedmiot} z plecaka do ręki”, and the entries follow the order of the turns. PL: Pęknięcie daje „{Przedmiot} pękł” w minucie ciosu za akapitem starcia, uzupełnienie brzmi „Bierze {przedmiot} z plecaka do ręki”, a wpisy idą w kolejności tur.
14. **D-466** — *the cycle's* (from *Decisions in play*, D-466; no row). EN: The example of the maps of Las ends with Las — jar, and Zbocze, of the region „Zbocze”, stands between Las — głębiej IV and Las — matecznik. PL: Przykład map Lasu kończy się jarem, a Zbocze z regionu „Zbocze” stoi między Lasem — głębiej IV a matecznikiem.
15. **D-401** — *row 22* (a new paragraph). EN: Before the editor's check the reader translates a kind of action a change rewrote into its successor with the same item, „Uderz — patyk” into „Uderz — Patyk”, and changes nothing else. PL: Przed sprawdzeniem edytora czytnik przekłada rodzaj czynności przepisany przez zmianę na następcę z tym samym przedmiotem, „Uderz — patyk” na „Uderz — Patyk”, i nic więcej nie zmienia.
16. **D-443** — *the cycle's* (*Verification* only, from *Decisions in play*, D-443). EN: Its verification reads a program with the former „Uderz — patyk” as „Uderz — Patyk”. PL: Jej weryfikacja czyta program z dawnym „Uderz — patyk” jako „Uderz — Patyk”.
17. **D-467 (new)** — *the cycle's* (row 9 with the place the orchestrator settled: the line under the tiles, the pick's header, the tile's accessible name). Section „Gear of a character”.
    - EN: The player reads „{Przedmiot} — {n} z {limit} ciosów” for the weapon in the main hand in the gear line of a map run and, on the screen Postać, in a line under the tiles and in the main hand's pick header, the tile keeping its icon and carrying the count in its accessible name.
    - PL: Gracz czyta „{Przedmiot} — {n} z {limit} ciosów” przy broni w ręce głównej w wierszu wyposażenia na ekranie przejścia, a na ekranie Postać w linii pod kafelkami i w nagłówku wyboru ręki; kafelek ma samą ikonę, a liczbę podaje w nazwie dla czytnika ekranu.
    - *Rejected* holds the way Q5 keeps (only the chronicle's entry), as the template gives for an entry of the cycle with a statement of the human naming the ways.
18. **D-468 (new)** — *row 10* (the two exclusions — the measured map, an unsolvable map — come from To do 13 of the task). Section „Balance measurement”.
    - EN: Both rows of a wall's comparison use the check's character and seeds and the stock of the same function over the check's candidates widened by the maps a map of the wall's chain opens (for the jar: Zbocze and Las — głębiej II), leaving out the measured map and an unsolvable one; the check itself stays with the chain.
    - PL: Oba wiersze porównania ściany mierzą postacią i ziarnami sprawdzenia, z zapasem tej samej funkcji z kandydatów poszerzonych o mapy, które otwiera któraś mapa łańcucha (dla jaru Zbocze i Las — głębiej II), bez samej mapy i mapy nierozwiązywalnej; samo sprawdzenie zostaje przy łańcuchu.
19. **game-icons-rock-title, game-icons-rope-coil-title, game-icons-wood-club-title, game-icons-fox-head-title, game-icons-auto-repair-title** — *the cycle's*. EN: The pages of the five icons on game-icons.net name them „Rock icon” (Lorc), „Rope coil icon” (Delapouite), „Wood club icon” (Delapouite), „Fox head icon” (Lorc), „Auto repair icon” (Lorc). PL: Strony pięciu ikon na game-icons.net nadają im te tytuły i tych autorów. Each heading checked on the live page (2026-11-29) and in the latest archived copy found through the CDX index (rock 2026-10-25, rope-coil 2026-08-01, wood-club 2026-01-05, fox-head 2025-11-13, auto-repair 2026-10-14). The author folders: `lorc/rock`, `delapouite/rope-coil`, `delapouite/wood-club`, `lorc/fox-head`, `lorc/auto-repair` (the other author's folder answered 404 for each). Lorc and Delapouite are both in `game-icons-licence`.
20. **icon-credits** — *the cycle's*: its *Rests on* gains the five facts. Its sentence is unchanged.
21. **lpc-bears-deer-lions-licence** — *the cycle's* (extended with the fox). EN: The pack's page also lists foxes of 64 × 64 pixels, red and arctic, in rows of walk animation. PL: Strona paczki wymienia też lisy 64 × 64, rudego i polarnego, w rzędach animacji chodu. Re-read 2026-11-29; every passage stands on the live page, and the archived copy of 2026-04-12 already cited holds the fox passage too.

Consequential edits, each *the cycle's* — a sentence naming what this change rewrites:

- **D-143** (binding sentence): the first wolf attack brings „Uderz” in place of „Uderz — patyk” (the strike's kind goes, Q4). Nine test lines quoting it brought in line.
- **D-310** (*Verification* examples and *Rationale* only): „Uderz — patyk” → „Uderz — Patyk” / „Uderz — {rzecz}”.
- **D-187** (*Rationale* only): its clause „the cost for which D-136 rejects a kind of solving condition no map asks for” went, since D-136 no longer rejects it (the definition itself names D-187 among the entries the change of D-136 reaches).

Pairs of examples added only until a test of a later slice holds the sentence (they do not make the entry the cycle's; the return step removes them): D-136 (Slice 17), D-133 (Slice 17), D-327 (Slice 21), D-144 (Slice 4), D-145 (Slices 12–15), D-150 (Slice 4), D-379 (Slices 4, 11, 15), D-380 (Slices 4, 15), D-290 (Slice 26), D-363 (Slice 26), D-121 (Slices 3, 15, 18), D-456 (Slices 3, 4), D-340 (Slices 23, 24), D-466 (Slice 20), D-401 (Slice 5), D-467 (Slice 25), D-468 (Slice 27). The `tests:` clauses were brought to what tests hold at the end of the change (e.g. „Uderz — Patyk” in D-144, D-150, D-380, D-143); the clause is not read by the script.

## The fox's pack

The fox comes from the pack D-271 already names, „[LPC] bears, deer, lions and more” (tapatilorenzo, CC-BY 4.0):

- The pack's page (https://opengameart.org/content/lpc-bears-deer-lions-and-more, read 2026-11-29) holds under Sprite Info: "Fox sprites (64x64). Red fox, arctic fox. Each row is a walk animation. Foxes are designed for 48x48 but were slightly too long." Its tags include `fox` and `foxes`; its licence is CC-BY 4.0; its notice says that work not derived from Sevarihk's may be used under CC0, and a comment on the page says "(Also the fox is original too)" (who wrote it I did not check).
- The pack's zip, `lpc_animals_2022_v1.1.zip` (downloaded only to list its names, then removed), holds `individual creature spritesheets/fox, woods.png`, `fox, arctic.png`, their shadows, `combined creature spritesheets/fox 64x64.png` and `fox rescales (extra).png` — the same names as in `the old game's repository, assets\lpc-animals\individual creature spritesheets\`.

So, as the plan's conditional rows give: D-271 is **not** changed (its first sentence already names the pack for the scene's pictures), no new licence fact, no change of `sprite-credits` (it already rests on `lpc-bears-deer-lions-licence`) and no new row of „External context” (`foundations/part_map.md:236` already holds the pack). The fact `lpc-bears-deer-lions-licence` gains the fox. D-271 and `sprite-credits`, which name the fact, were checked against its new sentence and stay true.

**Concern for Slices 18–19:** the page says the fox sheets hold **walk animation only** — no attack and no death rows, unlike the bear ("rows 1-4: walk · rows 5-8: attack · rows 9-12: die"). The bite and the death of the fox in the scene have no frames of their own in this pack; Slice 18 has to settle how the scene draws them (from walk frames, as the bear's idle is one frame of its walk, or otherwise) — possibly a question for the human if no rule of the scene covers it.

## Own-work check

- Requirement most likely missed: an entry whose meaning drifts from its row (a row's clause dropped or a clause added beyond the task). Check: I read each row of *Settlements to record* (1–16, 22, 23) against its written sentence clause by clause, and searched the whole foundation and the guidelines for sentences that name what the change rewrites (`Uderz — patyk`, `Bierze patyk`, `nine character skills`, the old D-136 enumeration, the old D-145 sentence, the D-136 *Rejected*). It showed: D-143 and D-310 named „Uderz — patyk” and D-187's rationale pointed to the removed *Rejected* of D-136 — fixed above; D-121's *Rationale* said „fibre enters the Understanding although nothing uses it yet”, now false — that clause removed; `.claude/skills/loop2-play/SKILL.md:334` names the cell „Uderz — patyk” — not mine to change (no foundation entry), left for a slice (Slice 4 or 26 by the plan's files; the plan names no slice for it).
- Invariants whose *Derives from* names a changed decision (`streak-program-change`, `trip-plan-progress`, `save-version`, `previous-save-programs-reader`, `first-exploration-discovery`, `new-account-first-pass`, `rule-state-from-pick`) read against the new wording: each stays true; none changed.

## Reaches beyond the handoff

- D-143, D-310, D-187, D-325, D-71, D-131, D-146, D-149, D-388, D-397, D-398, D-18, D-195, D-196, D-457, D-190, D-183 in `foundations/decisions.md` — searched or read for sentences the change makes false (D-143, D-310 and D-187 edited, the others found true).
- `guidelines/styleguide-browser-view.md:1180` — read to confirm the rule D-467's *Rationale* cites („liczba napisana na kafelku z ikoną” is a „Bad” example).
- The project definition in the author's notes, `definicja_projektu_2_loop2.md` (path from `~/.the-way/locations.json`, key `loop2.projects`), lines 150–190 and 339–350 — read for the whole projected text of D-136 (the task quotes it with „[…]”) and for the list of entries the change of D-136 reaches.
- `README.md:34` and `foundations/part_map.md:235-236` — read to confirm the pack is already recorded.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The tenth tree's thresholds joined to the list of D-379's first paragraph, its branches a paragraph of their own, the heading and the first sentence saying „ten” | keeping „nine” and a separate paragraph for the tenth tree — the first sentence would then read as if there were nine skills in all | four test lines quote „The ten character skills give”; a rename later is cheap |
| D-133's placeholders as `{count}/{required}`, as the decision writes the others | the row's `{n}/{wymagane}` | none known: the meaning is the same |
| D-133 test lines shortened to the prefix that still holds (streak and attacks) rather than the whole new sentence | quoting the new sentence with the pieces, which those tests do not hold | none known |
| D-468 written as row 10, the two exclusions taken from To do 13 | marking it the cycle's | the request may put it before the human as row 10 only |
| D-363, D-466, D-443 marked the cycle's, since no row carries them, though the task's *Decisions in play* gives each | marking them by the row they serve | the request puts three more entries before the human |
| A new decision for row 9 (D-467) in „Gear of a character” and one for row 10 (D-468) in „Balance measurement”, as the template's sections give | sentences of D-461 and D-428 — each row answers a question of its own | a move later |

## Working copies

All stood under `.runs/foundation/`: the fetched pages of game-icons.net and OpenGameArt with their archived copies, the pack's zip (listed, never extracted), the script `fixquotes.py` with its mappings, copies of entries and the check outputs. Removed whole (`rm -rf .runs/foundation`); nothing kept, since the report quotes what it needs.

## Unread material

- `.runs/orchestrator/decision-index.md` — not read; I read every decision the work changes whole in `foundations/decisions.md` and searched the log for each sentence the change touches.
- In `foundations/invariants.md`, the invariants the handoff names (`first-exploration-discovery`, `first-map-balance`, `instrument-game-agreement`, `program-closed-lists`, `previous-save-programs-reader`, `content-identifiers`, `map-run-tiles`, `save-version`) — read only `previous-save-programs-reader`, `save-version` and those whose *Derives from* names a changed decision; the others were not read, since no entry I wrote names them.
- `foundations/part_map.md` and `foundations/glossary.md` — not read whole; the glossary's headings read (no new term needed: „completion”, „gear”, „wall” are used as their entries give them), the part map searched for the pack.
- The decisions D-24, D-18 (partly), D-451, D-452, D-455, D-458, D-460, D-461, D-120, D-193, D-197, D-142, D-147 (of these read whole only D-147; D-457, D-190, D-183, D-195, D-196 read to their *Scope*), D-64, D-325 (first paragraphs), D-149, D-27, D-316, D-427, D-428 (heading), D-206, D-388 and D-398 (first sentences), D-438, D-448, D-449 (their sentences as the task quotes them) — not read whole; none is changed.
- The task frozen: read whole. The plan: read lines 1–80 and 380–503.
- `.the-way/elements/invariants/template.md` and `examples.md` of decisions and invariants — not read; the invariant change was a list of facts appended to *Rests on*.

## Searches not found or unclear

- Whether the projected entry D-136 may be written into the log with a *Verification* other than the projection's `TODO`: the definition gives `TODO`; I kept the log's *Verification* and added a pair — unclear whether a projected entry written "whole" should keep the log's verification; I kept it, as the field must be filled.
- The bear's numbers (health, blow, rule) stand in no decision, so the fox's numbers (36, 8, „Zawsze → cios”) got none either; unclear whether a decision was expected for them — the task's rows give none.
- The source of „trwa walka” for „Napraw — {rzecz}” in the minutes of an attack: the task gives it (D-309) but row 23 does not; I wrote no sentence for it, leaving it to D-309.
