# Handoff — executor of slice 9

You execute one slice of a task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator: your questions go to me, never to a human.

- Worktree (work from its root): the task's worktree
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice". Read it whole; a file it names only when its step comes.
- Stage and boundary: make slice 9 below, commit it on the current branch, stop. No other slice, no push.
- Base of the slice: 8727d11273071fdd3216c31c5358c8248bdd34d6. Frozen task: `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md` (read the passages your Read names). Plan: `.runs/task-cycles/skrocic-przewodnik-wygladu/plan.md` (your section is copied below; do not read the rest unless it sends you there). No spec.
- Trust boundary: no. Operation that cannot be undone: no. No slice of this plan changes what a user sees: walk nothing and start no browser.
- Your directory for working copies: `.runs/executor-9/`
- Report: `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/executor-9-report.md`. It is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. Do not read `cycle.md` or other agents' handoffs and reports (the list of removed sentences, where your section names it, is yours to search and extend).
- Dependencies are installed (`npm ci` done).
- Git: add files by path, never `git add -A`; commit message in English, in the form of the repository's commits (type, gitmoji code, subject), ending with a line `Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>`.

## Limits on running checks

- Before every test run, at least 5 GB of memory must be free.
- At most 2 test processes at once.
- Tests under `tests/quality` and larger packs always run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`.
- No full gate on this computer.

## Current ranges in `foundations/decisions.md`

These hold now and replace the ranges of the copied section where they differ: D-04 59-200 · D-38 5412-5426 · D-40 5446-5472 · D-42 5488-5508 · D-44 5524-5544 · D-45 5545-5559 · D-93 9973-10029 · D-265 4706-4753 · D-279 5959-5974 · D-286 5084-5100 · D-288 11406-11469 · D-293 11487-11518 · D-295 11547-11572 · D-301 11643-11656 · D-302 12017-12033 · D-303 11657-11669 · D-305 11686-11756 · D-308 12077-12157 · D-396 5975-5995 · D-482 15985-16005 · D-491 10179-10210 · D-499 5996-6014 · D-501 6030-6048 · D-516 11790-11813 · D-525 16105-16117 · D-529 16161-16177 · D-536 16193-16214 · D-547 10211-10227 · D-811 11814-11841

Ranges of `guidelines/styleguide-browser-view.md` in the section are those of the plan's base 238c6ce5; earlier slices moved lines, so find your rules by their headings.

## Your section of the plan, word for word

### Slice 9 — program editor, hints of the tutorial, style of the figures and the examples

- **Goal:** The rules „Program editor and the editing of a rule”, „Hints of the tutorial” and „The style of the mage and of the wolf”, the sections before the table of Roles and the sections „Examples” and „Where in code” hold only what stands nowhere else. Little is expected here: most of it stands in the styleguide alone and stays. The skill `loop2-scene-art`, in both copies, sends the author of a drawing to „The style of the mage and of the wolf” for the style, so the proportions, outlines, shades and palettes stay. The examples „Mockups” and „Plan of a user-interface change” stay, as D-38 requires.
  A sentence is removed only when it stands elsewhere: in a binding sentence of a decision (the paragraphs before the entry's first field, never its *Verification*, *Rationale* or *Rejected*), in the sentence of an invariant, in another rule of the styleguide, or in an assertion of a test of `npm test` that fails when someone breaks the sentence; that place must cover at least the same cases, so a rule in the section of one screen does not stand for a sentence about all screens. For the mere reason that a state does not apply to a control the kitchen-sink page is enough (D-45). A sentence that only lists the state of the code goes too, unless a change of the code against it would be a fault. Code, a stylesheet and a comment are no place. A sentence with no place found stays; it may be written shorter where every requirement, every case and the reason are kept (WAY-312). *Good* and *Bad* lines are held to the same criteria. A binding sentence of a decision this section's *Read* does not give may still be the place: search the log, read that entry whole and name it in the report as a reach.
  The headings of all rules stay word for word, every rule keeps its four fields, and *Decision* and *Invariant* keep their values, since the identifiers lead the reader to the sentences that left. Before a removal search the words of the sentence and the name of the rule in `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/` and `.agents/skills/`: where something points at that sentence of the styleguide as its source, the sentence stays. The sections whose heading begins with "The screen " or "The list of accounts" do not change.
  Every removed sentence goes, quoted word for word, with its rule and its place (identifier, rule heading, or test file with the name of the case, or "state of the code"), into the list `.runs/task-cycles/skrocic-przewodnik-wygladu/reports/removed-sentences.md`, kept outside git, which this slice continues. The list is searched, not read whole. A sentence of the styleguide that it names as the place of a removed one is not removed, and is shortened only with its cases kept. The report says the length of the whole file and of the general rules, in Unicode characters, before and after the slice; 110 000 characters of general rules is only a direction, never a ground for a removal.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-11` header and When to read ·
  `guidelines/styleguide-browser-view.md:1595-1728` Program editor and the editing of a rule, Hints of the tutorial, The style of the mage and of the wolf ·
  `guidelines/styleguide-browser-view.md:1969-1993` Examples, Where in code ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:34-39` item 4 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:49-51` item 8 of To do ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:53-57` Acceptance criteria ·
  `.runs/task-cycles/skrocic-przewodnik-wygladu/task.md:66-71` the question on which sentence may be removed ·
  `.the-way/product-guidelines/template.md` ·
  `.the-way/product-guidelines/styleguide/template.md` ·
  `.the-way/foundations/decisions.md:10479-10534` WAY-312 ·
  `foundations/part_map.md:144-161` agent-workflow ·
  `foundations/decisions.md:59-199` D-04 ·
  `foundations/decisions.md:5412-5425` D-38 ·
  `foundations/decisions.md:5446-5471` D-40 ·
  `foundations/decisions.md:5488-5507` D-42 ·
  `foundations/decisions.md:5524-5543` D-44 ·
  `foundations/decisions.md:5545-5558` D-45 ·
  `foundations/decisions.md:9957-10012` D-93 ·
  `foundations/decisions.md:4706-4752` D-265 ·
  `foundations/decisions.md:5959-5973` D-279 ·
  `foundations/decisions.md:5084-5099` D-286 ·
  `foundations/decisions.md:11390-11452` D-288 ·
  `foundations/decisions.md:11471-11501` D-293 ·
  `foundations/decisions.md:11531-11555` D-295 ·
  `foundations/decisions.md:11627-11639` D-301 ·
  `foundations/decisions.md:12001-12016` D-302 ·
  `foundations/decisions.md:11641-11652` D-303 ·
  `foundations/decisions.md:11670-11739` D-305 ·
  `foundations/decisions.md:12061-12140` D-308 ·
  `foundations/decisions.md:5975-5994` D-396 ·
  `foundations/decisions.md:15969-15988` D-482 ·
  `foundations/decisions.md:10163-10193` D-491 ·
  `foundations/decisions.md:5996-6013` D-499 ·
  `foundations/decisions.md:6030-6047` D-501 ·
  `foundations/decisions.md:11774-11796` D-516 ·
  `foundations/decisions.md:16089-16100` D-525 ·
  `foundations/decisions.md:16145-16160` D-529 ·
  `foundations/decisions.md:16177-16197` D-536 ·
  `foundations/decisions.md:10195-10210` D-547 ·
  `foundations/decisions.md:11798-11824` D-811 ·
  `.claude/skills/loop2-scene-art/SKILL.md:1-108` the opening and The order of steps
- **Model:** same — each removal is a judgement whether another text covers every case of a sentence, and a wrong one drops a requirement that no test guards
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py`, in the background, with at least 5 GB of memory free and at most 2 test processes at once · `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read whole (against the slice's base once committed): each removed line answered by an entry of the list or by a shorter sentence, no `### ` line removed or changed, no hunk outside the sections of this slice
- **Depends on:** Slice 8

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
