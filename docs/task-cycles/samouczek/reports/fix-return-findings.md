# Findings of the review of the return step (`reports/review-return-report.md`, `FAIL b6fd0e7de7e44438fe1ef927ed3f097232bb0318`)

One blocking finding, in the reviewer's words. Its Minor finding is not fixed.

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
