**Status:** done with concerns

One test of the second command of *Checks* still fails. It fails on the base of the slice too, and its file belongs to a later slice of the plan.

## Commits and files

Commit `767fad517` on `task/walka-z-zapowiedzia` (base of the slice `4610e12a3`). No file under `src/` changed; the version stays 44.

| File | + | - |
| --- | --- | --- |
| `tests/sim/carried-document-44.mjs` (new) | 2195 | 0 |
| `tests/sim/saved-game-fixture.mjs` | 5 | 5 |
| `tests/sim/saved-game.test.mjs` | 7 | 6 |
| `tests/sim/carried-versions.test.mjs` | 33 | 12 |
| `tests/sim/completed-understanding.test.mjs` | 2 | 3 |
| `tests/sim/program-closed-lists.test.mjs` | 1 | 1 |
| `tests/sim/gear-wear.test.mjs` | 0 | 1 |
| `tests/sim/carried-decisions.test.mjs` | 2 | 1 |
| `tests/sim/rule-pick-data.test.mjs` | 3 | 1 |
| `tests/sim/rule-conditions.test.mjs` | 1 | 3 |

## Checks

- `heavy.py -- npm run build` in the worktree: run before the tests, on unchanged `src/`; the test runs below read its `dist/`. Its exit code was not captured apart from the output tail, which showed no error.
- First command of *Checks* (8 files), after only the fixture and `saved-game.test.mjs` were edited: exit 1, 312 tests, 271 pass, 41 fail (the expected failures: closed lists, `kickPaw`, emptied trees).
- The same command after all edits: exit 0, 311 tests, 311 pass. One test fewer is the removed `kickPaw` subtest of `rule-conditions.test.mjs`.
- Second command of *Checks* (11 files): **exit 1**, 145 tests, 144 pass, 1 fail: `tests/sim/saved-game-functions.test.mjs:131` "a game that never had a function has the document of version 43 but for its number" (`shape` instead of loaded).
- On the base: `node --test --test-concurrency=2 tests/sim/saved-game-functions.test.mjs` in a worktree of `4610e12a3` with the current `dist/` (the slice changes no source): exit 1, 17 tests, 10 pass, 7 fail, this one among them. The slice's fixture repairs the other 6.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 131 errors, every one "the quotation stands in no binding sentence"; none names a file of this slice's *Change*.
- Prettier `--check` and ESLint on the changed files: exit 0.
- Not run: the full suite (by the handoff).

## The failing test, for the slice that owns it

The plan's later slice with `tests/sim/saved-game-functions.test.mjs` in its *Change* (found by `rg` for the file name in `plan.md`) has to repair two places:
- line 131: it loads `DOCUMENT_OF_43` relabelled as version 44 through the strict load. That document holds `kickPaw` and `pawKick`, which today's data do not.
- lines 366-368: the same relabelled document with a composed number put in expects `SHAPE`. It **passes now for the wrong reason**, since the document is refused for `kickPaw` whatever number it holds. No test failure shows this.

`DOCUMENT_OF_44` holds the same two identifiers, so it is no replacement there.

## Own-work check

Requirement most likely missed: the copy is the document "as it stands on the base of this change", and the fixture differs from it only by the replaced action and branch. Checked:
- the body of `carried-document-44.mjs` against `DOCUMENT` of `git show 3d32afc5d:tests/sim/saved-game-fixture.mjs` with `diff`: identical;
- a probe (`node .runs/executor-6/probe.mjs`, exit 0): `DOCUMENT` deep-equals `JSON.stringify(DOCUMENT_OF_44)` with `"kickPaw"` replaced by `"gale"` and `"pawKick":1` by `"heavierKick":2`; `loadSavedGame(DOCUMENT_OF_44)` gives `ok: false`; `carriedSave` of the copy relabelled as version 43 gives `carried`, `lost` `[]`, emptied trees `["kicking"]`.

`carried-document-44.mjs` is imported by no test yet; Slice 20 carries it, as the plan says.

## Walk

The change alters no behaviour a user sees: it touches only tests and test data.

## Choices

- The fixture's replacement action is `gale` („Zawierucha”), in the program rule, the fight record and the Understanding, so the list keeps 25 actions. Rejected: `kick`, already on the list, which would repeat it or shorten it. The record holds a turn of `gale` with damage 0, as it held for the kick. Cost if wrong: an edit of test data.
- The replacement branch is `heavierKick` with 2 ranks in „Kopanie”. Rejected: `legSweep`. Cost if wrong: the same. It is also added to the branches the precondition of the load test requires, now six without a number beside it.
- `carried-versions.test.mjs`: one helper `emptiedTreesOf(version)` writes out the emptied tree of Ala (dodging in version 31, kicking from 32 on). The expected programs of version 43 are its own with `"kickPaw"` replaced by `"kick"`, with a precondition that they hold `kickPaw`.
- `carried-decisions.test.mjs`: a carried game of version 33 now also gets `opponentPrepares`.
- `completed-understanding.test.mjs`: the comment over the set of combat no longer names D-771 among the decisions whose branches open something.
- The header comment of `carried-document-44.mjs` names commit `3d32afc5d` (the task base, on `main`), where the fixture is the same as on the slice base.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`: the method sends a slice there.
- `src/browser/sim/data/conditions.ts`, `skills.ts`, `actions.ts`, `branches-without-number.ts`, `former-names.ts` (diffs and passages): to know what went and what to take in its place.
- `foundations/decisions.md`: D-771, D-772, D-545, D-1244, D-1245, for the comments and expectations.
- `plan.md`: `rg` for `saved-game-functions` and `carried-document-44` only.

## Working copies

`.runs/executor-6/` in the worktree (a git worktree `base`, test outputs, an edit script and the probe): removed, and `git worktree prune` run. The probe is described above.

## Other places that state what changed

Searched `tests/` with `git grep` for `kickPaw`, `pawKick`, `agileDodge`, `parry`, „Kopnij w łapę” and „seven trees/branches”. Changed only in the files of *Change*. Named only, all outside *Change*, as places that still use what went (some on purpose, as `former-names.test.mjs`, and `parry` in the made-up data of `completed-understanding.test.mjs`):
- `tests/sim/`: `breastplate`, `combat-discovery`, `combat-spells`, `counter`, `data`, `deeper-branches`, `encounters`, `former-names`, `fox`, `pressure`, `shield`, `skills`, `spells-data`, `throw`, `tiers`, `weakening`, `weapon-powers` (`.test.mjs`);
- `tests/view/`: `branch-fight-movements`, `branch-picks`, `character-skills`, `combat-line`, `creature-movements`, `drawings-list`, `gear-editor`, `icons`, `program-editor`, `rule-pick-view`, `rule-picks`, `scene-fight-frame`, `scene-picture`, `scene-timeline-fight`, `spells-pick` (`.test.mjs`).

The title and comment of `carried-versions.test.mjs` about the "seven trees" of the mage of version 31 stay: that document holds seven.

## Unread material

`tests/sim/saved-game.test.mjs` was read at lines 1-340 and 3900-3980; `saved-game-fixture.mjs` was read whole, in three parts; `carried-versions.test.mjs` at 1-30, 80-1198; the other changed test files only at the passages changed and around them, not whole.

## Searches not found or unclear

- `foundations/decisions.md`, D-771 still stands as a binding entry about „Kopnij w łapę”, which the data no longer hold; D-772 does not name „Kop w łapę”. Whether D-771 is to be marked or removed was not settled by anything this slice read.
- The second command of *Checks* holds `saved-game-functions.test.mjs`, which fails on the base and is in the *Change* of a later slice.
