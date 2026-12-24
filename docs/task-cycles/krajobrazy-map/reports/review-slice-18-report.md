PASS 28d3b3e4b1bb1e2e312eff60cf21e329c1337584

Slice 18, range 771f0e71..28d3b3e4. Blocking: 0. Minor: 2. Out of scope: 0.

## Findings

### Critical, Important

None.

### Minor

1. **The far strip of `deadZone2` is lit from the other side.** `src/browser/sim/data/landscape-dead-zone.ts`, layout `deadZone2`, `strips` with `mirrored: true`. The nearer poles of `dead-zone-far.png` carry a lighter column on their right (`executor-18-dead.py`, `far()`, `pole` with width 2), so mirrored they are light on the left, while the slice asks for light from the scene's side and the sibling `landscape-clearcut.ts` draws its far walls twice for that reason. The effect on a player is nearly nil: one column of slightly lighter grey, further paled by haze. The author names the mirroring but not this consequence. Mending: `mirrored: false` with another `x` is not possible for a strip as wide as the frame, so a second strip, or poles of one shade.
2. **A comment claims a little more than the layout gives.** Same file, above `DEAD_ZONE_LAYOUTS`: "so that nobody stands over a gap". In `deadZone1` the broad crack has its far line at 132, and dark pixels of the gap lie on lines 133 to 136 in columns 219 to 248, at the feet of a creature on line 136. In the author's picture of the attack a paw touches the spur. It is a few pixels and does not look wrong; either the crack goes two or three lines nearer or the comment says "over a wide gap". Evidence: `review-slice-18-rules.mjs`, lines `deadZone1 … crack-broad`.

## What was checked against the task and the foundation

- **Trust boundary, `assets/sprites/**`.** All 20 PNGs read by a decoder of my own, not the product's: only IHDR, IDAT, IEND; every checksum right; no byte after IEND, none after the compressed stream, no surplus image data; 8 bit, not interlaced; alpha only 0 or 255; no colour hidden under transparent pixels; sizes equal to those in the data. The check that refuses a crafted file is unchanged, and its test passes on crafted input (a text chunk, a file that is no PNG under `.PNG`, a name with `#`).
- **D-622, D-314.** No fault in any layout, both far scales, no exception needed. The rules do catch faults on these very layouts: a thing moved to line 122, a plaque in the sky and a thing beyond the edge each fail in all four. The three layouts of Martwa strefa differ at a glance; no size at an element; no kind named in the view's code.
- **D-271, D-415.** The painters draw from numbers and noise and read no picture of a pack. No forest picture is in the kinds. Frost: `scene-frost-contrast.test.mjs` holds 3:1 on a ground of any luminance, so the new grounds are covered although their colours were not measured in the game.
- **The descriptions.** Lair: fallen trees, two root plates, a dark hollow under the greater one, snow and dark litter. Martwa strefa: charred trunks, cracks, cracked ash-grey earth; the lightest colour in its files is (192, 185, 178), a warm grey, so no snow. At equal scale all four layouts are whole and recognised (my own stills of the script).
- **Data, names, README.** `dead-zone-*` for the key `deadZone` is a fair reading of "the key wins". README names every new file under the own drawings, which `icons.test.mjs` compares with the data. The search for where a kind is listed, repeated by `landscape-clearcut`, `landscape-pack`, `clearcut-stump`, `clearcutStill`, finds no place left out.
- **The author's walk.** Its two pictures agree with its verdicts: hollow dark in the fog with a paler foot, props, mage, bear and wolf seen, nothing like a prop to gather. No screenshot is among the commits. No test was added or changed, no invariant test changed. No reserved choice is taken.
- **Own-work check.** It fits the weakest place (what stands over what); finding 2 is what it left.

## Declined to judge

None.

## Checks

| Check | Exit | Result |
|---|---|---|
| `npm test -- tests/view/scene-landscape.test.mjs` | 0 | 26 pass |
| `npm test -- tests/view/icons.test.mjs` | 0 | 53 pass |
| `npm test -- tests/scene-stills.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/map-landscapes.test.mjs` | 0 | 7 pass |
| `npm test -- tests/view/drawings-list.test.mjs` | 0 | 25 pass |
| `npm test -- tests/view/scene-pictures.test.mjs` | 0 | 13 pass |
| `npm test -- tests/view/map-landscape.test.mjs` | 0 | 6 pass |
| `npm test -- tests/view/scene-frost-contrast.test.mjs` | 0 | 3 pass |
| `npm test -- tests/invariants/test_sprite_file_content.py` | 0 | 6 pass |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 pass |
| `npm run typecheck`; `npx eslint` and `npx prettier --check` on `main.ts` and `sim/data` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `python -I review-slice-18-png.py <root>` | 0 | as above |
| `node review-slice-18-rules.mjs` (written to stand two directories under the root) | 0 | as above |
| `scene-stills.mjs --layout <key>`, with and without `--equal`, four layouts | 0 | looked at |

Not run: the running game in a browser. I judged the look from the author's two pictures and my stills; the graphics card, the clock and the moment the still gives way are the author's word (that moment it did not film either). That the still shows the first map's layout is held by `scene-stills.test.mjs`. `npm test` whole: CI is the gate. No check ran over 15 minutes.

## Reaches beyond the dispatch

`tests/view/layout-rules.mjs`, `scripts/scene-stills.mjs`, `tests/scene-stills.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/invariants/test_sprite_file_content.py`, for what the checks hold; `landscape-clearcut.ts` (first part), `landscape-words.ts` and `maps.ts` by search, for the form and the maps; `guidelines/coding-content-data.md`, a file the slice changes; the author's painters `executor-18-dead.py` (whole) and `executor-18-lair.py` (its first part), for tracing.

## Working copies

`.runs/review-slice-18/` (two scripts, stills), removed. Kept beside this report: `review-slice-18-rules.mjs`, `review-slice-18-png.py`. The tests rebuilt the ignored `dist/` of the worktree.

## Unread material

`guidelines/coding-browser-module.md` not read (the slice changes no module of the view but three import lines of `main.ts`); `guidelines/styleguide-browser-view.md` only "The screen of a map run"; `guidelines/testing.md` not read (no test changed); `loop2-play/SKILL.md` not read (no browser run); `loop2-scene-art/SKILL.md` lines 1-180, 254-313 and its section on the still pictures, its sections on flashes and who judges not; README by the diff alone.

## Searches not found or unclear

The line range 254-313 of `loop2-scene-art/SKILL.md` in the dispatch no longer holds the section on the still pictures; found by its heading.
