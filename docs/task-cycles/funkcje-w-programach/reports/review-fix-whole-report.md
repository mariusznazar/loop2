PASS a283e651c110ffeaf7c06e446f06f97822117623

# Review of the fix of the findings of the review of the whole change

Range 851c75e48..a283e651c. The Important finding is fixed. Of the 12 Minor findings 11 are fixed and one, Minor 8, remains in one of its parts, which the fix report states as done. No new Critical or Important finding; one new Minor.

## The findings

| Finding | State | Evidence |
|---|---|---|
| Important 1, three tables of screens | fixed | `"function"` stands in the tables of `screen-registry`, `headquarters-screen`, `tutorial-paths`; the three files pass here, and the whole GitHub run of this head passes. No assertion was loosened. |
| Minor 1, five rules with no test | fixed | The mutants of the first review (`reports/review-whole-mutants.mjs`) are all caught now, each by a named test. |
| Minor 2, *Verification* | fixed | Each part taken out of "unchecked" has a test under a `decision:` line that quotes the sentence, in D-23, D-90, D-92, D-291, D-308, D-334, D-335, D-439, D-1141, D-1143, D-1148. D-309 and D-990 rightly keep their mention, as no test holds those parts. |
| Minor 3, D-527 | fixed | The sentence stands, `derives from D-1147`. The new test first shows that the inner rule is blocked, then that no moment starts. The older two sentences keep their `decision:` tests. |
| Minor 4, D-27 cited for a function | fixed | Dropped in the four places and in `src/browser/tokens.css:172`. |
| Minor 5 and 6, guidelines | fixed | The plate of a function, `function-list.tsx` and D-1148 are named. |
| Minor 7, dead check in `edition` | fixed | Check and comment gone; the refusal stays in `checkFunctionContent`. |
| Minor 8, comments | **remains in part** | See below. The listed comments are rewrapped and `showFunction` is in the header of `program-panel.tsx`. |
| Minor 9, the same written twice | fixed | `UNNAMED_FUNCTION` and `judgedRow` have one place each and behave as before. |
| Minor 10, focus after „Usuń” | fixed | The focus goes to the neighbour in the list, else to the program shown. Taking the focus call out fails the new test. |
| Minor 11, „← Program” over a function | fixed | „← Funkcja”; the mutant that puts „Program” back is caught. |
| Minor 12, numbers of a crafted copy | fixed | The new number is taken from the counter of the player's list on; the mutant is caught. |

The author contests none.

### Minor 8, the part that remains

`tests/sim/saved-game-fixture.mjs:74-87`, the comment over `DOCUMENT`, still lists what each version from 35 to 44 added, with one line over the width of the rest. The file is not in the diff of the fix at all, while the fix report says "the list of versions over `DOCUMENT` replaced by what the document holds". That statement is false: the edit was lost or never made. It blocks nothing. Left as it is, the next version adds a line to the list again; the correction is one comment.

## New finding

**Minor. `src/browser/view/rule-panel.tsx:26`, `:29`, `:144`, `:287`, `:413`, and `src/browser/view/rule-editing.tsx:212`** still name the button „← Program” alone where they tell what closes the editing and where the focus goes when it opens. The same code now serves „← Funkcja”, as the header of `rule-panel.tsx:5` says. The fix report takes these comments to speak of a program only; they speak of both. "The button back of the bar" would hold for both.

## „← Funkcja”, D-1148 and the glossary

- **The text is right.** The button leads back to the function, the breadcrumb beside it starts „Funkcja „Zdobądź” › Reguła 2”, and the label has the shape of „← Program”. Over a rule unfolded inside a program it stays „← Program”, which is where it leads; both cases have a test.
- **The sentence of D-1148 is right.** It is binding, agrees with the code, and has a test under a `decision:` line. `narrows D-288` and `narrows D-306` are the right relations: both name „← Program” with no exception. No guideline or skill names the button.
- **The glossary entry „editing of a rule”** names the exception and D-1148, and is true.
- **For the human to see in the request:** the label, and the two sentences the fix added to decisions (D-1148, and D-527: an amber rule inside an unfolded function whose use can start gets no hint). I found no answer of the human on either in what I read. Leaving the label costs nothing more; going back to „← Program” costs the label, the sentence, two relations, the glossary words and two test lines, and the button would then name a place it does not lead to.

## Checks

In a working copy of a283e651c, own `npm ci` and `npm run build`:

- `node --test --test-concurrency=2` through `heavy.py` on the function tests of `tests/sim` and `tests/view`, `program-functions*`, `carried-functions`, `carried-outings`, `tutorial-paths`, `tutorial-moments`, `tutorial-copy-amber`, `headquarters-screen`, `screen-registry`: 279 of 279 pass.
- `reports/review-whole-mutants.mjs`: 6 of 6 caught.
- `reports/fix-whole-mutants.mjs`: 7 of 8 caught. The eighth is not found, as the script looks for the focus call in `view/programs-entry.js` and the call was moved to `view/function-list.js`; done there by hand, it is caught too.
- `foundation_check.py` in the reviewed worktree: 0 errors. `check_instructions.py`: 0 errors, 0 warnings.
- GitHub, run 52691828910 on a283e651c: success, parts 1 to 4 and `tests-manual`. I read the results of the jobs, not their logs.

Not run here: `tests/browser`, `tests/invariants`, `tests/quality` and whole test directories, by the limits of this computer; the GitHub run stands for them.

## Declined to judge

Nothing within the findings file.

## Parts neither checked nor named

No walk in a real browser of the new focus and label; the tests on jsdom and the GitHub run are what holds them.

## Working copies

`.runs/review-fix-whole`, removed with `git worktree remove` and pruned. The reviewed worktree is unchanged and clean at a283e651c.

## Unread material

Source files changed by the fix were read by their diffs and the passages around them, not whole.

## Searches not found or unclear

None.
