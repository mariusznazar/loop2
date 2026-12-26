# Correction 1 — report

**Status:** done

**Commits** (on `task/skrocic-przewodnik-wygladu`, from 35ff6de6, not pushed):

- 45efc6ed docs: :memo: bring back the eighteen requirements and reasons the styleguide lost
- d8e55676 docs: :memo: give D-932 the fact on how Prettier pads Markdown tables
- 9d2aa6b4 test: :white_check_mark: hold the knob of a switch against its track
- dc869715 docs: :bulb: drop a task record and a missing rule from two comments

**Files** (added / removed lines):

- `guidelines/styleguide-browser-view.md` 37 / 15
- `foundations/decisions.md` 1 / 1
- `foundations/environment_facts.md` 6 / 0
- `tests/invariants/test_design_token_contrast.py` 16 / 5
- `tests/view/shared-controls.test.mjs` 1 / 2
- `src/browser/view/rule-row.tsx` 1 / 1 (comment only)
- `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md` (ignored, not committed): the 18 entries marked "brought back to the rule „…” (correction 1)"; D-180 added to the entry on the arrows.

The styleguide is now 132 951 characters (limit of D-931: 170 000).

## Remark 1: all removed sentences checked; lacking ones come back

The check (checkers' reports `check-1-report.md` to `check-4-report.md`): 466 of 466 entries compared (116 + 116 + 117 + 117), 18 lacking, 18 brought back. For the request's description: 466 checked, 18 returned: 13, 71, 84, 132, 208, 214, 238, 247, 290, 308, 323, 346, 364, 396, 440, 443, 454, 457.

Words that came back, per entry:

- **13** (States of shared controls, loading): „Odpowiedź na prośbę o odnośnik do zmiany hasła (D-222) niczego nie odmawia, więc nie stoi w `warning`; ma belkę o grubości `--bar-width`.”
- **71** (same rule, joined switch): „Pod kursorem przycisk w mocy zostaje przy swoim wypełnieniu i napisie, bo `highlight` zostawiłby ciemny napis nieczytelny.”
- **84** (same rule, checkbox): „Default — ramka w `control-border` wokół całego wiersza z etykietą, nie samego pola, etykieta w `text`, …”
- **132** (same rule, disabled): „wyłączony kafel przedmiotu ma treść w `text-disabled` i ramkę w `control-border`, jak wyłączony zwykły przycisk;” The base said „jak u każdego wyłączonego przycisku”; narrowed to the plain button, since the character's tile of D-505 has its frame in `text-disabled` (checker 2).
- **208** (Contrast of every pair): „próg 2:1 toru paska wprawy drzewa, `text-disabled` (D-513), jest po to, żeby tor nie zlał się z tłem, na którym stoi;”
- **214** (same rule): „blok, którego samouczek nie przyciemnia, odcina się od ekranu bursztynową ramką, tak samo jak menu „Konto”;”
- **238** (No value in place of a design token): „Na kafelku pole ma 40 px, pasek 240 × 60 px, a przesunięcie −10 px i −20 px, jak rysuje je makieta (D-272).” Values compared with `--character-tile-*` in `src/browser/tokens.css`.
- **247** (Focus does not fall to the page): „Powód: fokus przeniesiony ze skryptu po przeładowaniu albo po kliknięciu przeglądarka liczy za widoczny.”
- **290** (The drawings page, last list item): „na dole odnośnik do tekstu licencji three.js.”
- **308** (Nothing scrolls to the side…): „Żaden napis nie wychodzi poza ramkę, w której stoi.” As a paragraph of its own, naming no layout.
- **323** (A change is checked in both layouts): „— nie przy rozdzielczości ekranu 1280 × 720 px, bo obszar strony jest wtedy mniejszy”
- **346** (Main button, secondary action and tab): „Zakładki dzielą tam pasek na równe części, bo makiety rysują dwie zakładki na połówki; ich boczny odstęp jest odstępem z makiety ekranu: …”
- **364** (A line at a text…): „Nie jest nią też ramka kółka mapy (D-331, D-149) ani karty „Wyślij na wyprawę” (D-329): obejmuje kółko albo kartę, nie tekst obok.”
- **396** (A block over the screen…): „Wysuwa się tylko w `@media (prefers-reduced-motion: no-preference)`, inaczej staje od razu; ma najwyżej 80 % wysokości okna, treść przewija się w nim, a uchwyt i „✕” stoją na miejscu. Powód: ruchu nie chce ten, kto go ograniczył, a wyższy arkusz chowałby „✕”.”
- **440** (Program editor…): „a jego wielkość nie zmienia tekstu wiersza”
- **443** (same rule): „Zwinięta grupa, której reguła ma znak, pokazuje ten sam znak w nagłówku (D-295). Powód: gracz widzi, że w zwiniętej grupie coś wymaga uwagi, zanim ją rozwinie.”
- **454** (Hints of the tutorial): „Ramka kroku i okno nie leżą na pasku menu, na wierszu ostrzeżeń pod nim ani na zdaniu o stracie z „Zamknij” nad ekranem, a ramka kroku późniejszej chwili także na nagłówku ekranu przejścia (D-286, D-529, D-536). Powód: to miejsca, których gracz nie może stracić z oczu.”
- **457** (same rule, in place of the bullet on the click): „Gdy długie zdanie o stracie zostawia oknu mniej miejsca, niż potrzebuje przycisk, przycisk okna, na który fokus przyszedł z klawiatury, przewija stronę, aż okno stoi całe; kliknięcie i otwarcie okna strony nie przewijają. Powód: okno jest przypięte do ekranu, więc przeglądarka sama do niego nie przewinie, a fokus stałby poza widokiem (D-42).”

## Remark 2: the six flaws

1. D-180 added to *Decision* of „Program editor and the editing of a rule”, and named in the removed list's entry on the arrows.
2. D-932 *Based on* now reads `prettier-markdown-table-columns`, a new environment fact.
3. `shared-controls.test.mjs`: the sentence citing the earlier task's To do and Settlements removed; „The frame is D-44's.” stays.
4. `rule-row.tsx`: the comment now names the rule „Program editor and the editing of a rule”, which holds the D-547 bullet.
5. The drawings list now ends with the three.js item of entry 290.
6. Pair `text-secondary` on `text-disabled` at 3:1 added. The test passes on the product's tokens, so no colour changed and nothing fails to report in the request. The made-up passing tokens gave `text-secondary` #808080 (1.888:1 on the track), so they now give it #c0c0c0 (4.099:1), and a failing case for the new pair was added; the docstring states the pair.

## Foundation entry written

- `prettier-markdown-table-columns` (mark: the cycle's).
  - English: Unless `proseWrap`, whose default is `preserve`, is `never`, Prettier 3.9.10 pads the cells of a Markdown table it formats with spaces to the width of their columns.
  - Polish: O ile `proseWrap` (domyślnie `preserve`) nie ma wartości `never`, Prettier 3.9.10 dopełnia spacjami komórki formatowanej tabeli Markdown do szerokości kolumn.
  - Source: the code of Prettier at commit 1172b82c295c4f889fd787dc6c78c3e194ebf353 (tag 3.9.10), passages read 2026-12-26. The file held no earlier entry on Prettier's tables.
- D-932: only the link in *Based on*, so no mark.

## Checks

Run before the commits on the same content:

- `npm test -- tests/quality/test_guideline_tables.py` — exit 0 (2 tests)
- `npm test -- tests/quality/test_styleguide_length.py` — exit 0 (2 tests)
- `npm test -- tests/invariants/test_design_token_contrast.py` — exit 0 (5 tests)
- `npm test -- tests/view/shared-controls.test.mjs` — exit 0 (183 passed, 0 failed, 0 skipped)
- each of the four through `heavy.py --free 5`, one at a time
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors (run again after the commits: 0 errors)
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0, 0 errors, 0 warnings
- `npx --no-install prettier --check --no-config --no-editorconfig --ignore-path .gitignore tests/view/shared-controls.test.mjs src/browser/view/rule-row.tsx` — exit 0

Not run: the full gate and any browser check, by the handoff. The new pair's failing case is one of the made-up token cases; the invariant's test was not separately seen failing on the product's token file, which was not broken for it.

**Walk:** the change alters no behaviour a user sees: in `src/` one comment changes.

**Own-work check:** the requirement most likely unmet was that each of the 18 returned with its missing part. Each entry's key phrase was searched in the styleguide after the edit: 17 found by the phrase searched, and 457 was read in the diff (my search phrase had „sam” for „sama”).

## Other places that state what changed

- „The marked words” (`git grep -i 'marked words'`): only the comment fixed; the other hits are SVG noise.
- The count of pairs with `text-disabled` and its made-up value (`three of them`, `2.817`): only the contrast test, updated where needed; `tests/sim/reference-programs.mjs:731` is unrelated.
- D-932 (`git grep D-932`): `tests/quality/test_guideline_tables.py` quotes its binding sentence, which did not change.

## Defects left uncorrected

- `guidelines/styleguide-browser-view.md`, rule „Section headings, group headings and cards”, calls the resource groups of „Co daje” group headings with no bar, while `tests/view/map-catalog.test.mjs:606` asserts the look of a section heading, with the bar, for the headers of „Co daje” as well as „Postęp” (checker 4). Not changed, by the handoff.

## Working copies

`.runs/correction/` held the base text of the styleguide, the edit script, two Prettier source files and the logs of the checks; removed.

## Reach beyond the dispatch

- `.the-way/elements/environment-facts/` (skill files and template), `.the-way/elements/decisions/template.md` (the lines on *Based on*), `.the-way/task-cycle/skill/foundation_step.md`, `.the-way/elements/common/way_of_working.md` (first 150 lines): to write the fact.
- Prettier's `table.js` and `common-options.evaluate.js` from its public repository: the fact's source.

## Unread material

- `guidelines/coding.md` and `guidelines/testing.md` were not read whole (of `testing.md` the passage around line 104); the code changes are two comments and the pairs of one test.
- `foundations/environment_facts.md` read only by its head, its headings and its tail.

**Searches not found or unclear:** none.
