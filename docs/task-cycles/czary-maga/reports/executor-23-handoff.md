# Handoff — the executor of slice 23 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 23** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `407cbdb14dc248d433965173be949778578e4974`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-23-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-23/` of the worktree.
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

### Slice 23 — the game checked in a real browser

- **Goal:** On the built game, by `.claude/skills/loop2-play/SKILL.md` and `.the-way/task-cycle/change/ui_check.md`, with composed game states (*To do* 17 allows them): the club's road from making to mending — a character makes a club (a piece with numbers of its own), strikes with it in combat, the club wears, then „Napraw — Tłuk” and „Odnów — Tłuk” mend it — the screens giving the rules the same piece and the numbers on the screen of the map run and on Postać agreeing with it at each step (*To do* 17); and the screens this change alters, at the page area of 1280 × 720 px and of 360 px with touch, by the section „Check the phone layout”: the pick of the rule panel with „Czary” and the spells with their prices, the body row with the note of Otulina and its frame, the record of an encounter with spells, the trees of the spells on Postać and in Wiedza, the scene with Otulina's layer — nothing scrolls to the side, no text crosses its frame and every control holds its touch target. The slice changes no file: each fault it finds goes into its report with the screen, the layout, the state and the steps that show it, for the orchestrator. The screenshots shown to the human go where `ui_check.md` gives.
- **Change:** none
- **Read:** `.runs/task-cycles/czary-maga/task.md:44-44` To do · `.runs/task-cycles/czary-maga/task.md:150-151` Context · `foundations/decisions.md:7151-7193` D-145 · `foundations/decisions.md:12986-12998` D-451 · `foundations/decisions.md:13169-13183` D-467 · the plan's Foundation entries D-145, D-451, D-290, D-337 · `.claude/skills/loop2-play/SKILL.md` · `.the-way/task-cycle/change/ui_check.md` · `guidelines/styleguide-browser-view.md`
- **Model:** same — it drives a real browser through composed states at two layouts and judges the changed screens against the whole styleguide
- **Risk:** none
- **Checks:** the commands of the section „Check the phone layout” of `.claude/skills/loop2-play/SKILL.md` at the page area of 360 px with touch on each changed screen, giving empty lists `contentWiderThanItsBox`, `outsideTheWindow` and `controlsSmallerThan48`, and at 1280 × 720 px without touch · the club's road played on the built game, the piece's numbers read on the screen of the map run and on Postać at each step
- **Depends on:** Slice 22

