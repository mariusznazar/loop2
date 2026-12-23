# Foundation step — report

- **Status:** done
- **Commit:** `419f5f7a` "docs: :card_file_box: record the decisions and invariants of the drawings page" (author address the address of the branch history, as in the history of the branch)
- **Files:** `foundations/decisions.md`, `foundations/invariants.md` (together 72 lines added, 34 removed). Rows 1 to 8; row 9 (part map) not written.

## Entries

D-600 and D-601 stand at the end of the section "Look of the browser view: styleguide, controls, pictures and fonts" of the decision log. The request names that section.

| Entry | Row | Mark | Meaning (English) | Znaczenie (po polsku) |
|---|---|---|---|---|
| D-600 (new) | Foundation entries, row 1 (Settlements rows 1, 2, 4) | the cycle's (added pair) | One command builds and opens the drawings page where the game is made, a copy goes to the lab only on the human's word, nothing of it or of variants is in the game's build, it shows all the scene draws and draws with the scene's code. | Stronę rysunków buduje i otwiera jedno polecenie, na lab trafia tylko za zgodą, nic z niej ani z wariantów nie wchodzi do budowania gry, pokazuje wszystko, co rysuje scena, i rysuje kodem sceny. |
| D-601 (new) | Foundation entries, row 2 (Settlements row 3) | the cycle's (added pair) | Variants wait outside the game's sprites until the choice; the change that brings the chosen one removes the rest, and with none chosen they go once the human says so. | Warianty czekają poza obrazkami gry do wyboru; zmiana wprowadzająca wybrany usuwa resztę, a gdy żaden nie przekona, znikają, gdy Mariusz tak powie. |
| D-273 (changed) | Foundation entries, row 3 | the cycle's | Both builds that take sprite files refuse a `.png` that is not pixels alone, under a permanent test; a further build does the same. | Oba budowania biorące obrazki odmawiają pliku `.png`, który nie jest samymi pikselami, pod stałym testem; kolejne budowanie robi to samo. |
| D-73 (changed) | Foundation entries, row 4 | the cycle's | D-273 is no longer a departure from the testing discipline. | D-273 nie jest już odstępstwem od dyscypliny testów. |
| D-76 (changed) | Foundation entries, row 5 | the cycle's | Its rationale no longer points to the ended sprite deferral. | Uzasadnienie nie odsyła już do zakończonego odroczenia dla obrazków. |
| sprite-file-content (changed) | Foundation entries, row 6 | the cycle's | Both builds, and the page's build also for variant pictures, stop at a PNG that is not pixels alone. | Oba budowania, a budowanie strony także dla wariantów, stają na pliku PNG, który nie jest samymi pikselami. |
| application-build-drawings (new) | Foundation entries, row 7 | the cycle's | The game's build holds nothing of the page or of variants. | Budowanie gry nie zawiera niczego ze strony ani z wariantów. |
| drawings-server-access (new) | Foundation entries, row 8 | the cycle's | The page's server is local only and serves only the built page. | Serwer strony działa tylko lokalnie i podaje tylko zbudowaną stronę. |

## Added pairs of examples, word for word

D-600, under "An agent compares a change with the part no invariant and no test holds":
- complies: a change that brings a new kind of drawing of the scene also putting it on the page; the page drawing a creature through the code that draws the scene of a map run; a change of the page that copies nothing to the lab
- violates: a new kind of drawing of the scene left off the page; a simpler drawing code written for the page alone; an agent putting a copy of the page on the lab that the human neither asked for nor consented to

Parts later tests may hold (every picture the scene loads on the list, slice 5; drawing through the scene's stage, slice 8): the return step removes those parts of the pair and adds the clause `tests:` once lines `decision:` stand. The lab part stays.

D-601:
- complies: the change that brings the mage the human chose also removing the other variants of the mage; all variants of a creature kept while the human asks for further ones
- violates: a draft of a drawing added to `assets/sprites/` before the human chose it; a variant not chosen kept in the repository and marked as rejected; the variants of a drawing removed while the human has neither chosen one nor said none is wanted

D-273:
- complies: a new build that takes the pictures of the sprites checking each of them before it writes anything
- violates: a third build copying the pictures of `assets/sprites/` with no such check

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` — exit 0, "0 errors".
- Not run: the run without the switch (the three tests come in slices 10 to 12), Node and Python tests (no code changed), `npm test`.
- Own-work check: the requirement most likely missed was "the entries say what the task says, no more". Each sentence of D-600 and D-601 was compared with Settlements rows 1 to 4. Rationale of D-600 also takes "whoever knows the link sees the drafts" from Q1.

## Choices, with the way rejected and the cost if wrong

- D-600 `Relations: none` (rejected: derives from D-45); D-601 `derives from D-415`, the rule that a picture gives way only to a chosen drawing (rejected: D-271 or none). Cost: one line.
- D-600 names the lab without its address. Cost: one phrase.
- D-273 *Rejected*: the old way "a permanent refusal test" is now the one taken, so it is out; the two ways about what ends the deferral are kept, reworded as "when the permanent test comes"; the new sentences read `unknown`. These two ways are close to moot now; a reviewer may prefer to drop them. Cost: two clauses.
- `Part` of application-build-drawings includes `simulation`, since game code of that part could import a page module or a variant picture (rejected: build-tools and browser-view alone). Cost: one word.
- sprite-file-content says "in any case of letters" (spec decision 10, slice 1), which the short wording of the spec's *Foundation entries* leaves out.
- No glossary entry: "variant" and "drawing" are used in their ordinary sense.

## Other places that state what changed

Searched: `D-273`, `sprite-file-content`, `eleven`/`jedena`, "is a PNG image", "one recipient", "does not copy files", and `deferr`/"the build copies" in `foundations/`. In the files I wrote, D-73 and D-76 were the places to change. Named only, outside my *Change*:
- `guidelines/testing.md`:10-11 (eleven departures, D-273 in the list), 212 and 226 (review of the sprite files, deferral), and "Not tested on purpose" — slice 17.
- `tests/view/scene-picture.test.mjs`:927-928 (review keeps the boundary until it changes) — slice 17.
- `scripts/static-files.mjs`:41 ("keeps one recipient") — slice 9.
- `README.md`:33 — still true.
- `src/browser/kitchen-sink/kitchen-sink.css`:417, `control-samples.tsx`:381, `tests/forest-scene.test.mjs`:77, and the headers of `scene-picture.test.mjs` citing D-273 — the citations still hold (the page is not one of the two builds; a build's files carry pixels alone), no change needed.

## The rest

- **Reach beyond the dispatch:** D-263, D-266, D-415 and the index of decisions of the sections of the look and of testing, to search for collisions; none found.
- **Unread material:** of the plan, *Foundation entries* and the *Choices* table were read, with the first slices and searches for the named places. The index of selected decisions was searched, not read line by line. The glossary was checked by its headings only. The element examples files were not read.
- **Working copies:** `.runs/foundation/` held an edit script and script outputs; removed, the directory is empty.
- **Searches not found or unclear:** none.
