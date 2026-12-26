# Report — executor of slice 5

**Status:** done

## Files and commits

- `guidelines/styleguide-browser-view.md` — 76 lines added, 162 removed.
- Commit `fa53b438ccbef628895fec2339cb6049316b3922` (base `fdcb726de84e2170fc078f0a91b4147847584d5a`).
- `reports/removed-sentences.md` (outside git) continued with a section "Slice 5": every removed or merged sentence, quoted from the base, with its place.

## Lengths (Unicode characters, a line end counted as one)

| | before | after |
|---|---|---|
| whole file | 164 982 | 156 602 |
| general rules (without "The screen …" and "The list of accounts") | 115 357 | 106 977 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0 (0 error, 0 warn).
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` (background) — 2 tests, OK; free memory before it about 19 GB.
- `git diff -U0` read whole before the last rewording of one paragraph (scene, camp, figure and strip geometry), which stays in the same rule; against the base no `### ` line is added, removed or changed; all hunks lie in the five rules of the slice.
- Not run: the full suite (the cycle's). No walk and no browser (handoff).

No test was written: prose for people.

## Own-work check

Requirement most likely unmet: a removed sentence that something points at as its source (task item 4, plan's Goal). Check: grep of the five rule names and of "styleguide" in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/`, `.agents/skills/`, plus the places the removed list names. It showed pointers that made these sentences stay (shortened only):

- the two lists "what counts / what does not" of the token rule — `src/browser/AGENTS.md:5` says it is "set out in the rule";
- the first paragraph of "Visible focus" and the sentence on a new control — named by the removed list of slices 2–3 and by the rules "Everything is done by touch" (line "Kontrolką jest to, co reguła Visible focus nazywa kontrolką"), "Focus does not fall to the page" and "Menu bar";
- the „Spróbuj ponownie” sentences — "Focus does not fall to the page" points at "Visible focus" for them;
- what `styles.css` holds, the look of a shared control, the own sheet of a shared part — `src/browser/AGENTS.md`, the tutorial window rule's "Powód";
- the two columns of the page of a map — `src/browser/maps-screen.css:13` and `:275`;
- "what an agent without a human does" — `src/browser/AGENTS.md:9`.

## Judgements the review should look at

- The paragraph on times and the two greys of the scene is gone whole. Rejected: a short sentence "times are free of the token rule". D-43's definition of a value written in place of a token is closed and holds no time and no filter amount, so it binds. Cost if wrong: an agent asks whether a time needs a token.
- "Źródła są w komentarzach przy tych regułach i stałych" (sources of the scene's times in code comments) read as state of the code. Cost if wrong: a new time may come without a source comment.
- Icon mask, fonts and token naming left to D-43, D-322, D-46 and D-48.
- Camp, figure and map-strip geometry: file names and the data files' paths dropped as state; kept are that TypeScript computes them in picture pixels, that camp numbers and the figure's field stand in game data, and that the stylesheets write no picture length.
- Portrait values of the card tile (40 px, 240 × 60, −10/−20), token name lists and the 64 px frame dropped as state of `tokens.css` and the data.
- In "Every value with its source" the history of when the kinds of source were added (with dates) is gone; the bullets name each kind. The sentence on the `@font-face` descriptors stays: no test holds it.
- "Obwódkę wyłączoną w nietypowy sposób łapie dopiero przegląd" and the review sentence on computed colours are kept, as guidance to the reviewer.

## Reaches beyond the dispatch

- The styleguide's rules "Each role in its meaning", "Every background with its text", "Focus does not fall to the page", "The screen Mapy" — as possible places of removed sentences and as pointers.
- Tests as places: `tests/view/run-controls-look.test.mjs` (badge icon token), `tests/view/region-strips.test.mjs` (1344 × 200), `tests/invariants/test_design_token_sources.py`, `tests/invariants/test_application_build_drawings.py` (searched by grep; matching lines read only).
- Head comments of `maps-screen.css`, `over-screen.css`, `tokens.css`, `standing-figure.css` as pointers; `tokens.css` names of the tile tokens.
- No binding sentence of a decision outside the slice's *Read* was used as a place.

## Other places that state what changed

The change removes and shortens sentences and alters no count, name, list or path. Searched: the rule names and "styleguide" as above. Found: the pointers listed under the own-work check; each still has its sentence. Changed outside the file: nothing.

## Working copies

`.runs/executor-5/` (edit scripts and check logs) in the task's worktree — removed.

## Unread material

`guidelines/styleguide-browser-view.md`: read by the ranges of the slice's rules and the neighbouring passages named above, not whole. `removed-sentences.md`: searched, not read whole. Each decision, invariant and passage of the section's *Read* was read.

## Searches not found or unclear

- Ranges of the section's *Read* for the styleguide are those of the plan's base; found by headings.
