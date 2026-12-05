FAIL b6fd0e7de7e44438fe1ef927ed3f097232bb0318

# Review of the return step, task samouczek

Range `d98dd7dac197e24fe18c35cf530d5b79de317deb..b6fd0e7de7e44438fe1ef927ed3f097232bb0318`, two commits:
`b7be8262` (foundations/decisions.md: D-482, D-207, D-44) and `b6fd0e7d` (tests/view/hint-frame.test.mjs:
three `decision:` lines). `git rev-parse HEAD` in the worktree is the head given. `.the-way` stands at the
pinned commit `a1037baf8e346d9c380299f8d77023628953950d`.

## Findings

### Critical

none

### Important

**I-1. D-482's new sentence on the reach under a frame says what the code does not do: hint 1's frame lies over the character's name link (and, in an earning loop, over „Zatrzymaj”), which stay in keyboard reach.**

- Place: `foundations/decisions.md:13989-13992` (new sentence of D-482's fourth paragraph:
  "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its
  „✕” stays in reach, …"), `foundations/decisions.md:14006-14009` (the same in the clause `tests:`:
  "the controls under a standing frame, … out of the reach of the keyboard and the mouse"), and the
  `decision:` line the range writes at `tests/view/hint-frame.test.mjs:160`.
- What is wrong: `lay` in `src/browser/view/controls/react-hint.tsx:172-178` takes out of reach only the
  controls that stand *after* the stack in document order
  (`if ((host.compareDocumentPosition(part) & FOLLOWING) === 0) continue;`). Hint 1's place is laid
  *upward* from its place: `src/browser/maps-screen.css:510-516`
  (`.maps-who-program > .hint-place { position: absolute; bottom: 100%; … }`), and the comment there,
  `src/browser/view/maps-screen.tsx:221-223` ("the frame lies over the lines above the list") and the
  styleguide (`guidelines/styleguide-browser-view.md:1605-1606`: „na imieniu tej postaci i jej
  wierszach”) all say the frame lies on the lines above the list „Program:”. Those lines stand *before*
  the stack in the document (`src/browser/view/maps-screen.tsx:286-317`): the link `a.maps-who-name`
  (a control by `CONTROLS`, `a[href]`) always, and the button „Zatrzymaj” of `.maps-who-loop` where
  the first character runs an earning loop — which happens once the hints are brought back, since
  hint 1 returns at the next opening of a map card until the next „Wejdź” (D-482 third paragraph). So
  while hint 1 stands, Tab reaches a link (or a destructive button) hidden under its frame; the mouse
  does not, as the frame paints over it (`styles.css` `.hint { position: relative; z-index: 1 }`).
  The entry the range writes says that what the frame lies over is out of reach of the keyboard; for
  hint 1 it is not. The styleguide rule „Hints of the tutorial” names exactly this as Bad („Tab, który
  trafia w przycisk pod ramką”, `guidelines/styleguide-browser-view.md:1578`), and task *To do* 1,
  last paragraph, requires it („To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy,
  dopóki ona stoi”).
- The test the range points at this sentence holds the opposite for the case: the case at
  `tests/view/hint-frame.test.mjs:159-165`, now under the line `decision: D-482 "While the frame stands,
  what it lies over is out of the reach …"`, lays the probe `before` at `[120, 160]` inside the frame's
  box `[100, 200]` and asserts it stays in reach (`inertProbes` equals `["under"]`), its comment calling
  "a control before the frame … taken out of reach" a break. A reader of the test sees the quoted
  sentence over an assertion that a control the frame lies over is in reach.
- Why it matters: WAY-263 — the change's files fail to do what the entry it writes requires; the entry
  states the reach more broadly than the code gives it. A keyboard player on Mapy tabs onto a control
  the hint hides; the behaviour the task asked for is missing on the one hint of the screen Mapy, and
  no test can see it (the screen tests of hint 1 lay out no boxes, the control test asserts the
  opposite).
