# Handoff — executor of slice 18

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `c9b663d4`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-18-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-18/`. Other files of the record directory are not yours to read.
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

### Slice 18 — two reference programs go with an enchanted thing, and their stock holds the fang

- **Goal:** `tests/sim/reference-programs.mjs` gains two programs, written once and never tuned to a result: `forestLairFlameClub`, for `forestLair`, the rules, the list „Zabierz” and the needs of `forestLairClub` with its club enchanted by flame; and `slopeRidgeWarmTunic`, for `slopeRidge`, those of `slopeRidgeTunic` with its leather tunic enchanted by warmth and without the branch `secondSkin`, so with `strongerSpark` alone, since with it Otulina does not pass with time and the warmth would add nothing. Each names its enchantment by the key `enchanted` that slice 17 brought to `REFERENCE_PROGRAM_NEEDS` (`{ club: "flame" }`, `{ leatherTunic: "warmth" }`), and has its line in `REFERENCE_PROGRAMS` and `REFERENCE_PROGRAM_MAPS`. The two programs of the clearcuts change in one thing: `forestClearcutMaker` and `forestClearcut2Bandages` bring 1 „kieł wilka” out beside what they bring, and the one rule of the group „Łup” in `clearcutMakerGroups` reads „Mam co najmniej 2 — kieł wilka → Wyrzuć — kieł wilka” in place of „Zawsze → Wyrzuć — kieł wilka”; their comments say so. No other standing program changes. Then the slice shows, with focused runs of the instrument — one map and one program at a time, never the full `progression`, with at least 5 GB of memory free —, that the stock brings the fang with the rest: for `forestLairFlameClub` from Zbocze II, to which Las — wyręb II gives the bandages, and for `slopeRidgeWarmTunic` from the clearcut that gives its hides; and that both things are worn enchanted. The commands, the seeds and the output stand in the report. `progression` narrowed by `--maps` still goes through every map before the one named, so each run takes few seeds, such as `--seeds 1-10`, and `--jobs 2`; where even that is long, a script in the directory the handoff names, removed after, calls the functions of `balance/stock.mjs` for the one map and its supplier. Where a stock lacks the fang, the slice changes no third program and no number: it reports what the stock held and stops, since the task asks to know this before the full measurement. The share of solved runs with and without the enchantment comes from the full measurement after the merge of task 11, not from this slice. The failing test first: the needs and the maps of the two programs, where a test of the balance part holds them.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/balance/progression-character.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-balance-instrument.md` · `.claude/skills/loop2-balance/SKILL.md` · `.runs/task-cycles/zaklinanie/task.md:92-97` To do, point 8 · `.runs/task-cycles/zaklinanie/task.md:241-265` Context, the fangs · Foundation entries, row 5 · `foundations/decisions.md:14487-14502` D-427 · `foundations/decisions.md:6763-6782` D-438 · `foundations/decisions.md:14560-14596` D-477 · `foundations/invariants.md:1487-1495` instrument-game-agreement · `balance/character.mjs` · `balance/craftwork.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/balance/progression-character.test.mjs` · `npm test -- tests/balance/progression-feed.test.mjs` · `npm test -- tests/sim/acceptance.test.mjs` · the focused runs of the stock for the two programs, their commands in the report · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 17 · Foundation entries, row 5

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 8 — Przyrząd balansu zaklina wyrób, który nazywa program wzorcowy, jak mag na pierwszym poziomie, bez gałęzi, i zużywa na to kieł z zapasu. Wybór człowieka. — D-794, D-477

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 5 — 5. D-794: the balance instrument enchants the thing a reference program names, and uses up a fang of the stock — D-794

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-427: `foundations/decisions.md:14545-14561`
- D-438: `foundations/decisions.md:6769-6789`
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
