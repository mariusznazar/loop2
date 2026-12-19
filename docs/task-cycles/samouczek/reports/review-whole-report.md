FAIL ac6e8fcd4fbbf95745e570458597573145aeaa73

# Review of the whole change — task cycle "samouczek"

Range `31b454d725190b758055dc05fa42faeade186e1d..ac6e8fcd` (HEAD confirmed `ac6e8fcd4fbbf95745e570458597573145aeaa73`; 65 commits, 144 files, +14 756 −6 647). `.the-way` at the pinned `0a0ec260`. Read-only: the reviewed worktree's files, index and branch are unchanged (`git status --short` empty after the review).

Counts: 4 blocking (Important), 0 Critical, 16 Minor (one of them outside the task), 4 lines under Declined to judge (out of scope).

## Findings

### Critical

none

### Important (each blocking, within the task)

**I1. The instruction-file check warns five times: dead paths in the styleguide.** `guidelines/styleguide-browser-view.md:1524` names `first-rule.ts` and `pick-reading.ts`, and `:1529` names `tutorial-picture.tsx`, `tutorial-loop.tsx` and `tutorial-bracket.tsx`, as bare names. `python -B .the-way/instruction-files/check_instructions.py` (exit 0, "0 error, 5 warn") reports each as `dead-path … does not exist`. The product keeps this check at no warnings, and `whole_change.md` makes a warning an Important finding of this review. Why it matters: the section is the exemplar pointer of "Hints of the tutorial". A reader or a script that follows these paths from the root finds nothing. Fix: write the full paths (`src/browser/sim/first-rule.ts`, `src/browser/sim/pick-reading.ts`, `src/browser/view/tutorial-picture.tsx`, `src/browser/view/tutorial-loop.tsx`, `src/browser/view/tutorial-bracket.tsx`).
- Slice: 39, `ac6e8fcd`.
- Contradiction: no

**I2. The styleguide still states that the phone bar lies over the frames of hints, and that is no longer true.** `guidelines/styleguide-browser-view.md:1641` reads: "Pasek telefonu leży nad ekranem i jego warstwami, ramkami podpowiedzi też." There are no hint frames any more. The step and its dimming are drawn into `body` at `z-index: 3` (`src/browser/styles.css`, `.tutorial-step-hole` and `.tutorial-step`). The phone bar is `position: sticky; z-index: 1` inside the screen's isolated stacking context (`src/browser/maps-screen.css:867-869`). So a step's frame and its dimming lie over the bar. The step keeps the bar uncovered only by placement, because the bar carries `data-tutorial-clear` (slice 28) and `stepPlace` avoids that zone. Why it matters: task item 13 requires that "z reguł i list ekranów znika to, co mówi o ramce podpowiedzi". The sentence also tells a later change that stacking protects „Wejdź →”. That change could then drop the keep-clear mark, and the step would cover the bar. Executor 28 measured exactly that overlap before the placement fix. Evidence: `git grep "ramkami podpowiedzi"` finds only `:1641`. Fix: restate the rule as what is true, e.g. that a step keeps the bar clear as a zone (D-329), and drop "ramkami podpowiedzi".
- Slice: 39, `ac6e8fcd`.
- Contradiction: no

**I3. A step of a later moment scrolls the page while the map run goes on, taking „Pauza”/„Wznów” out of the window.** In `src/browser/view/controls/react-tutorial-step.tsx:464-469` the effect `measuredStandingScroll` → `window.scrollTo` runs for every step, with no condition on `later`. `standingScroll` (`:205-245`) ranks every possible scroll by `[covered, over, hidden, |by − middle|]`. So even when the element and the frame already fit at the current scroll, the page still scrolls to bring the element nearer the middle.

What the player meets:
- At a chill, a discovery, an amber bar or a change of the copy, the page jumps by itself in the middle of play.
- The amber step re-mounts when it moves to another bar (D-527), so the page jumps again then.
- Executor 31 measured the result at the chill step: the header with „Pauza”/„Wznów” and the solving condition leaves the window (header top −163 px at 1280 × 720, −42 px at 360 px), at the moment the character starts to lose health.

