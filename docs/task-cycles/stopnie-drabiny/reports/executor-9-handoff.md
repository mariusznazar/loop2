# Handoff: the executor of Slice 9 of the task `stopnie-drabiny` (the price of Ucisk)

You are the executor of one slice of a planned change in a task cycle of the-way. The person who
requested the cycle has delegated intermediate choices to the orchestrator; nothing here is that
person's approval of an open question. If a value of the slice does not pass your own arithmetic,
say so in the report instead of fitting the code to it.

## Where and how

- Worktree: `the worktree's root` (branch `task/stopnie-drabiny`).
  Work from its root. Slice base: `5e6217f3`. The pinned the-way is `.the-way`.
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`); read it whole; your variant is
  "a slice, or the retry of a slice". Read a file it names only when the step that names it comes.
- Frozen task: `.runs/task-cycles/stopnie-drabiny/task.md`; plan: `.runs/task-cycles/stopnie-drabiny/plan.md`;
  no spec. Answers of the cycle's step 4: trust boundary no; irreversible operation no.
- Commit your work on the branch by path (`git add <file> ...`; never `git add -A`, `.` or `commit -a`);
  commit messages in English like the repository's.
- Your directory for working copies: `.runs/executor-9/`. Report: `.runs/task-cycles/stopnie-drabiny/reports/executor-9-report.md`
  (the report file is the input of the cycle's scripts; `task-cycle/remarks_check.py` reads it). It holds,
  as your method gives, your checks with command and exit code, **Unread material**, **Searches not found
  or unclear**, **Other places that state what changed**, and the own-work check.
- `cycle.md` and the other files of `.runs/task-cycles/stopnie-drabiny/` are not yours to read unless
  this handoff names them.
- Held back: the product's full gate (`npm test` with no file) is the orchestrator's; run only the
  focused checks of your slice. A held-back check does not hold back a walk of the running product
  where your slice asks for one.
- A full `progression` run takes 20-25 minutes (estimate) on this computer; no gate runs beside it, so
  it may use the default threads. Run it in the background and name its start, end and time in the
  report; a run you stop at 30 minutes is a check that did not run.

## Working copies (word for word)

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason.


## Current ranges of the foundation (the foundation step moved the log; these hold, not the plan's)

- D-379: `foundations/decisions.md:7983-8045`
- D-485 (new, written by the foundation step: a line of rungs has from one to three rungs): find it by its heading.


## Your slice (copied word for word from the plan)

### Slice 9 — the price of „Ucisk”, only where Slice 8 asks for it

- **Goal:** **p = 1**: Slice 8's report names the price 1, the only one the practice of 11 reaches (the first threshold of „Opatrywanie małych ran” is 10; 28 and 60 are out of reach), so the orchestrator makes this slice with p = 1. The orchestrator makes this slice only where Slice 8's report names a price p below 3 that the practice reaches, and writes p into this Goal before it dispatches it; otherwise it drops this slice and Slice 16 and records that. The price of the branch „Ucisk” in `src/browser/sim/data/skills.ts` becomes p, and only it (row 3: the price falls only as far as needed). The sentences of D-379 that name the price — "„Ucisk”, price 3." among the binding sentences and "„Ucisk” costing 3" in its *Verification* — say p, written through the project skill `the-way-record-decision`; the tests that hold the price or quote that sentence, `tests/sim/pressure.test.mjs` and `tests/sim/tending.test.mjs`, hold p and quote the new sentence. The row of `forestLairClub` on Las — matecznik in a `progression` run narrowed to `--maps forestLair` equals the row Slice 8 measured with the overlay of price p. The slice leaves failing `tests/view/character-skills.test.mjs`, which writes out „· cena 3”; Slice 16 makes it pass. Walk the price where the player reads it: the branch on the screen Postać and on the screen Wiedza. The report holds the price before and after, as its own item.
- **Change:** `src/browser/sim/data/skills.ts` · `tests/sim/pressure.test.mjs` · `tests/sim/tending.test.mjs` · `foundations/decisions.md`
- **Read:** `.runs/task-cycles/stopnie-drabiny/task.md:27-39` To do ·
  `.runs/task-cycles/stopnie-drabiny/task.md:59-67` Questions to settle, question 3 ·
  `.runs/task-cycles/stopnie-drabiny/task.md:122-131` Settlements to record ·
  `foundations/decisions.md:7968-8029` D-379 · Foundation entries row 3 ·
  `.the-way/task-cycle/skill/foundation_step.md` · `.the-way/elements/decisions/skill/SKILL.md` ·
  `.the-way/elements/decisions/skill/read.md` · `.the-way/elements/decisions/skill/decide_entry.md` ·
  `.the-way/elements/decisions/template.md` · `.the-way/elements/common/way_of_working.md` ·
  `.the-way/elements/common/rules.md` · `.the-way/elements/common/reaching_another_skill.md` · `guidelines/coding.md` ·
  `guidelines/coding-content-data.md` · `guidelines/testing.md` · `.claude/skills/loop2-balance/SKILL.md` ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** same — it writes a sentence of D-379 through the project skill of decisions and two tests that quote it (orchestrator, plan review)
- **Risk:** none
- **Checks:** `npm test -- tests/sim/pressure.test.mjs` · `npm test -- tests/sim/tending.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm run --silent balance -- progression --maps forestLair --out .runs/<your directory>/lair.md`
- **Depends on:** Slice 8

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Postać mierzona na Las — matecznik ma „Ucisk” z wprawy, którą dają programy wzorcowe map stojących przed nim w kolejności danych, a program wzorcowy Matecznika niesie opatrunki; gdy wprawy nie starcza, cena „Ucisku” spada tylko tyle, ile trzeba.

## Notes from the orchestrator

- Read each guideline file of your Read whole (use `offset` and `limit` until every line is read).
- p = 1, from Slice 8's report `.runs/task-cycles/stopnie-drabiny/reports/executor-8-report.md` (section "The practice at each price"):
  the maps before Las — matecznik pay 11 practice of „Opatrywanie małych ran”; at price 1 `forestLairClub` solves
  Las — matecznik in 81.2 % (the row Slice 8 measured with an overlay of the price 1 and the practice 11), at the prices
  2 and 3 in 54.8 % because the character does not hold „Ucisk”. Your measurement of `--maps forestLair` must give that row.
  The margin is thin (11 against the threshold 10); do not change a threshold of D-379, only the price.
- The sentence of D-379 and its *Verification* that name the price are written through the project skill of decisions, as
  `.the-way/task-cycle/skill/foundation_step.md` gives, which your Read names. D-379 is the decision whose binding
  sentence is changed; keep its other sentences. State what holds now, with no account of how it was reached.
- Your slice leaves failing `tests/view/character-skills.test.mjs` ("· cena 3"); Slice 16 makes it pass. Other tests failing by plan:
  `tests/view/map-lines.test.mjs`, `catalog-lines.test.mjs`, `map-catalog.test.mjs`, `end-window-lines.test.mjs`, `maps-screen.test.mjs`
  (Slices 12-15, 18).
- Your slice changes what a user sees (the price of a branch on the screens Postać and Wiedza): the walk runs the product as
  `.the-way/task-cycle/change/walkthrough.md` gives, with `.claude/skills/loop2-play/SKILL.md`. Held back is only the full gate.
- `rg` is not installed on this computer: use the Grep tool or `git grep`.
