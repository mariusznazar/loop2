# Report — Foundation entries, part B (the look and the controls)

Status: done with concerns.

Commits on `task/samouczek` (not pushed):

- `70915c44` — docs: the entries below in `foundations/decisions.md` and `foundations/glossary.md`.
- `3f607df8` — test: the lines `decision:` of tests that outlive the old tutorial, re-pointed.

Checks:

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` → exit 1, 98 errors.
  Before my entries: 96. All 96 earlier errors are still there: the withdrawn D-517 and the old D-482
  quotations in the files of the old tutorial, left by agent A. The 2 new errors are both in the old
  hint tests of `tests/view/shared-controls.test.mjs`: line 3408 (D-44, the hint frame) and line 3457
  (D-40, "a hint (D-482) among them"). They sit next to lines 3438 and 3482, which agent A also left.
  The check reports no word limit and no other error for any entry I wrote.
- No `npm test` run. The tests changed only in comment lines; 4 lines were deleted.

## Entries

### D-501 — Which shared controls besides the button, the fields and the pick cell do the screens build on?
- Mark: `projected` (plan row 4).
- Meaning (en): The screens build every hint of the tutorial from two shared controls, the step beside its lit element and the window in the middle of the screen; the paragraph on „⋯” and „Objaśnienia” stays.
- Meaning (pl): Ekrany budują każdą podpowiedź samouczka z dwóch wspólnych kontrolek — kroku przy podświetlonym elemencie i okna na środku ekranu; akapit o „⋯” i „Objaśnienia” zostaje.
- Relations: `derives from D-482` added. The pair of examples on the step and the window is the projected one. *Rationale* and *Rejected* are the projected ones, merged with the log's sentence on the menu „⋯”.
- Deviation: the projected *Rationale* says "five more shared controls to keep", but the decision names six (step, window, switch of a setting, switch of joined buttons, „⋯”, badge). I wrote "six shared controls to keep".

### D-40 — What do the neutral roles of the browser view mean?
- Mark: `projected` (plan row 5).
- Meaning (en): A block over the screen, a step and a window of the tutorial among them, stands on `panel` framed in `accent`; in a step the screen around the lit element is dimmed.
- Meaning (pl): Blok nad ekranem, w tym krok i okno samouczka, stoi na panelu w ramce akcentu; w kroku ekran wokół podświetlonego elementu jest przyciemniony.
- Kept from the log: the paragraph on `on-accent` on `selected`, the two paragraphs on the bracket of a condition, and every field.
- Not written: the projected "such as „Objaśnienia” (D-486)" in the paragraph on the switch of a setting. The plan row limits D-40 to the block over the screen, and a decision for the whole view names no single place (D-508).
- Also from the projected entry: the two sentences of *Rationale* on the dimmed screen.

### D-42 — Which accessibility requirements does the browser view keep?
- Mark: `projected` (plan row 6).
- Meaning (en): What lies dimmed under a step or a window of the tutorial keeps no threshold while it stands, the step, the window and the lit element keep them; the thresholds of single places leave for the decisions of those places.
- Meaning (pl): To, co przyciemnione pod krokiem albo oknem samouczka, nie ma progu, póki one stoją — krok, okno i podświetlony element progi mają; progi pojedynczych miejsc przechodzą do decyzji tych miejsc.
- What moved out:
  - the floor of the track of the bar of practice → D-513;
  - the 3:1 of the green frame of the card on Siedziba → D-447;
  - the zones, the marker, the frame of the temperature cell and the pulse → D-509, which already holds them.
- The frame of the plaque of a discovery also leaves D-42: its threshold and its sentence of *Rationale* (see concern 1).
- Kept:
  - `on-accent` on `selected`;
  - the background and the frame of a bracket;
  - the fills of the bar of the button of a cell of the body row, worded as projected.
- „Opisy” → „Objaśnienia”. *Verification* has no test clause any more; it keeps the projected pair on the dimmed screen.

### D-44 — Which controls do the screens of the browser view build on?
- Mark: `projected` (plan row 7).
- Meaning (en): The sentence on the shared hint frame goes, with its test, its examples and `derives from D-482`, and the rationale names the secondary actions of D-275 instead of listing them.
- Meaning (pl): Znika zdanie o wspólnej ramce podpowiedzi razem z jej testem, przykładami i relacją do D-482, a uzasadnienie odsyła do akcji pobocznych D-275 zamiast je wyliczać.
- The test of `positive` keeps "and as the plain button in all else".

### D-274 — What do the three levels of a button look like, and which button takes which?
- Mark: `projected` (plan row 8).
- Meaning (en): The button that leads on in a step or a window of the tutorial is a main button; the page of a map and „Wybierz mapę →” on Siedziba leave for D-329 and D-447.
- Meaning (pl): Przycisk, który prowadzi dalej w kroku albo oknie samouczka, jest przyciskiem głównym; strona mapy i „Wybierz mapę →” w Siedzibie przechodzą do D-329 i D-447.
- The first paragraph is worded as projected. The second paragraph of the log is gone. The tests of „Wejdź…” and „Wybierz mapę →” are gone from *Verification*. The projected *Rationale* sentences are added.
- Kept from the log rather than the projected entry: the test "„Gotowe” of the editing of a rule the main button" (task 5), and the item of the pair "„Pauza” in the header of a map run the main button while a rule is edited, as „Gotowe” at the bottom of the editing is".
- Added by me: a pair for the button that leads on. It stays until the test of a later slice holds it (word for word below).

### D-275 — Which actions of the browser view stand as text rather than as buttons?
- Mark: `projected` (plan row 9).
- Meaning (en): „Pomiń” and „Pomiń samouczek”, which skip the steps of the tutorial beside its button that goes on, are secondary actions besides the actions under a form; „Autorzy grafiki” stays one, with its test and rationale.
- Meaning (pl): „Pomiń” i „Pomiń samouczek”, które pomijają kroki samouczka obok przycisku, który prowadzi dalej, są akcjami pobocznymi obok akcji pod formularzem; „Autorzy grafiki” zostaje akcją poboczną z testem i uzasadnieniem.

### D-272 — Where may a picture of the game stand?
- Mark: `projected` (plan row 10) and `row 10` (plan row 34, task row 10).
- Meaning (en): A picture stands also at the top of a window of the tutorial that opens a new part of the game, and that picture is the middle of the band of Siedziba at twice its pixel size, 96 px high, under an amber layer of 12 %.
- Meaning (pl): Obraz stoi też na górze okna samouczka, które otwiera nową część gry, a jest nim środek pasa Siedziby w dwukrotnym rozmiarze pikseli, 96 px wysokości, pod bursztynową warstwą 12 %.
- The second paragraph keeps the log's wording.
- The sentence of the row is a paragraph of its own. Its *Rationale* comes from Q10 and the human's reason. Its *Rejected* comes from Q10 *Not chosen* a, c and d; for way c (another picture the human names, with a new sample) the source gives only the cost of an extra sample and verdict, so I wrote `no cost to the product known`.
- Added by me: a pair for the picture of the window. It stays until the test of a later slice holds it (word for word below).

### D-447 — What does the screen Postać say of what the character does now?
- Mark: `projected` (plan row 15).
- Meaning (en): „Wybierz mapę →” is a link to the catalog of maps, one on the card of each character at the camp, and the green frame of a card has 3:1 against `panel` and `highlight`; it narrows D-274.
- Meaning (pl): „Wybierz mapę →” jest odnośnikiem do katalogu map, po jednym na karcie każdej postaci w obozie, a zielona ramka karty ma 3:1 wobec panelu i podświetlenia; zawęża D-274.
- Its test, *Rationale* and *Rejected* sentences come over from D-274 and D-42, as projected.

### D-329 — What does the card „Wyślij na wyprawę” of the page of a map hold, and in what order?
- Mark: `projected` (plan row 16).
- Meaning (en): The test of „Wejdź jako {imię} →” and „Wejdź →” as main buttons that send no form, with the pair on their fill, comes over from D-274, and the decision narrows D-499.
- Meaning (pl): Test „Wejdź jako {imię} →” i „Wejdź →” jako przycisków głównych, które nie wysyłają formularza, z przykładami ich wypełnienia, przechodzi z D-274, a decyzja zawęża D-499.

### D-513 — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view?
- Mark: `projected` (plan row 17).
- Meaning (en): The track of the bar keeps a product floor of 2:1 against `page`, `panel` and `highlight` as pairs of its own, with the reason moved from D-42.
- Meaning (pl): Tor paska wprawy ma własny próg produktu 2:1 wobec strony, panelu i podświetlenia, z uzasadnieniem przeniesionym z D-42.

### D-509 — How does the body row of a map run apply the roles of the browser view?
- Mark: `row 18` (task, *To do*, item 12). No edit.
- D-509 already holds the paragraph on the body row word for word as projected, so the row is tied to it. The sentence leaves D-42 (see D-42).
- Meaning (en): The thresholds of the zones, the marker, the frame of the temperature cell and the pulse of the body row stand in D-509 alone.
- Meaning (pl): Progi stref, znacznika, ramki komórki temperatury i pulsowania wiersza ciała stoją tylko w D-509.

### D-499 — What does the accent of the browser view mean? (part only)
- Mark: `projected`, part (plan row 19).
- Meaning (en): `accent` stands as the small heading of a window of the tutorial, and as the frame of a step and a window of the tutorial among the blocks over the screen.
- Meaning (pl): Akcent stoi w małym nagłówku okna samouczka i jako ramka kroku i okna samouczka wśród bloków nad ekranem.
- The rest of the projected D-499 is left to task 7.
- One violating item changed to the projected wording, "the heading of a screen or of a section, or a note, written in `accent`". The log's "a heading or a note written in `accent`" would contradict the small heading of a window in `accent`.
- Added by me: a pair for the small heading. It stays until the test of a later slice holds it (word for word below).

### Glossary — secondary action
- Mark: `projected` (plan row 24).
- Meaning (en): A secondary action is an action drawn as underlined text without a frame that opens or leaves a state of a form under it, skips the steps of the tutorial beside the button that goes on, or is the link „Autorzy grafiki”.
- Meaning (pl): Akcja poboczna to akcja narysowana jako podkreślony tekst bez ramki: otwiera albo zamyka stan formularza pod nim, pomija kroki samouczka obok przycisku, który prowadzi dalej, albo jest odnośnikiem „Autorzy grafiki”.
- The definition gets wider, so no use of the word in the foundation changes its meaning; I searched the foundation for its uses.

## Pairs of examples added, word for word (each kept only until a test of a later slice of this change holds the sentence)

- D-274, complies: „Dalej” of a step of the tutorial and „Pokaż umiejętności” of the window of the first skills filled with `accent`, their text in `on-accent`
- D-274, violates: „Dalej” of a step of the tutorial a plain button
- D-272, complies: the window of the first skills with the middle of the band of Siedziba at its top, the campfire, the chest and a character at twice the size of their pixels, 96 px high, under an amber layer of 12 %
- D-272, violates: the window of the first skills topped by the clearing of its mockup repeated sideways, 110 px high, with one character in the middle
- D-499, complies: the small heading „Nowe · Umiejętności” of the window of the first skills in `accent`
- D-499, violates: the small heading of a window of the tutorial in `text-label`, as that of a step stands

## Lines `decision:` re-pointed (commit 3f607df8)

- D-275, re-pointed to the new wording, "… of the login card —, and „Pomiń” and „Pomiń samouczek”, … are secondary actions":
  - `tests/view/account-screen.test.mjs:6052`
  - `tests/view/accounts-screen.test.mjs:872`
  - `tests/view/headquarters-screen.test.mjs:2365`
  - `tests/view/shared-controls.test.mjs:148`
- D-274, re-pointed to its new first sentence:
  - `tests/view/headquarters-screen.test.mjs:2405`, `tests/view/program-list.test.mjs:439`, `tests/view/program-panel.test.mjs:1428`, `tests/view/rule-editing.test.mjs:405`, `tests/view/rule-editor.test.mjs:881`, `tests/view/shared-controls.test.mjs:1825`;
  - `tests/view/character-screen.test.mjs:769`: was the moved sentence on Siedziba; now the start of the first sentence, „Wybierz mapę →” in the header card;
  - `tests/view/send-card.test.mjs:854` and `:2785`, `tests/view/shared-controls.test.mjs:141`: were the moved paragraph on the page of a map; now the start of the first sentence, which still names „Wejdź jako {imię} →” and „Wejdź →”.
- D-447, the new wording:
  - `tests/view/character-screen.test.mjs:767` and `:1362`;
  - `tests/view/headquarters-screen.test.mjs:1670` and `:1748`. Line 1748 now quotes the sentence with the 3:1 of the frame.
- D-513: `tests/view/character-screen.test.mjs:1565`.
- D-272: `tests/view/character-screen.test.mjs:1112`, the start of the sentence up to the tile in the card „Wyślij na wyprawę”.
- D-499: `tests/view/character-screen.test.mjs:1824`, `tests/view/headquarters-screen.test.mjs:779`, `tests/view/map-catalog.test.mjs:195`, `tests/view/over-screen.test.mjs:761`.
- D-40: `tests/view/end-window.test.mjs:185`, `tests/view/run-controls-look.test.mjs:375`.
- Deleted lines. Each quoted a sentence that moved, and a line of the decision that now holds it already stands at the same test:
  - D-42 pulse at `tests/view/body-row-motion.test.mjs:210` and `:536`; the D-509 lines are there;
  - D-274 on Siedziba at `tests/view/headquarters-screen.test.mjs:1672`; the D-447 line at 1670 is there;
  - D-42 frame of the card at `tests/view/headquarters-screen.test.mjs:1749`; the D-447 line at 1748 now holds the 3:1.
- Left unchanged, because they are in the old hint tests a slice deletes or rewrites, as agent A left their neighbours: `tests/view/shared-controls.test.mjs:3408` (D-44) and `:3457` (D-40).

## Concerns

1. D-42 no longer holds the 3:1 of the frame of the plaque of a discovery or its sentence of *Rationale*. The plan sends them to D-322 (plan row 12), which this handoff does not assign to me. Until the agent of D-322 writes them, the log holds that threshold nowhere. The invariant `design-token-contrast` still names D-322 in *Derives from*, and it has no pair for that frame.
2. Which files count as "files of the old tutorial" a slice deletes is my reading: the hint test files, and the hint-frame tests in `shared-controls.test.mjs`. I took it from agent A's choices and from the task's *Context*. I could not open the slices of the plan.
3. D-501 says "six" where the projected text says "five"; the reason is under D-501 above.
4. D-40 does not take the projected "such as „Objaśnienia” (D-486)"; the reason is under D-40 above.

## Questions taken to the human's side as recommendations

none

## Unread material

- The plan beyond lines 7–59. Not mine to read.
- The definition: only the entries named here, read whole, plus the glossary entries near them.
- D-308, D-199, D-122 and D-51: not read whole. I cite none of them.
- D-389 and D-446: not read whole. The *Rationale* and *Rejected* of D-272 cite them, in wording taken from the task's *Context* and Q10.
- D-322: not read. Not mine to write; see concern 1.
- D-45, D-486, D-508: not read whole. Each is only named, in an existing sentence or in my reasoning.
- The decision index of the orchestrator: not used. I found the entries by their headings.

## Searches not found or unclear

none

## Reach beyond the handoff

- None in the files. I wrote no product code and edited only the entries assigned and the lines `decision:` of tests.

## Working copies

- `.runs/foundation-b/` held my re-pointing script, the search results and the last check output. The first check outputs stood at `.runs/foundation-b-check0.txt`, `.runs/foundation-b-check1.txt`, `.runs/foundation-b-check2.txt`, `.runs/foundation-b-lines.txt` and `.runs/foundation-b-broken.txt`, outside the named directory. All were removed before return. I made no worktree and no clone.
