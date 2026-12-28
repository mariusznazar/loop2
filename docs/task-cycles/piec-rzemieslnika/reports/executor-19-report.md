# Report: executor of slice 19

**Status:** done with concerns

## Concerns

1. The furnace is not among the pictures the scene loads at this point of the branch: `src/browser/view/scene-pictures.ts` does not name `SCENE_FURNACE` (slice 20 has that file in its *Change*). So `tests/view/scene-pictures.test.mjs` holds only `held-sword`; a `furnace` entry there would fail today. When slice 20 adds `furnace.png` to the common set, the list `COMMON` of that test (`tests/view/scene-pictures.test.mjs`, lines 12-44) needs `"furnace"` too. Slice 20's *Checks* run that test, but its *Change* does not list it.
2. The skill of the scene's art still says that a new weapon goes into `held-weapons.png`, which is not how the sword was added (see "Other places").

## Files and commits

Commit `749a5af2` `test: :white_check_mark: hold the sword and the furnace in the tests that list the drawings`

| File | Added | Removed |
|---|---|---|
| `src/browser/view/standing-figure.tsx` (comment only) | 1 | 1 |
| `tests/view/drawings-list.test.mjs` | 22 | 1 |
| `tests/view/drawings-page.test.mjs` | 8 | 0 |
| `tests/view/icons.test.mjs` | 2 | 0 |
| `tests/view/scene-pictures.test.mjs` | 1 | 0 |
| `tests/view/standing-figure.test.mjs` | 19 | 2 |

New checks beside the updated lists:
- drawings list: the furnace group „piec” has the rows „zimny” and „płonie”, frames 0 and 1 of `furnace.png` at (283, 132);
- drawings page: the choice „miecz” draws the figure from `held-sword.png`, not from `held-weapons.png`;
- standing figure: the sword is drawn from its own picture, once in each of the four frames.

## Checks

On the base (6d83778d, run in the worktree before any edit), each exit 1:

| Command | Failed |
|---|---|
| `npm test -- tests/view/drawings-list.test.mjs` | 4 of 34 |
| `npm test -- tests/view/drawings-page.test.mjs` | 1 of 13 |
| `npm test -- tests/view/scene-pictures.test.mjs` | 2 of 14 |
| `npm test -- tests/view/standing-figure.test.mjs` | 3 of 8 |
| `npm test -- tests/view/icons.test.mjs` | 2 of 58 |

All twelve failures are the ones slices 7, 17 and 18 announced as left for this slice.

After the change:
- the five commands above: exit 0 (35, 13, 14, 8, 58 passed, 0 failed);
- `drawings-list` and `standing-figure` run again after `prettier --write` on them: exit 0;
- `npx eslint` on the six files: exit 0; `npx prettier --check` on the six files: exit 0 (first run exit 1 for `drawings-list` and `standing-figure`, then formatted).

- `python -B .the-way/elements/common/foundation_check.py` (the new test carries a `decision:` line, the D-600 sentence its neighbours quote): exit 0, 0 errors.

Not run: the full suite (the cycle's run) and `tests/quality`.

## Own-work check

Requirement most likely not met: "the tests of the pictures the scene loads hold `furnace.png`". Check: search for `SCENE_FURNACE` and `furnace.png` in `src/`. Result: only `sim/data/scene.ts` and `drawings/drawings-list.ts` name them, not `view/scene-pictures.ts`. See concern 1.

The new furnace test was not written before the code (slice 18 made it), so it was seen failing once by swapping the two labels in `FURNACE_LABELS`: `npm test -- tests/view/drawings-list.test.mjs` exit 1, only that test failing; code restored with `git checkout`, same command exit 0.

## Walk

The slice alters no behaviour a user sees: tests and one comment.

## Other places that state what changed

Searched: phrases "share one/a file or sheet", "weapons share" (over tracked files without `.the-way` and `assets`), and `held-weapons`, `held-sword` in both copies of the scene-art skill.

- `src/browser/sim/data/held-things.ts:3` — already says the sword has its own file; unchanged.
- `tests/view/drawings-list.test.mjs:296` — about the club in the shared sheet; still true; unchanged.
- Named only, outside *Change*: `.claude/skills/loop2-scene-art/SKILL.md:426-429` and `.agents/skills/loop2-scene-art/SKILL.md:426-429`, section "A weapon": says a weapon's drawings are two cells of `held-weapons.png`. The plan's slice 35 covers the sword's own file there.

No code was taken over.

## Reaches beyond the dispatch

- `docs/task-cycles/piec-rzemieslnika/plan.md`: search for `SCENE_PICTURES`, `SCENE_FURNACE`, `furnace.png`, `scene-pictures` and the slice headings, which printed the lines of slices 7, 17, 18, 19, 20, 27 and 35 among others; to learn which slice loads the furnace into the scene.
- `foundations/decisions.md`, D-425, and `tests/quality/eslint-size-rules.mjs` (search): whether the two long test files are over a size limit (the file limit is off under `tests/`).
- `src/browser/drawings/drawings-list.ts`, `src/browser/view/scene-pictures.ts`, `src/browser/view/standing-strip.ts`, `src/browser/sim/data/held-things.ts`, parts of `ready-hands.ts` and `scene-props.test.mjs`: the code the tests hold.

## Working copies

`.runs/executor-19/` held the edit script and test logs; removed. No worktree or clone made.

## Unread material

`tests/view/icons.test.mjs` was read from line 690 to the end, not whole (the range the section names, and the part I changed); `drawings-list.test.mjs`, `drawings-page.test.mjs`, `scene-pictures.test.mjs`, `standing-figure.test.mjs` and `standing-figure.tsx` were read whole. Of `foundations/part_map.md`, lines 1-36.

## Searches not found or unclear

None.
