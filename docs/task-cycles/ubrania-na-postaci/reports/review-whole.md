FAIL 826de63a113f6a2704a89a800a55fd1c3d3fedbe

Range `8f9d9abf..826de63a`. One blocking finding, 12 Minor, 2 out of scope. The code, tests and pictures otherwise match the task, the spec and the plan.

## Critical

None.

## Important

1. **The new step for a worn thing names a path that does not exist, and the check of the instruction files now warns.** Slice 21, commit `4090ab05`.
   - Place: `.agents/skills/loop2-scene-art/SKILL.md:218` and `.claude/skills/loop2-scene-art/SKILL.md:218`, step 2 of "A new worn thing": "Add `<name>` to `gear.worn` in `parts.json` of both directories."
   - Evidence: `python -B .the-way/instruction-files/check_instructions.py` on the head ends with exit code 0 and "0 error, 2 warn, 139 info": `dead-path ...SKILL.md:218 \`parts.json\` does not exist`, once for each copy.
   - Why: the method grades a warning of this check Important and in scope, since the product keeps it at none.
   - Repair: name `assets/sprite-sources/mage/parts.json` and `assets/sprite-sources/craftsman/parts.json` in full in both copies, keep the copies equal, and run the check again.

## Minor

All lie within the task unless the item says otherwise.

1. `src/browser/view/standing-strip.ts`, `standingHrefs` (about line 53): a further listing of body, start and worn layers. It repeats `layersOfArchetype` of `src/browser/view/scene-pictures.ts:58`, which commit `0a6e39dd` made for this (WAY-420). `layersOfArchetype(ARCHETYPE_LAYERS[archetypeId]).map(({ frames }) => spriteOf(frames).href)` gives the same list. This is the listing executor 24 named.
2. `foundations/decisions.md`, D-445 (about line 5224) and D-389 (about line 12596): the binding text says "idle sheet", and the files so called are gone. The rule stays readable, since the standing frames keep their place in the cells (D-710), but the name is no longer true. The return step should reword it; `tests/view/character-screen.test.mjs` quotes it. Executor 22 named this.
3. `foundations/decisions.md`, *Verification* of D-322, D-389, D-445, D-446, D-539, D-540 and D-550: they say no test checks parts that tests of this range now hold, among them what the figure wears and the covered starting clothes. The entries under-claim. The return step has to name the tests.
4. `scripts/mage-materials.mjs:144-155`, `wornOf`: refuses only the character's own layers and names with `start-`. A worn layer named `bend` would be written over `<character>-bend.png` without a word. No present item has such a name (slice 3).
5. `assets/sprite-sources/craftsman/leather-tunic.png`: the spike at the hem of the leather kaftan is one pixel shorter, not gone (slices 7 and 23).
6. `craftsman-hide-shield`: the shield shows 0 to 3 pixels in the dead craftsman's frames 6 to 8, and held straight it stands about 2.5 px ahead of the forearm's axis. Executor 23's report calls the hidden shield a drawing the human chose; I found no such choice, so the request must not say so.
7. `tests/view/worn-coverage.test.mjs`: passes when one character's entry names the other character's pictures. `tests/view/worn-layers.test.mjs` catches that case, so nothing is unguarded.
8. `tests/view/scene-fight-clothes.test.mjs`, `tests/sim/encounter-gear.test.mjs`, `tests/sim/encounter-turns.test.mjs`: each builds the attacked map run again with its own set-up.
9. `src/browser/view/scene-memory.ts`: 793 to 796 lines against the limit of 800. The next change there will have to split it.
10. Names and comments that stopped being true in tests: labels of the removed files (`mage-idle.png` and its like, from `scene-timeline-fixture.mjs`); "death sheet" in `tests/view/scene-timeline*.test.mjs` and `tests/view/scene-picture.test.mjs:1678`; and in `tests/view/scene-timeline-effects.test.mjs` (about line 494) the comment on telling the character apart, cut off from `mageOf` by the inserted `mirroredOf`.
11. `src/browser/tokens.css:132-138`: the comments of `--portrait-*-shift-*` still speak of the shift of the sheet. The `.camp-fire img` rule in `src/browser/styles.css:2199` now serves one picture.
12. Reports of slices 8 and 9: a few movements of their walks stayed unseen with no reason given. Slice 23's walk covers them, so no requirement is left open.

## Out of scope

1. The screen of a map run, card „Wyposażenie" (`src/browser/view/world-area.tsx:158`, `gearEntries` in `gear-lines.ts`, about line 213) says „nic" for a character that wears clothes. The cycle did not change it, but the figure beside it now shows the clothes, so the contradiction is visible. Executor 23 named it. It deserves a task of its own.
2. The badge of „Eksploruj" is cut at the right edge of the scene. It was so before the change.

## Judged and found right

- **Wear during a fight.** I suspected that a piece worn out in the minutes of a fight would leave the figure at the wrong moment. `minuteBeforePick` in `src/browser/sim/run.ts` skips the body step while a fight lasts, so the case cannot arise.
- **Undressed characters.** I laid the layers with the game's own code and compared them with the joined sheets of the base: 34 ready frames, both parts pictures and both bend sheets, 0 differing pixels. This criterion of the task is met.
- **Committed pictures.** Both scripts run again on the head left git clean, so the pictures equal what the materials give.
- **Growth.** 165 files, +3925 lines, of which tests +3060/-329. `scene-figure.ts` 229 to 272, `scene-thing.ts` 182 to 227, `scene-turn-looks.ts` 222 to 262, `scene-pictures.ts` 212 to 242, `scene-timeline.ts` 731 to 736, `scene-picture.ts` 334 to 342, `stage-things.ts` 404 to 407. New: `standing-strip.ts` 115, `worn-things.ts` 110, `worn-layers.ts` 84, `standing-figure.ts` 73. No function or file stands over a threshold. I found no code without a user.
- **Tests of invariants the range changes, for the request to name:** scene-picture-coverage (new `worn-coverage.test.mjs`, a comment in `fight-coverage.test.mjs`); loop2-container-sprites (`scene-picture.test.mjs`, now with the bend sheets and every layer file); sprite-credits (`icons.test.mjs`, `PACK_OF_SPRITE`). None is weakened.

