# Handoff — the executor of slice 16 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 16** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `c0dd2ea643506c2c5d1453ade473ee3b4a2c4b71`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-16-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-16/` of the worktree.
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

### Slice 16 — the scene draws Otulina's layer

- **Goal:** While Otulina lasts the scene holds an element of its lasting layer around the mage, a layer of CSS (D-271 lets CSS draw layers in the scene) drawn by a component of its own in a new file `src/browser/view/scene-otulina.tsx`, which reads whether Otulina lasts from the map run through the query of Otulina of slice 8 (changed D-316, D-317): it stands from the reading in which Otulina starts until the one in which it ends or breaks, also in the pause and at the three moments in which time stands still, as a state of the scene and no effect of an ordinary event, and it stands in the place the order of layers gives it (above the mage and under the tint, unless the look of slice 17 shows a reason otherwise). `Scene` in `src/browser/view/scene.tsx` (184 of 200 lines) gains its placement alone. The mage stays where it stands at „Otul”, „Wyczuj — {rzecz}” and „Odnów — {rzecz}” (changed D-318), which the scene does today for every action it names no place for: the new test holds it. The combat spells stay in the scuffle with no flash (D-316). The look — the CSS of the layer and its colours — is slice 17's. A new test `tests/view/scene-otulina.test.mjs` holds the layer standing and gone and the mage staying.
- **Change:** `src/browser/view/scene-otulina.tsx` · `src/browser/view/scene.tsx` · `tests/view/scene-otulina.test.mjs`
- **Read:** `src/browser/view/scene.tsx:634-837` · `.runs/task-cycles/czary-maga/task.md:38-38` To do · `.runs/task-cycles/czary-maga/task.md:90-95` Questions to settle · `.runs/task-cycles/czary-maga/task.md:161-163` Questions carried to cycle · `foundations/decisions.md:12222-12357` D-316 · `foundations/decisions.md:12358-12448` D-317 · the plan's Foundation entries D-316, D-317, D-318 · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/view/scene-otulina.test.mjs` written first and failing · `node scripts/test-node-file.mjs tests/view/scene.test.mjs` · `node scripts/test-node-file.mjs tests/view/scene-picture.test.mjs` · `python -B scripts/test.py tests/quality/test_function_and_file_size.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 15

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:38-38` To do

```text
11. Scena (pytanie Q4): Otulina ma w scenie trwały efekt wokół maga, póki trwa — obrazek z paczki albo warstwa CSS (D-271), z trzema sprawdzeniami nowego efektu ze skilla `.claude/skills/loop2-scene-art/SKILL.md` (skala, kolor wobec rekwizytu, co go zasłania); przy „Otul”, „Wyczuj — {rzecz}” i „Odnów — {rzecz}” mag zostaje, gdzie stoi, z ikoną czaru i paskiem nad głową (D-318, D-320), a czary walki idą w szamotaninie jak dziś (D-316).
```

### `.runs/task-cycles/czary-maga/task.md:90-95` Questions to settle

```text
- Q4. Co pokazuje scena, gdy mag rzuca nowy czar?
  - Answer: b — Otulina ma w scenie trwały efekt wokół maga, póki trwa; reszta jak w a: przy Otul, Wyczuj i czarze naprawy mag zostaje, gdzie stoi, z ikoną czaru i paskiem nad głową, a czary walki idą w szamotaninie jak dziś. Powód Mariusza: „gracz widzi, co działa — czytelność”. Koszt podany przy drodze: obrazek z paczki albo warstwa CSS (D-271) i trzy sprawdzenia nowego efektu ze skilla `loop2-scene-art` (skala, kolor wobec rekwizytu, co go zasłania); cofnięcie tanie.
  - Not chosen:
    - a) bez nowego obrazka i efektu: mag zostaje, gdzie stoi, z ikoną czaru i paskiem nad głową — słaby punkt: Otulina trwa godzinę gry, a poza dopiskiem pod temperaturą niczego w scenie nie widać (to polecał refiner).
    - c) każdy nowy czar ma w scenie własny efekt (błysk Iskry, wiatr Podmuchu, Otulina, odsłonięcie Wyczucia, naprawa) — najwięcej obrazków i sprawdzeń, a błysk czaru walki zmienia D-316 („no flash”, „pictures no single blow”); cofnięcie średnie.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, pakiet rundy, część 3, pozycja 28 = pytanie Q4 rozmowy `.runs/project-refinement/czary-maga.md` repozytorium loop2 (tura 18): „28 b — Otulina ma w scenie trwały efekt wokół maga, póki trwa (gracz widzi, co działa — czytelność; reszta jak w a)”; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md`, tura 16, pozycja 28.
```

### `.runs/task-cycles/czary-maga/task.md:161-163` Questions carried to cycle

```text
## Questions carried to cycle

- Czy trwały efekt Otuliny wokół maga to obrazek z paczki, czy warstwa CSS, i jak wygląda — cykl, według D-271 („whatever has a drawing — a character, a creature, a thing — comes from a pack”; CSS może rysować warstwy) i skilla `.claude/skills/loop2-scene-art/SKILL.md` (pytanie Q4: „obrazek z paczki albo warstwa CSS (D-271)”).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-316 — `foundations/decisions.md:12333-12472`
- D-317 — `foundations/decisions.md:12473-12566`
- D-318 — `foundations/decisions.md:12567-12607`

Other ranges:

- `src/browser/view/scene.tsx:634-837`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-316, D-317, D-318

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/AGENTS.md`
- `src/browser/view/scene.tsx:634-837`

## Every file you change — read it whole before you change it

- `src/browser/view/scene-otulina.tsx`
- `src/browser/view/scene.tsx`
- `tests/view/scene-otulina.test.mjs`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Otulina's query is `src/browser/sim/spells.ts` (slice 8): the scene reads whether Otulina lasts from the map run through it. `Scene` in `src/browser/view/scene.tsx` stands at 184 of 200 lines of code (D-425): it gains one call to the component of your new file `src/browser/view/scene-otulina.tsx`; run `python -B scripts/test.py tests/quality/test_function_and_file_size.py` among your checks.
- The look (colours, opacity, tokens) is slice 17's: this slice draws the layer's element with a class and no look of its own beyond what makes the test able to find it; the Otulina's layer is the choice the plan made (a CSS layer: D-271, *Choices*): do not use a picture of a pack.
- Your slice changes what a screen shows: read `ui_check.md` and `walkthrough.md`; where the walk needs the running game, compose a state with Otulina (slice 8's walk and `.claude/skills/loop2-play/SKILL.md` say how); a screenshot that is shown to the human goes where `ui_check.md` says.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