Why it matters:
- D-482 lets a later step stand "while the map run goes on and everything on the screen stays in reach". Its *Rationale* says the player "keeps every control, „Pauza” included", and its *Verification* lists "„Pauza” out of reach while a step of a later moment stands" as a violation.
- The styleguide rule this change writes gives the reason for keeping the later frame off the header: "to miejsca, których gracz nie może stracić z oczu" (`styleguide-browser-view.md:1528`).
- The mockup's scroll (`samouczek.html`, `scrollIntoView`) belongs to the steps of a path, which pause the game.

Fix: no automatic scroll for `later` steps, or scroll only when the element is out of the window. Keep the frame placement as it is.
- Slices: 17 `68f889c2` and 18 repair `e61fe235` (the scroll rule), shown first by 31 `ef3c62bf`.
- Contradiction: yes — D-482 (a step of a later moment leaves everything on the screen in reach; *Verification*, violates: „Pauza” out of reach while a step of a later moment stands).

**I4. Acceptance criterion 1 is unmet: steps and windows differ from the mockups in ways the task does not name and the definition does not give.** The criterion allows only differences named in the column "Zmiana wobec makiety", or given by the approved definition. The executors listed the following differences themselves, and I confirmed each in the CSS, the data or the code. None is named in the task.

These have no product reason recorded, cost a line or two, and change how the window reads. Fix them:
- The small heading of a window is in normal case. The mockups set it upper case with letter spacing: `postac.html:156`, `samouczek.html` `.modal .k { text-transform:uppercase; letter-spacing:.08em }`. The game has `.tutorial-window-heading` with no `text-transform` (`src/browser/styles.css`).
- The window title is `--font-size-heading` (about 16 px). The mockups' `.modal h2` is 22 px.
- The three points of the window of the first skills are a bulleted `ul` (`react-tutorial-window.tsx:188-190`), and the data hold no numbers (`hints.ts:415-432`). The task's table numbers them „1. … 2. … 3. …”, and the mockup draws an `ol`. The numbering is part of the text the task fixes (row 11).

These have a reason the executor names, but no one has accepted them. Each needs either a fix or the human's acceptance, named in the request:
- Step 2 of the first map run, „„Teraz” i „Potem””, lights the whole card `.now-frame`, scene included. The mockup lights only the rows (executor 30). Steps 1 and 2 then light overlapping areas.
- The drawing of the loop in „Jak myśli {imię}” is three boxes one under another with „↓”. The mockup draws an SVG ring (executor 29, reason: 360 px).
- The step of the animation lights the list alone, not the whole card `#prog` (executor 38).
- „▶ Jak {imię} wybiera” stands in the row of actions, not in the heading row (executor 37).
- The window stands centred in the room under the menu bar. The mockup has it at a fixed 80–90 px from the top, 30–40 px on the phone (executor 26).
- The dimming of the window is 0.75 (`samouczek.html`). `postac.html` has 0.72, and the mockups disagree with each other.

Why it matters: the criterion is the task's own measure of fidelity, and the definition makes the mockups binding ("Makiety są wiążące"). The orchestrator asked for exactly this judgment (gap 2). No executor read the styleguide whole or set screenshots side by side with the mockups.
- Spans slices 19 `aedfd4f3`, 26 `66d41796`, 29 `147c46e8`, 30 `ef5841ed`, 37 `8f540db9`, 38 `4db6efd3`.
- Contradiction: no

### Minor

1. **Verification of the new and rewritten entries has no `tests:` clause though tests hold their sentences** — `foundations/decisions.md`, D-482, D-518, D-519, D-520 to D-530 and D-42 — within the task.
   - These sentences have test lines (counted by `git grep "decision: D-…"`): D-482 44, D-518 21, D-519 12, D-529 18 and so on.
   - Their *Verification* still reads "an agent compares a change with the decision", with pairs for parts that tests hold. The template wants `tests: <parts>` and a pair only for the untested part (`.the-way/elements/decisions/template.md:305-312`).
   - The projected D-482, D-518, D-519 and D-42 carry "tests: TODO — … which the task of the tutorial writes". For D-42, no test quotes its new paragraph "What lies dimmed under a step or a window…".
   - Foundation agent A wrote these pairs on purpose, "kept until the tests stand (the return step drops them)" (`foundation-a-report.md:38-54`). This is the return step's work. Left as it is, a reader of D-482 would take it that no test guards it.
   - From the foundation step: `f55a7bd7`, `70915c44`.
