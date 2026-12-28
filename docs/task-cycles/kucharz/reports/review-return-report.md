FAIL 84b4dcb399ed950f23ef38f9c0ab913ee93c054e

# Review of the return step (85b407596..84b4dcb39)

One blocking finding, three Minor, none out of scope.

## Critical

None.

## Important

### I1. D-542 now claims no unchecked part, though its general rule is held by no test (blocking)

- **Place:** `foundations/decisions.md`, D-542, *Verification*: `none`.
- **What is wrong:** the binding sentence is a rule for every archetype and every wall: "An archetype whose work is the thing a wall asks for is met on a map that stands before that wall in the order of the rows of the game maps' data." At the base the field said "An agent compares a change with the part no test holds" and gave a pair, whose violating example includes "a new archetype whose work a wall asks for, met on a map whose row stands after that wall". The step removed the description of the tests, which is right, and with it the unchecked part and its pair, which is not: the template says the change "removes the description and keeps the rest of the field" (`.the-way/elements/decisions/template.md`, "Verification").
- **No test took the part over.** The one test with a line of D-542, `tests/sim/archetype-meeting.test.mjs:105`, pins the two places where figures stand and asserts `slope` before `slopeRidge`, two maps named by hand. It reads nothing of what a wall asks for.
- **Evidence:** a probe gives Pustkowie (`wasteland`), whose row stands before Zbocze, all the data of Zbocze — grań, the wall that asks for „kaftan ze skóry”. The craftsman is then met after a wall that asks for its work, so D-542 is broken, and the test passes (1 pass, 0 fail). Probe: `reports/review-return-wall-probe.mjs`.
- **Why it matters:** `none` tells every later agent that tests hold the whole decision. The next archetypes (hunter, farmer) and the next walls are the cases the sentence is for, and an agent adding one is no longer told to compare. This is the case WAY-419 grades Important: a part that the base gave a pair is left with no invariant, no test and no pair. The author's table *Parts and their checks* does not list D-542 at all.
- **Fix that would settle it:** name the unchecked part (a wall or an archetype other than Zbocze — grań and the craftsman) and restore the pair for it. The examples about the craftsman on Zbocze — grań are held by the test and can stay out.

## Minor

### M1. D-71: the lantern's sentence is not a paragraph of its own

- **Place:** `foundations/decisions.md:6310-6311`. No blank line stands before "A lantern in the backpack of a map run (D-1016)", so it is the third sentence of the paragraph on the furnace; it is also wrapped by hand where the rest of the entry is not. The report says "A paragraph of its own". The limits still hold (three sentences) and the meaning does not change, so it is form only.

### M2. D-469: *Verification* calls unchecked what two tests assert

- **Place:** `foundations/decisions.md`, D-469: "No invariant and no test checks that the lantern is kept piece by piece and is no tool". `tests/sim/pieces.test.mjs:57` asserts the exact list of kinds kept piece by piece, `lantern` among them, and `tests/sim/data.test.mjs` ("every kind kept piece by piece draws each number of its row…") asserts that each kind gives the numbers of exactly one of weapon, clothing, shield, tool and lamp. Both quote other sentences of D-469, not that of the lantern. The same step added lines at such tests for other entries; here it did not. The error is on the safe side. The marks of repair, binding, sharpening and patching do stay unchecked for the lantern.

### M3. D-541: the line for "The mage stands in the Understanding from the start of a new game" stands at a test that does not check it

- **Place:** `tests/sim/archetypes.test.mjs:15-21`, which asserts the name and the word of the craftsman. The author names this doubt in the fifth row of *Choices*. I checked the part itself: it is held, by tests that quote the same sentence. With a new game that knows no archetype, 13 tests of `archetype-meeting.test.mjs` fail, since their fixture creates a mage in `newGame()`. So `none` is right for D-541 and only the line at `archetypes.test.mjs:17` misleads. The line is older than this step. A new game that knows the cook too, made by a change of `newUnderstanding` alone, passes all four files; the same fault made in the data is caught by `archetypes.test.mjs:101` (`revealedBy`).

## Parts of the altered entries, checked against the tests

I opened the tests behind each changed *Verification*.

