done with concerns

# Report — the return step, task `siedziba-i-postac`

Worktree `the task's worktree`, branch `task/siedziba-i-postac`, start
`617c22d9`, end `a0fdcdfe`. `.the-way` at `c81d2fa3`, the commit the gitlink records. Tree clean. Nothing under
`.runs/` committed.

"With concerns" for two things only, each below: (1) I did not do what the handoff asked for the *Origin* of D-275,
because the decisions' template forbids it (see "D-275"); (2) the parts of pairs that no test holds and that the
cycle, not a row or a projected entry, wrote now make eleven decisions and one glossary term `the cycle's` for those
parts, listed in "Entries marked `the cycle's`", for the request to put before the human.

## Commits

- `e18a7d3e` docs: name the tests that hold the decisions of Siedziba and Postać, keep a pair only for what no test
  holds, and give D-40 the three backgrounds of the track of the bar of practice — `foundations/decisions.md`
  (+165 −177) and `decision:` lines (comments) in seven test files (+19 −1).
- `c8825ff4` docs: count the link „Autorzy grafiki” among the secondary actions in the glossary and in the comment of
  the shared stylesheet — `foundations/glossary.md` (+2 −1), `src/browser/styles.css` (+2 −2, comment).
- `a0fdcdfe` docs: say tab, beside the tiles, the plaque of the resurrection and „+ nowa postać” in the comments and
  test names that still named the old Siedziba and Postać — 5 source files (comments only) and 7 test files
  (comments and test names; no assertion).

Over the three: 19 files, +215 −206. No assertion, no expected value, no product behaviour changed.

## Foundation compared with the code

Compared, each read in the log at the head and against the code and the tests that carry its `decision:` lines:
D-502, D-503, D-27, D-282, D-184, D-246, D-389, D-474, D-475, D-445, D-446, D-447, D-199, D-201, D-461, D-499, D-39,
D-40, D-42, D-44, D-274, D-276, D-272, D-217, D-280, D-330, D-287, D-467, D-275, D-48, the invariants
`loop2-container-sprites` and `design-token-contrast`, the glossary, and the part map of `browser-view` (the
foundation check finds every tracked file claimed: 0 errors).

The binding sentences match the code everywhere but in two places, both corrected:

- **D-40** named `panel` alone for the 2:1 floor of the track of the bar of practice of a tree, while D-42, the
  invariant `design-token-contrast`, its test and the styleguide hold it against `page`, `panel` and `highlight`.
  Now: „its track in `text-disabled`, at 2:1 or more against `page`, `panel` and `highlight` (D-42)”. The
  sentence lost a word („at a contrast ratio of at least 2:1 against `panel`” → „at 2:1 or more against `page`,
  `panel` and `highlight`”), so D-40 stands at 599 words and **nothing else was cut**. The one quotation of it,
  `tests/view/character-screen.test.mjs:1563`, was re-pointed; no assertion changed.
- **The glossary term „secondary action”** said only an action under a form; the amended D-275 makes the link
  „Autorzy grafiki” one too. The entry now reads „… or the link „Autorzy grafiki” at the foot of Siedziba (D-275), a
  button drawn as underlined text without a frame.” (WAY-97: the one use whose meaning moved, the comment of
  `.button.secondary` in `src/browser/styles.css:509`, was rewritten with it.)

The *Verification* fields no longer matched the tests: the placeholder pairs of the foundation step described what
the slices' tests now hold. Each was rewritten (next section). Two tests clauses stated a narrower state than their
tests: D-39 and D-42 said the green frame of a card „while its earning loop goes on”; the test
(`tests/view/headquarters-screen.test.mjs`, case „a card whose character is in an earning loop or a manual map
run …”) holds the manual map run too — both now say so.

Left as they are, by the handoff, and named as gaps for the request:

- **D-282** keeps today's examples of the screen of a map run („Kronika” and „Teren”) and of Mapy in its pair, where
  the projected *Verification* names „Program”, „Plecak” and the card „Wyślij na wyprawę” of tasks 3 and 4. The code
  matches today's wording. No later task is set to write D-282.
- **D-474** keeps in its *Rationale* „where the line of the backpack names kinds with counts”, where the projected
  text says „the badges of the backpack” (task 4). The code matches today's wording. No later task is set to write
  D-474.
