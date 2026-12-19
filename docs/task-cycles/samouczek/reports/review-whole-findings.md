# Findings of the review of the whole change — for the one fix (round: findings)

Source: `reports/review-whole-report.md` (FAIL ac6e8fcd). The text below is the reviewer's own, cut from its report. Each blocking finding carries the reviewer's mark `Contradiction:` (I3 only: yes — D-482). Minor findings 1 to 14 are within the task and are fixed in this round unless the orchestrator's assignment says otherwise; Minor 15 is outside the task and Minor 16 is informational: neither is fixed.

## Assignment of the orchestrator (two agents, one after the other, one round)
- **Agent A (code and tests):** I3; the first group of I4 (heading in upper case with letter spacing, window title 22 px, numbered points — „These have no product reason recorded… Fix them”); Minors 2, 3, 4, 5, 6, 7, 8, 10, 11, 13. The second group of I4 („These have a reason the executor names, but no one has accepted them”) is NOT fixed: the request names each for the human to accept; do not change those.
- **Agent B (documents):** I1; I2; Minors 12 and 14. (Minor 1, the `tests:` clauses of the verification of the new decisions, is the return step's work: leave it. Minor 9 needs no change.)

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
