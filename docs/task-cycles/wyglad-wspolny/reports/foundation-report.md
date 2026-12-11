# Foundation entries — wyglad-wspolny

**Status:** done with concerns

## Commit and files

- `0127dd4f4470bfba33562b587c8a098575b21384` — `docs: :memo: record the common look in the foundation: the accent, the three levels, the tab, the collapser and the switch of a setting`
- `foundations/decisions.md` +165 −168
- `foundations/glossary.md` +18 −0
- `foundations/invariants.md` +2 −2

Rows 1–23 are written; row 19 changes one sentence of the *Rationale* of D-275 alone. Rows 24–31 are styleguide text and nothing was written for them. No test was touched.

## Entries

The mark is `projected` (the projected entry, whole or the part this code makes true) or `the cycle's`. "Pair" names a pair of examples kept until the tests of the slices hold the sentences; the return step removes what a test then holds.

| Row | Entry | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|---|
| 1 | D-499, new | projected | Amber `accent` means the player acts or the game leads the eye, only in the uses named. | Bursztynowy akcent znaczy „tu gracz działa albo tu gra prowadzi wzrok” i stoi tylko w wymienionych miejscach. |
| 2 | D-39 | projected | Signal colours stand as text on five backgrounds, with no `hint`. | Kolory sygnałowe stoją jako tekst na pięciu tłach, bez `hint`. |
| 3 | D-40 | projected | `selected` is a value chosen in a setting, the switch of a setting takes the mockup's roles, a block over the screen is framed in `accent`. | `selected` to wartość wybrana w ustawieniu, przełącznik ma role z makiety, blok nad ekranem ma ramkę w akcencie. |
| 4 | D-42 | projected | Thresholds of `accent`, `on-accent` and the switch; no `hint`, no `window-frame`. | Progi akcentu, `on-accent` i przełącznika; bez `hint` i `window-frame`. |
| 5 | D-44 | projected | Main button and action of a section are kinds of the button, a destructive button is framed in `danger`, „Restart” is plain. | Przycisk główny i akcja sekcji to rodzaje przycisku, niszczący ma ramkę w `danger`, „Restart” jest zwykły. |
| 6 | D-274, new question | projected | Three levels of a button, and who takes which today. | Trzy poziomy przycisku i które dzisiejsze przyciski je biorą. |
| 7 | D-276 | projected | Tab with its line in `accent`, a counter, a bar that stays at the top and scrolls sideways. | Zakładka z linią w akcencie i licznikiem; pasek zostaje u góry i przewija się w bok. |
| 8 | D-277 | projected | The menu bar marks the current place with a line in `accent`. | Pasek menu znaczy bieżące miejsce linią w akcencie. |
| 9 | D-279 | projected | Frames at a text take its colour; the chosen mark is `selected` for a setting, `accent` for place and what is open; the picked map row stays `positive`. | Ramka przy tekście ma jego kolor; wybór: `selected` przy ustawieniu, akcent przy miejscu i otwartym; wiersz mapy zostaje `positive`. |
| 10 | D-261 | projected | The *Rejected* words the reason for the sentence's place anew (the projected *Rationale* equals today's). | Nowe brzmienie powodu przy odrzuconej drodze. |
| 11 | D-298 | projected | Its button is plain because it is neither the main action nor an action of a section. | Przycisk jest zwykły, bo nie jest akcją główną ani akcją sekcji. |
| 12 | D-500, new | projected | One collapser folds every tree, group, section and list. | Jeden zwijak zwija każde drzewo, grupę, sekcję i listę. |
| 13 | glossary `collapser` | projected | The one shared control that folds. | Wspólna kontrolka do zwijania. |
| 14 | glossary `action of a section` | projected | The middle of the three levels of a button. | Środkowy poziom przycisku. |
| 15 | glossary `switch of a setting` | projected | A control whose track fills with `accent` while the setting is on, such as „Opisy”. | Kontrolka z torem w akcencie, gdy ustawienie jest włączone, jak „Opisy”. |
| 16 | D-27 | projected | The folded credits stand under the row of their collapser. | Złożona sekcja autorów stoi pod wierszem zwijaka. |
| 17 | D-199 | projected | A tree's row starts with the collapser; „Kup” is an action of a section. | Wiersz drzewa zaczyna zwijak; „Kup” jest akcją sekcji. |
| 18 | D-311 | projected | „Pauza” or „Wznów” main, „Restart” plain, „Zakończ” destructive. | „Pauza”/„Wznów” główny, „Restart” zwykły, „Zakończ” niszczący. |
| 19 | D-275 | projected | Outside forms the hierarchy of actions stands in the three levels (*Rationale* only). | Poza formularzami hierarchię niosą trzy poziomy. |
| 20 | D-396 | projected | A bar of tabs wider than its frame scrolls sideways; a control drawn smaller holds its touch target by the area that takes the touch. | Pasek zakładek przewija się w bok; mniejsza kontrolka trzyma cel dotyku obszarem. |
| 21 | D-180 | projected | The section „Plan wyprawy” folds by its collapser. | „Plan wyprawy” zwija się zwijakiem. |
| 22 | D-501, new | projected | The switch of a setting is a shared control. | Przełącznik ustawienia jest wspólną kontrolką. |
| 23 | invariant `design-token-contrast` | projected | Pairs of `accent`, `on-accent` and the knob of a switch that is off; no `hint`, no `window-frame`. | Pary akcentu, `on-accent` i gałki wyłączonego przełącznika; bez `hint` i `window-frame`. |
| — | D-416 | the cycle's | The tree of Wiedza is reached by keyboard through the collapser, no longer a small „▸” (one binding phrase and the examples). | Drzewo w Wiedzy otwiera klawiaturą zwijak, nie mały „▸”. |
| — | D-288 | the cycle's | An example of *Verification* names the collapser in place of „▾”. | Przykład nazywa zwijak zamiast „▾”. |
| — | D-296 | the cycle's | The examples of *Verification* name the collapser in place of „▾”. | Przykłady nazywają zwijak zamiast „▾”. |

