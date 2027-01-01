PASS e5fa732af9a6949aaf7e984ba794edbd352d3dcf

Review of the whole change, range 99facb88304c40e60d2d9b2017e404be195c6f6a..e5fa732af. All 18 items and the one settlement row are made as the task words them. No blocking finding. The three slices hold together: no file is written twice, the import of the shared event check, of the minute of the clock and of the journey rules resolves with no circle, and the play skill names the browser test slice B added.

## Findings

### Critical

none

### Important

none

### Minor

1. **The rule that the card keeps its room stands in no guideline.** `guidelines/styleguide-browser-view.md`, section of the screen of a map run (lines 1353-1355). The section states for the window of the large map that the line of a tile keeps its height, and says nothing of the same for the card „Rysunek mapy” and „Okolica” in the computer layout, which item 8 now makes a rule (room of the longest line of the map or of all lands; none on the phone). It is held only by a comment in `src/browser/run-screen.css` (1633-1637) and by three tests. Why it matters: who changes the card next from the styleguide does not learn that the empty rows are meant. Evidence: no line about it in the styleguide, D-19, D-1100 or D-1476. No slice was asked to write it; the task names no such edit.
2. **Two value imports from one module.** `src/browser/view/character-screen.tsx:43` and `:46` both import from `../sim/loop-state.js` (`runOfLoop`, `journeyGoesOn`). One line would do. ESLint passes it. Slice A.
3. **One expression in two places.** `WANDER_DIRECTIONS.away.label.toLocaleLowerCase("pl")` stands in `src/browser/view/scene-picture.ts` and in `src/browser/view/rule-sentence.ts`. Why it matters: this change removes such repeats, and a changed wording of the direction would have to be made at both. Slice B named it itself (its choice 5). Slice B.
4. **One long line in the play skill.** `.claude/skills/loop2-play/SKILL.md` and its copy `.agents/skills/loop2-play/SKILL.md`, the paragraph on the permanent browser tests: the line beginning "other states, the motion" was not wrapped again after the insertion. No effect. Slice C.

### Out of scope

none

## Weighed and no finding

- Reserved rows of the card on a journey: 63 px stay empty under a label-only line, against "up to about 60 px" in the task. This is what the task asks for, rounded; near the camp it holds one row more than any line shown there. On the screenshots of slice B the line stands whole and the card keeps its frame in all four.
- `longestTileLine` bounds every tile: each word of the longest line is at least as wide as the same word of any real line, so it wraps into no fewer rows. The largest stock of a tile in 6561 generated tiles of a journey equals the data (12, 8, 6, 6, 6, 6). A label beyond 99 tiles from the camp could take one row more; the executor named it.
- D-320 and the badge: the task rules that the direction is the target the badge has to say; D-443 lists other places and does not exclude the badge.
- D-1530 *Verification* cut to the invariant: each binding sentence of D-1530 has a test with its `decision:` line, the step of „Wędruj” among them, which now asserts as a precondition that the step is one of „Wędruj”.
- D-142 on the attack test: the test holds "interrupts" and "the quiet is counted as on a map"; the tests just above it hold the discovery and the return to the camp, with no line of their own.
- D-1476 *Verification* says the colour is unchecked: true, no test names the outline of `camp-arrow`.
- Material the executors left unread: I read the invariants of `browser-view`, `simulation` and `every` and the whole styleguide; nothing in them contradicts the change, apart from Minor 1.

## Declined to judge

- Whether the game plays the same over the whole set of reference programs: another agent runs that proof.

## Parts neither checked nor named:

none

## Checks the product gives this review:

- StrykerJS once on the changed rules of `simulation` (D-94): run, see below. Nothing was left out for time.
- Author's mutation check outside `simulation`: done by hand for `journeyAdditions`, which only tests of the view hold. The browser test of the card was broken on purpose by slice B (`content: none` makes it fail); I did not repeat that break.
- Refusal tests of a trust boundary: `src/browser/view/screen-address.ts` only gains the word `export` on `clockMinute`. The reading of the address did not change, so there is no new path for crafted input; `tests/view/screen-address.test.mjs` passes with its crafted addresses. The address is never passed to `clockMinute`.
- Measurement of the layout of the changed screen in states other than the default: run for the computer layout of a journey by `tests/browser/map-card-room.test.mjs`; the phone is unchanged for item 8 and was measured by slice B, not by me.
- Return conditions of "Not tested on purpose": none is met by this change.

