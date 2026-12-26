# Handoff — executor of slice 2

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 2 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 2a55bdc37c2caf212fc9d3426bd0bb0d6af3829e. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-2/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-2-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-27 5335-5411 · D-38 5412-5426 · D-39 5427-5445 · D-40 5446-5472 · D-42 5488-5508 · D-43 5509-5523 · D-44 5524-5544 · D-47 5575-5589 · D-97 3275-3304 · D-130 6442-6461 · D-173 10424-10459 · D-180 10584-10609 · D-222 3734-3810 · D-246 11113-11236 · D-265 4706-4753 · D-274 5846-5872 · D-275 5873-5920 · D-276 5921-5939 · D-279 5959-5974 · D-285 5028-5083 · D-287 12840-12921 · D-288 11406-11469 · D-296 11573-11587 · D-311 12922-13048 · D-323 5101-5119 · D-329 12457-12481 · D-402 4566-4586 · D-411 5167-5179 · D-439 15200-15238 · D-447 5261-5296 · D-486 12299-12317 · D-500 6015-6029 · D-501 6030-6048 · D-502 12629-12650 · D-507 6049-6065 · D-514 6081-6093 · D-516 11790-11813 · D-544 4587-4604

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 2 — „States of shared controls”, from the list of states to the checkbox

- **Goal:** The first part of the rule „States of shared controls”, lines 331 to 580 at the plan's base, from its fields to the entry of the checkbox, holds only what stands nowhere else or departs from the list of states. The four fields of the rule belong to this slice. An entry of a control whose departure can be seen only in code keeps its path and its reason; an entry that says only that a state does not apply may go whole where the kitchen-sink page shows that reason.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice creates. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:331-580` States of shared controls, to the checkbox ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5335-5410` D-27 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:3275-3303` D-97 ·
  `foundations/decisions.md:6426-6444` D-130 ·
  `foundations/decisions.md:10408-10442` D-173 ·
  `foundations/decisions.md:10568-10592` D-180 ·
  `foundations/decisions.md:3734-3809` D-222 ·
  `foundations/decisions.md:11097-11219` D-246 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:5028-5082` D-285 ·
  `foundations/decisions.md:12824-12904` D-287 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11557-11570` D-296 ·
  `foundations/decisions.md:12906-13031` D-311 ·
  `foundations/decisions.md:5101-5118` D-323 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:4566-4585` D-402 ·
  `foundations/decisions.md:5167-5178` D-411 ·
  `foundations/decisions.md:15184-15221` D-439 ·
  `foundations/decisions.md:5261-5295` D-447 ·
  `foundations/decisions.md:12283-12300` D-486 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:12613-12633` D-502 ·
  `foundations/decisions.md:6049-6064` D-507 ·
  `foundations/decisions.md:6081-6092` D-514 ·
  `foundations/decisions.md:11774-11796` D-516 ·
  `foundations/decisions.md:4587-4603` D-544 ·
  `src/browser/kitchen-sink/sample-parts.tsx` ·
  `src/browser/kitchen-sink/run-control-samples.tsx` ·
  `foundations/invariants.md:517-525` application-build-kitchen-sink
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 1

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
