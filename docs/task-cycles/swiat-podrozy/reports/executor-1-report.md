# Report — executor of slice 1

**Status:** done with concerns

Concerns (both are design consequences to know about, no failing check):

- The lands of the patches follow a periodic three-colouring: the patch centres stand at the same places
  in every world, and the seed decides only the irregularity of the borders and which of Pustkowie and
  Martwa strefa takes which of the two places in the pattern (two arrangements in all). This meets To do 5,
  but a player who has seen one side knows the rest of the layout.
- The irregularity is mild: about 10% of tiles fall in another patch than in a regular hexagon lattice
  (measured on 400 seeds, 45 steps each way of q and r).

## Commit and files

`cc33c26f7` feat: :sparkles: add the lands of a journey and the tile drawn from a seed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/lands.ts` (new) | 157 | 0 |
| `src/browser/sim/journey-tiles.ts` (new) | 165 | 0 |
| `tests/sim/journey-tiles.test.mjs` (new) | 323 | 0 |
| `tests/sim/land-bounds.test.mjs` (new) | 98 | 0 |
| `tests/sim/simulation-randomness.test.mjs` | 40 | 6 |
| `guidelines/coding-content-data.md` | 1 | 0 |
| `guidelines/coding-simulation-module.md` | 1 | 0 |

Interface: `LANDS`, `JOURNEY`, `landOfMap(map)`, types `LandId`, `Bound` in `data/lands.ts`;
`journeyTile(seed, at)`, `drawnTile(seed, at)` (all drawn numbers, chance and `lies` included),
`journeyPatch(seed, at)` in `journey-tiles.ts`. `at` is the axial `Hex`; the camp is `{q: 0, r: 0}`.

## Checks

Written first, seen failing against empty stubs:

- `npm test -- tests/sim/land-bounds.test.mjs` — exit 1 (2 of 3 fail; the control of the test's own checker passes, as it needs no product code).
- `npm test -- tests/sim/journey-tiles.test.mjs` — exit 1 (10 of 10 fail).

Invariant tests seen failing on a temporary break, then passing:

- `journey-tiles`: a module counter added to the tile's generator state — `npm test -- tests/sim/journey-tiles.test.mjs` exit 1 ("one seed gives one tile ... in any order" among 3 failures).
- `simulation-randomness`: `Math.random() * 0` added to the draw — `npm test -- tests/sim/simulation-randomness.test.mjs` exit 1 (the static scan and the new journey test).

Other probes, each exit 1 on the test meant to catch it, then restored: colouring `a + b` in place of `a - b`
(touching patches); `patchStray: 4` (patch size only, not the touching test); no fade near the camp (3 steps);
Las temperature `[0, -8]` (map bounds).

After the change:

| Command | Exit |
|---|---|
| `npm test -- tests/sim/land-bounds.test.mjs` (3 pass) | 0 |
| `npm test -- tests/sim/journey-tiles.test.mjs` (10 pass) | 0 |
| `npm test -- tests/sim/simulation-randomness.test.mjs` (11 pass) | 0 |
| `npm test -- tests/sim/content-identifiers.test.mjs` (7 pass) | 0 |
| `npm test -- tests/sim/import-cycles.test.mjs` (3 pass) | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` (6 tests) | 0 |
| `npm run typecheck` | 0 |
| `npx eslint` on the 5 changed code files | 0 |
| `npx prettier --check` on the same | 0 |
| `node tests/quality/eslint-size-rules.mjs` (0 over a threshold) | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `git diff --cached --stat b86c3c01c... -- src/browser/sim` | two new files alone |

Not run: the whole `tests/sim`, `tests/view`, `tests/quality` and the full gate (forbidden by the handoff).
`npm ci` ran once through the heavy queue (the worktree had no `node_modules`).

On the first green run two expectations of my own new test were wrong and I corrected them, not the code:
a hexagonal patch 8 tiles wide covers 64 tiles, not the 55 I first wrote (that is its area in plane units);
and the harder half of Las ends at -4.5, which practically never rounds to -4, so the drawn temperatures
are -9..-5.

## Own-work check

Requirement most at risk: touching tiles of different patches are always of different lands, and Las
lies within 3 steps of the camp, on every seed, not only the tested ones. The argument: patches of one
land lie `8/√3 = 4.6` apart, a tile is looked up at most 1.6 from its place, so two neighbours are looked
up at most 4.2 apart; within 3 steps nothing strays and half the patch width is 4. Checked also by a one-off
script on 400 seeds, 45 steps each way of q and r: 1 675 101 borders, 0 with one land on both sides; 0
tiles within 3 steps outside Las.

