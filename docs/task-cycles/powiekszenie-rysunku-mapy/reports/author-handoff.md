# Handoff — the one author

Stage: make-change, variant "the whole change as the one author". Stage boundary: the code, the tests and the foundation step of this task, committed; no merge of main, no push of the task branch, no review.

- Delegation: the person who requested this cycle has delegated intermediate choices to the orchestrator; send a question back to it with status `questions`, never ask a human yourself.
- Worktree (work only here): the task's worktree, branch task/powiekszenie-rysunku-mapy, base 76717179d62f998354947cd0efbed518bc73316f.
- Method: .the-way/task-cycle/change/SKILL.md in that worktree. Foundation step: .the-way/task-cycle/skill/foundation_step.md, read whole.
- Frozen task (read whole): .runs/task-cycles/powiekszenie-rysunku-mapy/task.md. No spec, no plan.
- Questions at start: trust boundary - no; irreversible operation - no.
- The task changes the view only, never the game's rules or the save.
- New decisions are numbered from D-1100 (the advisor's instruction). Settlements rows 1-3 may stand in one decision; row 4 goes to the styleguide rule "A block over the screen closes where the click lands".
- Your directory for working copies: .runs/author/
- Report path: .runs/task-cycles/powiekszenie-rysunku-mapy/reports/author-report.md . The report file is the input of the cycle's scripts (task-cycle/remarks_check.py reads it). The other files of the record directory are not yours to read unless this handoff names them.

## Foundation entries to read (foundations/)

Decisions: D-19, D-311, D-370, D-515, D-122, D-40, D-44, D-396 (the task's *Decisions in play*), and D-04, D-27, D-43, D-70, D-125, D-275, D-322, D-323, D-368, D-407, D-421, D-482, D-499, D-503, D-512, D-529. Screenshots: D-417, D-418, D-419.
Invariants: terrain-drawing-numbers, browser-view-framework, browser-view-token-values, browser-view-focus-outline.
A test you alter that cites another entry by a `decision:` or `invariant:` line brings that entry into your reading.

## Guidelines to read whole

guidelines/styleguide-browser-view.md, guidelines/coding.md, guidelines/coding-browser-module.md, guidelines/testing.md, src/browser/AGENTS.md. To run the game in a browser: .claude/skills/loop2-play/SKILL.md.

## Screenshots for the request

The request must show: the open window with the large map in the computer layout (1280 x 720 px page area, a 6 x 6 map if you can reach one), and the map drawing in the phone layout. Push them per D-418 and D-419 to github.com/mariusznazar/screenshots, directory loop2/powiekszenie-rysunku-mapy on branch loop2/powiekszenie-rysunku-mapy, and give in the report the image address by commit for each. The orchestrator embeds them.

## Rules of this computer (several sessions share it)

- Before every test run and every build check that at least 5 GB of memory is free.
- Tests run in 2 processes (node --test --test-concurrency=2). Wait for a result with a loop that checks for the end, never a fixed sleep.
- tests/quality, npm ci and every larger batch of tests run in the background through the shared queue: python .runs/heavy/heavy.py of the main checkout -- <command>
- Code broken on purpose as a probe is run only with the test that is to catch it.
- Do not run the full gate (npm test) locally; CI on the request runs it.
- One browser at a time, headless, and only with at least 6 GB free.

## Working copies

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
