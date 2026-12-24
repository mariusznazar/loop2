# Handoff — the return step

You are a stage agent of a the-way task cycle: the agent of the return step. Your questions go to the orchestrator.

- Worktree (work from its root): `the task worktree`, branch `task/zaklinanie`, head `d7a70219`. Every file path you edit or write starts with that root; `the main checkout` outside it is another checkout, which you only read, and you run no git command that changes it.
- Method: `.the-way/task-cycle/change/SKILL.md`, the return step, and `.the-way/task-cycle/skill/return_step.md`. Read both whole, and a file they name only when its step comes. A skill they name is read as a file, `.claude/skills/<name>/SKILL.md`.
- The change to compare: `6f6a61a55630a9040c569eef856aa2a69e2d89d0..d7a70219`. The frozen task, read whole: `.runs/task-cycles/zaklinanie/task.md`. The plan: `.runs/task-cycles/zaklinanie/plan.md` (its table *Foundation entries* lists the entries the change writes or changes).
- What the cycle already did: a fix of the review of the whole change brought the *Verification* of the entries to what the tests hold (commit d7a70219, `.runs/task-cycles/zaklinanie/reports/fix-whole-report.md`, `.runs/task-cycles/zaklinanie/reports/review-fix-whole-report.md`). Compare, do not take it on trust, and correct what still does not match.
- Slice 20, added in the cycle, ends the row „Teraz” of the phone layout with an ellipsis after two lines, by a decision of the day advisor, who answers this session's questions; compare it with the foundation as part of the change.
- `main` moved after the base (pull requests 255 and 257) and is merged in after your step, not by you.
- Run `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py`, and the changed test files where you change one. Before any test at least 5 GB of memory free, at most 2 test processes, never `npm test` whole; `tests/quality` and larger batches go through `python .runs/heavy/heavy.py -- <command>` in the background.
- Commit by explicit paths, messages in the repository's style; where nothing needs a change, commit nothing. Do not push.
- Report: `.runs/task-cycles/zaklinanie/reports/return-report.md`, naming the place each settlement it writes went to, with **Unread material**, **Searches not found or unclear** and the own-work check. That file is the input of the cycle's scripts, so write it. Return to me only the status, the commits, one line of checks and the path.
- Your directory for working copies: `.runs/return/`. Of the record directory, read only the files this handoff names.

## Choices of the cycle (word for word)

## Questions and autonomous choices

