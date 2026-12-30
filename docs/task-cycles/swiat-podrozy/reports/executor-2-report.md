# Report — executor of slice 2

**Status:** done

## Result

Commit `c94aa46cb` — `feat: :sparkles: add the world of a journey, its way and its saved form`.

| File | Added | Removed |
| --- | --- | --- |
| `src/browser/sim/journey-world.ts` (new) | 147 | 0 |
| `src/browser/sim/journey-paths.ts` (new) | 64 | 0 |
| `tests/sim/journey-world.test.mjs` (new) | 154 | 0 |
| `tests/sim/journey-paths.test.mjs` (new) | 112 | 0 |
| `tests/sim/journey-size.test.mjs` (new) | 94 | 0 |
| `guidelines/coding-simulation-module.md` (two rows, status `copy`) | 2 | 0 |

**Sizes of the saved form** (bytes of JSON text, the largest after any stop over 1800 journey minutes, 3 seeds in each of the 6 straight directions; the limit is 16 384):

- only exploring: **10 893**
- exploring and gathering: **9 677** (smaller because gathering minutes leave fewer stops)
- typical case: **435**

Public functions: `newJourneyWorld`, `revealJourneyTile`, `revealedTile`, `takeJourneyPieces`, `journeyWorldMinute(world, minute)`, `saveJourneyWorld`, `readJourneyWorld`; `wayToCamp(from)`, `wayToResource(world, from, resource)`.

## Sentences of D-1160 to D-1168 the new tests hold

- **D-1164** — `tests/sim/journey-world.test.mjs`, "every resource of every land renews up to the stock it was made with". Pair: "a map of Las whose sticks do not renew ..." / "a tile of a journey whose sticks never renew" (the test holds the journey side; `journey-tiles.test.mjs` of slice 1 already carries the line too).
- **D-1168** — same file, "the saved form holds the seed, the revealed tiles and what is missing alone". Pair: "a revealed tile from which nothing is missing saved by its place alone" / "every revealed tile saved with its temperature and resources". The entry's "that none checks what the saved form holds" is no longer true with this test.
- **D-1166** — `tests/sim/journey-paths.test.mjs`, "the way to the camp takes the fewest steps over tiles never revealed". Pair: "the way to the camp taking the fewest steps, straight over tiles never revealed" / "a way to the camp that goes round over revealed tiles alone".

## Checks

Written first, against empty stubs of the two modules:

| Command | Exit on stubs | Exit at the end |
| --- | --- | --- |
| `npm test -- tests/sim/journey-world.test.mjs` | 1 (7 of 7 failed) | 0 (7 pass) |
| `npm test -- tests/sim/journey-paths.test.mjs` | 1 (7 of 7 failed) | 0 (7 pass) |
| `npm test -- tests/sim/journey-size.test.mjs` | 1 (failed on the stubs; by reading the stubs it stopped at reading a tile that was not there, not at the size assertion) | 0 (1 pass) |

The size assertion itself was seen failing by a probe: `saveJourneyWorld` changed for a moment to put the whole tile beside each q and r gave exit 1, "exploring 167900" (gathering 145 368, typical 8 113); the code was then restored.

One further failing run after the implementation: `journey-size.test.mjs` exit 1 on my own wrong precondition `gathering > exploring`. It was corrected to `gathering > 4000`; the limit assertions were not touched.

All exit 0 at the end: `npm test --` each of `journey-tiles.test.mjs`, `simulation-randomness.test.mjs`, `content-identifiers.test.mjs`, `import-cycles.test.mjs`, `tests/invariants/test_simulation_isolation.py`; `npm run typecheck`; `npx eslint` and `npx prettier --check` on the five code files; `node tests/quality/eslint-size-rules.mjs`; `python -B .the-way/elements/common/foundation_check.py` (0 errors, run after `git add`).

`git diff --stat b86c3c01... -- src/browser/sim` after the commit's files were staged lists four new files alone (`data/lands.ts`, `journey-tiles.ts`, `journey-paths.ts`, `journey-world.ts`).

Not run: `tests/quality` and the full gate (not in the slice's checks, forbidden by the handoff). No check ran over 15 minutes.

## Own-work check

Requirement most likely missed: To do 12, the bound beyond the walks the test takes. Reckoned, not measured: at most 180 stops of 7 tiles give 1260 tiles, and even at the longest coordinates met (`-540,540,`, 9 bytes) the list is at most about 11.3 KB; at most 180 entries of missing pieces of about 20 bytes add about 3.6 KB; together under 16 384.

No walk: the change alters no behaviour a user sees, as nothing in the game calls the new modules.

## Choices (way rejected, cost if wrong)

- **Revealed tiles saved as one flat list `[q, r, q, r, …]`**. Rejected: runs per row, smaller but more code. Cost if wrong: a change of the saved form alone, before anything stores it.
- **Missing pieces saved as `[q, r, count per resource lying on the tile]`**, in the order the seed gives. Rejected: resource identifiers as keys, about three times longer per entry. Cost if wrong: a change of the lands' data misreads counts, though such a change already alters saved worlds and needs a raised version (the task's Context).
- **The world holds no minute**; the caller passes it to `journeyWorldMinute`, as `worldMinute` of a map run does. Rejected: a minute inside the world and its saved form. Cost if wrong: whoever later stores the world must store the journey's minute beside it, or renewal drifts.
- **The way is computed from the distance, with no graph search**: with no obstacles the minutes are distance times `JOURNEY.stepMinutes` and the first step is the first neighbour, by row then column, one step nearer. Rejected: a breadth-first search. Cost if wrong: obstacles added later need a search.
- **Two functions for the way** (`wayToCamp`, `wayToResource`). Rejected: one function with a goal parameter.
- **`revealJourneyTile` reveals one tile**; which tiles an exploration reveals is the caller's rule.
- **`readJourneyWorld` validates nothing.** Project 7 putting this form into the saved game state has to check it as a document from outside (`guidelines/coding.md`, "Checking a document from outside").

## Other places that state what changed

Searched for an existing place-key helper (`hexKey|placeKey|${q},${r}`) in `src/browser` and `balance`: only `balance/trace.mjs:52` (a label of a trace line) and local helpers in tests; nothing merged. The one list the new files belong to, the file table of `guidelines/coding-simulation-module.md`, is updated. The six directions of a hex grid: searched in `src/browser`, found only a single direction in `src/browser/kitchen-sink/tile-samples.tsx:96`; nothing to merge. I changed no count, name, list or path that another file states.

## Beyond the dispatch

- `guidelines/coding-saved-game.md` not opened; `tests/sim/journey-tiles.test.mjs` read whole (the neighbour of the new tests); `src/browser/AGENTS.md` read as the root instructions ask.

## Working copies

No worktree or clone. `.runs/executor-2/` held one copy of `journey-world.ts` during the probe; the copy and the directory were removed. Log files of the checks that I had written directly into `.runs/` of the task's worktree (`world.log`, `paths.log`, `size.log`, `size-probe.log`, `tiles.log`, `c.log`) were removed; a file of the same name from an earlier agent there would have been overwritten by them.

## Unread material

None. `foundations/part_map.md` was read over lines 30 to 60.

## Searches not found or unclear

none

## Problems observed

- To do 12 "zbiera po minucie cały zapas każdego zasobu, który tam leży, najwyżej czterech" can be read as at most four resources or at most four pieces. I took four resources, one minute each (the first four lying, in the land's order), which gives the larger saved form.
