# Report — planner

Status: done with concerns

- Plan: `.runs/task-cycles/strona-przegladu-rysunkow/plan.md`, 18 slices, 9 foundation entries.
- Size report: `.runs/task-cycles/strona-przegladu-rysunkow/plan-size.md`; every slice fits, none by ranges of a file. The largest is Slice 2, about 137 000 tokens.
- No open design choice and no reserved choice found: the spec settles them; three.js, React and esbuild are in the product.
- No test was run and no code was built: the plan stage makes none.

## Concerns

1. **The two large guidelines do not fit in one slice.** `guidelines/testing.md` (about 73 000 tokens as the script counts) and `guidelines/styleguide-browser-view.md` (about 84 000) are together over the limit of 150 000. Two of every three characters of `testing.md` are padding of its tables: 182 863 characters now, 63 156 with the padding taken out. The plan therefore gives the testing guideline to slices that write tests and the styleguide to slices that change the look, as `product-guidelines/reading.md` selects by the kind of work.
   - The root `AGENTS.md` says to read the styleguide before a change of any file of `browser-view`. Slices 2, 3, 5, 6, 8 and 15 change such files and do not carry it. Their executors see `AGENTS.md`. Proposed answer: accept, and say so in those handoffs. The reviewer of the whole change reads the styleguide.
   - Another way is a first slice that takes the padding out of `testing.md`. I left it out: the parallel cycle `wytwarzanie-rzemieslnika` may change that file, the task does not ask for it, and the size script would still measure today's file. Worth a task of its own.
2. **The page's tests on jsdom come after the page** (Slice 15 after 13 and 14), for the same reason. The list, the motion and the drawing unit are tested first, in their own slices.
3. **`node_modules` is not installed in this worktree.** `npm ci` has to run before Slice 1. The first run of the quality test makes `.runs/quality-venv`, which Slice 10 names for Ruff.
4. **The check of the foundation before Slice 12** needs `--skip-test-citations`, since the tests of three invariants come in Slices 10, 11 and 12. D-600 and D-601 have to name the invariants that derive from them in *Verification*, so rows 6 to 8 are best written in one step with the decisions.
5. **Parallel cycle.** Both cycles may touch `scene.ts`, `scene-timeline.ts`, `testing.md`, `part_map.md` and `package.json`. New motions or things of the craftsman appear on the page from the data; after a merge of `main` run the tests of Slices 3, 5 and 6 again.
6. **Ranges are those of the base.** The foundation step and earlier slices move them; modules that earlier slices make cannot stand in *Read*, so the *Goal* names them in words and the handoff should add them.

## Guidelines found missing or uncertain

- `guidelines/coding-browser-module.md` applies by its *When to read* to `src/browser/view/` alone. I read it as applying to `src/browser/drawings/` too, as its rule on the kitchen-sink page suggests. Slice 16 writes this down.
- Nothing says how a test reaches modules the game's build leaves out; the kitchen-sink page has no such test. The plan makes a helper (*Choices*), and Slice 17 puts it in the recipe.

## Order and the styleguide's example

The example goes from environment and library, through values at their source, to one screen and then its states. The plan keeps that direction: the scene's code and data, the list, motion and drawing, the command, the page, then its credits and failure state. No new token is planned.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-18, D-34, D-36, D-43, D-49, D-263, D-264, D-266, D-269, D-315, D-319, D-373, D-396, D-425, D-537 — entries the named ones link to or that the slices reach.
- `foundations/invariants.md`: cross-part-imports, browser-view-framework, browser-view-token-values, browser-view-focus-outline, design-token-contrast, local-start-access, simulation-isolation, application-build-layout, tracked-file-private-paths — to choose checks.
- `foundations/glossary.md`: its headings and the entries on tests and the streak, by search.
- `.the-way/product-guidelines/reading.md`, `.the-way/task-cycle/skill/foundation_step.md`, `planning.md`, `change/walkthrough.md`, `slice_size.py` and the header of `foundation_check.py` — how guidelines are selected, when entries are written, what a walk and the switch are.
- Commit `6c6b35e6`, the plan of `scena-na-three-js` — the form of a plan accepted in this product, and how it read the same guidelines.
- `README.md`, `Dockerfile`, `.dockerignore`, `eslint.config.mjs`, `scripts/test.py` and the tests that name the kitchen-sink page or the sprites — what a new directory, script and output reach.

## Working copies

- `.runs/planner/` held the source of the plan, two helper scripts and extracts of the foundation and of an earlier plan. Removed.

**Unread material:**

- `guidelines/testing.md`: read in part — headings, "When to read", the rules up to the table of "Trust boundaries", the recipes, "Not tested on purpose" and every line that names D-273, `assets/sprites/` or the kitchen-sink page. Not read: the other lines of that table, "AI in tests", "Mutation testing", "Flaky tests", "Tests on a document imitation", "Test files in the gate".
- `guidelines/styleguide-browser-view.md`: read in part — headings, "The kitchen-sink page", stylesheets, the two layouts, sideways scrolling, touch, the check in both layouts and the example of a plan. Not read: the rest, "The screen of a map run" among it.
- `guidelines/coding-browser-module.md`: read in part — its head and part of its table of files, and the rule on the kitchen-sink page by search.
- `.claude/skills/loop2-scene-art/SKILL.md`: its first lines and from line 60 on; lines between were cut from the output.
- D-316, D-317, D-540, D-551, D-552, D-553, D-554, D-555, D-539, D-550: not read whole, or read only as the task quotes them; their ranges stand in *Read* where a slice needs them.
- `foundations/part_map.md`, the remaining named decisions and the named invariants: read whole.

**Searches not found or unclear:** `node_modules` and `dist` are absent in the worktree; no test under `tests/view/` imports a module of the kitchen-sink page. Nothing else.

## Questions still open

None that stop the plan. Concern 1 asks for the orchestrator's yes to leaving the styleguide out of six slices.
