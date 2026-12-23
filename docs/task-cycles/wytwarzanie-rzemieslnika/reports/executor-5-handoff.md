# Handoff — executor-5

You are the executor of slice 5 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 5 alone, commit it, and return.
- Slice base: 704eff8352ec337f93a66106cf9d5b7e103b1eeb
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-5-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-5/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 5 — four icons picked, and their titles recorded

- **Goal:** Four icons of game-icons.net are picked: of the item „krzesiwo”; of both „Skrzesaj” actions, one shared icon, as both „Zapal” share `match-tip`; of „Naostrz”; of „Załataj”. None is an icon the game has already, each reads at the size of the game's cells beside its neighbours of the group (Ogień, Wytwarzanie), and „Naostrz” and „Załataj” can be told from „Napraw”, which has `auto-repair`. Each title, author and page is read on the icon's own page, never guessed, and the page is archived as the environment facts ask; Foundation entries, row 34 records the four titles and Foundation entries, row 35 rests on them, its sentence unchanged. The SVG files come in slice 32, since the test of `icon-credits` asks a credit for every icon file and the credits come from the data. The report names for each icon its file name, title, author and page and the icons weighed beside it, with a picture for the merge request.
- **Change:** `foundations/environment_facts.md` · `foundations/invariants.md`
- **Read:** `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:65-65` To do, point 4, the name and the icon of the flint · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:76-76` To do, point 5, the icon of both actions · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:124-124` To do, point 12, the icons · `foundations/decisions.md:5232-5306` D-27 · `foundations/decisions.md:11329-11361` D-291 · `foundations/invariants.md:330-340` icon-credits · `foundations/invariants.md:318-328` icon-file-content · `foundations/environment_facts.md:433-437` game-icons-hatchet-title · `foundations/environment_facts.md:445-449` game-icons-knapsack-title · `.claude/skills/the-way-record-invariant/SKILL.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.claude/skills/the-way-record-environment-fact/SKILL.md` · `.the-way/elements/environment-facts/skill/SKILL.md` · `tests/view/icon-credits.test.mjs`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` · `npm test -- tests/view/icon-credits.test.mjs`
- **Depends on:** Slice 3 · the run of the foundation agent

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 34 — four environment facts — the titles of the picked icons — the four environment facts of slice 5
- Foundation entries, row 35 — icon-credits: its *Rests on* gains the four facts

## Passages of the task your section reads (word for word)

### task.md lines 65-65

   - nazwa „krzesiwo”, formy „krzesiwa”, „krzesiw”, rodzaj nijaki, biernik „krzesiwo” i narzędnik „krzesiwem” w polach, które wnosi (a note in the author's backlog), opis z danych „Krzesiwo, którym postać bez energii natury rozpala ogień.” (Q13.1) i ikona z game-icons.net z wpisem w „Autorzy grafiki”, którą wybiera cykl (D-27, niezmiennik `icon-credits`; co wchodzi z nową ikoną — *Context*);

### task.md lines 76-76

   - Obie czynności mają jedną wspólną ikonę z game-icons.net, jak oba „Zapal” (D-291), wybraną przez cykl, i opisy z danych bez liczb i bez pochodzenia rzeczy (D-487), na wzór opisów obu „Zapal”: „Zapala ognisko na kafelku postaci krzesiwem.” i „Zapala krzesiwem przedmiot, który potem pali się sam i grzeje postać.”.

### task.md lines 124-124

   - Obie stoją w grupie „Wytwarzanie” wyboru panelu reguły po „Napraw”, w kolejności „Wytwórz”, „Napraw”, „Naostrz”, „Załataj” (D-290), i wchodzą do Zrozumienia razem ze swoim drzewem, jak „Napraw” (D-121, D-195). Opisy z danych: „Ostrzy toporek w kieszeni pasa, oddając mu część zużycia.” i „Łata noszone ubranie, oddając mu część zużycia.”; ikony z game-icons.net z wpisami w „Autorzy grafiki” wybiera cykl (D-27, niezmiennik `icon-credits`). W pozostałych miejscach, które wymieniają czynności po nazwie, idą za „Napraw”: cena stoi przy celu — „Naostrz — Toporek (1 kamień)”, „Załataj — {ubranie} (2 włókna)” (D-363) — a pod celem nie ma uwagi o plecaku, bo rzecz leży w wyposażeniu (D-306). Mag tych umiejętności nie ma, więc u niego stoją wyszarzone z powodem z punktu 6.

