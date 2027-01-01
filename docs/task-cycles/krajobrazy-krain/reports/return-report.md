# Return report: krajobrazy-krain

**Status:** done

## Commits

- `fdb1474d7` test: :white_check_mark: hold that a land is shown as the first map of its kind of place

Not pushed. Files changed (added, removed):

- `src/browser/view/scene-readings.ts`: +3 -2
- `tests/sim/land-bounds.test.mjs`: +6 -2

## What was compared, and what it gave

- **Entries the change writes:** D-1490, D-1491, D-532, D-551, D-552, D-622. All agree with the code.
- **Entries the task names or the search found:** D-314, D-316, D-317, D-322, D-349, D-407, D-550, D-554, D-555, D-620, D-835, D-1012, D-1161, D-1166. None is contradicted. D-322 says that at a stop nothing but the effect and the camera moves; D-1491 narrows it there.
- **Search by the names and words of the code:** passage, landscape, `shownAs`, `landOfMap`, stage, and sentences of a landscape that stands or changes at once, in English and Polish. One place corrected: the header of `src/browser/view/scene-readings.ts` did not say that it holds the passage.
- **Part map:** the new files lie under the patterns of `browser-view` and its descriptions hold. No change.
- **Glossary:** "land" and "journey" have their entries and the change uses them so. "Passage" and "landscape" are used in their plain meaning. No entry.
- **Environment facts:** the change rests on no new source outside the product.
- **Invariants:** no rule needs one; none written.

One gap closed: D-622 says "the first map of its own kind of place", and until now the tests only named the three maps. `tests/sim/land-bounds.test.mjs` now checks that each is the first. I saw it fail with another map for Las in the built data.

## Entries and their marks

This corrects the marks in my first report, which called D-1490 "projected" and "row 1" and D-1491 "row 2". By the foundation step both are "the cycle's": D-1490 for the pair of examples I added, D-1491 as the decision split off.

| Entry | Mark | Meaning in English | Po polsku |
|---|---|---|---|
| D-1490 | the cycle's (projected entry and row 1, with an added pair) | A journey shows the land the character stands in, and at a border one picture passes into the next over 1.5 s while the character and the things by it stay sharp. | Podróż pokazuje krainę, w której stoi postać, a na granicy jeden obraz przenika w drugi przez 1,5 s, a postać i rzeczy przy niej są cały czas wyraźne. |
| D-1491 | the cycle's (row 2) | At a discovery and a death the passage ends during the stop with the effect; "Wznów" lets it run on and "Pauza" holds it midway. | Przy odkryciu i śmierci przejście kończy się w czasie postoju razem z efektem; „Wznów” puszcza je dalej, a „Pauza” zatrzymuje w pół drogi. |
| D-532 | row 3 | The scene remembers outside the game state from which land the picture passes and how far. | Scena pamięta poza stanem gry, z jakiej krainy obraz przechodzi i jak daleko zaszedł. |
| D-551 | row 4 | On a journey the still picture changes at once at a border. | W podróży nieruchomy obrazek zmienia się na granicy od razu. |
| D-552 | row 4 | The scene of a journey asks at the start for the pictures of every land and comes once all have loaded. | Scena podróży ładuje na początku obrazki wszystkich krain i rusza, gdy ma komplet. |
| D-622 | row 5 | A land takes the layout, hour and weather of the first map of its own kind of place. | Kraina bierze układ, porę i pogodę pierwszej mapy swojego rodzaju miejsca. |

The pair added to D-1490, word for word:

- complies: half way over a border the trees of both lands seen through each other, and the character before them as sharp as before the step
- violates: a character that fades with the forest; the empty sky of the page seen between two lands; a passage at 2× twice as fast as at 1×

Why D-1491 stands apart: D-322, which row 2 names, holds 595 of the 600 words a decision may have.

Why D-1491 prevails over D-322, in the words of the task: question 3, "Kończy się podczas postoju, razem z efektem tej chwili. Przyjęty koszt: przez chwilę coś się rusza, choć czas stoi; dziś wolno tak tylko kamerze, która wraca z walki." The task gives this answer as the advisor's in the name of Mariusz, not confirmed by him.

On row 5: it says "the first map of its land". By the data's rule for lands that would be Skraj lasu, while "To do" 1 of the same task names the map Las at a clear noon. D-622 follows "To do" 1.

**Parts and their checks:**

| Part | Held by |
|---|---|
| D-1490: the landscape, hour and weather of the land of the tile | `tests/view/journey-scene.test.mjs`, the map of each land; `tests/view/journey-scene-host.test.mjs`, the looks the stage opens with |
| D-1490: 1.5 s, the same at every pace, from the moment the character stands on the new tile | `tests/view/journey-scene-host.test.mjs`, at a border; `tests/view/scene-passage.test.mjs`. The passage takes no pace as an input |
| D-1490: only background, light and weather change; the character and the things stay sharp | unchecked, named in *Verification*; seen in the walk |
| D-1490: at once after a load, a return and under reduced motion | `tests/view/journey-scene-host.test.mjs`, the landscape stands at once |
| D-1491: ends during the stop, together with the effect | `tests/view/journey-scene-host.test.mjs`, at a discovery and at a death |
| D-1491: "Wznów" cuts the effect and lets the passage run on | `tests/view/journey-scene-host.test.mjs`, "Wznów" in the middle |
| D-1491: "Pauza" holds it, "Wznów" goes on from there | `tests/view/journey-scene-host.test.mjs`, "Pauza" midway |
| D-532: from which land and how far, outside the game state | `tests/view/journey-scene-host.test.mjs`, "Pauza" midway |
| D-551: the still picture changes at once at a border | unchecked, named in *Verification*; seen in the walk |
| D-552: all lands asked for at the start, the scene once all have come | `tests/view/journey-scene-host.test.mjs`, the stage of a journey opens |
| D-622: layout, hour and weather of the first map of its kind | `tests/sim/land-bounds.test.mjs`; `tests/view/journey-scene.test.mjs` |

## Settlements and the places they went to

Row 1: D-1490. Row 2: D-1491. Row 3: D-532. Row 4: D-551 and D-552. Row 5: D-622. The projected entry: D-1490. No choice beside these binds after the merge as an entry; how the picture is composed stands in `guidelines/styleguide-browser-view.md`.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node --test --test-concurrency=2` on `land-bounds`, `journey-scene-host`, `journey-scene`, `scene-passage` | 0 |
| ESLint and Prettier on the two changed files | 0 |
| `foundation_check.py`, `check_instructions.py`, on the committed tree | 0 |

Not run: the whole test set and the full gate, by the handoff.

## Other

- **Other places that state what changed:** the header of `scene-readings.ts`, above; otherwise `none`.
- **Reaches beyond the dispatch:** none.
- **Working copies:** none made in this step.
- **Unread material:** none of this handoff.
- **Searches not found or unclear:** none beyond the two readings of "first map" in the task, above.
