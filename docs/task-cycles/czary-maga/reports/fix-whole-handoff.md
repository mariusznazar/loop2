# Handoff — the fix of the review of the whole change of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`).

## What you make
- The fix of a review's findings: `make-change`, variant "the fix of a review's findings": read `.the-way/task-cycle/change/SKILL.md` whole and `.the-way/task-cycle/change/fix.md` whole. The findings file (the reviewer's words): `.runs/task-cycles/czary-maga/reports/fix-whole-findings.md` (full path `.runs/task-cycles/czary-maga/reports/fix-whole-findings.md`): one blocking finding (I-1, a contradiction with D-271) and eight Minor findings within the task (M-a, M-c, M-d, M-e, M-h, M-i, M-j, M-k). The review's full report, for context: `.runs/task-cycles/czary-maga/reports/review-whole-report.md` (the findings M-b, M-f, M-g are NOT yours: M-b and M-f go to the cycle's return step, M-g is outside the task).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of the fix: `407cbdb14dc248d433965173be949778578e4974`** (the reviewed head). Pinned the-way: its `.the-way` (`45802dc2`). The worktree's `node_modules` is a directory junction to the main checkout's; never remove it recursively.
- Commit by path (`git add <path> ...`, never `git add -A`, `.`, `commit -a`), English messages in the form of the repository's own; several commits are fine (one for I-1, one for the tests of the Minor findings, one for the code of the Minor findings…). Commit before you return. Do the work yourself; dispatch no subagent.
- Report: `.runs/task-cycles/czary-maga/reports/fix-whole-report.md` (what `fix.md` gives: for each finding how it is resolved or why not; checks as command and exit code; the own-work check; **Unread material:** and **Searches not found or unclear:**, each or `none`; each choice with the way rejected and its cost if wrong). Return the status, the commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/fix-whole/`.
- `cycle.md` and the other files of the record directory are not yours to read, except those this handoff names.
- **Never run the product's full gate** (`npm test`, or `python -B scripts/test.py` with no file): the human asked that none starts before a signal. Run focused checks: `npm run build`, then `node scripts/test-node-file.mjs <file>`; `python -B scripts/test.py <file>`; the foundation check `python -B .the-way/elements/common/foundation_check.py`; the instruction-files check `python -B .the-way/instruction-files/check_instructions.py` (must stay 0 errors, 0 warnings); the test of the rule of size `python -B scripts/test.py tests/quality/test_function_and_file_size.py`; every new test file under `tests/sim/` goes into `tap.testFiles` of `stryker.config.json` (alphabetical place) and `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` must pass. A command that may run longer than four minutes runs in the background.

## Working copies (word for word from the process)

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

## The orchestrator's decisions for this fix
1. **I-1 (the glow):** take way (a) of the finding: draw the glow's bands on the grid of the scene's pixels, as the frost is drawn (D-372, D-271), so that the one pixel style stays and **D-271 is not changed**. Where the scene's pixel must reach the stylesheet from TypeScript as for the frost, `scene-otulina.tsx` may carry what it needs (the mage's place); keep the element and the glow's role: a lasting effect around the mage while Otulina lasts, no flash, no picture of a pack. The styleguide's scene paragraph that slice 21 wrote records the smooth ellipse as within D-271: change that paragraph to the new look (the file `guidelines/styleguide-browser-view.md` is in your *Change* for this reason); and the comment of `scene-otulina.tsx` (M-a) and the sources of the glow's tokens (M-c: name the place each value was read from, as the rule "Every value with its source" gives; where no such place exists say it as that rule allows). The look changes, so read `.the-way/task-cycle/change/ui_check.md` and `walkthrough.md`, check the three checks of `.claude/skills/loop2-scene-art/SKILL.md` (scale, colour against the prop, what covers it) on the built game at 672 × 304 and 336 × 152 px with a composed state with Otulina (slice 8's and slice 17's reports and scripts stand beside `reports/`: `executor-17-*`), and put the screenshot shown to the human where `ui_check.md` says (the screenshots repository, branch `loop2/czary-maga`).
2. **M-d and M-e (the load at the trust boundary):** the load may refuse more than the guidelines ask ("Wolno odmówić więcej"). Add the refusals the findings describe — an Otulina of blows only for a character that bought „Druga skóra”, timed minutes up to the most its bought ranks of „Dłuższa otulina” give, a lost turn only in an encounter holding a „Zawierucha” turn of the character, a spell turn's damage — **only where no state the game itself writes could be refused (D-386, D-206)**: for each added check write the test with a state the game itself wrote (compose it with the game's own functions, not by hand) that loads, and the crafted case that is refused as shape; where a check would refuse a state the game can write, do not add it and say so in the report with the evidence. The file `src/browser/sim/saved-game.ts` is a trust boundary: your fix will be reviewed for crafted input.
3. **M-h, M-i, M-j, M-k:** add the tests the findings name (the state right after the third bite; „Druga skóra” bought with another branch; the shape of the Otulina the game writes with „Druga skóra”, saved and loaded by the game's own code; the tie of „Wyczuj” told apart from its reverse), each seen failing against the mutant the finding names and passing on the real code. A test of the simulation goes into the files the finding's place names (`tests/sim/combat-spells.test.mjs`, `tests/sim/otulina.test.mjs`, `tests/sim/sense-renew.test.mjs`, `tests/sim/saved-game-spells.test.mjs`) or a new file in `tests/sim/` (then in `tap.testFiles`).

## What you read
- The findings file and the review's report as above; the frozen task `.runs/task-cycles/czary-maga/task.md` (*To do* 3, 5, 6, 8, 10, 11 and the rows 5, 6, 11, 17, 18 of *Settlements to record*; read the passages you need), the spec `.runs/task-cycles/czary-maga/spec.md` only where a finding bears on it.
- Foundation entries, each whole (search the heading in `foundations/decisions.md`; never read the file whole): D-271, D-372, D-415, D-316, D-317, D-58, D-141, D-206, D-386, D-221, D-25; the invariants `save-version` and `browser-view-token-values`, `design-token-sources`, `design-token-contrast` in `foundations/invariants.md`.
- Guideline files, each whole: `guidelines/coding.md`, `guidelines/coding-simulation-module.md`, `guidelines/coding-saved-game.md`, `guidelines/coding-browser-module.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, `src/browser/AGENTS.md`.
- The code: `src/browser/view/scene-otulina.tsx`, `src/browser/view/scene.tsx` (the frost's drawing on the grid), `src/browser/run-screen.css` (the scene's rules), `src/browser/tokens.css`, `src/browser/sim/saved-game.ts`, `src/browser/sim/spells.ts`, `src/browser/sim/combat-spells.ts`, the tests named in the findings.

## What you return
As `SKILL.md` section 6 and `fix.md` give. Name any finding you could not resolve and why; a new Critical or Important finding of your own fix would count as one that remains.
