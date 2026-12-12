# Report — foundation agent C (rows 24–34), task `mapy`

Status: done with concerns

## Commits

All on `task/mapy`, starting from `f9830cf3` (head of agent B); the file `foundations/decisions.md` alone.

- `06665087` docs: write D-170, D-180 and D-188 for the card „Wyślij na wyprawę” of the page of a map, and D-179 with the page of a map in its tests
- `94e7f6ed` docs: write D-489 and D-490 for the card „Wyślij na wyprawę”, and D-487 with the page of a map in place of the card of a map
- `1dfc51de` docs: write D-51, D-54 and D-55 with the card „Wyślij na wyprawę” of the page of a map and its „Wejdź jako {imię} →” in their tests
- `a2479def` docs: write D-04 and D-441 with the list „Program” of the card „Wyślij na wyprawę”, D-173 with „Otwarte: {mapa} →” leading to the page of the opened map, and D-169, D-215 and D-384 with the page of a map in their reasons

## Entries

No row of *Settlements to record* names any of these entries, so each is marked `projected`. Each is written in the definition's wording under its heading (`definicja_projektu_4_loop2.md`, sha256 f907e34173fe): the binding sentences, *Verification*, *Rationale* and *Rejected*. The one exception is D-180, below and in concern 1. The probe in `foundation-c-probe-entries.py` compares each entry, field by field, with its heading in the definition. Its output, `foundation-c-probe-entries.txt`, shows no difference in any entry except D-180. The command, from the worktree root:
`python -B .runs/task-cycles/mapy/reports/foundation-c-probe-entries.py "the file definicja_projektu_4_loop2.md in the author's private notes" foundations/decisions.md OUT 170,179,180,188,487,489,490,51,54,55,4,169,173,215,384,441`

24. **D-170** — `projected`. Binding sentence 1 and *Verification* changed.
    - EN: The player picks a character's program on the list „Program” in the card „Wyślij na wyprawę” of the page of a map, for the character picked there; which program the list shows first is unchanged.
    - PL: Program, z którym postać wchodzi na mapę, wybiera się z listy „Program” w karcie „Wyślij na wyprawę” strony mapy, dla postaci wybranej w tej karcie, a lista pokazuje najpierw program wybrany dla tej postaci, potem ostatnio przez nią użyty, potem ten, z którym ostatnio weszła jakakolwiek postać, a w końcu pierwszy z listy gracza.
25. **D-179** — `projected`. The binding sentences are the log's; only *Verification* changed („on the page of the map”).
    - EN: The trip plan is a field of the program, which reality only cuts down; the player learns of a cut beforehand, on the page of the map and beside „Restart”.
    - PL: Plan wyprawy jest polem programu, który rzeczywistość tylko przycina — czego brak w skrzynce, nie wchodzi, czego brak w plecaku, nie wraca — plecak jest pułapem w obie strony, mapa może dodać ostrzejszy, a z egzemplarzy jednego rodzaju „Zabierz” i „Wynieś” biorą te, które przyszły pierwsze.
26. **D-180** — `projected`. Changed: the sentence „The page of a map shows what of the plan enters (D-329).”, the `tests:` clause („for the picked character on the page of a map”), *Rationale* and *Rejected*.
    - EN: The trip plan is arranged on Programy, and the page of a map shows, for the picked character, what of the plan enters.
    - PL: Plan wyprawy układa się na ekranie Programy, a to, co z niego wejdzie, pokazuje strona mapy dla wybranej postaci; sekcja „Plan wyprawy” na ekranie Programy zwija się i rozwija wspólnym zwijakiem.
27. **D-188** — `projected`. Changed: the first binding sentence, *Verification* and *Rejected*.
    - EN: The warning of a clipped plan stands on the page of a map, in the card „Wyślij na wyprawę”, for the picked character, and beside „Restart” on the screen of a map run.
    - PL: Ostrzeżenie o przyciętym planie stoi na stronie mapy, w karcie „Wyślij na wyprawę”, dla wybranej postaci, i przy „Restart” na ekranie przejścia.
28. **D-487** — `projected`. Changed: the second paragraph („as the page of a map does not change it”) and *Rationale*.
    - EN: The line of where a thing comes from names what the data give, discovered or not, as the page of a map does, and leaves the Understanding unchanged.
    - PL: Linia, skąd rzecz się bierze, nazywa czynności, przedmioty i stworzenia z danych bez względu na odkrycie, tak jak strona mapy, i nie zmienia Zrozumienia.
