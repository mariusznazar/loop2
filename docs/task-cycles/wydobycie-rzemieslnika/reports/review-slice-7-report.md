PASS a15d4fec979a92559938d062d91589188e26962e

# Review of slice 7, range 5bbf2165..a15d4fec

No blocking finding. One Minor finding, none out of scope.

## Findings

### Critical

none

### Important

none

### Minor

1. **`foundations/decisions.md`, D-622 *Verification* (line 14640): the sentence about the eighth place is no longer true.**
   - What: it says that no invariant and no test checks "that each layout leaves room for an eighth prop, that of the ore".
   - Why it matters: at the head, `tests/view/scene-landscape.test.mjs` asserts eight places (`placesLeft([])` is 8, columns 59 to 75 are the ore's) and runs every layout against the room through `tests/view/layout-rules.mjs`, which takes its places from `SCENE_PROPS`. A reader of the entry would take the part for unguarded.
   - Evidence: `npm test -- tests/view/scene-landscape.test.mjs`, 27 pass; the diff of that file in the range.
   - Grade: Minor. The range neither writes nor changes D-622, and the code does what the entry requires. The entry was written by the foundation step of this task (commit 71b825e3), before the tests counted eight, so the return step is the place to correct it.

## Claims of the executor's report that I verified

- `assets/sprites/ore.png` and variants `A` and `B` are each 17 x 13, chunks IHDR, IDAT and IEND only, CRCs right, no trailing bytes.
- Against `stones.png`, each of the three differs in exactly 22 pixels, all in the veins; no alpha differs, so the silhouette and hence the room the prop takes are the same. Alpha is 0 or 255 only.
- Looked at at 12 times the size: the boulders of `stones.png` with veins of rust orange (stand-in), copper green (A) and gold (B), told apart at a glance.
- The drawings build takes the variants: `dist/drawings/variants.json` holds `things/ore/A` and `things/ore/B`, one `picture` part each, 17 x 13.
- The changes outside *Change* (`tests/view/icons.test.mjs`, `tests/view/scene-pictures.test.mjs`) add `ore.png` to two written-out lists. Neither weakens a check.
- The 13 failures of `icons.test.mjs` are all in the credits section; the case that assigns each sprite its origin and compares `README.md` passes. I did not run the file on the base.
- No layout moved and `ROOM_EXCEPTIONS` was not touched by the range.
- The changed counts in `scene-landscape.test.mjs` follow D-622's eight; the new assertions `[ [53, 58]]` gives 8 and `[ [75, 75]]` gives 7 hold the columns of the eighth place from both sides.
- Trust boundary `assets/sprites/**` and `assets/sprite-variants/**`: the range adds data files only and changes no check or reader. The refusal test `sprite-file-content`, which plants crafted files in both folders, passes.
- Walk: the judgment that only the drawings page changes what a person sees agrees with the change (no map holds ore yet). Its cases follow the slice's goal; the unchecked cases carry reasons.
- No reserved choice is taken. No screenshot file is among the commits.

## Declined to judge

- The rock with ore on a map in the game: the plan gives that walk to slice 20.
- Which vein colour is the best: the human's choice (task, *Pictures*; D-601).
- "room for seven props" in `.claude/skills/loop2-scene-art/SKILL.md:564` and `.agents/skills/loop2-scene-art/SKILL.md:564`: the plan's slice 33 changes exactly this.
- The 13 credit failures of `tests/view/icons.test.mjs`: announced until slice 21.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-props.test.mjs` | 0 | 9 pass |
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 27 pass |
| `npm test -- tests/view/scene-fight-places.test.mjs` | 0 | 3 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 | 14 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | read from the summary | 32 pass, 0 fail |
| `npm test -- tests/view/icons.test.mjs` | 1 | 39 pass, 13 fail, credits section only |
| `npm test -- tests/invariants/test_sprite_file_content.py`, first run, through the queue | non-zero (FAILED) | 6 tests, 1 failure: subcase `loop2-probe/upper.PNG` of `..._refuses_a_picture_of_its_own_...` ran past its 300 s limit in `npm run drawings -- --build-only`; 328 s for the file |
| the same, second run, through the queue | 0 (OK) | 6 pass in 27 s |
| `npm run drawings -- --build-only` | 0 | built |
| `npm run typecheck` | 0 | |
| `npx prettier --check` and `npx eslint` on the five changed JS/TS files | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; one note on `trip-plan-progress`, not of this slice |

- The first run of the invariant test: the cause of the hang was not established. The same file passed in 27 s on the same code, the subcase plants a crafted file under `src/browser/drawings/`, which the range does not touch. I did not add it to `tests/flaky-tests.md` (read-only review); the orchestrator should weigh an entry there (D-432) if it happens again.
- Not run: `npm run drawings` without `--build-only` (it opens the human's browser), a look at the served page in a browser (I viewed the pictures themselves and the built index), the full gate and `tests/quality`.
- The commits' executor screenshot address was not opened.

## Reaches beyond the dispatch

- The plan, lines on slice 33, D-622 and the foundation entries table: to see whether the stale skill text and *Verification* sentence are planned.
- `git log -L` and `git show 71b825e3` on D-622: who wrote its *Verification*.
- `tests/view/png-pixels.mjs` (head of `decodePng`): for the pixel comparison.
- `tests/invariants/test_sprite_file_content.py`, whole: the refusal test of the trust boundary.
- `.the-way/task-cycle/record_template.md` and `skill/`, a search for the return step.

## Working copies

`.runs/review-slice-7/` of the worktree held the pixel script, its sheet picture and the logs; removed. No worktree or clone was made. `dist/` holds the product's own build output. The invariant test makes and removes its own copies of the tree.

## Unread material

The passages of task, spec and plan beyond the slice's section and the *Pictures* passage (the spec was only searched by word). `foundations/part_map.md:3-35` was not read. Every guideline file the slice names was read whole (`coding.md`, `coding-content-data.md`, `testing.md`, `styleguide-browser-view.md`), and `src/browser/AGENTS.md`; most of them after the checks.

## Searches not found or unclear

none
