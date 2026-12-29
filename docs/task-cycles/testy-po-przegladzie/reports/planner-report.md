# Planner report — testy-po-przegladzie

Status: done with concerns

- Plan: `.runs/task-cycles/testy-po-przegladzie/plan.md`, 15 slices, 14 foundation entries.
- Size report: `.runs/task-cycles/testy-po-przegladzie/plan-size.md`. Every slice fits; slices 7 and 8 fit by ranges (`tests/view/send-card.test.mjs`, `tests/view/character-screen.test.mjs`).
- No open design choice, no reserved choice, no slice that moves code for the rule of size: no product file the change adds to stands near a threshold (`balance/cli.mjs` holds about 780 lines that are not comments or blank against 800, by a rough count, and slice 15 only rewords its help; its size test is the gate's).
- No product file changed, no test run, no slice made.

## Order

Save reading first (1, 2), then the other tests and script changes (3-10), foundation entries (11, 12), balance tests (13), test recipes (14, after the slices that add tests), point 9 last (15). The styleguide's order-of-work example was not used: the change touches no interface and the styleguide was not read by the planner.

Dependencies only follow shared files: `decisions.md` 3, 11, 12, 13, 15; `invariants.md` 3, 4, 5, 12; `testing.md` 14. No earlier slice depends on slice 15; the sentences of slice 13 in D-483 *Verification* name no number and no cap, and its default-number test expects a default below 8.

## Concerns

1. `guidelines/testing.md`, recipe integration test, *Doubles*, repeats the reason D-422 drops ("urwania odpowiedzi nie widać na Windowsie, na którym biegnie bramka"). The task names only D-422. The plan has slice 14 change that sentence.
2. The invariant eslint-source-rules names the three agent-workflow directories; the task names only D-29 and D-425. The plan adds it as foundation entry 14. The D-29 *Rationale* speaks of the scripts left outside too, so slice 3 changes it with *Rejected*.
3. D-413 also speaks of "the gate run" on the computer where the work is made in *Rationale* and *Rejected*; slice 11 takes every such sentence.
4. Slices 7-10 carry `guidelines/styleguide-browser-view.md` because AGENTS.md asks for it before any change of a browser-view file, `tests/view/` included. `product-guidelines/reading.md` would select it only for interface work. Dropping it saves about 60 000 tokens a slice; slice 9 stands 1 000 tokens under the limit, so anything added to its *Read* breaks it.
5. Slice 4 changes `scripts/kitchen-sink.mjs`, a trust boundary whose test D-76 puts off until the boundary's rule changes. Refusing an unknown argument does not change what the server serves; the slice says so and leaves the judgment to its review.
6. Serving the kitchen-sink page opens the default browser. Slice 4 proposes running it with a PATH that holds only the directory of Node.js so none opens; this was not tried.
7. `task/pomiar-map-na-githubie` (local ref) stood at `e78eadf3c`, the same commit as `main`: it holds no commit yet. Slice 15 says to find D-483 and the files by name where lines moved.
8. `task/potrawy-kucharza` (e29fa9ab) differs from `main` in, among others, `foundations/decisions.md`, `foundations/invariants.md`, `guidelines/coding-saved-game.md`, `src/browser/sim/carried-save.ts`, `carried-programs.ts` and both `loop2-scene-art/SKILL.md`. If it merges first, line ranges in *Read* move, slices 1 and 2 meet changed code, and test files it adds need a recipe (slice 14). The list of its files was read in part (the first 60 names).
9. The kind tables of node-script and python-script mark the scripts of point 11 "do not copy". The plan leaves the status; the task asks only to remove the sentence about the test.
10. The worktree has no `node_modules`; every slice that runs a test installs it through the shared queue first.

## Guidelines found missing or uncertain

- None missing. Uncertain: whether the styleguide is selected for a change of view tests alone (concern 4); the "do not copy" status after point 11 (concern 9).
- `guidelines/coding.md`, section Linter, says three directories; slice 3 corrects it.

## Reaches beyond the dispatch

- `.the-way/product-guidelines/reading.md` — how guidelines are selected for test work.
- `.the-way/task-cycle/slice_size.py`, `handoff_rows_check.py`, `remarks_check.py` — heads only, for the forms the plan and this report must take.
- `guidelines/coding-node-script.md`, `coding-python-script.md`, `coding-balance-instrument.md` (named by the dispatch), and the heading lines of the other guideline files.
- Entries and invariants not in the dispatch: D-76, D-264, D-306, D-446, D-450, D-482, D-509, D-528, D-206, D-286, D-469, D-545 to D-549, D-563 by heading or line range only, for *Read*; preview-server-access, local-start-access, application-build-kitchen-sink, dependency-audit-refusal by line range only.
- Code and tests, read in part to cut the slices: `eslint.config.mjs`, `balance/threads.mjs`, `balance/cli.mjs`, the five scripts of point 11, the two script-rule tests and their support, `tests/quality/test_source_tool_scope.py`, `test_function_and_file_size.py`, `eslint-size-rules.mjs`, and search hits in the other test and source files the slices name.

## Working copies

`.runs/planner/` in the task's worktree held one script that wrote the plan (`gen.py`). Removed. No worktree or clone made.

**Unread material:**
- D-82: not read beyond its title and the task's and guidelines' account of it.
- `guidelines/styleguide-browser-view.md`: not read (not named by the dispatch).
- D-30, D-433 and the other entries of the dispatch's selection: read whole. The invariants of the selection: read whole, ruff-source-format and the three balance invariants among them; glossary unit test and integration test whole; `guidelines/testing.md`, `coding.md` and the three kind guidelines whole.

**Searches not found or unclear:**
- Commits of `task/pomiar-map-na-githubie`: none found beyond `main`.
- Which existing test already covers point 6 (a paused map run for D-445, Escape after an unhandled error for D-323): unclear from search hits; slice 8 settles it by reading.
- The file where the carried game after a server conflict is read: not searched; slice 2 finds it.
- A first run of a throwaway `python -c` was held back by the user's rules hook and was not repeated.

## Open questions

none