D-416, D-288 and D-296 are not rows of the table. Each stated the old fold as what holds, which D-500 forbids; To do 10–11 of the task carry the change.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 1, 18 errors.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, the same 18 errors and one listed line.
  - D-44 (12): `tests/view/` `account-screen.test.mjs:2885`, `end-question.test.mjs:259`, `end-window.test.mjs:554`, `headquarters-screen.test.mjs:376` and `:787`, `maps-screen.test.mjs:1348`, `program-list.test.mjs:109` and `:467`, `program-panel.test.mjs:1408`, `rule-editor.test.mjs:467`, `run-header.test.mjs:205`, `trip-plan.test.mjs:406`.
  - D-42 (1): `headquarters-screen.test.mjs:467`.
  - D-274 (2): `maps-screen.test.mjs:1272` and `:1567`.
  - D-40 (3): `rule-window.test.mjs:226`, `shared-controls.test.mjs:2391` and `:2392`.
  - Listed, for the request: `design-token-contrast` reads `test` and its sentence changed while `tests/invariants/test_design_token_contrast.py` did not. It now adds `accent` ≥ 4.5:1 on `page`, `panel`, `highlight`, `on-accent` ≥ 4.5:1 on `accent`, `text-secondary` ≥ 3:1 on `text-disabled`, and drops `hint` and `window-frame`. Slice 3 changes the test.
- Not run: `npm test` and any single test (the handoff's limit; no test or code changed, and the invariant's failing run belongs to Slice 3, which writes the test), `check_instructions.py` (no instruction file changed).

## Own-work check

Requirement most at risk: every passage a test quotes whose meaning does not change is kept word for word. The foundation check shows 18 broken quotations, and each quotes a sentence whose meaning changes: „Restart” as destructive and „the main look outside a form” (D-44), `window-frame` (D-42, D-40), the `hint` background (D-40), „Puść w pętlę” as a plain button (D-274). The other quotations of the changed entries hold.

A second requirement, the limit of 600 words of binding sentences: counted by whitespace after the edits, D-40 592, D-44 595, D-311 599, D-39 593.

## Walk