- **D-461**: the projected clause `tests:` said „the tile of a slot opening under it the pick”, against its own new
  binding sentence; the log says „the tile of a slot opening the pick” and holds where the pick stands by a pair.
  The code (`src/browser/view/character-gear.tsx`, the second column `.character-gear-side`; the phone block of
  `src/browser/character-screen.css`) matches the binding sentence. Left.

## Decisions written or changed

D-27, D-39, D-40, D-42, D-44, D-184, D-199, D-217, D-274, D-275, D-276, D-280, D-282, D-287, D-330, D-445, D-446,
D-447, D-467, D-474, D-475, D-499, D-502, D-503. Of these only **D-40** changed a binding sentence; the others
changed their *Verification* alone. D-275's binding sentences are those of the fix (`dd31c5bf`); this step added its
test clause.

For each decision whose *Verification* only changed: the clause `tests:` now names what the tests carrying its
`decision:` lines hold, and its pair keeps only the part no test holds; where every part is held, the pair is gone
(D-184, D-447, D-502). New `decision:` lines (comments, no assertion) were added where a test already checked a part
but carried no line for that decision:

| Test (file, case) | Line added |
|---|---|
| `tests/view/headquarters-screen.test.mjs`, „„Autorzy grafiki” is a secondary action …” | D-275, the new sentence word for word, as the handoff asked |
| same file, „the team's plaque of the resurrection stands once …” | D-502, its second sentence up to „(D-447)” |
| same file, „„+ nowa postać” at the end of the cards opens …” | D-502, its second sentence up to „(D-44)” |
| same file, „the foot of a card holds „Wybierz mapę →” …” | D-274 („„Wybierz mapę →” stands as that main button …”), D-280 (two sentences) |
| same file, „the bar at the top of the tab shows the pieces …” | D-499 (the fill of the bar of the chest) |
| `tests/view/character-screen.test.mjs`, „the tab „Umiejętności” carries „{k} pkt do wydania” …” | D-499 (the counter that invites) |
| `tests/view/shared-controls.test.mjs`, the item tile, the explanation button and the slot tile on `highlight` | D-40 (`highlight` of a thing set apart), and D-499 at the item tile |
| `tests/view/character-gear.test.mjs`, „the pick of a tile stands in a block on highlight …” | D-40 |
| `tests/view/character-parts.test.mjs`, „the picture in the header card is a field of 96 px …” | D-40 |
| `tests/view/item-details.test.mjs`, „the icon square is 40 by 40 px …” | D-40 |
| `tests/view/character-gear.test.mjs`, „nine tiles stand around the figure …” | D-445 |
| `tests/view/chest-lines.test.mjs`, „for each item the pairs are the lines the screen Wiedza writes …” | D-503 |

### Meanings, one sentence each

