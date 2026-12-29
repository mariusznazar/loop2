# executor-10 — Slice 10, the game remembers a working dish, and the save reads it

**Status:** done with concerns

The slice is made. Seven tests of `tests/sim/` that the slice's *Goal* does not announce as left
failing still fail; each of them either fails on the slice's base too, or waits for the documents of
the current version that Slice 12 writes.

## Files and commit

Commit `7a4ee254e` "feat: :sparkles: hold a working dish, the camp's embers and a cooking stream in the saved game".

| File | Added | Removed |
|---|---|---|
| src/browser/sim/types.ts | 21 | 0 |
| src/browser/sim/random.ts | 3 | 1 |
| src/browser/sim/run.ts | 2 | 0 |
| src/browser/sim/camp-state.ts | 11 | 2 |
| src/browser/sim/saved-game.ts | 49 | 9 |
| tests/sim/saved-game-dish.test.mjs (new) | 260 | 0 |
| tests/sim/camp-fixture.mjs (outside *Change*) | 2 | 0 |
| tests/sim/camp-minutes.test.mjs (outside *Change*) | 2 | 0 |
| tests/sim/camp-programs.test.mjs (outside *Change*) | 1 | 1 |
| tests/sim/reset-scope.test.mjs (outside *Change*) | 10 | 1 |
| tests/sim/saved-game-pieces.test.mjs (outside *Change*) | 2 | 2 |
| tests/sim/saved-game-spells.test.mjs (outside *Change*) | 3 | 3 |

## What was made

- `MapRun.dish`, `MapRun.cookingRandom`; `CampCharacter.dish`, `CampCharacter.cookingRandom`;
  `Camp.emberMinutesLeft`, `Camp.embersUsed`; type `WorkingDish = { item, minutesLeft }`; stream `cooking`.
