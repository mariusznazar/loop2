FAIL 77a273e2566f02ca243fa5214d74612859d1d356

# Review of the return step, `6a2ed802..77a273e2`

Blocking: 1. Minor: 1. Out of scope: 0.

## Critical

None.

## Important

### 1. D-546: its new *Verification* names one unchecked part, but two more parts are held by nothing, and one of them is in the sentence this range rewrites

Place: `foundations/decisions.md:4602` and `:4607` (D-546); `tests/sim/reset-scope.test.mjs:197-224`.

The range rewrites „its program stays untouched, it is assigned to no character” and replaces the description of the tests with one unchecked part: the changes of a run that ended in a death. A reader now takes every other part as checked. Two are not:

- **„it is assigned to no character”, at a reset.** The paragraph covers a run closed by a carrying and one closed by a reset, and these are two code paths (`carried-save.ts`, `reset-scope.ts`). Only the carrying is held, by `tests/sim/carried-versions.test.mjs`. With `resetByScope` changed so that a reset of „Mapy” assigns the kept program to character 1, all 88 tests of the eight reset files pass (probe B). The author's table gives this part as held, with `carried-versions` alone.
- **„A reset with „Mapy” or „Postacie” keeps such a copy too”, for „Postacie”.** With `resetByScope` changed so that a reset of „Postacie” drops the unsaved copy, all 88 tests pass (probe A). This sentence is older than the range, but the range puts a new line `decision:` that quotes it on a test that resets only „Mapy” and „Mapy” with „Programy”. The window test that got the same line does not reset anything, and it ticks no „Postacie”.

Why it matters: a break of the second part loses the player's work on a program without a word, while the window has just promised to keep it. *Verification* exists to tell the next agent and reviewer which part no gate run checks (WAY-12, WAY-419), and here it tells them these are covered. The product code itself is right today.

Fix: in the test „the unsaved changes of a closed run's copy are kept…” of `tests/sim/reset-scope.test.mjs`, assert that `mapPrograms` and `campPrograms` do not name the kept program after a reset of „Mapy”, and add the case `only("characters")`, which must keep the copy. Naming the two parts in *Verification* is the weaker way, since both tests are a line or two.

Evidence: `reports/review-return-probe.py` and `reports/review-return-probe.log`, runs A and B, beside the unchanged run Z.

## Minor

### 2. D-546: the tests that hold „the notice or the sentence above the game names it” have no line `decision:` for D-546

Place: `tests/view/carried-notice.test.mjs:132-134`; `tests/view/page-reset-scope.test.mjs`, „a reset that keeps the copy of the closed map run as a program names that program”.

The part is protected: with the name taken out of the notice or of the sentence, two tests fail each time (probes E and F). But the decision template counts a test only by its line, and the comment at the first test says that „no decision line holds it”. The three lines in `tests/sim/kept-copy.test.mjs` quote this part, though those tests never look at a notice. Minor, since a break is caught; only the way from the decision to its test is missing. Add the line to both tests and correct the comment.

## Declined to judge

None.

## What was compared and holds

- D-546 against the code: `keepCopy`, `carriedGame` and `resetByScope` assign the kept program to nobody. The unchecked part about a death is truly unchecked (probe D: nothing fails).
- D-447: each part the removed description named was opened in `tests/view/character-screen.test.mjs` and `tests/view/headquarters-screen.test.mjs` and is held, the line of a stop on Siedziba by a test under D-244 and D-245. The place of the button in either layout is rightly named as unchecked: jsdom shows only the order of the elements.
- D-992: „narrows D-988” agrees with `suggestedBy` and its test. The unchecked parts are true: the only thing the tests craft is the rope, and nothing evaluates a camp condition yet. The new assertions of the lowest numbers match the decision.
- D-991: the unchecked part is true, as no work at the camp exists.
- The assertion on deleting the ready rule, which the author had not seen fail, does fail when the deletion is blocked (probe G).
- The move of the line of D-206 to the test of the carrying, and D-165 at the test of the save, fit what those tests check.
- Every quotation on an added line `decision:` stands word for word in the decisions.
- Search for other places that state a character's pick of a program or the program last used: only the old field names, in `carried-save.ts` and the frozen documents. Agrees with the author.
- The seven rows of *Settlements to record* have their places. No invariant and no invariant test changed. No reserved choice, no guideline and no screenshot in the range. No walk is due, as no product code changed.

## Checks

| Check | Result |
|---|---|
| `npm run build` in the working copy | exit 0 |
| `node --test` on the six changed test files, `carried-notice`, `page-reset-scope`, `carried-save` | 186 pass, 0 fail |
| Probe Z, unchanged code, 17 files | 243 pass, 0 fail |
| Probe A, „Postacie” drops the copy | 88 pass, 0 fail: not caught |
| Probe B, a reset assigns the kept program | 88 pass, 0 fail: not caught |
| Probe C, a carrying assigns the kept program | 4 fail: caught |
| Probe D, a carrying drops the copy after a death | 159 pass, 0 fail: not caught, as the entry says |
| Probes E and F, the name left out of the notice, of the sentence | 2 fail each: caught |
| Probe G, the ready rule cannot be deleted | 1 fail: caught |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 error, 0 warn |

The probes ran on chosen files, not on every test. For A and B these were the files that call `resetByScope`, the window and the page of the reset, `standing-still` and `page-restore`. `tests/sim/carried-fields.test.mjs` was left out of probe D: a run with it had not ended after about 10 minutes and was stopped. So whether that file would catch probe D is unverified; its lines on a death that I searched name only fields of the death. A first run of probe A over 64 files was also stopped unfinished, to narrow the files.

Not run: the full suite, by the handoff. Lint and formatting were not repeated.

No check ran longer than 15 minutes. `tests/sim/carried-save.test.mjs` alone takes most of the 5 minutes of the unchanged run.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-988 (the new relation of D-992), D-165, D-206 and D-402 (quoted by the moved or neighbouring lines).
- `.the-way/elements/decisions/template.md`, passages on *Verification*: the form the entries must have.
- `guidelines/testing.md`, whole: the range changes tests.
- `src/browser/sim/`: `kept-copy.ts`, `reset-scope.ts`, `carried-save.ts`, `camp-programs.ts`, `data/camp-programs.ts`, and the tests of D-447 and D-546: to compare the entries with the code.

## Working copies

`.runs/review-return/`, with a detached worktree in it: removed.

## Unread material

None.

## Searches not found or unclear

None.
