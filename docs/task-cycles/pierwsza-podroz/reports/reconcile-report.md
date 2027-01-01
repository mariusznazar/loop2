# Report — the merge of main into the task branch

- **Status:** done with concerns (one browser case timed out once, then passed twice; see Checks)
- **Commit:** `051a51407bf313dfad7ef972a51ec059db5eb812`, parents `48d6b4d4c` (this branch) and `822823192` (`origin/main`). Not pushed. Branch `task/pierwsza-podroz-s35`.
- **Size:** against this branch 130 files, +5417 −742; against main 194 files, +15778 −2321.
- Files changed beyond what main changed: `src/browser/sim/carried-save.ts` (one comment), `tests/flaky-tests.md`, `tests/sim/carried-document-51.mjs` (new), `tests/sim/carried-fields-51.test.mjs` (new), `tests/sim/carried-journey.test.mjs`, `tests/sim/journey-run.test.mjs`, `tests/view/journey-body.test.mjs`.

## Conflicts

| File | Resolution |
|---|---|
| `guidelines/testing.md` | This branch's sentence, extended: versions 50 and 51 could hold a journey. |
| `src/browser/view/body-row.ts` | „w każdej krainie” in a journey (this branch) with main's one sentence of the working dish, `working`. |
| `src/browser/view/fed-lines.ts` | Both imports: `fedGroupOf` and `ShownRun`; main's `fedLabel` takes a map run. |
| `src/browser/view/fed-row.tsx` | Main's `fedLabel(run)`; a journey returns nothing before it, since those fed are data of a map. |
| `src/browser/view/rule-panel-edits.ts` | Main's `map` in place of `solving`, read by this branch's `mapRun`, so none in a journey. |
| `src/browser/view/rule-panel.tsx` | Main's prop `map`, this branch's `copy` that is off in a journey. |
| `src/browser/view/scene-picture.ts` | Main's log for the wanderers alone, this branch's guard for a journey. |
| `src/browser/view/send-lines.ts` | Imports of both. |
| `src/browser/view/terrain-picture.ts` | This branch's split into functions; the icon of those fed comes from main's `fedGroupOf`, in `standingOn`, on a map alone. |
| `tests/sim/carried-document-50.mjs` | This branch's document. Compared by value: without its journey it equals main's document of 50, so nothing of main's is lost. |
| `tests/sim/carried-fields-fixture.mjs`, `tests/sim/saved-game-documents.mjs` | Comments alone; this branch's. |
| `tests/sim/carried-versions.test.mjs` | The two tests of version 50 joined into one, run for 50 and 51, with the assertions of both. Main's „holds no journey” is replaced by the return of the journey, since the document kept holds one. |

Joined by git without a conflict, yet wrong, and mended: `src/browser/view/tile-list.ts` read `MAPS[run.mapId]` for a journey too; `terrain-picture.ts` still named the removed `FED_GROUP`.

## The saved game

`SAVED_GAME_VERSION` is 52. Version 51 has `tests/sim/carried-document-51.mjs`, frozen from `WITH_JOURNEY` of main's fixture at `822823192` and compared with it by value, and its file of the fields. The number is brought in line in the fixture, in the tests of the dish, the fight, the pieces, the spells, the whole saved game and the carrying, and in the comment of `carried-save.ts` („before 52”). The reader compares no new version, so `GROUPS_FROM` stays. A save of 50 or 51 gets the pace „1×”, „Idź — obóz” where „Las — głębiej” is solved, and its journey ends as a return.

## Behaviour of the two sides together

- **Words:** no text this task added says „wędrowcy”; the search is below. The entry D-368 and the styleguide, which both sides changed, hold both changes.
- **Resources and the table of tiles:** main adds no resource, so a land offers what it did and the table keeps its six columns; the phone layout is measured by the two browser files.
- **„Las — wykrot”:** its region is Las, its kind `lair`, so it is not the first map of any land's kind and the scene of a journey stays. Its temperature and resources lie within the bounds of the land Las.
- **Those fed:** a journey has none. „Nakarm”, raw meat too, and „Idź — podopieczni” are refused there with „nie ma tu podopiecznych”; a new test holds it.
- **Gulasz:** in a journey it stands under health and its explanation names „Uderz”, as on a map; a new test holds it.
- **The card of a journey** takes no warning „nie oprawia zwierząt”, as the task asks for no warnings there.

