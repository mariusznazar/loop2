# Return step, task samouczek

## Status

done with concerns

The foundation is brought to the code in one commit. One follow-up lies outside my boundary: the new sentence of D-482 on the reach under a hint frame is held by tests whose `decision:` line still quotes D-288 or that carry no line; the lines to change are given under "Test lines to change". Until they change, the new clause of D-482's *Verification* names tests that no `decision:` line of that sentence points to.

## Files and commits

| File | Added | Removed |
|---|---|---|
| `foundations/decisions.md` | 28 | 15 |

Commit `b7be826263eac16ee2a7f5365b367dcdec728da6` on `task/samouczek`, after `d98dd7dac197e24fe18c35cf530d5b79de317deb`. No product code, no test, no guideline changed.

## Entries

No precedence between decisions is recorded.

| Entry | Mark | Meaning (EN) | Znaczenie (PL) |
|---|---|---|---|
| D-482 | the cycle's | While a hint's frame stands, what it lies over is out of the reach of the keyboard and the mouse and its „✕” stays in reach, save under a window of a rule or of a rule group, which takes that „✕” out of reach and leaves everything in the window in reach. | Póki stoi ramka podpowiedzi, to, nad czym leży, jest poza zasięgiem klawiatury i myszy, a jej „✕” zostaje w zasięgu, chyba że nad ramką leży okno reguły albo grupy reguł: ono wyjmuje ten „✕” z zasięgu, a wszystko w oknie zostaje w zasięgu. |
| D-207 | the cycle's (*Verification* only) | The tests hold the save of a hint that comes to count as shown, so its two pair items go. | Testy trzymają zapis przy podpowiedzi, która zaczyna się liczyć jako pokazana, więc jej dwa przykłady odpadają. |
| D-44 | the cycle's (*Verification* only) | The clause `tests:` also names the health cell as a button of the cells' kind and the shared control of the hint; the pair stays, since no test catches a screen that makes a frame or button of its own. | Klauzula testów nazywa też komórkę zdrowia jako przycisk komórki i wspólną kontrolkę podpowiedzi; para przykładów zostaje, bo żaden test nie łapie ekranu z własną ramką albo przyciskiem. |

### D-482: whether it gains the sentence (Q-11)

Yes. It passes the plan test (it binds after the merge) and the template's "Where it goes": it is behaviour with a real cost (covered controls wait for „✕”; in the phone layout the tabs under the program too), not only a look, and D-482 already answers the question in part ("it covers a part of what lies under it"). D-288 holds the parallel sentence for the window in the log. The task gives the meaning (*To do* 1, last paragraph: „To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi […], a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.”). The exception for a window lying over the frame is not in that passage: it comes from the plan's Choice C18, the styleguide rule „Hints of the tutorial” and the code (`lay` in `src/browser/view/controls/react-hint.tsx`); without it the sentence would be false. The request should put it before the human.

### Added and changed text, word for word

- D-482, fourth paragraph, new second sentence: "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach, save where a window of a program rule or of a rule group lies over the frame, which takes that „✕” out of reach and leaves everything in the window in reach."
- D-482, *Rationale*, added after "(D-334).": "The keyboard would reach a control that a frame hides, so what lies under a frame is out of reach while it stands, as the rows under the window of a rule are (D-288), and „✕” gives it back. The window of a rule opens at acts that start a hint of the column of the program, such as the adding of a rule, so it lies over the hints there, which would otherwise cover what the player is about to pick."
- D-482, *Rationale*, appended to "Accepted with it": "hints taller than the area they stand in take out of reach what they lie over below it too, so in the phone layout the tabs under the program of a map run may wait for „✕”; while a rule is written, a part of a hint is hidden under the window and its „✕” may be out of reach until the window closes."
- D-482, clause `tests:`, added: "the controls under a standing frame, those below its area on the same screen too and none beside it, out of the reach of the keyboard and the mouse, and its „✕” in reach, save under a window of a rule, where that „✕” is out of reach and nothing in the window is".
- D-207, clause `tests:`, added: "a hint that comes to count as shown saved at once, with one save request where a reading ends its moment, and carried by the save where an act of the player ends it". Pair items removed: complies "the end of the character's chill at a reading bringing the hint at the cold, which stood, to count as shown, and one save request following it"; violates "a hint that comes to count as shown and that no save carries until the player's next act".
- D-44, clause `tests:`, added: "the health cell drawn as a button of the kind of a cell of the body row, framed in `control-border` as the cell of satiety is, through the real stylesheet, and saying by `aria-expanded` whether its explanation stands open; the shared control of the hint drawing the hints as one stack, each with its text and the shared „✕” labelled „Zamknij podpowiedź”".

