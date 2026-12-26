# Handoff — correction after the human's remarks

You make the one correction of a task cycle of the-way after its request opened. Your questions go to me (the orchestrator), never to a human.

- Worktree (work from its root, and give every Edit and Write call a path inside it): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a correction for the human's remarks".
- Remarks: `reports/correction-1-remarks.md` (in `.runs/task-cycles/skrocic-przewodnik-wygladu/`). They bind. No further round follows this one.
- Head: 35ff6de606086b85eb80b353a98c12c4e86fea43. Frozen task: `task.md` in the record directory (To do item 4, lines 34-39, is the criterion of removal).
- Point 1 of the remarks, the check, is done: four checkers compared all 466 removed entries; their reports are `reports/check-1-report.md` to `check-4-report.md`. Your part: every one of the 18 lacking entries they name (13, 71, 84; 132, 208, 214; 238, 247, 290, 308, 323, 346; 364, 396, 440, 443, 454, 457) comes back to the guideline in its rule, with every requirement, case and reason the report finds missing; their proposed wording is a proposal, which you check against the base sentence (`git show 238c6ce5:guidelines/styleguide-browser-view.md`) and the file. Length is no aim (limit of D-931: 170 000). The guideline file is in Polish. Mark each of the 18 in `reports/removed-sentences.md` as brought back.
- Point 2, the six flaws, each fixed here:
  1. `guidelines/styleguide-browser-view.md`, rule "Program editor and the editing of a rule": add D-180 to *Decision*, and name it in the entry of the removed list on the arrows.
  2. D-932 in `foundations/decisions.md`: *Based on* reads `none` though the entry rests partly on Prettier aligning Markdown tables by default. Give the source: an environment fact written by `.the-way/elements/environment-facts/skill/SKILL.md`, or the source the decisions template asks for.
  3. `tests/view/shared-controls.test.mjs` about line 918: the comment cites only an earlier task's record; `guidelines/testing.md` (about line 104) says what a comment may cite.
  4. `src/browser/view/rule-row.tsx:151`: the comment names a styleguide rule "The marked words" that does not exist. Only the comment changes.
  5. `guidelines/styleguide-browser-view.md`, the list of the drawings page: its last item ends with "bez rysunku;" and nothing follows.
  6. `tests/invariants/test_design_token_contrast.py`: its pairs lack `text-secondary` on `text-disabled` at 3:1, which the invariant `design-token-contrast` states. Add the pair. If the test then fails, change no colour: keep the pair out of the commit only if the gate would turn red, and report the failure with the measured ratio.
- Also from checker 4, outside the removals: the styleguide calls the resource groups of „Co daje” group headings, with no bar, while `tests/view/map-catalog.test.mjs:606` asserts the look of a section heading. Change nothing for it; name it in your report under **Defects left uncorrected**.
- In `src/` only comments change.
- Your directory for working copies: `.runs/correction/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/correction-report.md`, written as a file: it is an input of the cycle's scripts. Give in it, for each of the 18 entries, the words that came back. Do not read `cycle.md`.
- Git: add by path; commit messages in English in the repository's form, ending with `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`. No push.
- Checks: `python -B .the-way/elements/common/foundation_check.py`, `python -B .the-way/instruction-files/check_instructions.py`; tests in the background through `python .runs/heavy/heavy.py -- npm test -- <file>`, at least 5 GB of memory free, at most 2 test processes: `tests/quality/test_guideline_tables.py`, `tests/quality/test_styleguide_length.py`, `tests/invariants/test_design_token_contrast.py`, `tests/view/shared-controls.test.mjs`; Prettier on the changed `.mjs` and `.tsx` files with `--check --no-config --no-editorconfig --ignore-path .gitignore`. No full gate, no browser: nothing a user sees changes.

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