- `SAVED_GAME_VERSION` 38 to 39. The reader takes every new field strictly, and both fields of a
  campfire of a map (slice 9's defaults removed).
- Slice 9's reader change checked against `guidelines/coding-saved-game.md`: it filled in missing keys
  ("Brakujących kluczy nie uzupełniaj") and refused the campfires the game itself wrote. Both are fixed.
- No code was needed for the meeting of the cook in an older game: the existing completion gives the two
  cookings, the two dishes and the tree (held by a test and seen in the walk).

## Small mismatches of the plan, adapted

The *Goal*'s list of tests left failing omits tests that the version raise and the new fields break. Five
that passed on the base I changed (the version literal 38 to 39, with 38 added to the refused versions of
`saved-game-pieces`; the new fields in hand-built camps). Cause of each change: the requirement (version
raise, new fields). No assertion was weakened. `camp-fixture.mjs` got the two new fields of an entry.

## Checks

| Command | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test tests/sim/saved-game-dish.test.mjs` before the code | 14 of 14 fail |
| the same after the code, first version of the test | exit 1, 6 fail: the test's own document lacked the two cooking minute kinds and the two dishes in the backpack; fixed in the test, then 14 of 14 pass |
| final run: `node --test --test-concurrency=2 tests/sim/{saved-game-dish,random,simulation-randomness,map-run-repeatability,camp-return,camp-minutes,completed-understanding,carried-save,camp-programs,reset-scope,saved-game-pieces,saved-game-spells,camp-together,camp-energy,camp-lantern,camp-landing,camp-pick}.test.mjs` | 293 tests, 292 pass, 1 fails (`carried-save`, below) |
| wide run before the last test fixes: all `tests/sim/*.test.mjs` and the `tests/view/` files that load or build a saved game | 3880 tests, 81 fail: 69 in the files the *Goal* announces, 5 fixed afterwards, 7 below; no view test fails |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 3 errors, `tests/sim/campfire-embers.test.mjs:90,103,113` "the quotation does not begin a sentence of `D-1024`"; the same 3 on the base |
| `npx prettier --check`, `npx eslint` on the changed files | pass |

Not run: `npm test` (forbidden on this computer), mutation testing (the reviewer's).

## Tests still failing that the *Goal* does not announce

| Test | On base | Why it fails now | Who can repair it |
|---|---|---|---|
| `carried-save` "the full document of the current version, carried, ..." | fails (`makerWord` "kucharz", expected "rzemieślnik") | the same, and `rescued` false because `DOCUMENT` is still version 38 | the defect below, and Slice 12 |
| `carried-fields` "every field of a full document of the current version ..." | fails | `DOCUMENT` is not of the current version | Slice 12; `tests/sim/carried-fields-fixture.mjs` will also have to list or carry the new fields |
| `completion` "a map run with a streak of 479 ..." | fails | expected campfire lacks slice 9's ember fields | a correction of slice 9 |
| `data` "the campfire holds its name, costs, ..." | fails | expected data lack slice 9's `emberMinutes` | a correction of slice 9 |
| `saved-game-admitted` "on Martwa strefa, what only a suppressed skill gives ..." (line 332) | fails | hand-built campfire `{at, minutesLeft}`, which the strict load now refuses | add the two fields to the test |
| `saved-game-suppression`, two tests (lines 403 and 553) | fail | the same hand-built campfire | add the two fields to the test |

The third `saved-game-suppression` test that fails on the base (line 272, campfires the game itself makes) passes now.

## Own-work check

Requirement most likely unmet: "the reader takes each field strictly" for the embers of a campfire of a
map that the game itself wrote. Checks: `saved-game-dish` (a burning campfire, one with embers, one used,
in a manual run, a loop's run and the camp) passes; in the browser a saved game with a lit campfire was
reloaded and came back with it.

## Walk

The slice alters one thing a player sees: a saved game of version 38 is now carried as an older one.
Checked on Windows 11, headless Chromium through Playwright CLI, `npm run local` at
`https://127.0.0.1:57792`. The documents were composed with the simulation's functions (version 38 with
the base's build) and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| a game of version 38 with the cook met loads, with the notice of a new version and the team kept | browser, load of the save | passed: „Gra ma nową wersję. Twoje postacie, skrzynka i programy zostały.", the cook kept |
| it holds the cooking, both dishes and the tree | browser, screen „Wiedza", three tabs | passed: „Ugotuj", „Ugotuj garnek", both dishes, „Gotowanie · 4 gałęzie" |
| a game of version 39 with a lit campfire, a working dish and embers at the camp loads with no refusal | browser, load of the save | passed, no notice of a damaged save |
| the map run goes on and the page saves it back; after a reload the campfire, the dish and the camp's embers stand | browser, „Wznów", reload, `GET /api/saved-game` | passed: version 39, campfire 39 minutes, `berrySoup` 100, camp embers 30, „przy ogniu" |
| side observation | console | no `uncaught` or `saved-game-load` line |

What I did not check: the phone layout (no screen changed); the effect of a dish and the camp's embers
(none yet, later slices); the dish's minutes do not fall, as the slice gives no effect. No screenshot:
no screen changed.

## For later slices

- The reader refuses embers under a burning fire, on the map and at the camp (as it does for the furnace).
  `campfireAfter` in `src/browser/sim/camp-landing.ts` does not touch the camp's embers today; the slice
  that gives the camp embers has to set `emberMinutesLeft` to 0 on a lighting and a feeding (and
  `embersUsed` to false on a lighting), or the game writes a save that its own load refuses.

## Choices

| Choice | Rejected | Cost if wrong |
|---|---|---|
| the camp's fields are named `emberMinutesLeft`, `embersUsed`, as a `Campfire`'s | `campfireEmberMinutes`, `campfireEmbersUsed` | a rename before the version reaches a server |
| embers above 0 while the fire burns are refused, at the map and the camp | load them as stored | a later slice that breaks the agreement gets a refused save |
| `embersUsed` true with embers left is loaded as stored | refuse it | none known; no rule of this slice sets the order |

## Other places that state what changed

Searched: `extractionRandom` (every place that lists the generators), the sentence „żar pieca tylko w
piecu", `SAVED_GAME_VERSION` and the literal 38 in the tests of the version.

- Changed outside *Change*: the six test files above.
- Named only: `guidelines/coding-saved-game.md:106` lists the agreements of a document's own fields and
  names the furnace's embers alone; it should also name the campfire's embers, on the map and at the camp.
- Named only: `tests/sim/carried-fields-fixture.mjs` (the list of skipped fields), `tests/sim/saved-game-fixture.mjs`
  and the documents of the current version (Slice 12).

No code was taken over from existing code; `embers` serves both kinds of campfire. `saved-game.ts` is one
of the two files the rule of size excepts (D-425); no function went over 200 lines.

## Defect outside my scope

`src/browser/sim/carried-programs.ts:73-83`, `passedOverWords`: it takes as "the maker" the first other
archetype with a skill the mage lacks. Since slice 8 gave the cook the predisposition `cooking`, that is
the cook, so the notice to the player would say „kucharz" where it means „rzemieślnik". The test
`carried-save` shows it, on the base of this slice too.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, for the walk.
- `tests/sim/saved-game-fixture.mjs`, `carried-save.ts`, `camp-state.ts` readers and the test files named
  above, by search, for the carried reader and the fixtures.
- `tests/quality/eslint-size-rules.mjs` and D-425, for the rule of size.

## Working copies

`.runs/executor-10/` held a worktree of the base (`base/`, with a junction to `node_modules`), edit
scripts, the composed documents and the outputs of the runs. Removed, the worktree pruned;
`node_modules` of the task's worktree checked whole after it (`npm ls` exit 0, no package missing). The
local game was stopped and the browser closed.

## Unread material

None. `task.md` and the foundation entries were read at the ranges named.

## Searches not found or unclear

None.
