# K2 report — correction 1, remarks items 5 (a) and 3 (make-change, variant "a correction for the human's remarks")

**Status:** `done with concerns` — both remarks are made; the concern is that the new time bounds of the server-start test were seen passing only alone, never under the full parallel run that broke them (that run is not mine to start).

## Commits

- `97a7a631` fix: :bug: a map run the player's start begins paused for the tutorial carries a mark in the saved game until it leaves the pause of its first minute, so after a reload a later map run paused at once gets no window and no steps of the first map run
- `e2f56cc2` test: :white_check_mark: every start of the server process in the startup test waits up to 20 s and each case as long as its starts need, …

Not pushed.

## Files changed (`git diff --numstat 2fabbd55 HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/sim/game.ts` | 11 | 5 |
| `src/browser/sim/saved-game.ts` | 5 | 0 |
| `src/browser/sim/tutorial.ts` | 7 | 2 |
| `src/browser/sim/types.ts` | 7 | 0 |
| `src/browser/view/tutorial-tracker.ts` | 10 | 16 |
| `tests/sim/loop.test.mjs` | 1 | 0 |
| `tests/sim/saved-game.test.mjs` | 108 | 3 |
| `tests/sim/tutorial.test.mjs` | 62 | 2 |
| `tests/startup.test.mjs` | 21 | 12 |
| `tests/view/tutorial-paths.test.mjs` | 65 | 12 |

Total 297 insertions, 52 deletions.

Files outside what the assignment lists: `src/browser/sim/types.ts` and `src/browser/sim/game.ts` (the field's type, and the start, `setPaused` and `advanceMinutes` that set and drop it); `tests/sim/loop.test.mjs` (its list `MANUAL_ONLY` of the fields a manual map run adds to a map run gains the new field, else `plainRun` keeps it and the comparison with an earning loop's map run breaks).

## Item 5 (a) — a later map run taken for the first after a reload: made

What the player saw: after bringing the hints back during a later map run, pausing it at minute 0 and reloading, the window „Jak myśli {imię}” and the steps of the first map run stood on that later map run.

- **The field:** `pausedForTutorial: boolean` on `GameMapRun` (the manual map run only; an earning loop's `MapRun` has no such key). `sendPlayer` (`src/browser/sim/tutorial.ts`) sets it true exactly where it starts the map run paused (the first map run of a game and the first after the hints were brought back). `startRun` (`send`, `restart`) writes false. `setPaused(state, false)` („Wznów”, the last step's resume, „Wznów” of the header) drops it; a later `setPaused(state, true)` does not set it again. `advanceMinutes` writes false in the map run it returns, since it returns early for 0 minutes, so every map run it returns has passed a minute. `end` drops the map run altogether.
- **Saved game version:** stays 23, as the remarks decide (version 23 is unreleased). The test document of version 23 is rewritten without a raise, under the exception its comment already states ("rewritten only together with a raised version, or while no saved game state of the current version exists anywhere"); `inShapeOf23` adds the field (false) to the manual map run.
- **The load (trust boundary `src/browser/sim/saved-game.ts`):** the key joins the closed list `GAME_MAP_RUN_KEYS`, is read with `flag` (a boolean and nothing else), and `game()` refuses the document as `shape` where the mark is true while the game is not paused, the map run's minute is above 0, or the map run has ended. Unknown or misplaced keys are refused by the closed key lists that already stand (`fields`).
- **The tracker:** `leftByReload` (`src/browser/view/tutorial-tracker.ts`) is now: a map run that goes on, is marked, and whose steps of the first map run do not count as shown. The branch "window counted" and the branch "paused && minute 0" are gone; both cases the old code meant (a reload under the window, a reload in the middle of the steps) keep the mark, since the map run stays paused until the last step resumes it.
- **"A duplicate" in the handoff:** a JSON object cannot hold a key twice once parsed, so I read it as the mark standing at a second place: on the map run of an earning loop and among the hints. Both are crafted entries, refused.

### Tests written first, and their failing runs

