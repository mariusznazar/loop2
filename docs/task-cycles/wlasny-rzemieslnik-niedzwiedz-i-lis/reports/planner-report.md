# Planner report — wlasny-rzemieslnik-niedzwiedz-i-lis, phase 1

- Status: done with concerns
- Plan: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/plan.md`
- Size report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/plan-size.md`; all 7 slices fit, the largest at about 136 000 estimated tokens
- Checked: the size script (exit code 0); the variant-reading command of the checks runs on the base; today's figures measured with `sheet-frames.mjs`. Not run: any test, build or browser.

## Order

1. Slice 1: the script of task 4 joins a craftsman too, by a table of figures. Cheaper.
2. Slices 2, 3, 4: one craftsman each, plain and in the kaftan. Strongest, trust boundary.
3. Slice 5: three bears. Slice 6: three foxes. Strongest, trust boundary.
4. Slice 7: the look on the drawings page, and by night where a night map exists. Same.

Slices 5 and 6 depend on nothing and share no file with the others, so they can start at once beside slice 1. Slices 1 to 4 go one after another.

## For the orchestrator

- **Side by side in one worktree:** `git status --short` and the variant-reading command of one agent then see another's half-made files. The command prints one animal's or the craftsman's lines alone, but it reads the whole directory, so a half-written directory of another agent stops it: run it again. Each agent commits by naming its paths, never everything.
- **Missing reference code:** `.runs/style-reference/mage-2/build.mjs` imports `../mages/lib.mjs`, which was not copied, so it can be read but not run. The file, and `mage-1/shapes.mjs`, stand under `.runs/drawing-code/` of the worktree of task 4, `.runs/worktrees/wlasny-mag-i-wilk`. Copying both beside the reference before slice 2 saves its agent the rewriting. They are not in the plan's *Read*, as they are not here.
- **The names of the parts' drawings** come from commit 79135d51 through `git show`; about 7 000 characters that the size script does not count.
- **Copy of task 4's spec:** I put it unchanged in `reports/task-4-spec.md`, so that *Read* can name its passages by lines. It is no report of this cycle.
- **Drawing code** in `.runs/drawing-code/` is kept until the choice: a correction starts from it.
- **Reviews of slices 2 to 6** need the list of decision 8 of task 4's spec: not traced, places for the other clothes, hand points, nothing of the starting clothes under the kaftan, silhouettes.
- **Slice 7** must not start `npm run drawings` plainly: it opens the default browser on the human's screen. The slice builds with `--build-only` and serves by the exported function.
- **Builds and colours** of the nine figures are my choice, under *Choices* of the plan, so that figures drawn by different agents do not come out alike. The human may want others; that costs new versions.

## Guidelines missing or uncertain

- `guidelines/styleguide-browser-view.md` does not describe the style of the chosen mage and wolf; the style note stands for it. It says of creatures that no pixel is drawn in, which holds until an own animal enters the game.
- The style note asks for "a full tail" of the bear and the fox alike; a bear has a short one. The plan says so for the bears.
- `assets/sprite-variants/README.md` calls `variant.json` optional; for a character and a creature the reader requires it.

Relation to the styleguide's example of the order of work: departed from. It orders environment, values, screen and states of an interface, and phase 1 changes no interface.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-82, D-425, D-537 for the script and its test; the ranges of the entries the slices name.
- `scripts/drawings.mjs`, `scripts/drawing-variants.mjs`, `tests/mage-sprites.test.mjs`, `README.md` (the section on the mage), `foundations/part_map.md` (browser-view and build-tools): to name files and checks.
- From commit 30972fbd: the plan, the cycle record, the reports of the planner, of executors 6 and 8 and of the reviewer of the whole change, and the findings on slice 5: what went wrong there is turned into bounds here (a tail cut by the frame, a bend higher than the standing figure, trousers that blink out, gaps between lying legs).
- The list of files under `.runs/drawing-code/` of task 4's worktree; nothing there was changed.
- `.the-way/task-cycle/handoff_rows_check.py`: the word it counts is not used for pixels in the slices, which say "lines".

## Working copies

`.runs/planner/` held three helper scripts and one preview picture; removed. No worktree was made.

**Unread material:** `guidelines/styleguide-browser-view.md`: its headings only. `guidelines/testing.md`: its headings and "Test files in the gate". `guidelines/coding.md`: its headings and the rule of size. `foundations/decisions.md`: D-271 in part, D-425 its text without the verification; of the other entries the plan names only their places and sizes, or what the task and task 4's spec quote. `.claude/skills/loop2-scene-art/SKILL.md`: about its first half. `.claude/skills/loop2-play/SKILL.md`: not read. `.the-way/product-guidelines/reading.md`: its first part. The drawing code of mage 2 and wolf 3: `frames.mjs` whole, `build.mjs` of the mage and `fur.mjs` in part, the rest not. The slices' *Read* names whole what their agents need.

**Searches not found or unclear:** none

## Questions

None.
