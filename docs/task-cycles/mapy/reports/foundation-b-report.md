# Report — foundation agent B (plan rows 13–23), task `mapy`

Status: done with concerns

## Commits

All on `task/mapy`, after agent A's `5794e1d8`; the file `foundations/decisions.md` alone.

- `4412328f` docs: write D-53, D-330 and D-280 (plan rows 13, 14, 15)
- `ff3f69e1` docs: write D-217, D-39 and D-279 (plan rows 16, 17, 18)
- `d0c7e94c` docs: write D-287, D-243, D-244 and D-245 (plan rows 19, 20, 21, 22)
- `f9830cf3` docs: D-282 in part, the examples of the page of a map (plan row 23)

## Entries

Row numbers below are those of *Settlements to record* in `task.md`; plan rows are named „plan row”.

1. **D-53** (plan row 13) — mark: `projected`.
   - EN: The player sends a character from the card „Wyślij na wyprawę” of the page of a map, „Zakończ” returns to the screen Postać of that character, and „Otwarte: {mapa} →” leads to the page of the map it opened.
   - PL: Postać wysyła się z karty „Wyślij na wyprawę” na stronie mapy, „Zakończ” wraca na ekran Postać tej postaci, a „Otwarte: {mapa} →” prowadzi na stronę otwartej mapy.
   - The projected `TODO — …, which the task that brings the page of a map writes` of *Verification* is written as the plain clause, naming the test the slices write, as agent A did.
2. **D-330** (plan row 14) — mark: `projected`.
   - EN: The first of the three clicks is „Wybierz mapę →” on the card of a character at the camp or the item „Mapy”, followed by the circle of the map and „Wejdź jako {imię} →”; „Wybierz mapę →” picks no map and no character, and the page of the map picks the first character that can be picked.
   - PL: Pierwszym z trzech kliknięć jest „Wybierz mapę →” na karcie postaci w obozie albo „Mapy” w pasku menu, potem kółko mapy i „Wejdź jako {imię} →”; przycisk nie wybiera ani mapy, ani postaci, a strona mapy wybiera pierwszą postać, którą da się wybrać.
   - The projected sentence „„Wybierz mapę →” picks no map and no character, and the page of the map picks …” is written as two sentences, so that the test that quotes „„Wybierz mapę →” picks no map and no character.” (`tests/view/account-screen.test.mjs:2905`) keeps finding it. *Verification* keeps the clause task 2 wrote („the one way to the maps, a link to `#/mapy`, and nothing that sends a character”) beside the projected one; the base's pair of examples goes, as the projected entry has none and its walk is now a test.