- `npm test -- tests/sim/tutorial.test.mjs` → exit 1 before the code (4 failing: the start equal to `send` but for the pause and the mark, and the three new cases of the mark); after → exit 0 (23 pass).
- `npm test -- tests/view/tutorial-paths.test.mjs` → exit 1 before the code. 2 failing for the expected reason: "a later map run paused at once after the hints were brought back and left by a reload gets no window and no steps" (`expected null, got [object Object]`, the window stood), and the second half of "a first map run left by a reload under its window …" (`the map run began running: expected null, got [object Object]`: a map run begun running, reloaded, came back paused at minute 0 and got the window). My first attempt at that run failed on a missing save time in my reload helper; I fixed the helper (`withSaveTime`) and that run is not counted. After the code → exit 0 (11 pass).
- `npm test -- tests/sim/saved-game.test.mjs` → exit 1 before the code (33 of 75 failing: the document of version 23 with the new key refused). After → first exit 1 (2 failing because my game-made documents had no save time, a fault of the test, fixed with `saveOf`); then exit 0 (75 pass).
- Mutation seen caught: with the refusal in `game()` replaced by `if (false)`, `npm test -- tests/sim/saved-game.test.mjs` → exit 1 (the crafted-document case and the not-paused case fail); code restored from the copy, `git diff` showing only my lines.
- Invariant `save-version`: the new refusals stand in the case it marks ("a crafted document of the current version is refused whole as shape"), plus a new case marked with it, "a map run marked as begun paused for the tutorial while the game is not paused is refused whole as shape". Both are seen failing above.

New and changed tests:
- `tests/sim/saved-game.test.mjs`: `FIRST_RUN`, a document the game saves of a first map run (the field true). It goes into the sweep "no value a document can hold … throws", and `game.run.pausedForTutorial` goes into its precondition list. New cases: "a map run begun paused for the tutorial comes back with its mark, and one begun running without it" (D-519, D-386; a later map run paused at minute 0 loads unmarked); "a map run marked … while the game is not paused is refused whole as shape" (D-213; the same map run unmarked loads). Seven `CRAFTED` entries: the key missing, `"false"`, `1`, `null`, true on the map run at minute 212, on an earning loop's map run, among the hints.
- `tests/sim/tutorial.test.mjs`: "the start is the start of `send` but for the pause" now expects the mark too. The cause is the requirement (the remark asks for the field), not the code. New cases: the start marks only the map run it begins paused; „Wznów” takes it off and „Pauza” does not put it back; a game minute passed and „Restart” each leave it off.
- `tests/view/tutorial-paths.test.mjs`: the two reload cases now build their state the way a reload does (`sendPlayer`, save with save time, `loadSavedGame`), where they had a `send` plus `setPaused` that no reload yields. The cause is the requirement: the tracker now reads the mark, which only the player's start sets. The second half of the under-window case now reloads a map run begun running. Added: the Minor 6 case, with a positive control that the next map run the player starts gets the window (D-482 "Brought back, … those of the first map run at the next map run the player starts").

### Decisions whose sentences this change makes more or less true (not edited; for the foundation step)

- **D-482, third paragraph**, "Brought back, the steps of a screen return at its next visit, those of the first map run at the next map run the player starts, …": now **more** true. A reload no longer puts them on the map run during which the hints were brought back.
- **D-519**: unchanged in wording and in behaviour. The pause it gives is now also recorded in the saved game, which the decision does not state. A sentence in its rationale or in D-482 saying the saved game holds whether the first map run still waits in that pause would make the field a decided thing; it is the foundation step's to judge.
- **D-206** ("A saved game state carries the version number of its shape"): the shape of version 23 changed without a raise, by the human's decision. It stays true while no save of the earlier shape of version 23 exists anywhere, which the human states (unreleased, the cycle deploys nothing). The rule "Wersja podnoszona razem z kształtem" of `guidelines/coding-saved-game.md` ("Podnieś ją przy każdej zmianie kształtu") is followed only through its stated exception for an unreleased version.
- **D-212** (a map run that goes on comes back paused): still true. It is the reason the mark is needed.
- **Invariant `save-version`**: untouched (version equality only).

### Own-work check (section 3)

