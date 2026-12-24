# Handoff — executor of slice 17

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `6de8dbb7`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-17-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-17/`. Other files of the record directory are not yours to read.
- Read each decision and guideline your *Read* names before you write code, in pieces where a tool cuts the output.
- Every file path you edit or write starts with `the task worktree`; `the main checkout` outside it is another checkout, which you only read, and you run no git command that changes it.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- `npm run build` and `npm run typecheck` run directly once at least 5 GB is free. Heavy commands (`tests/quality`, `npm ci`, Stryker, larger batches of test files) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 17 — the balance instrument enchants the thing a reference program names

- **Goal:** An entry of `REFERENCE_PROGRAM_NEEDS` may hold, beside `branches` and `gear`, a list by item `enchanted`, such as `{ club: "flame" }` or `{ leatherTunic: "warmth" }`: the item is one of its `gear`, the power one that a mage at the first level can put into it, `flame` in a weapon or `warmth` in clothing; `checkNeeds` in `balance/character.mjs` refuses any other, an item outside `gear` included, before anything is measured (Choices: „A program names an enchantment beside its gear”). The instrument enchants the piece it made from the stock, like a mage at the first level: the base numbers of the game's data, no branch, no chance, through the function of `src/browser/sim/enchanting.ts` that gives a piece its power, not a copy of its rule. Each enchantment uses up 1 „kieł wilka” of the stock, so the list the stock brings out holds one more fang for each, beside the ingredients of the things, and a fang the recipe of the thing asks (the fang knife) counts apart. Without a fang in the stock there is no enchantment and the program goes with the same piece unenchanted; nature energy is no stock. On the maps where the craftsman's things do not stand yet, the enchantment and its fang leave with the thing. The report of `progression` lists what of the stock was not gathered in full as today, the fang included, and shows which thing was worn enchanted. No reference program names an enchantment yet: slice 18 adds two; so the measured result of every standing program stays as it was, and a test shows it on one. The failing tests first, in `tests/balance/craftwork.test.mjs` and `tests/balance/progression-character.test.mjs`, with a needs entry given to the function: the club from the stock with a fang, without one, and the wrong entries. Both copies of the balance skill tell the new key in „What a reference program names”, word for word alike, and the lists of decisions whose change needs a full measurement — in both copies and in `AGENTS.md` — gain D-793, the entry on the prices of the enchanting branches (Foundation entries, row 4).
- **Change:** `balance/craftwork.mjs` · `balance/character.mjs` · `balance/progression.mjs` · `tests/balance/craftwork.test.mjs` · `tests/balance/progression-character.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `AGENTS.md`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `.runs/task-cycles/zaklinanie/task.md:92-97` To do, point 8 · Foundation entries, rows 4, 5 and 27 · `foundations/decisions.md:6763-6782` D-438 · `foundations/decisions.md:15144-15155` D-472 · `foundations/decisions.md:14560-14596` D-477 · `foundations/invariants.md:1487-1495` instrument-game-agreement · `foundations/invariants.md:1507-1515` balance-instrument-repeatability · `foundations/invariants.md:1497-1505` balance-instrument-file-writes · the whole file src/browser/sim/enchanting.ts (slice 3 makes it, so its size is not measured here) · the whole file src/browser/sim/data/enchanting.ts (slice 2 makes it, so its size is not measured here) · `balance/stock.mjs` · `tests/sim/reference-programs.mjs:1535-1584` REFERENCE_PROGRAM_NEEDS
- **Model:** same — the stock, the making and the wearing of one thing meet in three files of the instrument
- **Risk:** none
- **Checks:** `npm test -- tests/balance/craftwork.test.mjs` · `npm test -- tests/balance/progression-character.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/balance/progression.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` · `python -B .the-way/instruction-files/check_instructions.py` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 16 · Foundation entries, rows 4, 5 and 27

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Przyrząd balansu zaklina wyrób, który nazywa program wzorcowy, jak mag na pierwszym poziomie, bez gałęzi, i zużywa na to kieł z zapasu. Wybór człowieka. — D-794, D-477
- Settlements to record, row 13 — Drzewo „Zaklinanie przedmiotów”: progi, rzędy, ceny i skutki z punktu 5 *To do*. — D-793, D-495, D-496, D-497, D-379

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — 4. D-793: what the enchanting branches other than „Tańsze zaklinanie” give, and at what prices, on the model of D-498 — D-793
- Foundation entries, row 5 — 5. D-794: the balance instrument enchants the thing a reference program names, and uses up a fang of the stock — D-794
- Foundation entries, row 27 — 27. D-477: a short reference to D-794 (585 of 600 words stand) — D-477

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-793: `foundations/decisions.md:8960-8976`
- D-438: `foundations/decisions.md:6769-6789`
- D-472: `foundations/decisions.md:15229-15241`
- D-477: `foundations/decisions.md:14618-14657`

- Run no full `progression` measurement: the human allows one, later, after another task is merged into this branch, and the orchestrator runs it. Focused runs of the instrument only, as your *Checks* name them.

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