| Entry | Mark | English | Polish |
|---|---|---|---|
| D-40, binding sentence | the cycle's | The track of the bar of practice of a tree keeps at least 2:1 against `page`, `panel` and `highlight`, the three backgrounds it stands on. | Tor paska wprawy drzewa ma co najmniej 2:1 wobec `page`, `panel` i `highlight`, trzech teł, na których stoi. |
| D-40, *Verification* | the cycle's (the pair) | Tests hold the things set apart on their card on `highlight`; the pair keeps only the tile of a character in „Wyślij na wyprawę”, the badge of an item and the clock of tasks 3 and 4. | Testy trzymają rzeczy wyodrębnione na swojej karcie na `highlight`; para zostaje tylko dla kafelka postaci w „Wyślij na wyprawę”, plakietki przedmiotu i zegara z zadań 3 i 4. |
| glossary „secondary action” | the cycle's | A secondary action is an action under a form that opens or leaves its state, or the link „Autorzy grafiki” at the foot of Siedziba, drawn as underlined text. | Akcja poboczna to działanie pod formularzem, które otwiera albo opuszcza jego stan, albo odnośnik „Autorzy grafiki” u dołu Siedziby, rysowane jako podkreślony tekst. |
| D-502 *Verification* | projected | Every part of the order of Siedziba, its counters and its entering is held by tests; no pair. | Każdą część kolejności Siedziby, jej liczniki i wejście trzymają testy; bez pary. |
| D-503 *Verification* | projected; the pair the cycle's | Tests hold the grid, the details and how they close; a pair keeps the square shape of a tile in the phone layout. | Testy trzymają siatkę, szczegóły i ich zamykanie; para zostaje dla kwadratu kafla w układzie telefonu. |
| D-27 *Verification* | projected; the pair the cycle's | Tests hold the link „Autorzy grafiki” and its window in both layouts; the pair keeps one list of credits for both places. | Testy trzymają odnośnik „Autorzy grafiki” i jego okno w obu układach; para zostaje dla jednej listy autorów w obu miejscach. |
| D-282 *Verification* | projected; the new violation the cycle's | Tests hold the team in its tab beside „Skrzynka”; the pair keeps a further section of Siedziba as a third tab and, as its new violation, that section standing under the content of the tabs. | Testy trzymają drużynę w zakładce obok „Skrzynki”; para zostaje dla kolejnej sekcji Siedziby jako trzeciej zakładki, a jej nowym naruszeniem jest ta sekcja pod treścią zakładek. |
| D-184 *Verification* | projected | Tests hold the counter, the bar in `accent` and the empty chest; no pair. | Testy trzymają licznik, pasek w `accent` i pustą skrzynkę; bez pary. |
| D-474 *Verification* | projected | Tests hold the order of the pieces in the tiles of the chest again; the pair keeps „Wyrzuć — Tłuk” by unequal wear. | Testy znów trzymają kolejność egzemplarzy w kaflach skrzynki; para zostaje dla „Wyrzuć — Tłuk” przy różnym zużyciu. |
| D-475 *Verification* | projected | Tests hold the tiles of pieces and counted items; the pair keeps the end-of-run window and the trip plan. | Testy trzymają kafle egzemplarzy i przedmiotów liczonych; para zostaje dla okna końca przejścia i planu wyprawy. |
| D-445 *Verification* | projected; a pair item the cycle's | Tests hold the figure in the middle of the tiles; the pair keeps its motion and its absence from the header card. | Testy trzymają ludzika pośrodku kafli; para zostaje dla jego ruchu i braku w karcie nagłówka. |
| D-446 *Verification* | projected; two pair items the cycle's | Tests hold the header card, the picture's fields and the tabs at entering; the pair keeps the still picture, the craftsman and the phone button. | Testy trzymają kartę nagłówka, pola obrazka i zakładki przy wejściu; para zostaje dla nieruchomego obrazka, rzemieślnika i przycisku na telefonie. |
| D-447 *Verification* | projected | Tests hold the line and the buttons of every state in the header card and on the card; no pair. | Testy trzymają linię i przyciski każdego stanu w karcie nagłówka i na karcie; bez pary. |
| D-199 *Verification* | projected | Tests hold the tab's counter and the phone row; the pair keeps the keyboard in a real browser, „Czysty płomień” and the tiles of a tier. | Testy trzymają licznik zakładki i wiersz na telefonie; para zostaje dla klawiatury w przeglądarce, „Czystego płomienia” i kafli poziomu. |
| D-499 *Verification* | projected | Tests hold the counter, the fill of the chest's bar, the open tile and every block over the screen in `accent`; the added pair items are gone. | Testy trzymają licznik, wypełnienie paska skrzynki, otwarty kafel i każdy blok nad ekranem w `accent`; dopisane pozycje pary zniknęły. |
| D-39 *Verification* | projected; row 9 | Tests hold the frame and the dot of the card and the dot in the header card; the added pair items are gone. | Testy trzymają ramkę i kropkę karty oraz kropkę w karcie nagłówka; dopisane pozycje pary zniknęły. |
| D-42 *Verification* | projected | The tests clause names the manual map run beside the earning loop for the green frame, as its test holds. | Zdanie o testach wymienia przejście ręczne obok pętli zarobkowej przy zielonej ramce, jak trzyma test. |
| D-44 *Verification* | projected; rows 5, 6; three pair items the cycle's | Tests hold the item tile, the explanation button and the sizes of the dashed button and the slot tile; the pair keeps the kitchen-sink page, the name of the kind and where the pick of a slot stands in each layout. | Testy trzymają kafel przedmiotu, przycisk objaśnienia i rozmiary przycisku przerywanego i kafelka miejsca; para zostaje dla strony wszystkich stanów, nazwy rodzaju i miejsca wyboru przy kafelku w każdym układzie. |
| D-274 *Verification* | projected | Tests hold „Wybierz mapę →” as the main button on the card and „Podejrzyj wyprawę” plain; the added pair items are gone. | Testy trzymają „Wybierz mapę →” jako przycisk główny na karcie i zwykłe „Podejrzyj wyprawę”; dopisane pozycje pary zniknęły. |
| D-276 *Verification* | projected | Tests hold the two tabs of each screen, one shown at a time; the pair keeps a further section of Siedziba. | Testy trzymają dwie zakładki każdego ekranu, jedną pokazaną naraz; para zostaje dla kolejnej sekcji Siedziby. |
| D-217 *Verification* | projected; rows 4, 10 | Tests hold the plaque, „ⓘ” and its explanation in both places; the pair keeps the role of the line in „Kto idzie”. | Testy trzymają plakietkę, „ⓘ” i objaśnienie w obu miejscach; para zostaje dla roli linii w „Kto idzie”. |
| D-280 *Verification* | projected | Tests hold the links „Wybierz mapę →” and „Podejrzyj wyprawę” and the stretched link of the card; the pair keeps the width of the content. | Testy trzymają odnośniki „Wybierz mapę →” i „Podejrzyj wyprawę” oraz rozciągnięty odnośnik karty; para zostaje dla szerokości treści. |
| D-330 *Verification* | projected; the pair the cycle's | Tests hold „Wybierz mapę →” as the way to the maps on Siedziba; the pair keeps the walk to a first map run through it. | Testy trzymają „Wybierz mapę →” jako drogę do map w Siedzibie; para zostaje dla przejścia przez nią do pierwszej wyprawy. |
| D-287 *Verification* | projected; row 7 | Tests hold the sentence at the top of the tab and no heading in a tab; the pair keeps what stays active. | Testy trzymają zdanie na górze zakładki i brak nagłówka w zakładce; para zostaje dla tego, co zostaje aktywne. |
| D-467 *Verification* | projected; the pair the cycle's | Tests hold the lines of wear beside the tiles and a hatchet's tile in the chest; the pair keeps the phone layout. | Testy trzymają wiersze zużycia obok kafli i kafel toporka w skrzynce; para zostaje dla układu telefonu. |
| D-275 *Verification* | the cycle's | A test now holds the link „Autorzy grafiki” as the secondary action; the pair keeps „Podejrzyj wyprawę” and other actions outside a form as buttons. | Test trzyma teraz odnośnik „Autorzy grafiki” jako akcję poboczną; para zostaje dla „Podejrzyj wyprawę” i innych działań poza formularzem jako przycisków. |

