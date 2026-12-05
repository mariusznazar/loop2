# Executor report: slice 9 (tests of the hints of the screen of a map run: 2, 3 and 6)

**Status:** done with concerns

## Commits and files

- Commit `fa3c1495` on `task/samouczek` (base `0a0e347a`), by path:
  - `tests/view/hints-run-screen.test.mjs` (new, 405 lines added)
  - `tests/view/hint-frame.test.mjs` (1 line changed: the `decision:` line at line 156 now quotes the whole D-288 sentence that begins "It is as tall as its content…")

## Checks

- `npm test -- tests/view/hints-run-screen.test.mjs`: exit 1, as expected until Slice 10. 7 cases: 1 passes (the case with controls that carry no `hints` draws no hint, C6), 6 fail on their assertions, not on a missing module. Each failure is the frame the screen does not draw yet, or a precondition that needs that frame.
- `npm test -- tests/view/hint-frame.test.mjs`: exit 0, 4 of 4 pass.
- `python -B .the-way/elements/common/foundation_check.py`: exit 1, 2 errors, both on the base too and not this slice's: `tests/view/body-row.test.mjs:553` and `tests/view/shared-controls.test.mjs:899` (quotations of D-337 that stand in no binding sentence). The base had 3 errors; the `hint-frame.test.mjs:156` error is gone, and the new file raises none.
- Not run: the whole gate and `npm test` without a file, per the handoff.
- Build (`node scripts/build.mjs`) ran before the probes, and the test runner builds again on each run.

## The new file's cases and their faults

1. First minute, copy with no rule, character waiting: hint 2 (`streak`) right under `.run-header`, hint 3 (`noRule`) right under `.now-row`, and exactly these two frames. Fault: frame missing, in the wrong place, or another hint drawn. Fails: no frames.
2. Hint 3 goes at the copy's first rule, from the game at the first chill (minute 84, D-123) or from the player (`setProgram`). Fault: the frame stays after the rule. Fails: the frame is not drawn at minute 83 yet. Note: at minute 84 the simulation already holds the rule the game writes, so the "minutes of a fight without a wait" clause of the task is not held at screen level (see concerns).
3. Chilled at minute 84 (temperature 34.984 < `BALANCE.body.chilledBelow` 35.0): hint 6 (`chill`) right under `.body-cells`, and right under `.body-explanation` once a value cell is opened by a press. Fault: frame beside the cells or not moving with the explanation. Fails: no frame.
4. After the end of the run (death at minute 243 on the empty program), with the end-of-run window open: no frame of hints 2, 3 or 6 visible, and no `stood` call from the tracker while the window stands. Fault: a frame left on the covered screen, or one reported as stood. Fails at the precondition (no frame yet).
5. The close button of hint 2's frame calls `closed("streak")` on the tracker. Fault: `✕` not telling the tracker. Fails at the precondition (no frame yet).
6. Hidden screen (`element.hidden`): no visible frame and no `closed`, `ended`, `sent` or `runStopped` call; frames back on return. Fault: a frame drawn while hidden, or a call that ends a moment. Fails: no frames yet.
7. Controls with no `hints`: no `.hint` drawn. Passes now (C6 guard).

The tracker is built with `createHintTracker` over a minimal store (`get`, `halted`, `act`); every call the screen makes to it is recorded by a wrapper around the real tracker's methods. Frames are identified by their words in `HINTS` (`src/browser/sim/data/hints.ts`), not by position in the data.

## Decision lines

- New file: `decision:` lines quote sentences of D-482 that begin a sentence: "The game teaches with short hints…", "A hint says what is on the screen…" (quoted in full), "A hint stands from the start of its moment…", "A hint counts as shown only once…", "A hint lies in a frame over the screen…".
- `hint-frame.test.mjs:156`: quotes the D-288 sentence that begins "It is as tall as its content…" and ends "…the rows it lies over are out of the reach of the keyboard and the mouse while it stands." The sentence is about the rule window; the case holds the frame's reach, which To do point 1 says follows D-288's rule for the window's rows. The foundation check holds the quotation; whether the sentence fits the frame is a judgement the orchestrator may want to look at. The other choice was another entry; none in the read set has a sentence about reach.

## Probes (scratch, removed)

- A fresh manual run with an empty copy: `nowAndNext` is `wait` at minutes 1 to 83, `action` from 84 on, when the game writes the first rule and the discovery band stands. The copy holds 0 rules until minute 84 and 1 rule after it.
- Death of the character on the empty program: minute 243 (`mapRunEnded` true, `death` set).

