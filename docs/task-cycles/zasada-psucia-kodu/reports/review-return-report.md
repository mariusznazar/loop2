PASS 8a700b9c5c83dba22da903f17a564664a9637dd0

Review of the return step's commit, range `8538673b7..8a700b9c5`: one commit, three files, 4 lines added and 1 removed. HEAD is the head given; the tree is clean; `.the-way` stands at the pinned commit.

## Findings

- Critical: none
- Important: none
- Minor: none

What was judged:

- **D-94, *Verification*.** The new words ("how often", "what a run that does not fit leaves out, reports and breaks by hand") name parts of the binding sentences that had no mention before. I went through the binding sentences part by part: each is named as unchecked, or held by the invariant `mutation-test-selection`, or by the two lines `decision: D-94` in `tests/mutation-test-runner.test.mjs:90` and `:120`, both opened. The departure from WAY-253 is covered by "when and how often it is run and by whom". The binding sentences did not change in this range, and the pair of examples still agrees with them and with `guidelines/testing.md`.
- **Three lines `decision:`.** Each quotation stands word for word at the start of a binding sentence of D-244 or D-179, and each test holds the point it quotes: broken by hand, each code place fails exactly its new test (below). Neither entry holds an old description of tests that would now have to go. The fourth new test, of the judging, already had its line (D-439), and D-439 holds no such description either.
- **Other places that state the old rule.** Search repeated over tracked files by `D-94`, `WAY-253`, `stryker`, `mutation test`, `mutant`, `mutac`, `whole functions`, `całe funkcj`: `README.md:111`, the guideline, the environment facts, D-95 and the invariant all agree with the new rule.
- **Settlements.** The task's list is `none`; the places the return report names hold what it says.
- Code made to pass a test, a reserved choice, a trust boundary, a user interface: not touched by the range. The author's judgment that nothing a user sees changed is right.

## Declined to judge

none

## Checks run

| Check | Result |
| --- | --- |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings |
| Prettier `--check` on the two changed tests | exit 0 |
| `node --test --test-concurrency=2` on `waited-things.test.mjs` and `whole-take.test.mjs`, in a copy of the worktree's existing `dist` and `tests/sim` | 23 pass |
| The same copy, built `waited-things.js` with `action.kind === "craft" &&` taken out of the search for makers | exit 1, only "a character at the camp makes a thing only by the rule that makes that very thing" fails |
| The same copy, built `waited-things.js` with `case "eat":` renamed | exit 1, only "a rule of eating of a camp program uses the food it names" fails |
| The same copy, built `game.js:319` with `listed.id === run.character.id` replaced by `true` | exit 1, only the new "Restart" case fails |

Not run: the full gate, left to CI by the handoff; the mutation tool, since no product code changed and the new rule asks for no run here; a new build, since the range changes no source of the game.

No check ran longer than 15 minutes.

## Reach beyond the dispatch

- D-439, D-243, D-73 and D-95 in `foundations/decisions.md`: whether they agree with the change or hold an old description of tests. *Rationale* and *Rejected* of these four were not read.
- `.the-way/elements/decisions/template.md`, "Verification": the form of a line `decision:`.
- `author-report.md`, `review-fix-report.md`, `author-breaks.py` and its output; the diff of the whole branch: context of the step.
- `src/browser/sim/waited-things.ts`, `src/browser/sim/game.ts`, by passage: what the new tests hold.

## Working copies

`.runs/review-return/` held a copy of `dist` and `tests/sim`. Removed.

## Unread material

none

## Searches not found or unclear

none