## Checks

| Command | Exit | Result |
|---|---|---|
| `npx tsc -p <config> --noEmit` for browser, sim, drawings, kitchen-sink, server | not recorded | no error printed |
| `eslint`, `prettier --check` on the changed files; `node tests/quality/eslint-size-rules.mjs` | not recorded | no complaint; 0 over a threshold |
| `node --test --test-concurrency=2 <files>` after `npm run build`: saved game, carrying, journeys, those fed, dishes, body row, drawing, scene, rule panel, cards, end window | 1 | 3 failures, all in tests I had just written or that compared 50 with the document of today |
| the four files with those failures or changed after that run (`carried-journey`, `carried-versions`, `journey-run`, `journey-body`) again | not recorded | 148 pass, 0 fail |
| `node --test` on `carried-fields`, `carried-version-groups`, `tests/balance/fingerprint` | 0 | 27 pass |
| `npm test -- tests/invariants/test_new_mechanic_entries.py`, `…/test_simulation_type_check.py` | not recorded | OK |
| `heavy.py --free 6 -- npm test -- tests/browser/journey.test.mjs` | 0 | 6 pass |
| `heavy.py --free 6 -- npm test -- tests/browser/screen-layout.test.mjs`, run 1 | 1 | 35 pass, 1 fail: „programs fits the computer layout…”, `page.goto: Timeout 15000ms` |
| the same, runs 2 and 3, with no other test of mine beside | 0, 0 | 36 pass each |
| `foundation_check.py`, `check_instructions.py` | not recorded | 0 errors each |

„Not recorded” means the output was read but piped, so the exit code was not seen.

The three failures: the equality of the team of version 50 with today's document (today's has two portions of gulasz; the test now reads the same document under both versions, and for 51 too), a wrong path to the chest in my test of 51, and a plain space in place of a hard one in my test of the dish line.

The log of browser run 1 is `reconcile-browser-run-1.log` beside this report. Its cause is not known; `carried-fields.test.mjs` ran beside it, which is a guess at the cause. By the rule of `guidelines/testing.md` the case is entered in `tests/flaky-tests.md`.

**Not run:** the whole `npm test`, whole `tests/sim` and `tests/view`, `tests/quality` and the files `tests/sim/carried-sweep-*.test.mjs` (limits of the handoff; CI runs them). The layout of a phone was measured by the browser tests; nobody looked at a screen by eye after the merge, and no walk was made.

**Own-work check:** the requirement most at risk was that an old save of 51 loads into 52. The test of version 51 showed its programs, functions, gulasz in the chest and the solved „Las — wykrot” kept.

## Choices

- Document of 50 with a journey kept in place of main's without one. Rejected: both files; the second adds nothing. Cost if wrong: one more file.
- Document of 51 frozen with a journey, as this branch did for 50, though no player could start one in 51. Rejected: without. Cost if wrong: none to the player.
- No open question of behaviour was left.

## Other places that state what changed

- Version numbers 50 and 51 searched in `src/browser`, `tests/sim`, `tests/view`, `tests/browser`, `balance`, the foundation, guidelines and skills: changed as above; no foundation entry names the current number.
- „wędrowc…”, „wędrowiec” in `src`, `balance`, `scripts`, the foundation, guidelines, README and both skill folders: what stays names the group of „Las — rozstaje” or main's own wording. `FED_GROUP`, `FED_LABEL`: none left.
- The two copies of the skills are the same.
- Code taken over: none.

## The rest

- **Defects left uncorrected:** none met.
- **Reaches beyond the dispatch:** `guidelines/coding-saved-game.md`, for the method of a raised version; main's diff of `src/browser`.
- **Unread material:** `guidelines/styleguide-browser-view.md` (only the entries both sides changed), `guidelines/coding-browser-module.md` and `guidelines/coding-simulation-module.md` (only main's addition); the merge adds no look.
- **Searches not found or unclear:** none.
- **Working copies:** `.runs/slice-35/.runs/reconcile/` removed.
