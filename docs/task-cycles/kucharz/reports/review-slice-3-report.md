PASS 198624f2fcc4e7b86bc411ae20cb37910a51698c

# Review of slice 3: the cook's drawings come into the branch

Range 2175a309..198624f2 (one commit, 47 files), `git rev-parse HEAD` matches. 0 blocking, 4 Minor, 0 out of scope.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. README and the skill say the cook's test catches what it does not.**
- Place: `README.md`, section "The mage made of parts", step 7; `.claude/skills/loop2-scene-art/SKILL.md`, "A new worn thing", step 7, and its copy in `.agents/`.
- What: both say `tests/mage-sprites.test.mjs` catches "a pixel outside its place, a file that differs from the materials" and `tests/cook-sprites.test.mjs` does "the same for the files of the cook". The cook's test holds only the second. No test checks the cook's parts and depths of a place, because `CHARACTERS` in `tests/mage-sprites.test.mjs:856` names the mage and the craftsman alone.
- Evidence: `reports/review-slice-3-probe-cap-on-leg.mjs`. In a copy, one pixel of the fiber cap was drawn in a leg's cell, `cook-sprites.mjs` was run, and `node --test tests/cook-sprites.test.mjs` passed 7 of 7.
- Why it matters: whoever adds a worn thing trusts the tests to name a misplaced pixel on the cook.
- Related: step 7 in the headers of `scripts/mage-sprites.mjs` and `scripts/craftsman-sprites.mjs` was not extended. Steps 1-5 there now include the cook, and step 7 still does not name `cook-sprites.test`.

**M2. The cook's test has a stale header and no `decision:` lines.**
- Place: `tests/cook-sprites.test.mjs:22` and the tests at lines 117 and 155.
- What: the comment reads "What D-539 says of the scripts of the mage and of the craftsman, held here for the script of the cook". At this head D-539 names the cook's script itself ("and a third, run in the same way, those of the cook. Each of the three ...", commit 8d90dd40, below the range). The tests hold those sentences but carry no `// decision: D-539` line, unlike their twins in `tests/craftsman-sprites.test.mjs:118,158,159`.
- Why it matters: a later review that looks for the test of D-539 by its line `decision:` does not find the cook's.
- The executor's concern that D-539 names only two scripts is out of date.

