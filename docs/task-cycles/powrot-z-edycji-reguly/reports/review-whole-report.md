FAIL 5c795a4860f8a5a3e02c669229612a2677ec398a

Range `0614ae2fbf5c4d2dab2285a8aa69570fc0fa5c8d..5c795a4860f8a5a3e02c669229612a2677ec398a`, the whole change. The task has no plan, so no finding comes from a slice.

## Critical

None.

## Important (blocking)

### 1. An editing left open on the hidden screen Programy scrolls the screen of the map run

- **Slice:** none, no plan.
- **Place:** `src/browser/view/list-return.ts`, `gone` (and `closed`) and the layout effect that scrolls; called from the layout effect of `src/browser/view/open-rule.ts`.
- **What is wrong:** Programy is built once and only hidden while another screen shows, so an editing left open there stays open. The player goes to the map run, deletes the same rule in the copy and presses „Zapisz w programie”. The saved program changes, the hidden panel finds its rule gone and calls `back.gone`, and the effect measures a list that is not drawn: its `getBoundingClientRect().top` is 0. It then scrolls the window by `0 - listTop`, and may scroll again with `toMiddle`. The window is the one the player sees, on the other screen.
- **Why it matters:** a press of „Zapisz w programie” throws the page to another place, the very complaint the task sets out to remove. The base does not do it, so the change brings it in. It takes an editing left open on Programy and the deletion of that rule, or by the same code of its group, saved from the run.
- **Evidence:** `reports/review-whole-hidden-return.test.mjs` (command at its use below), real Chromium. Position of the page before and after the press:

| Layout, button's place in the window | Head, editing left open | Head, no editing left open | Base, editing left open |
|---|---|---|---|
| computer, 150 px | 134 -> **0** | 134 -> 134 | 134 -> 134 |
| phone, 300 px | 746 -> **448** | 746 -> 746 | 746 -> 746 |
| phone, 500 px | 546 -> **448** | 546 -> 546 | 546 -> 546 |

  The recorded calls of `window.scrollBy` on the head were 825 px (computer) and 995 px, then -396 px (phone), and none in either control. In other positions of the button the page ends in the same place with and without the fault, since the browser moves it at the press anyway.
- **What would settle it:** the return scrolls and moves the focus only where the list is drawn, with a test that has the panel hidden as its rule goes.

### 2. The colour and thickness of the deletion line are held by nothing, though a test says it holds them

- **Slice:** none, no plan.
- **Place:** `tests/view/rule-return.test.mjs`, the last test, "the frame and the line stand in accent, 2 px thick, …"; `src/browser/program-panel.css:606`, `.change-line::before`; D-1221 in `foundations/decisions.md`.
- **What is wrong:** D-1221 says "a line of the same colour, thickness and time stands in its place, thicker than the line between two rows". The test asserts for the line only its height of 0 and its animation. The colour and thickness stand on `::before`, which the helper `declared()` does not read. No other test names them, and *Verification* of D-1221 does not say they are unchecked. The same holds for the use D-499 gains, `accent` in the place of what was deleted.
- **Why it matters:** a part of a binding sentence without an invariant, a test or a mention is Important (WAY-419), and the test's name and its comment "Breaks: a mark in another colour or thickness" tell the reader the opposite.
- **Evidence:** in a copy I changed line 612 of the CSS from `border-top: var(--bar-width) solid var(--accent);` to `border-top: var(--frame-width) solid var(--warning);` and ran `node --test --test-concurrency=2 tests/view/rule-return.test.mjs`: 25 pass, 0 fail, exit 0. The line is right today: Chromium gives 2 px, `rgb(232, 168, 56)`, height 0.

## Minor

None.

## Out of scope

None as a finding; see below.

## Declined to judge

- The screens of request 313 that the task's *Context* asks the author to look at in the final pass: a look at another change, not a behaviour of this one.
- Closing an editing by the question „Zapisać, odrzucić, wrócić?” or by showing another program: the task leaves it as it is.
- `guidelines/coding-browser-module.md` has no row in its table for the new files: that guideline itself says files added after its last audit have none.

## Parts neither checked nor named:

- D-1221: the colour and the thickness of the line of a deletion, and that it is thicker than the line between two rows (finding 2).
- D-499: `accent` in the place of what the player has just deleted (finding 2).

## Checks the product gives this review:

- `python -B .the-way/elements/common/foundation_check.py`: run, 0 errors.
- `python -B .the-way/instruction-files/check_instructions.py`: run, 0 errors, 0 warnings.
- `tests/quality/test_function_and_file_size.py`: run, passes.
- The test files of the change: run, listed below.
- Real browser look (D-88): run in part. Seen in Chromium: the return of the list, the frame after a copy on the phone, the line after a deletion on the computer. Not looked at: the frame over a row with the background or bar of the state, the fading with motion allowed, and the marks in a function and on the screen of the map run.
- The rest of `npm test`: not run, the handoff leaves the full run to CI on the request. I did not look at a CI result.

