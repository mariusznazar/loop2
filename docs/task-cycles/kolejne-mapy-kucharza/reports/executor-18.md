# Report: executor of slice 18

**Status:** done

## Change

Commit `9fed0c338` on base `4beed300e`.

| File | + | - |
|---|---|---|
| `guidelines/testing.md` | 1 | 1 |
| `tests/sim/carried-journey.test.mjs` | 5 | 2 |
| `tests/sim/carried-save.test.mjs` | 1 | 1 |
| `tests/sim/carried-versions.test.mjs` | 27 | 19 |
| `tests/sim/saved-game-fight.test.mjs` | 1 | 1 |
| `tests/sim/saved-game-pieces.test.mjs` | 2 | 1 |
| `tests/sim/saved-game-spells.test.mjs` | 4 | 4 |
| `tests/sim/saved-game.test.mjs` | 19 | 9 |

- `carried-versions`: the document of 52 joins the cases of 50 and 51 (programs, functions, „Idź”, run and journey
  ended, strict load refuses) and the case of the stew and „Las — wykrot” of 51. The pace of journeys is now a value
  per version: 1 for 50 and 51, as before, and 2 for 52, whose document holds 2.
- `carried-journey`: 52 in the two lists of older documents and in the case of the pace, as one that keeps its own.
  The title of that case now says so.
- `carried-save`: 53 in the list of versions with no sentence about the changed fight.
- `saved-game`: 52 among the refused versions in all three places, a small document of 52, `pemmican` and
  `herbBroth` in `withCatalogItems`, the comments of six dishes and of the current version.
- `saved-game-pieces`, `-spells`, `-fight`: the version is 53. The list of `pieces` ended at 50 though its comment
  promises every version before the current one, so 51 went in with 52.
- `guidelines/testing.md`: "wersje 50 i 51 mogły ją mieć" is now "starsze wersje od 50 mogły ją mieć", which the
  next raise does not make stale.

No assertion was removed or weakened.

## Checks

Each `npm test -- tests/sim/<file>.test.mjs` ran alone through `heavy.py`, after a loop that waits for 5 GB of memory and disk.
"Before" is the state measured by slice 17 (its report, "Left failing for Slice 18"); I did not run it again.

| File | Before | After |
|---|---|---|
| `carried-versions` | 0 | 0 (108 tests) |
| `saved-game` | 1 | 0 (112 tests) |
| `saved-game-pieces` | 1 | 0 |
| `saved-game-spells` | 1 | 0 |
| `saved-game-fight` | 1 | 0 |
| `carried-save` | 0 | 0 (55 tests) |
| `carried-journey` | 0 | 0 (16 tests) |

- `git grep -n '\b52\b' -- tests/sim`: no line calls 52 the current version, save the header of
  `carried-document-52.mjs`, which says where it *was* the current one.
- `python -B .the-way/elements/common/foundation_check.py`: 0, "0 errors".
- `npx eslint` on the changed tests and `npx prettier --check`: 0.
- After the run of `saved-game` was queued, I only re-wrapped lines of one comment in its file; not run again for that.
- Not run: the full suite, `tests/quality`, `tests/view`, other files of `tests/sim` (outside my *Checks*).
- No check ran longer than 15 minutes; the longest, `saved-game`, took about 3. No long measurement is left.

## Own-work check

Requirement most at risk: the new cases of 52 must catch a loss, since they passed at once. In the built
`dist/browser/sim/carried-save.js` I made the reader ignore `journeyPace` and ran the two files with `node --test`:

- `carried-versions`: exit 1, failing only in the case of version 52.
- `carried-journey`: exit 1, failing only in the case of the pace.
- With the file restored, `carried-journey`: exit 0. Product source was not touched.

**Walk:** none. The slice changes tests and one sentence of a guideline, no behaviour a user sees.

## Choices

- 52 joined the loop of 50 and 51 with a pace per version. Rejected: a case of its own, which would copy about 50 lines.
  Cost if wrong: one table of three rows.
- The cases do not assert that neither new dish nor new map appears in a carried game of 52. Slice 17's probe showed
  it once; I did not search the foundation for a sentence that would hold it. Cost if wrong: two assertions to add.

**Reaches beyond the dispatch:** `src/browser/sim/carried-save.ts:635-660`, to confirm that a version before 52 holds no
pace of journeys; `carried-document-50/51/52.mjs` by search, for the pace, the stew and the solved maps; slice 17's
probe beside its report.

**Working copies:** `.runs/executor-18/` of the slice's worktree (edit script, run scripts, logs, a copy of one built file);
removed, no remainder. The log of `npm ci` stood for a moment in `.runs/` of the task's worktree, and was removed.

**Other places that state what changed:** searched "version"/"wersja"/`SAVED_GAME_VERSION` with 50 to 53 and "four dishes"/
"cztery potrawy" over the tracked files without `.the-way`. Every place listed by slice 17 is settled; none other found.
No code was taken over.

**Unread material:** the test files of my *Change* were read by search and in the passages around each change, not
whole, though the plan allows that only for the large one. `guidelines/coding-saved-game.md` only in the range of the *Read*.

**Searches not found or unclear:** the handoff's section "Foundation entries of your Read, ranges as they stand now" is
empty; the plan's ranges matched.
