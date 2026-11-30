# Handoff — the executor of slice 8 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 8** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `ce44ab0ca48fc0555d56f1a594af1bf76e3476dd`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-8-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-8/` of the worktree.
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

### Slice 8 — Otulina

- **Goal:** „Otul” gives Otulina, which warms the body. A new module `src/browser/sim/spells.ts` holds the query of Otulina (spec, *Units*: from the map run alone, whether Otulina lasts and what is left of it — whole minutes, or blows with „Druga skóra” — and nothing where none lasts), the start of Otulina when „Otul” lands — 60 minutes and 20 more a rank of „Dłuższa otulina”, or with „Druga skóra” 3 blows that time does not take (row 5, *To do* 8) — and the step of Otulina in the body's step. `src/browser/sim/run.ts` calls them: „Otul” lands at the end of its minute, paying its energy as Płomyk does (D-63, D-177), so it warms from the next minute; outside combat the body warms in its step by what burns on its tile and by 0,1 °C of Otulina wherever the character stands, together and up to 37,0 °C (D-59), and one minute of an Otulina with no „Druga skóra” passes in that step, Otulina ending once its minutes would reach 0; in a minute that ends in death the landing „Otul” takes no hold; in the minutes of combat Otulina stands still with the body (spec D3, D5; changed D-71). `src/browser/sim/program.ts` refuses „Otul” while Otulina lasts with „otulina trwa” (row 14), before the energy (D-310). `needNotes` of `src/browser/sim/body.ts` gives a note of Otulina, carrying its minutes or its blows, in the place spec D4 gives — after „nie stygnie” and before the minutes „bez ognia” — reading Otulina through the query. A done „Otul” gives one practice to its tree (D-193). The blows of „Druga skóra” in combat are slice 10's. New engine code goes into `spells.ts`; `run.ts` and its functions gain only the calls (`run.ts` stands at 768 of 800 lines of code, `minuteBeforePick` at 135 of 200).
- **Change:** `src/browser/sim/spells.ts` · `src/browser/sim/run.ts` · `src/browser/sim/body.ts` · `src/browser/sim/program.ts` · `tests/sim/otulina.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:30-30` To do · `.runs/task-cycles/czary-maga/task.md:236-237` Settlements to record · `.runs/task-cycles/czary-maga/spec.md:165-243` Decisions · `foundations/decisions.md:5797-5809` D-71 · `foundations/decisions.md:6437-6482` D-58 · D-59 · D-60 · `foundations/decisions.md:6769-6802` D-63 · `foundations/decisions.md:7043-7061` D-141 · `foundations/decisions.md:7460-7482` D-193 · `foundations/decisions.md:11372-11491` D-337 · `foundations/invariants.md:548-557` minute-span-split · `foundations/invariants.md:958-967` nature-energy-range · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-58, D-71, D-337, D-380, D-177 · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** strongest — it designs the cloak on the body: its place in the order of a game minute, its passing and its standing still in combat
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/otulina.test.mjs` written first and failing („Otul” landing in minute t warming from t+1 by 0,1 °C a minute on a map of 7 °C, its 60 minutes being 60 warm minutes and then none; a rank of „Dłuższa otulina” giving 80; with a campfire on the tile the two warmths together, never above 37,0 °C; minutes of combat leaving the minutes of Otulina and the body as they were; „Druga skóra” giving 3 blows and no passing minutes; „Otul” refused with „otulina trwa” while Otulina lasts; a map run started anew holding none; the note of Otulina after „nie stygnie” and before „bez ognia {n} min”, its {n} the minutes left; one practice to the tree; 25 energy taken at the landing and none at an interrupted „Otul”) · `node scripts/test-node-file.mjs tests/sim/body.test.mjs` · `node scripts/test-node-file.mjs tests/sim/campfire.test.mjs` · `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` · `node scripts/test-node-file.mjs tests/sim/time.test.mjs` · `python -B scripts/test.py tests/invariants/test_minute_span_split.py` · `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 7

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Póki trwa Otulina, ciało postaci zyskuje 0,1 °C na minutę gry, gdziekolwiek postać stoi; „Otul” daje 60 minut Otuliny, która ginie z końcem przejścia, a z „Drugą skórą” nie mija z czasem, tylko pęka po 3 ciosach. — D-58
- row 14 — Powody odmowy nowych czarów: „Otul”, póki trwa Otulina — „otulina trwa”; „Wyczuj — {rzecz}” bez nieodsłoniętego kafelka w promieniu — „wokół wszystko odkryte”; „Odnów — {rzecz}” bez przedmiotu do naprawy w ręce głównej albo z niezużytym — „nic do naprawy”. — D-380


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:30-30` To do

```text
3. „Otul” (pytanie Q2, punkt 2): daje 60 minut Otuliny; póki Otulina trwa, ciało zyskuje 0,1 °C na minutę gry, gdziekolwiek postać stoi; „Otul” nie wykonuje się, póki Otulina trwa, z powodem „otulina trwa”; Otulina ginie z końcem przejścia. Pod temperaturą w wierszu ciała zamiast „bez ognia {n} min” stoi „otulina {n} min”, a z gałęzią „Druga skóra” „otulina, {n} ciosów” (D-337). Ciepło Otuliny to ogrzewanie: dochodzi do ciepła ogniska i do stygnięcia tej samej minuty, a ciało nie rośnie ponad temperaturę początkową 37,0 °C (D-59: „Warming raises a character's body temperature up to its starting body temperature”; `src/browser/sim/body.ts`, `bodyMinute`), więc Otulina przy ognisku nie grzeje mocniej niż samo ognisko. W minutach walki Otulina stoi razem z ciałem: nie ubywa jej minut i nie grzeje (D-141: „During M+1 through M+5 the needs, automatic health recovery and nature energy stand still”; D-60).
```

### `.runs/task-cycles/czary-maga/task.md:236-237` Settlements to record

```text
| 5 | Póki trwa Otulina, ciało postaci zyskuje 0,1 °C na minutę gry, gdziekolwiek postać stoi; „Otul” daje 60 minut Otuliny, która ginie z końcem przejścia, a z „Drugą skórą” nie mija z czasem, tylko pęka po 3 ciosach. | sentence of D-58 | Pytanie Q2, punkty 2 i 8 (Not chosen tam) — wybór Mariusza | czy Otul grzeje tylko poza walką albo tylko poza ogniskiem i czy Otulina przechodzi do następnego przejścia | accepted — wybór Mariusza |
| 6 | Póki trwa Otulina, pod temperaturą w wierszu ciała zamiast „bez ognia {n} min” stoi „otulina {n} min”, a z „Drugą skórą” „otulina, {n} ciosów”. | sentence of D-337 | Pytanie Q2, punkt 2 (Not chosen tam) — wybór Mariusza | czy wiersz ciała mówi o Otulinie, a jeśli tak, jakimi słowami | accepted — wybór Mariusza |
```

### `.runs/task-cycles/czary-maga/spec.md:165-243` Decisions

```text
### D3. Otulina stands still in the minutes of combat: in the same entries, D-141 and D-71

*To do* 3 settles that in the minutes of combat Otulina's minutes do not pass and it does not warm,
and no row of *Settlements to record* and no decision says it: D-141's needs standing still exclude the
warmth, but not the passing of Otulina's minutes. D-141 lists Otulina among what stands still in M+1
through M+5, and says that the creature's blows of the turns count against Otulina with „Druga skóra”
in M+5 (*To do* 8: every blow of the creature counts, one a dodge brought to zero too).

D-71, which gives the same minutes of combat in its order of a minute, says it too: Otulina stands
still with the body in each game minute of combat, and in the last combat minute the creature's
blows of the turns count against Otulina with „Druga skóra”.

Way rejected: the sentence in D-58 beside Otulina's warmth (row 5) — D-58 speaks of what cools and
warms the body; the list of what stands still in combat and its tests live in D-141 and D-71, and a
third place would split them.

Cost if wrong: where one sentence stands; no behaviour changes.

### D4. Three readings of the body row under Otulina (each picked, each written down)

- **The note's order.** Row 6 puts „otulina {n} min” and „otulina, {n} ciosów” in place of „bez ognia
  {n} min”, so the note reads the first that holds of: „marznie” below 35 °C, „przy ogniu” while
  something burns on the character's tile, „nie stygnie” on a map that does not cool the body, the
  note of Otulina while Otulina lasts, and „bez ognia {n} min”. Rejected: loop's order, with the
  wrap's note before „przy ogniu” — row 6's words, which Mariusz accepted, say „zamiast „bez ognia {n}
  min””; the cost if wrong is the place of one case in `needNotes` and a sentence of D-337.
- **The {n}.** In „otulina {n} min”, {n} is the whole game minutes of Otulina left after the game
  minute just ended, as D5 counts them, so the note reads „otulina 60 min” right after „Otul” lands
  and Otulina ends, and its note with it, once {n} would reach 0; in „otulina, {n} ciosów”, the blows
  Otulina with „Druga skóra” bears before it breaks; the words stand as row 6 gives
  them, with „ciosów” at every {n} (the task accepts the same lack of declension at „4 ciosów”).
  Rejected: {n} as the minutes left until the body is chilled, as for „bez ognia {n} min” — under
  Otulina the body does not cool towards chill, and loop counts the wrap's own minutes.
- **The screen after the end of a map run.** The notes and the frame show the state of the stopped
  game minute (D-337), so an Otulina that lasted at that minute stands there in the note and in the
  frame. „Otulina ginie z końcem przejścia” (row 5) means that no map run starts with an Otulina,
  not that the stopped minute's state loses it. Rejected: clearing Otulina at a death or a completion
  — the end screen would show a state other than the stopped minute's, unlike a campfire still
  burning there.

### D5. Otulina in the order of a game minute: from the next minute, one minute passing in the body's step

D-71 changes for a minute outside combat: the body warms by what burns on its tile **and by Otulina**,
wherever the character stands, in the body's step, and in that same step, where Otulina lasts with
no „Druga skóra”, one of Otulina's minutes passes. „Otul” is an ordinary action whose effect lands at
the end of its minute, after the body's step, so an „Otul” that lands in minute t warms from minute
t+1, as a campfire and a stick lit in a minute warm from the next (D-71's *Verification*); its 60
minutes are 60 warm minutes, as „a campfire's minutes of burning are as many warm minutes” (D-71's
rationale). In a minute that ends in death the ending „Otul” does not take hold (D-71). In the
minutes of combat Otulina stands still (D3).

Ways rejected:

- Otulina warming already in the minute „Otul” lands — against the order D-71 gives every ordinary
  action, and the first warm minute would be counted in a minute the character spent casting.
- One of Otulina's minutes passing with the burning, after health, rather than in the body's step —
  between whole minutes it reads the same {n}, but it ties Otulina's count to the burning of things on
  the tile, which Otulina is not, and a death in the minute would leave Otulina's minute unspent while
  its warmth was counted; the body's step keeps the warmth and its minute together.

Cost if wrong: one minute of warmth at the start or at the end of each Otulina, one step of the
minute in the code, D-71's sentence and its tests; nothing saved depends on it beyond the minutes
left, which the state holds either way.

### Units and their interfaces (where this spec adds them)

- **The query of Otulina** (simulation): given a map run, says whether Otulina lasts and what is left
  of it — whole minutes, or blows with „Druga skóra” — and nothing where none lasts. The body's step
  (which also spends Otulina's minute, D5),
  the note under the temperature, the frame and the scene read Otulina through it, not through the
  fields of the state; it depends on the map run's state alone.
- **The frame** (`temperatureFrame`, view, pure): warming where something burns on the character's
  tile or the query of Otulina gives an Otulina; otherwise cooling or plain as now. Depends on
  `warmthAt`, the query of Otulina and the body's step.
- **The note under the temperature** (`needNotes` and `temperatureNoteText`): one new case for Otulina,
  carrying its minutes or its blows, in the place D4 gives, and its words as row 6 gives them.
- **The result of the turns** (`resolveCombat`, simulation, pure): besides what it returns now, the
  nature energy and the Otulina as the turns leave them; each turn reads the energy the turns before
  it left. `finishMinute` writes both to the map run in the minute of the turns, together with health.
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-71 — `foundations/decisions.md:5797-5815`
- D-58 — `foundations/decisions.md:6443-6466`
- D-59 — `foundations/decisions.md:6467-6480`
- D-60 — `foundations/decisions.md:6481-6496`
- D-63 — `foundations/decisions.md:6783-6816`
- D-141 — `foundations/decisions.md:7063-7089`
- D-193 — `foundations/decisions.md:7529-7551`
- D-337 — `foundations/decisions.md:11478-11602`
- D-380 — `foundations/decisions.md:8634-8656`
- D-177 — `foundations/decisions.md:7417-7459`

Invariants (`foundations/invariants.md`):

- `minute-span-split` — `foundations/invariants.md:548-557`
- `nature-energy-range` — `foundations/invariants.md:958-967`

Other ranges:

- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-58, D-71, D-337, D-380, D-177

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names



## Every file you change — read it whole before you change it

- `src/browser/sim/spells.ts`
- `src/browser/sim/run.ts`
- `src/browser/sim/body.ts`
- `src/browser/sim/program.ts`
- `tests/sim/otulina.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Carried to you from earlier reviews and reports (constraints, each to be met and tested):
  1. Slice 5's review (M-2) and report: the load refuses an Otulina above the bound computed from the data (60 + 20 per rank of „Dłuższa otulina” = 100 minutes; the 3 blows of „Druga skóra”). So a cast of „Otul” must give a **fresh** count (never add to minutes left) and „Otul” does not execute while Otulina lasts (spec/task: „otulina trwa”); the map run's Otulina goes back to none when it runs out — never to a count of 0 (the load refuses 0).
  2. Slice 7's review (M3) and report: no test yet shows that the energy paid when an ordinary spell ends reads the ranks of „Tańsza otulina” (the price in the map run is 20 at one rank); your test file must hold it.
  3. The bases (60 minutes, 3 blows) are fields of the data since slice 1 (`spell` on the actions, `lastingWrap.blows` on a branch): read them there.
- Every test file you create under `tests/sim/` goes into `tap.testFiles` of `stryker.config.json` (alphabetical place) and you run `python -B scripts/test.py tests/quality/test_mutation_test_selection.py`; allowed as a reach beyond your *Change*.
- New engine code stands in the new module `src/browser/sim/spells.ts`; `run.ts` (768 of 800 lines of code) and `minuteBeforePick` (135 of 200) gain calls only; run `python -B scripts/test.py tests/quality/test_function_and_file_size.py` (the test of the rule of size) among your checks.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
