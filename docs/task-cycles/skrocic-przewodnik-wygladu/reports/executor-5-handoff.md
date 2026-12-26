# Handoff — executor of slice 5

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 5 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: fdcb726de84e2170fc078f0a91b4147847584d5a. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-5/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-5-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-28 482-496 · D-38 5412-5426 · D-39 5427-5445 · D-40 5446-5472 · D-41 5473-5487 · D-42 5488-5508 · D-43 5509-5523 · D-46 5560-5574 · D-47 5575-5589 · D-48 5590-5604 · D-265 4706-4753 · D-272 5739-5830 · D-282 4989-5027 · D-322 14473-14532 · D-349 13369-13445 · D-389 12562-12628 · D-396 5975-5995 · D-408 5152-5166 · D-415 14630-14650 · D-421 5205-5221 · D-445 5222-5241 · D-446 5242-5260 · D-550 461-477 · D-551 14670-14688 · D-552 14689-14705 · D-553 14706-14720 · D-554 1293-1307 · D-555 14721-14733 · D-600 6130-6148 · D-710 14800-14818 · D-834 14958-14974

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 5 — tokens, focus, sources of values and stylesheets

- **Goal:** The rules „No value in place of a design token”, „Visible focus”, „A fault of one screen is fixed in its component”, „Every value with its source” and „A stylesheet of its own for each screen and each shared part” hold only what stands nowhere else. The lists of the files where the times and the geometry of the scene stand are the plainest state of the code here; that a kind of value is free of the rule of tokens is a requirement and stays unless a decision binds it. „Every value with its source” keeps the source of values settled for the product, as the template asks. `src/browser/AGENTS.md` and `src/browser/tokens.css` point at two of these rules by name.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:105-227` No value in place of a design token, Visible focus ·
  `guidelines/styleguide-browser-view.md:707-806` A fault of one screen is fixed in its component, Every value with its source ·
  `guidelines/styleguide-browser-view.md:915-969` A stylesheet of its own for each screen and each shared part ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:482-495` D-28 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5473-5486` D-41 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5509-5522` D-43 ·
  `foundations/decisions.md:5560-5573` D-46 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:5590-5603` D-48 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5739-5829` D-272 ·
  `foundations/decisions.md:4989-5026` D-282 ·
  `foundations/decisions.md:14457-14515` D-322 ·
  `foundations/decisions.md:13353-13428` D-349 ·
  `foundations/decisions.md:12546-12611` D-389 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:5152-5165` D-408 ·
  `foundations/decisions.md:14614-14633` D-415 ·
  `foundations/decisions.md:5205-5220` D-421 ·
  `foundations/decisions.md:5222-5240` D-445 ·
  `foundations/decisions.md:5242-5259` D-446 ·
  `foundations/decisions.md:461-476` D-550 ·
  `foundations/decisions.md:14654-14671` D-551 ·
  `foundations/decisions.md:14673-14688` D-552 ·
  `foundations/decisions.md:14690-14703` D-553 ·
  `foundations/decisions.md:1293-1306` D-554 ·
  `foundations/decisions.md:14705-14716` D-555 ·
  `foundations/decisions.md:6130-6147` D-600 ·
  `foundations/decisions.md:14784-14801` D-710 ·
  `foundations/decisions.md:14942-14957` D-834 ·
  `src/browser/AGENTS.md` ·
  `foundations/invariants.md:477-515` browser-view-token-values, browser-view-focus-outline, design-token-contrast, design-token-sources
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 4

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