## Choices made

- Frames are placed by DOM adjacency: the frame (or its `.hint-place` wrapper) must be the next element sibling of the anchor and hold only that hint. Choice: adjacency, so "right under" means nothing between them. Way rejected: a position check by bounding boxes, which jsdom cannot lay out. Cost if wrong: a frame in a wrapper that is not the next sibling fails the case; the fix is in the test's `frameRightAfter` helper.
- Hint 2 and hint 3 are checked as the only two frames of the first minute; the way rejected was checking only their presence. Cost if wrong: a later slice that legitimately draws a third hint at minute 1 breaks case 1.
- Hint 6 is checked under the cells with the explanation closed, and under the explanation once open, by pressing the first value cell whose `aria-expanded` is `false`.

## Concerns and unchecked

- The task's clause "also through minutes in which the character fights and does not wait" is not held at screen level. The forest run with an empty copy has no fight before the first chill, and the game writes the rule at that chill, so a screen state with zero rules and a non-wait minute does not exist without a new fixture. The tracker's own case `hint 3, begun while the character waits, lasts through a minute of an attack until the copy's first rule` (`tests/view/hint-tracker.test.mjs:371`) holds it. Left for the orchestrator to decide whether a screen case is needed.
- The first case of the precondition group uses the state after `advanceMinutes(…, 1)`; the test checks `minute === 1`, the probe showed the wait at minutes 1 to 83.
- Hint 6's "stops being chilled" end is not held here (not in the handoff's list for this slice).
- The screen-level cases depend on Slice 10 taking `controls.hints`; the names of the DOM hooks used (`.hint`, `.hint-text`, `.hint-place`, `.run-header`, `.now-row`, `.body-cells`, `.body-explanation`, `.body-row button`, `.end-window`) are the current ones in `src/browser/view/`.

## Unread material

- `guidelines/styleguide-browser-view.md`: 2409 lines; the read stopped at line 509 because the read tool capped the page, so the rest (including the rule about the hint frame `react-hint.tsx` and the rule "Hints of the tutorial") was not read whole. The entries it names in the handoff are not affected by this slice's change of tests only, but the read is not whole.
- `guidelines/testing.md`: 510 lines; read to line 177 of 510 (the read tool capped the page); the rest, including the rules about the trust boundaries table beyond row 177, was not read.
- `guidelines/coding.md`: read whole.
- `src/browser/AGENTS.md`: read whole.
- `tests/view/run-screen.test.mjs`: read lines 1 to 230 and 230 to 340 (partly); the rest not read; the helpers copied are from the read range.
- `foundations/invariants.md:1198-1207` (document-test-memory-limit), `foundations/part_map.md`, `foundations/decisions.md` D-04 and D-207, and `D-482` beyond the sentences quoted: not read in full. D-482 was read in full (lines 13974-14055); D-288 read at 10097-10120.
- `.runs/task-cycles/samouczek/task.md` and `plan.md`: not read beyond the copies in the handoff.
- `src/browser/view/hint-tracker.ts`: read whole. `src/browser/view/hint-moments.ts`: read whole. `src/browser/view/run-screen.tsx`: read whole. `src/browser/sim/data/hints.ts`: read whole. `src/browser/view/controls/react-hint.tsx`: read lines 30 to 92 and the class names; the rest not read.

## Searches not found or unclear

- The `hint-frame` check's line 156 was the only error of that file; the foundation check reports the two D-337 errors (`body-row.test.mjs:553`, `shared-controls.test.mjs:899`) on the base too.
- No search for the sentence that the reach of a frame follows: none in D-482, D-288 only for windows. The analogy is the task's To do point 1.

## Other places that state what changed

- none: this slice changes tests only, and no file states the count, name or path it changes.

## Searched for and not found in the rule and invariant read

- No invariant test of the `browser-view` token rule applies to test files; not run.

## Working copies

- The probe scripts and logs under `.runs/executor-9/` were scratch files in the worktree's ignored `.runs/`; removed before return, with the probe's results recorded above.
- No worktree of a commit was made.

## Own-work check (section 3)

- Requirement: hint 2 right under the header and hint 3 right under "Teraz" in the first minute, with the wait text, and the three frames' places, faults and ends.
- Check: the new file, run with `npm test -- tests/view/hints-run-screen.test.mjs`, exit 1, six assertions failing on the missing frames, one passing (the guard with no `hints`).
- Ui check and walkthrough: not read, because this slice alters no shown screen and no behaviour a user sees; the tests add no UI.
