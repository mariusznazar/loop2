done with concerns

# Report — Foundation entries, part B (rows 16–30), task `siedziba-i-postac`

Worktree `the task's worktree`, branch `task/siedziba-i-postac`.
Method: `.the-way/task-cycle/change/SKILL.md` and `.the-way/task-cycle/skill/foundation_step.md`, the
decisions' skill (`elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`,
`elements/common/rules.md`, `elements/common/way_of_working.md`, example WAY-03) and the invariants'
skill (`elements/invariants/skill/SKILL.md`, `decide_entry.md`, `draft.md`, `write.md`, `template.md`).

## Concerns (why „with concerns”)

1. **35 quotations broke beyond the 94 of task To do 14.** Every one is forced by a meaning the entry
   had to take (list below), but the plan gives Slices 3–5 only the D-246, D-27, D-199 and D-282
   lines; the D-217, D-467, D-44, D-330, D-39, D-42, D-272 and D-280 lines below fall to the code
   slices of their files or to Slice 17. Twelve of them (D-217 in `maps-screen.test.mjs` and
   `team-lines.test.mjs`, the „Kto idzie” line) quote a passage whose meaning for „Kto idzie” stays,
   but whose sentence had to lose „The screen of a character”, which no longer shows the line.
2. **D-39 and D-40 stand at exactly 600 words, D-44 at 597** (the limit is 600). To fit rows 9, 1 and
   5/6 I shortened wording of other passages of these three entries that no test quotes, keeping
   their meaning in the foundation (choices 1–4 below). A reviewer should read those edits.
3. **Row 1's list moved from the binding sentence into the *Verification* pair of D-40** (choice 2):
   the binding sentence holds the rule („`highlight` … or, always, this thing set apart on its card,
   framed in `divider` or none where it takes no click”) and the complies example holds the row's
   whole list, the things of tasks 3 and 4 (the tile of a character in „Wyślij na wyprawę”, the
   badge of an item, the clock of a map run) included. No test of this change can hold those three,
   so that part of the pair stays after the return step.

## Entries

Each entry: its meaning in English, then in Polish, and its mark.

- **Row 16 — D-499, in part** — `projected`.
  - EN: The accent also fills the bar of how full the chest is, frames a tile of the chest whose details stand open and frames the details of an item and a sheet from the bottom as blocks over the screen, and the counter „3 pkt do wydania” is its example of a counter that invites the player to act.
  - PL: Akcent wypełnia też pasek zapełnienia skrzynki, obwodzi kafel skrzynki z otwartymi szczegółami oraz szczegóły przedmiotu i arkusz od dołu jako bloki nad ekranem, a „3 pkt do wydania” jest przykładem licznika zapraszającego do działania.
- **Row 17 — D-39, in part, with Settlements row 9** — `projected`, `row 9`.
  - EN: `positive` frames the card on Siedziba of every character not at the camp (map run, earning loop, manual map run) and colours the dot „●” before the line of what the character does wherever that line stands, the header card of Postać included, the dot standing in `text-secondary` at the camp.
  - PL: Zieleń obwodzi kartę w Siedzibie każdej postaci poza obozem (wyprawa, pętla zarobkowa, przejście ręczne) i barwi kropkę „●” przed linią tego, co postać robi, wszędzie tam, gdzie ta linia stoi, także w karcie nagłówka ekranu Postać; w obozie kropka jest w `text-secondary`.
- **Row 18 — D-40, in part, with Settlements row 1** — `row 1`. The bar of the practice of a tree and the block over the screen („may cast a shadow”) already stood word for word; the entry changes only for row 1.
  - EN: `highlight` also means a thing set apart on its card, under which it stands always, unchanged under the pointer, such a thing framed in `control-border` where it can be clicked and in `divider` or not at all where it takes no click.
  - PL: `highlight` znaczy też rzecz wyodrębnioną na swojej karcie i stoi pod nią stale, bez zmiany pod kursorem; taka rzecz ma ramkę w `control-border`, gdy da się ją kliknąć, a w `divider` albo żadnej, gdy nie.
- **Row 19 — D-42, in part** — `projected`.
  - EN: The 3:1 threshold of the green frame against `panel` and `highlight` holds for the card of every character not at the camp, not only one in an earning loop.
  - PL: Próg 3:1 zielonej ramki wobec `panel` i `highlight` obejmuje kartę każdej postaci poza obozem, nie tylko w pętli zarobkowej.
- **Row 20 — D-44, in part, with Settlements row 5** — `projected`, `row 5`.
  - EN: The screens build the tile of a slot (its pick now beside it), the closed „+ nowa postać” as the dashed button, and each tile of the chest as a new kind of the shared button, the item tile: a square with its item's icon and count in a corner, framed in `accent` while its details stand open.
  - PL: Ekrany budują kafelek miejsca (z wyborem obok), zamknięte „+ nowa postać” jako przycisk przerywany i każdy kafel skrzynki jako nowy rodzaj wspólnego przycisku, kafel przedmiotu: kwadrat z ikoną przedmiotu i liczbą w rogu, z ramką w `accent`, dopóki stoją jego szczegóły.
- **Row 21 — D-274, in part** — `projected`.
  - EN: „Wybierz mapę →” is the main button in the header card of Postać and on the card of each character at the camp on Siedziba, so Siedziba holds one at each such card.
  - PL: „Wybierz mapę →” jest przyciskiem głównym w karcie nagłówka ekranu Postać i na karcie każdej postaci w obozie w Siedzibie, więc Siedziba ma go przy każdej takiej karcie.
