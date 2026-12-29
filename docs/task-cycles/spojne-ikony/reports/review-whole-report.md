FAIL f7a6c301dcc7dce4fbfda80a93200f494e237cbb

Review of the whole change, range 5bf7a58e518c6e2c92d1a96e7e9312ed1278b7a8..f7a6c301dcc7dce4fbfda80a93200f494e237cbb. No plan, so no finding comes from a slice.

## Findings

### Critical

None.

### Important

1. **The new rule of the size of an icon on the map's drawing has no test and is not named as unchecked** (blocking; within the task: To do 1, "Na rysunku mapy ... największą wielokrotność 16 px, jaka się mieści, a gdy nie mieści się żadna, 16 px zmniejszone do miejsca").
   - Place: `foundations/decisions.md`, D-512, the binding sentence "An icon there takes the largest multiple of 16 px that fits its place, and where none fits, 16 px made smaller to the place." and its *Verification*; `src/browser/view/terrain-picture.ts`, `iconPlaces` (`whole`, `size`, `at`); `tests/view/terrain-picture.test.mjs`, "two, four and five icons on a tile are placed as the rule says".
   - What is wrong: the change writes this sentence and the branch of `iconPlaces` that meets it, but the only direct test of `iconPlaces` uses a square of side 12, whose places are 6 and 4 px. It reaches only the branch "none fits", which is the arithmetic from before the change. The usual case of the game, up to four icons on a tile (place 16.8 px, icon 16 px, corners on whole pixels), is in no test. *Verification* of D-512 says only that no test checks how well an icon stands out from its tile, so it does not name this part.
   - Why it matters: a later change that returns the icon to 16.8 px, or drops the rounding of the corners, blurs every icon of the drawing for the player, and nothing stops it. By WAY-419 a part of a binding sentence that a change writes, with no invariant, no test and no mention that it is unchecked, is Important.
   - Evidence: in a worktree of the head, with the game built, `const whole = room >= ICON_GRID;` in `dist/browser/view/terrain-picture.js` was replaced by `const whole = false;`, which is the behaviour before the change. `node --test --test-concurrency=2` over the 42 files of `tests/view/` that name `terrain`, `iconPlaces`, `run-screen` or `world-area` then ended with exit code 0, 554 of 554 passing.
   - What would close it: a case of `iconPlaces` with a place of 16.8 px (side 16, whole corners), one with a place of 32 px or more (side 32), and one just under 16 px, with the line `decision: D-512`.

### Minor

2. **D-1060 does not say that the three signs of a fight are unchecked** (within the task). `foundations/decisions.md`, D-1060: "none takes a picture reserved for a planned thing". The test in `tests/view/icons.test.mjs` compares the icons with the four reserved text grids; the exclamation mark, the two exclamation marks and the shield stand in `reserved_icons.md` in words alone, so no test can see an icon that takes one. *Verification* names other unchecked parts and not this one. The part has a test for the four drawings, therefore Minor. One phrase in *Verification* closes it.
3. **The reserved shield has no line that tells it from the shield already in the game** (within the task). `.claude/skills/loop2-scene-art/reserved_icons.md` and its copy in `.agents/`, section "The signs of a fight": the file opens with "A picture here is taken: no icon of the game shows it for another meaning", and lists "A shield: cover", while `assets/icons/hide-shield.svg` is a shield and a thing. The reservation comes from the task and is right; a reader who follows the sentence literally finds the game breaking it. A few words saying that the sign is another drawing than the item's icon would do.
4. **An example of D-331 still describes the old look** (within the task). `foundations/decisions.md`, D-331, *Verification*, complies: "the circle of Las — głębiej, while it waits, with the wolf's head and its frame in `accent`". The change rewrote the binding sentence above it: the animal has its own colours and only its outline and the frame stand in `accent`. The example can be read as a head in `accent`, which is now a violation.
5. **The frame of a discovery's plaque touches five new colours, and nothing holds the contrast between them** (within the task). `guidelines/styleguide-browser-view.md`, "Contrast of every pair": "Nowa rola albo nowa para wymaga zmiany decyzji ról, D-42 i niezmiennika razem z jego testem". The plate of an action now fills the inside of the plaque, so `discovery` stands against each `plate-*`. The *Rationale* of D-322 says that `discovery` keeps the threshold of 3:1 "against the plate of every kind of action"; its binding sentence names `panel` alone, and neither D-42, nor the invariant `design-token-contrast`, nor `tests/invariants/test_design_token_contrast.py` has the pairs. Minor, since the values hold today (3.78 at the lowest, `plate-move`) and the claim is no binding sentence; a later change of a plate's colour could make the frame vanish with the suite green. Five pairs in the invariant and its test, with D-42 and D-322, close it.
6. **The new rule of the styleguide on icons forbids what two other rules ask for, and repeats decisions** (within the task). `guidelines/styleguide-browser-view.md`, "An icon keeps its own colours".
   - *Bad* says "Ikona przygaszona przezroczystością" with no limit. D-512 dims the icon of a depleted resource by `depleted`, an opacity, and the rule of Mapy on a circle the search does not find dims the animal at a share, which `src/browser/maps-screen.css` does with `opacity: var(--dimmed-circle-share)`. The example is true of an unavailable action alone (D-291) and should say so.
   - "Znak interfejsu, czyli lupa, kłódka i popiersie, to maska (`IconMask`) w kolorze tekstu obok" repeats D-27 and D-43, while "What a general rule holds" lets a general rule take only what stands nowhere else.
   - The change adds D-291 and D-325 to the table Roles, and the *Decision* of "Each role in its meaning", which the template of the-way wants to name every decision of that table, lacks both. That list lacked others before the change.