## Entries marked `the cycle's`, with the pairs word for word

A pair part no test holds that no row and no projected entry gives makes its entry `the cycle's` (foundation step).
Each pair below stands in `foundations/decisions.md` at `a0fdcdfe`, quoted word for word.

- **D-40** (binding sentence above, and its pair for tasks 3 and 4, which the handoff gives as `the cycle's`):
  - complies, the part added: „on `highlight` at rest and under the pointer alike, lighter than the card or the block they stand in, the tile of a character in the card „Wyślij na wyprawę”, the badge of an item framed in `divider` and the clock in the header of the screen of a map run with no frame.”
  - violates, the part added: „the badge of an item or the clock of the screen of a map run with no background of its own.”
- **D-503**, written by this step:
  - complies: „each tile a square in both layouts, in the phone layout as wide as its column and as high as it is wide”
  - violates: „a tile of the phone layout stretched to the width of its column at the height of the computer layout's tile”
- **D-27**: complies, the part added: „the window of Siedziba showing the section of credits of the login card”; violates, the part added: „a second list of credits for Siedziba apart from the section of the login card”.
- **D-445**: violates, the part added: „the figure moving in the header card beside the character's name in place of the middle of the slots”.
- **D-446**: complies, the parts added: „the picture standing still in both places”; violates, the part added: „the picture moving in its frames on the card on Siedziba or in the header card”.
- **D-461**: complies „in the computer layout the pick standing beside the tiles of the slots and the figure, in the tab „Wyposażenie”; in the phone layout the pick standing under the tiles”; violates „in the computer layout the pick opening under the tile touched, among the tiles of the slots; in the phone layout the pick standing beside the tiles, the screen scrolling to the side”.
- **D-467**: complies, the part added: „on the screen Postać the lines of the wear under the tiles of the gear in the phone layout”; violates, the part added: „the lines of the wear beside the tiles in the phone layout, the screen scrolling to the side”.
- **D-44**: complies, the parts added: „the item tile and the explanation button shown on the kitchen-sink page in each of their states”, and in the item „the tile of a slot of the gear made from the shared controls, with the icon of its piece or the pale name of its slot, and selected while its pick stands open beside it in the computer layout and under it in the phone layout” the words „beside it in the computer layout and under it in the phone layout” (the base and the projected entry read „selected while its pick stands open”; the foundation step added the layouts, and no test holds where the pick stands); violates, the part added: „the kind of the plaque named a plaque in the code or on the kitchen-sink page”.
- **D-282**: violates, the part added: „a further section of Siedziba standing under the content of its tabs”.
- **D-330**: complies „a player with one character at the camp reaching the first map run by „Wybierz mapę →” on its card, the row of Skraj lasu and „Wejdź””; violates „„Wybierz mapę →” opening the screen Mapy with only that character in „Kto idzie””.
- **D-275** (the amendment of the fix, `dd31c5bf`, the whole new sentence): violates, the part added: „„Podejrzyj wyprawę” or another action outside a form drawn as underlined text by its likeness to „Autorzy grafiki””.
- **The glossary term „secondary action”** (changed definition above).

