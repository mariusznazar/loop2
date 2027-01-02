# Report: foundation — obraz-obozu

## Status

done with concerns — the foundation check fails by 27 quotations only, as the plan's Slice 1 expects; two places outside this slice still state the old thing (D-421's example, README.md).

## Commits and files

Commit `9667f0e40c637faf092c99cab87357903dd8a318` (`docs: :memo: say in the foundation what the camp picture is (D-1690, D-1691)`), not pushed.

| File | + | - |
|---|---|---|
| `foundations/decisions.md` | 92 | 114 |
| `foundations/glossary.md` | 1 | 1 |
| `foundations/invariants.md` | 2 | 2 |
| `.claude/skills/loop2-scene-art/SKILL.md` | 1 | 1 |
| `.agents/skills/loop2-scene-art/SKILL.md` | 1 | 1 |
| `tests/invariants/test_loop2_container_sprites.py` (docstring only) | 11 | 10 |

## Entries

| Entry | Plan row | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|---|
| D-1690 (new, section "Screen Mapy and Siedziba") | Foundation entries, row 1 | the cycle's (carries rows 1-3 of Settlements, plus parts from To do 1-4, 6 and answers 9, 11) | The top of Siedziba shows the whole camp on one picture that follows the camp's campfire and shows what each character does. | Na górze Siedziby stoi cały obóz na jednym obrazie, który idzie za ogniskiem obozu i pokazuje, co robi każda postać. |
| D-1691 (new) | Foundation entries, row 2 | the cycle's (carries row 4, plus parts from To do 5-6 and questions 10, 13) | A click or touch on a character shows its close-up beside the picture, or under it on a phone. | Kliknięcie albo dotknięcie postaci pokazuje jej zbliżenie obok obrazu, a na telefonie pod nim. |
| D-389 | Foundation entries, row 3 | row 5 | The windows of the tutorial keep the old band with a fire that always burns. | Okna samouczka zachowują dawny pasek z ogniskiem, które pali się zawsze. |
| D-502 | Foundation entries, row 4 | the cycle's | Siedziba starts with the camp picture and its close-up; the rest of the order stays. | Siedziba zaczyna się obrazem obozu ze zbliżeniem; reszta kolejności bez zmian. |
| D-272 | Foundation entries, row 5 | the cycle's | The camp picture stands at the top of Siedziba; the window's picture stays and is no longer the middle of a band of Siedziba. | Obraz obozu stoi na górze Siedziby; obrazek okna zostaje i nie jest już środkiem paska Siedziby. |
| D-271 | Foundation entries, row 6 | the cycle's | The old clearing stays in the tutorial's windows, and the camp picture takes no new pack. | Stara polana zostaje w oknach samouczka, a obraz obozu nie bierze nowej paczki. |
| D-540 | Foundation entries, row 7 | the cycle's | The rules of the figure hold for the camp picture in place of the band. | Reguły figury dotyczą obrazu obozu zamiast paska. |
| D-445 | Foundation entries, row 8 | the cycle's | The figure on Postać stays as it is and is compared with the one on the camp picture. | Figura na ekranie Postać zostaje, porównana z figurą na obrazie obozu. |
| D-396 | Foundation entries, row 9 | the cycle's | A character on the camp picture may have a smaller touch target, with arrows of the full size leading to each. | Postać na obrazie może mieć mniejsze pole dotyku, a do każdej prowadzą strzałki pełnej wielkości. |
| D-532 | Foundation entries, row 10 | the cycle's | The memories of the camp picture and of the close-up join the memories the view draws from. | Pamięci obrazu obozu i zbliżenia dochodzą do pamięci, z których widok rysuje. |
| D-54 | Foundation entries, row 11 | no mark (only *Verification*: the clause `tests:` dropped) | The order of the characters is unchanged. | Kolejność postaci bez zmian. |
| "at the camp" | Foundation entries, row 12 | the cycle's | The term keeps its definition; *Not* reads `none`, since the band no longer holds only the first that fit at the headquarters. | Definicja zostaje; uwaga „Not” o pasku Siedziby odpada. |
| `loop2-container-sprites` | Foundation entries, row 13 | the cycle's | The files the camp picture asks for are served too. | Serwowane są też pliki, o które prosi obraz obozu. |

Also: the sentence of the section "Screen Mapy and Siedziba" now says "from the camp picture at its top".

D-532: `origin` holds no branch `task/nieaktualne-opisy-fundamentu` (it exists only locally, in another worktree) and `origin/main` is the cycle base with the closed list, so the memories were added as a new sentence after the words there.