| Entry | Result |
|---|---|
| D-71, lantern's sentence | agrees with `minuteBeforePick` in `src/browser/sim/run.ts`; each of its three parts (fight, death, before the ending action) has a test that fails when it is broken (probe below) |
| D-120, D-290, D-318, D-380, D-451, D-471, D-479, D-992, D-1017 | the removed lantern parts are held by the tests named in the author's table |
| D-344 | the entry's kind, text, role and minute are held; the old violating example "„Latarenka zgasła” at a lantern used up at the camp" has no test, but it lies outside what the sentence states, so it is no finding |
| D-467 | words held; the count in the backpack rightly named unchecked |
| D-541 | see M3; the examples of the old pair are held: not before the reveal, not in a loop or a judging, refused at creation when unknown, and a further archetype by the cook's tests |
| D-542 | I1 |
| D-560 | held, with the time outside combat and the flint of the craftsman alone rightly named unchecked |
| D-1004 | held, the return of the work once the energy is back included (`tests/sim/camp-energy.test.mjs`, "a mage standing for lack of energy starts the lantern once the energy has come back") |
| D-1016 | held but for "a start and no requirement", rightly named |
| D-142 | the parts of the removed description are quoted by tests; I opened those of the cooldown, the eligible misses, death and completion, the interrupted exploration and the flight; the rest I matched by quotation and title only |
| D-64, D-482 | the unchecked parts and their pairs are kept; the tests behind the removed descriptions matched by quotation, not all opened |

No invariant test was changed in the range. No binding sentence other than that of D-71 was altered. The added `decision:` lines are the only change to the tests, and each of the nine stands at a test that asserts something of the sentence it quotes. The line of D-1004 in `camp-lines.test.mjs` holds the words of the reason alone; the rest of that sentence is held in `camp-energy.test.mjs`.

The settlements of the task (rows 1 to 3) stand in D-560, D-479 and D-1017 with its pointer in D-121. No reserved choice is taken. The author's judgment that no behaviour a user sees changes is right, so no walk is due. No screenshot is among the commits.

**The author's own-work check** names the right weak spot, a *Verification* that calls checked what no test holds, but it did not catch it in D-542, where the unchecked part was already written in the entry.

## Declined to judge

- `src/browser/headquarters.css:492`, the comment "With them": outside the range, reported by the author.
- Entries that still hold a description of their tests (D-470, D-473, D-193, D-198, D-122): in the tests that quote them the whole change altered only a line of another decision or a comment and a title, which is no touch by the template.

## Checks

| Check | Result |
|---|---|
| `git rev-parse HEAD` | 84b4dcb39, the head given; tree clean |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |
| `heavy.py -- python .runs/review-return/mutate.py` (copy: `reports/review-return-mutate.py`, output `reports/review-return-mutate.log`), on the built game of the worktree | control: 67 pass, 0 fail, over nine test files that quote the entries checked; lantern still in a fight, still at death, burning after the action lands: 1, 1 and 3 tests fail; a new game with no archetype: 13 fail; a new game that knows the cook: 0 fail |
| `heavy.py -- node --import ../wall-probe.mjs --test-reporter=tap --test-name-pattern="the data of Las" tests/sim/archetype-meeting.test.mjs` | exit of the test: pass, though D-542 is broken (I1) |
| a script listing the entries with `tests:` whose quoting tests the whole change altered | five entries left, see *Declined to judge* |

The probes used a copy of the `dist` that stood in the worktree; I did not rebuild it, since the range changes no source. Not run: `npm test` whole (CI is the gate, by the common handoff), a browser (no visible change). No command ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`: the form of *Verification*, for the entries the step edits.
- `guidelines/testing.md`: `AGENTS.md` asks for it when tests are reviewed.
- `src/browser/sim/run.ts`, the built `understanding.js` and `maps.js`: to compare D-71 and D-542 with the code.
- The base wording of the edited entries at `85b407596`, and the D-542 test at e3bcef95.

## Working copies

- `.runs/review-return/` with the worktree `wt` of 84b4dcb39, scripts and logs: removed.

## Unread material

Nothing the dispatch names. Of `guidelines/testing.md`, my own reach, I did not see about ten lines of the section "Levels" (the end of its table of parts).

## Searches not found or unclear

- No test that a figure's map stands before a wall that asks for its archetype's work, other than the pair Zbocze and Zbocze — grań: searched by the lines of D-542.
- The handoff names no guideline file and no list of foundation entries; I took the entries from the diff.
