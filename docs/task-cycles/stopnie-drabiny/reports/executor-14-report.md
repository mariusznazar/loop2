# Executor report — Slice 14: the catalog's counters and regions take the new maps

**Status:** done

**Worktree:** `the worktree's root` (branch `task/stopnie-drabiny`)
**Slice base:** `adae5009`

## Commits

- `fbc268fa` — expectations of `tests/view/map-catalog.test.mjs` take the 29 maps of the data (the new rows of D-464 to D-466).
- `79a5c04d` — one line of the count assertion laid out as Prettier gives it (no change of meaning).

## Files changed

- `tests/view/map-catalog.test.mjs`: +42 / −21 against the base `adae5009` (one file; no screen or data changed).

## What changed and why (the cause of each changed expectation)

The counts and lists were written for the 10 maps of Las, 2 of Zbocze and 3 of Pustkowie. The data now hold 15, 6 and 8 maps (29 in all). I derived every value from the rows of `src/browser/sim/data/maps.ts` (whole rows carry `name`; rungs carry `opensAfter` and take their name from the line) and checked them against `tests/sim/data.test.mjs:96-171`:

- Las: 7 whole maps (Skraj lasu, Las, Las — głębiej, Las — wataha, Las — wyręb, Las — matecznik, Las — jar) and 8 rungs (Las — głębiej II–IV, Las — wyręb II, Las — jar II–III, Las — wataha II–III).
- Zbocze: 2 whole maps (Zbocze, Zbocze — grań) and 4 rungs (Zbocze — grań II–III, Zbocze II–III).
- Pustkowie: 3 whole maps (Pustkowie, Pustkowie — legowisko, Martwa strefa) and 5 rungs (Pustkowie — legowisko II, Pustkowie II–III, Martwa strefa II–III).
- The rungs open when their opener is solved, so the open list grows by exactly the rungs whose opener is solved in each case:
  - With the four maps solved in the „Dokąd” cases (forestEdge, forest, forestDeep, forestPack), Las — wataha II (opener Las — wataha) becomes open: the counter goes to „10 poznanych · 4 rozwiązane” (was 9), and the open list gains „Las — wataha II” in the data's order.
  - The region counts become „Las · 4 z 15”, „Zbocze · 0 z 6”, „Pustkowie · 0 z 8”.
  - In „Postęp” with one solved map, the unopened maps of Las are 13 (15 − 2), so 13 empty places (was 8).
  - In the walls case (every old map solved, the new rungs not), the region counts are „Las · 10 z 15”, „Zbocze · 2 z 6”, „Pustkowie · 3 z 8”, and the names list gains the open rungs whose opener is solved: Las — wyręb II, Las — jar II, Las — wataha II, Zbocze — grań II, Zbocze II, Pustkowie — legowisko II, Pustkowie II, Martwa strefa II.
- The comments that state the counts (ten maps of Las) were updated to fifteen, with the same reasons.

No assertion was removed or weakened: the diff has 21 removed lines, each replaced by the new value, a new value in the same place, or a reformatted line. Every case keeps its assertions.

## Checks

| # | Command | When | Exit | Result |
|---|---|---|---|---|
| 1 | `npm test -- tests/view/map-catalog.test.mjs` | before the change (test first, 01:48:25–01:48:29) | 1 | 9 pass, 6 fail; each failure is an expected count or list that the new rows change (log: `.runs/executor-14/run1.txt`) |
| 2 | `npm test -- tests/view/map-catalog.test.mjs` | after the expectation change (01:50:43–01:50:46) | 0 | 15 pass, 0 fail (log: `.runs/executor-14/run2.txt`) |
| 3 | `node node_modules/prettier/bin/prettier.cjs --check tests/view/map-catalog.test.mjs` | base `adae5009` (via `git show`) | 0 | the base file passes Prettier |
| 4 | same Prettier check | after the change | 1 | one assertion line too long; fixed in `79a5c04d` |
| 5 | same Prettier check | after the fix | 0 | "All matched files use Prettier code style!" |
| 6 | `npm test -- tests/view/map-catalog.test.mjs` | after the fix | 0 | 15 pass, 0 fail (log: `.runs/executor-14/run3.txt`) |
| 7 | `python -B .the-way/elements/common/foundation_check.py` | after the change | 0 | "0 errors" (log: `.runs/executor-14/foundation.txt`) |
| 8 | same foundation check | after the fix | 0 | "0 errors" (log: `.runs/executor-14/foundation2.txt`) |