The change alters no behaviour a user sees in the running product: it changes the foundation files alone.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| D-40 is compressed to fit 600 words: the paragraph of the switch is terse („While off: frame …”), the paragraph of the block over the screen is shorter, „so does the icon on each plaque…” reads „as on each plaque of a discovery”, and „though it is no text” after the marker's light core is dropped (its reason moved to *Rationale*). The meaning is the projected one; the words are not those the human approved. | moving the switch paragraph into D-501, though D-42 and D-499 point to D-40 for it; leaving the check red | a text edit |
| Examples say „Opisy”, not „Objaśnienia” (the task's *Questions carried to cycle*) | „Objaśnienia” | a word per place |
| D-500: a click off the collapser „opens the group (D-296)”, true today and after task 5; the projected example „such as „zmień ▾”” is dropped, since no such control stands today | the projected words | a sentence |
| D-499 names the tab counter in `accent`, which the part list of *Decisions in play* does not name but To do 8 and Slice 6 build; its sentence on the chronicle, the plaque „nowe”, `discovery` and `character` is left to the later task | leaving the counter out, so the code would use `accent` in a use the decision does not name | a clause |
| D-274 says „Wybierz mapę →” stands on the screen Postać as a link (no header card yet), names „Puść mimo to” (To do 7), and keeps today's „Wejdź” sentence (Q5), which the projected entry does not hold | the projected „in the header card of Postać” | rows of task 3 and 4 rewrite it |
| D-279 keeps the bar of the picked map row in `positive` (code unchanged here) | `accent` for it, as „what stands open” | a clause |
| D-276 keeps today's question; which sections stand in tabs is task 7's | the projected question | a heading |
| D-311: the header's looks stand in a paragraph of their own, and to hold 600 words the header sentence now ends „in both layouts” and the phone paragraph no longer repeats the names of the two tabs | changing the long header sentence a test quotes | a sentence |
| D-44's list of kinds does not name the collapser, as the projected D-44 does not; D-500 calls it a kind of the shared button | adding it, a part the projected entry does not give | one word in a list; a reviewer may read the list as incomplete |

## Other places that state what changed

Searched, outside `foundations/`, `tests/` and `.the-way`, for `window-frame`, `--hint`, `var(--hint)`, „small fold”, „main look”, „▸”, „▾”, and in `src/browser` for `<details>`. Named only, outside my *Change*, each owned by a later slice:

- `guidelines/styleguide-browser-view.md` (Slices 1, 2)
- `src/browser/tokens.css`, `src/browser/styles.css`, `src/browser/program-panel.css`, `src/browser/kitchen-sink/role-samples.tsx`
- `src/browser/view/character-trees.tsx`, `knowledge-screen.tsx`, `map-catalog.tsx`, `rule-list.tsx`, `credits-section.tsx`
- the test files of the 18 broken quotations above

Inside `foundations/`, searched for the same words and for `text-label`, „a fold”, „the fold”, „plain button”, „destructive”: changed in D-199, D-416, D-288, D-296, D-39 (*Rationale*: a chosen tab no longer stays on `selected`), D-275 (*Rationale*).

## Reaches beyond the dispatch

- `reports/planner-quotes.txt`, `reports/planner-report.md`, the goals, *Choices* and slices of `plan.md` — to see what the code will make true.
- D-416, D-288, D-296, D-331, D-486, D-447 in `foundations/decisions.md`, in part or whole — places the change turns false.
- `src/browser` searches for the controls and words that stand today; `.the-way/elements/common/foundation_check.py` for the limits; the head of `.the-way/task-cycle/remarks_check.py` for the form of this report.

## Working copies

`.runs/foundation/` in the task's worktree held the edit and count scripts, extracts of entries and the check outputs. It was removed; nothing remains. No worktree or clone was made.

## Defects and problems observed

- The projected D-40 in the project definition holds 711 words of binding sentences by a whitespace count, over the template's 600, so the task that writes it whole (task 6 of the plan) cannot do so as it stands; the part written here is already at 592.
- D-39, D-40, D-44 and D-311 now stand within 8 words of the 600; the next task that adds to one of them has to cut or split.

## Unread material

The `examples.md` of the decisions, invariants and glossary elements, and the entries they name: not read. Of the existing entries, D-416, D-288 and the *Rationale* and *Rejected* of D-311 were read in part. The project definition was read for the projected entries of rows 1–23 alone; the task document, the two method files and the foundation section of the plan were read whole.

## Searches not found or unclear

- Not found: a control „zmień ▾”, which the projected collapser decision gives as an example, in `src/browser`.
- Unclear: the projected D-40 is longer than a decision may be (711 words against 600), and no rule says whether the writer compresses it, splits it or asks.
