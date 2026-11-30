# Handoff — the executor of slice 15 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 15** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `64d0f13cb419b10689c751a1b905866b0c58ef7d`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-15-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-15/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 15 — the record of an encounter names the spells

- **Goal:** (Added by the orchestrator after slice 24's report: this slice also repairs `tests/view/chronicle.test.mjs`, three cases about the first chill that fail since slice 1's data — the first chill now reveals „Otul” with its tree — by minimal edits, the cause lying in row 15 of the task; the file stands in this slice's *Change* and its *Checks* hold it as failing on the base and passing after. Slice 24 stores the order of a turn in the record (`characterFirst` on the result, a null creature part in the last exchange of a beaten or fled encounter with it): the words of the record follow that order, creature first only where the character is not first.) `src/browser/view/combat-line.ts` writes the turns of the spells of combat and the new result in the words of *To do* 5 and Q8 point 1: „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24”, the creature's lost turn „Wilk zbiera się z ziemi”, the end after „Podmuch” „Wilk odleciał — starcie przerwane.”, another creature with its own name as in the sentences of today, the actions in the order the turns give them (D-147). A new test `tests/view/combat-line-spells.test.mjs` holds them; the chronicle and the end-of-run window take the paragraph as they do today.
- **Change:** `src/browser/view/combat-line.ts` · `tests/view/combat-line-spells.test.mjs` · `tests/view/chronicle.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:32-32` To do · `.runs/task-cycles/czary-maga/task.md:133-135` Questions to settle · `foundations/decisions.md:7212-7245` D-147 · the plan's Foundation entries D-146 and D-140 · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/view/combat-line-spells.test.mjs` written first and failing · `node scripts/test-node-file.mjs tests/view/combat-line.test.mjs` · `node scripts/test-node-file.mjs tests/view/chronicle.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 14

Rows of the task's *Settlements to record* that the section above names:
- row 15 — „Otul” odsłania pierwsze wychłodzenie, „Wyczuj — {rzecz}” pierwsza ukończona eksploracja, „Iskra” i „Podmuch” pierwsza napaść wilka, „Odnów — {rzecz}” pierwszy wytworzony tłuk, a „Zawierucha” wchodzi razem ze swoim drzewem. — D-121 and D-143


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:32-32` To do

```text
5. „Podmuch” i „Zawierucha” (pytanie Q2, punkty 4 i 5): „Podmuch” to czynność walki bez celu, która kończy starcie bez pokonanego stworzenia, a po takiej ucieczce następna napaść może przyjść już po połowie karencji mapy (D-142, D-146); „Zawierucha” to czynność walki, którą otwiera gałąź Podmuchu: stworzenie traci dwie najbliższe tury, a starcie trwa (D-140). Stracone tury to dwie najbliższe czynności stworzenia, których jeszcze nie było po rzuceniu czaru — z „Rozbłyskiem”, przy którym postać działa w turze pierwsza, także czynność stworzenia z tej samej tury; każda stracona tura liczy się do limitu tur starcia (D-146). Zawierucha rzucona, gdy stracone tury jeszcze czekają, ustawia je znowu na dwie i nie dodaje do nich, jak odskok odświeża zmniejszenie (D-144: „Another dodge refreshes that reduction”). Po ucieczce Podmuchem napaść może przyjść w minucie, w której od końca tego starcia minęło więcej niż pół karencji mapy — to samo ostre porównanie co przy pełnej karencji (D-142; `src/browser/sim/run.ts`, `run.minute - run.attackCooldownStart > attacker.cooldownMinutes`). Starcie zakończone Podmuchem ma w zapisie starcia własny wynik, inny niż odejście stworzenia po limicie tur, bo po nim karencja jest połowiczna (D-146, D-147). Słowa w zapisie starcia (pytanie Q8, punkt 1), w kształcie dzisiejszych zdań („Wilk gryzie: −7”, „Mag uderza patykiem: wilk 18/24”, „Wilk odszedł.”, `src/browser/view/combat-line.ts`): „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24”, ze słowem czynności małą literą, jak kod gry pisze je dziś w tym zdaniu; tura, którą stworzenie traci przez Zawieruchę — „Wilk zbiera się z ziemi”; koniec starcia po Podmuchu — „Wilk odleciał — starcie przerwane.”; przy innym stworzeniu stoi jego nazwa, jak w dzisiejszych zdaniach.
```

### `.runs/task-cycles/czary-maga/task.md:133-135` Questions to settle

```text
- Q8. Jakie słowa dostają nowe czary w zapisie starcia i nowe gałęzie na ekranie Postać i w Wiedzy?
  - Answer: Ustawienia domyślne bez weta, punkty 1–3, jak stoją w punktach 5 i 8 *To do*:
    1. Zapis starcia (akapit pod sceną, D-147), w kształcie dzisiejszych zdań („Wilk gryzie: −7”, „Mag uderza patykiem: wilk 18/24”, „Wilk odszedł.”): „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24” (kod gry pisze słowa czynności w tym zdaniu małą literą); tura, którą stworzenie traci przez Zawieruchę: „Wilk zbiera się z ziemi” (stara gra: „{stworzenie} zbiera się z ziemi.”); koniec starcia po Podmuchu: „Wilk odleciał — starcie przerwane.” (stara gra: „{stworzenie} odlatuje — starcie przerwane.”; tu w czasie przeszłym, jak „Wilk odszedł.”).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-147 — `foundations/decisions.md:7269-7302`
- D-146 — `foundations/decisions.md:7244-7268`
- D-140 — `foundations/decisions.md:7013-7062`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-146 and D-140

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/AGENTS.md`

## Every file you change — read it whole before you change it

- `src/browser/view/combat-line.ts`
- `tests/view/combat-line-spells.test.mjs`
- `tests/view/chronicle.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- The record of an encounter now holds the order of a turn (slice 24, commits `8e8224a7`, `3b083382`, `988e0286`, `3202930d`): `result.characterFirst` (the character acts before the creature in every turn) and `CombatExchange.creatureAction` is `null` in the last exchange of an encounter ended by the character's own action (beaten creature or flight) when the character was first. Read `src/browser/sim/types.ts` and `reports/executor-24-report.md`. Slice 24 added the minimal null guard to `src/browser/view/combat-line.ts` (the rewrite of the order and the words is yours): write the turn's lines in the order the turn gives them (character first where `characterFirst`), D-147: "each action and its outcome in order".
- Two lines of the record read wrongly today (found by the walks of slices 10 and 24 and by the review of slice 5, M-4): a turn lost to „Zawierucha” reads „Wilk odskakuje” (the words of this slice are „Wilk zbiera się z ziemi”), and an encounter ended by „Podmuch” reads „Wilk odszedł.” (the words are „Wilk odleciał — starcie przerwane.”); the creature's name stands as in today's sentences. Your tests must hold each (also for a result loaded from a saved game).
- `tests/view/chronicle.test.mjs` fails three cases since slice 1 (the first chill now reveals „Otul” with its tree): it is yours now (the plan's *Goal* says so): minimal edits, the cause is row 15; change no other assertion.
- Your slice changes what a screen shows: read `ui_check.md` and `walkthrough.md`; check the record paragraph in the running game with a composed fight of each kind (Iskra, Podmuch, Zawierucha, and one with „Rozbłysk”) — slices 10 and 24 left scripts that compose such fights beside their reports in `.runs/task-cycles/czary-maga/reports/` (`executor-24-walk-compose-flare.mjs`).


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
