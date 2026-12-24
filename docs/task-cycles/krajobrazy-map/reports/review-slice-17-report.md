PASS 771f0e7173a40325b4b2b6f7c50fb34b484891e9

# Review of slice 17, the pack's ground and the clearcut

Range f9ae2102..771f0e71, one commit, 30 files. No blocking finding, 2 Minor, 0 out of scope. No invariant test is changed, no screenshot is committed, no reserved choice is taken.

## Findings

### Critical, Important

None.

### Minor

1. **The heap of bones reads as a pile of pale sticks or planks.** `assets/sprites/pack-bones.png`, placed in `src/browser/sim/data/landscape-pack.ts` (`packGround1` x 222, `packGround2` x 110, `packGround3` x 216, all on line 112). The knobs at the ends of the bones are one or two pixels high, so in the evening light of „Las — wataha” the long straight pieces look like cut wood. Task point 6 asks that nothing look like a prop to gather. It does not block: the heap is about twice as wide as the sticks, ivory and not brown, without the sticks' outlined bundle shape, and lies behind the row of props, with the ribs and the skull near by to explain it. Larger knobs would settle it. Evidence: the author's shot `slice-17-pack-and-clearcut.png`, `preview.mjs --scene <shot> --crop 380,170,200,110 --scale 5`.
2. **On „Las — wyręb” the straw-yellow fibre stands before the yellow cut faces of the stack.** `src/browser/sim/data/landscape-clearcut.ts`, `clearcut1`, the stack at x 52, line 117; the fibre takes columns 17 to 34, top line 104. The upper third of the fibre meets the lowest row of logs in nearly the same hue. The notes of the first merge ask to choose what stands behind so that the fibre shows. It does not block: the dark outline keeps the prop readable, and its lower two thirds stand on snow. Evidence: the same shot, `--crop 0,1090,240,130 --scale 5`.

## What was judged

- **Task and slice.** Boulder, bones, paw tracks and trodden snow on all three maps of the pack; stumps, a lying log, a stack, a gap and a far forest on snow with sawdust on both clearcuts. The log is some 25 px thick with a cut face, the sticks are 13 px high. Large things stand elsewhere in each layout. Names, stills, imports, README and the table of the guideline agree with the slice. No case of a test was changed, as the slice asks.
- **Foundation.** D-622: no size in an element, no exception, plaques in upper halves; D-314: a kind and own layouts; D-271: own drawings, pixels alone; D-415: no wait for the human. The two data files follow the shape of the other kinds.
- **Trust boundary.** All 24 files hold IHDR, IDAT and IEND only, right checksums, nothing after the stream or IEND, alpha 0 or 255, no colour hidden under transparent pixels, 3 to 38 colours, file mode 100644. Crafted variants of one of them are refused (below).
- **Frost.** The author measured the two still pictures only. I measured all five layouts at both scales: outline or fill reaches 3:1 on 100 % of the outer 16 pixels, worst 3.14:1 (`packGround3`). These are file colours, not the lit scene, which is slice 23.
- **Specks over sawdust.** The author left them unseen. By file colours the dark pixel of the pair has 4.59:1 to 8.42:1 against the three tones of sawdust, so nothing suggests they are lost. The lit measure is slice 23.
- **The author's walk and own-work check.** They fit: the weakest place is whether the picture shows what the description names, and the shots show the corrected skull, ribs and feet. Reasons are given for what stayed unchecked.
- **Other places that state what changed.** Search repeated by `landscape-(ravine|deep|edge)`, "drawn so far", "three / four / five kinds": nothing is left false.

## Declined to judge

- The lit contrast of frost, specks and dust on these maps: slice 23.
- The three failing cases of `drawings-page` and `drawings-unit` that the author names: said to be of the base and left to slice 25a; I did not run them.

## Checks

- Exit 0 each, `npm test -- <file>`: `tests/view/scene-landscape.test.mjs`, `tests/view/icons.test.mjs`, `tests/scene-stills.test.mjs`, `tests/sim/map-landscapes.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/view/scene-pictures.test.mjs`, `tests/view/map-landscape.test.mjs`; also `tests/quality/test_function_and_file_size.py` (2 tests, OK).
- `npm run typecheck`: no error shown, exit code not read (piped through `tail`). `npx prettier --check` on `main.ts` and `sim/data/*.ts`: all match. `npx eslint` on the same: exit 0.
- `node scripts/scene-stills.mjs --layout <key> [--equal] <dir>` for the five layouts; the two of the first maps are byte for byte the committed stills.
- The five layouts with props, fire and mage laid on, at both scales, and the author's two published sheets of shots, looked at by eye: places recognised, whole at equal scale, character, wolf and props seen.
- Hostile input: `checkPng` of `scripts/png-check.mjs` takes the 24 files and refuses `pack-boulder.png` with a tEXt chunk, with bytes after IEND, cut short, with a false width, with a flipped bit, and an SVG under the name.
- No check ran longer than 15 minutes.

**Not run:** the full gate (session rule). A browser: I did not repeat the walk, so the phone width at night, the moving character, the plaques in motion and the change from still to scene rest on the author's report. `tests/invariants/test_sprite_file_content.py`: its check was called directly instead.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-622, D-314, D-415, D-271 by identifier; D-322 for the specks and plaques.
- `tests/view/layout-rules.mjs`, `scripts/scene-stills.mjs`, `scripts/png-check.mjs`, `scripts/static-files.mjs`: what the checks hold.
- `src/browser/tokens.css`, `src/browser/view/stage-light.ts`, `maps.ts` by search: colours of frost and specks, side of the light, maps.
- `plan.md` by search for "speck": which slice measures them.
- `reports/executor-16-frost.mjs`, `executor-17-props.mjs`, `executor-17-paint.mjs`, `executor-17-walk.mjs`, `merge-props.mjs`: tools of the author, though not named to me.

## Working copies

`.runs/review-slice-17/` in the worktree: scripts, frames and copies of the published shots. Removed.

## Unread material

`guidelines/styleguide-browser-view.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md`, the `loop2-play` skill and `scene-depth.ts` not read: the change touches no style and no module of the view, and I ran no browser. `guidelines/coding.md`: to the rule of size. `guidelines/testing.md` not read: no test changed.

## Searches not found or unclear

The line ranges of `foundations/decisions.md` in the handoff for D-622, D-314 and D-415 point at other entries; I read the entries by identifier. The handoffs of later slices may carry the same ranges.