3. **D-280** (plan row 15) — mark: `projected`.
   - EN: A player reaches a first map run from Siedziba in at most three clicks — „Wybierz mapę →” or „Mapy”, the circle of the map, „Wejdź jako {imię} →” — and the page of the map the player opens picks the first character that can be picked, whichever card the player came from.
   - PL: Do pierwszej wyprawy z Siedziby prowadzą najwyżej trzy kliknięcia — „Wybierz mapę →” albo „Mapy”, kółko mapy, „Wejdź jako {imię} →” — a strona mapy wybiera pierwszą postać, którą da się wybrać, z czyjejkolwiek karty gracz przyszedł.
   - Every sentence task 2 wrote stands word for word (the card's buttons of their own, „Wybierz mapę →” a link that picks nothing, „Podejrzyj wyprawę”, its clause of *Verification* and its *Rationale*). The projected „… picks no map and no character: the page of the map the player opens picks …” is written as two sentences, the second in a paragraph of its own with „Wybierz mapę →” and „Podejrzyj wyprawę”, so that the two tests that quote „… is a link to `#/mapy` that picks no map and no character.” keep finding it and no paragraph holds more than three sentences.
4. **D-217** (plan row 16) — marks: `projected`, `row 15`.
   - EN: The plaque „♥ Wskrzeszenia {u} z {c}” stands on Siedziba and in the header card of the screen Postać with its explanation, and the tile of each character in the card „Wyślij na wyprawę” shows „wskrzeszenia {u} z {c}” after its state, in `text-secondary`, or `danger` at zero uses, on a tile that takes a pick and in `text-disabled`, at zero too, on a tile that takes no pick.
   - PL: Plakietka „♥ Wskrzeszenia {u} z {c}” stoi w Siedzibie i w karcie nagłówka ekranu Postać z objaśnieniem, a kafelek każdej postaci w karcie „Wyślij na wyprawę” ma po stanie „wskrzeszenia {u} z {c}”: na kafelku, który da się wybrać, w `text-secondary`, a przy zerze w `danger`; na kafelku, którego nie da się wybrać, w `text-disabled`, także przy zerze.
   - Task 2's two sentences of the plaque („After the text of the plaque stands the sign „ⓘ” …” and „The explanation closes with …”) stand word for word, with its clause of *Verification*, its two sentences of *Rationale* and its two ways of *Rejected*. Row 15 is the second sentence of the tile's paragraph: „Those two roles hold on a tile that takes a pick; on a tile that takes no pick (D-505) the whole line of where the character is, „wskrzeszenia {u} z {c}” included, stands in `text-disabled`, as every text of that tile does, at zero uses too.” So D-217 and D-505 say one thing of that tile. *Rejected* gains the way c of „Wiersz 15” as „no cost to the product known” (its source keeps only costs of the process); way b, whether to record the sentence at all, is a way of the process and stays out. *Rationale* gains the weak point the human saw: at zero uses „wskrzeszenia 0 z 3” stands red on one tile and grey on a dimmed one.
5. **D-39** (plan row 17) — mark: `projected`.
   - EN: The signal colours keep their meanings; `positive` now also frames the circle of a solved map on the strip of a region and fills the bar of the solved maps of a region, and no longer marks a picked row of the catalog.
   - PL: Kolory sygnałowe zachowują znaczenia; zieleń obramowuje teraz kółko rozwiązanej mapy na pasie krainy i wypełnia pasek rozwiązanych map krainy, a nie znaczy już wybranego wiersza katalogu.
   - Task 2's sentence of the dot („… as the dot „●” before the line of what it does, wherever that line stands, …”) stands word for word, with its clause of *Verification*, its sentence of *Rationale*, „beside it” and its way of *Rejected*. The met-requirement sentence keeps the base's „with a contrast ratio of at least 3:1 against what it stands on” (two tests quote it) in place of the projected „with the same ratio”. See concern 1 on „region”.
6. **D-279** (plan row 18) — mark: `projected`.
   - EN: A frame or a bar at a text takes the colour of that text, and a line or frame that marks the one chosen stands in `selected` or `accent`, with no exception for a picked row of the catalog of maps.
   - PL: Ramka albo pasek przy tekście bierze kolor tego tekstu, a linia albo ramka, która znaczy wybór, stoi w `selected` albo w akcencie — bez wyjątku dla wybranego wiersza katalogu map.
   - See concern 2 on *Verification*.
7. **D-287** (plan row 19) — marks: `projected`, `row 6`.
   - EN: While a manual map run waits or has ended, „Wejdź jako {imię} →” and „Wejdź →” stand inactive, the map run's character takes no pick, and the sentence with its link stands under „Wejdź jako {imię} →”, whose {imię} is the picked character's, or under the inactive „Wejdź →” of the card where no character is picked.
   - PL: Gdy ręczne przejście czeka albo się skończyło, „Wejdź jako {imię} →” i „Wejdź →” stoją nieaktywne, postaci tego przejścia nie da się wybrać, a zdanie z odnośnikiem stoi pod „Wejdź jako {imię} →”, gdzie {imię} to imię wybranej postaci, albo pod nieaktywnym „Wejdź →” karty, gdy nikt nie jest wybrany.
   - Task 2's sentence of the heading of a section in a tab („The name of a tab is the heading …”) stands word for word, as its own paragraph, with its clause of *Verification*, its sentence of *Rationale* and its way of *Rejected*. Row 6 is a paragraph of its own: „„{imię}” in „Wejdź jako {imię} →” is the name of the character picked in the card. Where the card holds no picked character while such a map run waits or has ended, as where its character is the only one of the team or each other character is in an earning loop, the same sentence, its link included, stands under the inactive „Wejdź →” of the card (D-329).” The two cases after „as where” are To do 13's. *Rejected* gains the way 2 d of Q3, the button named after the character of the manual map run.
8. **D-243** (plan row 20) — mark: `projected`.
   - EN: „Puść w pętlę” stands in the card „Wyślij na wyprawę” beside „Oceń na 12 ziarnach” while the picked character may run an earning loop, judges its program anew, and its result stands in the card; a character in an earning loop takes no pick there.
   - PL: „Puść w pętlę” stoi w karcie „Wyślij na wyprawę” obok „Oceń na 12 ziarnach”, gdy wybrana postać może iść w pętlę, ocenia jej program od nowa, a wynik stoi w karcie; postaci w pętli nie da się tam wybrać.
   - Written word for word as projected.
9. **D-244** (plan row 21) — mark: `projected`.
   - EN: An earning loop shows as one line with „Zatrzymaj” on the card and the screen of its character, while its tile in the card „Wyślij na wyprawę” stands dimmed, takes no pick and says the character is in an earning loop on that map.
   - PL: Linia pętli z „Zatrzymaj” stoi na karcie i ekranie postaci, a jej kafelek w karcie „Wyślij na wyprawę” jest przygaszony, nie da się go wybrać i mówi, że postać jest w pętli na tej mapie.
   - The projected `TODO` of *Verification* is written as the plain clause.
10. **D-245** (plan row 22) — mark: `projected`.
    - EN: „Zatrzymaj” stops an earning loop at once, losing the carried items and paying the practice, on the card and the screen Postać of its character.
    - PL: „Zatrzymaj” od razu kończy pętlę — przedmioty z przejścia przepadają, wprawa wchodzi do umiejętności — na karcie i ekranie Postać postaci.
    - Its projected wording is not the log's word for word, as the plan's row says: the clause of *Verification* drops „and in „Kto idzie””. Written as projected.
11. **D-282** (plan row 23, in part) — mark: `projected`.
    - EN: The examples of D-282 name the page of a map, with what the map is and the card „Wyślij na wyprawę” each an area of its own, in place of the list of maps and the card of a map.
    - PL: Przykłady D-282 mówią o stronie mapy, na której opis mapy i karta „Wyślij na wyprawę” są osobnymi obszarami, zamiast o liście map i karcie mapy.
    - Only the projected `complies` and `violates` items of the page of a map are written; the binding sentences, the clause of *Verification* and every other example task 2 wrote stand as they were.

No pair of examples was added by this agent; the pairs in D-217, D-39 and D-282 are the projected entries'.

## Concerns

1. **„land” written as „region” in D-39.** The projected D-39 says „the strip of a land (D-331)” and „the bar of the solved maps of a land”, in the binding sentence and in *Rationale*. Every other entry, D-325 and D-331 among them, says „region”, and „land” in that sense stands nowhere else in the log. I wrote „region” in both places, so that one thing has one word and a search for the strip of a region finds D-39. The meaning is the projected one; the wording differs from what the human approved. If the request is to carry the wording as approved, the fix is two words.
2. **D-279's *Verification* kept as task 1 left it.** The projected D-279 *Verification* is a pair alone, with „Kup · 1 pkt” and „the frame of „Zakończ” in the `danger` of its text”. Task 1's return step (`4c471ea4`, 2026-12-11) replaced them in the log with the clause `tests: the frame of a destructive button in `danger`…` and „Kup”, after the definition was written. I kept task 1's clause and „Kup”, and wrote the rest of D-279 as projected: the exception for the bar of the picked row of the catalog is gone from the binding sentences, the pair and *Rationale*. The probe that shows the order: `git log --format="%h %ad %s" --date=short -G "complies: the frame of „Kup” drawn" -- foundations/decisions.md` (prints `4c471ea4` and `0127dd4f`).
3. **The pair of D-39 holds „the text and the frame of the button „Zakończ””.** That is the projected wording. The frame of a destructive button in `danger` is now held by a test that quotes D-279, so the pair repeats a part a test holds. I left it as projected; the return step can drop „and the frame”.
4. **Clauses `tests:` name tests the slices write.** As agent A did, D-53, D-217, D-244, D-280, D-287 and D-330 name in their clause `tests:` the tests of the page of a map and the card that the slices write. D-287's row 6 and D-217's row 15 have their test named in the clause already: the inactive „Wejdź →” with the sentence, and the line of a tile that takes no pick in `text-disabled`, at zero uses too.
5. **D-330 *Rationale*, as projected, says „the tutorial leads from the team to that button”.** I did not check whether hint 0 of the tutorial points at „Wybierz mapę →” today (task 6 brings the tutorial's new look). If it does not, that clause of the *Rationale* says something that is not yet true.

## Foundation check

Command, from the worktree root: `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`. Exit code 1, „187 errors”. Every one is a `decision:` line in a test whose quotation stands in no binding sentence; there are no other errors and no listed lines. 114 of them are agent A's; the 73 that name an entry of my rows:

- D-53 (15): tests/view/account-screen.test.mjs:4105, :4548, :4621; tests/view/end-question.test.mjs:407, :437, :481, :548; tests/view/end-window-game.test.mjs:850, :910, :943, :965, :1007; tests/view/end-window-lines.test.mjs:415; tests/view/headquarters-screen.test.mjs:2705; tests/view/maps-screen.test.mjs:1350
- D-217 (10): tests/view/account-screen.test.mjs:5386; tests/view/maps-screen.test.mjs:1087, :1141; tests/view/team-lines.test.mjs:73, :81, :89, :97, :107, :141, :288
- D-243 (30): tests/sim/loop.test.mjs:245, :316, :354, :1197; tests/view/account-screen.test.mjs:2763, :2764, :2907, :2908, :3077, :3078, :3079; tests/view/judging-lines.test.mjs:163, :183, :213; tests/view/maps-screen.test.mjs:1088, :1351, :1427, :2419, :2420, :2465, :2535, :2536, :2577, :2657, :2658, :2741, :2770, :2789, :2813, :2957
- D-244 (6): tests/view/account-screen.test.mjs:2909, :3080; tests/view/character-screen.test.mjs:511; tests/view/headquarters-screen.test.mjs:1585; tests/view/maps-screen.test.mjs:1428; tests/view/team-lines.test.mjs:193
- D-280 (1): tests/view/account-screen.test.mjs:4615
- D-287 (9): tests/view/account-screen.test.mjs:3003, :3004; tests/view/character-screen.test.mjs:720; tests/view/maps-screen.test.mjs:1475, :1476, :1523, :1684; tests/view/team-lines.test.mjs:231, :249
- D-330 (2): tests/view/account-screen.test.mjs:4618; tests/view/headquarters-screen.test.mjs:2704

Each quotes a sentence whose meaning changes. Those are D-53's sending from „the card of the map” and „Otwarte” leading to „the screen Mapy with the card”, D-217's line in „Kto idzie”, D-243's „Puść w pętlę” beside „Wejdź” and its result „under the character”, D-244's line „at that character in the section „Kto idzie””, D-280's three clicks through „the map's row and „Wejdź””, D-287's „Wejdź” and the sentence „under the inactive buttons of each character”, and D-330's „the row of the map and „Wejdź””. The 118 other quotations of my eleven entries, whose meaning does not change, all still find their sentence; none of D-39, D-245, D-279 and D-282 is listed. Many of the D-53 lines are tests of „Zakończ”, whose part of the sentence does not change. The quotation still has to move, because it starts at the head of the sentence, which changes.

## Unread material

- The definition `definicja_projektu_4_loop2.md` (sha256 checked: f907e34173fe): read the entries of my rows whole under their headings (lines 201–230, 362–, 474–, 493–, 577–, 604–, 733–, 1936–, 2002–, 2026–, 2066–, each to its next heading) and lines 195–199; not the rest.
- `task.md`: read lines 1–181, 258–348, 363–405, 514–533 and 593–630; not lines 182–257, 349–362, 406–513 and 534–592, the entries of the other agents' rows among them.
- `plan.md`: read the section *Foundation entries* (lines 8–89) and *Choices* (lines 1175–1199); not the slices or *Coverage*.
- `foundations/decisions.md`: read whole my eleven entries at the base and at task 2's fork (`d88545cf^1`), and D-329, D-504, D-505, D-325, D-326, D-327, D-328 and D-331. Of D-96, D-326 and D-446, which derive from changed entries, I read the binding sentences only. `foundation-index.md` was not opened; I located the entries by search.
- `foundations/glossary.md`: its list of terms, and the entries at the camp, manual map run, completion, solved map, resurrection, earning loop, loop and those from wall to page of a map; not the rest. The glossary of the-way not read.
- `foundations/part_map.md` not read: every *Scope* is the base's and the projected one, and the check accepts it.
- `foundations/invariants.md`, `foundations/environment_facts.md`: searched for references to my decisions only.
- Agent A's report read whole; the guidelines not read, as the handoff gives.

## Searches not found or unclear

- „land” for a region in the log (`grep -n -w land foundations/decisions.md`): no hit in that sense; only the projected D-39 used it (concern 1).
- Invariants whose *Derives from* names one of my decisions: `design-token-contrast` (D-39), and `trip-run-end` and `loop-practice-payment` (D-245). Each is already named in the *Verification* of its decision; none needs a change.
- Decisions whose *Relations* name a changed entry of mine: D-96, D-326, D-446 and those deriving from D-280 and D-39. Their binding sentences say nothing the changes falsify. D-149, D-170, D-274, D-325 and D-329 are the other agents' rows.
- Other decisions that still speak of the old screen Mapy: D-43 („the card of a map”, already reported by agent A). The rest are entries of plan rows 1–12 and 24–47, or name „Wejdź” in a sense that still holds (D-44, D-149's *Rejected*, D-438).
- Whether the tutorial's hint today leads from the team to „Wybierz mapę →” (D-330 *Rationale*): not checked (concern 5).

## Working copies

- `.runs/foundation-b` held two helper scripts, the entries cut out at the fork of task 2, the base, the head and the definition, with their word diffs, the lists of quotations and the outputs of the foundation check. I removed it before returning. This report quotes what it needs: the check's lines above and the probe command in concern 2.
