# Handoff — the return step of correction 1 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, head a8e0f6223af6393bc61ac093a51373496b00d234 (base of the change 4b5997b2091c0ef478064873d09d4f26f0973be1). The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Stage: the return step **again, for the correction only**, a fresh agent with `make-change`. Methods: `.the-way/task-cycle/change/SKILL.md` (section 1 gives the return step of a planned change), `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`, each read whole; and the `SKILL.md` of an element, at the path `foundation_step.md` gives, when you write or change an entry. The first return step stands (its report `reports/return-report.md`, its commits up to 0ed0dc30 and after); do not redo it.
- What the correction changed: the commits `defb49c335d84076c6493982360af9e28fe88f8b..a8e0f6223af6393bc61ac093a51373496b00d234` (13 commits: the old maps back to main, the rule of the instrument that counts a reference program only on the map written for and later, `REFERENCE_PROGRAM_MAPS`, the bandages out of two programs, Las — wyręb's wolves 100 to 40 minutes, `ownItemsOf` in `balance/progression.mjs`, D-427, D-438, D-448 (Pustkowie let through), D-468, D-477). Their reports: `reports/correction-1-a-report.md` to `correction-1-e-report.md` (read the **Other places that state what changed** and **Defects left uncorrected** of each), the remarks `reports/correction-1-remarks.md`, the reviews `review-correction-1-report.md`, `fix-review-correction-1-report.md`, `fix-review-correction-1-e-report.md`.
- Boundary: compare with the code the entries the correction wrote or changed (D-427, D-438, D-448, D-468, D-477, and D-388 back to main), the part map of the touched parts (`balance-tools`, `simulation`; `tests/sim/reference-programs.mjs` and `REFERENCE_PROGRAM_MAPS` are new in what the part map says about the instrument's files, if it lists them), one search by the names and words the correction's code adds (`countsOn`, `countingOn`, `uncountedMap`, `checkCounting`, `REFERENCE_PROGRAM_MAPS`, `ownItemsOf`, „written for”, „written or needed for”), and every other place that states as what holds today what the correction altered: the numbers of the old maps (main's) and of Las — wyręb (cooldown 40), a comment or a test case name that still gives Slice 17's numbers (0.35, 4 °C, 900, 480, 54.8 %), the guideline `guidelines/coding-balance-instrument.md`, both copies of the skill `loop2-balance` (byte for byte equal), the comments of the maps' data and of the programs; correct what no longer matches. The records of earlier cycles, *Rationale*, *Rejected*, quotations of old text and `.the-way` stay (WAY-420). Do not change a map's number or a reference program's rules: they are measured.
- Where a decision the correction wrote carries a pair of examples and a test holds part of its sentence, apply the rule of `return_step.md` (D-448's pair has one example that reads two ways, a Minor of the review: look at it; D-477's clause „no map lays” lacks „at a density above 0”: say whether it matters).
- Commit by path (`git add <file>`, never `-A`), English messages in the style of the log, no push. No run of the product's full gate, nor of every test file of a directory one by one; run `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py` with the exit code of the command itself (not of a pipe), the tests of the files you change, typecheck. No measurement. Another agent runs the game from this worktree for screenshots right now: do not run `npm run build` or anything that rewrites `dist/`; run Node tests with `node scripts/test-node-file.mjs <file>` only after asking yourself whether it builds — if it would, wait until `.runs/shots/` no longer exists and `reports/correction-1-shots-report.md` stands.
- Put no file into the session's scratch directory or the system's temporary directory. Your directory for working copies: `.runs/return-2/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/return-report-2.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Working copies (copied word for word)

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

## What to return

Status, a one-line note, the commits, a one-line check result and the report's path. The report holds, as the record's *Return step* gives its items: the foundation compared with the code (the entries and the part map, and what no longer matched with its correction, or none), decisions written or changed, invariants written or changed, environment facts, glossary terms, part-map changes, projected entries written, rows of *Settlements to record* written (each row's number and the entry, or the place for a row that goes to code or data); the checks with command and exit code; **Own-work check**; **Other places that state what changed**; **Unread material**; **Searches not found or unclear**; the pairs of examples you reword word for word; working copies.