### D-275

The handoff asked me to make D-275's *Origin* say that the amendment was written because the accepted task (To do 6)
says the link is a secondary action. I left *Origin* as `none`: the decisions' template says „The task a decision
was made in is not recorded, and a task document is never named in *Origin*” (`.the-way/elements/decisions/template.md`,
"Origin"; WAY-27), and the whole reasoning stands in the entry's *Rationale*. The mark `the cycle's` lives in this
report and in the request, not in the entry. For the request: the new sentence of D-275 — „The link „Autorzy
grafiki”, which stands alone as the last thing of Siedziba and opens the window of the credits over the screen
(D-27), is a secondary action as well, its text at the small size.” — is an amendment the cycle wrote because To do 6
of the accepted task reads „jako akcja poboczna (D-275)”; D-275's *Rejected* keeps the original decision's ways, and
no statement of the human names ways weighed for the new sentence. The test case of the link,
`tests/view/headquarters-screen.test.mjs` „„Autorzy grafiki” is a secondary action …”, now carries
`decision: D-275` quoting that sentence word for word; no assertion changed.

## Invariants written or changed

none. `loop2-container-sprites` and `design-token-contrast` compared and matching (their test docstrings and pairs
were set right by the fix).

## Environment facts

none: the change rests on no source outside the product that the foundation does not hold.

## Glossary terms

- Changed: „secondary action” (above).
- Considered and given no entry (WAY-95): „tab” (D-276 says what the browser view's tab is; the change uses it so),
  „plaque” (always qualified — of the resurrection, of a discovery, of an item — and no sentence of the English files
  reads wrongly in the field's sense), „header card”, „card of a character”, „item tile”, „explanation button”,
  „sheet”, „block over the screen” (a reader of the field reads each as the product means it).

## Part-map changes

none. Every new file (`over-screen.tsx/.css`, `item-details.tsx/.css`, `chest-grid.tsx`, `chest-lines.ts`,
`tab-closers.ts`, `character-portrait.tsx/.css`, `resurrection-plaque.tsx/.css` and their tests) stands under a glob
of an existing part: the foundation check reports no unclaimed file.

## Projected entries written whole or in part

No new projected entry was written by this step. The projected entries the foundation step wrote stay as it wrote
them; this step changed only their *Verification*, as above.

## Rows of *Settlements to record*

| Row | Where it went |
|---|---|
| 1 | D-40: the binding sentence („… or, always, this thing set apart on its card, framed in `divider` or none where it takes no click”), its *Rationale*, its clause `tests:` for the things of this task and its pair for those of tasks 3 and 4 |
| 2 | styleguide: rules „The section „Skrzynka” of Siedziba” and „The section „Drużyna” of Siedziba”, and the rule „Contrast of every pair” |
| 3 | D-27, second paragraph |
| 4 | D-217, second paragraph, its second sentence |
| 5 | D-44, fourth paragraph (the item tile) |
| 6 | D-44, fourth paragraph (the explanation button) |
| 7 | D-287, third paragraph |
| 8 | code: `src/browser/view/headquarters.tsx` (the sentence under the title), held by the case „Siedziba stands from the top as the title with one sentence under it …” of `tests/view/headquarters-screen.test.mjs` |
| 9 | D-39, sixth paragraph |
| 10 | D-217, second paragraph, its first sentence |
| 11 | D-446, third paragraph |
| 12 | D-503, second paragraph |
| 13 | styleguide: rule „The screen Postać” (6 px, `calc(var(--bar-width) * 3)`) and the comparison in „The body row of a map run” |
| 14 | styleguide: rule „The section „Skrzynka” of Siedziba” (the grid of the phone layout) |
| 15 | styleguide: rules „The section „Skrzynka” of Siedziba”, „The section „Drużyna” of Siedziba” and „The screen Postać” |

## Choices that bind after the merge (WAY-36)

Each executor's choice from the reports' „Choices” / „Values taken”, put through the template's questions; none goes
to the log, so no entry was written, and each stays a row of the orchestrator's questions table:

| Choice | Where the template's questions put it | Result |
|---|---|---|
| the slide-in of the sheet, 200 ms `ease-out` (`src/browser/over-screen.css`) | question 3, a single number, in code with a comment — it stands there with its source | row |
| the window opening 8 px above the tile where only the room above holds it | question 2, a rule of the look — the styleguide states it (rule „The section „Skrzynka” of Siedziba”) | row |
| the plaque's remount at a change of tab and at a leaving | binds nothing after the merge (how the closing is made) | row |
| `GAP = 8` as a TypeScript constant beside `--space-s` | question 3, a number in code with a comment | row |
| the sentence „Kliknij miejsce, …” shown only while a tile can be chosen | question 2, the look of a screen — the styleguide does not say it yet | row |
| the phone row gap of the trees 4 px; the status line at 15 px | question 3, values in a stylesheet | row |
| the names „Szczegóły: {Nazwa}” and „Wskrzeszenia drużyny” of the blocks | question 3, single texts in code | row |

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the edits, and again at `a0fdcdfe`) | 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` (after the edits, and at `a0fdcdfe`) | 0, „0 error, 0 warn, 128 info” |
| `node node_modules/prettier/bin/prettier.cjs --check` on the 17 changed `src`/`tests` files | 0 |
| `node node_modules/eslint/bin/eslint.js` on the changed `.ts`/`.tsx`/`.mjs` files | 0 |
| `npm test -- tests/view/<f>.test.mjs` for `character-gear-pick`, `character-gear-pieces`, `character-gear`, `character-parts`, `character-screen` (46 pass), `chest-lines`, `condition-window`, `headquarters-screen`, `item-details`, `shared-controls`, `wearable-words` (04:48:11–04:48:56) | 0 each |

