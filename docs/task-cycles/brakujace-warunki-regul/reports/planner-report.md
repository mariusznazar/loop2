# Planner report — brakujace-warunki-regul

- **Status:** done with concerns
- **Plan:** `.runs/task-cycles/brakujace-warunki-regul/plan.md`, 23 slices
- **Size report:** `.runs/task-cycles/brakujace-warunki-regul/plan-size.md`; `slice_size.py` ends with exit code 0, every slice fits, seven of them (6, 8, 14, 16, 17, 18, 21) by ranges of one test file
- **Not run:** no test, build, type check, foundation check or `sweep`; the plan was only read against the files

## What the orchestrator should know

1. The change is large because of its names: about 60 test files hold an old name of a condition, a quotation of a decision that changes, or the kind `itemAtLeast`. Eight slices (4, 5, 6, 14, 16, 17, 18, 21) change tests and, in 14, `balance/describe.mjs`.
2. **Foundation check between slices.** Slices 2 and 3 reword decisions that tests quote, and the quotations are put right slice by slice until Slice 21. The method asks a slice that changes a quoting test to run the foundation check, and also asks that no slice between a break and its repair holds the broken test in its *Checks*. The two cannot both be met to the letter with files of this size: D-151 alone is quoted in six files, one of them 126 000 characters long. The plan runs the check and says which remaining errors are expected. It is clean only from Slice 21.
3. **Failing tests between slices.** Slice 9 changes the names and Slices 15-18 and 21 put the tests right; Slices 7, 8, 10, 12, 19 and 20 leave named tests too. The lists come from a search for the old words and for `itemAtLeast`, not from a run, so an executor may find one more file; the method sends it to the slice's report.
4. **Tight slices.** Slices 9, 14, 16, 17, 18, 13 and 19 read 143 000 to 150 000 tokens by the estimate. Most of that in slices of the view is the styleguide (134 000 characters). Any passage added to their *Read* can put them over.
5. **Descriptions of conditions.** The plan takes them word for word from the mock-up `telefon.png` of the task's *Context*. The description of „Wolne miejsca w plecaku” has two sentences and the number 1, which is also its starting number, while the comment of the field `description` asks for one short sentence with no number that another field holds (D-487). The task's point 4 asks for that content, so the plan keeps it. The automatic test found of D-487 checks only that a description exists.
6. **Sentences of the mark „!”** the task gives no pattern for are worded in Slice 12 and listed under *Choices*: a resource on the tile, free places, places of the gear of another gender or number, and a condition in the rule with its opposite in the group.
7. **`sweep`.** The side before is taken in Slice 23 in a worktree of the base; the base is available at any time. `balance/cli.mjs` writes the name of a program, not its conditions, into the file of `--out`, so the files can be compared whole with `cmp`. The time, several to a dozen or so minutes a side, is the estimate of the skill and not a measurement; `npm ci` for the base comes on top.

## Guidelines

- Missing: none found.
- Uncertain: whether a change of a test under `tests/view/` needs `coding-browser-module.md`; its *When to read* names modules of `src/browser/view/` only, so those slices do not read it. They do read the styleguide, since `AGENTS.md` asks for it before any file of the part `browser-view`.
- Order against the styleguide's example of a plan of a user-interface change (values, then a screen, then its states): followed in kind. No value or library is added; the data and the reading of a condition come first, then the names on every screen, then the one new control with its states.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-425 (threshold of size), D-487 (descriptions), D-118 and D-122 (discovery), D-501 (shared switch), D-548 and D-455, D-125, D-140, D-144, D-145, D-175, D-178, D-289, D-291, D-295, D-309, D-316, D-380, D-404, D-772, D-958 (old names), some of them by search and in part, as said below.
- `foundations/invariants.md`: new-account-first-pass, since D-121 names it.
- `.the-way`: `task-cycle/slice_size.py`, `task-cycle/handoff_rows_check.py` (how a table's number is read), `elements/common/foundation_check.py` (what a quotation may be), `elements/decisions/skill/SKILL.md`, `product-guidelines/reading.md`.
- `scripts/test.py`, `tests/quality/eslint-size-rules.mjs`, `balance/cli.mjs`, `balance/describe.mjs`, and the queue `../../heavy/heavy.py`, each in part.
- The mock-up `../../refine-warunki/telefon.png`, which the task names.
- `git show` of commit `87483875`, the last raise of the version, as the pattern of Slice 8.

## Unread material

- `guidelines/styleguide-browser-view.md`: read in part, lines 531-690, 971-999 and 1334-1360 and the headings.
- `guidelines/testing.md`: read lines 1-160 and the headings, the rest only by search.
- `guidelines/coding-browser-module.md` and `guidelines/coding-balance-instrument.md`: headings, *When to read* and the table of files.
- `.runs/orchestrator/index.md`: about the first 6 000 characters.
- Of the 28 decisions with old names, D-140, D-144, D-145, D-178, D-291, D-295, D-309, D-316, D-380, D-404 and D-772 were read only at the lines that hold an old name.
- Of the large test files only the lines found by search were read.

## Searches not found or unclear

- No old name of a condition in `foundations/invariants.md`, `foundations/glossary.md` or the skills under `.claude/`.
- No test that a description holds no number of another field.
- Unclear: whether other tests than the named ones state the whole set of known conditions after a full backpack; the search for `backpackFull` found only `completed-understanding.test.mjs` and `data.test.mjs`.

## Open questions, with proposed answers

1. Are the wordings of point 6 above acceptable? Proposed: yes, taken under the delegation of intermediate choices, and shown to the person with the screens of Slice 12.
2. May the foundation check stay with named quotation errors until Slice 21? Proposed: yes, since CI judges the finished change; the other way is more slices and still a break at D-151 and D-376.

## Working copies

`.runs/planner/` held the planner's scripts and their outputs. It was removed. No worktree or clone was made.
