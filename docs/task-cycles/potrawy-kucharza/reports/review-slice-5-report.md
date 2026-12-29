PASS f6a7a4f0a50dbf1679dec2492f929e2831002f65

# Review — slice 5 (1497299fb..f6a7a4f0a)

No blocking finding. One Minor finding, one line declined as outside the slice.

## Findings

### Critical
None.

### Important
None.

### Minor

**M1. The comment over `ITEM_ICONS` no longer describes the list.** `tests/view/icons.test.mjs:257-262`.
The comment gives the order of the list group by group: the resources', the rope's and the club's, the bandage's, "and the catalog's six, then the loot ...". The change puts "zupa jagodowa" and "gorący wywar z mchu" between the second and the third of those six (after "grzyb", before "szczapa"), and the comment does not name the two dishes. A reader who matches the list to the comment counts wrong. The list itself agrees with the data order and the tests pass. Fix: name the two dishes of the cook in the comment. The executor's report names this and left it.

## Declined to judge

- A character that is no cook sees "Ugotuj" and "Ugotuj garnek" enabled once the cook is met, not greyed with "robi to kucharz" (walk case 3, outside this slice; out of scope). The section puts this walk case on slice 5, but the range does not touch it: no skill grows `cookDish` or `cookPot` yet, so `pairOpen` in `src/browser/sim/understanding.ts` opens both (no `cookDish`/`cookPot` in the skills data), and `cookingRefusal` in `src/browser/sim/cooking.ts` asks only the fire and the pieces. The plan's Slice 6 adds the skill and states "others see „robi to kucharz”". For the orchestrator: the plan contradicts itself (Slice 3 says "for now nobody cooks", and Slices 3 and 5 put the walk of the greyed cell before the skill exists). Slice 6's walk has to run this case, and until Slice 6 every character on the branch is offered the cooking.

## What was checked against the change

- The three icon files equal their sources byte for byte after exactly two edits (the one `M0 0h512v512H0z` path removed, the one `#fff` changed to `#f4f4f5`); each source held one of each. Nothing else was added.
- Trust boundary `assets/icons/**`: each new file holds one `svg` and one `path`. Crafted variants of each new file (a `script` element, an `onload` attribute, an outside `url()`, an outside `image href`) are each flagged by the scan of `icon-file-content`, and the unchanged files are clean.
- `icon-credits`: author, page and `CHANGES` of the three entries agree with the environment facts `game-icons-camp-cooking-pot-title`, `game-icons-cauldron-title`, `game-icons-teapot-leaves-title`; the invariant's "Rests on" lists all three; titles in the two tests agree with the facts.
- Tests: the expected lines and credits are written by hand, not computed by the product. The new targets in `tests/view/scene-picture.test.mjs` change no assertion and only give the two cooking actions the target their type needs. No test-only branch in product code.
- No reserved choice, no changed foundation entry, no changed invariant test, no screenshot among the commits.
- Executor's walk: its judgment that the change alters what a user sees agrees with the diff; its cases follow the section and task items 1, 2 and 9; the phone layout is named as unchecked with a reason. The change adds no style and no layout rule. I did not repeat the walk in a browser and did not look at the rendered icons.

## Checks

- `npm run build` and `node --test --test-concurrency=2` on the twelve view files of the section's Checks, through `heavy.py`, in the reviewed worktree (no tracked file changed by it): exit 0, 328 tests, 328 pass, 0 fail; about 40 s. 13.4 GB of memory was free.
- `python -B tests/invariants/test_icon_file_content.py`: exit 0, 2 tests OK.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors.
- `npx prettier --check` on the four changed `.ts`/`.mjs` files: exit 0.
- `npx eslint` on the same four files: exit 0.
- Probe of crafted input (`findings()` of the invariant test applied to mutated copies in memory): each of the 12 variants flagged, the 3 originals clean.
- Byte comparison of the three icons with the sources: equal after the two edits.
- Not run: `npm test` (this computer's rule; CI on the pull request is the gate); the walk in the browser (made by the executor).

## Reaches beyond the dispatch

- `.runs/task-cycles/potrawy-kucharza/plan.md`: a search for the slice headings and "robi to kucharz", with the Goal of Slices 3, 5 and 6 as it printed, to judge walk case 3.
- `src/browser/sim/understanding.ts` (`pairOpen`), `src/browser/sim/cooking.ts`, `src/browser/sim/data/actions.ts` (`cookDish`, `cookPot`): the cause of walk case 3.
- `src/browser/view/credits.ts` and a search for `ICON_SOURCE_COMMIT`: whether its comment about the origin of the files reaches the player; it does not.
- `tests/invariants/test_icon_file_content.py`, a search of `foundations/part_map.md` for the icon boundary: the crafted-input check.
- The three source SVG files in the main checkout's `.runs/project-refinement/kucharz/ic/`, read only, as the section names them.

## Working copies

- `.runs/review-slice-5/` in the worktree (test log and the probe script): removed. No worktree, clone or screenshot was made. The build wrote the product's own ignored output in the worktree.

## Unread material

- `.claude/skills/loop2-play/SKILL.md`, the sections "Start the game", "Operate the game with Playwright CLI", "Compose a game state" and "End the check": not read, since I did not drive the game.
- The guideline files (`coding.md`, `coding-content-data.md`, `testing.md`, `styleguide-browser-view.md`) and `src/browser/AGENTS.md` were read whole.

## Searches not found or unclear

- The comment of `ICON_SOURCE_COMMIT` in `src/browser/view/credits.ts:19` says every icon file outside a named list was copied from that commit of the game-icons repository. Whether the three new files (and the earlier later additions in `icon-credits.ts`) come from that commit or from the icons' pages is not stated anywhere I read; the constant is not shown to a player. Not graded.
- Where the greyed "Ugotuj" is to be walked: see Declined to judge.