Not run: the full gate (`npm test` with no file), the cycle's run, as the handoff gives; Ruff (no Python file
changed). No check ran longer than 15 minutes.

## Own-work check (WAY-164)

- **The requirement I most likely did not meet:** a clause `tests:` naming a part no test carrying that decision's
  line holds — which would leave the part with neither a test nor a pair.
- **The check:** for each clause I rewrote I listed the cases carrying the decision's `decision:` lines (a script
  over `tests/`, titles beside each line) and read the assertions of the cases the clause leans on: the order and the
  counters of Siedziba, the bar and the empty chest, the foot of the card (classes `main`, hrefs `#/mapy` and
  `#/postac/2/przejscie`), the header card in every state, the phone row of a tree (`display: none` of the level, the
  numbers and the points), the link „Autorzy grafiki”, the things on `highlight`. Where the case existed but carried
  no line for the decision, I added the line (table above); where no case held a part, it stayed in the pair.
- **What it showed:** three parts I had first put in a clause were held by no test and went back to a pair: the
  square shape of a chest tile in the phone layout (D-503; the tests read its width and the grid, not
  `aspect-ratio`), the button of the header card in the phone layout (D-446) and the lines of wear under the tiles in
  the phone layout (D-467). The foundation check then exited 0, so every added quotation stands in its binding
  sentences.

## Reaches beyond the handoff

- The project definition, the projected *Verification* of D-447, D-502, D-503, D-467 and of the entries with a pair
  left (to tell which pair parts the projected entries give and which make an entry `the cycle's`).
- `foundations/decisions.md` at the base `c5ae2f43` (the *Verification* of D-27, D-474, D-475 and D-217), for the same
  reason.
