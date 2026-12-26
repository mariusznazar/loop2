# Handoff — executor of slice 3

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 3 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 2eaa69367934d351d273145534c3536392fa5dfb. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-3/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-3-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-40 5446-5472 · D-42 5488-5508 · D-43 5509-5523 · D-44 5524-5544 · D-45 5545-5559 · D-47 5575-5589 · D-217 7285-7315 · D-274 5846-5872 · D-275 5873-5920 · D-288 11406-11469 · D-289 11846-11917 · D-291 11961-11994 · D-329 12457-12481 · D-337 13225-13336 · D-396 5975-5995 · D-450 13559-13640 · D-461 15515-15537 · D-482 15985-16005 · D-486 12299-12317 · D-499 5996-6014 · D-501 6030-6048 · D-503 12651-12681 · D-505 12697-12709 · D-509 13641-13683 · D-535 6094-6108

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 3 — „States of shared controls”, from the select list to the end

- **Goal:** The rest of the rule „States of shared controls”, from the entry of the select list to its closing paragraph (lines 581 to 706 at the plan's base), holds only what stands nowhere else or departs from the list of states. An entry of a control whose departure can be seen only in code keeps its path and its reason; an entry that says only that a state does not apply may go whole where the kitchen-sink page shows that reason. The closing paragraph is brought in line with both halves of the rule: a control stands there with its path and reason where it departs from the list in more than a state that does not apply, and the reason of such a state may stand on the page alone.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
  Slice 2 removed whole entries of controls whose departure from the list stands in a binding sentence of a decision or in a test (the plain, destructive and selected button, the button in `positive`, the dashed button, the switch of a setting, the badge of an item), so the closing paragraph is written so that it stays true of them: it asks for path and reason only for a departure that no such place states.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:331-706` States of shared controls ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:7269-7298` D-217 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11830-11900` D-289 ·
  `foundations/decisions.md:11945-11977` D-291 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:13209-13319` D-337 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:13543-13623` D-450 ·
  `foundations/decisions.md:15499-15520` D-461 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:12283-12300` D-486 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:12635-12664` D-503 ·
  `foundations/decisions.md:12681-12692` D-505 ·
  `foundations/decisions.md:13625-13666` D-509 ·
  `foundations/decisions.md:6094-6107` D-535 ·
  `src/browser/kitchen-sink/tile-kind-samples.tsx` ·
  `src/browser/kitchen-sink/pick-samples.tsx` ·
  `src/browser/kitchen-sink/tutorial-samples.tsx` ·
  `src/browser/kitchen-sink/sample-parts.tsx` ·
  `foundations/invariants.md:487-495` browser-view-focus-outline
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 2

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
