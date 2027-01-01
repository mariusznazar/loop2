# Report: executor of slice 6

**Status:** done

## Commits (branch task/kolejne-mapy-kucharza-s6, not pushed)

- `ea09005a4` test(sim): hold the tiles, stocks and entrance every map draws now
- `379ba3b27` feat(sim): let a resource be kept off the tile of those fed and a map of those fed let dishes in

## Files (added / removed)

- `src/browser/sim/data/map-checks.ts` +10 / -5
- `src/browser/sim/data/map-defs.ts` +7 / -2
- `src/browser/sim/layout.ts` +7 / -4
- `tests/sim/fed-map.test.mjs` +38 / -10
- `tests/sim/layout-kept.test.mjs` +85 / -0 (new)
- `tests/sim/layout.test.mjs` +45 / -0

The mark is `offFedTile?: true` on `MapResourceDef`.

## Checks

All in the slice's worktree. Each `npm test -- <file>` builds the game first.

- `npm ci` through `heavy.py`: exit 0 (it reports 48 audit vulnerabilities, 42 moderate and 6 high; I changed no lock file).
- `npm test -- tests/sim/layout-kept.test.mjs` on the base code, before any source change: exit 0.
- Written first, failing on the base code:
  - `npm test -- tests/sim/layout.test.mjs`: exit 1. The three new cases failed on their assertions (11 pass, 3 fail).
  - `npm test -- tests/sim/fed-map.test.mjs`: exit 1. The „dishesOnly” case and the mark-with-nobody-to-feed case failed (7 pass, 2 fail).
- After the change, exit 0 each: `layout-kept`, `layout`, `map-run-layout`, `fed-map`, `furnace-map` (these five rerun as the last run before the second commit), and also `furnace-distance`, `fed-goal`, `map-run-tiles`, `map-run-repeatability`, `kept-out-items`.
- `python -B .the-way/elements/common/foundation_check.py`:
  - first run: exit 1, two errors, "the quotation does not begin a sentence" for `D-1092` at `tests/sim/fed-map.test.mjs:138` and for `D-1090` at `tests/sim/layout.test.mjs:183`. Both were `decision:` lines I had added. I removed both (see Choices).
  - after that, and again before the commit: exit 0, 0 errors.
- Prettier `--check` on the changed sources and tests, and ESLint on the six files: exit 0.
- Not run: whole directories of tests, the full suite, `tests/quality` and a map measurement, as the constraints and the slice say.
- Memory and disk: I waited in a loop for at least 5 GB before the first build and again before the last run (15.2 and 14.3 GB free). The runs between had no wait of their own.

## Own-work check

- Requirement most likely missed: every draw is made as before and the check comes after it, so no old map and no other resource moves.
- Check 1: the digest test over every map of the base (seeds 1 to 20) stays green.
- Check 2: I broke `layout.ts` for a moment to `mayLie(resource, tile) && draw() < resource.density`. `npm test -- tests/sim/layout.test.mjs` gave exit 1, and „keeping a resource off the tile of those fed moves no other draw” failed (13 pass, 1 fail). The file was then restored and the later runs passed.

## Walk through the product

No behaviour a user sees changes: no map carries the mark and no fed map uses „dishesOnly” yet. The slice leaves To do, 2 and 6 to Slice 7's walk.

## Choices (way rejected, cost if wrong)

- The name `offFedTile`. Rejected: a number like `minFurnaceDistance` (a distance from those fed), which the task does not ask for. Cost if wrong: a rename in three source files and two tests.
- The digest test lists its maps by identifier with a written digest each; a map added later is not in the table. A deliberate later change of a map's size, resources, densities, stocks or entrance has to rewrite that map's digest, and the file's comment says so. Rejected: deriving the expectation in the test, which could not detect a moved draw. Cost: one line to rewrite at each such change. The plan does not say whether the test stays after the task.
- Each digest is 16 hex characters of SHA-256 over the entrance and each tile's column, row and stocks. Rejected: the tiles written out in full (51 maps by 20 seeds).
- The mark on a map with nobody to feed is refused inside `checkFed`, with the words "keeps a resource off the tile of those fed and has none to feed".
- The refusal of food from the chest now fires only when `foodFromChest` is left out. Its message is now "asks for those fed and lets all food come from the chest". The check therefore lets any fed map carry „dishesOnly”, as the plan asks; D-1092 names only „Pustkowie — rozbity wóz” as the exception, and the map's data alone hold that.
- No `decision:` line on the new cases. D-1090 and D-1092 state their sentences about the two named maps, which do not exist yet, and the new cases lay the rule on a made-up map. Both decisions' *Verification* still say that no test checks what those maps keep off the tile or let in, which stays true. Slice 7's tests on the real maps are where such lines would belong, each quoting a sentence from its start, with the *Verification* words updated then.

## Reaches beyond the dispatch

- `src/browser/AGENTS.md`: the repository's instructions ask for it when working in `src/browser/`.
- `item-rows-meat.ts` (start) and a listing of the dishes and the composed `keepsOut`: to write the expected list of the „dishesOnly” case.
- `hex.ts` `offsetToAxial` and `sameHex`: to place the tile of those fed.
- `.the-way/elements/decisions/template.md` (a part of "Verification"): for the rule on the `decision:` line.
- `plan.md`: a search by words for rows 2, 3 and 9 printed some lines of other slices too.
- Extra test files run: `furnace-distance`, `fed-goal`, `map-run-tiles`, `map-run-repeatability`, `kept-out-items`, each covering code the change touches.

## Working copies

`.runs/wt-6/.runs/executor-6/` (the digest script, logs and a copy of `layout.ts` for the deliberate break), under the task's worktree. Removed. `node_modules` and `dist` of the slice's worktree stay, made by the product's own commands.

## Other places that state what changed

Searched the tracked files outside `.the-way` and `assets`: `dishesOnly`, `foodFromChest`, `minFurnaceDistance`, `withFoodKeptOut`; the phrases "lets food", "food come", "asks for those fed", "from the chest into", "tile of those fed", "may not lie"; and „żadne jedzenie”, „jedzenie ze skrzynki”, „nie wchodzi żadne”.

- Changed, all in the slice's *Change*: the draw-order comment of `drawLayout` (`layout.ts`), the comment of `foodFromChest` (`map-defs.ts`), the comment and message of `checkFed` (`map-checks.ts`), the title of the refusal case (`fed-map.test.mjs`).
- Left as they are: `map-food.ts` describes `dishesOnly` generically and stays true; D-1090 and D-1092 already state the new rules.

## Unread material

None of the dispatch's named material. `foundations/decisions.md` and the other foundation files were read only at the named entries.

## Searches not found or unclear

none
