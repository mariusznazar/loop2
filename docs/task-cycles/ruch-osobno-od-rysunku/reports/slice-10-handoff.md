# Handoff — slice 10

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku. Your slice's base: e8eb76ad. Merge commits of task/strona-przegladu-rysunkow on the branch are another task's work.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "a slice, or the retry of a slice" (it names task-cycle/change/slice.md).
- Below is your section of the plan, word for word, with today's ranges of the decisions. Read what its *Read* names. Task, spec and plan are in .runs/task-cycles/ruch-osobno-od-rysunku/ (task.md, spec.md, plan.md); do not read cycle.md or other files there beyond those named.
- Where the root AGENTS.md asks for the styleguide whole, your *Read* names the part meant; a guideline file not named there is not needed.
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/slice-10-report.md
- Task 2 is now merged into this branch whole enough for your slice (its page, server and build checks), together with origin/main; it is not merged into main yet. Line ranges of files may have moved since the plan was written: find passages by their names.
- Stage files by explicit paths, never `git add -A`.
- Your directory for working copies: .runs/executor-10/
- Memory on this machine is scarce: Node tests at most 3 processes at once (--test-concurrency=3), never the full gate (CI runs it); a command killed for lack of memory is not a test failure, rerun it later; a browser only where your Goal asks, one at a time, with at least 6 GB free, closed at once.

### Slice 10 — the page's command takes a picture of its own directory

- **Goal:** This slice starts only once the branch holds task 2's page, its server and the checks of its builds, committed on task 2's branch and merged into this one; where the names in the merged code differ from those given here, the merged code holds. `npm run drawings` checks every file under `src/browser/drawings/` whose name ends in `.png`, in any case of letters, as it checks the sprites, stops naming a bad one and leaves no `dist/drawings/`, and copies the good ones into the page at an address relative to it that a drawing of the list can name. Its check that every picture the list takes from the data has a file covers those addresses too. Nothing `npm run build` writes holds a file of that directory, a picture included: the build stops, naming the file, also where a module of the game brings such a picture into the bundle. No picture stands there yet; the next slices bring one, so the tests write probes into their copy of the tree. The slice writes the two widened sentences of Foundation entries, rows 7 and 8, with their tests.
- **Change:** `scripts/drawings.mjs` · `scripts/build.mjs` · `scripts/static-files.mjs` · `tests/invariants/test_application_build_drawings.py` · `tests/invariants/test_sprite_file_content.py` · `foundations/invariants.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-node-script.md` · `guidelines/coding-python-script.md` · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:206-224` 8. The trial movement lives with the drawings page · `.runs/task-cycles/ruch-osobno-od-rysunku/spec.md:322-323` Foundation entries, the two invariants · `.runs/task-cycles/ruch-osobno-od-rysunku/task.md:45-49` To do, item 4 · `tests/invariants/loop2_invariant_support.py:240-340` TreeCopy and its commands · `.the-way/elements/invariants/skill/SKILL.md` · `scripts/png-check.mjs` · `foundations/invariants.md:527-536` application-build-drawings · `foundations/invariants.md:1237-1246` sprite-file-content · `foundations/part_map.md:79-125` build-tools · `foundations/decisions.md:6092-6110` D-600 · `foundations/decisions.md:5562-5704` D-271 · Foundation entries, rows 7 and 8
- **Model:** cheaper
- **Risk:** trust boundary — scripts/drawings.mjs, which task 2 adds to the part map as one, and pictures checked before they are copied
- **Checks:** first failing cases in `npm test -- tests/invariants/test_application_build_drawings.py` (a probe picture copied into the page, absent from the game's output, and refused where a module of the game brings it in) and `npm test -- tests/invariants/test_sprite_file_content.py` (a bad picture there stops the command by its name) · `npm test -- tests/drawings-server.test.mjs` · `npm test -- tests/invariants/test_node_script_rules.py` · `python -B .the-way/elements/common/foundation_check.py` · `npx eslint scripts` · `.runs/quality-venv/Scripts/ruff.exe check --config ruff.toml tests/invariants`
- **Depends on:** Slice 9 · Foundation entries, rows 7 and 8

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 7 — application-build-drawings — application-build-drawings
- Foundation entries, row 8 — sprite-file-content — sprite-file-content

## Working copies (word for word from the cycle's rules)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.
