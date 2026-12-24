# Executor report, slice 26: the scuffle leaves the data and the fight's drawing

## Status

done

## Commits and files (805ae614..f1f23da2, added / removed lines)

- `8a8bb3da` refactor: take the scuffle out of the data and the fight's drawing
- `f1f23da2` docs: close the list of the scene's layers after the scuffle's cloud (one line of the styleguide)

| File | + | - |
| --- | --- | --- |
| `README.md` | 1 | 1 |
| `guidelines/styleguide-browser-view.md` | 2 | 2 |
| `src/browser/drawings/drawings-list.ts` | 3 | 2 |
| `src/browser/sim/data/scene.ts` | 8 | 12 |
| `src/browser/view/credits.ts` | 2 | 5 |
| `src/browser/view/scene-fight.ts` | 13 | 42 |
| `src/browser/view/scene-picture.ts` | 3 | 3 |
| `tests/view/icons.test.mjs` | 2 | 2 |
| `tests/view/scene-picture.test.mjs` | 16 | 31 |

## What changed

- `scuffling`, `cloud`, `scuffleCloud` and `SCENE_FIGHT.cloudUp` are gone. `creatureEffect` used `scuffling` to show no run-in for a creature that only stands; it now asks `run.activeCombat`.
- The drawings page keeps the dust 3 px above the ground line by `DUST_UP` in `drawings-list.ts`.
- The credit is named "Kurz" (was "Kurz i obłok walki"). README, styleguide and comments speak of the failed gathering alone. `dust.png` and the pack's credit stay.
- Also the comment on the creature's sheets in `scene.ts`: it said the bite sheet loops while the creature fights, which slice 25 ended.
- Tests: the test of the cloud's place is deleted and the assertions on `scuffling` and `cloud` are removed, because the task removes what they held. One case is added: an attack read with the combat already over gives no run-in.

## Checks

| Command | Exit | Note |
| --- | --- | --- |
| `node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs`, new credit name expected, before the change of `credits.ts` | 1 | failing run of tests written first: 56 tests, 2 fail |
| `node --test --test-name-pattern="runs in at the reading" tests/view/scene-picture.test.mjs`, with the `activeCombat` question taken out of the built `dist/browser/view/scene-fight.js` | 1 | the new case fails with "the combat is over, the creature only stands"; the built file was restored after |
| `npm run typecheck` | 0 | |
| `npm run build` | 0 | |
| `heavy.py -- node --test --test-concurrency=2` with `scene-picture`, `drawings-list`, `icon-credits`, `icons`, `scene-timeline-fight`, `scene-fight-end`, `scene-fight-places`, `scene-host` (`tests/view/*.test.mjs`) | 0 | 255 tests, 0 fail |
| `heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `heavy.py -- npm test -- tests/invariants/test_simulation_isolation.py` | 0 | 6 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors; run again after the second commit's edit |
| `npx prettier --check` on the changed files | 0 | first run 1 for `scene-fight.ts`, fixed with `--write` before the build |
| `npx eslint` on the changed `.ts` and `.mjs` | 0 | |
| `git ls-files -z -- src tests \| xargs -0 rg -n "scuffl\|cloudUp"` | prints nothing | |

A first attempt at the second row, on the source file, passed because the tests read `dist/`; the row above is the run that counts.

Not run: the full gate `npm test` (handoff), the rest of `tests/`, the browser tests, `tests/quality` beyond the size test. No command took longer than 15 minutes.

## Own-work check

Requirement most likely unmet: "Nothing seen changes" on the drawings page, after its number moved. Checked with the test "the dust stands 3 pixels above the ground line, a prop and the fire at their places" in `tests/view/drawings-list.test.mjs`, part of the batch: passed.

## Walk

One thing a player reads changes: the credit's name.

| Case | Verdict |
| --- | --- |
| Login card, "Autorzy grafiki" opened, last line, 1280x720 | passed: "Kurz: „Smoke & Fire Animated Particle [16x16]”, KnoblePersona, opengameart.org, CC BY 3.0, zmienione (przekolorowane)"; "obłok" stands nowhere in the page text |

Checked on the built game of `npm run local`, Playwright CLI, headless Chromium. The screenshot was looked at, not shown to the human, and removed. The console, saved to `.runs/checks/slice-26-console.txt`, has no line `uncaught`, `scene-not-drawn` or `saved-game-load`.

Not checked in the browser: the same list in the window of Siedziba and at 360 px (same component and data); the drawings page (held by the test above); a fight in the scene (no change meant; the run-in and fight tests pass, and slice 25 walked fights).

## Beyond the dispatch

The bite-sheet comment in `scene.ts` and the second commit, which puts "i" before the last layer in the styleguide's list.

## Working copies

No worktree or clone. Edit scripts and logs stood in `.runs/executor-26/`, removed. The local game was stopped; `.playwright-cli/` and `.runs/local-start/` in the worktree were removed (neither existed before the walk). `.runs/checks/slice-26-console.txt` stays, as the skill `loop2-play` gives.

**Other places that state what changed:**

- `foundations/decisions.md:14497` names the scuffle under a cloud of dust in a *Rejected* line; it stays.
- `tests/view/scene-timeline-fight.test.mjs:137`, "with no loop of bites": still true.
- `src/browser/view/scene-fight.ts` still has the effects `creatureDown` and `creatureOut`, which `creatureEffect` returns where `turnsShown` is false, with their tests in `scene-picture.test.mjs`. The goal does not name them. Slice 25 removed their drawing in `scene-timeline.ts`; whoever owns the leftovers should confirm that no caller still needs `turnsShown` false.

**Unread material:**

None of the handoff's reads. `guidelines/styleguide-browser-view.md` was read in parts, its lines 1855-1884 after the first commit.

**Searches not found or unclear:**

None. The phrase search over tracked files (szamot, obłok, szarpan, scuffl, cloudUp, loop of bites, cloud of, kłąb, chmur) found only the places above and texts on the dust of a failed gathering.

## Choices

- Credit name "Kurz". Rejected: "Kurz po nieudanym zbieraniu", longer and tied to one use of the pack. Cost if wrong: one string and two test lines.
- The run-in asks `run.activeCombat` and then `creatureOf`. Rejected: building the key from `activeCombat` in place, which would write the key's form twice. Cost if wrong: two lines.

## Problems observed

The handoff's test list names `icon-credits.test.mjs` and its change list `icons.test.mjs`; both exist and both were run.