2. **`tests/sim/saved-game.test.mjs:2261`** — the JSDoc of `DOCUMENT_V21` still calls version 22 "the current version". Since slice 13, 23 is current. This is slice 13's Minor; it is still there and was confirmed at the head. Within the task (slice 13, `93a0010e`).
3. **Dead props left by the change** — `underNow` (`src/browser/view/now-rows.tsx:148-180`) and `underCells` (`src/browser/view/body-row-cells.tsx:57, 242, 302`). Their only caller, `world-area.tsx`, stopped passing them in slice 30, and nothing passes them now (`git grep "underNow=\|underCells="` is empty). This is code with no user (gap 8). Within the task (slice 30, `ef5841ed`).
4. **A tracker fact that no screen reports** — `TutorialFacts.endedRunShown` (`src/browser/view/tutorial-tracker.ts:61-62, 473`). Only `tests/view/tutorial-tracker.test.mjs:472` sets it, by hand. The plan's "No hint stands on the screen of an ended map run" (slice 21) therefore holds only through the moments of the game state, which end with the run. The window of the first bracket (`bracketEditing`) and the second place of the campfire step can still stand in an editing opened on an ended map run. The answer to Q21 rests on "na skończonej wyprawie nie staje żadna podpowiedź". Wire the fact or drop it, and say which. Within the task (slice 21, `60544d1f`).
5. **Repeated code** — `src/browser/view/tutorial-bracket.tsx:25-33` draws ✓/✗ with the same `aria-label` texts („spełniony teraz” / „niespełniony teraz”) as `ConditionMark` in `src/browser/view/condition-field.tsx:609-619` (WAY-420; gap 8). Executors named two more repeats: `playHeld` in `tutorial-layer.tsx:468-478` repeats `playPick` of `run-entry.ts`, and `NAME_PLACE` in `program-head.tsx` repeats `NAME` of `tutorial-layer.tsx:80`. All are under the size threshold. Within the task (slices 34 `3f4e70bc`, 37, 38).
6. **A later map run can be taken for the first after a reload** — `src/browser/view/tutorial-tracker.ts:258-271` (`leftByReload`; gap 5). The steps: the player brings the hints back during a later map run, pauses it at minute 0, and reloads. The run then has `paused && minute === 0` with neither `firstRunWindow` nor `firstRunSteps` shown, so the window „Jak myśli {imię}” and the steps stand on that run. D-482 and D-519 return them "at the next map run the player starts". This is rare, and the last step only resumes the run. Within the task (slice 22 repair, `3d55201c`).
7. **The marks are rescanned only on DOM mutations inside the game element** — `src/browser/view/tutorial-layer.tsx:199-237`.
   - A marked element that a media query hides or shows when the window crosses 1280 px changes no attribute, so the layer keeps stale element facts. A step can then stand at a `display: none` element, at a zero rectangle.
   - So does a game element connected after the layer was built. The layer then scans nothing until the next change inside it; executor 38 had to make that change by hand in his test (gap 12).
   - In the running game the clock's drawing hid both cases.
   - Within the task (slice 23, `f61c592c`).