29. **D-489** — `projected`. Changed: the second paragraph and *Verification*.
    - EN: The page of a map says, for the character picked in its card „Wyślij na wyprawę”, whether that character's completion would still pay practice.
    - PL: Strona mapy mówi dla postaci wybranej w karcie „Wyślij na wyprawę”, czy jej rozwiązanie da jeszcze wprawę.
30. **D-490** — `projected`. Changed: the second paragraph and *Verification*.
    - EN: „Puść w pętlę” stands in the card „Wyślij na wyprawę” only while the picked character has completed the map itself.
    - PL: „Puść w pętlę” stoi w karcie „Wyślij na wyprawę” tylko wtedy, gdy wybrana jest postać, która sama rozwiązała tę mapę.
31. **D-51**, **D-54**, **D-55** — `projected`. Their binding sentences are the log's; only *Verification* changed, to the card „Wyślij na wyprawę” of the page of a map and, for D-55, its „Wejdź jako {imię} →” inactive whichever character is picked.
    - D-51 EN: A new game starts with an empty team, and the player creates the first character in Siedziba before sending any.
    - D-51 PL: Nowa gra zaczyna się z pustą drużyną, a gracz tworzy pierwszą postać w Siedzibie, zanim wyśle jakąkolwiek postać na mapę.
    - D-54 EN: The characters of the team stand in the order they were created.
    - D-54 PL: Postacie drużyny stoją na jej liście w kolejności utworzenia.
    - D-55 EN: The game holds one manual map run at a time and sends no other character on one while it lasts.
    - D-55 PL: Gra prowadzi naraz jedno ręczne przejście: gdy jedna postać jest w ręcznym przejściu, gra nie wysyła w ręczne przejście żadnej innej.
32. **D-04** — `projected`. Changed: „the mark beside the list „Program”” in the second paragraph and in *Verification*.
    - EN: The game is TypeScript in the browser with a pure simulation, and the view draws only from the game state, the data, the clock and the listed memories of the browser and the page, the judgings and the record beside the list „Program” among them, and changes the game state only through the simulation.
    - PL: Gra jest napisana w TypeScripcie i działa w przeglądarce, symulacja to czyste funkcje, a widok rysuje grę tylko ze stanu gry, danych, zegara i wymienionych pamięci przeglądarki i strony — w tym ocen i rekordu przy liście „Program” — i zmienia stan gry tylko przez funkcje symulacji.
33. **D-169**, **D-173**, **D-215**, **D-384** — `projected`.
    - D-169: the binding sentences are the log's; *Rationale* changed („the page of a map”).
      - EN: A program's name is unique regardless of letter case and trimmed, with „(n)” for a taken name, and Enter saves it as „Zapisz” does.
      - PL: Program nowej gry nazywa się „Program”, nowy program „Program 2” i dalej, nazwa to przycięty, niepusty tekst inny niż nazwy pozostałych programów bez względu na wielkość liter, kopia i program wciągnięty z poprzedniego zapisu dostają w razie zajętej nazwy „(n)”, a Enter w polu nazwy zapisuje jak „Zapisz”.
    - D-173: changed: the second paragraph („the page of the opened map on the screen Mapy”), *Verification* and *Rejected* („Wejdź jako {imię} →” on the page of the new map).
      - EN: After an end the copy stays editable, and „Zakończ” and „Otwarte: {mapa} →” ask about unsaved changes and then lead to the screen Postać or to the page of the opened map.
      - PL: Po śmierci i po rozwiązaniu kopię edytuje się i zapisuje jak w trakcie wyprawy, a „Zakończ” i „Otwarte: {mapa} →” przy niezapisanych zmianach pytają „Zapisać, odrzucić, wrócić?” i po zakończeniu prowadzą na ekran Postać tej postaci albo na stronę otwartej mapy.
    - D-215: the binding sentences are the log's; *Rejected* changed („the page of a map shows it as „✓ rozwiązana””).
      - EN: On a manual run of a map its character already completed, a line in `text-secondary` says the run pays no practice.
      - PL: Na ekranie ręcznego przejścia mapy, którą postać już rozwiązała, od minuty zero do „Restart” albo „Zakończ” stoi w `text-secondary` zdanie, że to przejście nie płaci wprawy, a zapas bierze i wynosi jak każde inne.
    - D-384: the binding sentences are the log's; *Rationale* changed („the list „Program””).
      - EN: Where the program the panel shows is gone, the panel shows the first program of the list, or the copy where that program is the copy's.
      - PL: Gdy programu, który pokazuje panel programu, nie ma już na liście gracza, panel pokazuje pierwszy program z listy, a na ekranie wyprawy — kopię, jeśli ten pierwszy program jest jej programem.
