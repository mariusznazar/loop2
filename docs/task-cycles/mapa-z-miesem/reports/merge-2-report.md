# Merge 2 — `origin/main` into `task/mapa-z-miesem`

**Status:** done with concerns (announced saved-game failures stay; five cases of main's new
`tests/sim/saved-game-journey.test.mjs` join them until Slice 15).

## Commits and files

- `fd07acd53` merge of `origin/main` (`cfd1bea36`) into `22d58befa`. Nothing pushed, nothing rebased.
- No textual conflict (`foundations/decisions.md`, `foundations/glossary.md` and
  `src/browser/sim/types.ts` merged by git). No file was edited by hand. The files and line counts
  are those of `main`: `git diff --stat 22d58befa fd07acd53` (52 files, +5090 -499).

## Conflicts of meaning

- „wędrowcy”: `main` adds no new use of the word as the general word. No file the merge changed has
  a different count of `[Ww]ędrow*` than on `22d58befa`. The identifiers `walkToWanderers` in main's
  tests are identifiers and stay. The sentences in the *Rejected* of decisions that say „Idź — wędrowcy”
  stood so on `22d58befa` already and are not of this merge.
- Lists of maps, dishes and items: the saved game's reader asks a backpack for every item of the
  data, so the documents of `main` that lack `stew` are refused as `shape` (below).
- Decision numbers: `main` adds D-1450 and D-1451; no collision with D-1330 or D-1331, and no number
  stands twice in `foundations/decisions.md`.
- Version: the merged `SAVED_GAME_VERSION` is `main`'s 50. This task takes 51, in Slice 15.

## Checks

| Command | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | both `05c7b272` |
| `npm run typecheck` | 0 errors shown |
| `npm run build` | built (the tests below ran on it) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn, 148 info |
| `heavy.py -- node --test --test-concurrency=2 <the test files the branch or main changed, by name, in tests/sim, tests/view, tests/balance>` on the merged tree | 1807 tests, 1752 pass, 55 fail (about 4 minutes) |
| the six failing files on `22d58befa` (five exist there) | 147 tests, 97 pass, 50 fail: the same 50 names as on the merged tree |
| the same files on `origin/main` | cut by my 200 s `timeout` (exit 124, 75 tests, `saved-game.test.mjs` unfinished): not a result |
| `node --test tests/sim/saved-game-journey.test.mjs` on `origin/main` | 35 of 35 pass |

The 55 failures of the merged tree: `saved-game` 35, `saved-game-fed` 7, `saved-game-dish` 6,
`saved-game-journey` 5, `carried-fields` 1, `saved-game-fight` 1. Every other file of the batch
passes, the lists of maps, items and dishes in `tests/view`, `tests/sim` and `tests/balance` included.

**Not run:** the whole test set, `tests/quality`, test files neither the branch nor `main` changed.

### The five new failures, and their cause (verified)

`tests/sim/saved-game-journey.test.mjs`: „a journey that goes on loads paused …”, „each document with
a journey … loads and saves back”, „the manual map run and the earning loops load beside a journey as
without one”, „a journey whose character is not in the team … is refused …”, „a character on a tile not
revealed … load …”.

Cause: the backpacks of `DOCUMENT` and `WITH_JOURNEY` of `tests/sim/saved-game-fixture.mjs` have no
`stew`, and the load refuses them as `shape`. Probe, reverted afterwards with
`git checkout -- tests/sim/saved-game-fixture.mjs`: appended to the fixture

```js
const probeWalk = (v) => {
  if (!v || typeof v !== "object") return;
  if (!Array.isArray(v) && "mossBrew" in v) v.stew = v.mossBrew;
  Object.values(v).forEach(probeWalk);
};
[DOCUMENT, HEADQUARTERS, WITH_JOURNEY].forEach(probeWalk);
```

and `node --test tests/sim/saved-game-journey.test.mjs` then passes 35 of 35. Without `WITH_JOURNEY`
in the list the same five fail. Not `main`'s fault and not a fault of the merge: Slice 15's fixture
repair covers it.

## What Slices 15 and 16 of `plan.md` should now name (plan not edited)

**Slice 15**

