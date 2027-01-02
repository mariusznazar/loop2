# Planner's report — nieaktualne-opisy-fundamentu

- Status: done with concerns
- Plan: `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` — 28 slices
- Size report: `docs/task-cycles/nieaktualne-opisy-fundamentu/plan-size.md` — every slice fits (15 of them by the ranges of one file); exit code 0
- Open design choice: none found. Reserved choice: none. No move for the rule of size is planned: the code slices change comments, a name, one constant and the joining of a path. The sizes of the files were not measured against the threshold of D-425 by its test.

## What was checked and what was not

- The sizes of all slices and of each pair of neighbours: 22 pairs pass the limit when joined, and the other 5 hold a slice with a risk. So no join is left.
- Each old phrase quoted in the plan's section Ready wordings was searched in its decision on the base, by a script, and found. The facts, the invariant and the glossary entry `wall` of that section were not searched this way.
- Every test file named in *Checks* exists. None was run: the worktree has neither `node_modules` nor `.runs/quality-venv`. No command of *Checks* but the foundation check was run.
- `python -B .the-way/elements/common/foundation_check.py` on the base: 0 errors.
- `.the-way` of this worktree stands on the pinned commit bbcd3b94e15c41b1841ac10e03c6248a8471cdcc.

## Concerns

1. **Lines of tests and the rule „same slice as the decision”.** The handoff asks that a line quoting a changed sentence goes with the decision. For D-276 this cannot be: six test files of together over 400 000 characters quote its list. Slices 5, 6, 7 and 8 shorten such lines first, to the part of the sentence that stays, or point them to another sentence; the decision changes later. The same is done for two lines of D-331, one of D-446 and one of D-320. The foundation check should hold after each slice. If the orchestrator rejects this, those decisions need a slice that leaves the foundation check failing, as the planning method allows when its *Goal* names it.
2. **Additions stand in sentences of their own** (D-44, D-128, D-275, D-338, D-507, D-518, D-526, D-528, D-529), so that quotations stay whole. The task's table writes some of them as words inside the sentence.
3. **28 slices is a lot for corrections of text.** The cause is measurable: a slice that touches the browser view or its tests reads about 265 000 characters of guidelines before anything else, out of 375 000, and with the decision's template about 300 000.
4. **The skill slices.** Slices 27 and 28 need the running game: the walk of the changed hint, the comparison of the whole skill `loop2-play`, and a real frame for `loop2-scene-art`. The size report does not count what the screens add, so slice 27 may prove larger than it reads.
5. **Narrow limits of words.** D-40 stands at 598, D-340 at 596, D-337 at 591 and D-310 at 573 of 600 binding words. Slices 9, 10, 11 and 3 have to count after the change.
6. **The main checkout is on another commit of the-way.** `the main checkout's .the-way` stands on 05c7b2724b8d246d007518ad38d3e955c977fef8, not on the pinned bbcd3b94…; the session's start hook warned of it. This cycle's worktree is right, and I changed nothing there. A human or the orchestrator should know before anything of the-way runs in the main checkout.

## Differences between the task and the base

- `scripts/drawings.mjs` already refuses a picture whose name holds `#`, `?` or `%`; only the test is missing. Slice 21 adds it.
- The passage of D-317 on the pixels of a wolf's frame is gone from the base; only its binding words change.
- `loop2-play` already says, near its line 76, that a browser without a window shows no scrollbar; slice 27 adds the permanent tests.
- Two cases of D-555 („after its pictures have loaded”, „after a load”) seem to be held by no test that cites D-555, so they go to the unchecked parts.

## Guidelines missing or uncertain

- `guidelines/testing.md` asks for an invariant at each trust boundary. The new boundary `assets/sprite-sources/**` has tests of refusal and no invariant; the task asks only for a row that names the tests, and the table allows a decision or a review in place of an invariant. Slice 19 follows the task.
- No guideline says which reading a change of one comment in a view module needs; the plan gives the full set.

## The styleguide's order of work

The example „Plan of a user-interface change” orders environment, token values, one screen and its states. This task changes no look and no screen, so the order does not apply. The plan orders by what depends on what: the foundation, the lines of tests, the code, the skills.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, `.the-way/product-guidelines/reading.md`, `.the-way/task-cycle/change/slice.md` and `ui_check.md`, and the code of `slice_size.py` and `handoff_rows_check.py` — how entries, guidelines and rows are read and counted.
- D-75, D-88, D-273, D-502, D-325, D-311, D-515, D-287, D-416, D-446 and others the named entries link to — whose tests and tabs the change reaches.
- The tests and sources the slices name, by search — to find the lines that quote a changed sentence.
- Pull requests #233, #236, #237, #239, #242, #243 and #246, which the task cites, and #212 for D-379.

## Working copies

`.runs/planner/` held my scripts that read ranges, write the plan and check its phrases. Removed before returning. No worktree, clone or other copy was made.

**Unread material:**

- `guidelines/styleguide-browser-view.md` — its headings, the table of roles in part, the passages the task names, and the order-of-work example; not whole, though the handoff asks for it whole.
- `guidelines/coding-browser-module.md` — its headings only.
- `guidelines/testing.md` — lines 1–30, 75–222, 226–290 and parts of the recipes; not whole.
- `guidelines/coding.md` — its table of kinds and passages found by search; not whole.
- `guidelines/coding-database-access.md` and `guidelines/coding-python-script.md` — not read; slice 20 names the first.
- The review of the foundation — the entries the task cites and the list of section G; not whole.
- The pull requests — the lists of findings; #241 was not opened, since the task says both its points are already corrected.

**Searches not found or unclear:**

- A test that holds the part of D-407 on the tracker of the hints was not found; slice 8 looks in `tests/view/tutorial-program-advice.test.mjs`.
- Which tree the „fourth threshold” of *Rejected* in D-495 meant was not found, so the plan strikes it, as the source allows.
- That a hint is absent at the end of a journey, and not only of a map run, was found in no test.

**Open questions:** none that stop the plan. Concern 1 is for the orchestrator's review of the plan.
