# Report — foundation agent A (rows 1–12), task `mapy`

Status: done with concerns

## Commits

- `232466a0` docs: write D-325, D-149, D-133 and D-134
- `b5d70313` docs: write D-327 and D-331, and D-328, D-333, D-464 and D-466 in their projected wording
- `5f9e7ac0` docs: write D-329, and record D-504 (the card held in the window) and D-505 (the dimmed tile and its words)
- `5794e1d8` docs: add the term „page of a map” to the glossary

All on `task/mapy` from base `d88545cf`; files `foundations/decisions.md` and `foundations/glossary.md` alone.

## Entries

Row numbers below are those of *Settlements to record* in `task.md`; plan rows are named „plan row”.

1. **D-325** (plan row 1) — marks: `projected`, `row 8`, `row 9`, `row 17`.
   - EN: Under `#/mapy` the screen Mapy shows a title, a search and the tabs „Krainy” (each region with its counter, bar and strip of circles), „Co daje” and „Postęp” (lists of the open maps, a row of „Co daje” holding both the line of the map's facts with its short demand and the numbers of its resource); a circle the search does not find keeps working and its colours, darkened only so far that frame and icon keep 4.5:1; under `#/mapy/{map}` the page of the map stands in place of the catalog, opening at the top of the window, and „← Mapy” brings „Krainy” back where the player left it.
   - PL: Ekran Mapy pod `#/mapy` ma tytuł, wyszukiwarkę i zakładki „Krainy” (pas każdej krainy z licznikiem i paskiem), „Co daje” (wiersz z linią faktów mapy i liczbami zasobu) i „Postęp”; nieznalezione kółko dalej działa i trzyma kolory przyciemnione najwyżej do 4,5:1; kółko otwiera stronę mapy od góry okna, a „← Mapy” wraca do „Krainy” tam, gdzie gracz ją zostawił.
   - Projected wording kept whole, regrouped into four paragraphs to stay within three sentences a paragraph; the projected sentence „A map whose data name a creature for the record shows the number of D-440 in its row of the lists and on its page.” is written as two sentences, „… shows the number of D-440 in its row. It shows that number on its page too.”, so that the six tests that quote „… in its row.” keep finding it (plan, Choices, „quoted passages”).
2. **D-327** (plan row 2) — marks: `projected`, `row 10`.
   - EN: The page of a map opens with the picture of its region bearing the map's name, state tag and region name; „Cel”, then „Teren” and „Co tu jest” side by side, sit in the left column beside the card „Wyślij na wyprawę”; „Odbiera” stands only on a map with a cap or a suppressed skill, under the pair of sections across the whole left column.
   - PL: Strona mapy zaczyna się obrazem krainy z nazwą i stanem mapy; „Cel”, a pod nim obok siebie „Teren” i „Co tu jest”, stoją w lewej kolumnie obok karty „Wyślij na wyprawę”; „Odbiera” stoi tylko na mapie z pułapem albo wygaszoną umiejętnością, pod parą sekcji, na całą szerokość lewej kolumny.
   - The projected sentence of „Odbiera” is written as two sentences, the second „„Odbiera” holds after the caps „gasi: {umiejętność}” in `warning` for each skill the map suppresses, named from the data.”, word for word the sentence `tests/view/map-lines.test.mjs:528` quotes, whose meaning does not change.
3. **D-329** (plan row 3) — marks: `projected`, `row 4`, `row 5`, `row 18`.
   - EN: The card „Wyślij na wyprawę” holds a tile per character, the picked character's program, lines and the one main button „Wejdź jako {imię} →”; when the picked character stops taking a pick the pick passes to the first that takes one, with no character to pick the card holds no pick and an inactive „Wejdź →” with no name, as the phone bar does, and no dot stands before the line of a tile.
   - PL: Karta „Wyślij na wyprawę” ma kafelek każdej postaci, program i linie wybranej postaci i jeden główny „Wejdź jako {imię} →”; gdy wybrana postać przestaje dawać się wybrać, wybór przechodzi na pierwszą, którą da się wybrać, bez postaci do wyboru karta stoi bez wyboru z nieaktywnym „Wejdź →” bez imienia, jak pasek telefonu, a przed linią kafelka nie stoi kropka.
   - Rows 7, 11 and 16 do not stand in D-329: see D-504 and D-505 and the first concern below.
4. **D-331** (plan row 4) — marks: `projected`, `row 2`.
   - EN: Each region's strip shows its maps as circles on a dashed zigzag path in the order of the data, solved in `positive` with „✓”, waiting in `accent` with the attacker's icon or „●”, padlocks for maps not yet open; a long strip scrolls sideways, opens at the first waiting map when the player enters the screen from another, stays where the player left it while the screen stands, and a strip with no waiting map opens at its last solved map, or at its start.
   - PL: Pas krainy pokazuje mapy jako kółka na przerywanej ścieżce zygzakiem, w kolejności danych; długi pas przewija się w bok, przy wejściu z innego ekranu otwiera się przy pierwszej czekającej mapie, dopóki stoi ekran Mapy zostaje tam, gdzie gracz go zostawił, a pas bez czekającej mapy otwiera się przy ostatniej rozwiązanej, albo na początku.
5. **D-149** (plan row 5) — marks: `projected`, `row 12`.
   - EN: A map whose opener is unsolved stands on its strip as a nameless padlock with „? · po: {mapa}” or „?”, opens no page and refuses a send; a strip of padlocks alone is dimmed by a darker layer on its picture alone, padlocks and conditions in full colour, with no opacity.
   - PL: Mapa, której mapa otwierająca nie jest rozwiązana, stoi na pasie jako kłódka bez nazwy z „? · po: {mapa}” albo „?”, nie otwiera strony i nie przyjmuje wysłania; pas samych kłódek przygasza ciemniejsza warstwa na samym obrazie, kłódki i warunki w pełnym kolorze, bez przezroczystości.
   - The sentence „The same availability determined from the game’s solved maps …” keeps the typographic apostrophe of the base log, which the two tests of `tests/sim/completion.test.mjs:427` and `:451` quote; the definition writes it with a straight one.
6. **D-133** (plan row 6) — mark: `projected`.
   - EN: The header bar of a map run shows the requirements of the solving condition, and the page of each open map shows the sentence of its solving condition in „Cel”, under the bars of its requirements.
   - PL: Pasek w nagłówku przejścia pokazuje wymagania warunku rozwiązania, a strona każdej otwartej mapy — zdanie warunku w „Cel”, pod paskami wymagań.
7. **D-134** (plan row 7) — mark: `projected`.
   - EN: A solved map shows as solved by „✓” and a green frame on its circle, „✓ rozwiązana” on its page and a filled state circle in the lists.
   - PL: Rozwiązaną mapę widać po kółku z „✓” w zielonej ramce, znaczniku „✓ rozwiązana” na stronie i wypełnionym kółku stanu w listach.
8. **D-328** (plan row 8) — mark: `projected`.
   - EN: The page of a map shows all its data holds, undiscovered things included, and changes nothing in the Understanding.
   - PL: Strona mapy pokazuje wszystko z danych mapy, także nieodkryte, i nie zmienia Zrozumienia.
9. **D-333** (plan row 9) — mark: `projected`.
   - EN: The numbers of the page of a map that follow a game rule are computed by simulation functions and only written out by the view.
   - PL: Liczby strony mapy wynikające z reguł gry liczą funkcje symulacji, a widok tylko je wypisuje.
10. **D-464** (plan row 10) — mark: `projected`.
    - EN: A rung is a row of the maps' data that overrides the numbers of its opener; the page of a map, „Co daje” and the search show every resource of its data, density 0 included, until a change of the view leaves it out.
    - PL: Szczebel to wiersz danych map nadpisujący liczby mapy otwierającej; strona mapy, „Co daje” i wyszukiwarka pokazują każdy zasób z danych, także o gęstości 0, dopóki zmiana widoku go nie pominie.
11. **D-466** (plan row 11) — mark: `projected`.
    - EN: A new map stands in the data right after the last map its opener already opens and that map's line of rungs, and the catalog and the end-of-run window show maps in that order.
    - PL: Nowa mapa stoi w danych tuż po ostatniej mapie, którą otwiera już jej mapa otwierająca, i po linii szczebli tamtej; katalog i okno końca przejścia pokazują mapy w tej kolejności.
12. **page of a map** (plan row 12, glossary) — mark: `projected`.
    - EN: The page of a map is the screen Mapy under the address of one map, in place of the catalog, with the region's picture, the map's name and state, „Cel”, „Teren”, „Co tu jest” and the card „Wyślij na wyprawę”.
    - PL: Strona mapy to ekran Mapy pod adresem jednej mapy, w miejscu katalogu, z obrazem krainy, nazwą i stanem mapy, „Cel”, „Teren”, „Co tu jest” i kartą „Wyślij na wyprawę” — nie strona przeglądarki.
13. **D-504** (new) — mark: `the cycle's` (carries row 7 whole).
    - EN: In the computer layout the card „Wyślij na wyprawę” stays held in the window whatever the height of the left column and is never taller than the window: its upper part stands whole, the result of a judging scrolls in its own area, and where the upper part alone does not fit, the whole card scrolls in itself.
    - PL: Na komputerze karta „Wyślij na wyprawę” jest przytrzymana w oknie bez względu na wysokość lewej kolumny i nie jest wyższa od okna: górna część stoi w oknie w całości, wynik oceny przewija się we własnym obszarze, a gdy sama górna część się nie mieści, cała karta przewija się w sobie.
14. **D-505** (new) — mark: `the cycle's` (carries rows 11 and 16 whole).
    - EN: The tile of a character that takes no pick is dimmed by roles, its texts and frame in `text-disabled` and its picture darkened, with no opacity, and its line reads „Przejście: {mapa}”, „Przejście: {mapa} · postać zginęła”, „Przejście: {mapa} · mapa rozwiązana” or „Pętla: {mapa}” before „ · wskrzeszenia {u} z {c}”.
    - PL: Kafelek postaci, której nie da się wybrać, jest przygaszony przez role — napisy i ramka w `text-disabled`, obraz przyciemniony, bez przezroczystości — a jego linia mówi „Przejście: {mapa}”, „Przejście: {mapa} · postać zginęła”, „Przejście: {mapa} · mapa rozwiązana” albo „Pętla: {mapa}” przed „ · wskrzeszenia {u} z {c}”.

### Pairs of examples added (word for word)

D-504, *Verification* (holds the decision until a test of Slice 21 holds it):

```
  - complies: in a window of 1280 × 720 px with three characters and the result of a judging unfolded, on a map whose left column is shorter than the card, the card standing in the window from its tiles to „Puść w pętlę” while the page scrolls to its end, and the twelve lines of the result scrolling in their own area under the buttons
  - violates: the card held only within the height of the left column, so that „Wejdź jako {imię} →” leaves the window as the page scrolls; a card taller than the window whose result of a judging runs below the lower edge of the window
```

D-505, *Verification* (holds the decision until tests of Slices 17–18 hold it):

```
  - complies: the tile of a character in an earning loop on Skraj lasu reading „Pętla: Skraj lasu · wskrzeszenia 3 z 3”, its texts and its frame in `text-disabled` and its picture darker, on the background every tile of the card has; after that character died on Skraj lasu in a manual map run that waits for „Zakończ”, its tile reading „Przejście: Skraj lasu · postać zginęła · wskrzeszenia 2 z 3”
  - violates: the tile dimmed by an opacity of the whole tile; „Na wyprawie: Skraj lasu” on the tile; „Pętla: Skraj lasu · przejście 3 · minuta 45 · domknięte 2” on the tile; „wskrzeszenia 0 z 3” in `danger` on a tile that takes no pick
```

The *Rejected* of D-504 and D-505 holds the ways not chosen of Q4 (a, b, c), of Q6 (3 a) and of Q8 (Q8.1 a, b, d; Q8.2 a; the strike-out of „Q8 — liczba wskrzeszeń”, as „no cost to the product known”) — the ways the human weighed, which the template allows an entry marked `the cycle's` in place of `unknown`. Their *Rationale* is taken from the answers to Q4, Q6.3 and Q8 in `task.md`.

## Concerns

1. **D-329 cannot hold all six rows within 600 words.** The projected D-329 alone has 454 words of binding sentences; rows 4, 5, 7, 11, 16 and 18 bring it to about 700, and `foundation_check.py` reports a changed decision over 600 words as an error (it did: 624 words with rows 4, 5 and 18 in a first wording). By the template's rule that a part which can change on its own is a question of its own (WAY-19), row 7 went to the new **D-504** and rows 11 and 16 to the new **D-505**; D-329 holds rows 4, 5 and 18 (588 words). The plan's row 3 and the slices that build on it (Slices 1, 17–21) expect these sentences in D-329: a test that holds the card held in the window quotes D-504, and one that holds the dimmed tile or its words quotes D-505. Both entries are marked `the cycle's`, so the request puts them before the human.
2. **New numbers D-504 and D-505** were the next free numbers at the base (highest D-503). An agent of rows 13–47 that records a new decision from another worktree in parallel must not take them.
3. **D-505 and D-217 until row 15 is written.** D-505 gives every text of a tile that takes no pick `text-disabled`, while D-217 at the base gives the tile's „wskrzeszenia {u} z {c}” `text-secondary`, and `danger` at zero uses. Row 15 (plan row 16, agent B) resolves this in D-217 itself; if it does not land, the two collide with no precedence recorded.
4. **Tests clauses.** The `TODO — …, which the task that brings … writes` of the projected *Verification* of D-325, D-327, D-329, D-331, D-149, D-133 and D-134 is resolved to the plain clause, naming the tests the slices of this change write, as the foundation step of task 2 did; the sentences the rows add (D-325 rows 8, 9, 17; D-327 row 10; D-329 rows 4, 5, 18; D-331 row 2; D-149 row 12) are not yet named in the clauses, and the return step adds them once their `decision:` lines stand. If the invariant `design-token-contrast` (plan row 47) comes to name D-325 in its *Derives from*, D-325's *Verification* has to name it after `invariants:`, or the check reports it.
5. **Ways left out of *Rejected*.** Q6 1 c2 (the same circle read as an exception to D-331 rather than a sentence of D-325) and the way b of „Wiersz 18” (the sentence of the dot kept in the task document alone) are ways of how a choice is recorded, not of the product, and stay out as the template gives. Q9 c and the strike-out of „Q8 — liczba wskrzeszeń”, whose source keeps only a cost of the process, read „no cost to the product known”. The contrast figures of the answers (5.86:1, 3.79:1, 3.03:1 and others) are left out of *Rationale* and *Rejected*, which say only „below the 4.5:1 of D-42”: they were counted by the product's own people from the mockups' colours, a record not open to a reader of the repository.
6. **Found outside rows 1–47.** D-43's *Verification* still names „the card of a map” in its clause `tests:` and in its `complies:` example; no row of the plan writes D-43 (its projected wording in the definition, heading at line 2182, says „the page of a map”). D-466 keeps the projected wording „within the groups each of its views makes”, while the catalog now has tabs; that is the approved wording, written as it stands.

## Foundation check

Command, from the worktree root: `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit code 1, „114 errors”, every one of them a line `decision:` in a test whose quotation stands in no binding sentence; no other error and no listed line. Every listed line names an entry of my rows:

- D-133: tests/sim/data.test.mjs:57, :85, :557; tests/view/maps-screen.test.mjs:374, :421; tests/view/map-lines.test.mjs:74
- D-134: tests/sim/completion.test.mjs:208; tests/view/maps-screen.test.mjs:239, :281, :477
- D-149: tests/view/catalog-lines.test.mjs:413, :671; tests/view/maps-screen.test.mjs:238, :333, :478; tests/view/map-catalog.test.mjs:387; tests/view/map-lines.test.mjs:84
- D-325: tests/view/account-screen.test.mjs:4350, :4616; tests/view/catalog-lines.test.mjs:72, :147, :170, :246, :301, :335, :373, :395, :412, :573; tests/view/maps-screen.test.mjs:234, :369, :417, :473, :873, :1082, :1641; tests/view/map-catalog.test.mjs:81, :207, :253, :346, :360, :361, :428, :482, :562
- D-327: tests/view/catalog-lines.test.mjs:247; tests/view/maps-record.test.mjs:234, :467; tests/view/maps-screen.test.mjs:370, :371, :372, :418, :419, :474, :475, :582, :645, :646, :759, :812, :845, :874; tests/view/map-lines.test.mjs:50, :231, :264, :276, :290, :314, :339, :347, :369, :393, :453, :472, :473, :511, :512
- D-328: tests/view/maps-screen.test.mjs:373, :420, :476, :875
- D-329: tests/view/account-screen.test.mjs:2904, :3076, :4351, :4546, :4617; tests/view/judging-lines.test.mjs:39, :49; tests/view/maps-screen.test.mjs:1018, :1036, :1083, :1140, :1169, :1200, :1292, :1385, :1426, :1642, :1708, :1709, :1776, :1847, :1970; tests/view/trip.test.mjs:176
- D-331: tests/view/account-screen.test.mjs:4352, :4353, :4619; tests/view/catalog-lines.test.mjs:171; tests/view/maps-screen.test.mjs:235, :279; tests/view/map-catalog.test.mjs:159, :584, :618, :674

Each is a quotation of a sentence whose meaning changes (the card of a map that becomes the page, „Kto idzie”, „Wejdź”, the catalog's row and views). The quotations whose meaning does not change still find their sentence: D-133's first two sentences, D-149's sentence of the same availability, D-325's „A map whose data name a creature for the record shows the number of D-440 in its row.”, D-327's sentence of „gasi:” (map-lines.test.mjs:528), D-333, D-464 and D-466.

## Unread material

- The definition `definicja_projektu_4_loop2.md` (sha256 f907e34173fe): read only lines 176–185 and the entries of my rows under their headings (lines 755–915, 2133–2292, 3590–3628); not the rest.
- `task.md`: read lines 1–160, 161–182 and 250–634; lines 183–249 (Q2 and Q4 of task 1, the questions of task 2, *Background material*, *Questions carried to cycle*) were read only by their first lines.
- `plan.md`: read the section *Foundation entries* as the handoff copies it, the section *Choices* (lines 1171–1195) and lines found by search; not the slices.
- `foundations/decisions.md`: read whole only the entries of my rows at the base, and D-53, D-326, D-330, D-332, D-135, D-136, D-465 and D-485, which stand beside them; the rest of the log not, nor `foundation-index.md`, which I did not open (the entries were located by search).
- `foundations/part_map.md`: not read; the *Scope* of every entry is the base's or the projected one, by identifiers the check accepts.
- `foundations/invariants.md`, `foundations/environment_facts.md`: searched for references to my decisions only.
- The guidelines: not read, as the handoff gives.

## Searches not found or unclear

- Uses of „page of a map” in the files git tracks before my change (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U -i -w 'pages?\s+of\s+(a\s+|the\s+|each\s+|every\s+|that\s+)?maps?\b'`): none (exit 123, no line printed); after it, only the entries written here.
- Invariants whose *Derives from* names one of my decisions: none.
- Other decisions that still name the old screen Mapy („card of a map”, „Kto idzie”, „Wybierz mapę z listy.”, the views „Dokąd”): all in entries of plan rows 13–47 but D-43 (concern 6); D-482's hit is the withdrawn list's line of D-251, which stays.
- Whether `foundation_check.py` reports a `TODO` inside *Verification*: not checked; none is left in my entries.

## Working copies

- `.runs/foundation-a` held the drafts of the entries, a shell helper that compared an entry of the log with its projected entry, its diffs and the outputs of the foundation check. Removed before returning; nothing of it is needed by this report, which quotes the check's lines above.