7. **A new test pins values that the foundation does not give** (within the task). `tests/view/game-icon.test.mjs`, "a drawing stands at 16 px or, large, at 32 px, and the plate goes beyond it by 2 px or 3 px with corners of 4 px": six lengths and six hexadecimal colours compared with the text of `tokens.css`, with no `decision:` line. `guidelines/testing.md`, "Where the expected value comes from", wants a value that needs a source to have an entry of the foundation first. No decision gives these sizes or colours; only the comments of `tokens.css` and, for 32 and 16 px, the styleguide do. The test says that the file is unchanged, not that it is right. In the same file "one module of the view draws the icons of the game…" cites D-291, whose sentence says nothing of one module; the source of that check is the styleguide's rule. Either the sizes go to a decision, or the test keeps only what a decision says.
8. **Names and messages of changed tests still describe the old icons** (within the task). `guidelines/testing.md`, recipe of the unit test, *Shape*: "Nazwa opisuje zachowanie i warunek". The bodies were changed, the words not:
   - `tests/sim/archetypes.test.mjs:80`: "the cook's icon is the chef's toque of game-icons.net, with its title";
   - `tests/view/spells-pick.test.mjs:254`: "the spells' icons are the names of the game-icons.net pictures the task gives";
   - `tests/view/shared-controls.test.mjs:2414`: "a pick cell with the icon of an action draws it as a hidden mask of that file";
   - `tests/view/character-screen.test.mjs:313`: the message "the icon is a mask" of a check for `game-icon`;
   - `tests/view/region-strips.test.mjs:451`, `tests/view/trip-plan.test.mjs:113` and `tests/view/world-area.test.mjs:1135`, a comment, a message and a comment that call the icon a mask, the last one "in the colour of the heading".
   When one of them fails, its name tells the reader to look for a mask or for a picture of game-icons.net.

## Declined to judge

- Whether the accepted drawings are good pictures, for example how legible a small grey one is: the human accepted them on the sheets, and the change takes them square for square.
- 24 px for the animal in the circle of a map, where a square of the drawing takes 1.5 px: the task settles it.
- What will stand in the circle of a map later, and icons of conditions and skills: the task puts them out of scope.
- „Kopnij w łapę” keeps its drawing: To do 7 settles it for this order of the two tasks.
- A foreign picture redrawn in the form of an own 16 × 16 drawing would pass the credit test: the author reports it, and no check of a file's text can tell where it comes from.

## Parts neither checked nor named

- D-512: "An icon there takes the largest multiple of 16 px that fits its place, and where none fits, 16 px made smaller to the place." The first half has neither (finding 1).
- D-1060: "none takes a picture reserved for a planned thing", for the three signs of a fight only (finding 2).

Looked at and not listed: D-291 "on the plaque of a discovery too, where the plate fills the whole inside of the plaque". No test holds it: with its rule taken out of `src/browser/run-screen.css`, the five nearest test files stay green (94 of 94). D-322 names the colours of the plaques as unchecked and gives the pair for it: "the icon of an action on a plaque of a discovery with `panel` around its plate".

