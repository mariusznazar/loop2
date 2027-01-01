FAIL 9a905815fa6c240cb0faa8096881f5aa7bca8882

# Review of the fix, `19d2df14c..9a905815f`

Every finding of the file is fixed. One new blocking finding stands in the fix itself: two parts of the new decision D-1551 have no test. I found no fault in how the product behaves.

## New findings in the fix diff

### Critical

none

### Important

**FI-1. D-1551: "or leaves" and, for a step of a later moment, the whole rule have no test, and *Verification* says `none`.** Blocking, within the task (the fix of F1, commit `f6f4e001b`).

- Place: `foundations/decisions.md`, D-1551; `src/browser/view/controls/react-tutorial-step.tsx`, `signMoved`; `tests/view/tutorial-step.test.mjs:1338`, "a step scrolls the page again where the row of a waiting journey takes its frame out of the window, and only there".
- What is wrong: the sentence binds a row that "comes or leaves" and "a step of the tutorial", so both kinds of step. All three cases of the test add a row, and all draw a step that is not of a later moment. Its `decision:` line quotes the whole sentence. The older test "a step takes its place anew when the row ... comes and when it leaves" holds the place of the frame, not the scroll.
- Evidence, in a copy of the head with the built file changed:
  - no scroll where no row stands any more, that is, after it left: `tutorial-step`, `tutorial-step-place`, `journey-links`: exit 0, 67 pass;
  - no scroll for a step of a later moment: `tutorial-step`, `tutorial-step-place`: exit 0, 55 pass.
- Why it matters: the rule for a part of a binding sentence with no invariant, no test and no mention (WAY-419) makes this Important. The effect on a player is small for the leaving: the row leaves at „Wznów”, „Restart” or „Zakończ”, pressed on the journey's own screen, where a step on another screen does not stand. For a step of a later moment the effect is real: its buttons can leave the window as in F1.
- Fix, tests or words alone: a case for a step of a later moment; and for the leaving either a case, or the words "or leaves" taken out of D-1551 and out of its question, since I found no way for a player to meet it. The code may stay as it is.

### Minor

none

## The findings of the file

| Finding | Verdict | Evidence |
|---|---|---|
| I-1, D-1193 | fixed | The row is tested at 360 and 1280 px, and the row with the bar of tabs gives the sum, 90 px. The wrong `decision:` line is gone. Both broken versions of my first review now fail, exit 1 each, on the tests meant for them |
| I-2, D-283 | fixed | The third start, a journey at a discovery, is in the test for the question, the animation and both. The broken `goesOn` now fails, exit 1 |
| M-1 | fixed | `guidelines/coding-browser-module.md` names `sign` and where it goes, as the code does |
| M-2, D-250 | fixed | *Verification* names the earning loops and the work at the camp |
| M-3, D-1472 | fixed | Rows for a return with „Restart” and „Zakończ”; they pass |
| M-4 | fixed | Step 3 is wrapped and says „These three signs”; the two copies are identical |
| Red test 1, `run-screen-phone-look` | fixed | passes here; see below |
| Red test 2, `shared-controls` | fixed | passes here; see below |
| Red test 3, `rule-editing` | fixed | passes here; see below |
| F1 | fixed | By reading, the new test and the fix report's own look in the running game: where the row takes a whole frame out of the window, the page scrolls by the same working out as when the step comes to stand. I did not look in a browser |
| Side observation | fixed | `loop2-play`, step 2, agrees with the code: the hint `pickAnimation` has the moment `copyTwoRules`, and the layer plays it through `playPickHeld`, which holds the outing |

The three red tests: the code is right and the old expectation was outdated, since To do 5 puts what sticks under the sign. Each now expects `var(--journey-sign-cover, 0px)`. That the variable stands only while a row does is held by `tests/view/journey-links.test.mjs`, so together they still hold the top of the window while no journey waits. The expectations are not weaker.

M-5 was out of scope and was left, as it should be.

## The fix diff besides

- D-1551 answers a new question, stands in the range the task gives (D-1550 to D-1569), says what it narrows in D-536 and is marked `the cycle's` in the fix report for the human. What it says agrees with the code.
- No code made for a test. No other place still states what the fix altered: searched for the one scroll of a step and for "no tutorial pause" in `src`, `foundations`, `guidelines`, the skills and the tests. D-536 keeps its sentence that a step scrolls again only at another element, and D-1551 names the narrowing.
- The known limit in the fix report, a row that comes during the step's own smooth scroll, is acceptable: the player's wheel brings the frame in.
- No screenshot among the commits.

## Declined to judge

- The look of the scroll in the running game: no browser in this review, by the handoff.

## Checks I ran

| Check | Result |
|---|---|
| `git rev-parse HEAD`; `git status` | the head given; clean |
| `node --test --test-concurrency=2` on the seven changed and neighbouring files (`tutorial-step`, `tutorial-step-place`, `journey-screen`, `journey-links`, `rule-editing`, `run-screen-phone-look`, `shared-controls`), in the copy | exit 0, 311 pass |
| the three broken versions of the first review | exit 1 each, caught |
| the two broken versions of FI-1 | exit 0 each, not caught |
| `check_instructions.py` | 0 errors, 0 warnings |
| `foundation_check.py` | 0 errors |
| `change_file_sizes.py 19d2df14c 9a905815f` | `react-tutorial-step.tsx` 914 to 939 lines, the only product file |

The copy used the `dist/` built in the worktree, which holds the fix. 49 GB of disk were free; I did not read free memory.

Not run: the full gate, the whole directories, `tests/browser`, `tests/invariants` (limits; CI runs them on this head, and I have not seen its result); the test of the rule of size, which the fix report gives as exit 0. No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- D-536, its binding sentences: to compare them with D-1551, which narrows it.
- `src/browser/sim/data/hints.ts`, the hint `pickAnimation`: to check the corrected sentence of `loop2-play`.

## Working copies

`.runs/review-fix/`, a copy of the head's files and `dist/`: removed.

## Unread material

none of the dispatch: the findings file, the fix report, the walk report and the fix diff were read whole. Of D-536, the end of *Rationale* was cut.

## Searches not found or unclear

none