- *Goal:* `main` holds version 50 (it brings the journey), not 49; the version becomes **51**. A game
  saved at 50 is carried whole, its journey treated as the reader of `main` treats a journey of another
  version (`guidelines/coding-saved-game.md`, „Podróż po wczytaniu”: one going on ends as a safe return,
  D-546, D-1010). The carried document is that of 50. Add `tests/sim/saved-game-journey.test.mjs` to the
  tests that pass again by the fixture; the stew goes into the backpacks of `WITH_JOURNEY` too, not
  only of `DOCUMENT` and `HEADQUARTERS`.
- *Change:* `tests/sim/carried-document-50.mjs` (from `DOCUMENT` of
  `tests/sim/saved-game-fixture.mjs` at `cfd1bea36`, where 50 was current) and
  `tests/sim/carried-fields-50.test.mjs`, in place of the `-49` pair, which `main` already holds;
  the pattern is `carried-document-49.mjs` with `carried-fields-49.test.mjs`.
  Consider `guidelines/testing.md` (about line 189): it says the journey documents are walked only for
  the current version „bo wersje do 49 podróży nie mają”, while version 50, once carried, has journeys.
  Whether `DOCUMENT_OF_50` must hold a journey (`WITH_JOURNEY`) for its fields to be checked as carried
  is the slice's to decide; `DOCUMENT` itself holds none (its comment in the fixture).
- *Read:* `guidelines/coding-saved-game.md:136-299` and `:400-418`; `foundations/decisions.md:4128-4179`
  D-206, `:4681-4699` D-549; `foundations/invariants.md` save-version (from 1088), saved-game-reader
  (from 1438), former-identifiers (from 1448); `src/browser/sim/carried-save.ts:78-90` the version
  limits and `:710-725` the versions the reader carries; `tests/sim/carried-fields-fixture.mjs:370-405`
  the skipped fields of a journey.
- *Checks:* `carried-fields-50.test.mjs` written first; add `npm test -- tests/sim/carried-fields-49.test.mjs`,
  `tests/sim/saved-game-journey.test.mjs`, `tests/sim/carried-journey.test.mjs`.

**Slice 16**

- *Goal:* the tests know **51**, and 50 among the carried ones.
- Places that name 50 as the current version: `tests/sim/saved-game.test.mjs` (about 335 and 865, and
  the test at 321), `saved-game-pieces.test.mjs:284`, `saved-game-spells.test.mjs:261-264, 767`,
  `carried-save.test.mjs:197`; also `saved-game-dish.test.mjs:25` and `saved-game-fight.test.mjs:148`,
  and the fixture's comment and `version` (`saved-game-fixture.mjs:304, 309, 2815`), which are
  Slice 15's files or need to be in one of the two.
- `carried-versions.test.mjs` gains the case of `DOCUMENT_OF_50` (the case of 49 stands at about 1387;
  the header comment at 1-11 lists the documents).
- *Read:* `tests/sim/saved-game.test.mjs:311-350` and `:863-900`, in place of the old ranges.
- *Checks:* the last one becomes `git grep -n '\b50\b' -- tests/sim` leaves no line that calls 50 the
  current version.

## Report fields

- **Own-work check:** the requirement most at risk — both sides hold, so no failure but those of the
  missing `stew` and version work. Check: the failing names of the merged tree against `22d58befa`;
  only the five journey cases differ, and the probe above shows their cause.
- **Walk:** none; a merge between slices, the walk is Slice 17's.
- **Reach beyond the dispatch:** `plan.md`, Slices 15–17, to say what 15 and 16 should name;
  `.runs/task-cycles/mapa-z-miesem/` listed once to find it.
- **Working copies:** `.runs/merge-2/before` (worktree of `22d58befa`) and `.runs/merge-2/main`
  (worktree of `origin/main`), each with `.the-way` populated and `npm ci` through the queue; both
  removed with `git worktree remove --force`, then `git worktree prune`; the directory `.runs/merge-2/`
  with its scripts and outputs removed. `dist/browser/sim/saved-game.js` was edited for a moment to
  print where a load refuses, and restored from its copy.
- **Other places that state what changed:** none; the merge states nothing of its own.
- **Unread material:** `.the-way/task-cycle/change/SKILL.md` read whole; no other file of the dispatch.
- **Searches not found or unclear:** none.