- Evidence: the probe `.runs\task-cycles\samouczek\reports\review-return-probe-hint1-reach.test.mjs`,
  run from the worktree root as `node --test .runs/task-cycles/samouczek/reports/review-return-probe-hint1-reach.test.mjs`
  (exit 0), output in `…\reports\review-return-probe-hint1-reach.out.txt`:
  `PROBE frames=1 stackAfterName=true nameInert=false selectInert=true`. It mounts the real screen Mapy
  (`createMapsScreen` with a hint tracker, as `tests/view/hints-maps-screen.test.mjs` does), gives the
  frame the box `[100, 200]` and the first character's name link `[130, 150]` (where the CSS puts it,
  under the frame), and the select after the stack `[150, 170]` for contrast: the select is made
  `inert`, the name link under the frame is not. The boxes are given by hand (jsdom lays nothing out);
  the frame's height over the name in a real browser was not measured — the CSS, the code comment and
  the styleguide each place it there.
- Way out, for the orchestrator to weigh: the requirement of the task is the reach, so the code is
  what is short — `lay` taking out of reach every control of the screen under a frame's box outside
  the stacks and the window, not only those after the stack, and the case at `hint-frame.test.mjs:159`
  asserting that; qualifying the sentence instead ("what stands after it") would write a gap the task
  does not allow.

Contradiction: yes — D-482 (the sentence the range writes on the reach under a frame), and task *To do* 1, last paragraph.

### Minor

**M-1. D-482's clause `tests:` names the exception for "a window of a rule" only, while the sentence names "a window of a program rule or of a rule group".**

- Place: `foundations/decisions.md:14008` ("save under a window of a rule") against `:13991`.
- The control test `tests/view/hint-frame.test.mjs:179` uses a generic `.rule-panel`, which both
  windows are, and `useStandingWindow` (`src/browser/view/program-panel.tsx:381-391`) feeds either to
  `over`; no screen test opens the window of a group over the stack. The behaviour is held at the
  control; a reader of *Verification* may take the group window's part as unheld. Wording, or a case
  of the group window in `hints-program-panel.test.mjs`, would close it.

## Each entry the range writes, as checked

- D-482: new sentence, *Rationale* additions and clause `tests:` — compared with `lay`,
  `useStandingWindow`, the CSS of each hint place and the styleguide. The window part, the stack
  below its area ("none beside it", same screen only) and the „✕” in reach hold as the code does;
  the reach under a frame does not hold for hint 1 (I-1). The *Rationale*'s "the window of a rule
  opens at acts that start a hint of the column of the program, such as the adding of a rule" agrees
  with D-124 (adding a rule opens the window) and hints 5 and 8.
