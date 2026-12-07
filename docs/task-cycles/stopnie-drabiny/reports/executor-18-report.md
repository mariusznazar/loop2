# Executor report, Slice 18: the region counter of the screen Mapy takes the new maps

**Status:** done

## Commits and files

- `24adb893` — `tests/view/maps-screen.test.mjs`, 2 lines added, 2 removed (the expectation `"Las · 0 z 10"` becomes `"Las · 0 z 15"`, and the comment above it).

## Work

The one failing case was `tests/view/maps-screen.test.mjs:229`, "with no map named the catalog holds the open maps alone...". Its expectation of the region header `Las · 0 z 10` was left from before the new rows of the data.

Count of the maps of the data in region Las, read from `src/browser/sim/data/maps.ts` (rungs take the region of their opener through `composeRung`):
forestEdge (Skraj lasu), forest (Las), forestDeep, forestDeep2, forestDeep3, forestDeep4, forestPack (wataha), forestPack2, forestPack3, forestClearcut (wyręb), forestClearcut2, forestLair (matecznik), forestRavine (jar), forestRavine2, forestRavine3 = **15**.
Cross-check: Zbocze 6 and Pustkowie 8 (including Martwa strefa, whose region is Pustkowie), 15 + 6 + 8 = 29 maps, which is the orchestrator's stated count. `tests/view/catalog-lines.test.mjs` already states 15, 6 and 8 for the same regions.

Note on the handoff: it gives the failing line as "Las · 0 z 11". On this base the run showed `expected ["Las · 0 z 10"], got ["Las · 0 z 15"]`. The 15 is the count above; the handoff's 11 was a stale figure. The case's comment "Las holds ten maps ... from Skraj lasu to Las — jar" was also stale and is updated in the same commit.

No other assertion of the file changed. The rest of the case (the solved-state list, lines 264-271) does not depend on the counts and still passes.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/maps-screen.test.mjs` (before the change) | 1 | 53 pass, 1 fail: line 229 case, `expected ["Las · 0 z 10"], got ["Las · 0 z 15"]`. Log: `.runs/executor-18/run1.txt` |
| `npm test -- tests/view/maps-screen.test.mjs` (after the change) | 0 | 54 pass, 0 fail. Log: `.runs/executor-18/run2.txt` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | "0 errors". Log: `.runs/executor-18/fc.txt` |

The failing run on the slice's base is the failing run of the test, which was seen failing before the change (the expectation is the assertion failing for the expected reason). No invariant test was written or changed.

Own-work check: the requirement is that every assertion of the file is kept and that the changed expectation is caused by the new rows of the data. The check was that the file's test count stays 54 (run1 and run2 both report 54 tests), and that only the one number and its comment changed (`git show HEAD`, 2 lines each way). The `15` is derived from the data by hand, not from the code under test.

Full gate (`npm test` with no file) was not run, as the handoff holds it back for the orchestrator. The walk of the running product was not asked for by this slice and was not made.

## Working copies

- `.runs/executor-18/` holds the three logs above (`run1.txt`, `run2.txt`, `fc.txt`). It is an ignored directory of the worktree and was left in place as the record of the checks.

## Reaches beyond the dispatch

- `tests/sim/data.test.mjs` and the D-466 passage were not read in full; the region counts came from `src/browser/sim/data/maps.ts` (grep of `name:`, `region:`, `opensAfter:` and the `ROWS` keys) and `tests/view/catalog-lines.test.mjs:142-151` (already at 15).
- `guidelines/styleguide-browser-view.md`, `guidelines/testing.md`, `guidelines/coding.md` and `src/browser/AGENTS.md` were named by the slice's *Read* but were **not read** by me. See Unread material.

## Other places that state what changed

- Search: `git grep` in `tests/view/` for the region-header strings `· 0 z`, `Las · `, `Zbocze · `, `Pustkowie · ` and for the counts in `maps-screen.test.mjs`. Found: `tests/view/catalog-lines.test.mjs` lines 83, 142, 151, 172, 409, 415, 441, 462, 472, 513 already state 15 / 6 / 8 — consistent with the change, not edited. Nothing else in `tests/view/maps-screen.test.mjs` states a region count.
- Outside my *Change*: none changed.

## Unread material

- `guidelines/styleguide-browser-view.md` (named by the slice's *Read*): not read. My change is a test expectation with no screen or styling change, so no rule of it was applied.
- `guidelines/testing.md` (named by the slice's *Read* and the orchestrator's note, which asked for it to be read whole): **not read** by me. This is a gap in my work: the slice names it and I did not follow the orchestrator's instruction to read it whole.
- `guidelines/coding.md` and `src/browser/AGENTS.md` (named by the slice's *Read*): not read.
- `tests/sim/data.test.mjs:96-171` (named by the slice's *Read*): not read in full; the region order and counts were taken from `src/browser/sim/data/maps.ts` instead.
- `foundations/decisions.md:6366-6379` (D-466, named by the slice's *Read*): not read; only the comment of the test and the data header were consulted.
- `.runs/task-cycles/stopnie-drabiny/task.md:30` (named by the slice's *Read*): the handoff's Goal and the plan were the basis; the task line was not re-read in this run beyond a `sed` of lines 25-40, which included line 30.

## Searches not found or unclear

- The handoff's "Las · 0 z 11" does not match the base's actual output (15) or the expectation it gave (10). Resolved as above; the orchestrator should correct the figure in the cycle's notes.
- Nothing else not found.