## Mutation run (D-94)

StrykerJS on the whole changed simulation functions: `combat.ts` 420-425, 434-481, 497-571; `run.ts` 705-820; `game.ts` 657-680, 707-789; `run-readouts.ts` 146-164. There are 269 mutants.

- With the configured list of test files the first test run alone took 6 min 23 s, and no result had come 16 minutes after the start. I stopped it. **That run is not finished.**
- With 13 test files of fights and map runs: 245 killed or timed out, 24 left. A second run, with a wider list of test files, went over the statements that hold those 24 (102 mutants): 91 killed, 11 left. It leaves out the acceptance and saved-game files.

No survivor stands on a line the range changed:

| Survivor | Judgement |
|---|---|
| `combat.ts:510` `pendingDodge` starts true | equivalent: it is read only with a pending reduction, and whatever sets that sets the flag too |
| `run.ts:778` `attackCooldownStart`, three mutants | equivalent: line 741 has set the same minute when the fight resolved |
| `run.ts:790` `<` to `<=` | not worth a test: differs only where the draw equals the chance exactly |
| `game.ts:662`, the type half of the guard | equivalent: `Number.isInteger` refuses every value that is not a number |
| `game.ts:667`, the text of the error | not worth a test: no requirement sets the wording |
| `game.ts:751-752`, four mutants on when discoveries are collected again | unchanged code; they only make the second collection run more often. I did not prove them equivalent |

## Declined to judge

- The look of the drawings beyond the measurements above: the choice is the human's, and I ran no browser.
- The settlements marked as the day's advisor's answers, not yet confirmed by the human. The request has to put them before him.

## Parts neither checked nor named

none

## Checks

Those in a working copy ran on the head commit.

| Command or method | Result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, **2 warnings** (Important 1) |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0 |
| `python -B .the-way/task-cycle/change_file_sizes.py 8f9d9abf 826de63a` | exit 0 |
| `npm run build` | exit 0 |
| `npm run typecheck` | exit 0 |
| `node --test --test-concurrency=2` on every changed `*.test.mjs` | exit 0, 957 passed, 0 failed |
| ESLint and `prettier --check` on the changed code files | exit 0, exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold in 972 files |
| `test_function_and_file_size.py` | OK, 2 tests |
| `test_node_script_rules.py` | OK, 2 tests, 1 expected failure |
| `test_browser_view_token_values.py` | OK, 4 tests |
| `test_scene_art_sheet_frames.py` | OK, 9 tests. A first try by module name failed to import; the run through `discover` is the valid one |
| `node scripts/mage-sprites.mjs`, `node scripts/craftsman-sprites.mjs`, then `git status` | clean |
| `cmp` of the two copies of the skill | equal |
| Own script, undressed characters against the base | 0 differing pixels |
| StrykerJS, narrowed lists | finished, 1 min 11 s and 6 min 15 s; above |

Not run:

- `npm test` whole: the instructions leave it to CI on the pull request.
- A walk in a browser: I relied on the walks of the slices, slice 23's above all.
- **The `progression` measurement of balance:** the plan leaves the quick one on every map to the orchestrator. It is still due before the merge.

## Checks longer than 15 minutes

StrykerJS with the configured list of test files, stopped after 16 minutes with no mutant reported. It has the switch `--concurrency`, and I gave it 2. The time goes into running every simulation test file for the mutants; a list narrowed to the files that reach the changed functions took 1 to 6 minutes.

## Reaches beyond the dispatch

Text of the-way's method files, foundation entries and guidelines, for this review's own selection. Nothing else.

## Working copies

- `.runs/review-whole/`: a detached worktree `wt` of the head with a link to the reviewed worktree's `node_modules`, logs, index files and the base sheets. Removed: the link first, then the worktree, `git worktree prune`, and the directory. The reviewed worktree's `node_modules` still has its 274 entries, and its `git status` is clean.
- Two slips. Before the second mutation run I removed the tool's own temporary directory in that copy by a relative path, not the full one. And my comparison script stood for some minutes in this `reports` directory before I moved it to the working directory; it is gone.

## Unread material

Of the index of my selection (86 decisions listed in full, 456 by heading) I read 23 decisions whole, and opened D-94, D-554 and D-601 besides.

- Decisions that bear on the change and stayed unread: none known. The end of D-425's *Rejected* I saw only later, in an extract.
- `guidelines/testing.md`: read lines 1 to 156, "Mutation testing", and the sections on document imitations and the gate; not the rest.
- `guidelines/styleguide-browser-view.md`: only what the range changes.
- `foundations/glossary.md`: only the entries archetype and gear.
- `foundations/part_map.md`: only the entries of the touched parts.
- The guidelines for agent workflow and Python: not read.
- Executor report 9: all but its last lines.
- Reports of executors 3 and 21 and of the fix of slice 21: not read, since the handoff does not name them.

## Searches not found or unclear

- No record of a human choosing the hidden shield of the dead craftsman (Minor 6).