34. **D-441** — `projected`. Changed: „beside the list „Program”” in the second paragraph and twice in *Verification*.
    - EN: The browser keeps the last judging of each character, program and map, and each map's record, in its lasting storage outside the game state; a judging stands beside the list „Program” only while the character, the program and its content are the same.
    - PL: Przeglądarka trzyma ostatnią ocenę każdej trójki postać–program–mapa i rekord każdej mapy w trwałej pamięci, poza stanem gry, a ocena stoi przy liście „Program” w karcie „Wyślij na wyprawę” tylko, póki postać, program i jego treść są te same.

No pair of examples was added to any entry. The word counts of the binding sentences stay within the limits; D-441 has 599 words, as at the base.

## Concerns

1. **D-180 keeps two passages of the log that the definition words differently, with the same meaning.**
   - The projected D-180 opens with „The screen Programy shows a section „Plan wyprawy” between the program's name and its rules, which its collapser folds to a line of icons and unfolds to the lists „Zabierz” and „Wynieś”.”, and it has no second paragraph.
   - The log, as task 1 wrote it, opens with „The screen Programy shows a section „Plan wyprawy” folded to a line of icons between the program's name and its rules, with the lists „Zabierz” and „Wynieś”.” and has a second paragraph, „The collapser of the section (D-500) folds it and unfolds it.”.
   - Six tests quote the first passage and one quotes the second, and their meaning does not change. By the plan's rule, kept in *Choices* as „quoted passages”, I kept both word for word. Only the sentence of the card became „The page of a map shows what of the plan enters (D-329).”.
   - For the same reason D-180 keeps three other things of the log in place of the definition's text:
     - In *Relations*, `derives from D-500` stands in place of the definition's `TODO — the decision on what folds and unfolds a part of a screen, …`. D-500 is that decision, which task 1 wrote.
     - The `tests:` clause keeps „by the collapser that starts the row of the section, before its heading”.
     - The definition's pair on the collapser is not added. That pair reads „the folded line of the plan with the collapser at its start” / „the plan folded by a bare „▸””, and the test of that clause already holds that part.
   - The mark stays `projected`: no meaning was added. The human may still see two wordings for one meaning at the merge.
2. **D-463 still names „Program:”.** Its *Verification* (`foundations/decisions.md`, the `tests:` clause of D-463) reads „standing beside „Program:” only while the count equals that of …”. That is the list of the card, whose label the change makes „Program”. No row of the plan writes D-463, and the definition projects no change to it.
   - Search: `awk '/^### D-/{h=$2} /„Program:”/{print h" "NR}' foundations/decisions.md`. After my commits it finds D-168, D-174, D-324, D-440 and D-463.
   - D-168, D-174 and D-324 name the list „Program:” of the program panel on the screen of a map run, another control, and stay as they are.
   - D-440 is plan row 44 (agent D).
   - D-463 is left to the orchestrator: the slices that change the label (Slices 6 and 26) or the return step would bring its `tests:` clause in line with it.
3. **D-55's `tests:` clause, in the projected wording, names only „Wejdź jako {imię} →” „inactive, whichever character is picked”.** One case is left out. When the character of the waiting or ended manual map run is the only character the card could pick, the card has no pick and shows the inactive „Wejdź →”. That case comes from row 5 of *Settlements to record*, which D-329 now holds, and from row 6, which D-287 now holds. I wrote the clause as projected. A test of that case quotes D-329 or D-287, not D-55, so nothing collides.

## Foundation check

Command, from the worktree root: `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`. Exit code 1, „206 errors”. Every error is a `decision:` line in a test whose quotation no longer matches any binding sentence of its decision. There is no other error and no other listed line.