| ID | Question and source | Answer or choice | Evidence | Alternative rejected | Cost if wrong | Used by |
|---|---|---|---|---|---|---|
| H1 | Limits of this cycle, the human's arguments at start | own worktree and branch from newest origin/main, only reading in others; merge after task 11 and reconcile the conflicts; new decisions D-790 to D-809; saved-game version taken from main just before the merge; one full map measurement only after task 11 is pulled in and on the human's signal; before every test or build at least 5 GB free, at most 2 test processes, no full gate on this computer (CI on the request suffices); one browser at a time with at least 6 GB free, headless; questions go to the session `Pętla /doradca-dnia`, without stopping other work; strongest class opus | arguments of the entry point | — | — | every dispatch |
| P1 | planner: does D-128 get a sentence on the new kind of revealing event (crafting of any thing of a list) | no new sentence now; the return step compares it with the code | the settlements name D-121 and D-548 only, and D-128 lists kinds with „such as” | adding a sentence no settlement asks | low: one sentence added later | return step |
| H2 | message of the session `Pętla /doradca-dnia` (not the human's words), 02:30 | heavy commands (tests/quality, typecheck, build, `npm ci`, larger test batches) run in the background through the shared queue `.runs/heavy/heavy.py` of the main checkout; a single test file and a browser do not; agents are told | the message; the script read | running them directly | none | every later dispatch and the orchestrator |
| P2 | the plan's choices (its table *Choices*, 20 rows: the shape of the piece's enchantment, the module, the order of slices, the event `craftedAny`, the new programs' names and the key `enchanted`, and the rest) | accepted as written | `plan.md`, *Choices* | as its table gives | as its table gives | the slices |


## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| The enchantment is an optional key of the piece, `enchantment` with `kind` and `value`, absent on a piece with none. | A required key, null where there is none — every piece written out in some forty test files and in every document would change. | Low: the strict load knows one optional key more. |
| `value` holds the one number a branch can change; the 4 turns of the ember come from the data. | All numbers in the piece — the task shows the player one, and no branch changes the turns. | Low: a branch on the turns later adds a key and raises the version. |
| The version rises in the first slice, before any shape changes. | With the first change of the shape — the older document would have to be rebuilt from the history, and the orchestrator's second raise before the merge would touch more. | Low. |
| The skill and its branches stand in `src/browser/sim/data/enchanting.ts` as plain constants whose shape `skills.ts` checks where it includes them. | The new file importing the types of `skills.ts` — the two files would use each other. | Low. |
| One module `src/browser/sim/enchanting.ts` holds the putting of a power, its reading in a fight and in the body's step, and the silence of a map. | Two modules — the rule „which power acts now” would stand twice. | Low: about 200 lines. |
| No move of code ahead of a threshold: `skills.ts` 786 + 4, `program.ts` 758 + 15, `understanding.ts` 747 + 10 of 800 lines, `landUse` 178 + 10 of 200. | A move first — task 11 already moves a part of `skills.ts`, and a second move would conflict with it. | Medium: after the merge with task 11 `program.ts` or `understanding.ts` may pass 800, and the merge then moves a part out. |
| The flame waits in a field of the fight beside the pending reduction. | One more source of the pending reduction — the stronger one would replace the other, against Q11 a. | Low. |
| The record of a turn holds the power in an optional key `power` of the character's action. | The paragraph guessing it from the effects of the next turn — a flame leaves none. | Low. |
| The event of a list is a kind of its own, `craftedAny`, whose list is a property of the items' data. | An array of items at `crafted` — each new weapon would have to be written into the event too. | Low. |
| Weapons that can be enchanted get the mark `enchantable`; clothing goes by its standing property `clothing`. | Reading „a weapon kept piece by piece” in code — the targets of an action come from one property of the data (D-443). | Low. |
| The four actions act in slice 6 and become discoverable in slice 7, with the tree. | Both in one slice — 14 files. | Low: between the two no play reaches them. |
| The four actions borrow the icon of „Odnów” until slice 13. | The icons first — the credits come from the icons the data name, and a file no data name fails `icon-credits`. | Low: on the branch alone. |
| The calculation of fights comes right after the tree, before the words and the reference programs. | At the end — a number changed then would change tests of eight slices. | Low. |
| Tests that list the content by hand follow in slices 13 to 16, red until then, and slices 15 and 16 run their directories whole. | Each in the slice that breaks it — `data.test.mjs` alone is 43,000 tokens and would be read three times. | Medium: a fault may hide behind a red test for some slices. |
| The foundation check runs with `--skip-test-citations` until slice 16, which runs it whole. | Quotations repaired in the slice that writes the entry — entries come before any code, and one entry is quoted in up to twenty files. | Low. |
| A program names an enchantment beside its gear, by the key `enchanted` with the item and the power; `gear` stays a list of identifiers. | An object in the list `gear` — every reader of the list in the instrument would change. | Low. |
| The new programs are `forestLairFlameClub` and `slopeRidgeWarmTunic`. | A flag at the standing programs — the measurement would lose the comparison without the enchantment. | None. |
| Slice 4 writes tests of clothing and loot in the order of a minute with no citation; their sentence of D-71 is written after the merge only where task 11 left it out. | Leaving both to the merge — the task asks for the tests in either order of merging. | Low: a double test, one of which the merge drops. |
| A file an earlier slice creates stands in *Read* in words, without a measured size: two files, some 300 lines together. | Its path in backticks — the script leaves a slice unchecked where a path of *Read* does not exist yet. | Low: slices 3 to 18 read about 5,000 tokens more than the report of sizes says. |
| `guidelines/testing.md` and the styleguide are read by ranges: of the first the opening rules, in slices with more room also the part from „AI in tests”, and the slice's own line of the table of trust boundaries; of the second its roles and the sections of the screens touched. | Each file whole — the two together are 163,000 tokens, over the limit alone. | Medium: a slice may miss a rule; the review of the whole change reads both whole. |
| Slices 1, 4, 9, 11, 12, 13, 14, 15, 16 and 18 go to the cheaper class; the other eight name a reason for `same`. | `same` everywhere, as task 7 did — twice the cost for settled wording and lists. | Medium: a failed slice costs a second dispatch. |


## Working copies (word for word from the cycle's skill)

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."