- **Row 22 — D-276, in part** (heading now „What is a tab of the browser view, and which sections stand in tabs?”) — `projected`.
  - EN: On Siedziba and on Postać the sections used one at a time stand in tabs in both layouts: Drużyna and Skrzynka, Wyposażenie and Umiejętności.
  - PL: W Siedzibie i na ekranie Postać sekcje używane po jednej stoją w zakładkach w obu układach: Drużyna i Skrzynka, Wyposażenie i Umiejętności.
- **Row 23 — D-272, in part** — `projected`.
  - EN: A picture of a character stands in the header card of Postać, among the tiles of its gear and on its card on Siedziba, with no clearing under it, and text never stands on it.
  - PL: Obrazek postaci stoi w karcie nagłówka ekranu Postać, wśród kafelków wyposażenia i na jej karcie w Siedzibie, bez polany pod spodem, a tekst nigdy na nim nie stoi.
- **Row 24 — D-217, in part, with Settlements row 4** — `projected`, `row 4`.
  - EN: Siedziba (once, in the tab „Drużyna”) and the header card of Postać show the resurrection as the plaque „♥ Wskrzeszenia {u} z {c}” whose click opens an explanation beside it, which closes with a second click on the plaque, a click outside it or Escape and has no „✕”; „Kto idzie” keeps its whole line.
  - PL: Siedziba (raz, w zakładce „Drużyna”) i karta nagłówka ekranu Postać pokazują wskrzeszenia jako plakietkę „♥ Wskrzeszenia {u} z {c}”, której kliknięcie otwiera obok objaśnienie, zamykane drugim kliknięciem plakietki, kliknięciem obok albo Escape, bez „✕”; „Kto idzie” zachowuje całą linię.
- **Row 25 — D-280, in part** — `projected`.
  - EN: „Wybierz mapę →” in the header card and on the card of a character at the camp is a link to `#/mapy` that picks no map and no character, „Podejrzyj wyprawę” on the card of the character of a manual map run leads to that map run, and both are controls of their own beside the link of the card.
  - PL: „Wybierz mapę →” w karcie nagłówka i na karcie postaci w obozie prowadzi na `#/mapy` i nie wybiera ani mapy, ani postaci, „Podejrzyj wyprawę” na karcie postaci przejścia ręcznego prowadzi do tego przejścia, a oba są osobnymi kontrolkami obok odnośnika karty.
- **Row 26 — D-330, in part** — `projected`.
  - EN: The first of the three clicks to a first map run is „Wybierz mapę →” on the card of a character at the camp or the item „Mapy”, then the row of the map and „Wejdź”, the button picking no map and no character.
  - PL: Pierwszym z trzech kliknięć do pierwszej wyprawy jest „Wybierz mapę →” na karcie postaci w obozie albo pozycja „Mapy”, potem wiersz mapy i „Wejdź”; przycisk nie wybiera ani mapy, ani postaci.
- **Row 27 — D-287, in part, with Settlements row 7** — `row 7`. Its first two paragraphs stay word for word (the quotation `tests/view/maps-screen.test.mjs:1523` still stands).
  - EN: The name of a tab heads the section in it and no section heading stands inside the tab, so the sentence of an unfinished map run stands at the top of the tab „Wyposażenie”, right under its name, and that of „Umiejętności” at the top of its tab.
  - PL: Nazwa zakładki jest nagłówkiem sekcji w niej i w zakładce nie stoi nagłówek sekcji, więc zdanie o niezakończonym przejściu stoi na górze zakładki „Wyposażenie”, tuż pod jej nazwą, a zdanie „Umiejętności” na górze swojej zakładki.
- **Row 28 — D-467, in part** — `projected`.
  - EN: On Postać the lines of the wear stand beside the tiles in the computer layout and under them in the phone layout, and a hatchet's words stand in the name and the details of its tile in the chest of Siedziba.
  - PL: Na ekranie Postać wiersze zużycia stoją obok kafelków w układzie komputera i pod nimi w układzie telefonu, a słowa toporka stoją w nazwie i szczegółach jego kafla w skrzynce Siedziby.
- **Row 29 — invariant `loop2-container-sprites`, in part** — `projected`. *Derives from* gains D-272, and D-272's *Verification* names the invariant.
  - EN: The container serves every sprite file that any picture D-272 places asks for, the pictures of a character on its card and in the header card included.
  - PL: Kontener serwuje każdy plik obrazka, o który prosi którykolwiek obraz gry z D-272, także obrazek postaci na karcie i w karcie nagłówka.
- **Row 30 — D-217 (Settlements row 10) and D-44 (Settlements row 6)** — `row 10`, `row 6`.
  - EN: After the plaque's text stands „ⓘ”, which says the plaque can be clicked, which a screen reader skips and which is no part of the text; the screens build the plaque as a new kind of the shared button, the explanation button, a pill of text that opens an explanation.
  - PL: Po tekście plakietki stoi „ⓘ”, który mówi, że da się ją kliknąć, czytnik ekranu go pomija i nie jest częścią tekstu; ekrany budują plakietkę jako nowy rodzaj wspólnego przycisku, przycisk objaśnienia: pigułkę z tekstem, która otwiera objaśnienie.

