# Executor report: slice 18 — the furnace has its picture and its place on the scene

- **Status:** done with concerns (see "Concerns")
- **Commit:** 6d83778d8280e8c4f29273857444ede47633ac28 (base cf415d2c)

## Files changed (added/removed)

- `assets/sprites/furnace.png` — new, 68 x 36, two frames (cold, burning), alpha 0 or 255 only
- `src/browser/sim/data/scene.ts` +13/-0 — `SCENE_FURNACE`: picture 34 x 36 with 2 frames, place x 283, line 132, `mageAt` 240, `mageFaces` right
- `src/browser/drawings/drawings-list.ts` +~41/-1 — group "piec" with rows "zimny" and "płonie", after the campfire
- `src/browser/drawings/clip-rows.ts` — `clipCell` exported (prettier reflowed the line); **outside my Change**
- `tests/view/layout-rules.mjs` +~29/-1 — rule 8, the place of the furnace
- `tests/view/scene-props.test.mjs` +74/-1 — four tests
- `README.md` +1/-1 — origin of the picture
- `guidelines/styleguide-browser-view.md` +1/-0 — the layout of a map with a furnace keeps the place clear

## Checks

- Failing run first: `npm test -- tests/view/scene-props.test.mjs` with `SCENE_FURNACE.place` at the campfire's x (124) and no rule 8: exit non-zero, 11 pass, 2 fail ("the furnace over fire"; the layout probe found no fault).
- `npm test -- tests/view/scene-props.test.mjs` — exit 0, 13 pass
- `npm test -- tests/view/scene-landscape.test.mjs` — exit 0, 27 pass
- `npm test -- tests/view/scene-fight-places.test.mjs` — exit 0, 3 pass
- `npm test -- tests/invariants/test_sprite_file_content.py` — exit 0, 6 tests
- `python -B -m unittest tests.invariants.test_sprite_file_content` (the plan's form) — FAILED, `ModuleNotFoundError: loop2_invariant_support`. A mismatch of the plan's command, not of the code; the line above is the same test run the repository's way.
- `npm run drawings -- --build-only` — exit 0. The plain `npm run drawings` of the plan was not run: it serves until stopped and opens the human's browser. The built page was looked at instead in headless Chromium (1280 x 720): both frames stand under "piec", no page error.
- `npm run typecheck` exit 0; `npx prettier --check src/browser tests/view` exit 0; `npx eslint` on the changed directories and files exit 0; `node tests/quality/eslint-size-rules.mjs` 0 over a threshold; `python -B .the-way/elements/common/foundation_check.py` 0 errors (1 error on the first run, a quotation in my test, fixed).
- Prettier first failed on `clip-rows.ts` (exit 1), fixed with `--write`, passed after.
- Not run: the full gate, `tests/quality`; no walk (the walk is slice 27; the game's scene does not change in this slice).

### Tests left failing (for slice 19)

- `tests/view/drawings-list.test.mjs` — 4 of 34. The messages seen are about the sword (slice 17): „miecz”, `held-sword.png`.
- `tests/view/icons.test.mjs` — 2 of 58 (files with no pack assignment).
- `tests/view/drawings-page.test.mjs` — 1 of 13, **not named by the plan's section**: the list of weapons now holds „miecz” (slice 17, `drawings-page.test.mjs:559`). Slice 19 or 33 has to take it.
- `drawings-motion` and `drawings-unit` pass.

## Own-work check

The requirement most likely unmet: "near enough for a figure to work at it" without hiding the furnace. Checked by the test "a character at the furnace reaches it and is whole in the frame" and by a composite of `slope-scene.png`, the burning frame at its place and the standing craftsman at `mageAt` 240, looked at 4x: he stands just left of the furnace, which shows whole. The working movement itself is slice 21 and was not seen.

## Choices

- **Place x 283, line 132.** The ground has room right of the berry bush (columns 282 on), so it does not stand far back; line 132 as the campfire's, behind the figures' line 136. 283..317 is clear of the frost. Rejected: the gap at 157..191, where the waiting mage stands before it. Cost if wrong: one number; slice 27 draws `slope8` round it.
- **The character at the right edge** (`rightEdgeX` 275) stands in front of the furnace there, and a berry bush is partly covered by a character working at it. No rule of the slice speaks of either.
- **Rule 8 counts things and walls, not far strips.** A strip is drawn behind everything, and the rise behind Zbocze reaches below the furnace's top from edge to edge, so counting strips would forbid it in `slope8`. Every thing over the box counts, also one farther back (stricter than the room for props). Cost if wrong: D-622's "keeps clear" reads differently and `furnaceFaults` changes.
- For slice 27: none of `slope1` would pass rule 8 as it is (its pine at x 284 stands behind the place).
- **Drawings page:** two rows, each a one-image clip holding one frame, so both stand still side by side and no renderer changes. No variant cells: `scripts/drawing-variants.mjs` knows no identifier `furnace`, so a furnace variant cannot exist. Rejected: a sprite row that alternates the two frames. `DrawingsData` gains required `furnace` and `names.furnace`.

## Other places that state what changed

Searched with `rg -U` over git's files: "rule(s) 7" / "seven rules", "test checks how a layout", "that the layout of a map with a furnace", "cloud of dust of a miss" (the list of own drawings), and read the hits.

- `README.md:32` — changed.
- `guidelines/styleguide-browser-view.md` (rules of a layout) — changed.
- `foundations/decisions.md:14587`, D-622 *Verification*: "No invariant and no test checks ... that the layout of a map with a furnace keeps its place clear." **Now stale**: `tests/view/scene-props.test.mjs` holds it, with two `decision: D-622` lines. Named only, outside my Change.
- `.claude/skills/loop2-scene-art/SKILL.md` "What a layout keeps clear" and its copy — slice 35, named only.
- Code taken over: `clipCell` was about to be repeated in `drawings-list.ts`; it is exported from `clip-rows.ts` and used instead (changed outside my Change).

## Reaches beyond the dispatch

- `.claude/skills/loop2-scene-art/png.mjs` — to join the two drawings.
- `src/browser/drawings/clip-rows.ts`, `drawing-unit.ts` (by search), `scripts/drawing-variants.mjs` (by search), `scripts/drawings.mjs` — how a frame of a picture can be shown on the page and how to look at it.
- `src/browser/view/scene-depth.ts`, `scene-sprite.ts`, `sim/data/landscape-slope.ts` — whether a layout can keep the place clear.
- `plan.md`, the goals of the other slices (printed by a search for `SCENE_FURNACE` and `slopeFurnace`) — which slice draws the furnace and which adds the map.
- `piec-do-wyboru.png` beside the two drawings — the look the human chose.

## Unread material

- `.claude/skills/loop2-scene-art/SKILL.md` read whole; `README.md` only lines 25-45.

## Searches not found or unclear

- The plan's check command `python -B -m unittest tests.invariants.test_sprite_file_content` does not import.
- The plan names two test files left failing; `drawings-page.test.mjs` fails too since slice 17.

## Working copies

`.runs/executor-18/` held the join script, a look script, a compose script, two pictures and test logs; removed. `dist/` holds the builds the product's own commands make.

## Concerns

The stale sentence of D-622's *Verification*; the third failing test file for slice 19; the reading of "keeps clear" that leaves far strips out.
