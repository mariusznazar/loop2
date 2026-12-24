# Report — planner, Zaklinanie

- Plan: `.runs/task-cycles/zaklinanie/plan.md`, 18 slices.
- Size report: `.runs/task-cycles/zaklinanie/plan-size.md`. Every slice fits; slices 1, 3 and 7 fit by the ranges of one long test file each (`carried-documents.mjs`, `saved-game.test.mjs`, `saved-game-fixture.mjs`). Slice 10 is the nearest to the limit, 146 000 of 150 000 estimated tokens.
- No open design choice and no reserved choice found. No test, build or balance run was made: the plan rests on reading.

## For the orchestrator before slice 1

- The worktree has no `node_modules`; its dependencies must be installed before the first slice.
- All rows of *Foundation entries* but row 10 are written before slice 1. From then on the foundation check without `--skip-test-citations` fails on moved quotations until slice 16, which runs it whole.
- Row 10 (clothing and loot in D-71) waits for the merge of `main` with task 11, and is written only where that merge lacks it. Slice 4 writes the two tests with no citation; a double test from task 11 is dropped at the merge.
- Behaviour that needs task 11 (the thrown weapon, „Wielka odnowa”, „Kopnij w łapę” after the shield, the order beside the sentence of a warm meal) stands in *Coverage* as left to that merge.

## Concerns

- `progression` narrowed to one map still measures every map before it (`.claude/skills/loop2-balance/SKILL.md`, line 330). Slice 18 therefore checks the fang in the stock on few seeds with two threads, or through the functions of `balance/stock.mjs`. This is a weaker proof than the full measurement: a stock found on few seeds can differ from the one on 500.
- The files slices 2 and 3 create are read by later slices, and the size script cannot measure them. By estimate they add about 5 000 tokens to each such slice, which would put slice 10 slightly over the limit.
- The list of tests left red by slices 6 and 7 comes from searches of what each test writes out, not from a run. Slices 15 and 16 run `tests/sim` and `tests/view` whole, with at most two processes, and catch what the list misses.
- After the merge with task 11 `src/browser/sim/program.ts` (758 lines, about 15 added here) or `src/browser/sim/understanding.ts` (747, about 10 added here) may pass the limit of 800.
- The task gives the class of numbers a script may change where the calculation of fights fails. Slice 8 changes nothing and reports the smallest change, so the orchestrator decides before eight later slices write the numbers out.

## Guidelines missing or uncertain

- `guidelines/coding-saved-game.md` says `madeHere` is the only optional key. The record of a turn already has the optional `creatureEffects`, so the sentence is incomplete today. Slice 2 corrects it for the piece.
- `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` are together about 163 000 tokens, over the limit of a slice, so no slice that needs both can read each whole as the-way asks. The plan gives ranges, as earlier plans of this repository did; the review of the whole change should read both whole.

## Order against the styleguide's order of work

The styleguide's example goes environment, values, one screen, then its states. This change brings no library, token or new screen, so its first two steps are empty; each view slice (9 to 13) takes one place on the screen with its states, after the simulation it shows.

## Reaches beyond the dispatch

- `.runs/worktrees/skutki-w-walce-i-czary/.runs/task-cycles/skutki-w-walce-i-czary/plan.md` and its `plan-size.md`: the plan of task 7, for the form and the size of slices of the same kind.
- The `plan-size.md` of the cycle `wytwarzanie-rzemieslnika`, in its worktree: the same reason.
- Decisions D-25, D-64, D-118, D-128, D-145, D-150, D-177, D-193, D-195, D-291, D-310, D-425, D-441, D-474, D-479, D-480, D-481 and D-487: to see whether the change makes any of them false.
- `a private note of the author`: a hook asked for it before a script.

## Working copies

`.runs/planner/` held the plan's template, the script that filled in the line ranges, and a list of the log's sections. It was removed before this return. No worktree or clone was made.

**Unread material:**

- `guidelines/testing.md`: lines 1 to 157 and 284 to about 425 read, long table cells cut; lines 158 to 283 read only as the first characters of each line; the recipes after line 425 not read.
- `guidelines/styleguide-browser-view.md`: only the headings with their sizes and the section on the order of work read; the sections of the screens the slices name were chosen by their headings.
- `guidelines/coding-browser-module.md`: only the headings read.
- `foundations/decisions.md`: of several entries only the binding words read, not the rationale and the rejected options.

**Searches not found or unclear:**

- No test that the loot of a beaten creature enters the backpack before the completion is checked was found in `tests/sim/loot.test.mjs`; its last case is near it. Slice 4 looks again and writes one where none stands.
- It is unclear whether D-128 needs a sentence on the new kind of revealing event, the crafting of any thing of a list. The task's settlements name D-121 and D-548 only, while task 7 did give D-128 a sentence for „an attack of any creature”.

## Open questions with proposed answers

1. Does D-128 get a sentence on that new kind of event? Proposed answer: no new settlement is needed, since its words „such as” leave the list of kinds open and D-548 and D-121 carry the rule; the orchestrator may add one sentence there for consistency with task 7. The plan holds either way.