No pair of examples was added. D-482's *Rejected* is unchanged.

## Test lines to change (not changed by me)

In `tests\view\hint-frame.test.mjs`:

1. Line 160, case "while the frame stands, only the controls after it in its area and under its box …": replace the line `decision: D-288 "It is as tall as its content …"` with
   `// decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach"`
2. Case at line 456, "a stack taller than its area takes out of reach …" (no line today): add the same line.
3. Case at line 179, "with a window over the frame, …" (no line today): add
   `// decision: D-482 "While the frame stands, what it lies over is out of the reach of the keyboard and the mouse, and its „✕” stays in reach, save where a window of a program rule or of a rule group lies over the frame, which takes that „✕” out of reach and leaves everything in the window in reach."`

Item 1 answers the handoff's question; 2 and 3 are the other cases that hold the sentence. I checked by script that the short quotation stands in D-482 at the start of a sentence and holds no ASCII quotation mark; the foundation check has not been run with these lines in place.

## Return step: where each settlement went

Rows of *Settlements to record*:

| Row | Place |
|---|---|
| 1 | D-482, first paragraph |
| 2 | D-482, second paragraph; D-04 and D-207 for the page memory and the save |
| 3 | D-280 |
| 4 | D-313 |
| 5 | D-450 (and D-337, D-44 for the health cell as a button) |
| 6 | product data and code: `src/browser/sim/data/hints.ts` (words, places, moments), `src/browser/view/hint-moments.ts` and `hint-tracker.ts`, held by `tests/sim/hints.test.mjs`, `tests/view/hint-moments.test.mjs`, `hint-tracker.test.mjs` and the `hints-*` screen tests; no entry |
| 7 | D-482, first paragraph |
| 8 | D-482, third paragraph |
| 9 | D-482, fourth paragraph |
| 10 | D-285 |
| 11 | D-482, second paragraph, last sentence |

Choices and answers of the cycle that bind after the merge:

| Choice | Place |
|---|---|
| Q-3 | D-337, D-44 |
| Q-4, Q-5 (places of hints 4 and 7, second place of 7) | styleguide, „Hints of the tutorial” and the rule of the window; places in `data/hints.ts`; no entry |
| Q-6, Q-13, Q-15, C19, C20, C21 (starts, ends and edges of moments) | data and code with tests (the place of row 6), C19 also in the styleguide rule of the window; the page memory in D-04; no further entry |
| F-1, F-2 | D-04, D-207 |
| Q-11 | D-482, as above |
| Q-12 | styleguide; `guidelines/coding-browser-module.md` |
| Q-25, Q-28 (focus to „✕”) | styleguide, „Hints of the tutorial” and „Focus does not fall to the page”; no entry |
| Q-27 (stack taller than its area) | styleguide; the reach sentence and *Rationale* of D-482 |
| C1, C5 | D-482 (*Scope*, binding sentences); the shape of the save in code, D-206 |
| C3 | the data file; `guidelines/coding-content-data.md` |
| C4, C7, C8 | data and code with tests; D-450 for C7 |
| C6 (a screen draws hints through the tracker its controls carry) | code; the memory given to the factories is D-407's rule already; no entry |
| C9 to C15, C18 | styleguide; C18 also the exception in D-482 |
| C2, C16, C17, Q-1, Q-2, Q-7, Q-9, Q-10, Q-14, Q-16 to Q-24, Q-26, Q-29 to Q-34 | end with the work or are matters of the cycle; no entry |