Not run: the product's full gate (`npm test` with no file). The handoff holds it back for the orchestrator. No walk of the running product was asked (the slice changes a test file only; no screen).

No check ran longer than a minute. No long run was needed.

## Own-work check

- Requirement: the catalog's counters, regions and lists must follow the data's rows, the rungs counted in their opener's region, and no assertion may be lost.
- Check: I derived each changed value from `maps.ts` (rows, `opensAfter`, region) and from the order in `tests/sim/data.test.mjs`, before reading the test's failure output again. Then I compared the failing output of run 1 with the derivations (the 15-map and 10-counter values match), and the 15 cases pass in run 2 and run 3. I also reviewed the diff: no assertion was removed.
- What it showed: all 15 cases pass; every changed value comes from a new row.
- Mutation thought (not run; the testing guidelines assign the mutation tool to `simulation` only): a rung dropped from the data, or a rung counted in the wrong region, changes a count or a name list in these cases, so they catch it.

## Working copies

- `.runs/executor-14/` holds only run logs (`run1.txt`, `run2.txt`, `run3.txt`, `foundation.txt`, `foundation2.txt`), all inside the ignored `.runs/`. The base copy of the test file and the Prettier output I made to check were removed.

## Reach beyond the dispatch

- `guidelines/styleguide-browser-view.md` (whole, 2429 lines) and `guidelines/coding.md` (whole), `guidelines/testing.md` (whole, read in chunks), `src/browser/AGENTS.md` (whole) were read in this slice to meet the handoff's reading list. They changed nothing in the test expectations.
- `tests/sim/data.test.mjs` lines 96–171 were read for the expected order and regions.

## Other places that state what changed

- Search: the count of maps per region and the counter values (`10 z`, `9 poznanych`, `eight maps`, `ten maps`, `z 10`, `z 2`, `z 3`) in `tests/` and `src/`.
- Changed: `tests/view/map-catalog.test.mjs` (the cases named in the slice, plus the case "every row, of every view, is a link to the address of its map" and the case "in „Postęp” each map not yet opened is an empty place with no name, and a typed text takes them away", which the slice's rule also covers).
- Named, not changed (outside my *Change*):
  - `tests/view/catalog-lines.test.mjs:510` (`"11 rozwiązanych z 19 poznanych"`) and `:646` (`"2 poznane · 1 rozwiązana"`): counts of their own fixtures; the file passes. I did not check whether those fixtures include rungs.
  - `guidelines/styleguide-browser-view.md:1047-1050` (the view „Postęp”): it says each region lists its open rows first and then one empty place per unopened map. The product and the test of D-466 (`tests/view/map-catalog.test.mjs:663`, and the case at line 559) list the rows in the data's order, with solved and open maps interleaved. This sentence of the styleguide does not match the code. I did not change it.
- Still matching (no change needed): `guidelines/styleguide-browser-view.md:1028-1032` (the header „{m} z {n}” counts all maps of the region in the data) and `foundations/decisions.md` D-466 (the data's order).

## Unread material

- `foundations/decisions.md` D-466 (`:6366-6380`): I read the lines, but my command cut each line to 400 characters, so the remainder of the long lines (the rest of the *Verification* and the *Rationale* and *Rejected* of D-466) was not read.
- `foundations/decisions.md` D-465: not read (the slice names only D-466; the names of the rungs come from the orchestrator's note and from `maps.ts`).
- `.runs/task-cycles/stopnie-drabiny/task.md`: lines 25–36 read, which include line 30 (To do, item 2) the slice names. The rest of the task was not read.
- `.runs/task-cycles/stopnie-drabiny/plan.md`: not read; the slice does not name it, and the handoff says the frozen task and plan are the files I read only where the slice names them.
- `tests/view/map-catalog.test.mjs`: read whole.
- `guidelines/testing.md`: read whole (lines 1–510, in chunks).
- `guidelines/coding.md`: read whole (lines 1–416).
- `guidelines/styleguide-browser-view.md`: read whole (lines 1–2429, in chunks of about 200).
- `src/browser/AGENTS.md`: read whole.

## Searches not found or unclear

- The styleguide sentence on the view „Postęp” (`guidelines/styleguide-browser-view.md:1047-1050`) against the data order that the product and the D-466 test follow. I could not tell from the foundation which of the two is intended; it is named under *Other places* above and needs a human decision.
- `rg` is not installed on this computer; I used the Grep tool and `git grep`, as the handoff says.