## Pairs of examples added, word for word

D-1690:
- complies: the camp picture drawn at one time its pixels at a page area 360 px wide; a small flame with 40 minutes of fuel left; a character whose work stops sitting with the exclamation mark; a character that keeps its place when another leaves the camp
- violates: a campfire that burns on the picture while that of the camp is extinguished; the character of a manual map run sitting at the fire; the places written into the save; a character walking to the chest under the setting for reduced motion

D-1691:
- complies: a touch 20 px beside a figure opening the close-up of that character; „›” at the last character at the camp showing the first; the close-up of the phone layout closing as its character sets out on a map
- violates: a click on a character that opens its screen Postać; a name written on the picture; the chosen character written into the save; a close-up squeezed to the width of a narrow page; a character that the keyboard does not reach

D-502 (kept only until Slice 7's test holds the sentence):
- complies: the camp picture with its close-up over the heading „Siedziba”; the chest under the tab „Skrzynka” with the count of its capacity under the name of the tab
- violates: the camp picture under the heading or inside the tab „Drużyna”; the chest under the cards of the team

D-396 (added to its pair): complies "a character on the camp picture drawn narrower than 48 px, reached also by the arrows of the close-up"; violates now ends "a link that stands by itself as a control among them and a character on the camp picture aside".

D-389 (pair rewritten for the windows): added violating case "a fire of the band that goes out with the campfire of the camp"; the cases about Siedziba dropped.

D-540 (example rewritten): "a craftsman on the camp picture of Siedziba doing its work in a movement put together from its own parts".

D-445 (example rewritten): "the frames of the figure changing at the scene's fixed beat by CSS, and standing on the first frame under the system's setting for reduced motion".

The return step removes from the pairs what the later tests hold.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` before the edit: exit 0, 0 errors.
- The same after the commit: exit 1, 27 errors, each "the quotation stands in no binding sentence of":
  - `tests/view/camp-picture.test.mjs`: 40, 56, 71, 87, 101 (D-389), 112 (D-271), 125, 135, 148 (D-389)
  - `tests/view/character-screen.test.mjs`: 1136 (D-445), 1139 (D-272), 2262 (D-445)
  - `tests/view/headquarters-screen.test.mjs`: 247, 305, 439 (D-502), 2667, 2668, 2691, 2729, 2730, 2767, 2790 (D-389)
  - `tests/view/scene-picture.test.mjs`: 2057 (D-389)
  - `tests/view/tutorial-picture.test.mjs`: 49, 65 (D-389)
  - `tests/view/tutorial-skills-window.test.mjs`: 287 (D-389)
  - `tests/view/waiting-character.test.mjs`: 114 (D-389)
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 error, 0 warn.
- `cmp` of the two copies of `loop2-scene-art`: equal.
- Not run: `tests/invariants/test_loop2_container_sprites.py` (needs Docker, only the docstring changes, left to CI); `tests/quality` (Ruff format and lint of the docstring left to CI); no other test.

Own-work check: the requirement most likely missed was a detail of To do 1-6 absent from D-1690 and D-1691. I compared them point by point with the task's To do; each point about the camp picture and the close-up stands in one of the two (the 48 px arrows through D-396's general rule).

No walk: this step alters no behaviour of the running product.

## Choices, with the way rejected and its cost if wrong

- D-389 keeps the words "picture band" for the windows' picture; rejected: a new name, which would rewrite D-271, D-272 and D-421 more widely. Cost: a wording change.
- D-389's question now names the band of a window of the tutorial; the rejected ways about Siedziba moved to D-1690 and D-1691. The way "closer and closer until they overlap" is dropped, since D-1690 takes partial overlap beyond 16.
- D-1691 says the control draws nothing "but the focus ring (D-47)"; the plan says "draws nothing on". Without the exception it would go against D-47 and D-42 (focus visible). Cost if wrong: one clause, and Slice 6/9 would draw or not draw the ring.
- D-445 compares the figure with "that character on the camp picture", "at four times the pixels of its drawing" (the size the code and its test give today) instead of "twice its size" of the band.
- D-272's second paragraph keeps the start "The picture at the top of a window of the tutorial that opens a new part of the game is the middle", which `tests/view/shared-controls.test.mjs:3711` quotes.
- The header of the invariant's test says the case of `scene-picture.test.mjs` ties "the files that the data of the scene and of the camp's pictures name"; the camp picture has no data yet, so Slice 5 has to make that true (its case covers the camp picture's files).
- *Rationale* of the changed entries edited where it stated the present; *Rejected* text of D-272 that quotes "the middle of the band of Siedziba" left as a record.

## Other places that state what changed

Searched with line breaks as spaces over files git tracks (without `.the-way`): "picture band at the top / of Siedziba", "band of Siedziba", "pas(ek) obozu"; then "picture band", "pasek", "pas".

Changed: the entries above, the section sentence, both copies of the skill, the test header.

Only named, outside what this slice changes:
- `foundations/decisions.md`, D-421 *Verification*: "the animation of the frames of the sprites of the picture band of Siedziba" (about line 5231). In my file, but the handoff says D-421 does not change; no later step was named for it. Worth "of the picture band" without "of Siedziba".
- `README.md:32`: "the picture band at the top of the "Siedziba" ("Headquarters") screen is made of a clearing..."
- `guidelines/styleguide-browser-view.md`: 629, 636, 1163-1169 (section of the screen Siedziba, "pas obozu")
- Comments: `src/browser/headquarters.css` 2, 5, 13, 24, 88, 536; `src/browser/run-screen.css` 6, 1331; `src/browser/styles.css` 2389; `src/browser/sim/data/scene.ts` 574; `src/browser/view/camp.tsx` 2; `src/browser/view/camp-picture.ts` 20; `src/browser/view/character-figure.tsx` 4; `src/browser/view/tutorial-picture.tsx` 3
- Test headers and quotations: `tests/view/camp-picture.test.mjs` 1, `tests/view/tutorial-picture.test.mjs` 2, 45-54, 108, and the lines of the check above.

## Reaches beyond the dispatch

- `.the-way/elements/common/way_of_working.md`, the three `read.md`: the element skills require them.
- D-42, D-47, D-280, D-320 (heads), the index of the section "Screen Mapy and Siedziba" with D-04, D-44, D-316, D-317, D-321, D-349, D-415, D-421, D-447, D-550, D-711, D-720, D-992, D-1002, D-1004, D-1007, D-1023: the search of the foundation and the focus ring.
- `src/browser/view/tutorial-picture.tsx`, `camp.tsx`, `camp-picture.ts`, lines of several view tests: what the window shows, the figure's size on Postać, which D-54 and D-502 sentences tests hold.

## Working copies

`.runs/foundation/` of the worktree held the edit scripts, the index and the check outputs; removed.

## Unread material

The skill `loop2-scene-art`: lines 1-30 read (1-20 named). Everything else named was read as named; `task.md` and both guideline files whole (`testing.md` in two pages).

## Searches not found or unclear

- The plan's words "a control of its own that the page draws nothing on" do not say what becomes of the focus ring of D-47 (see Choices).

## Problems observed

- `foundation_step.md` marks an entry that carries a row and more as "the cycle's"; D-1690 and D-1691 carry rows 1-4 with more from *To do*, so the request puts them whole before the human.

## Appended: places changed on the orchestrator's instruction

Status stays `done with concerns`: the 27 quotations of the check. D-421's example, named above, is now corrected; `README.md` is left to a later slice.

Commit `b21ac834fe2cb1060043f70003395f41e0df8ff1` (`docs: :bulb: say that the picture band is that of the tutorial's windows`), not pushed; 5 files, 7 lines added, 7 removed.

Changed outside my *Change*, sent back by the orchestrator (comments only, no code):
- `src/browser/run-screen.css` (header of the file and the comment of the sheet of pictures)
- `src/browser/styles.css` (header of the file and the comment of the frames of the fire)
- `src/browser/sim/data/scene.ts` (comment of the band's data)
- `src/browser/view/character-figure.tsx` (header comment)

Changed in my file on the same instruction: `foundations/decisions.md`, D-421 *Verification*, "of Siedziba" dropped after "the picture band"; no other change to D-421. Mark: the cycle's (no row carries it). Meaning: the example speaks of the frames of the picture band, which stands in the tutorial's windows. / Przykład mówi o klatkach paska, który stoi w oknach samouczka.

These places now say what is true once the camp picture stands on Siedziba; until the slices that change the code land, the code still draws the band there.

Left as instructed, for later slices: `README.md`, the styleguide, `headquarters.css`, `camp.tsx`, `camp-picture.ts`, `tutorial-picture.tsx`, the tests.

Checks after the commit: Prettier `--check` on the four source files passes; `foundation_check.py` 27 errors, all quotations, the same as before; `check_instructions.py` 0 error, 0 warn. No test run: comments and one example of a decision alone changed.

Working copy: `.runs/foundation/` made again for the edit script and removed.