8. **The kitchen-sink page shows no window with points and a note** — `src/browser/kitchen-sink/tutorial-samples.tsx`. The window's `points` and `note` props, which the window of the first skills uses, have no sample. D-45 and the rule "States of shared controls" want each state (gap 6). One step or window at a time is a reason the file gives, and it is sound. Within the task (slice 20, `47281a53`).
9. **`guidelines/coding-simulation-module.md` gained three rows by hand** — `first-rule.ts`, `pick-reading.ts`, `tutorial.ts` as `copy`, outside `the-way-maintain-coding-guidelines` (gap 7). The rows fit the template, but the status of a file is the audit's call. On `coding-browser-module.md`: the template says "a file added after that audit takes no row until the guidelines are refreshed", and about 40 view files already have none. So the missing rows for the new view files are no finding. Within the task (slice 15, `0f499d62`).
10. **At 1280 × 720 the step „Program” (5 z m) leaves the top of the program above the window** — 28 px with no rule, 74 px with a rule (executor 30, gap 3). The text says "czyta program od góry" while the top of the program is cut off. The frame goes only under or above (`stepPlace`), though there is room at the side. Within the task (slices 17/18, seen in 30).
11. **`stepPlace` still has a fallback that covers the element** — `src/browser/view/controls/react-tutorial-step.tsx:158-175` (side `over`). It is reached only where both sides, in or out of the window, lie on a zone. The acceptance criterion says "żaden krok nie zakrywa elementu". `standingScroll` avoids it when a step stands, and every walk measured 0 px² of overlap. A later scroll by the player can still bring it out (gap 3). Within the task (slice 18 repair, `e61fe235`).
12. **Every hint waits while the menu „Konto” is open** — `src/browser/view/tutorial-tracker.ts:500` (`holder === null && !facts.accountMenu`). Task item 10 and row 17 make only the window of the bracket wait, since a window would dim the open menu. A step of a later moment is not modal. Row 13, D-528 and the acceptance criterion say the step of a discovery stands "od razu" ("at once"). D-528's own *complies* example says "once the menu „Konto” closes", which matches the code. The delay lasts only until the player closes the menu. The decision's binding sentence and its example should agree. Within the task (slice 35 `30b164e2`, with 21).
13. **`watchMarks` reads `getComputedStyle` up the tree for every marked element at every mutation** — `tutorial-layer.tsx:142-153, 206-212`. During a running map run, every clock drawing mutates the subtree. This is a performance smell, not measured. Within the task (slice 23).
14. **D-522, D-528 and D-530 carry `*Rejected:* unknown`** though their task rows name the ways not taken: row 16's "What the cycle would otherwise guess", and row 17's column. A form departure (WAY-364); no sentence would be read wrongly. Within the task (foundation step `f55a7bd7`).
15. **`tests/sim/saved-game.test.mjs:1959`** — "the one before the current version 19", a stale comment of an earlier raise. Slice 13's out-of-scope line. **Outside the task.**
16. **The guideline margin** — the four browser-view guideline files count 126 987 tokens (`slice_size.py` method), 13 under the 127 000 limit (gap 11). This meets the acceptance criterion, so it is no defect. It is listed so that the request says the next change to these files must shorten something first. Within the task, informational.

### The orchestrator's gaps, judged