- The requirement least likely met: "the window and steps come back after a reload only for a map run that began paused for the tutorial and whose hints have not counted". Its two halves are the first map run reloaded under its window and in the middle of its steps (must come back), and every other map run (must not).
- The check: the three reload cases of `tests/view/tutorial-paths.test.mjs`, built through a real save and load. Each passes on the committed tree (exit 0), and two of them failed on the old code.
- One case is left by design, not by a fault: the hints brought back during the first map run while it still waits in its tutorial pause (reachable only from the menu „Konto”, which stands over the dimming). The mark stays, so a reload brings the window back on that map run, as the old code also did. In the same session D-528 treats that run as spent. I did not drop the mark at `restoreHints`, because the handoff names only the end of the run and its leaving the pause as the moments that drop it.
- Mutations in my head: the mark not dropped on resume (caught, tutorial test); the mark set on a running start (caught); not reset by `restart` or `advanceMinutes` (caught); the load not refusing it on minute > 0 or not paused (seen caught); the tracker ignoring the mark (seen caught: the old behaviour fails the Minor 6 case); the tracker ignoring `firstRunSteps` shown (the case "Pomiń samouczek" with paused map run left by reload is not directly covered by a reload test; existing layer tests cover „Pomiń samouczek” without reload — named as a gap, not a fault).

## Item 3 — the server-start test over its time: made

`tests/startup.test.mjs` gets one constant, `START_BOUND_MS = 20000`, whose comment gives the reason: a bound on the wait for one start, not a speed claim. A start that takes half a second alone took longer than 5 s in the full run, which runs many test files at once. The constant is used by `refusedStart` (was 5000) and by the cases of an invalid `LOOP2_LISTEN_PORT` (was 5000). It also stands in the occupied-port case (was 20000, with the same reason in its own comment, now merged into the constant) and in the last-resort cases (was 15000). The case bounds become `boundFor(starts)` = (starts + 1) × 20 s, so 24 starts never meet a 60 s case bound: the configuration case 24 starts (was 60 s), mail settings 4 (was 60 s), the password file 1 (was 60 s), the schema case 2 (was 20 s), the named-cause case 3 (was 20 s), the last-resort cases 1 (was 20 s).

Following `guidelines/testing.md`, the cause is known (a start slower than its bound under load), so the test gets no entry in the register of flaky tests (`tests/flaky-tests.md`, "Register of flaky tests": unknown cause only), and the guideline needs no change. The smoke recipe's "Time limit" still says the local bounds stand in `tests/startup.test.mjs`. `tests/http.test.mjs` does not share the helper, so it was not run.

- `npm test -- tests/startup.test.mjs` → exit 0 (18 pass, 18 s), on the committed tree.
- Not seen: the test under the full parallel run.

## Checks (command → exit code)

- `npm test -- tests/sim/tutorial.test.mjs`: 1 (before code), 0 (after), 0 (committed tree)
- `npm test -- tests/view/tutorial-paths.test.mjs`: 1 (helper fault, not counted), 1 (before code, expected reason), 0 (after), 0 (committed tree)
- `npm test -- tests/sim/saved-game.test.mjs`: 1 (before code), 1 (test fault: no save time), 0 (after), 1 (mutant), 0 (restored code, within the focused list run below)
- `npm test -- tests/sim/loop.test.mjs`: 0; `npm test -- tests/view/tutorial-tracker.test.mjs`: 0
- One by one, 78 files (`.runs/k2/focused-list.txt`: every `tests/sim` and `tests/view` file that uses `setPaused`, `sendPlayer` or a paused run, every `tests/view/tutorial-*.test.mjs`, `screen-focus`, `account-screen`, and `catch-up`, `death`, `completion`, `trip`, `team`, `character-maps`, `run-record` of `tests/sim`): all 78 exit 0, 16:57–17:05; among them `tests/view/screen-focus.test.mjs` 0 (2), `tests/view/account-screen.test.mjs` 0 (135), `tests/view/tutorial-layer.test.mjs` 0 (15), the four `tests/sim/saved-game-*.test.mjs` 0.
- `npm test -- tests/startup.test.mjs`: 0
- `npm test -- tests/invariants/test_browser_view_token_values.py`: 0
- `npm test -- tests/quality/test_function_and_file_size.py`: 0
- `npx tsc --noEmit -p tsconfig.sim.json`, `-p tsconfig.browser.json`, `-p tsconfig.kitchen-sink.json`: 0, 0, 0
- `npx eslint` on the 10 changed files: 0; `npx prettier --check` on them: 1 (two test files), then `--write`, and the reformatted files ran again with exit 0
- `python -B .the-way/elements/common/foundation_check.py`: 0 ("0 errors"), before and after the commits. The handoff expected two lines naming D-517; none were listed.
- Not run: the full gate (`npm test` with no file), as the handoff says; nothing but the cycle runs it before the merge. `python -B .the-way/instruction-files/check_instructions.py`: I changed no guideline and no instruction file. The four browser-view guideline files are unchanged, so they still stand at 126 998 tokens.