### Pairs of examples added, word for word

These pairs are kept until a test of the same change holds the sentence. Any part that no test of
this change holds when the return step runs makes its entry `the cycle's`. The new items are
appended to each entry's existing complies/violates lists.

- **D-499** — complies, added: „„3 pkt do wydania” under the name of the tab „Umiejętności” in `accent`; the fill of the bar of how full the chest is in `accent`; the tile of the chest whose details stand open framed in `accent`; the window and the sheet of the details of an item, the explanation of the plaque of the resurrection and the window „Autorzy grafiki” framed in `accent`”. violates, added: „the fill of the bar of how full the chest is in `positive`; the tile of the chest whose details stand open framed in `selected`; the sheet of the details of an item framed in `divider`”.
- **D-39** — complies, added: „the card on Siedziba of a character in a manual map run, going, paused or ended, framed in `positive`, with the dot „●” in `positive` before „Przejście: Las · minuta 12”, and the same dot before that line in the header card of its screen Postać; the dot in `text-secondary` before „W obozie” on the card and in the header card of a character at the camp, the frame of that card not in `positive`.” violates, added: „the card of a character in a manual map run framed as the card of a character at the camp; the header card of the screen Postać showing the line of what the character does with no dot before it; the dot standing beside the character's name.”
- **D-40** — complies, added: „on `highlight` at rest and under the pointer alike, lighter than the card or the block they stand in, the things set apart on their card — the tile of the chest, the tile of a slot of the gear, the plaque of the resurrection, the pick of a slot, the field of the picture in the header card of the screen Postać, the square of the icon in the details of an item, the tile of a character in the card „Wyślij na wyprawę”, the badge of an item and the clock in the header of the screen of a map run —, the tile of the chest, the tile of a slot and the plaque framed in `control-border`, the field of the picture, the square of the icon and the badge of an item in `divider`, and the pick of a slot and the clock with no frame.” violates, added: „the tile of the chest with no background of its own, taking `highlight` only under the pointer; the tile of the chest or the plaque framed in `divider`, or with a lighter frame under the pointer; the field of the picture in the header card on the `panel` of the card.”
- **D-44** — complies, changed/added: „…selected while its pick stands open beside it in the computer layout and under it in the phone layout; … each tile of the chest of Siedziba drawn as the shared item tile, a square with the icon of its item, the count of a counted item in its corner and none at a piece, framed in `accent` while its details stand open; the plaque „♥ Wskrzeszenia {u} z {c}” on Siedziba and in the header card of the screen Postać drawn as the shared explanation button, a pill of text that opens its explanation; both kinds shown on the kitchen-sink page in each of their states;” violates, added: „a tile of the chest made as a `<button>` of Siedziba with a class of its own, or as a variant of the tile of a slot or of the badge of an item; the plaque of the resurrection drawn as a plain button 40 px high, or by the screen for itself; the kind of the plaque named a plaque in the code or on the kitchen-sink page.” (and „+ postać” → „+ nowa postać” in the existing items)
- **D-274** — complies, added: „„Wybierz mapę →” in the header card of the screen Postać and at the foot of the card of each character at the camp on Siedziba filled with `accent`, its text in `on-accent`, and „Podejrzyj wyprawę” on the card of the character of a manual map run a plain button”. violates, added: „„Wybierz mapę →” on a card on Siedziba drawn as a plain button or as an action of a section”.
- **D-276** — complies, added: „Drużyna and Skrzynka of Siedziba as two tabs in the computer layout too, one of them shown at once; Wyposażenie and Umiejętności of Postać as two tabs”. violates, added: „the chest standing under the team on Siedziba; a new section of Siedziba standing under its tabs rather than as a tab; the gear and the skills of Postać side by side in the computer layout”.
- **D-272** — complies, added: „the picture of a character in the header card of Postać and on its card on Siedziba, with no clearing under it and no text on it, its name beside it”. violates, added: „the name of a character laid over its picture on its card on Siedziba”.
- **D-217** — the pair now reads: complies „„Wskrzeszenie drużyny: użycia 3 z 3” in `text-secondary` in „Kto idzie”; the plaque „♥ Wskrzeszenia 3 z 3 ⓘ” in `text` once at the top of the tab „Drużyna” while the team holds a character, none there for an empty team and none in a card of a character, and in the header card of the screen Postać, its name read by a reader of the screen as „♥ Wskrzeszenia 3 z 3”; a click on it opening beside it its explanation, with „Następne za 2 godz. 5 min czasu realnego.” while the stock is not full, rewritten at each reading of the clock while it stands open, and „Następne za 40 min czasu realnego.” below an hour, none while the stock is full, and „Śmierć zabierze wprawę i wykupione stopnie.” in `danger` at zero uses alone; a second click on the plaque, a click outside the explanation and Escape each closing it”; violates, added: „the plaque in `positive`, or in `danger` while a use is left; the plaque in the card of each character on Siedziba; „ⓘ” read as a part of the name of the plaque; the explanation with a „✕”, or staying open after Escape or after a click outside it; the explanation opening only under the pointer”.
- **D-280** — complies, added: „„Wybierz mapę →” on the card of a character at the camp on Siedziba and in the header card of its screen Postać opening `#/mapy` with no map picked; „Podejrzyj wyprawę” on the card of the character of a manual map run opening the screen of that map run; a click on either opening no screen Postać”. violates, added: „„Wybierz mapę →” opening the page of a map; „Wybierz mapę →” on the card of a character in a manual map run or in an earning loop”.
- **D-330** — a new pair: complies „a player with one character at the camp reaching the first map run by „Wybierz mapę →” on its card, the row of Skraj lasu and „Wejdź”; „Wybierz mapę →” opening `#/mapy` with no map picked, also when the player came from the card of another character”; violates „„Wybierz mapę →” opening the page of a map, or the screen Mapy with only that character in „Kto idzie””.
- **D-287** — complies, added: „the sentence of the unfinished map run at the top of the tab „Wyposażenie”, right under its name and over both columns of the tab, with no heading „Wyposażenie” inside the tab”. violates, added: „a heading „Wyposażenie” with the bar of a section heading inside the tab „Wyposażenie”, over that sentence”.
- **D-467** — complies, added: „on the screen Postać the lines of the wear beside the tiles of the gear in the computer layout and under them in the phone layout; „Toporek — 24/30 użyć, 4 min szybciej” in the name and in the details of the tile of that hatchet in the chest of Siedziba”. violates, added: „the lines of the wear under the tiles in the computer layout; the tile of a hatchet in the chest of Siedziba whose name or details give no uses”.