1. **D-482 written whole; D-517 withdrawn into D-525 and D-482.** Sound. The task lets the cycle move sentences out of D-482 but does not require it ("może przenieść"). D-482's binding sentences match the definition (fingerprint ad7c9e91) word for word, and the check of the foundation passes. D-517's content, the hints of the program column hidden by the editing, is held more widely by D-525. Its sentence on the campfire's second place stands in D-482's third paragraph. No file references D-517 but its row in the withdrawn table. Row 7 (the sentence leaves D-288) is met. D-518 to D-530 carry rows 1–6, 8, 9, 12, 13 and 16–24 with the task's chosen ways and *Rationale*. D-40, D-42, D-44, D-272, D-274, D-275, D-322, D-329, D-334, D-440, D-442, D-447, D-499 (part) and D-513, the invariant `rule-state-from-pick` and the glossary terms "hint of the tutorial", "step of the tutorial" and "secondary action" match the projected entries, save the *Verification* clauses of Minor 1.
2. **Looks against the mockups.** See I4.
3. **Phone placement and overlaps.** The repairs `b4702131` (window coordinates) and `e61fe235` (never on a zone; scroll to give the frame room) are sound for the steps of a path, and the walks measured 0 px² of overlap at every step. What remains: I3 (the chill step scrolls the header out, and so does every later step), Minor 10 (step 5 at 1280 × 720) and Minor 11 (the `over` fallback).
4. **D-334 at the first minute.** `waitsInPause` (`now-lines.ts:127-138`) reads "before the character has begun an action" as "no game minute has passed", with the action already picked at minute 0. That is the only reading under which minute 0 can show „Czeka — pauza” with a winning rule, and it matches D-334 and the exception in `rule-state-from-pick`. No finding.
5. **The reload before „Pokaż mi ekran”.** The intended case is right: the window comes back, because it counts only at its button. The rule reaches one case too many; see Minor 6.
6. **The kitchen-sink page.** Minor 8.
7. **The coding guidelines.** Minor 9.
8. **Repeats and dead props.** Minor 3 and 5.
9. **`WINDOW_KIND`.** The final state passes `tests/invariants/test_browser_view_token_values.py` (exit 0). Slices 21–23 did not run that check, but the head is clean. No finding.
10. **Test files named in the plan's *Checks* that do not exist** (`tests/view/kitchen-sink.test.mjs`, `maps-phone-bar.test.mjs`, `program-head.test.mjs`). A gap of the plan: those checks never ran. Their behaviour is covered by `shared-controls.test.mjs`, `tutorial-map-page.test.mjs` and `pick-animation-button.test.mjs`, which I ran (all exit 0). No finding beyond the record.
11. **The guideline margin.** Minor 16.
12. **The animation layer's scan.** Minor 7.
13. **The raise of the saved-game version.** Only prepared. `SAVED_GAME_VERSION` is 23. Version 22 is refused as `version` before any of its game is read. The hints are read closed and strict: `fields`, `uniqueOf` with `Object.hasOwn`, duplicates refused, so `toString` and `__proto__` are refused (tests at `saved-game.test.mjs:5076-5096`). The game of version 22 held under version 23 is refused as `shape`, which shows the raise is needed. No server or deployment file changed, and the cycle deploys nothing. Q11 (loss accepted) stands.

### Slices that took a walk over

- **Slice 24 (from 17, 18, 23):** each requirement left to it has a case and a verdict: placement, the menu bar out of reach, the row of warnings light (made by a refused save), Escape, scrolling (wheel, keys, touch), Space and Enter, focus on the step and back, no side scroll at 360 px. The case "Wyposażenie" picking its tab is unchecked, with a reason (no known tree in a new game; tested in jsdom). Sticking to the bottom was not seen at 360 × 740 and was shown at 360 × 480. The walk was made before `e61fe235`; later walks (28 repair, 29–38) re-measured with the new placement.
- **Slice 26 (from 16, 19):** window in the middle, picture (96 px, layer, fire, chest, character), out of reach, Escape, no side scroll, focus. Two cases are unchecked with reasons: scrolling (the page had no scroll) and the row of warnings (needs a refused save). That second reason is weak, since slice 24 made one, but it is a reason.
- **Slice 37 (from 36):** marks from `readPick`, no minute under the marks, start anew, „Wznów”, „Restart”/„Zakończ”, the ended run, 360 px (a fault found and fixed in `264ead60`). Reduced motion is left to slice 36's check, with a reason.
- **Slices 25, 27–35 and 38** walked their own steps, each with cases and verdicts; the things not checked carry reasons.

### The executors' own-work checks (slices with no review of their own)

Each check I read names a requirement at the slice's weak point, and its check would catch it unmet: 21 (a stray count or save), 22 (the return after the hints are brought back), 23 (nothing seen changes; a hint with no mark does not stand), 29 („Pomiń samouczek” keeps the pause; „Czeka — pauza” only with a winning rule; mutations seen failing), 31 (the header zone; one at a time), 36 (reduced motion). Two weak points no own-work check aimed at: the later step's scroll, which slice 31 observed and passed on as "an earlier slice's" (I3), and the mockup comparison (I4).

## Declined to judge

