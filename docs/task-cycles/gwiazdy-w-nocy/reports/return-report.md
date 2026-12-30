# Report of the return step — gwiazdy-w-nocy

**Status:** done

No file changed and no commit made: the head stays `527905df7916de3bd46740f6041ca8f9da509a9b`. Everything compared matches the code.

## What was compared

- **Entries the change writes or changes:** D-1300 and D-271 match the code. The *Verification* of D-271 holds no description of tests.
- **Entries the task names:** D-315, D-317, D-322, D-415 and D-620 stay true. The stars take the warmth, the gold and the cold layer in the finish and stand in no picture's file; their colour is the maker's; the frost, the specks and the page's elements come over them.
- **Invariants:** browser-view-framework, browser-view-token-values, design-token-contrast, design-token-sources and scene-picture-coverage stay true. The star's colour is none of the roles design-token-contrast lists, and its one value stands in `tokens.css`.
- **Part map:** `src/browser/view/**` and `tests/view/**` of `browser-view` hold the two new code files and the new test. The part's responsibility and its trust boundary are unchanged.
- **Glossary:** the change uses "star" in its ordinary meaning, so it needs no entry.
- **Sources outside the product:** none new, so no environment fact.

## Settlements

| Settlement | Where it went |
|---|---|
| Row 1 — stars on every map with a clear night and on no other, the colour of the sky stays | D-1300 |
| Row 2 — the stars stand still and do not twinkle | D-1300 |

No row and no projected entry was missed. No new entry was written.

**Parts and their checks:**

- D-1300, stars on every map with a clear night and on no other map: held in the look by "the look has stars, in the colour of their token, …" in `tests/view/scene-look.test.mjs` (line `decision: D-1300`). That the stage puts them on the canvas is unchecked, and *Verification* names it.
- D-1300, the colour of the sky stays the one of a night without stars: held in the look by the same test. That a star leaves the colour drawn around it is unchecked, as part of what the canvas shows.
- D-1300, the stars stand still and do not twinkle: unchecked, and *Verification* names it.
- D-271, the view may draw the sky with its stars without a picture file: unchecked, and *Verification* names it ("what the view draws without a file").
- No part lost its invariant.

## Choices left as rows of the questions table

- The layout of the stars is the same at every entry, after a load and after „Restart”, and one for both maps. The first half is a rule of the task that no row records; a test holds it ("the stars stand in the same places each time a stage is opened"), with no line `decision:`. The second half is the maker's choice (D-415).
- The colour `#d6dcf0`, 70 places down to the horizon, the marking of a star by the opacity of its pixel, and a file of their own for the helpers shared with the weather. None of them binds later work.

## An observation on D-1300

Its *Verification* names "sharp and behind the landscape", the wording the review proposed. The binding sentences do not say those two; the styleguide does, in „Warstwy sceny od dołu”. The entry says nothing false, so I left it.

**Other places that state what changed:** searched the files git lists, without the pinned the-way, for `star`, `gwiazd`, `flat colour`, `jednym kolor`, `jednolit`, `blur the top`, `top of the picture`, `rozmyci`, `the sky`, `kolor nieba`, `shareOf`, `boxesMesh`, `stage-boxes`, `stage-weather` and `stage-finish`. Found nothing left to change. The skill `loop2-scene-art`, `scripts/scene-stills.mjs`, D-551 and the part map speak of the sky of the still pictures, which show no hour and no stars. Repeats: none; `shareOf` in `balance/campaign.mjs` and in some tests is another function of the same name.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit code 0, 0 errors
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings

No test ran again, since nothing changed after the runs in `fix-1-report.md`. The full `npm test` is left to CI. `origin/main` held no newer commit when I looked.

**Own-work check:** the requirement most at risk was that no place still states the old sky; the search above showed none. The return step changed nothing a user sees, so it has no walk.

**Reaches beyond the dispatch:** none

**Working copies:** none made

**Unread material:** `foundation_step.md` and `make-change`'s `SKILL.md` were read in this cycle's earlier stages and only partly read again now; the entries D-315, D-317, D-322, D-415 and D-620 were compared from the reading made for the change.

**Searches not found or unclear:** none

**Questions:** none