## Checks run

| Command or method | Result |
|---|---|
| `git -C .the-way rev-parse HEAD` | the pinned commit `d1746f451396b8a38e49c22eb75156fcd703d8ed` |
| `python -B .the-way/task-cycle/change_file_sizes.py 0614ae2fb 5c795a486` | ran; largest changed source file 925 raw lines, `rule-row.tsx` |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 152 notes |
| `npm run build`, head and base in the copy | exit 0 |
| `node --test --test-concurrency=2` on `rule-return`, `program-panel`, `program-copy`, `rule-editing-place`, `gone-part-lines` (`tests/view/*.test.mjs`) | 122 pass, 0 fail |
| the same on `over-screen`, `tutorial-step` | 64 pass, 0 fail |
| `heavy.py -- python -B -m unittest tests/quality/test_function_and_file_size.py` | exit 0, 2 tests |
| Mutation: line in `warning`, 1 px; only `rule-return` | 25 pass: not caught (finding 2) |
| Mutation: `CHANGE_MARK_MS = 100` in `dist`; only `rule-return` | 1 fail, "a mark goes after a second…": caught |
| Probe in Chromium: `OFF=<px> LEFT=<1 or 0> node --test --test-concurrency=1 tests/browser/hidden-return.test.mjs`, the file of `reports/` copied there under that name after a build | finding 1; in both layouts the plain return after „Gotowe” leaves the row at 300 px, where it stood |

The probe prints and asserts nothing, so its exit 0 is no pass.

Not finished: a mutation that takes `preventScroll` from the focus was planned and not judged; its run was cut off by the time limit.

Checks longer than 15 minutes: none.

## Reaches beyond the dispatch

- `src/browser/view/screen-registry.ts`, `src/browser/view/programs-entry.ts` and `tests/browser/*.mjs`, unchanged files, to learn whether a hidden screen stays alive and to run the probe.

## Working copies

- `.runs/review-whole/head`, a worktree of the head, and beside it in `.runs\review-whole` scripts, logs and screenshots: both removed, `git worktree prune` run, nothing left.

## Unread material:

9 decisions of the index read whole: the four this change writes or changes, D-350, D-499, D-1220 and D-1221, and D-336, D-811, D-987, D-1142, D-1143 (the longest lines of the last ones cut at 1800 characters).

- Read by their binding sentences only: D-40, D-88, D-288, D-295, D-303, D-306, D-425, D-1147.
- The index of my selection: 45 entries listed in full, long lines cut, and 411 by heading, of which I read the headings to about D-330. Decisions after that heading that bear on the change may have stayed unread.
- Invariants of browser-view: read to `account-database-schema`, where the output was cut; those after it not read whole.
- The part map's entry of browser-view: its first paragraph read to 700 characters.
- Guideline files not read whole: none.

## Searches not found or unclear:

none

## Completed reading

This section replaces what **Unread material** says of the headings, the invariants and the part map.

- **Headings of the index:** I made the index again with the same selection and read the whole list of headings, to its end.
- **Decisions opened whole for their bearing:** 41, in addition to the 9 named above, so 50 in all: D-38, D-40, D-41, D-42, D-43, D-47, D-93, D-124, D-131, D-166, D-171, D-173, D-264, D-265, D-267, D-276, D-279, D-280, D-281, D-283, D-288, D-295, D-303, D-306, D-384, D-395, D-396, D-407, D-408, D-421, D-500, D-508, D-515, D-529, D-536, D-1130, D-1141, D-1145, D-1147, D-1148, D-1208.
- **Invariants:** every one from `account-database-schema` to the end of `foundations/invariants.md`, of all parts, and the table of withdrawn identifiers.
- **Part map:** the entry of browser-view, whole.

What I compared with the change:

- **D-42:** the frame and the line in `accent` can stand on the backgrounds of a rule, two of which no test pairs with `accent`. Computed from `src/browser/tokens.css`: 8.48:1 on `panel`, 7.53:1 on `highlight`, 7.51:1 on `rule-winning`, 7.72:1 on `rule-running`, all above 3:1.
- **D-264 and `document-test-memory-limit`:** `tests/view/rule-return.test.mjs` imports the harness first and takes `assert` from it.
- **D-421, D-43, D-47:** the marks stand in the stylesheet of the program panel, on tokens, and set no `outline`.
- **D-166 and D-407:** Programy and the screen of a map run each keep a panel of their own, and a save in one reaches the other's program. This agrees with blocking finding 1 and adds nothing to it.

Still not read whole: D-88 and D-425, by their binding sentences only, and the long lines, cut, of other decisions the index lists in full; D-1142 and D-1143 as stated above.

Working files of this reading, a copy of the index and extracts of the foundation, stood in the session's scratch directory, not under `.runs/review-whole/` as the handoff asks; they are removed.

no new finding