- Firefox and Edge: D-396 leaves them to a human.
- The third success criterion of the definition (a person who does not know the game goes through alone): the task puts it out of scope, for the human at the project's close.
- Whether the request's description names rules 25–30 part by part (task item 13): it concerns the request, not the commits.
- The screenshots in the screenshots repository: not opened. I judged looks from the CSS, the code and the executors' measured lists (I4).

## Checks

| Command / method | Exit / result |
|---|---|
| `python -B .the-way/instruction-files/check_instructions.py` (reviewed worktree, 14:55) | 0; "0 error, 5 warn, 118 info" — the five warnings are I1 |
| `python -B .the-way/elements/common/foundation_check.py` (reviewed worktree) | 0; "0 errors" |
| `python -B .the-way/task-cycle/change_file_sizes.py 31b454d725190b758055dc05fa42faeade186e1d ac6e8fcd` | 0; 144 files, +8 109 lines; largest new files `tutorial-layer.tsx` 677, `tutorial-tracker.ts` 630, `react-tutorial-step.tsx` 529; largest growth `rule-row.tsx` 399 → 552, `styles.css` 2 097 → 2 245, `hints.ts` 101 → 560 |
| `python -B -m unittest tests/quality/test_function_and_file_size.py` in a worktree of the base | 0; 2 tests OK |
| the same in a worktree of the head | 0; 2 tests OK. `node tests/quality/eslint-size-rules.mjs`: base "0 … over a threshold in 566 files", head "0 … in 593 files", so the change pushed nothing over a threshold |
| `npm test -- <file>` in the head worktree, 15:04:06–15:07:25, each exit 0: `tests/invariants/test_browser_view_token_values.py`, `test_design_token_contrast.py`, `test_browser_view_focus_outline.py`, `test_player_map_run_pace.py`, `tests/sim/saved-game.test.mjs`, `tutorial.test.mjs`, `pick-reading.test.mjs`, `hints.test.mjs`, `tests/view/account-screen.test.mjs`, `tutorial-tracker.test.mjs`, `tutorial-paths.test.mjs`, `tutorial-step.test.mjs`, `tutorial-step-reach.test.mjs`, `tutorial-layer.test.mjs`, `tutorial-band-chill.test.mjs`, `pick-animation-button.test.mjs`, `pick-animation-hint.test.mjs`, `shared-controls.test.mjs`, `tutorial-first-run.test.mjs` | all 0 (log `.runs/review-whole/tests.log`) |
| Manual: every text of the data (`hints.ts`) against the table of task item 11, by a script that splits each table text into sentences and searches the concatenated text parts | every sentence present; the words in `running`, `positive` and `warning` are exactly „Teraz”, „Potem”, „stoi” (step 2) and „nie może teraz ruszyć” (amber step) |
| Manual: `git grep` for `react-hint`, `ReactHints`, `WhoHint`, `HintStack`, `hint-place`, `focusClearOfHints`, `hint-moments`, `hint-tracker`, `hint-reading`, `hint-samples` | none; „ramkami podpowiedzi” at styleguide `:1641` (I2) |
| Manual: the count of the guideline tokens (`slice_size.py` method) | four browser-view files 126 987 ≤ 127 000 |

Not run: the full gate (`npm test` with no file), which the handoff forbids. It is the orchestrator's or CI's. StrykerJS on the changed simulation files: not run, since the change of `saved-game.ts` is one numeric literal, and the new simulation modules carry their own unit tests, which pass. No command ran longer than 15 minutes; the longest was the batch of 19 files, 3 min 19 s, run one file at a time.

## Reaches beyond the dispatch

