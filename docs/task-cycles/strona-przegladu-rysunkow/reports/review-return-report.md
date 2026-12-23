FAIL 880d23d6c5b41310b846e84c8e58fbbf2ad11af6

Range `421a741f..880d23d6`, the return step.

## Critical

None.

## Important

### I1. D-600 no longer holds the part "a change that brings a new kind of drawing of the scene adds it to the page" where the new drawing brings no new picture

- **Place:** `foundations/decisions.md`, D-600, *Verification*; the lines `decision:` at `tests/view/drawings-list.test.mjs:60` and `:307`.
- **What is wrong:** the step took out of the pair "a change that brings a new kind of drawing of the scene also putting it on the page" and "a new kind of drawing of the scene left off the page", saying in the new clause `tests:` that "every picture the scene loads, and whatever the data add, standing on the page's list" is held. The tests hold less. One compares the set of picture files the scene loads with the files on the page. The other adds an entry to a table that `GAME_DRAWINGS` already names. A new background, state or other drawing made of pictures already on the page, kept in data the page's list does not name, passes both.
- **Why it matters:** this is the part of the sentence that needs a person or an agent to look (row 2 of *Settlements to record*; task, *To do* 13), and the case is near: the approved wording for D-314 in the task says "maps of one kind share its landscape in a layout of their own", so new landscapes with the same tree pictures are planned. With the pair gone and the clause claiming "whatever the data add", an agent comparing a later change with D-600 is told that a test covers it. The foundation step gave this part its pair, so WAY-419 grades its loss Important.
- **Evidence:** `review-return-probe.diff` beside this report, applied to `880d23d6`: a landscape `SCENE_GLADE` with the forest's pictures, drawn by `scene-host.ts` and absent from the page. `npm run build` exit 0; the four files `tests/view/drawings-*.test.mjs` 61 of 61 pass. (`tests/view/scene-host.test.mjs`, not run on the probe, compares the landscape drawn with the forest; it says nothing of the page.) Control: a new file added to `SCENE_PICTURES` and not to the page fails "every picture the scene loads is on the list".
- **Fix:** put the part back into the pair, narrowed to what no test holds, for example complies "a new landscape or a new state of a thing, drawn from pictures the page already shows, also put on the page", violates the same left off it; and narrow the clause to "every picture file the scene loads, and an entry added to a table of the data the page reads, standing on the page's list".

Contradiction: no

## Minor

- **M1. A comment still cites the spec.** `tests/view/drawings-motion.test.mjs:2` reads "from the tempos of the spec, 160 ms a frame…". The spec does not stand in the repository, and `guidelines/testing.md` ("Where the expected value comes from") says a test's comment points to no document outside the foundation. The report says the comments citing the spec were removed or replaced; this one was missed. A search of the lines the whole change adds finds no other.
- **M2. Two replaced citations point to an entry that does not say it.** `tests/invariants/test_application_build_drawings.py:191` gives D-600 for "a refused build removes dist/browser/ and dist/public/", and `src/browser/drawings/drawings-list.ts:120` gives D-600 for a creature and a character having different tempos. D-600 states neither. Drop the citation in both; the facts stand on their own.
- **M3. The new sentence of D-600 is held by a test the entry does not name.** The unit test "the stage gets the picture where the cell puts it, the tint and nothing else of a scene" requires frost 0, no glow, no specks and no badge, flight or plaque, which is the exclusion the step wrote. The clause `tests:` leaves it out and the test carries no line `decision:` for that sentence.
- **M4. "glow" in the new sentence is loose.** The task and the scene's code mean the glow of Otulina ("poświata Otuliny"). The scene also makes the campfire glow (`src/browser/view/stage-finish.ts`), and the page does show that. "the glow of Otulina" removes the doubt.
- **M5. The styleguide and D-396 count the exceptions differently.** D-396 lets two things scroll to the side in the phone layout. `guidelines/styleguide-browser-view.md`, "Nothing scrolls to the side…", cites it and says "Wyjątki są trzy", the third being the drawings page's rows. I agree with the author that D-396 speaks of the game's screens, so the page breaks nothing; the wording of the guideline is what misleads. It can say that the page is no screen of the game and stands outside D-396. The text is from an earlier commit of the change; the step saw it and left it.

## What holds

- The exclusion added to D-600 follows the task (Q5 and *Out of scope*) and the page: interface icons, frost, the glow of Otulina and the specks are not on it. It narrows row 2 of the settlements only as the task itself does.
- D-600's half on the scene's own code: the test uses a stand-in stage, and the pair keeps the part on which stage the page is given (`src/browser/drawings/drawings.tsx`). The clause and the pair agree with the code.
- D-273: both refusal tests hold the quoted sentence; the pair, on a further build, stays. D-601, the three invariants and the part map agree with the code.
- Rows 1, 2 and 4 stand in D-600, row 3 in D-601. No environment fact is owed for the limit of WebGL contexts, since no decision or invariant rests on it. No invariant test's assertions changed; the two touched Python tests changed in comments only.
- No reserved choice, no user-visible change, no screenshot in the range.

## Declined to judge

- `drawing-unit.ts`, the refusals of `scripts/drawing-variants.mjs` and the page's look: unchanged by this range, reviewed with the whole change.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: 0 error, 0 warn, 140 info.
- In a worktree of `880d23d6`: `npm run build` exit 0; `node --test --test-concurrency=3` on `tests/view/drawings-list`, `drawings-unit`, `drawings-page`, `drawings-motion`: exit 0, 61 of 61.
- The probe of I1: build exit 0, the same tests exit 0. Its control: build exit 0, `drawings-list` exit 1 with the one expected failure.
- `python -B -m unittest test_sprite_file_content` in that worktree: OK, 4 tests, 53 s.
- Not run: `test_application_build_drawings.py`, `tests/drawings-server.test.mjs`, `tests/drawing-variants.test.mjs` (comments alone or nothing of them changed); `npm test` (the cycle's own run); Ruff and Prettier (left to CI); no browser, since nothing drawn changed.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-45, D-264, D-271, D-273, D-317, D-319, D-396 and D-276, `foundations/decisions.md`: to compare the corrected entries, the replaced citations and the scrolling rows. D-319, D-317, D-396 and D-276 in part.
- `guidelines/testing.md`, the styleguide's sections on the drawings page and on scrolling, the skill `loop2-scene-art`, "Variants of a drawing": other places that state what D-600 states.
- The template of decisions, "Verification", and lines of the template of environment facts: to judge the pairs, the clauses and the absent fact.
- `R/spec.md`, lines 18 to 47: the source of the WebGL limit.

## Working copies

`.runs/review-return/`, with a worktree of `880d23d6`: removed, `git worktree prune` run. Kept: `review-return-probe.diff` beside this report.

## Unread material

- `guidelines/testing.md`: read to the table of trust boundaries and its rows on sprites, variants and the server; the rest not read.
- `guidelines/coding.md`: not read; the range changes only comments in code.

## Searches not found or unclear

none
