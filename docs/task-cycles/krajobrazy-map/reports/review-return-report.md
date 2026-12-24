PASS f1529d9915c05ce5bdde09edf3ad761c38fb8958

Review of the return step, range 10c9aca7..39eba3d1, task krajobrazy-map.

## Blocking

### 1. Important — D-622: "an element holding no size" is claimed as held by tests, but a test holds it for the 22 trees of the forest alone

- **Place:** `foundations/decisions.md`, D-622, *Verification* (line 14425), and the example removed there: "violates: a tree given a size of its own in the data".
- **What is wrong:** the one check of it is in `tests/view/scene-landscape.test.mjs:56-62`, which looks at the keys of `SCENE_FOREST`. Nothing looks at the things of the other eleven kinds, nor at any strip, mark or wall. The foundation step gave this part an example; this step removed it. For every landscape but the forest the part now has neither a test nor an example.
- **Why it matters:** the binding sentence is "An element names its picture and its place and holds no size, since the one place in the code that gives the scene its perspective gives every size". It is what lets the return to equal scale go without rewriting a landscape (To do 4). A later reviewer reads that tests hold it and does not look (WAY-419).
- **Evidence:** the probe `reports/review-return-probe-size.diff` adds an optional `scale` to `SceneThing`, uses it in `thingBox`, and gives the creeping pine of `slope2` the scale 0.8. It compiles (`tsc -p tsconfig.browser.json`, exit 0), and all 706 tests of the files listed under **Checks** pass. (A first try, 1.1 on the tooth of `slope2`, failed only because that rock then left the frame.)
- **Fix, either one:** check the keys of every element of every layout in the data (strips, marks, things, walls), with the line `decision: D-622`; or narrow the clause to the trees of the forest and put the example back.

Contradiction: no

## Minor

### 2. The word "wall" has two meanings, and a human has to choose before the merge

`foundations/glossary.md:304` defines "wall" as a map that asks for something new; D-622, D-314 and D-271 (examples), `loop2-scene-art` and the landscape data use it for a side wall of a landscape. The author found this and left it as a question. The finding is right (WAY-99), and I found no sentence a reader would take wrongly, since the context tells the two apart; hence Minor. It must still reach the human: the rule asks for the renaming, not for a note. The author's variant a, "side wall" in every place for the landscape, is the cheap one, and D-622 already has the words.

### 3. One twin of a corrected comment was missed

`src/browser/view/scene-timeline.ts:65` now says that flames "light the ground", while the test of the same thing, `tests/view/scene-marks.test.mjs:217`, is still titled "a full and a small flame under a made-up address light the snow". `tests/view/scene-stage-landscape.test.mjs:111`, "the ground repeats the tile of snow it is given", is alike: any kind's tile goes there. The report's list of places left names neither.

### 4. No entry says any more that tests hold the weather at a stop

The step dropped from D-620 the example of snow "standing in the pause and at a discovery, a death and a completion, and the same in every opening of the same moment". Tests hold it (`tests/view/scene-timeline.test.mjs:478`, `tests/view/scene-stage-weather.test.mjs:22`), so nothing is unheld. The sentence it belongs to is D-322's "all its motion … stands still", but D-322's clause lists the motions held without the weather, and the test carries no line `decision: D-322`. Naming the weather in that clause and adding the line closes it.

## Out of scope

None.

## The other removed examples

I set each part the step removed beside the body of the test that is to hold it. All are held:

- D-550: the sets of pictures by kind, each fetched once; one canvas across kinds.
- D-271: no picture of a pack outside the forest.
- D-464: a row of a rung with a word missing or with a kind.
- D-314: a layout of its own for each map; the kind of a rung.
- D-317: the weather under reduced motion.
- D-372: the start at two pixels, with both colours painted.
- D-551: nothing drawn into a still picture. I checked that the colour test would catch a prop or a fire: each of the seven props and both fires has colours that no kind's pictures hold.
- D-552: twelve stills in the build (read, not run); a return drawn at once.
- D-620: warmth, gold, the 2 s return and the cases that stand at once.
- D-621: whole.
- D-622, the rest: room, order, specks, plaques, edges, exception, own layout.

