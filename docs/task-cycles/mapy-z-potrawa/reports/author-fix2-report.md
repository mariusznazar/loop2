# Report of the fix of the review: mapy-z-potrawa

- **Status:** done. All four findings are fixed, none contested.
- **Range:** `82adf9b75..368d64818`, not pushed:
  - `9edd06185` fix(simulation): bring the row of saplings of Las — młodnik out of the fog
  - `368d64818` docs: put right the comments left by the change of Las — młodnik

## Findings

**1. The row of saplings cannot be seen: fixed.** The finding is right, and my walk was wrong to mark that scene as right: I compared it with the clearing the task asks for and did not notice that the row was missing.

- `FOREST_OF_SAPLINGS` in `src/browser/sim/data/scene-landscape.ts` is laid out anew, 29 trees. The row runs across the frame at lines 106-111 (fog 0.55-0.32 in light snow by the reviewer's script). Six trees stand nearer at the sides, at lines 113-116. No tree stands farther than line 106. The clearing stays empty.
- The plaque points moved with the trees: left 40,80 and right 298,80 (they were 30,72 and 264,72).
- **In the running game**, computer 1280 x 720 and phone 360 x 740, headless Chromium on the graphics card: the row shows from edge to edge in both, also with a burning campfire and the full streak. Dusk and light snow as before.
- **Rules of a layout (D-622), plaques included:** `tests/view/scene-landscape.test.mjs` passes; it holds the rules at both scales. I did not look at a plaque of a discovery on the new trees in the game.
- **Frost:** measured again in the game, four states, with and without a campfire, both sizes, 8 pictures each. The worst colours are the same four, `#ac8497`, `#bf7e7d`, `#bc843c`, `#868aca`, at 3.09:1 each, so the test needs no change.
- **No test guards this.** Whether a layout sinks in the fog is still seen by no test; the comment over the layout now names the line where the fog is whole. A test over all layouts would be more than the finding asks.

**2. A count left behind: fixed.** `tests/view/map-lines.test.mjs` says 44 maps.

**3. A comment over the wrong map: fixed.** In `tests/sim/kept-out-items.test.mjs` the comment stands over `forestCrossroads` again.

**4. Comment lines left unwrapped: fixed.** The two named blocks, and two more blocks of `balance/character.mjs` that my change had left too long. Only comments changed.

## Screenshots

Both replace the pictures of the same name at `2eaa82dd5` in `author-report.md`. The strip there and the two pages of the map in `author-fix-report.md` stay.

- `entry-computer.png`: ![The scene of the map with the row of saplings, computer](https://github.com/mariusznazar/screenshots/blob/59f5fbe956751b83a83ed27de14d87df2565c752/loop2/mapy-z-potrawa/entry-computer.png?raw=true)
- `entry-phone.png`: ![The scene of the map with the row of saplings, phone](https://github.com/mariusznazar/screenshots/blob/59f5fbe956751b83a83ed27de14d87df2565c752/loop2/mapy-z-potrawa/entry-phone.png?raw=true)

## Checks

- `npm run build` exit 0; `foundation_check.py` 0 errors; Prettier, ESLint and the size rules clean.
- `node --test`, each file alone, all pass: `tests/view/` scene-landscape, map-landscape, forest-variants, scene-frost-contrast, scene-stage-landscape, drawings-list, map-lines; `tests/sim/` kept-out-items, map-landscapes; `tests/balance/` craftwork, dishes.
- **Not run:** the full gate and `tests/browser/`, left to CI. No measurement was ordered. No number of the game changed, but two files of `balance/` did, in comments alone.

## Rest

- **Other places that state what changed:** searched `src` and `tests` for `forest5` and the layout's name; no other place holds its trees or its plaque points.
- **Defects left uncorrected:** none. **Unread material:** none. **Searches not found or unclear:** none.
- **Working copies:** `.runs/author/` and `.runs/screenshots/` under the worktree root, both removed. One browser run overran its time limit and was ended; no process of it was left.