Environment facts: none written; I found no source outside the product that the change rests on and the foundation lacks. The reach rests on the HTML attribute `inert`, which the window of a rule (D-288) already uses with no fact, and no decision of the change names it as a ground.

Glossary: no entry written and no use corrected. "hint" and "moment" read rightly from the sentences of D-482 that use them (WAY-95); C17 stands.

Part map: `browser-view` and `simulation` compared; no change. The new files fall under their globs, the purposes still hold, and the trust boundary already names `src/browser/sim/saved-game.ts`. The foundation check reports no unclaimed file.

Invariants: `design-token-contrast`, `content-identifiers`, `save-version` compared; no change and no new invariant.

## Entries compared and left as they are

- D-04 and D-407 against `hint-tracker.ts` and `hint-reading.ts`; D-280, D-285, D-313, D-337 and D-450 against the change's diff of `menu-bar.tsx`, `discovery-band.tsx`, `end-window.tsx`, `body-row-cells.tsx`, `body-row.ts` and `data/hints.ts`: no further difference found.
- The decisions the task names as touched without a change of their words, by their binding sentences against what the change does: D-39, D-45, D-51, D-122, D-124, D-133, D-170, D-171, D-302, D-310, D-324, D-329, D-334, D-363, D-368, D-370, D-396: no mismatch found.
- D-40, D-42: pairs and fields kept; no test holds the colour of the hint's frame beyond the invariant.
- D-482, third paragraph ("also stands in the window of a program rule at an action of …"): the code begins that moment at a pick of the action and keeps it until the window closes, and a window opened on a rule that already holds such an action is no pick (C19). The sentence is not made false by this; the exact start and end stand in the styleguide rule of the window and in the tests, the clause `tests:` of D-482 says "at a pick", and 14 test lines quote the sentence. I left it.
- D-18, D-118, D-119, D-121, D-123, D-206, D-288, D-311: not written by the change; no mismatch found that the change brings.

## Checks

| Command | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after the edits, before the commit) | 0 | 0 errors |
| the same, after the commit | 0 | 0 errors |
| `npm test -- tests/view/hint-frame.test.mjs` | 0 | 12 of 12 |
| `npm test -- tests/view/state-store.test.mjs` | 0 | 17 of 17 |
| `npm test -- tests/view/shared-controls.test.mjs` | 0 | 78 of 78 |

The three test files ran on the working tree holding the text as committed, with no code differing from `d98dd7da`. The foundation check also ran once after the first edits, before a rewrap and two wordings of *Verification* (exit 0).

Not run: the whole gate and `npm test` with no file (the handoff forbids them); `tests/view/account-screen.test.mjs`, whose one case D-207's new clause also rests on, passed at `d98dd7da` per `fix-whole-report.md` and `review-whole-fix-report.md`, and no file it reads changed here; `check_instructions.py`, no instruction file changed. Nothing but focused runs has tested this head; CI runs the one command on the request.

## Own-work check

Requirement most likely unmet: the new sentence of D-482 says what the code does, the window over a frame and the stack below its area included. Check: `lay` in `react-hint.tsx` read against the sentence (controls after the stack under a frame made `inert`, none inside the window or a stack, the „✕” of a frame the window lies over made `inert`), and `hint-frame.test.mjs`, whose cases of the reach, of the window and of the stack below its area pass (12 of 12, exit 0). Word limits: D-482 at 328 words in paragraphs of at most 93; D-207 at 249; D-44 binding sentences unchanged at 599.