These 19 of the listed lines name an entry of my rows, each a quotation of a sentence whose meaning changes:

- D-170: tests/view/maps-screen.test.mjs:1084, :1170, :2143 — the list at the character in „Kto idzie” of the card of a map.
- D-180: tests/view/maps-screen.test.mjs:1085, :1201, :1294; tests/view/trip.test.mjs:177 — „The card of a map shows what of the plan enters”.
- D-188: tests/sim/trip.test.mjs:288; tests/view/maps-screen.test.mjs:1244, :1295; tests/view/trip.test.mjs:160 — „On the card of a map, at a character, …”.
- D-441: tests/sim/judging-record.test.mjs:281, :314, :836; tests/view/maps-screen.test.mjs:2273 — „beside the list „Program:””.
- D-487: tests/view/knowledge-facts.test.mjs:103 — „as the card of a map does not change it”.
- D-489: tests/view/maps-screen.test.mjs:1034 — „The card of a map shows at each character …”.
- D-490: tests/view/maps-screen.test.mjs:1035, :1347 — „„Puść w pętlę” stands in the section „Kto idzie” …”.

Every other quotation of my entries still finds its sentence. That covers all of D-179, D-51, D-54, D-55, D-169, D-173, D-215 and D-384, the other sentences of D-170, D-180, D-188, D-487, D-489 and D-490, all of D-04, and the other sentences of D-441. So no decision I altered is left with nothing that holds it. The other 187 listed lines name entries of rows 1–23, the other agents' rows.

## Unread material

- The definition `definicja_projektu_4_loop2.md` (sha256 f907e34173fe, checked): I read whole the entries of my rows under their headings (lines 1843–1935, 2288–2441, 2940–3226) and their *Meaning (pl)* lines. For D-441 (heading at line 3227) I read the *Meaning (pl)* line and a field-by-field comparison by script, not the prose. I read none of the rest.
- `task.md`: read lines 1–100, 258–518 and 593–640. Lines 100–257 (*Questions to settle* after Q1, *Context*, *Questions carried to cycle*) and 519–592 (entries realized in part) were not read.
- `plan.md`: read only the table of *Foundation entries*, by search. No other section was read.
- `foundations/decisions.md`: I read whole, at the base, the entries of my rows and D-171, D-172, D-174, D-442, D-50, D-52, D-189 (in part), which stand beside them. Every other entry was read only through search hits. `foundation-index.md` was not opened: the entries were located by heading.
- `foundations/part_map.md`: not read. *Scope* of every entry is unchanged from the base and equal to the definition's, and the check accepts it.
- `foundations/invariants.md`: I read whole only the five invariants whose *Derives from* names one of my decisions (simulation-isolation, simulation-inputs, minute-span-split, solved-map-manual-run, judging-cache-reading). `foundations/glossary.md`: only its list of headings.
- the-way: I read whole the files of the method and of the decision element. Of the example WAY-03 I read only its first part.
- `.runs/task-cycles/mapy/reports/foundation-a-report.md`: read whole. The report of agent B was not read, since the handoff does not name it.

## Searches not found or unclear

- Invariants whose *Derives from* names a decision of my rows: five found (D-04 ×3, D-489, D-441). The change touches none of their sentences, so none needs a change.
- Decisions that derive from my altered decisions and still use the old wording („card of a map”, „Kto idzie”, „„Program:””, „„Wejdź””): only D-463 (concern 2), beside D-243 and D-329, which are other agents' rows. D-324's „Program:” is the list of the program panel and stays as it is.
- Glossary terms for the card of a map or „Kto idzie”: none. The terms my entries use — „page of a map”, „trip plan”, „judging”, „manual map run” — are in the glossary in the meaning used.
- Rows of *Settlements to record* naming an entry of my rows: none.

## Working copies

- `.runs/foundation-c` held:
  - the scripts that compared the projected entries with the log and counted their words;
  - their outputs, among them the comparisons of each entry before and after my edits;
  - the list of quotations of my entries in the tests;
  - the outputs of the foundation check.
- Removed before returning (`rm -rf` by its full path). Nothing of it remains.
- Kept beside this report: the probe `foundation-c-probe-entries.py` and its output `foundation-c-probe-entries.txt`. They show that every entry of my rows equals its projected entry, with only the D-180 differences of concern 1. The command is under *Entries* above.
