PASS 39e0220d0a69f9312f1a3d3cfddcf05b92c95629

# Review of slice 23 — a held thing can have variants on the drawings page

Range 6aa0e9ec..39e0220d. No blocking finding, 3 Minor, 0 out of scope.

The worktree's HEAD is 4e64ef27, one commit after the range (`git diff --stat 39e0220d 4e64ef27`: `tests/view/icons.test.mjs` alone, 2 lines), as the handoff explains. The checks below ran at 4e64ef27.

## Findings

### Critical
none

### Important
none

### Minor

**M1. The scene-art skill still says a variant's folder is named by the data key, and leaves out held things.**
- Place: `.claude/skills/loop2-scene-art/SKILL.md:478-487` and the same lines of `.agents/skills/loop2-scene-art/SKILL.md`.
- What is wrong: `<identifier>` is "the key the game's data use" (campfire, dust, prop, character, creature, kind of place), and `picture.png` is "for a prop or the dust". Since this slice a held thing is filed by its picture's file name (`held-pickaxe`), not by its data key (`pickaxe`), and has `picture.png` with the frames of the game's picture.
- Why it matters: `AGENTS.md` makes an agent read this skill before it adds a picture. Following it, the agent makes `things/pickaxe/`, and `npm run drawings` refuses it. The failure is loud and the README is correct, hence Minor.
- Note for the orchestrator: the executor named the place and, being a slice, rightly did not change it. Slice 30 edits both copies, but its goal ends "No other sentence changes" after the eighth prop and the free layouts, so as planned nothing corrects this. It needs to be sent somewhere (WAY-420).

**M2. A row of a thing that is no item is labelled with its English identifier.**
- Place: `src/browser/drawings/clip-rows.ts`, `heldRows`: `label: item?.name ?? id`.
- What is wrong: a variant of a picture of `DOING_THINGS`, such as `things/held-hammer/A`, gives a row in the group „broń” labelled `hammer`. `ITEMS` has no such item.
- Why it matters: the human chooses on this Polish page and would see `hammer`, `dowsingRod` and the like under „broń”. No such variant exists today. The test "a variant of a held picture stands beside..." asserts the cell labels of the `hammer` row, not the row's label.

**M3. A held variant with only one drawing is accepted and cut in half.**
- Place: `scripts/drawing-variants.mjs`, `readFiles`: with `fixed` = 2, only `width % count` is checked.
- What is wrong: a 20 x 20 `picture.png` for `held-pickaxe` (one drawing where the game's picture has two of 20 x 20) is read as two frames of 10 x 20.
- Why it matters: the page shows two halves and no refusal. The human would see it, and nothing reaches the game, hence Minor. The reader is given the frame count alone, not the frame size.
- Evidence: `reports/review-slice-23-probe.mjs`, run from the worktree root; output `width: 10, height: 20, frames: 2`.

## What was verified
- A held variant is read with the picture's frames; other frame counts, `null`, `"2"`, 0 and 2.5 are refused. Unknown folders are refused by name, including `__proto__`, `constructor`, `toString` and `held-pickaxe.png`.
- Trust boundary `assets/sprite-variants/**`: a held variant PNG with bytes after IEND and a file that is no PNG are both refused by name. The address is built from the known key, the checked label and the known part.
- Variant `B`: 40 x 20, two frames, differs in shape from the game's drawing, and both drawings are opaque at the game's grips (9,3) and (5,5). The game's `held-pickaxe.png` is not in the range.
- The corrected `dressOf` comment agrees with the code (`WEAPON_THINGS[wielded]`).
- The new tests take their expected values from the written inputs. The added „kilof” label follows from the requirement, so it is not a weakened assertion.
- The executor's walk: behaviour a user sees does change. One statement is wrong: on the phone `B` does not wrap below `obecny`. It stands to its side in the row, which scrolls in itself (row 656 px wide in 326 px; both cells at the same y; the page does not scroll). The styleguide allows this for the drawings page alone, so the product is correct. A request that repeats the statement should be corrected.

## Declined to judge
- "In the same cell of the group" (plan): read by the executor as a labelled cell beside `obecny` in one row. It matches how every variant of the page stands, so I did not treat it as a miss.
- „kilof” standing in a group labelled „broń” although it is no weapon (D-540): the group's label predates the slice, and the plan asks for the pickaxe's drawing in that group.
- Firefox and Edge: not looked at.

## Checks
- `python .runs/heavy/heavy.py --free 10 -- node --test --test-concurrency=6` on `tests/drawing-variants.test.mjs`, `tests/view/drawings-list.test.mjs`, `drawings-page`, `drawings-unit`, `drawings-motion`, `tests/drawings-server.test.mjs`: exit 0, 121 pass. About 16 GB free before it; no memory or time failure.
- `npm test -- tests/invariants/test_sprite_file_content.py`: exit 0, 6 tests.
- Through `heavy.py`, one file each, `python -B scripts/test.py`: `tests/quality/test_function_and_file_size.py` exit 0 (2); `tests/invariants/test_application_build_drawings.py` exit 0 (14); `tests/invariants/test_node_script_rules.py` exit 0 (2, one expected failure). My first attempt gave all three files to one call and exited 2 (the gate takes one file).
- `npm run drawings -- --build-only`: exit 0; `dist/drawings/sprite-variants/things/held-pickaxe/B/picture.png` is there.
- `npx eslint` on the seven changed code files: exit 0. `npx prettier --check scripts src/browser` and the two tests: clean.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `.the-way` HEAD equals the pinned gitlink (41f4444b).
- Look at the built page, headless Chromium (playwright-core), one browser at a time: at 1280 x 720 the row „kilof” shows `obecny` and `B` in both sizes, no console error, no sideways scroll; at 360 px with touch no console error, no sideways scroll of the page, and `B` in the row's own scroll (measured, not seen on the screenshot).
- Probes of the reader on prepared folders: results above.
- Not run: the full gate (the cycle's).
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch
- `scripts/drawings.mjs`, whole diff and the build part: in the range, and where `held` is passed.
- `src/browser/sim/data/things-doings.ts`, the `mainHand` rows of `items.ts`, `WIELDING_SLOT`, `worn-layers.ts` around `dressOf`: which things get a row.
- `drawings-list.ts`, `variantsOf` and `weaponsOf`: callers.
- `.claude/skills/loop2-scene-art/SKILL.md:465-520` and a search of its `.agents` copy; `.the-way/task-cycle/change/SKILL.md` section 1; the plan's lines naming that skill: M1.
- The executor's report, as the handoff gives.

## Working copies
`.runs/review-slice-23/` in the task's worktree (probe scripts, temporary variant folders, two screenshots, a log): removed. No worktree and no `node_modules` made. `dist/drawings/` is left as the product's own build output. Kept: `reports/review-slice-23-probe.mjs`; it makes `.runs/probe-held-*` while it runs and removes it.

## Unread material
none

## Searches not found or unclear
- The plan's "in the same cell" is unclear (see Declined to judge).