The *Rejected* fields gained only ways the rows' sources keep: D-39 (Q7 b), D-40 (Q1 case 2 b), D-44
(Q3 c, d, e), D-217 (Q2 case 4 b, Q8.3 b, and the projected entry's whole-line way), D-276, D-280,
D-330 (the projected entries' ways) and D-287 (Q5 b). The ways that only re-read approved words and
reopen the definition (Q1 2 a2, Q3 b, Q5 a2, Q7 a2, Q8.3 a2) were left out, as ways of the process.
The `D-280` way „a second way to the maps, a button „Wybierz mapę” at each character …” left
*Rejected*, since it is now chosen.

## Commits

- `9f451f25` — D-499, D-39, D-40, D-42 (rows 16–19)
- `be5794c0` — D-44, D-217 (rows 20, 24, 30)
- `f01fe0db` — D-274, D-276, D-280, D-330 (rows 21, 22, 25, 26)
- `4b7f7489` — D-272 and invariant `loop2-container-sprites` (rows 23, 29)
- `539b176e` — D-287, D-467 (rows 27, 28)

Files: `foundations/decisions.md` (+128 −98 over the five commits), `foundations/invariants.md`
(+2 −2). I staged each commit from hunk patches with `git apply --cached` and `git add
foundations/invariants.md`. Nothing under `.runs/` is committed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` on `f86dd1c2` (before): exit 1, 49 errors, all broken quotations of part A's entries.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` after writing: exit 1, 84 errors, plus 1 listed line.
- `python -B .the-way/elements/common/foundation_check.py` at `539b176e`: exit 1, 84 errors (the 49 of part A plus the 35 below), and the listed line „foundations/invariants.md:1218: listed: `loop2-container-sprites` reads `test` and its sentence is changed by this change, while no file citing it changed (tests/invariants/test_loop2_container_sprites.py, tests/view/scene-picture.test.mjs)”. The request must name that invariant and say what its sentence now says. No error of the word or sentence limits.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0 (0 error, 0 warn, 141 info).
- `npm test` was not run, by the cycle's rule. No test was written or changed.
- Sizes of the binding sentences, measured with the script's own `binding` and `begins_sentence`: D-39 600 words, D-40 600, D-44 597, D-42 497, D-467 422, D-217 338, D-274 289, D-499 273, D-287 268, D-276 217, D-280 536, D-272 77, D-330 57. Every paragraph has at most 3 sentences and 300 words.

## Broken quotations (file:line — entry — what forced it)

- `tests/view/account-screen.test.mjs:2905`, `:4561`, `tests/view/headquarters-screen.test.mjs:1388` — D-330: „Wybierz mapę →” on the card now shares the first click with „Mapy” (row 26). `headquarters-screen.test.mjs:1388` asserts that nothing on Siedziba leads to Mapy, which is now false.
- `tests/view/account-screen.test.mjs:3328`, `:3329`, `:5325`, `:5326`, `tests/view/character-screen.test.mjs:258`, `tests/view/headquarters-screen.test.mjs:442`, `:459`, `:460` — D-217: the line under „Drużyna” and on the screen Postać gave way to the plaque (row 24).
- `tests/view/maps-screen.test.mjs:1087`, `:1141`, `tests/view/team-lines.test.mjs:105`, `:113`, `:121`, `:129`, `:139`, `:173` — D-217: same cause. The words of the „Kto idzie” line are kept, but the sentence now opens „A character in the section „Kto idzie” … shows”, since „The screen of a character” no longer shows that line.
- `tests/view/character-gear-pieces.test.mjs:275`, `:293`, `tests/view/chest-pieces.test.mjs:129`, `tests/view/gear-lines.test.mjs:200` — D-467: a hatchet line now stands beside or under the tiles, and the chest list became tiles (row 28).
- `tests/view/character-gear.test.mjs:263`, `:401` — D-467: „right under the tiles” became „beside the tiles … and under them in the phone layout” (row 28).
- `tests/view/shared-controls.test.mjs:1036`, `:1065`, `:1088`, `:1167` — D-44: the pick of a slot now stands „beside it”, not „under it” (row 20; D-461 of part A).
- `tests/view/shared-controls.test.mjs:148`, `:1254` — D-44: „+ postać” became „+ nowa postać”, and that paragraph merged with the slot tile and the two new kinds to fit 600 words (rows 20, 30).
- `tests/view/headquarters-screen.test.mjs:583` — D-39: the frame and the dot now cover every character not at the camp, and the dot stands before the line of what it does (row 17).
- `tests/view/headquarters-screen.test.mjs:584` — D-42: „in an earning loop” became „not at the camp” (row 19).
- `tests/view/character-screen.test.mjs:868` — D-272: the figure is no longer only „at the top of the screen Postać”, and the picture of a character stands on its card too (row 23).
- `tests/view/character-screen.test.mjs:534` — D-280: the link „Wybierz mapę →” of the frame became the main button of the header card and of the card on Siedziba (row 25; D-447 of part A).

Quotations I kept, against which I checked: `tests/view/maps-screen.test.mjs:1523` (D-287), every
D-499, D-40, D-274, D-276 and D-280 quotation other than `character-screen.test.mjs:534`, the D-217
„The minutes are rounded up…” lines, and the D-467 lines about the screen of a map run.

## Own-work check (WAY-164)

- **Requirement most likely unmet:** keep word for word every passage a test quotes whose meaning does not change (plan, *Choices*, „quoted passages”).
- **Check:** I collected every `decision:` line of my 13 decisions in tests (236 lines, 101 distinct quotations). I ran the foundation check before and after and diffed the two reports. I read each of the 35 new breaks against the change that caused it (list above) and kept the rest.
- **Result:** 35 breaks, each forced by a changed meaning. I chose the wording where a break could be avoided:
  - D-274: a new sentence beside the quoted one;
  - D-280: a new sentence, keeping „A player reaches a first map run … the item „Mapy” …, the map's row and „Wejdź””, which is still true;
  - D-287: a new paragraph;
  - D-276: a new paragraph;
  - D-272: the prefix is kept.
- **Second check:** the word and sentence limits — the size errors of the check are none.

## Choices, with the way rejected and its cost

1. **D-40 to 600 words.**
   - Edits: the `highlight` clause carries row 1 (+18 words). „`selected` that this is the value chosen” became „`selected` the value chosen” (−3). The tail „, and so does the icon on each plaque of a discovery in the scene” was removed from paragraph 2 (−13). D-43's binding sentence still holds that meaning word for word („and so does the icon on each plaque of a discovery in the scene, where no text stands beside it either”), and no test quotes the tail.
   - Rejected: removing „while the player's tab and what stands open take `accent`” instead, because D-279 cites D-40 for it.
   - Cost if wrong: a reviewer may want the discovery icon back in D-40, which then needs about 13 words found elsewhere.
2. **Row 1's list in the *Verification* pair of D-40**, not in the binding sentence. The whole list (about 99 words) cannot fit in 600.
   - Rejected: a new decision for row 1, against the row's „Goes to: sentence of D-40” and against WAY-19, since the meaning of `highlight` is D-40's question.
   - Cost if wrong: a later agent reads the reach of „a thing set apart on its card” from examples rather than from a closed list.
3. **D-44 to 597 words.**
   - Edits: the paragraphs of the slot tile and the dashed button merged with the two new kinds into one sentence. „and its background and the role of its name under the pointer and while its explanation stands open are those D-40 gives it” was removed from the paragraph of the body-row cell; D-40 paragraph 3 holds that meaning word for word. Matching words were taken out of the tests clause.
   - Rejected: separate paragraphs for each kind (about 635 words).
   - Cost if wrong: the slices quote one long sentence for four kinds.
4. **D-39 paragraph 6 reworded to fit 600.**
   - Edits: „a character's card”, „while it is not at the camp” (the glossary term „at the camp”) and „(D-279)” in place of „in the sense of D-279”.
   - Rejected: the projected wording „on a map run, in an earning loop or a manual map run” (about 20 words over).
   - Cost if wrong: none to the meaning, since „at the camp” is defined as no manual map run, going, paused or ended, and no earning loop.
5. **D-42 says „the card on Siedziba of a character not at the camp”**, not the projected „on a map run”, to match D-39 and the glossary. Rejected: „on a map run”, which may read as excluding an ended manual map run.
6. **D-276 in part** names only the sections of Siedziba and Postać („On Siedziba and on the screen Postać the sections …”), since Mapy and Wiedza do not stand in tabs today. Its heading takes the projected question.
7. **D-217 keeps the „Kto idzie” line as its own paragraph**, since task 3 replaces it, and puts the plaque first, as the projected entry has it.
8. **D-330 keeps „the row of the map and „Wejdź””**, not the projected „circle … „Wejdź jako {imię} →””, and leaves out „the page of the map picks the first character (D-329)”, both of which are task 3's. D-330 *Relations* gains `derives from D-447`.
9. **The two kinds named „the item tile” and „the explanation button”** as the handoff settles. The code kinds `item-tile` and `explain` stand nowhere in the foundation, as no kind's code name does in D-44. No glossary entry: a reader of the field reads both names without one, so WAY-95 asks for none.

## Reaches beyond the handoff

- The log around my entries, read for the search of the foundation: D-41, D-43 (to confirm the meaning moved out of D-40 stands there), D-45, D-273, D-275, D-277, D-279 (it cites D-40 for the accent at a chosen place, so that clause stayed), D-396, D-500, D-501, D-502 and D-503 (part A, read as the form of a pair), D-218, and the *Relations* of every decision deriving from my 13 (D-279, D-218, D-245, D-246, D-277 and others; none needed a change).
- Invariants `design-token-contrast` (no new pair needed: `control-border` and `accent` already keep their thresholds on `highlight`) and `loop2-container-sprites`.
- The glossary entries „at the camp” and „headquarters” (for the wording of D-39 and D-42).
- Tests read for the meaning of a quotation:
  - `tests/view/headquarters-screen.test.mjs:1380–1410`, `tests/view/account-screen.test.mjs:2898–2915` and `:4552–4570` (D-330);
  - `tests/invariants/test_loop2_container_sprites.py:1–40`, `:120–150` and `tests/view/scene-picture.test.mjs:555–575` (the tests that cite the invariant: the PNG set holds `mage-idle.png`, so the new sentence holds).
- `.the-way/elements/common/foundation_text.py` and parts of `foundation_check.py`, to measure the limits with the check's own counting.
- the-way's WAY-03, the example `examples.md` names.

## Working copies

`.runs/foundation-b/` held:
- the collected quotations (`quotes.txt`, `quotes-grouped.md`);
- the scripts `group.py`, `measure.py` and `split.py`;
- the hunk patches `all.patch` and `group-A`–`E.patch`;
- the check outputs (`check-before.txt`, `check-after.txt`, `check-full.txt`, `check-final.txt`, `check-diff.txt`, `instr.txt`);
- the search outputs `search1.txt` and `search2.txt`;
- part A's diffs, `worddiff.txt`, `derivers.txt` and `way03.md`.

The report holds what it needs of them. I removed the directory before returning: `.runs\foundation-b`.

## Unread material

- `.runs/orchestrator/index-browser-view.md` — not read. I read each entry of my rows whole from `foundations/decisions.md` instead, and the neighbours listed under „Reaches”.
- The project definition — read only for my rows: the accent entry, D-39, D-40, D-42, D-44, D-274, D-276, D-272, D-217, D-280, D-282 (in passing), D-330, D-287, D-467 and `loop2-container-sprites`.
- `foundations/glossary.md` — read in part (its headings and the entries „at the camp” and „headquarters”).
- `foundations/part_map.md` — not read. No *Scope* or *Part* changed: all stay `browser-view`, and the invariant keeps its parts.
- `.the-way/elements/common/reaching_another_skill.md` — not read. I read `record-invariant` as a file, which is what that file prescribes for an agent with no skill tool.
- The invariant entries of the-way that `elements/invariants/examples.md` names — not read. I followed the template and the product's own entry form.

## Searches not found or unclear

- How to write a row whose sentence cannot fit the 600-word limit of the decision its „Goes to” names. Rows 1 (D-40), 5 and 6 (D-44) and 9 (D-39) fell on entries at 593–599 words. Neither the foundation step nor the template says whether to compress other text, move a list to *Verification* or open a new number. I compressed and moved the list (choices 1–4).
- Whether a pair item that restates a row's list for things other tasks build (D-40: the tile of a character in „Wyślij na wyprawę”, the badge of an item, the clock) makes the entry `the cycle's`. The row gives those things, but the pair is a field the writer adds.

## Other places that state what changed

All are outside the files of my entries. Named here, not changed.

- Search: from the root, `git ls-files -z -- ':!.the-way' ':!foundations' ':!tests' | xargs -0 rg -U -n` with `\s+` between words, for „chest list”, „+ postać”, „no button at a character”, „in an earning loop on Siedziba”, „frame of a character in the camp”, „right under the tiles”, „dot „●” beside”, „kropka „●” przy”, „Wskrzeszenie drużyny: użycia”, „first of the three clicks”, the old D-276 question, „stands open under it”, „Each of the five stands” and „icon on each plaque of a discovery”.
- „+ postać” (D-44 now „+ nowa postać”):
  - `.agents/skills/loop2-play/SKILL.md:93` and `.claude/skills/loop2-play/SKILL.md:93` — no slice of the plan names these;
  - `guidelines/coding-browser-module.md:345` (Slice 16);
  - `guidelines/styleguide-browser-view.md:387`, `:949`, `:971`, `:977`, `:2591`, `:2592`, `:2625`, `:2632` (Slices 1–2);
  - comments in `src/browser/view/headquarters.tsx:8`, `src/browser/headquarters.css:3`, `:292`, `src/browser/view/controls/react-button.tsx:17`, `src/browser/view/team-cards.tsx:5`, `:150`, `:154`, `:216` and `src/browser/styles.css:819`.
- „the chest list of Siedziba” (D-467, D-475): `src/browser/view/gear-lines.ts:5`.
- „right under the tiles” (D-467): `src/browser/view/character-gear.tsx:11`, `src/browser/character-screen.css:138`.
- „the frame of a character in the camp” with the link „Wybierz mapę →” (D-280, D-447): `src/browser/character-screen.css:296`.
- The resurrection line (D-217): `guidelines/styleguide-browser-view.md:2581` („Good” of the rule „The section „Drużyna” of Siedziba”, the line under „Drużyna”), and `:2582`.
- The dot and green frame of the card (D-39): `guidelines/styleguide-browser-view.md:32`, the row `positive` of the table „Roles”, already in task To do 13.
- The old sentence of `loop2-container-sprites`: the docstring of `tests/invariants/test_loop2_container_sprites.py:1–4` and `:10–11`, and „Does NOT cover” at `:36–39`. Slice 8 owns that check.
- The rest of what rows 1, 9 and 15 change in the styleguide stands in task To do 13 and Slices 1–2.

## Changed after the return to the agent

Findings B1, M2 and M4 of `reports/whole-findings.md`, on the head `04236d84`, with the orchestrator's choices.
Status: done with concerns (the concerns are listed at the end of this section).

### Commits

- `dd31c5bf` — B1: D-275.
- `4e03de30` — M2: D-42, D-40 (*Rationale* and pair), D-48 (*Verification* wording), invariant `design-token-contrast`, and `tests/invariants/test_design_token_contrast.py`.
- `9ea0181f` — M4: D-446, and `tests/view/character-parts.test.mjs:96`.

Over the three commits: `foundations/decisions.md` +24 −14, `foundations/invariants.md` +1 −1,
`tests/invariants/test_design_token_contrast.py` +18 −5, `tests/view/character-parts.test.mjs` +1 −1.
The two test files changed outside the foundation files because the orchestrator sent me back to
them. In `character-parts.test.mjs` only the `decision:` line changed, and no assertion. In the
contrast test the pairs and two control cases were added.

### Entries changed

**B1 — D-275** (mark: `the cycle's`; the human accepts it at the merge). The new binding sentences
of D-275, word for word, for re-pointing `guidelines/styleguide-browser-view.md` about lines
1038–1045 and 2913–2914:

> An action that opens or leaves a state of a form and stands under that form — „Nie pamiętam hasła”, „Wróć do logowania” and „Anuluj” of the login card — is a secondary action: underlined text in `text-secondary` without a frame, and a button still, since it changes the state of the screen and has no address. The link „Autorzy grafiki”, which stands alone as the last thing of Siedziba and opens the window of the credits over the screen (D-27), is a secondary action as well, its text at the small size. Every other action of the browser view keeps the button D-44 gives it.

- The first sentence is kept word for word, so its four quotations stand.
- The new sentence is the second.
- The third sentence is unchanged; it now follows the new one.
- EN: Besides the actions under a form, the link „Autorzy grafiki” at the foot of Siedziba, which opens the window of the credits, is a secondary action — underlined text in `text-secondary` with no frame, at the small size — and no other action outside a form is.
- PL: Poza działaniami pod formularzem akcją poboczną jest też odnośnik „Autorzy grafiki” u dołu Siedziby, który otwiera okno autorów grafiki — podkreślony tekst w `text-secondary` bez ramki, w rozmiarze drobnym — i żadne inne działanie poza formularzem.

Pair added, word for word:
- complies: „„Autorzy grafiki” at the foot of Siedziba as underlined text in `text-secondary` at the small size, without a frame, opening the window of the credits”
- violates: „„Autorzy grafiki” drawn as a plain framed button; „Podejrzyj wyprawę” or another action outside a form drawn as underlined text by its likeness to „Autorzy grafiki””

*Rationale* gained: „The link „Autorzy grafiki” at the foot of Siedziba is a note of that screen, as the credits are on the login card, and opens a window rather than taking the player on, so it stands as the lesser way, as the mockup of Siedziba draws it.” Two passages were reworded to match it: „Holding the text to the actions under a form and to that one link, each named here, …” and „Accepted with it: outside forms and that link the hierarchy of actions stands in the three levels of D-274, not in text.”

*Rejected* is unchanged. No statement of the human names the ways weighed for the new sentence. The finding's way (b), the plain button, is the cycle's way and not the human's, so it is not written there.

**M2 — D-42, D-40, D-48, `design-token-contrast`.**

- **D-42**, binding sentence: „… while as the track of the bar of practice of a tree on the screen Postać it has a contrast ratio of at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, pairs of its own and a floor of the product that no criterion of WCAG sets.”
  - *Rationale* gained one sentence: the track stands on `panel`, on `page` in the content of a tab of Postać and on `highlight` under the pointer, so it keeps the floor against each; on `highlight` it stood at 2.09:1 when the pair was added.
  - EN: The track keeps 2:1 against all three backgrounds it stands on.
  - PL: Tor trzyma 2:1 wobec wszystkich trzech teł, na których stoi.
- **D-40** — I did not change the binding sentence of the bar, „… at a contrast ratio of at least 2:1 against `panel` (D-42) …”:
  - `tests/view/character-screen.test.mjs:1563` quotes it whole, and I may not re-point that file.
  - D-40 stands at exactly 600 words, and no passage that no test quotes can give the 11 or more words a new paragraph needs.
  - So, by the orchestrator's alternative, I put the matter in D-40's *Rationale* and in its pair, with D-42's binding sentence and the invariant holding the pairs. I cut nothing.
  - *Rationale* now says the track stands out „from what the bar stands on — the `panel` of an area, the `page` of the content of a tab of the screen Postać, which stands on no card, and the `highlight` of the row of its tree under the pointer, keeping 2:1 against each (D-42)”, with the accepted cost „under the pointer the track stands nearest its floor, at about 2.1:1 against `highlight`”.
  - complies, added, word for word: „the track of the bar of practice of a tree in `text-disabled`, standing on `page` in the content of the tab „Umiejętności”, on `panel` and on the `highlight` of its row under the pointer, at 2:1 or more against each (D-42).”
- **D-48** *Verification*: „`text-disabled` for the one pair of the track” became „for the pairs of the track”. This is a place in my file that stated what changed.
- **Invariant `design-token-contrast`**, the sentence now reads „`text-disabled`, the track of the bar of practice of a tree on the screen Postać, has at least 2:1 against each of `page`, `panel` and `highlight`, the backgrounds it stands on, …”.
  - Mark: the cycle's, at the orchestrator's choice.
  - EN: The token file keeps the track's 2:1 against `page`, `panel` and `highlight`.
  - PL: Plik tokenów trzyma 2:1 toru wobec `page`, `panel` i `highlight`.
- **`tests/invariants/test_design_token_contrast.py`**:
  - `TRACK_BACKGROUNDS = ("page", "panel", "highlight")` replaces the one pair. The test reads the values from `src/browser/tokens.css`; no ratio is copied into it.
  - Two control cases, „the track of the practice bar at 1.925:1 on page” and „… on highlight” (`page` or `highlight` made `#2a2a2a` against `text-disabled` `#555555`).
  - The docstring's sentence and reading follow the invariant.
  - Real values, computed by the test's own formula: 2.54:1 on `page`, 2.36:1 on `panel`, 2.09:1 on `highlight`.

**M4 — D-446** (mark: `the cycle's`; no row carries it). The new sentence, which ends paragraph 3:

> On its card on Siedziba the field of the picture stands on `panel`, framed in `divider`, and stays on `panel` while the card under the pointer takes `highlight`.

- EN: On the card on Siedziba the picture's field stands on `panel` framed in `divider` and keeps `panel` under the pointer.
- PL: Na karcie w Siedzibie pole obrazka stoi na `panel` z ramką w `divider` i zostaje na `panel` pod kursorem.
- *Verification* tests gained „the field of the picture on the card on Siedziba on `panel`, framed in `divider`, through the real stylesheet”.
- *Rationale* gained: it keeps the mockup's ground while the card around it takes `highlight`.
- `tests/view/character-parts.test.mjs:96` now quotes that sentence (`decision: D-446 "On its card on Siedziba the field of the picture stands on `panel`, framed in `divider`, and stays on `panel` while the card under the pointer takes `highlight`."`). No assertion changed.

Sizes of the binding sentences: D-275 106 words (3 sentences), D-42 506, D-40 600 (unchanged), D-446 292, D-48 53.

### Checks

- `npm test -- tests/invariants/test_design_token_contrast.py`, run with the two control cases before the pairs: exit 1. Both subtests failed for the expected reason, „the check does not flag the track of the practice bar at 1.925:1 on page as '--text-disabled #555555 on --page'”, and the same for `highlight`.
- `npm test -- tests/invariants/test_design_token_contrast.py` after the pairs: exit 0 (3 tests OK).
- `npm test -- tests/view/character-parts.test.mjs`: exit 0 (10 tests).
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, „0 errors”. I ran it before the commits and again at `9ea0181f`.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0 (0 error, 0 warn, 118 info).
- `npx prettier --check tests/view/character-parts.test.mjs`: exit 0.
- `ruff format --check` and `ruff check` on the Python test: exit 0. Ruff was taken from the main checkout's `.runs/quality-venv`, since this worktree has none.
- The full gate was not run.

### What I cut

Nothing. D-40 got no new binding words (see M2), and D-42, D-275 and D-446 had room.

### Other places that state what changed (not changed, outside my files)

- `guidelines/styleguide-browser-view.md:31` (the row `text-disabled` of „Roles”: „z progiem 2:1 wobec `panel`, który na `page` … trzyma z zapasem”) and `:233–236`. Both still name `panel` alone as the pair; the second says the track stands on `page` with room. They should name the three pairs.
- `guidelines/styleguide-browser-view.md` about lines 1038–1045 and 2913–2914 — re-pointing to the D-275 sentence above, as the orchestrator gives it.

### Defects met and not corrected

- `tests/invariants/test_design_token_contrast.py` — its docstring copy of the invariant lacks „`text-secondary`, the knob of a switch of a setting that is off, has at least 3:1 against `text-disabled`, its track,”, and `PAIRS` holds no `("text-secondary", "text-disabled", 3.0)`. So that part of the invariant, which a task before this one wrote, is unchecked by the invariant's test. This was already so at `c5ae2f43`, outside M2.

### Working copies

`.runs/foundation-b/` held the hunk patches (`r.patch`, `B1.patch`, `M2.patch`, `M4.patch`) and the outputs of the test runs and checks; I removed it. I also removed `tests/invariants/__pycache__/`, which my `python -c` import made. A stray output of the first failing run, written to `the main checkout's .runs\worktrees\dtc-fail.txt` outside my directory, was removed at once.

### Concerns of this return

- D-40's binding sentence about the bar still names `panel` alone. D-42, the invariant, D-40's *Rationale* and D-40's pair name all three backgrounds. Bringing D-40's sentence in line needs either re-pointing `tests/view/character-screen.test.mjs:1563` or cutting 11+ words of D-40 that no test quotes.
- D-275's new sentence and D-446's new sentence are `the cycle's`, for the human at the merge.
