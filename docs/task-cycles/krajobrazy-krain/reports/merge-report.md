# Merge report: krajobrazy-krain

**Status:** done

**Commit:** `8351689ce` merge main into task/krajobrazy-krain (main at `4cd1e2ac5`). Not pushed.

## Conflicts

Two, both the known ones, both sides kept:

- `src/browser/view/map-landscape.ts`: the land comes from `journeyStanding(run)`, its map from `LANDS[land].shownAs`.
- `src/browser/view/journey-strip.tsx`: `JOURNEY_LANDS` comes from `data/lands.js`; the search for a first map is gone, so is the import of `landOfMap`.

One thing beyond the conflicts, in the same commit: the list of maps a journey's scene may show now reads `JOURNEY_LANDS`, the one list of a journey's lands that main made, instead of the keys of `LANDS`. The order and the maps are the same.

`foundations/decisions.md` on main holds neither D-1490 nor D-1491, so nothing was renumbered.

## Do the two changes hold together

Yes; nothing had to be mended. Main brought the turns of a fight, the creature and the closer camera onto the scene of a journey.

- **Nobody attacks on a journey in today's rules.** An attacker comes only from the data of a map (`src/browser/sim/run.ts`, `map?.attackers`), and a test of main says so. So a fight at a border cannot be reached by playing, and I did not look at one in the browser.
- I added a test to `tests/view/journey-scene-host.test.mjs` with a fight put into the state by hand, in the middle of a passage: the camera starts from where it was and comes closer, the passage runs on to its end in its own time, and the stage is not opened anew. It passed at once, and I did not break the code to see it fail.
- How a fight looks with two lands laid over each other stays unseen. By the code, the creature and the spells stand in each land's picture at the same places, as the character does.

## Seen in the browser

One headless Chromium, graphics card through Direct3D 11, 12.3 GB of memory free. Las to Pustkowie, 45 frames of 50 ms, on the computer and at 360 × 740. In both the picture passes evenly over 1.5 s, the brightness never turns back, no frame is empty and the console holds no error. I measured every frame and looked at a sheet of 12 of each. The picture is the one the request shows, so there are no new screenshots. The other two borders were not walked again.

## Checks

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| ESLint on `src` and the changed tests | 0 |
| `tsc --noEmit -p` for all five tsconfig files | 0 |
| `node --test --test-concurrency=2` on the tests of the journey, the scene, the landscape, the drawings page, the map card, and the journey and data tests of the simulation: 1252 pass | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 |
| `pytest` on the play skill, the token values, the styleguide length and the guideline tables, through the shared queue: 16 passed | 0 |
| `foundation_check.py`, `check_instructions.py` | 0 |

Not run: the whole test set and the full gate, by the handoff.

**A constraint I did not keep:** the run of 1252 tests is a larger batch and belonged in the shared queue. I ran it directly, and did not check free memory before it. It ended without trouble, and 12.3 GB were free right after.

## Other

- **Other places that state what changed:** none. The comment that only the tests read `landOfMap` is true again after the merge.
- **Working copies:** `.runs/author/` and `.playwright-cli/`, both removed. The local start is stopped.
- **Unread material:** none of this handoff.
- **Searches not found or unclear:** none.
