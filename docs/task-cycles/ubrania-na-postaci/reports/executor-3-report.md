# Report: executor of slice 3

**Status:** done

## Commit and files

`66084764` feat: :sparkles: write the layers of the figures as files of their own (branch `task/ubrania-na-postaci`, not pushed).

- `scripts/mage-sprites.mjs` +54 -28; `scripts/craftsman-sprites.mjs` +13 -11
- `tests/mage-sprites.test.mjs` +69 -32; `tests/craftsman-sprites.test.mjs` +27 -20; `tests/view/icons.test.mjs` +21 -1
- `README.md` +2 -2 (long lines)
- 20 new pictures, `assets/sprites/{mage,craftsman}-{body,start-head,start-torso,start-legs,fiber-tunic}[-parts].png`
- `mage-bend.png` and `craftsman-bend.png` were written again and did not change. The eight old files stay.

`joinParts` (a list of layers) was folded into `joinLayerParts`, its only remaining caller. `makePictures` and `makeSprites` now return `{ written, obsolete }`, and the new export `reportOf` gives the printed lines to both commands. A command prints `obsolete <path>: remove it` and exits 0.

## Comparison with the finished files of 8f9d9abf (for the request)

The undressed figure laid from the committed layer files (body, start-legs, start-torso, start-head; depth over depth for frames, cell over cell for parts) differs in 0 visible pixels from all eight files:

| Character | idle | run | death | parts |
|---|---|---|---|---|
| mage | 4 frames, 0 | 6 frames, 0 | 6 frames, 0 | 1056x48, 0 |
| craftsman | 4 frames, 0 | 6 frames, 0 | 8 frames, 0 | 1056x48, 0 |

Script: `reports/executor-3-compare.mjs`. It was run as `node .runs/executor-3/compare.mjs` from the worktree root, with `.runs/executor-3/base-<character>-<kind>.png` taken by `git show 8f9d9abf:assets/sprites/<character>-<kind>.png`; its import path assumes that location. Colours of clear pixels are not compared.

## Checks

Failing first, before the change of the scripts:
- `npm test -- tests/mage-sprites.test.mjs` exit 1, 4 of 48 failed (worn-layer pixel leaving the frame; command writes the layer pictures; names the obsolete file; committed pictures)
- `npm test -- tests/craftsman-sprites.test.mjs` exit 1, 2 of 7 failed (command writes the layer pictures; committed pictures)

After:
- `npm test -- tests/mage-sprites.test.mjs` exit 0, 48 pass (run again after a Prettier rewrite of that file, same result)
- `npm test -- tests/craftsman-sprites.test.mjs` exit 0, 7 pass
- `npm test -- tests/view/icons.test.mjs` exit 0, 52 pass
- `npm test -- tests/invariants/test_sprite_file_content.py` exit 0, 6 tests
- `npm test -- tests/invariants/test_node_script_rules.py` exit 0, 2 tests, 1 expected failure. Because the invariant stands as violated, I also ran both scripts directly: unknown argument exit 2 with a `usage:` line, import exit 0 with no output.
- `python -B .the-way/elements/common/foundation_check.py` exit 0, 0 errors (after `git add`)
- `eslint` on the five changed `.mjs` files exit 0. `prettier --check` on them and `README.md` warned on `tests/mage-sprites.test.mjs` only; fixed with `--write`.

Not run: the full gate and `tests/quality` (limits of this computer; CI).

## Own-work check

- Requirement most at risk: "write nothing unless everything joins", since a worn layer is now joined apart from the starting figure and an implementation writing as it goes would leave files behind. Check: the new case `a worn layer's pixel that would leave the frame`, which only the tunic's joining can see. Red before, green after, with no file written.
- Second: the undressed figure equals the base files (table above).

Walk: none. The slice's section says nothing a user sees changes; only the developer commands' output differs.

## Other places that state what changed

Searched: `mage-sprites|craftsman-sprites`, `(mage|craftsman)-(idle|run|bend|death|parts|*)`, `kaftan`, `PACK_OF_SPRITE`, `finished sheet/file`, `gotowy arkusz/plik`, `in its/his starting clothes`, over the tracked sources outside `.the-way`.

Changed: the headers of both scripts, `README.md` (list of sprite files and section "The mage made of parts"), `PACK_OF_SPRITE`.

Named only, outside my *Change*:
- `.claude/skills/loop2-scene-art/SKILL.md:189-202` and its twin `.agents/skills/loop2-scene-art/SKILL.md`: "The same run makes `assets/sprites/mage-parts.png` or `craftsman-parts.png`" is now false, and the steps do not say that a layer file is made or that an obsolete one is named.
- `src/browser/sim/data/scene.ts:84-86`: "sheets ... joined from their parts by" the two scripts; true now of the bend sheets only.
- `src/browser/sim/data/figures.ts:85` (mage, and the craftsman's block below it): the comment on the part cells speaks of the script that makes `*-parts.png`, which no longer does.
- `guidelines/styleguide-browser-view.md:1646-1655`: "arkusze składa z nich `node scripts/mage-sprites.mjs`" (and the craftsman's) is true now of the bend sheet and the layer files only.
- `.claude/skills/loop2-scene-art/SKILL.md:122` measures `mage-idle.png`, which Slice 21 removes.

Until the game draws the layers (and Slice 21 removes the eight files), no test compares those eight files with the materials' script output. `tests/mage-sprites.test.mjs` still compares `*-parts.png` with `body.png` plus `start.png` (the case on the figure in the game's data).

Code taken over: none.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md` (the method names it for a slice).
- `tests/view/icons.test.mjs` around `PACK_OF_SPRITE` and `originsInReadme` (to learn the form `README.md` must take).

## Working copies

`.runs/executor-3/` (edit scripts, test logs, base pictures, compare script) under the worktree: removed. The compare script is kept beside this report.

## Unread material

- `guidelines/coding.md`, `guidelines/coding-node-script.md`: read whole.
- `guidelines/testing.md`: lines 1-157, 213-214 and 284-468 as named; the table of Trust boundaries in that extract came out partly outside those ranges.
- `foundations/part_map.md`, `foundations/invariants.md`, `foundations/decisions.md`: the named ranges.
- `spec.md:37-65` and `192-196` were read inside a wider extract (`30-200`).
- `scripts/mage-materials.mjs`: whole.

## Searches not found or unclear

none

## Choices

- Obsolete means any `<character>-*.png` (any case of the ending) directly in `assets/sprites/` that the run did not make. Rejected: a fixed list of the four old names, which would not name the file of a removed item. Cost if wrong: a hand-made `mage-*.png` there would be named (never deleted).
- `README.md` says the eight old files are named as obsolete but stay while the game draws them, against the plain rule "remove what is reported". Slice 21 should drop that sentence with the files.
- The old test expectations (sheets of idle, run, death and the joined parts) were replaced by layer expectations because D-539 and the slice change what the commands write.
