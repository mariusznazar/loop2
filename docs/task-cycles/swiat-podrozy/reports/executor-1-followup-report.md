# Report — executor of slice 1, follow-up: rotate the patch lattice

**Status:** done with concerns

Concern: with the rotation, the share of walks that see all three lands by step 26 is 82.3%, against 83.9%
before (same method, 20 000 seeds). The rationale of D-1163 quotes about 85% from the model. No
foundation entry was edited.

## Commit and files

`e689b4e8f` feat: :sparkles: turn the patches of a journey's world by an angle of its seed (on top of
`c94aa46cb`, slice 2)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/journey-tiles.ts` | 37 | 10 |
| `src/browser/sim/data/lands.ts` (one comment) | 1 | 1 |
| `tests/sim/journey-tiles.test.mjs` | 30 | 0 |

What changed: `turnOf(seed)` draws a unit vector (a point of the square kept when it falls in the ring
0.1..1 of the unit circle, normalised with `Math.sqrt`), and `journeyPatch` turns the strayed point by it
around the camp. No sine or cosine. The separate draw of which land takes which side (`SIDE_DRAW`) is
removed: the turn decides it. Guarantees by construction: turning keeps distances, so two neighbours are
still looked up at most 4.2 apart against 4.6 between patches of one land; within 3 steps nothing strays
and every direction has 4 steps to the edge of the camp's patch. The interface is unchanged.

## Share of journeys seeing all three lands

One-off script following the method of `lands2.mjs` (read only) on the game's own tiles: one straight walk
per seed, in a direction that varies by seed.

| Seeds | Turning back at | Before (`cc33c26f7` tiles) | After |
|---|---|---|---|
| 2 000 | 24 | 69.3% | 67.4% |
| 2 000 | 26 | 83.7% | 82.2% |
| 2 000 | 40 | 93.5% | 92.9% |
| 20 000 | 24 | 70.1% | 67.8% |
| 20 000 | 26 | 83.9% | 82.3% |
| 20 000 | 40 | 93.9% | 92.7% |

## Saved-form sizes (`journey-size.test.mjs`)

Exploring 10 893 bytes, gathering 9 779 bytes, typical 436 bytes (limit 16 384).

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/sim/land-bounds.test.mjs` (3 pass) | 0 |
| `npm test -- tests/sim/journey-tiles.test.mjs` (11 pass) | 0 |
| `npm test -- tests/sim/simulation-randomness.test.mjs` (11 pass) | 0 |
| `npm test -- tests/sim/content-identifiers.test.mjs` (7 pass) | 0 |
| `npm test -- tests/sim/import-cycles.test.mjs` (3 pass) | 0 |
| `npm test -- tests/sim/journey-size.test.mjs` (1 pass) | 0 |
| `npm test -- tests/sim/journey-world.test.mjs` (7 pass) | 0 |
| `npm test -- tests/sim/journey-paths.test.mjs` (7 pass) | 0 |
| `npm test -- tests/invariants/test_simulation_isolation.py` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint` and `npx prettier --check` on the 3 changed files | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |

`git diff --stat b86c3c01c... -- src/browser/sim` lists four new files alone (two of slice 1, two of slice 2).

The new test seen failing: with the turn replaced by no turn, `npm test -- tests/sim/journey-tiles.test.mjs`
exit 1 (the new test and the older test of the side of the lands). In that run the new test stops at its
first assertion (no Las 14 steps out along the axis); its border assertion (more than 40 of the 48 places
of the ring 8 steps out lie on a border in some world) was shown separately by script: 23 of 48 without
the turn, 48 of 48 with it.

Two earlier forms of the border assertion, on how far along one axis a border is crossed, failed on the
real code and were replaced: hexagons 8 tiles wide leave the first crossing at 4 or 5 steps and the second
at 10 to 13 however they are turned.

Not run: the whole `tests/sim`, `tests/view`, `tests/quality` and the full gate (forbidden by the handoff).

## Own-work check

Requirement most at risk: the guarantees hold at every angle. One-off script on 400 seeds, 45 steps each
way of q and r: 1 569 529 borders, 0 with one land on both sides; 0 tiles within 3 steps outside Las.

## Walk

No behaviour a user sees changes: nothing of the game imports the journey files.

## Decision sentences the tests hold

As in the slice report; the new test carries no `decision:` line (no recorded sentence says the patches lie
elsewhere in every world).

## Choices

- The angle is uniform over the full circle. Rejected: a fixed table of many unit vectors (more data for
  the same effect). Cost if wrong: one function.
- `SIDE_DRAW` removed rather than kept beside the turn; a turn by 60 degrees already exchanges the two lands.
- The turn is computed at each call of `journeyPatch`, with no cache, so a tile stays a function of the
  seed and the place alone.
- The stray's grid is not turned; it is drawn from the seed already.

The choice of rotating the lattice is the orchestrator's (from the day advisor), not mine. The first concern
of the slice report (patch centres the same in every world) no longer holds; the second (mild irregularity)
still does.

## Other places that state what changed

Searched `which of the two`, `SIDE_DRAW`, `seed says which` (any whitespace, files git lists without
`.the-way`): no place in the product states the old way besides the comments changed here (the other
matches are about other things).

## Reaches beyond the dispatch

`.runs/swiat/lands2.mjs` was read as the handoff names it (from the main checkout, read only, not run).
`tests/sim/journey-size.test.mjs` read, and lines of the other two journey tests searched, to report them.

## Working copies

`.runs/executor-1/` in the worktree (scripts and logs): removed.

## Unread material

none

## Searches not found or unclear

none