## Choices made

- The field is a required boolean on the manual map run, not an optional key that is present only when true. The saved-game guideline wants "każdy klucz obecny". The cost is that every constructor of `GameMapRun` writes it (two in `game.ts`, `tsc` checks it).
- The field is not in `hints`. The handoff asks for a mark on the map run, and a mark there ends with the map run by itself.
- The load refusal lives in `game()`, which knows `paused`; `mapRun()` reads only the boolean.
- In the startup test the case bounds come from the count of starts, not from one large constant. The count is written by hand and can go stale when someone adds settings to a list. A stale count lowers only the headroom, never turns a sound run red.

## Other places that state what changed

- Searched (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`): the reload rule in English ("left by a reload", "reload … first game minute") and in Polish ("przeładowa…" near "pierwsz… wypraw"/"pauz…"), and the key lists of the manual map run (`characterCompletedMap`, `solvedMapRun`). In the foundation I searched "reload".
- Found and changed: the doc comments of `leftByReload` and of `sendPlayer`, `setPaused`, `GameMapRun`; the doc comments of `inShapeOf23` and `DOCUMENT` in the saved-game test; the header comment of `tests/sim/tutorial.test.mjs`; `MANUAL_ONLY` in `tests/sim/loop.test.mjs`.
- Found and left on purpose: the trust-boundary row of `src/browser/sim/saved-game.ts` in `guidelines/testing.md` (line 174) lists cases by name. The rule "Trust boundaries" asks for a refusal rule and at least one direct test marked by the invariant, not for every case to be listed, and the new refusals stand in the case the row already names ("a crafted document of the current version is refused whole as shape"). So per the handoff I did not add words to a file that counts towards the 127 000-token budget.
- Repeats: the 20 s reason stood twice in `tests/startup.test.mjs` (occupied port, and now the helper). I merged it into one constant.

## Defects left uncorrected

- `tests/startup.test.mjs`, case "listens on the address given by LOOP2_LISTEN_HOST and LOOP2_LISTEN_PORT" (readiness wait `5000`, message "no readiness line within 5s"), and case "configured process becomes ready with public health response and exits on shutdown" (readiness `5000`, case bound 20 s). Both bound one start of a `spawn`ed server at 5 s, the same bound that broke under the full run. They are not `spawnSync` calls and the remark names one test, so I left them.
- `src/browser/view/tutorial-tracker.ts`, `restore()` with `sim/hints.ts` `restoreHints`: the hints brought back while the first map run still waits in its tutorial pause keep the mark, so a reload brings the window back on that map run, though D-528 treats it as spent in the same session. This was so before this change.

## Each reach beyond the dispatch

- `guidelines/coding-saved-game.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`, `src/browser/AGENTS.md` and `guidelines/styleguide-browser-view.md`, read whole: the repository's AGENTS.md asks for them before changing these kinds of files.
- D-206, D-212 (first paragraph), D-482, D-519, D-528 and the invariant `save-version`, read whole: they hold the rule my change touches.

## Unread material

- `reports/review-whole-report.md`: read only Minor 6 and the reload passage (line 94).
- `reports/review-whole-fix-report.md`: read only the Minor 6 line.
- `reports/fix-a-report.md`: lines 80–189.
- `foundations/decisions.md`: the decisions named above. D-518, D-520–D-530 were not read whole, except D-528. D-248 and D-386 are cited from the quotations already in the tests (D-386 is quoted word for word in a new `decision:` line and passes the foundation check).
- `tests/sim/saved-game.test.mjs` (7 155 lines) was read in the parts I changed or relied on, not whole.

## Searches not found or unclear

- The handoff expected the foundation check to list two lines of `guidelines/styleguide-browser-view.md` naming D-517. It listed none ("0 errors").
- The handoff's "a duplicate" among the crafted inputs is unclear for a parsed JSON object, which cannot hold a key twice. I read it as the mark at a second place: on an earning loop's map run and among the hints.

## Working copies

- `.runs/k2/`: the test logs, the list of focused files, a copy of `saved-game.ts` for the mutation (restored from it), and the commit message files. Removed before return.

## Fix round after the review of correction 1 (`reports/review-corr-report.md`, FAIL 0b3ed271)

**Status:** `done with concerns`. The blocking finding and Minors 1 and 2 are fixed. One more Python test fails outside my slice; I left it and name it below.

### Commits

- `59a6cdaa` test: :white_check_mark: every case of the startup test that starts the server, by spawnSync or by spawn, waits up to 20 s for that start and as long as its starts need, …
- `1f8b8ecc` test: :white_check_mark: the mutation runner lists the tests of the tutorial and of the reading of the pick, and the case of the menu „Konto” stands in Prettier's form, …

Not pushed. Line counts since `0b3ed271`:

| File | + | − |
|---|---|---|
| `tests/startup.test.mjs` | 115 | 100 |
| `stryker.config.json` | 2 | 0 |
| `tests/view/tutorial-menu-wait.test.mjs` | 3 | 1 |

Files outside my earlier list, changed because the orchestrator sent me back: `stryker.config.json` and `tests/view/tutorial-menu-wait.test.mjs`.

### What I did

- **Important 1:** I changed both readiness waits of a `spawn`ed server in `tests/startup.test.mjs` from 5000 to `START_BOUND_MS`:
  - in "listens on the address given by LOOP2_LISTEN_HOST and LOOP2_LISTEN_PORT", whose message now says the bound in seconds;
  - in "configured process becomes ready with public health response and exits on shutdown", whose case bound goes from `{ timeout: 20000 }` to `boundFor(1)`.

  To make the file consistent, every case that starts the server now carries `boundFor(n)`, the three that had no case bound included: the occupied-port case, the five cases of an invalid `LOOP2_LISTEN_PORT` and the listen case.

  Prettier then rewrapped the file: the test calls with the bound beside the name no longer fit one line. That is why the diff is 115/100 although only the bounds changed.

  Left at 5 s, since none of them is a server start: the two `fetch` calls of the health case (`AbortSignal.timeout(5000)`, request bounds), the SIGKILL fallback of 6 s, and the port probe of 5 s.
- **Minor 1:** `npx prettier --write tests/view/tutorial-menu-wait.test.mjs`: the `.find(...)` of `const button` now spans three lines.
- **Minor 2:** `tests/sim/pick-reading.test.mjs` and `tests/sim/tutorial.test.mjs` join `tap.testFiles` of `stryker.config.json`, in the list's order: after `pieces-transfer` and after `trip`. I did not run Stryker.

### Checks (command → exit code)

- `npm test -- tests/startup.test.mjs` → 0 (18 pass, 16 s)
- `npm test -- tests/http.test.mjs` → 0 (95 pass, 54 s)
- `npm test -- tests/quality/test_quality_invariants.py` → 0 (8 tests)
- `npm test -- tests/quality/test_mutation_test_selection.py` → 0
- `python -B .the-way/instruction-files/check_instructions.py` → 0 (0 error, 0 warn)
- `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors")
- The Python tests that read the files the whole task changed, one by one with `npm test -- <file>` (17:57–18:11), each exit 0 unless marked:
  - `tests/quality/`: `test_function_and_file_size.py`, `test_node_test_selection.py`, `test_source_tool_scope.py`. Run earlier in this fix round: `test_quality_invariants.py`, `test_mutation_test_selection.py`.
  - `tests/invariants/`:
    - the part `browser-view`: `test_browser_view_token_values.py`, `test_browser_view_focus_outline.py`, `test_browser_view_framework.py`, `test_content_identifiers.py`, `test_cross_part_imports.py`, `test_design_token_contrast.py`, `test_design_token_sources.py`;
    - the simulation: `test_simulation_inputs.py`, **`test_simulation_isolation.py` → 1** (below), `test_simulation_randomness.py`, `test_simulation_type_check.py`;
    - the build: `test_application_build_kitchen_sink.py`, `test_application_build_output.py`;
    - the rules of the game: `test_character_team.py`, `test_program_closed_lists.py`, `test_player_map_run_pace.py`, `test_restart_seed.py`, `test_copy_save.py`, `test_saved_program_edit.py`, `test_streak_program_change.py`, `test_action_in_progress.py`, `test_exploring_reveal.py`, `test_move_reach.py`, `test_walk_feasibility.py`, `test_walk_target.py`, `test_minute_span_split.py`, `test_program_rule_pick.py`, `test_program_world_reference.py`, `test_map_run_layout.py`, `test_map_run_repeatability.py`, `test_map_run_tiles.py`.
  - `tests/agent_workflow/` (the copies of the skills `loop2-play` and `loop2-scene-art` changed in this task): `test_loop2_play_skill.py`, `test_loop2_scene_art_skill.py`, `test_tracked_file_private_paths.py`.

### Failing, outside my slice, not fixed

`tests/invariants/test_simulation_isolation.py`, case `test_source_imports_and_uses_nothing_outside_the_language` → 1: "src/browser/sim/data/hints.ts names the host global screen".

- The cause is the union member `{ kind: "visit"; screen: HintScreen }` at `src/browser/sim/data/hints.ts:81`, from `b4c51d4b` (whole change). The static scan of the test skips a name used as a key only where `{` or `,` stands before it. In a TypeScript type literal Prettier writes `;`, so the type member `screen` is read as the host global `window.screen`.
- No use of the host's `screen` exists. The dynamic half of the same file, run on the built simulation, passes.
- I left it because the orchestrator asked me to fix what fails within my slice's meaning, and `hints.ts` is not mine.
- Two fixes I see:
  - **(a)** In `hints.ts`, put `screen` first in that member, `{ screen: HintScreen; kind: "visit" }`. That is one line, behaviour-free, and `{` then stands before the name. The cost: the scanner's blind spot stays for the next type member named like a host global.
  - **(b)** In the test's `name_findings`, also skip a name after `;` that is followed by `:`, and add a made-up type member to the scan's control case. That fixes the scanner for good, but it changes an invariant's test, which needs its reason under "Changing an existing test".
- I recommend (a) now and (b) as a remark.

### Not run

- The full gate (`npm test` with no file), as the handoff says; nothing but the cycle runs it before the merge.
- Python tests of `tests/quality/` and `tests/invariants/` that read no file this task changed: the server, deployment, container, Docker, backup, icons and sprites, balance instrument and audit tests, and the gate's own tests (`test_test_gate.py`, `test_format_support.py`, `test_quality_environment.py`, `test_ci_workflow.py`, `test_docker_gate.py`, `test_invariant_support.py`, `test_process_observation.py`, `test_audit_dependencies.py`).
- The rest of `tests/agent_workflow/`: the balance, deploy, scene-art tool and pin hook tests.
- Stryker.

### Working copies

`.runs/k2/` (logs, lists, commit message files): removed before return.

## Second fix round: fix (a) for `test_simulation_isolation.py`

The orchestrator chose fix (a). File changed outside my earlier lists because the orchestrator sent me back: `src/browser/sim/data/hints.ts` (+2 −1).

- **Commit:** `9910a8bf` fix: :bug: the moment of a visit names its screen first, so the scan of the simulation's isolation … (not pushed).
- **Change:** the union member at `src/browser/sim/data/hints.ts:82` now reads `{ screen: HintScreen; kind: "visit" }`, with a one-line comment above it giving the reason. The invariant's test is unchanged, and so is the behaviour: only the order of two fields of a type changed.
- **Checks (command → exit code):**
  - `npx prettier --check src/browser/sim/data/hints.ts` → 0
  - `npx eslint src/browser/sim/data/hints.ts` → 0
  - `npm test -- tests/invariants/test_simulation_isolation.py` → 0 (5 tests; it was 1 before)
  - `npm test -- tests/sim/hints.test.mjs` → 0 (16 pass)
  - `npm test -- tests/view/tutorial-tracker.test.mjs` → 0 (16 pass)
  - `npm test -- tests/quality/test_function_and_file_size.py` → 0
  - `python -B .the-way/elements/common/foundation_check.py` → 0 ("0 errors")
- **Not run:** the full gate, as the handoff says.
- **Working copies:** `.runs/k2/` (a log and the commit message file), removed before return.