- D-207: the new clause ("a hint that comes to count as shown saved at once, with one save request
  where a reading ends its moment, and carried by the save where an act of the player ends it") is
  held by `tests/view/state-store.test.mjs:420-435` (one save, `sent.length === 1`, carrying
  `noRule`, the run going on) and `:438-447` (the save after an act carries `streak`), and by
  `tests/view/account-screen.test.mjs:4495-4500`. The two removed pair items are each held by the
  first case (a reading ending a hint's moment, one save after it; no wait for the next act). Correct
  under the return step's rule on pairs.
- D-44: the clause `tests:` additions are held by `tests/view/shared-controls.test.mjs:933` (health
  cell, `control-border` through the stylesheet, `aria-expanded`) and `:2296` (one stack, an aside
  each with text and „✕” labelled „Zamknij podpowiedź”); the pair kept for a screen-made frame or
  button, which no test catches — agrees.
- `tests/view/hint-frame.test.mjs`: three `decision:` lines; each quotes D-482 word for word
  (foundation check 0 errors). The D-288 line removed at :160 quoted a sentence about the window of a
  rule, which the case does not draw; D-288's sentence keeps its lines in other files (author's
  count; `hints-program-panel.test.mjs:618` among those I saw). No assertion changed; no test changed
  its outcome. The line at :160 sits over a case that contradicts it (I-1).
- No invariant test changed.

## Against the task and the method of the step

- The place of each row of *Settlements to record* (return-report.md, "where each settlement went")
  agrees with D-482's paragraphs I read: rows 1, 7 in the first; 2, 11 in the second; 8 in the third;
  9 in the fourth.
- Nothing added that nobody asked for; no reserved choice; no trust boundary or irreversible
  operation in the range; no screenshot among the commits.
- Own-work check of the author: it named the right weakest requirement (the new D-482 sentence says
  what the code does), but its check read `lay` and the control test only, with no look at a place
  whose frame lies upward, so it could not catch I-1.
- Walk: none, rightly — the range changes no behaviour of the running product.

## Declined to judge

- A „✕” of a frame that the window of a rule overlaps only in part is made `inert` while still visible
  (`react-hint.tsx:161-164` reads the frame's box, not the „✕”'s): the code is outside this range, the
  sentence the range writes says the same ("lies over the frame, which takes that „✕” out of reach"),
  and *Accepted with it* names it.
- Stale headers of test files that say cases fail until a slice (`hints-program-panel.test.mjs:7`,
  `hints-maps-screen.test.mjs:5-6`, `add-rule-reason.test.mjs:7`, `shared-controls.test.mjs:2275-2276`):
  outside this range, named by the author and by earlier reviews.

## Checks

| Command / method | Exit | Result |
|---|---|---|
| `git rev-parse HEAD`; `git -C .the-way rev-parse HEAD` against `git ls-files --stage -- .the-way` | 0 | head as given; `.the-way` at the pinned `a1037baf` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 12 of 12 |
| `npm test -- tests/view/state-store.test.mjs` | 0 | 17 of 17 |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 78 of 78 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 | 8 tests, OK |
| `node --test .runs/task-cycles/samouczek/reports/review-return-probe-hint1-reach.test.mjs` | 0 | probe of I-1: name link under the frame not `inert`, select after the stack `inert` |
| Manual: `lay`, the CSS of each `.hint-place`, `maps-screen.tsx` member row, against D-482's sentence | — | I-1 |

A first call `npm test -- <three files>` exited 2: the script takes exactly one file; the files were run
one by one above. Not run: the whole gate and `npm test` with no file (the handoff forbids them);
`tests/view/account-screen.test.mjs` (read, not run; no file it reads changed in the range); a real
browser measure of hint 1's frame over the name link (the probe gives the boxes by hand).

## Reaches beyond the dispatch

- `src/browser/view/controls/react-hint.tsx` (whole up to the component), `program-panel.tsx`
  (`useStandingWindow`, `ColumnHints`), `maps-screen.tsx` (`WhoHint`, `CharacterRow`), the CSS of
  `.hint-place` in `maps-screen.css`, `program-panel.css`, `run-screen.css`, `styles.css`: to compare
  D-482's new sentence with the code.
- Tests: `tests/view/hint-frame.test.mjs` (cases of the reach), `state-store.test.mjs:395-475`,
  `account-screen.test.mjs:4445-4504`, `shared-controls.test.mjs:2273-2322`,
  `hints-maps-screen.test.mjs:1-120` (to build the probe), `hints-program-panel.test.mjs:605-644`: the
  tests the new clauses `tests:` name.
- `guidelines/styleguide-browser-view.md`: the rules „The window of a rule and of a rule group” and
  „Hints of the tutorial” (the two the handoff names), not the file whole — see below.
- `the author's rule file on scripts`, as the session's instructions ask before a script.

## Working copies

- `.runs\review-return\` (the probe, its outputs, test logs):
  removed. The probe and its output are kept in
  `.runs\task-cycles\samouczek\reports\review-return-probe-hint1-reach.test.mjs`
  and `…\reports\review-return-probe-hint1-reach.out.txt`. No worktree or clone made.

## Unread material

- `guidelines/styleguide-browser-view.md`: only the two rules the handoff names were read whole
  (lines 1486-1647), not the file whole.
- `guidelines/testing.md`: not read; the range changes only `decision:` lines of one test file, no
  case or assertion.
- `foundations/decisions.md`: D-482, D-207 (up to its *Rationale*'s middle), D-44, D-04 (to its
  *Verification*'s middle), D-395, D-407 read; D-288 read through its first two paragraphs and the
  start of *Verification*, not to its end.

## Searches not found or unclear

- A screen test that lays out boxes for hint 1 on the screen Mapy and checks the reach under it: not found.
- A screen test that opens the window of a rule group over the stack of the column of the program: not found (M-1).
