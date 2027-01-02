# Handoff — executor of slice 3

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `e3e55690d4557bfe88abdd5da393edc550558f70`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-03-report.md`. It is the input of the cycle's scripts,
  so write it as a file.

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

Your directory: `.runs/slice-03/`.

## Rules of this cycle and of this machine

- Do not touch D-207, D-208, D-239, D-247, D-404 or the invariant `new-account-first-pass`: a
  parallel task changes them. D-448, D-449, D-980 and D-1030 are read in their present wording.
- A new decision, should one be needed, is numbered from D-1675.
- The repository is public: no private path, no title of a private note, in a file or a commit.
- `npm ci` has run in this worktree; do not run it again without need.
- Before every test run or build, check that at least 5 GB of disk is free. Tests run in 2
  processes: set `LOOP2_INVARIANT_PROCESSES=2`, and do not run two test files at once.
- `npm test -- <file>` takes exactly one file. Never run the whole gate, nor the whole of
  `tests/sim` or `tests/view`.
- `tests/quality/*` and any larger batch of test files (and `npm ci`) run in the background
  through the shared queue of this machine, also for your own agents:
  `python the shared heavy-run queue script -- <command>`. The time a command waits in
  the queue does not count against its limit. Wait for a result by reading the output in a loop,
  not by one long fixed sleep.
- Break code on trial only together with the test that is to catch the break, and restore it.
- Never use `git stash`: other sessions share its stack.
- A Bash hook of this machine may refuse a first call and print a file of rules: read it and
  repeat the call.

## Your section of the plan (copied from `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`)

The line *Read* is given under "What to read" with the current ranges; "Depends on" is done.

### Slice 3 — rules that cannot start, the data of a map and the shortest action

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-309, D-310 and D-24 stand as their rows give, and every `decision:` line that quotes a changed sentence quotes the new one: in D-310 the reason of a rule outside the repertoire stands before the three of combat, of the world and the backpack, and of the nature energy, and the branch not bought leaves the sentence. The invariant `action-duration-minimum` is withdrawn as its template gives, since D-374 says it word for word; the two lines `invariant:` in `tests/sim/skills.test.mjs` become `decision: D-374`, with no line doubled in one test, and D-374 no longer names the invariant. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-374. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `foundations/invariants.md` · `tests/sim/skills.test.mjs` · `tests/sim/spells-actions.test.mjs` · `tests/sim/gear-combat-wear.test.mjs` · `tests/sim/actions.test.mjs` · `tests/sim/craft-and-tend.test.mjs` · `tests/sim/world.test.mjs` · `tests/sim/data.test.mjs`
- **Read:** see below
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/spells-actions.test.mjs` · `npm test -- tests/sim/gear-combat-wear.test.mjs` · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/craft-and-tend.test.mjs` · `npm test -- tests/sim/world.test.mjs` · `npm test -- tests/sim/data.test.mjs` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'action-duration-minimum'` with no match in any file save where the invariants template asks for the withdrawn identifier · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 2

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `.the-way/elements/invariants/template.md`
- `.the-way/elements/invariants/skill/SKILL.md`
- `foundations/decisions.md:13040-13083` D-309
- `foundations/decisions.md:13085-13130` D-310
- `foundations/decisions.md:8917-8931` D-374
- `foundations/decisions.md:6373-6413` D-24
- `foundations/invariants.md:1008-1016` action-duration-minimum
- `tests/sim/data.test.mjs:145-160` tests of D-24
- `tests/sim/data.test.mjs:789-819` tests of D-24

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 141-141 (Decisions in play):

- D-310 (F-49 i punkt 15 dawnego opisu): „the one of combat comes first, then the world and the backpack, then the nature energy, and a branch the character did not buy after them” → bez członu o gałęzi i z dodatkiem, że powód reguły spoza repertuaru stoi przed tymi trzema.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 160-160 (Decisions in play):

- D-374 (F-58): „An action shortened by bought branches or by a tool lasts at least one game minute” → bez zmiany; *Verification* nie wymienia wycofanego niezmiennika.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 180-180 (Decisions in play):

| D-24 | „attacking creatures with how often they attack, and resources stand in the map's data” | „attacking creatures with how often they attack, resources, the caps of what is carried in and out, the skills the map suppresses (D-120) and the figure of an archetype (D-541) stand in the map's data” | Dane mapy mają te pola, a także listę rzeczy, które na mapę nie wchodzą (`src/browser/sim/data/map-defs.ts`, typ `MapDef`); tę listę nazywa D-187. | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 182-182 (Decisions in play):

| D-309 | „A rule with „Załóż” … is amber with neither reason” | „A rule with „Załóż” … never names either reason” | Reguła z „Załóż” nie podaje powodu „trwa walka” ani „tylko w walce”, ale gdy da się ją wykonać, nie jest bursztynowa. | **rozjazd** |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 34-36 (To do):

3. Niezmienniki, `foundations/invariants.md`:
   - (F-58) `action-duration-minimum` zostaje wycofany, bo powtarza D-374 słowo w słowo. Obie linie `invariant:` w `tests/sim/skills.test.mjs` stają się liniami `decision: D-374`.
   - (F-41b) `account-client-outcomes` mówi tylko, skąd może pochodzić konto, które oddaje klient kont. Testy innych odpowiedzi niż konto trzyma sama linia `decision: D-117`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 385-386 (Ready wordings):

- D-309, binding words: „is amber with neither reason” → „never names either reason”
- D-309, binding words: „the health of the mage and of the creature” → „the health of the character and of the creature”