**M3. The cook's shield and carrier stand outside the standing envelope of columns 20-44.**
- Place: materials `hide-shield.png` and `hide-carrier.png` in `assets/sprite-sources/cook/`, and so `assets/sprites/cook-hide-shield.png` and `cook-hide-carrier.png`.
- What: in the standing frames the shield reaches columns 45-46 (56 pixels over the sheet's rows) and the carrier columns 16-19 (188 pixels). All layers of the mage and of the craftsman, and every other layer of the cook, stay within 20-44. Evidence: `reports/review-slice-3-probe-envelope.mjs`, run from a directory two levels under the worktree.
- `src/browser/sim/data/scene.ts:35` and `:476` place the props, the creatures and the figure's box on that envelope, and `tests/mage-sprites.test.mjs:1108-1109` asserts it for every worn and starting layer of the two characters.
- Effect: nothing today, since the cook is not in the game. In the scene it would be 2 px toward a creature and 4 px behind, and the box of the screen (columns 16-47) still holds him whole. No sentence of the task asks for 20-44 (item 3 asks for the same frame and line of feet).
- For the slice that wires the cook (Slice 7): `CHARACTERS` of `mage-sprites.test.mjs` is written by hand, so nothing fails unless that slice adds the cook. When it does, the envelope assertion fails for these two layers. That slice has to redraw the two materials or change the envelope knowingly. The drawing agent's run of the wired copy did not include `mage-sprites`.

**M4. "for both" in the part map now reads two ways.**
- Place: `foundations/part_map.md`, build-tools: "It also joins the parts of the craftsman and those of the cook into the sprite files ...; for both it may depend on `agent-workflow`."
- "both" meant the browser tests (skill `loop2-play`) and the joining (skill `loop2-scene-art`). Right after "the craftsman and ... the cook" a reader can take it for the two characters and lose the first permission.

## The part map, edited by hand

Judged against `.the-way/elements/part-map/` (`SKILL.md`, `decide_entry.md`, `write.md`, "Assigning files" of the template). It is a change to an existing entry, with the same identifier. It widens the sentence by the cook's joining, which the code does (`scripts/cook-sprites.mjs`). The test belongs to the part it tests and is listed like its siblings. `scripts/**` claims the script, `Depends on` already names `agent-workflow`, and no trust boundary changes. `foundation_check.py` reports 0 errors. M4 is the only fault I found. I see no reason to redo the edit through the skill.

## The trust boundary (new files under `assets/sprites/**`)

- All 23 new finished files and the 9 materials have the chunks IHDR, IDAT, IEND alone, right checksums, nothing after the zlib stream, 8-bit RGBA, and pass `checkPng` of `scripts/png-check.mjs`. Alpha is 0 or 255 only, with no colour hidden under clear pixels.
- Sizes: 1152 x 384 for the frames, 1056 x 48 for the parts, 28 x 10 for `held-lantern.png`, 192 x 288 for the materials. The largest file is 5.8 kB.
- Content: a composite of the frames that I made and looked at shows the cook (bare, in starting clothes, in fur with shield) on one line of feet.
- `sprite-file-content` holds. Its test was not changed, and no other invariant test was changed.
- The cook has the same 22 drawings of parts and the same 7 worn layers as the mage and the craftsman.
- No file of the breastplate or the iron pickaxe came in. `b7d4bad4` was not taken.

## Goal

Every item of the goal is met: the script, its test, `README.md`, the table of `coding-node-script.md`, the list of integration tests in `testing.md` and `PACK_OF_SPRITE`. A run of the script leaves the tree clean. The files outside *Change* (two skill copies, the styleguide, the headers of three scripts) came with the cherry-picked commit and are as the executor names them.

## Declined to judge

- The look of the poses (the near hand over the face in some movements, the shield hidden in the last frames of dying): these movements are not wired, and the human judges them on the sheet.
- "both characters" in `scene.ts`, in the skill's section on movements and in `testing.md` for `mage-sprites` and `ready-hands`: true until the cook is wired (a later slice).
- The grips and the glow of `held-lantern.png`: its data come with Slice 23.

## Checks

Tests ran one at a time through `heavy.py`, in the reviewed worktree, which they do not change.

| Check | Result | Exit |
|---|---|---|
| `npm test -- tests/cook-sprites.test.mjs` | 7 of 7 pass | 0 |
| `npm test -- tests/view/icons.test.mjs` | 58 of 58 pass | 0 |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 6 tests, OK | 0 |
| `npm test -- tests/invariants/test_node_script_rules.py` | 2 tests, OK (1 expected failure) | 0 |
| `npm test -- tests/quality/test_guideline_tables.py` | 2 tests, OK | 0 |
| `npm test -- tests/invariants/test_loop2_container_sprites.py` | 1 test, OK | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors | pipeline 0 |
| `node scripts/cook-sprites.mjs`, then `git status --short` | tree clean | pipeline 0 |
| chunk parse of the new PNG files, and `checkPng` | all pass | 0 |
| place and envelope of the cook's worn layers; probe of M1 | see M1 and M3 | 0 |

Not run: `npm test` as a whole (CI is the gate); ESLint, Prettier and the other tests of `tests/quality`. No check ran longer than 15 minutes.

The words of the rows named in the handoff were given (for Foundation entries row 15, by its identifier D-539). No changed invariant test.

## Reaches beyond the dispatch

- `foundations/decisions.md` D-539 and D-425, the whole entries: the rule of the cook's script, and the size rule for `icons.test.mjs`.
- `tests/mage-sprites.test.mjs`, `tests/view/worn-coverage.test.mjs`, `worn-things.ts` (`WORN_PLACES`), `scene.ts` (the envelope): to verify the claim of step 7 and M3.
- `scripts/png-check.mjs`: the trust-boundary check.
- `guidelines/coding-node-script.md`: the script is of that kind.
- `.the-way/elements/part-map/`: named by the handoff.
- Lines 29 and 42 of `task.md`.

## Working copies

`.runs/review-slice-3/` of the worktree (logs, probe scripts, a composite picture, a copy `probe/` of scripts and assets). Removed. The two probes are kept in `reports/` as `review-slice-3-probe-cap-on-leg.mjs` (it needs the copy at `probe/` beside it) and `review-slice-3-probe-envelope.mjs`.

## Unread material

- `guidelines/testing.md`: not read whole. I read its diff and searched it. It is not in the *Read* of my section.
- `plan.md`: not opened.
- Of `.claude/skills/loop2-scene-art/SKILL.md` I read the diff, not the whole of lines 193-234.
- `tests/craftsman-sprites.test.mjs` and `scripts/craftsman-sprites.mjs`: read as a diff against the cook's files.

## Searches not found or unclear

- A decision or invariant that states the envelope of columns 20-44: none found. It stands in `scene.ts` comments and in tests.
