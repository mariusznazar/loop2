# Handoff: correction 1 after the human's remarks (make-change)

You work for the orchestrator of a the-way task cycle. You are a fresh agent.

- Worktree (your repository): the task worktree - branch task/spotkanie-rzemieslnika, head 1d9176f5. Every path you read, write or edit begins with that whole prefix. Never edit a file of the main checkout  outside this worktree.
- Method: `.the-way/task-cycle/change/SKILL.md`; read it. You have no skill tool: a skill named by name is a file to read.
- The remarks, which bind: `reports/correction-1-remarks.md` (that is `.runs/task-cycles/spotkanie-rzemieslnika/reports/correction-1-remarks.md`), in Polish. Point 1 changes nothing. Point 4 changes nothing. Yours are points 2 and 3.
- The frozen task `.runs/task-cycles/spotkanie-rzemieslnika/task.md` and `spec.md` beside it. Do not read `cycle.md`.

## Point 3: the three body cards

On the computer layout (from 1280 px) the three cards of a character without nature energy must have equal width; today health is 4 px wider (`src/browser/run-screen.css`, around `.body-cells.three`, the first pair also holds a gap). The mage's four cards and the phone layout of both stay as they are. Read `guidelines/styleguide-browser-view.md` and `src/browser/AGENTS.md`; correct the comment or the styleguide sentence where your change makes it untrue, and nothing else. Commit.

## Point 2: two cases in a real browser

After the commit, run the game (`.claude/skills/loop2-play/SKILL.md`) with a made-up test account (`...@example.test`); `reports/executor-25-report.md` in the record says how the walk to the meeting was done before. Check:

a. The meeting with the system's reduced motion on (emulate `prefers-reduced-motion: reduce` before the run starts): the craftsman stands beside the mage, and after „Wznów” the game goes on (the clock and the mage keep moving, the craftsman is gone). Take a screenshot of the stop at the meeting with reduced motion on.
b. A second run of Zbocze after the meeting (end the first run, start Zbocze again, explore the entrance): the entrance tile carries no craftsman icon.

Also measure in the browser, at a computer width, the widths of the three cards of a craftsman and of the four of a mage, and at a phone width that the layout is as before.

Where a case fails, fix it with a test, commit, and check it again. Where it holds, change nothing for it. Stop the game you started and close the browser.

The screenshot: push it to the public repository `github.com/mariusznazar/screenshots`, branch `loop2/spotkanie-rzemieslnika`, directory `loop2/spotkanie-rzemieslnika/`, name `correction-1-reduced-motion.png` (a clone in a directory of your own under `.runs/` of the worktree; only that file added). Look at the picture first: only the test account may be visible. Give in the report its link by commit SHA, `https://github.com/mariusznazar/screenshots/blob/<sha>/loop2/spotkanie-rzemieslnika/correction-1-reduced-motion.png?raw=true`.

## Ground rules

- Commit by explicit paths, English messages in the repository's form; do not push the loop2 branch.
- Node test files may run, one run at a time. No full `npm test`, no `progression`.
- Checks after the last edit, exit codes read directly: `npm run build`, the test files you touched or that read the files you changed (the tests of the body row, the styles and the styleguide among them), `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`, `npx prettier --check` on changed files.
- Report: `.runs/task-cycles/spotkanie-rzemieslnika/reports/correction-1-report.md`, under the worktree, as the method gives, with what each of the two cases showed (what you did, what you saw), the measured widths, the screenshot link, **Defects left uncorrected** and **Searches not found or unclear**.
