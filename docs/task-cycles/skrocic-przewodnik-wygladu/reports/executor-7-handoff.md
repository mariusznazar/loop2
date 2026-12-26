# Handoff — executor of slice 7

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 7 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 61261b2b45cdd531774a51793e8c54cd9ac6174a. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-7/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-7-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-27 5335-5411 · D-39 5427-5445 · D-40 5446-5472 · D-44 5524-5544 · D-47 5575-5589 · D-130 6442-6461 · D-149 6679-6693 · D-243 10989-11052 · D-246 11113-11236 · D-265 4706-4753 · D-274 5846-5872 · D-275 5873-5920 · D-276 5921-5939 · D-277 5940-5958 · D-279 5959-5974 · D-280 4845-4942 · D-281 4943-4988 · D-287 12840-12921 · D-288 11406-11469 · D-304 11670-11685 · D-311 12922-13048 · D-329 12457-12481 · D-330 12482-12500 · D-331 12501-12519 · D-396 5975-5995 · D-416 5180-5204 · D-447 5261-5296 · D-499 5996-6014 · D-500 6015-6029 · D-501 6030-6048 · D-510 11775-11789 · D-513 9002-9014

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 7 — buttons, lines at a text, bars, typed names and focus

- **Goal:** The rules „Main button, secondary action and tab”, „A line at a text takes the colour of that text”, „Bars of the game”, „A name typed by the player breaks in its row”, „Focus does not fall to the page” and „The menu bar stays in sight when the screen of a map run opens” hold only what stands nowhere else. A size that no decision binds and no test asserts stays.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1168-1415` Main button, secondary action and tab to The menu bar stays in sight when the screen of a map run opens ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:5335-5410` D-27 ·
  `foundations/decisions.md:5427-5444` D-39 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5575-5588` D-47 ·
  `foundations/decisions.md:6426-6444` D-130 ·
  `foundations/decisions.md:6663-6676` D-149 ·
  `foundations/decisions.md:10973-11035` D-243 ·
  `foundations/decisions.md:11097-11219` D-246 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5846-5871` D-274 ·
  `foundations/decisions.md:5873-5919` D-275 ·
  `foundations/decisions.md:5921-5938` D-276 ·
  `foundations/decisions.md:5940-5957` D-277 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:4845-4941` D-280 ·
  `foundations/decisions.md:4943-4987` D-281 ·
  `foundations/decisions.md:12824-12904` D-287 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11654-11668` D-304 ·
  `foundations/decisions.md:12906-13031` D-311 ·
  `foundations/decisions.md:12441-12464` D-329 ·
  `foundations/decisions.md:12466-12483` D-330 ·
  `foundations/decisions.md:12485-12502` D-331 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:5180-5203` D-416 ·
  `foundations/decisions.md:5261-5295` D-447 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6015-6028` D-500 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:11759-11772` D-510 ·
  `foundations/decisions.md:8986-8997` D-513
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 6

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