No walk: the step alters no behaviour of the running product.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The reach goes into D-482 with the exception for a window over the frame | the sentence of the task alone: false under a window; the styleguide alone: the log would hold the reach under a window of a rule and none under a hint | one sentence; cheap |
| The clause `tests:` of D-482 names the reach now, with no temporary pair | a pair until the test lines change: a second return to the entry | until the lines change, the clause names tests no line of the sentence points to |
| D-44 keeps its pair and only gains in `tests:` | removing the pair items on the health cell and the hint: a screen with a frame or button of its own, with the same classes, passes the tests | a little redundancy |
| D-482's third paragraph left as it is | a second sentence on the start and end of the second place: the moments belong to data and tests (row 6) | a reader of the log alone may expect hint 7 in a window opened on a rule that already feeds the campfire |

## Reaches beyond the dispatch

- `.the-way/elements/decisions/skill/` (`SKILL.md`, `read.md`, `decide_entry.md`) and `template.md`, WAY-95 of `.the-way/foundations/decisions.md`: the reading of the element and of the glossary rule.
- `foundations/decisions.md`: D-288 whole, the opening of D-311, the binding sentences of the decisions listed above as compared, and the lines my search of the foundation showed.
- `foundations/invariants.md`: the three invariants named.
- `plan.md`: heading, *Foundation entries*, slice 1, *Coverage*, *Choices*.
- `src/browser/view/controls/react-hint.tsx`, `hint-tracker.ts`, `hint-moments.ts`, `hint-reading.ts`, `sim/hints.ts`, `sim/data/hints.ts` whole; passages of `program-panel.tsx`, `rule-window.tsx`, `game-view.ts`, `saved-game.ts`.
- `guidelines/styleguide-browser-view.md`: the rule „Hints of the tutorial” and the passage of the window of a rule; passages of `guidelines/coding-browser-module.md`.
- Tests: `hint-frame.test.mjs`, passages of `shared-controls.test.mjs`, `state-store.test.mjs`, `hint-tracker.test.mjs`, `account-screen.test.mjs`, `body-row-cells.test.mjs`.
- `.claude/skills/loop2-play/SKILL.md` (passages) and `compose-state.mjs` (start): the search for places stating what changed.
- `the author's rule file on scripts` and `git.md`, as the session's hook asked before a script and a commit.

## Working copies

`.runs\return\` (scripts that extracted entries and counted words, their outputs, test logs): removed. No worktree or clone made.

## Other places that state what changed

Searched, outside `.the-way` and `foundations/`: the save version 16 and 17, „Wyloguj” and the menu „Konto”, the health cell as no button ("health cell", „komórka zdrowia”, "three buttons", `value-cell-static`), moments of saving and page memories, `window-frame`, the steps of the skill loop2-play, and notes in tests that a case fails until a slice or a module is missing. Guidelines, skills and the comments of the product code I found to say what holds; nothing changed there. Named only, in test files, which I do not change:

- `tests/view/hints-program-panel.test.mjs:7`, `tests/view/hints-maps-screen.test.mjs:6`, `tests/view/add-rule-reason.test.mjs:7`: headers still say their cases fail until a slice that is now in the branch (also named by the fix and its review).
- `tests/view/shared-controls.test.mjs:2275-2276`: the comment says the module of the hint frame is "still missing".

## Unread material

none. The method files, the task, the plan's *Foundation entries* and *Choices*, the entries, invariants, part map entries and glossary the handoff names were read whole; this step changed no guideline file and needed none whole. Of the reports the handoff allows, `foundation-report.md`, `foundation-report-2.md`, `fix-whole-report.md` and `review-whole-fix-report.md` were read whole and the executors' reports only searched or read in passages.

## Searches not found or unclear

- A test that holds the colour `window-frame` of the hint's frame through the real stylesheet: not found; D-40 keeps its pair.
- The return step's file asks for the search "by the names and words the change's code adds"; `make-change` section 1 asks the return step of a planned change to change every place stating what changed, while the handoff bars product code and tests; I read the handoff as prevailing for those.

## Problems as observed

none beyond those named above.
