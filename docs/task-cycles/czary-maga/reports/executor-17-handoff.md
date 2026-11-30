# Handoff — the executor of slice 17 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 17** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `351ceb4b7b0c499019f74578147e764e497b67f3`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-17-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-17/` of the worktree.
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

### Slice 17 — the look of Otulina's layer

- **Goal:** Otulina's layer of slice 16 has its look in the rules of the scene in `src/browser/run-screen.css`, with its colours and opacities as tokens of `src/browser/tokens.css`, each with its comment `Source:` as the styleguide's rule „Every value with its source” gives for a value whose choice the task leaves to the agent (the agent's choice, with the task and the date); a warm glow around the mage, drawn by CSS and with no picture, which takes no part of a character, a creature or a thing (D-271); no flash of the whole scene (D-317, D-42); with no motion, or a motion that stands still under the system's setting for reduced motion and in the pause. The slice makes the three checks of a new effect of `.claude/skills/loop2-scene-art/SKILL.md` — its scale in both sizes of the scene, its colour against the prop it stands at, what covers it — on the built game in a real browser with a composed state that holds an Otulina, and keeps for the request the numbers and the picture of each check, which the human judges (D-415). The screenshot shown to the human goes where `.the-way/task-cycle/change/ui_check.md` gives.
- **Change:** `src/browser/run-screen.css` · `src/browser/tokens.css`
- **Read:** `src/browser/run-screen.css:1-60` · `.runs/task-cycles/czary-maga/task.md:38-38` To do · `.runs/task-cycles/czary-maga/task.md:90-95` Questions to settle · `foundations/decisions.md:5230-5350` D-271 · `foundations/decisions.md:12757-12771` D-415 · `foundations/invariants.md:478-517` browser-view-token-values · design-token-contrast · design-token-sources · the plan's Foundation entries D-316 and D-317 · `.claude/skills/loop2-scene-art/SKILL.md` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/coding.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md`
- **Model:** same — it chooses a new look of the scene and judges it by the three checks of the scene-art skill in a real browser
- **Risk:** none
- **Checks:** `python -B scripts/test.py tests/invariants/test_design_token_sources.py` · `python -B scripts/test.py tests/invariants/test_browser_view_token_values.py` · `python -B scripts/test.py tests/invariants/test_design_token_contrast.py` · the three checks of `.claude/skills/loop2-scene-art/SKILL.md` on the built game, at the scene of 672 × 304 px and of 336 × 152 px · `npm run build`, then `node scripts/test-node-file.mjs tests/view/scene-otulina.test.mjs`
- **Depends on:** Slice 16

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

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-271 — `foundations/decisions.md:5230-5350`
- D-415 — `foundations/decisions.md:12880-12894`
- D-316 — `foundations/decisions.md:12333-12472`
- D-317 — `foundations/decisions.md:12473-12566`

Invariants (`foundations/invariants.md`):

- `browser-view-token-values` — `foundations/invariants.md:478-487`
- `design-token-contrast` — `foundations/invariants.md:498-507`
- `design-token-sources` — `foundations/invariants.md:508-517`

Other ranges:

- `src/browser/run-screen.css:1-60`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-316 and D-317

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/styleguide-browser-view.md`
- `src/browser/AGENTS.md`

## Files and ranges of code or tests your *Read* names

- `.claude/skills/loop2-scene-art/SKILL.md`
- `.claude/skills/loop2-play/SKILL.md`
- `.the-way/task-cycle/change/ui_check.md`
- `src/browser/AGENTS.md`
- `src/browser/run-screen.css:1-60`

## Every file you change — read it whole before you change it

- `src/browser/run-screen.css`
- `src/browser/tokens.css`

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- Slice 16 (commits `9e0e960e`, `351ceb4b`) made the element: `src/browser/view/scene-otulina.tsx` draws one element with the class `scene-otulina` while Otulina lasts (query `wrapLeft` of `src/browser/sim/spells.ts`), and `Scene` places it just before the tint; the class has no CSS rule yet: yours is the look (`src/browser/run-screen.css`, tokens in `src/browser/tokens.css` each with its comment `Source:` as the styleguide's rule "Every value with its source" gives).
- The look is the plan's choice: a CSS layer, a warm glow around the mage, drawn by CSS with no picture of a pack and no flash (D-271, D-316, D-317 as changed: it lasts while Otulina lasts, it is no effect of an ordinary event of 300 ms). The three checks of `.claude/skills/loop2-scene-art/SKILL.md` (scale, colour against the prop, what covers it) are to be made on the built game at the scene of 672 × 304 px and of 336 × 152 px with a composed state with Otulina (see slice 8's walk and `.claude/skills/loop2-play/SKILL.md`); the screenshot that is shown to the human goes where `ui_check.md` says (the screenshots repository): the human judges the look at the request (D-415).
- The tests of the tokens (`tests/invariants/test_design_token_sources.py`, `test_browser_view_token_values.py`, `test_design_token_contrast.py`) are your checks: a new token needs its source comment and, where the tests give, its contrast.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