- `foundations/glossary.md` whole, and `.the-way/elements/glossary/skill/` (`SKILL.md`, `decide_entry.md`, `read.md`,
  `write.md`) and the template's sections „Which words take an entry” and „A changed meaning”, for the term.
- Test files beyond the handoff's list, read for what they assert: `headquarters-screen`, `character-screen`,
  `character-gear`, `character-parts`, `item-details`, `chest-lines`, `shared-controls` (cases named above).
- `guidelines/coding.md` lines 1–30 and its headings, `src/browser/AGENTS.md`, before the comment edits.

## Unread material

- `.the-way/elements/common/way_of_working.md` and `elements/common/rules.md`: not read; the decision and glossary
  skills were followed from their own files and the templates.
- `plan.md`: read in *Foundation entries*, *Coverage* and *Choices*, as named; the slices by heading alone.
- Executors' reports: read in their „Choices” / „Values taken” sections only (1, 2, 6, 7, 8, 9, 10, 12, 13, 14, 15, 17,
  18, 19); 3, 4, 5, 11, 16 have no such section. `fix-whole-report.md` and the two review reports read whole.
- `guidelines/styleguide-browser-view.md` (3165 lines), which `AGENTS.md` asks to read before changing a file of
  `browser-view`: not read whole; read by search for rows 2, 13, 14, 15, the choosing sentence of the gear and the
  window above the tile. My edits in `browser-view` files are comments only. `guidelines/testing.md`: not read whole
  (my test edits are comments and test names, no assertion); `guidelines/coding.md`: lines 1–30 and headings.
- Decisions D-246, D-389, D-201 and D-48 read whole in the log; D-246 and D-389 needed no change.

## Searches not found or unclear

- Unclear: whether the handoff's request to write in D-275's *Origin* why the amendment was made can stand beside the
  template's rule that a task document is never named there and the task a decision was made in is not recorded. I
  followed the template.