## Checks the product gives this review

From `guidelines/testing.md`, read whole:

- Choice of the level, and whether each test names the fault it guards against: done. The new and rewritten tests stand at the unit level; the look, which jsdom does not draw, is left to the browser and the test file says so.
- "Skąd ta wartość?" for each check: done over the whole diff of the tests. Finding 7. The names of icons in the other tests are data of the game, and the quoted sentences of decisions follow the changed decisions.
- Changed, weakened or removed checks need a reason on the side of the requirement: done. The removed titles of icons follow D-27 and `icon-credits`; the removed colours of the mask (`shared-controls`, `scene-view`, `world-area`, `run-controls-look`) follow D-43, D-291, D-365 and D-512; „Ucisk” no longer shares the icon of „Opatrz” by D-1060. The grey of a disabled tile lost its check in `shared-controls` and is held by the rule of the sheet in `game-icon`. No removal without a source.
- Behaviour, not implementation: the exact text of the four shadows in `region-strips` and of the rules of the sheet in `game-icon` would break with another right way of drawing the same look. jsdom gives no other reading, and the file says so; no finding.
- Trust boundary `assets/icons/`, `icon-file-content`, its refusal seen failing: run, below. No other boundary is touched.
- Mutation testing, given to the reviewer of the whole change where a rule of the game changes: not run. The change to `simulation` is data, types and names, and the section says that a change of data, texts or screens alone needs no run. The two breaks by hand, above, cover `browser-view`.
- Tests on a document imitation: both files on jsdom import `page-document.mjs` first and take `assert` from it.
- Test files in the gate: the new file is `tests/view/*.test.mjs`, inside the pattern of `npm test`.
- Flaky tests: none seen, no entry due.
- Conditions of return of "Not tested on purpose": looked at. The change repairs no fault seen only in a browser, so no browser test is due.

From `guidelines/styleguide-browser-view.md`, read whole:

- Roles against their decisions, and the table with its texts: the six plates carry no text and agree with D-40 and D-291.
- Contrast of every pair: finding 5. The line around the animal, `accent` on `panel`, is an old pair of the invariant.
- The truth of the `Source:` comments of `tokens.css`: all twelve new values and the 3 px of the details stand in To do 1 of the task, and the plate colours match its table. The old tokens left with no reader are gone.
- The kitchen-sink page: `GameIcon` at both sizes, with each plate and greyed, and the six new roles are on it. A thing in a disabled button is there too, as the disabled tiles.
- States of shared controls, no value in place of a token, a stylesheet for each screen, focus: no finding.
- Sections of screens: the sizes in the section Postać agree with the code. Finding 6 for the new general rule.
- The limit of D-931: 142 144 characters of 170 000.
- Both layouts in a browser: not repeated by me, see "Not run".

From `guidelines/coding-browser-module.md`, read whole:

- One form of a shared control, in a file `react-…`, its look in `styles.css` alone: met by `GameIcon`; `icon-look.ts` is a pure module. Identifiers from the data, not written in the view: met. No Hook and no Effect is added. A file added after the last audit of the table "Files of this kind" has no row by that file's own rule, so the missing rows of `react-game-icon.tsx` and `icon-look.ts` are no finding.
- The greyed cell with a plate has its case in `game-icon.test.mjs` and not in `shared-controls.test.mjs`, where the guideline puts a new state of a control. The case exists and runs, so no finding.

The changed guidelines against `.the-way/product-guidelines/template.md` and the template of the styleguide: the new rule has its fields and examples; the departures are in finding 6. Comments compared with `### Comments` of `guidelines/coding.md`: done, no finding.

## Task, item by item

- To do 1: met. Drawings, plates of all 51 actions, one component for icon and plate, greying of drawing and plate, sizes, outline, plaques, tokens and credits agree with the task. The size on the map's drawing is built as asked and is untested (finding 1).
- To do 2 and 4: met, in both copies of the skill, which are identical.
- To do 3: met.
- To do 5, 6, 7: met. No „Ugotuj garnek” is left in the repository.
- Settlements 1 to 10: each has its sentence or its place in the skill.

## Structure of the code

