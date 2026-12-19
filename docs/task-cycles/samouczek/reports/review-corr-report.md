FAIL 0b3ed271703a26d0d4b814d66e5c597992b2947a

# Review of correction 1 of the task cycle „samouczek” — range fc929a20..0b3ed271

Reviewer of the correction (method `.the-way/task-cycle/review/SKILL.md` and `fix.md`, a correction for the human's remarks). `git rev-parse HEAD` = `0b3ed271703a26d0d4b814d66e5c597992b2947a`, the head given. `.the-way` stands at the pinned `0a0ec260`. Range: `4f273830`, `2fabbd55` (K1), `97a7a631`, `e2f56cc2` (K2), `c6f47198`, `0b3ed271` (return step, K4); K3 changed nothing.

Counts: 1 blocking (Important), 6 Minor, 1 out-of-scope finding, 2 lines under *Declined to judge*.

**Read this first, though by `fix.md` it cannot block this review:** the full gate (`npm test` with no file) is red at this head for two reasons that have nothing to do with load, both from the whole change before this range (Minor 1 and Minor 2). The gate run at `37fbbc11` hid them: `scripts/test.py` stops at the first failing stage, and the Node stage failed on the startup test, so the Python stage (`.the-way/gate/run_tests.py`) never ran. Any further stage of the Python tests that also fails is unknown; I ran three files of `tests/quality/` and found these two.

## Blocking findings

### Important 1 — remark 3 made only for the spawnSync starts: two cases of the same file still give one start of the server 5 s (commit `e2f56cc2`)

- **Place:** `tests/startup.test.mjs:170-172` (case „listens on the address given by LOOP2_LISTEN_HOST and LOOP2_LISTEN_PORT”, `setTimeout(..., 5000)` „no readiness line within 5s”) and `tests/startup.test.mjs:701-704` (case „configured process becomes ready with public health response and exits on shutdown”, readiness `5000`, case bound `{ timeout: 20000 }` at `:675`).
- **What is wrong:** the remark reads „give that test the time it needs in a full parallel run (or run it apart), so a busy machine does not turn the full run red”. K2 raised the bound of every `spawnSync` start to `START_BOUND_MS = 20000` and its own comment gives the cause: „a start that takes half a second alone has taken longer than 5 s in the full run” (`tests/startup.test.mjs:21-24`). The two cases above wait for the readiness line of one `spawn`ed start of the same built server with exactly that 5 s bound. Under the load that broke the named case they fail the same way, and the full run goes red on a busy machine — the outcome the remark asks to prevent. K2 saw them and left them („Defects left uncorrected”, `reports/k2-report.md:109`) on the ground that the remark names one test.
- **Why it matters:** the remark's stated purpose is not reached. The named case is fixed, but the full run can still turn red for the same cause, through a neighbouring case with the identical bound. The fix is two constants (`START_BOUND_MS` in both waits, and `boundFor(1)` for the case at `:675`).
- **Evidence:** reading the file at the head (`grep -n "5000" tests/startup.test.mjs` gives `:37` (the port probe, no start), `:172`, `:704`, `:722`, `:728`). The cycle's record of the red run, `.runs/task-cycles/samouczek/cycle.md:220`: „spawnSync ETIMEDOUT after 32 s on the start of the built server under the parallel load of the gate”. `npm test -- tests/startup.test.mjs` passes alone (exit 0, 18 of 18), which says nothing about the load.
- Contradiction: no

## Minor findings

### Minor 1 — `tests/view/tutorial-menu-wait.test.mjs:62-63` is not in Prettier's form, so `test_prettier_source_format` fails and the full gate is red (outside the correction's diff, within the task)

`npm test -- tests/quality/test_quality_invariants.py` → exit 1: „[warn] tests/view/tutorial-menu-wait.test.mjs — Code style issues found”. Prettier wants the `.find(...)` of `const button` split over three lines. The file comes from `30b164e2` (fix A of the whole change, before `fc929a20`). Invariant `prettier-source-format` (guideline `guidelines/coding.md`, rule „Formatter”). The fix is `npx prettier --write` on that one file. It is Minor only because `fix.md` makes an issue outside the correction's diff a Minor note. Its effect is a red gate whatever the load.

### Minor 2 — `stryker.config.json` lacks `tests/sim/tutorial.test.mjs` and `tests/sim/pick-reading.test.mjs`, so `test_mutation_test_selection` fails and the full gate is red (outside the correction's diff, within the task)

`npm test -- tests/quality/test_mutation_test_selection.py` → exit 1: „Items in the second set but not the first: 'tests/sim/pick-reading.test.mjs', 'tests/sim/tutorial.test.mjs'”. Invariant `mutation-test-selection`. Both files come from `88fed13f` (whole change). In this range it has one more consequence: the mutation run that `guidelines/testing.md` („Mutation testing”) gives the reviewer cannot see the tests K2 added for the mark. My run left 3 survivors and 3 mutants with no coverage, all at `src/browser/sim/game.ts:647`: the mark kept on „Wznów”. Each is caught by `tests/sim/tutorial.test.mjs:124` („„Wznów” takes the mark off…”), which the runner does not run. I classify them as caught by the gate's tests, a gap of the runner's list and not of the tests. I judged this by reading the assertion. I did not re-run Stryker with the file added, since that needs a changed config. The fix is two lines in `tap.testFiles`.

### Minor 3 — D-442's *Verification* still says no test holds the rule the step of the first rule writes, while one does (return step, `c6f47198`, within the task)

`foundations/decisions.md`, D-442 *Verification*: „For the rule the step of the first rule of the tutorial writes and for what the server does with the content revision, an agent compares a change with the part no test holds: complies: a save into a program that writes the rule of the step of the first rule of the tutorial raising the content revision of that program by one and no other program's…”. `tests/sim/tutorial.test.mjs:256` „the step raises the content revision of the program by one and no other program's” quotes D-442 and checks that part. The whole change wrote that pair, and the return step was to replace pairs that tests hold with clauses `tests:`. It did this for D-482, D-518–D-530, D-501, D-274, D-275 and D-272, but not for D-442. The binding sentences agree with the code, and only the verification overstates a gap, so this is Minor by WAY-364. The server half of the pair stays rightly. I found it by reading D-442 whole (remark 7).

### Minor 4 — hints brought back while the first map run still waits in its tutorial pause keep the mark, so a reload puts the window „Jak myśli {imię}” back on that map run (outside the correction's diff, within the task)

`src/browser/view/tutorial-tracker.ts:255-262` (`leftByReload`) with `src/browser/sim/hints.ts` `restoreHints`. Reachable path: „Pomiń samouczek” leaves the first map run paused and marked → „Pokaż podpowiedzi od nowa” in „Konto” → reload → marked, goes on, `firstRunSteps` no longer shown → window and steps on that same map run. D-482 says „those of the first map run at the next map run the player starts”. The old code did the same (`paused && minute 0`). K2 and K4 name it, and K4 worded D-519's new paragraph as a necessary condition („only while it carries that mark”), so the paragraph does not make it lawful. It is a remainder the correction did not create; no test holds the case.

### Minor 5 — the new placement rules stand only in code and tests, and the new test file names a document outside the foundation as the source of its values (within the task)

- `tests/view/tutorial-step-place.test.mjs:1-5` gives „(`samouczek.html`, `showPop`)” as the source of the 12 px and 8 px. `guidelines/testing.md`, „Where the expected value comes from”: „Komentarz testu nie wskazuje dokumentu spoza fundamentu.” The same citation stood before in `tests/view/tutorial-step.test.mjs:24`, so the new file copies an existing departure.
- The order the correction added — beside only after under/above fail, right before left, the key „least of the element above the window”, and the later step's scroll when its frame has no place — is pinned by these tests. Neither a decision nor the styleguide states it. The tests quote D-501's „stands beside it” and D-482's „everything on the screen stays in reach”, which do not fix that order. The same rule of `testing.md` says: „Wymaganie, którego test potrzebuje, a którego fundament jeszcze nie niesie, trafia najpierw do fundamentu”.
- K4 judged it a rule of the look and left it out because the four browser-view guideline files stand 2 tokens under their limit (`reports/k4-report.md`, *Choices*). Its stated cost is that Wiedza, the next task, learns the order only from the code. The under/above order from earlier slices was already in that state, so this is Minor; the human may want it recorded before Wiedza.

### Minor 6 — the campfire test shows the open pick carries the mark, not that the step gets it as a zone (within the task)

`tests/view/tutorial-campfire-editing.test.mjs:258-286` asserts one `[data-tutorial-clear]` inside `.rule-panel` holding the cells. That the layer passes this element to the step at the campfire moment is held by no test. The layer re-scans on mutations that add a marked element (`src/browser/view/tutorial-layer.tsx:213-222`, `touchesMarks`), so the code does it, and K1's walk measured the frame off the pick at 1280 and 360. K1 named the split („the chain is held in two files”). A regression in the layer's re-scan would pass both files.

## Out of scope

- `src/browser/sim/saved-game.ts:1907` (`!run && (… || realMsCarry !== 0)`): the Stryker mutant `realMsCarry !== 0 → false` survives. The line predates this range and the whole change. The task did not ask for it.

## Each remark: made or not

| Remark | Made? | Evidence |
|---|---|---|
| 1 (a) step keeps off the open „Konto”, menu over the dimming, „Wyloguj” reachable, discovery step still at once | made | `menu-bar.tsx:299` marks the open block. `react-tutorial-step.tsx:328-341` reads marks in the header. `styles.css:2249-2251` lifts it to z-index 4 only while a hole stands. The header has no `position`/`z-index` of its own (`styles.css:54-68`, `138-142`), so the menu's z-index competes with the hole's in the body's stacking context. Test `tutorial-step.test.mjs` „…keeps its frame off the open menu „Konto”, which stands over the dimming” (frame at 892/300, z-index > hole, back to 1 after unmount) passes. The tracker is unchanged; `tutorial-band-chill` and `tutorial-tracker` pass. I did not walk it in a browser; K1's `elementFromPoint` at both sizes returned „Wyloguj”. |
| 5 (a) later map run paused at once not taken for the first after a reload | made | `pausedForTutorial` on `GameMapRun`, set only by `sendPlayer` (`tutorial.ts:21-24`), dropped by `setPaused(false)` (`game.ts:645-649`), `advanceMinutes` (`game.ts:953`) and `startRun` (`game.ts:388`). Version 23 kept, with the exception's comment at `tests/sim/saved-game.test.mjs:214-215`. Tracker `leftByReload` reads the mark. Three reload cases are built through a real save and load (`tests/view/tutorial-paths.test.mjs:368-443`), including the positive control that the next start gets the window. |
| 5 (b) frame beside a tall element, top of the program in the window | made | `besidePlace` (`react-tutorial-step.tsx:131-163`), the new key in `standingScroll` (`:245-258`). `tutorial-step-place.test.mjs`, 4 cases pass. K1's walk at 1280 × 720: whole program in the window, frame at its left. |
| 5 (c) campfire frame off the open pick | made | `rule-pick.tsx:448` marks the open pick. See Minor 6 for the test gap. |
| 5 (d) later step whose frame lands out of the window scrolls | made | `measuredStandingScroll` (`react-tutorial-step.tsx:357-372`). The new case scrolls 12 px (`[{ top: 288 }]`), and fix A's „partly in the window … nothing” case still passes. |
| 3 server-start test over its time | made in part | see Important 1 |
| 2 return step | made, with Minor 3 | D-519 new paragraph and *Rationale*. D-528's pair is gone, so „under it” no longer stands. Clauses `tests:` were written. I spot-checked D-519 (every new part has a quoting test that checks it), D-528, D-272 (`shared-controls.test.mjs:3606`), D-275 and D-274 (`tutorial-step.test.mjs:445`). `foundation_check.py` → 0. The merge of the target branch and the checks on GitHub are not in this range. |
| 6 walk of the window of the first bracket on Programy | made by K3 (no code) | K3's walk at 1280 and 360 with touch, screenshots at `4a0d404e`. I did not repeat it. Linking the executors' screenshots in the request is the orchestrator's work outside this range: `request.md` (16:08) holds none of the K1/K3 links yet. Not judged. |
| 4, 5 (e) | let through by the human | nothing to check |
| 7 read 11 decisions whole | done | see the next section |

## Remark 7 — the 11 decisions read whole, compared with the change

Each was read from its heading to the next heading, *Rationale* and *Rejected* included, at the head. The comparison covers the whole change `31b454d7..0b3ed271` for what these decisions say and the correction for what changed.

- **D-40** (neutral roles; a block over the screen, the step and window among them, on `panel` framed in `accent`). It agrees. The open menu over the dimming stays a block on `panel` framed in `accent`, and its frame against the dimming keeps more than the 3:1 it keeps against the page. No finding.
- **D-272** (pictures; the picture of a window that opens a new part). The return step added „the picture of a window of the tutorial standing at its top” to `tests:`, and `tests/view/shared-controls.test.mjs:3606` quotes D-272 and checks it. No finding.
- **D-275** (secondary actions; „Pomiń”, „Pomiń samouczek”). `tests:` now names the skip beside the main button (`tutorial-step.test.mjs:445`). „Pomiń samouczek” drawn framed stays among the violations, for the window, which no D-275 test holds. No finding.
- **D-322** (scene grey in the pause in which the first map run begins). The mark changes nothing of the pause, and a reloaded first map run comes back paused (D-212), grey. No finding.
- **D-329** (card „Wyślij na wyprawę”, phone bar). The bar and `send-card-enter` stay zones (`maps-phone-bar.tsx:52`, `send-card.tsx:385`). `besidePlace` finds no side room on a phone and keeps zones through `clear`. No finding.
- **D-334** („Czeka — pauza” while paused at minute 0). Unchanged; its pair for that state stays rightly, since no test holds it. No finding.
- **D-440** (judgings erased by the rule of the step of the first rule). `tests:` already names that rule; `tests/sim/tutorial.test.mjs:258` quotes it. No finding.
- **D-442** (content revision raised by the rule of the step). → **Minor 3**.
- **D-447** (line of what the character does; „Przejście … minuta {m}” while paused). Not touched by the correction. No finding.
- **D-499** (accent; the small heading of a window of the tutorial). Unchanged. `tests/view/headquarters-screen.test.mjs:779` quotes the sentence for the chest bar only, and the pair keeps „Nowe · Umiejętności” in `accent`, which is right. No finding.
- **D-513** (bar of the practice of a tree). The whole change touches it only through the window of the first skills, which shows no bar. No finding.

## Trust boundary `src/browser/sim/saved-game.ts` (hostile input at the mark)

- **Wrong type:** `flag` (`saved-game.ts:203-206`) refuses anything but a boolean. Crafted entries „as text” (`"false"`), „as a number” (`1`) and „of none” (`null`) are refused as `shape`, and the key missing is refused too (`tests/sim/saved-game.test.mjs:5196-5215`).
- **A mark on a map run not in the pause of its first minute:** `saved-game.ts:1908-1910` refuses a mark where the game is not paused, the minute is above 0 or the map run has ended. Tested by the crafted entry at minute 212 and by „a map run marked … while the game is not paused is refused whole as shape” (with the unmarked twin loading). The `mapRunEnded` branch has no case of its own, since every ended document is past minute 0. Stryker killed every mutant of the range `1905-1911` that the change added.
- **Unknown field / mark in a second place:** the closed key lists refuse it on an earning loop's map run and among the hints (two crafted entries).
- **No throw:** `FIRST_RUN` joined the sweep „no value a document can hold … throws”, and `game.run.pausedForTutorial` is in its precondition list.
- **Irreversible operation:** the version stays 23 under the stated exception of `guidelines/coding-saved-game.md` („Wersja podnoszona razem z kształtem”); nothing is deployed. Nothing irreversible in the range.

## Against the guidelines and the foundation

- `guidelines/coding.md` „Size of a function and a file”: `tests/quality/test_function_and_file_size.py` passes. `change_file_sizes.py` shows `react-tutorial-step.tsx` 519 → 585 lines and `tests/view/tutorial-step.test.mjs` 910 → 985 raw lines, which K1 counts at 769 of D-425's 800. The placement tests went to a new file instead. No threshold crossed.
- „Comments”: the new doc comments mostly say what rather than why, like the rest of the file. Not graded.
- `guidelines/coding-browser-module.md` „Efekty”/„Hooki”: no hook or effect added or reordered; `CLEAR_MARK` replaces a second literal (rule „Wspólna kontrolka w jednej postaci”: the layer takes the constant from the control).
- `guidelines/coding-saved-game.md`: closed key list, `flag`, no default for a missing key, and the test document rewritten under the exception's comment. It agrees.
- `guidelines/testing.md`: see Minor 5. „Changing an existing test”: K1 widened three elements in `tutorial-step.test.mjs` so that no side has room, and kept the expectations. The cause is in the requirement (remark 5 (b)), so it is acceptable. K2's changed expectation of „the start is the start of `send` but for the pause” is caused by the requirement too.
- Styleguide, „Hints of the tutorial” (`guidelines/styleguide-browser-view.md:1517-1530`): no frame on the menu bar (the open menu included) or the row of warnings, and no sideways scroll (`besidePlace` keeps 8 px from both sides). A later step stays off the header of a map run through the zones. It agrees. The *Good* „krok … który stoi pod swoim elementem” is still true, though no longer the only place (Minor 5).
- The four browser-view guideline files: 317 493 characters / 2.5 = 126 997 tokens (≤ 127 000), unchanged by the range.
- Reserved choices: none taken.
- No changed invariant test. The new `save-version` cases are additions marked with the invariant.
- No code made for a test's input found.

## Declined to judge

- The frame of a later step lies under the open „Konto” when the player opens the menu after the step stands, until the next scroll or resize (K1, *Choices*). „Wyloguj” stays in reach (the menu is on top), so the remark holds. Re-placing the frame then is behaviour nobody asked for.
- On the phone, the brought-back discovery step stands with the band 21 of 187 px in the window and no scroll (K1, *Defects left uncorrected*). The human accepted the rule that a later step whose element is partly in the window does not scroll (request item 9), and remark 5 (d) extends it only to a frame with no place.

## Checks (command → exit code)

All were run in the reviewed worktree, which needed no file changed. `npm test -- <file>` rebuilds the ignored `dist/`.

- `python -B .the-way/elements/common/foundation_check.py` → 0 („0 errors”)
- `python -B .the-way/instruction-files/check_instructions.py` → 0 („0 error, 0 warn, 128 info”)
- `python -B .the-way/task-cycle/change_file_sizes.py fc929a20 0b3ed271` → 0
- Focused tests, 17:30:35–17:33:26, one file each, every one exit 0:
  - `tests/sim/saved-game.test.mjs` (75)
  - `tests/sim/tutorial.test.mjs` (23)
  - `tests/sim/loop.test.mjs` (47)
  - `tests/view/tutorial-paths.test.mjs` (11)
  - `tests/view/tutorial-step.test.mjs` (30)
  - `tests/view/tutorial-step-place.test.mjs` (4)
  - `tests/view/tutorial-campfire-editing.test.mjs` (4)
  - `tests/view/tutorial-tracker.test.mjs` (16)
  - `tests/view/tutorial-layer.test.mjs` (15)
  - `tests/view/tutorial-menu-wait.test.mjs` (2)
  - `tests/view/menu-bar.test.mjs` (32)
  - `tests/view/menu-hints.test.mjs` (5)
  - `tests/view/rule-editor.test.mjs` (51)
  - `tests/view/tutorial-band-chill.test.mjs` (8)
  - `tests/startup.test.mjs` (18)
  - `tests/quality/test_function_and_file_size.py` (2 OK)
  - `tests/invariants/test_browser_view_token_values.py` (4 OK)
- `npm test -- tests/quality/test_mutation_test_selection.py` → **1** (Minor 2)
- Three quality files, 17:48:19–17:49:24:
  - `npm test -- tests/quality/test_node_test_selection.py` → 0
  - `npm test -- tests/quality/test_quality_invariants.py` → **1**, `test_prettier_source_format` (Minor 1)
  - `npm test -- tests/quality/test_source_tool_scope.py` → 0
- StrykerJS (`guidelines/testing.md`, „Mutation testing”) → 0, 17:34:14–17:47:28 (13 min 11 s, `concurrency` 4 from `stryker.config.json`):
  - Command: `node node_modules/@stryker-mutator/core/bin/stryker.js run --reporters clear-text --mutate "src/browser/sim/game.ts:640-650,src/browser/sim/game.ts:385-390,src/browser/sim/game.ts:950-954,src/browser/sim/saved-game.ts:1905-1911,src/browser/sim/saved-game.ts:1651,src/browser/sim/tutorial.ts:15-26"`
  - 66 mutants: 56 killed, 4 survived, 3 with no coverage, 3 errors in `tutorial.ts`.
  - Survivors: three at `game.ts:647`, a gap of the runner's list (Minor 2), and one at `saved-game.ts:1907`, out of scope.
  - The single-line pattern `saved-game.ts:1651` matched no file, so the `flag` read of the mark was not mutated. The crafted entries hold it.
  - An earlier attempt with an unknown option `--jsonReporter.fileName` ended at once (exit 1) and ran nothing.
- Not run: the full gate (`npm test` with no file), as the handoff says. Nothing but the cycle runs it before the merge, and at this head it would fail on Minor 1 and Minor 2. The rest of the Python stage (`.the-way/gate/run_tests.py`), beyond the five Python files above, stayed unchecked by me.
- Not run: a browser walk. Real stacking, hit testing and the real places of the frame are unverified by me. I rely on K1's measurements (`elementFromPoint`, trial click and tap at 1280 and 360) and on the absence of a stacking context in the header's CSS.
- No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.runs/task-cycles/samouczek/request.md` lines 1–70: the wording of the request items the remarks answer (items 1, 3, 5, 6, 7).
- `.runs/task-cycles/samouczek/cycle.md` lines 187, 193, 220: the red gate run and which case failed.
- `.runs/task-cycles/samouczek/task-frozen.md` lines 30–120 (*To do*, *Acceptance criteria*): the handoff names the frozen task as a measure.
- `tests/quality/test_mutation_test_selection.py` whole and `stryker.config.json` lines 1–40: to understand the mutation run's coverage.
- Code read for the review: `src/browser/sim/saved-game.ts` 1880–1935 and 203–211, `src/browser/sim/game.ts` 425–445, 615–650, 975–995, `src/browser/sim/run.ts` 514–516, `src/browser/view/tutorial-layer.tsx` 150–260, `src/browser/styles.css` around the header and `.account-menu-block`, `tests/startup.test.mjs` 145–330 and 462–710.
- `guidelines/styleguide-browser-view.md` lines 255–268 (rule on frames of blocks over the screen, the menu „Konto” among them).

## Working copies

- `.runs/review-corr/` held the logs of the test runs, of Stryker and of the checks. Removed before return.
- StrykerJS made its sandbox `.stryker-tmp/` in the worktree root and removed it itself (checked: absent after the run). With `--reporters clear-text` it wrote no `.runs/stryker/` (checked: absent).
- `dist/` (ignored) was rebuilt by each `npm test -- <file>`.
- `git status --short` is empty: the worktree, its index and branch are unchanged.

## Unread material

- The 11 decisions of remark 7 (D-40, D-272, D-275, D-322, D-329, D-334, D-440, D-442, D-447, D-499, D-513): **all read whole**, *Rationale* and *Rejected* included.
- Guidelines read whole: `guidelines/coding.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-saved-game.md`, `guidelines/testing.md`.
- `guidelines/styleguide-browser-view.md`: only the section „Hints of the tutorial” (1517–1530) and lines 255–268.
  - Of the decisions that section names, I read whole only D-40, D-272, D-329 and D-499 (with the 11).
  - D-482, D-501, D-518, D-525, D-526, D-529, D-42, D-43, D-44, D-265, D-288, D-302, D-311 and D-396 were read only where the diff shows them (D-482, D-501, D-518, D-525, D-526, D-529 *Verification* and parts of their bodies), or not at all (D-42, D-43, D-44, D-265, D-288, D-302, D-311, D-396).
  - The general rules the section's reasons name („A stylesheet of its own for each screen and each shared part”) were not read.
- D-519 and D-528: read in the hunks the diff shows (D-519 nearly whole: both binding paragraphs, *Verification*, *Rationale*, *Rejected*; D-528 its *Verification* and *Rationale*), not from their headings.
- Reports: `reports/correction-1-remarks.md` and `reports/k1-report.md` to `reports/k4-report.md` were read whole. `reports/review-whole-report.md` and `reports/review-whole-fix-report.md` were not opened beyond a search (named for context only).
- `task-frozen.md` was read in part (lines 30–120). The test files were read in the hunks of the diff and the passages named above, not whole.

## Searches not found or unclear

- Remark 6, first half (the executors' screenshots linked in the request): `request.md` (16:08) holds none of the K1 or K3 links. Unclear whether the orchestrator has yet to add them; not judged.
- The Stryker pattern `src/browser/sim/saved-game.ts:1651` matched no file (a single line is not taken as a range).
- `review-whole-report.md` and the fix report: no mention of `stryker` or `mutation-test-selection` (case-insensitive search). The earlier reviews did not run the mutation tool on the new simulation files, so Minor 2 went unseen.