D-553 and D-315 lost no example, and their widened clauses are true. No binding sentence, *Rationale* or *Rejected* changed. No invariant test changed. The five rows of *Settlements to record* stand where the report says. The code changes are comments and one test title, so the author's judgment that no behaviour a user sees changed is right.

## Declined to judge

- Heading of D-315, "the tint of the scene's light": the projected entry has it.
- The far walls of „Las — jar” in the fog and the drop of „Zbocze — grań II” in the blizzard: appearance from earlier slices, not in this range.

## Checks

| Check | Result |
|---|---|
| `node --test --test-concurrency=3` on `tests/view/scene-*.test.mjs`, `tests/view/map-landscape.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/scene-stills.test.mjs`, `tests/view/forest-variants.test.mjs`, `tests/view/icons.test.mjs`, `tests/sim/data.test.mjs`, at the head, on the `dist` present in the worktree | exit 0, 706 pass |
| the same files on the probe of finding 1 | exit 0, 706 pass: the fault is not caught |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `diff -r .claude/skills .agents/skills` | exit 0 |
| `git diff --check 10c9aca7 39eba3d1` | nothing reported |
| colours of props and fires against those of each kind, by a script | each has colours of its own |

Not run: the full `npm test` (rule of the session); `tests/invariants/test_application_build_output.py`, read in part; `tests/view/drawings-list.test.mjs` on the probe, since the copy had no `node_modules` of its own for its compile step, so whether it catches the probe is unverified (by its text it checks the places of things, not their keys); eslint, prettier and a browser (comments and one title changed). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/foundations/decisions.md`, WAY-99 and WAY-419, and `.the-way/elements/decisions/template.md`, *Verification*: the rules for a removed example and for a word with two meanings.
- `foundations/decisions.md`, D-322, and `foundations/glossary.md`, "wall": findings 2 and 4.
- `src/browser/sim/data/scene-landscape.ts`, `src/browser/view/scene-depth.ts` and the tests the clauses rest on: to verify the clauses.

## Working copies

- `.runs/review-return/wt`, a worktree of the head with a copy of `dist`: removed with `git worktree remove --force` and `git worktree prune`.
- `.runs/review-return`, scripts and test output: removed. Kept: `reports/review-return-probe-size.diff`.

## Unread material

- `plan.md`: not read.
- `guidelines/testing.md`: its first 150 lines. The other guideline files: searched, not read whole.
- The test files behind the clauses: some whole, some by the cases concerned.

## Searches not found or unclear

- A test that the run screen picks the still picture of a kind other than the forest: I did not search beyond the author's statement that none exists; the example "the still picture of the forest on Zbocze" rightly stays.

## Review of the fix, range 39eba3d1..f1529d99

The first line of this file now gives the verdict on the fix. The verdict on 10c9aca7..39eba3d1 was `FAIL 39eba3d10357088d4204a771e83c57b253945471`; the sections above are that review as written.

**Finding 1: fixed.** The new test "no strip, mark, thing or wall of any layout holds a size" in `tests/view/scene-landscape.test.mjs` checks the fields of every element of every layout in the data, and that its picture is one of its kind's with that picture's own size. It carries the line `decision: D-622`. Its made-up cases show both faults named in each of the four lists. The clause of D-622 is now true as it stands.

**New in the fix diff:** no finding. The author's older check of the forest's trees now repeats a part of the new one; harmless. No code of the product changed.

**Findings 2, 3 and 4 (Minor):** unchanged, as they were not in the fix. Finding 2, the word "wall", still needs the human's choice before the merge.

| Check | Result |
|---|---|
| `node --test tests/view/scene-landscape.test.mjs` at f1529d99 | 27 pass, 0 fail |
| the same with `review-return-probe-size.diff` applied and compiled | the new test alone fails and names `slope2: slope-creeping.png in things`; 26 pass |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |

Not run: the full `npm test` (rule of the session); eslint and prettier on the test, which the author reports as clean.

**Declined to judge:** none. **Reaches beyond the dispatch:** none. **Unread material:** none. **Searches not found or unclear:** none.

**Working copy:** `.runs/review-return`, with a worktree of f1529d99 in `wt`: removed.