- `python -B .the-way/task-cycle/change_file_sizes.py 5bf7a58e5 f7a6c301d`: exit 0. Product files that grew most: `src/browser/styles.css` 2489 to 2528, `src/browser/maps-screen.css` 1407 to 1422, `src/browser/sim/data/actions.ts` 952 to 963, all lines counted. `src/browser/view/credits.ts` fell from 439 to 73, `tests/view/icons.test.mjs` from 1171 to 954.
- The test of the rule of size passes on the head, so nothing went over a threshold and the base was not run. No code was moved because of a threshold.
- The change merges the copies of the icon mask that the modules of the view each held into one component. No code without a user was found.

## Checks run

All in a worktree of the head with its own `npm ci` and build, except where said.

| Check | Exit | Result |
|---|---|---|
| `node scripts/build.mjs` | 0 | |
| `node --test --test-concurrency=2` on `icons`, `icon-credits`, `game-icon`, `terrain-picture`, `world-area`, `scene-view`, `scene-picture`, `region-strips`, `shared-controls`, `furnace-terrain` in `tests/view/` | 0 | 419 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | OK |
| `npm test --` on `test_icon_file_content`, `test_browser_view_token_values`, `test_design_token_contrast` | 0 each | OK |
| `python -B .the-way/instruction-files/check_instructions.py`, in the reviewed worktree | 0 | 0 error, 0 warn |
| `python -B .the-way/elements/common/foundation_check.py`, in the reviewed worktree | 0 | 0 errors |
| The author's `reports/drawing_check.py` with the accepted JSON, script read first | 0 | 91 compared, 0 differ, 4 without a file are the planned ones |
| Own script: icon name and plate of the 51 actions against the JSON, and the 4 reserved grids with their colours | 0 | all agree |
| Contrast of `discovery` against the five plates, for the new claim in D-322 | 0 | 3.78, 4.08, 9.65, 8.63, 5.66, so at least 3:1 holds |
| Crafted input: `assets/icons/evil.svg` in the form of an own drawing with an `onload` and a `<script>` | 1, 1, 1 | refused by `icons.test.mjs`, `icon-credits.test.mjs` and `test_icon_file_content.py`; file removed |
| Break: the multiple of 16 px on the map's drawing | 0 | not detected, finding 1 |
| Break: the plate filling a plaque of a discovery | 0 | not detected, see above |

The invariant test the change alters is `tests/view/icon-credits.test.mjs` (`icon-credits`). It now takes any file not in the form of an own drawing as one from game-icons.net, which is stricter than the two names it held.

Not run:

- The full suite and Docker's `loop2-container-icons`: the handoff leaves them to CI.
- A real browser: I opened none. The look rests on the author's walk; I did not open its screenshots. The author's own gaps stay unverified: a depleted tile, an icon in flight, the bear in its circle on a screenshot, a grey thing in a disabled button, Firefox, Safari, a pixel ratio above 1 and a real phone.

No check command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-425 whole, for the thresholds of the rule of size.
- The rest was my own selection for the whole change.

## Working copies

- `.runs/review-whole/`, with a worktree of the head in `head/`, diffs, logs and small scripts: removed, the worktree with `git worktree remove --force` and `git worktree prune`. Made again for the second reading with one text of the diff of the tests and one log, and removed again.

## Unread material

- Decisions of my selection read whole: 12 (D-27, D-43, D-291, D-320, D-322, D-325, D-331, D-365, D-416, D-425, D-512, D-1060). D-40 and D-446 were read whole in their binding sentences and *Verification*, not to the end of *Rejected*. Of D-70, D-444, D-543, D-271 and the decisions where only „Ugotuj w garnku” changes, I read the changed passages.
- The index of the selection was written and searched for icon, mask and plate, not read from end to end. The run through the questions of decisions outside the chosen section was not made.
- Guidelines read whole: `coding.md`, `coding-content-data.md`, `testing.md`, `styleguide-browser-view.md`, `coding-browser-module.md`. `coding-simulation-module.md` not read; the files it covers changed only in comments.
- D-42 and D-931 read whole for findings 5 and 6, beside the 12 decisions above.
- The diff of the tests: the rewritten and new files whole, all the others in every changed line.

## Searches not found or unclear

- The names of the things the task postpones are left out of its copy, so I could not search the repository for them. The skill and the list of reserved icons name only the four planned things and the three signs.