## Walk

The change alters no behaviour a user sees: nothing of the game imports the new files.

## Decision sentences the tests hold (`decision:` lines)

| Decision | Test | Pair |
|---|---|---|
| D-1160 | journey-tiles "a tile is made when it is asked for, at any distance from the camp" | complies held (the violates side, a world with width and height, is shown only by far tiles) |
| D-1161 (bounds sentence) | land-bounds "each map of a land keeps within the bounds of its land" | violates "a map of Las given a temperature outside the bounds" held |
| D-1161 (lands of a journey) | journey-tiles "the land of the start lies within 3 steps of the camp" | — (no pair for this sentence) |
| D-1162 | journey-tiles "each number is drawn from the half of the bounds..." | held |
| D-1163 | journey-tiles "two touching tiles of different patches..." | held |
| D-1164 | land-bounds "control: the check of a map judges only what the map gives"; journey-tiles "a resource lies on a tile as often as its drawn chance..." | both sides held |
| D-1165 | journey-tiles "each number is drawn from the half of the bounds..." | held |
| D-1167 | journey-tiles "nothing lies on the camp tile, though sticks lie beside it" | held |

D-1166 and D-1168 are not held by this slice.

## Choices

- Patches: hexagonal cells of a lattice with the camp at a centre, borders moved by a smooth stray drawn
  from the seed, land by `(a - b) mod 3`. Rejected: jittered patch centres (the task's model; no guarantee,
  only "none in 100 worlds"); a random land per patch with a ban on neighbours (not independent of the order
  of discovery without a global rule). Cost if wrong: the layout is changed in `journey-tiles.ts` alone while
  nothing saved depends on it yet.
- The stray fades in from 3 to 6 steps from the camp, which gives the 3 steps of Las by construction.
- `patchStray` 1.6, `strayScale` 4, `startRadius` 3 are numbers of `JOURNEY` in `lands.ts`; 1.6 and 4 are mine.
- Membership of a map: each land holds `maps: {kind}` or `{region}`; a kind goes before a region (`landOfMap`).
- Generator state of a tile: chained `nextRandom` steps (`derive`), with one constant per use; rejected:
  a copy of `fmix32`, which `random.ts` does not export and which must not change.
- The camp tile still draws its temperature (from the easier half), and no resource.
- Drawn numbers are observed through a second export, `drawnTile`; patches through `journeyPatch`.

## Other places that state what changed

- Searched the old sentence of `simulation-randomness` (`camp seed the game state keeps`, any whitespace,
  files git lists without `.the-way`): `foundations/invariants.md` already holds the new sentence; the header
  of `tests/sim/simulation-randomness.test.mjs` changed; `foundations/decisions.md` D-22 and the `decision:`
  lines of `camp-landing.test.mjs`, `saved-game-camp.test.mjs` and the randomness test quote D-22, which
  still holds; nothing else.
- Repeat, required by the Goal and left apart: the suppressed skills of Martwa strefa stand in
  `src/browser/sim/data/lands.ts` (`LANDS.deadZone.suppresses`) and in `src/browser/sim/data/maps.ts`
  (`ROWS.deadZone.suppresses`); the land-bounds test keeps them equal. The content-data guideline has no list
  of repeats on purpose, so nothing was added there.

## Reaches beyond the dispatch

- `.runs/task-cycles/swiat-podrozy/task.md` read whole, not only the named ranges (before I had read
  `slice.md`, which says not to).
- `slice.md`, `resources.ts` (identifiers), `types.ts` (`Hex`), `data/skills.ts` (`SkillId`), `tsconfig` files,
  `package.json` scripts, the "Verification" part of the decision template, the head of `tests/sim/traits.test.mjs`.

## Working copies

- `.runs/executor-1/` in the worktree (logs, probe scripts, drafts of the two source files): removed.
- By mistake my two draft source files were first written under the main checkout,
  `.runs/ of the main checkout: executor-1/` (ignored directory). I moved them into the worktree and removed
  that directory; nothing else of the main checkout was touched.
- `node_modules/` and `dist/` in the worktree stay (made by `npm ci` and the build).

## Unread material

none

## Searches not found or unclear

none