- `src/browser/view/tutorial-tracker.ts`, `tutorial-moments.ts`, `tutorial-layer.tsx`, `controls/react-tutorial-step.tsx` and `controls/tutorial-reach.ts`, read whole: the parts most likely wrong.
- `src/browser/sim/tutorial.ts`, `first-rule.ts` and `pick-reading.ts` whole, and `game.ts` `ruleSigns` (`:225-251`) with `program.ts` `RuleJudgement` (grep), for the marks' source.
- `src/browser/sim/saved-game.ts` `oneOf`, `uniqueOf` and `hints` (`:247-263`, `:1834-1837`): the trust boundary.
- D-395 and D-265 whole, from the run through the index's headings (a shared control's knowledge of screens, its form).
- `.the-way/elements/decisions/template.md:285-324` (Verification) and `.the-way/product-guidelines/coding/template.md:255-300` (the file table): for Minor 1 and 9.
- Mockup CSS `samouczek.html:166-190` and `postac.html:156`: for I4.
- `src/browser/maps-screen.css:867-869`: for I2.

## Working copies

- `.runs/review-whole/base` (worktree of `31b454d7`) and `…/review-whole/head` (worktree of `ac6e8fcd`), each with `.the-way` initialized at `0a0ec260`, and `node_modules` as a junction to the reviewed worktree's (the lock file is the same at both commits). The junctions were removed first (`rmdir`), then both worktrees with `git worktree remove --force`, then `git worktree prune`. `git worktree list` no longer shows them.
- What remains in `.runs/review-whole/` are plain files (ignored): `index.txt` and `sections.txt` (decision index), `decisions.diff`, `fc.txt`, `size-base.txt`, `size-head.txt`, `tests.log`, `t.out`, `texts.txt`, `text-compare.txt`.

## Unread material

**Decisions:** 21 decisions of the index of my selection read whole: D-482, D-518, D-519, D-520, D-521, D-522, D-523, D-524, D-525, D-526, D-527, D-528, D-529, D-530, D-42, D-44, D-274, D-501, D-517 (withdrawn), D-395, D-265.
- The index (`.runs/review-whole/index.txt`; sections "Tutorial", "Look of the browser view…", "Screen of a map run…", "Saving the game state…"; parts `browser-view`, `simulation`, `agent-workflow`, `product-foundation`; the decisions in play) lists 99 in full and 362 by heading. I ran through the 362 headings.
- Of the 99 listed in full, I read only the parts the diff shows of these, which bear on the change and were not read whole: D-40, D-272, D-275, D-322, D-329, D-334, D-440, D-442, D-447, D-499, D-513.
- D-04, D-21, D-51, D-122, D-123, D-193, D-194, D-199, D-206, D-280, D-285, D-288, D-308, D-330, D-425, D-45, D-489, D-508 and D-509: their task passages only, as the task quotes them; not opened.

**Guideline files:**
- `guidelines/coding.md` read whole.
- `guidelines/styleguide-browser-view.md` not read whole: about 65 700 tokens. Read: the section "Hints of the tutorial" (`:1517-1529`), the screen Mapy rule at `:1641`, and the whole diff of the change to the file.
- `guidelines/testing.md` not read whole: only the rows the change touched, through slice 13's review and the diff.
- `guidelines/coding-browser-module.md` not read whole: the table head (`:1-24`) and the diff.
- `guidelines/coding-simulation-module.md`, `coding-content-data.md` and `coding-saved-game.md`: not read.

**Other:**
- The definition: only the projected entries by heading — D-482, the two new decisions, D-42, D-44, `rule-state-from-pick` and the glossary.
- The mockups: only the CSS lines named above.
- Executor reports: read in part (own-work checks, walks, differences from the mockup, concerns) for 18, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 36, 37 and 38. The other 23 reports were not opened.
- Foundation reports A, B and C: grepped for *Verification* only.
- The screenshots: not opened.

## Searches not found or unclear

- The test files named in the plan's *Checks*: `tests/view/kitchen-sink.test.mjs`, `tests/view/maps-phone-bar.test.mjs`, `tests/view/program-head.test.mjs` — do not exist (gap 10).
- A screen that reports `endedRunShown` to the tracker: none found (`grep -rn endedRunShown src`; Minor 4).
- A test line `decision: D-42 "What lies dimmed …"`: none (Minor 1).
- Any caller passing `underNow=` or `underCells=`: none (Minor 3).
- Unclear: whether "od razu" in row 13 and the acceptance criterion allows the wait for the menu „Konto” that D-528's example gives (Minor 12).