- Unclear: whether a reworded pair item that only restates the other layout of a binding sentence (D-467's phone
  layout, D-503's square tile) counts as a part „the writer adds” and so makes the entry `the cycle's`; I marked
  them so.

## Other places that state what changed

Searched from the root with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U` and `\s+` between words: „+ postać”;
„resurrection lines?”; „line of the resurrection”; „left area”; „frame of the state”; „chest list”; „section
„(Drużyna|Skrzynka|Wyposażenie|Umiejętności)””; „pick under”; „under the tiles”; „secondary action”; in the
foundation also „kafelk”, „in „Drużyna””, „under „Drużyna””, and the file names and kinds the change adds
(`item-tile`, `explain`, `over-screen`, `item-details`, `chest-grid`, `chest-lines`, `tab-closers`,
`character-portrait`, `resurrection-plaque`, „kafel przedmiotu”, „przycisk objaśnienia”, „karta nagłówka”,
„kafelek postaci”, `chestLines`, `resurrectionLine` — none stands in the foundation).

Changed:

- `tests/view/condition-window.test.mjs:546` — „+ postać” → „+ nowa postać” (the only place left with the old label).
- `src/browser/view/game-view.ts:167` and `:186` — „the resurrection lines … of the screen that shows” → the times to
  the next resurrection: the open explanation of the plaque on Siedziba and Postać, the line of each character in
  „Kto idzie” on Mapy.
- `src/browser/view/headquarters-entry.ts:76` — the plaque and its open explanation are rewritten at the moment read.
- `src/browser/view/state-store.ts:64` — „which the resurrection's plaques and lines are drawn at”.
- `src/browser/view/character-gear.tsx:30`, `:84`, `:174`, `:239` and `src/browser/character-screen.css:4`, `:222` —
  the pick and the lines of wear beside the tiles (under them in the phone layout), „the pick of the chosen tile”.
- `src/browser/styles.css:509` — the secondary action includes the link „Autorzy grafiki” (D-275).
- Test headers and names: `tests/view/character-gear-pick.test.mjs:1`, `character-gear-pieces.test.mjs:1`,
  `character-gear.test.mjs:1` („tab „Wyposażenie””); `character-screen.test.mjs:1101` („the tab „Wyposażenie”: the
  figure”); „under the tiles” → „beside the tiles” in `character-gear.test.mjs:261`, `:263`, `:399`, `:540`,
  `character-gear-pieces.test.mjs:272`, `:274`, `wearable-words.test.mjs:169`, `:215`.

Left, with the reason:

- Assertion messages, which are arguments of assertions: `tests/view/character-gear.test.mjs:280` („no line under
  the tiles, …”) and `:718` („… the stick's blows left under the tiles”), `tests/view/character-screen.test.mjs:261`
  („no card of the character's state in the left area”), `tests/view/accounts-screen.test.mjs:363` („… D-275 gives
  that only to a form”). Each still asserts what is true; only its wording names the old shape.
- The styleguide headings „The section „Drużyna” of Siedziba” and „The section „Skrzynka” of Siedziba” and their
  cross-references: kept by the plan's choice „headings of the rules”.
- `src/browser/view/team-lines.ts:71`, `:78`, `src/browser/maps-screen.css:389`, `:403`,
  `src/browser/view/maps-screen.tsx:79`: they speak of the resurrection line of „Kto idzie” on Mapy, which stands.
- The *Rationale* and *Rejected* of decisions (D-44's „only an action that opens or leaves the state of a form … is
  shown as text”, D-446's and D-447's rejected left area and frame of the state, D-217's rejected lines): left by
  rule.
- The styleguide's sentence of the gear's second column („zdanie „Kliknij miejsce, …”” at the top) does not say that
  the code hides it on a locked tab; that is the executor's choice, a row of the questions table (above).

## Working copies

All in `.runs\return-step\`: the scripts `extract.py`,
`cases.py` and `split.py`; their outputs `entries.md`, `quotes.md`, `cases.md`, `cases2.md`, `hq.txt`, `pairs.md`,
`dd.txt`, `projected-ver.txt`, `check.txt`, `base-decisions.md`; the hunk patches `A-character-gear.patch` and
`A-character-screen.patch`; the check outputs `fc1.txt`, `ci.txt`, `prettier.txt`, `eslint.txt` and the test outputs
`t-*.txt`. The directory was removed, with everything in it, after this report was written; the report keeps what it
needs of them.

## Changed after the review

Finding I1 of `reports/return-findings.md`, way (a), as the orchestrator chose. Only this report changed; no file of
the repository changed, so there is no commit (head stays `a0fdcdfe`).

- **D-282** is now marked: in the table of meanings its row reads `projected; the new violation the cycle's`, with
  the new violation in both sentences, and the list "Entries marked `the cycle's`" quotes the added item word for
  word: „a further section of Siedziba standing under the content of its tabs”.
- **The check the orchestrator asked for.** For each decision my commits changed I compared every `- complies:` and
  `- violates:` line among the added lines of `git diff 617c22d9..HEAD -- foundations/decisions.md` with the list of
  this report. For each item that the list does not quote, I looked for the same words at the base `c5ae2f43` and in
  the projected entries of the project definition (f907e34173fe), collapsing the line breaks.
  - The items of D-27, D-39, D-40, D-199, D-217, D-274, D-275, D-276, D-280, D-287, D-445, D-446, D-474, D-475 and
    D-499 that the list does not quote stand at the base or in the projected entry. D-217's „in „Kto idzie”” narrows
    the base item „under „Drużyna” on Siedziba, on the screen Postać and in „Kto idzie”” and adds nothing.
  - The check found **one more unmarked part, in D-44**. The complies item on the tile of a slot reads „… and
    selected while its pick stands open beside it in the computer layout and under it in the phone layout”, where the
    base and the projected entry read „selected while its pick stands open”. The foundation step added the two
    layouts, my commit kept them (the line shows in the diff because the whole long line was rewritten), and no test
    holds where the pick stands. It is now quoted under D-44 in "Entries marked `the cycle's`", and D-44's row in the
    table says three pair items `the cycle's`.
  - With these, the report marks eleven decisions — D-27, D-40, D-44, D-275, D-282, D-330, D-445, D-446, D-461,
    D-467 and D-503 — and the glossary term „secondary action”. The opening concern now says so.
- Nothing else changed; the Minor findings of the review are not fixed.

Checks at `a0fdcdfe`, after the edit of the report:

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0, „0 errors” |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, „0 error, 0 warn, 128 info” |

Working copies: one, made against the cycle's rule. For one command I wrote the base text of
`git show c5ae2f43:foundations/decisions.md` to `/tmp/base.md`, Git Bash's temporary directory, and not under
`.runs/return-step/`. The same command removed it, so no copy remains.