Rows of the task's *Settlements to record* that the section above names:


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:44-44` To do

```text
17. Sprawdzenie w przeglądarce, na zbudowanej grze, drogi tłuka od wytworzenia do naprawy: postać robi tłuk (egzemplarz z własnymi liczbami), bije nim w walce, tłuk się zużywa, a potem naprawia go „Napraw — Tłuk” i „Odnów — Tłuk” — ekrany oddają regułom ten sam egzemplarz, a liczby na ekranie przejścia i ekranie Postać zgadzają się z nim. Dopisane przez doradcę dnia 2026-11-30: zadania 9 i 10 przepuściły tę drogę niezagraną (opisy prośb o scalenie https://github.com/mariusznazar/loop2/pull/188, „Fix or let through” 4, i https://github.com/mariusznazar/loop2/pull/190, „Fix or let through” 1); testy jednostkowe budują własne stany, więc nie pokażą błędu w tym, jak ekrany oddają tłuk regułom. Stan do sprawdzenia cykl może złożyć, zamiast go wygrywać.
```

### `.runs/task-cycles/czary-maga/task.md:150-151` Context

```text
- Naprawa sznurem, którą wnosi zadanie 9 (Mariusz, 2026-11-29, odpowiedzi „2 część 1 a, część 2 a” i „22 b” na pytania Q2 i Q10 rozmowy `kamien-i-tluk.md`): czynność „Napraw — {rzecz}” gałęzi „Naprawa” drzewa „Wytwarzanie prostych narzędzi”, z ikoną `auto-repair`, w grupie „Wytwarzanie”; jej celami są przedmioty, którym dane gry dają znak naprawy sznurem — dziś sam tłuk; działa poza walką na przedmiot w ręce głównej, zużywa jeden sznur, trwa 10 minut gry, cofa 10 ciosów i nie wykonuje się, dopóki przedmiot nie stracił co najmniej 10 ciosów. Jej powody odmowy to „w ręku: {rzecz}”, „w ręku: nic” i „za małe zużycie: {n} z 10 ciosów”, w kolejności ręka, zużycie, brak sznura (Mariusz, 2026-11-29, „3 a” w drugim pakiecie, pytanie Q13 rozmowy `kamien-i-tluk.md`), a czar zostaje przy swoim „nic do naprawy” (wiersz 14 *Settlements to record*), więc obie naprawy tłuka odmawiają różnymi słowami — tak przyjął Mariusz, nie zrównując ich. Liczby broni z zadania 9 („7 bez weta”): patyk 6 obrażeń, pęka po 8 ciosach; tłuk 12 obrażeń, pęka po 20 ciosach.
- Egzemplarze z zadania 10, które scala się przed tym zadaniem: tłuk jest trzymany egzemplarzami, a każdy egzemplarz niesie obrażenia, wytrzymałość i własne zużycie; liczby tłuka z zadania 9 są środkiem, wokół którego los i umiejętność wytwórcy dają liczby egzemplarza; wiersz wyposażenia na ekranie przejścia podaje przy egzemplarzu w ręku obok zużycia także jego obrażenia (`_zadania/przedmioty_jako_egzemplarze_loop2.md`, *To do* 2–4 i 7; Mariusz, 2026-11-29, „15 b, a do tego wiersz wyposażenia na ekranie przejścia podaje przy egzemplarzu w ręku obok zużycia także jego obrażenia”). Egzemplarz, którego używa czynność, to ten, który trzyma wyposażenie: „An action that uses a piece of a kind kept piece by piece uses the piece the gear holds.” (D-451).
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-145 — `foundations/decisions.md:7193-7243`
- D-451 — `foundations/decisions.md:13109-13123`
- D-467 — `foundations/decisions.md:13294-13308`
- D-290 — `foundations/decisions.md:10294-10329`
- D-337 — `foundations/decisions.md:11478-11602`

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-145, D-451, D-290, D-337

## The guideline files — each whole

- `guidelines/styleguide-browser-view.md`

## Files and ranges of code or tests your *Read* names

- `.claude/skills/loop2-play/SKILL.md`
- `.the-way/task-cycle/change/ui_check.md`

## Every file you change — read it whole before you change it

- none

## From the orchestrator

- The worktree's root holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it); never remove it recursively (`rmdir node_modules` removes the junction alone).
- Slices 1 and 2 are made (data of the six spells, icons and credits); read the current files, not the plan's older picture of them. Where your slice's section names something an earlier slice already made, adapt to the code and report it in one line (`slice.md`).
- Slice 1 (commits `ca409430`..`32ea4a97`) put the bases of the spells in the data (D-18): fields `spell` on the actions of `src/browser/sim/data/actions.ts` and `lastingWrap.blows` on a branch effect in `src/browser/sim/data/skills.ts` — read them there, never write the number again in code. It also added the six kinds to the union `Action` in `types.ts` and one case of `worldRefusal` in `program.ts` (a reach the build forced; slice 7 adds what remains). Read these files as they stand.
- This slice changes no tracked file. It reports each fault it finds (a wrong piece on the club's road, a layout fault, a wrong word) with the evidence; the orchestrator plans a fix for each. Never fix a file yourself in this slice.
- The walk cases other slices could not make are carried to you; do them here, on the built game, with composed states where *To do* 17 allows (scripts that compose such states stand beside the reports of slices 8, 10, 15, 17, 24 in `.runs/task-cycles/czary-maga/reports/` — `executor-24-walk-compose-flare.mjs`, `executor-15-walk-compose-fight.mjs`, and the others `executor-*-walk*`/`probe*`; the composed state must have its death settled before it is saved if it ends in death: the load refuses an unsettled death, rightly, D-221):
  1. the rule pick of slice 11: the group „Czary” with „Otul (25 energii natury)”, „Wyczuj (10 energii natury)”, „Odnów (15 energii natury)”, the combat spells in „Żywność i walka” after „Odskocz” and before „Ucisk”; choosing „Wyczuj” asks for a thing that lies on maps and no longer throws; the cases listed in `reports/executor-11-report.md` as not checked;
  2. the body row under Otulina (slice 14): the frame of the temperature cell amber while Otulina lasts, the note „otulina {n} min” and with „Druga skóra” „otulina, {n} ciosów”, at the computer layout and at 360 px;
  3. the record of an encounter (slice 15): the creature-first lost turn („Wilk zbiera się z ziemi”) and the end-of-run window, the two cases slice 15 did not perform;
  4. Otulina's glow in the scene (slice 17), as the three checks of `.claude/skills/loop2-scene-art/SKILL.md` give, at 672 × 304 and at 336 × 152 px — only look and report; the human judges it;
  5. the screens Postać and Wiedza with the five new trees (the unit „ciosów” after „4” is the task's known wording).
- *To do* 17's road, the main work: a character makes a club (a piece with numbers of its own), strikes with it in combat, the club wears, then „Napraw — Tłuk” (the rope's repair) and „Odnów — Tłuk” (the spell) mend it — the screens of the map run and Postać give the rules the same piece and the numbers on both agree with it at each step. The spell mends the piece in the main hand (D-451 as changed), 4 blows, and is refused with „nic do naprawy” when the hand holds no piece to mend or the piece is not worn; the rope's repair waits for 10 lost blows. A state to check may be composed instead of played (the task says so).
- Screenshots that are shown to the human go where `ui_check.md` says (the screenshots repository, the branch `loop2/czary-maga`): list their addresses in your report. Phone layout: the commands of the section „Check the phone layout” of `.claude/skills/loop2-play/SKILL.md` at the page area of 360 px with touch on each changed screen (empty lists `contentWiderThanItsBox`, `outsideTheWindow`, `controlsSmallerThan48`; where a list is not empty, compare with the base and say whether the fault is the change's).
- Leave nothing standing: stop the local game and the browser session, remove your working copies by their full path; never remove the `node_modules` junction recursively.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