## Checks run

In the copy `.runs/review-whole/wt` at e5fa732af, unless said otherwise.

| Command or method | Result |
|---|---|
| `npm ci`, `npm run build` (through heavy.py) | exit 0, exit 0 |
| `node --test --test-concurrency=2` on 11 files of `tests/sim` (journey-signposts, journey-practice, journey-run, journey-attacks, journey-discoveries, journey-tiles, journey-purchases, take-back, import-cycles, content-identifiers, closed-outings), carried-journey, and 12 files of `tests/view` (tile-list, journey-map, journey-signposts, scene-badge-words, maps-record, status-row, character-screen, program-panel, screen-address, map-window, world-look, now-frame) | exit 0, 446 pass, 0 fail |
| `node --test tests/browser/map-card-room.test.mjs` (headless) | exit 0, 1 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| `npx eslint` and `npx prettier --check` on the changed files | exit 0, exit 0 |
| `stryker run --concurrency 2 --mutate journey-tiles.ts:222-242, journey-opening.ts:28-38, loop-state.ts:18-24, program.ts:257-266, skills.ts:393-393, branch-ranks.ts:76-77` with the tests journey-signposts, journey-practice, journey-run, journey-purchases, take-back | exit 0, 43 s; 45 killed, 4 survived, 13 with no coverage |
| Break by hand: the tile underfoot left out of `farthestBelow` in the built `program.js` | 2 tests fail, as they should (this answers the question slice A left open) |
| Break by hand in `journeyAdditions`: clause `revealedBy` dropped; nothing added; clause of the lessons dropped | 1 fails; 1 fails; none fails |
| `check_instructions.py` and `foundation_check.py` in the reviewed worktree | 0 errors, 0 warnings; 0 errors |
| `cmp` of the two copies of the play skill | same |
| The four screenshots of slice B, looked at | the line whole, the card of one height in each pair |

Survivors: three in `reached` of `journey-tiles.ts` (the guard for a map, `>` against `>=`, always copying) change no value a caller reads, at most whether the object is a new one; on a map the comparison of null with a missing field is false, so the run comes back as it is without the guard too. One in `branch-ranks.ts:77` (an added event) is on a line this change only wrapped. The clause of the lessons in `journeyAdditions` is a guard that no play reaches today: the other actions with no revealing event are held from the start of a game, so they are never discovered. The 13 with no coverage are all in `journeyAdditions`, which the breaks by hand cover.

Not run: all tests, whole `tests/sim` and `tests/view` (the handoff leaves them to CI); the sweep proof (another agent).

No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-94, D-291, D-375, D-376 and the decision on the size of functions and files: to judge the tool run, the badge, the direction and the conditions of a journey.
- The data of every map and land: to check the longest line.
- The public repository of screenshots, read only: to look at the four pictures.

## Working copies

- Worktree `.runs/worktrees/porzadek-po-calej-podrozy/.runs/review-whole/wt`: removed, and `git worktree prune` run.
- `.runs/worktrees/porzadek-po-calej-podrozy/.runs/review-whole/` with the index, logs, probe and screenshots: removed.

## Unread material:

25 decisions read whole with their rationale: D-19, D-41, D-75, D-88, D-94, D-118, D-128, D-142, D-200, D-291, D-320, D-375, D-376, D-425, D-443, D-532, D-1100, D-1166, D-1476, D-1530, D-1531, D-1532, D-1578, D-1579, D-1595. Of the 110 decisions the index listed in full I read the binding sentences, a few around D-318 to D-337 not; of the 581 others the question only, and the last of that list were cut off in my reading. None of those I know to bear on the change stayed unread, save D-1420 and D-546, read by their binding sentences or through the tests that quote them. Guideline files: none left unread. The glossary was read only for the term "journey".

## Searches not found or unclear:

none
