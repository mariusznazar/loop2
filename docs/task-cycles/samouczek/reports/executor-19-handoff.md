# Handoff: executor of slice 19, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 19 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `88896d745a984c49bda84dc65535d6b1ea06d6fd` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-19-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-19/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 19 — The health cell is a button that opens its explanation

- **Goal:** `src/browser/view/body-row-cells.tsx` builds the health cell as the other three, a button of the kind `value-cell` that opens and closes its explanation under the cells, at most one open, the blow marker of D-450's second paragraph staying as it is; `src/browser/view/body-row.ts` gives the words of Choice C8 for health from the data and the map run's character (Choice C7), as Slices 17 and 18 ask; the transparent frame that held the health cell's place leaves `src/browser/run-screen.css` or `src/browser/styles.css`, wherever it stands. Walk it in both layouts: the health cell opening and closing its explanation, switching with satiety, the explanation inside the page width, the cell holding 48 × 48 px at 360 px, the blow marker at a wolf's blow on Zbocze. The agent of the foundation entries named these places that still say the health cell is no button: `src/browser/view/body-row-cells.tsx` around lines 163 and 202 and `src/browser/view/body-row.ts` around line 279. This slice takes over the walks Slices 14 and 15 left, in both layouts: the card of Skraj lasu with an empty team at 360 px, showing no hint; „Pokaż podpowiedzi od nowa” at 360 px, the menu open after the click with its sentence; after the click, a hint whose moment holds standing at once on the screen of a map run, and hint 7 in the window of a rule at a pick of „Zapal — ognisko”; take the screenshots `.the-way/task-cycle/change/ui_check.md` asks for, hint 1 on the card of a map among them. It takes over too the walk Slice 16 left, in both layouts: the end-of-run window at an end in the minute of a discovery with a copy whose rule groups are all deleted, the reason at its disabled „Dodaj regułę z tym”, from a game state composed as the loop2-play skill gives.
- **Change:** `src/browser/run-screen.css` · `src/browser/view/body-row-cells.tsx` · `src/browser/view/body-row.ts` · `src/browser/styles.css`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/samouczek/task.md:41-42` To do · Foundation entries, rows 3, 4 and 5 · `foundations/decisions.md:6768-6796` D-387 · `foundations/invariants.md:478-486` browser-view-token-values · `foundations/part_map.md:3-32` browser-view · `src/browser/run-screen.css:1-40`
- **Model:** same — it carries the walks of Slices 14 and 15 beside its own
- **Risk:** none
- **Checks:** `npm test -- tests/view/body-row.test.mjs` · `npm test -- tests/view/body-row-explanation.test.mjs` · `npm test -- tests/view/body-row-cells.test.mjs` · `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/body-blow.test.mjs` · `npm test -- tests/view/body-row-motion.test.mjs` · `npm test -- tests/view/hints-run-screen.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_design_token_contrast.py`
- **Depends on:** Slice 10 · Slice 16 · Slice 17 · Slice 18

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Pozycja „Pokaż podpowiedzi od nowa” w menu „Konto” przywraca wszystkie podpowiedzi.
- row 4 — Przy wyłączonym „Dodaj regułę z tym”, w pasku odkrycia i w oknie końca przejścia, zawsze stoi powód.
- row 5 — Kliknięcie komórki zdrowia otwiera objaśnienie, co obniża zdrowie i jak szybko, z liczbami z danych gry, tak jak D-450 daje je temperaturze, sytości i energii natury.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `.claude/skills/loop2-play/SKILL.md`
- `src/browser/run-screen.css:1-40`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:6810-6839` D-387
- `foundations/invariants.md:478-487` browser-view-token-values
- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:12146-12225` D-450
- `foundations/decisions.md:11797-11925` D-337
- `foundations/decisions.md:5193-5217` D-44

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 3. D-450 — a click on the health cell opens the explanation of what lowers health and how fast, with the numbers of the game's data and the regain of the map run's character; „and the health cell opening none” leaves *Verification*; its second paragraph stays | decision (change) | Settlements row 5; To do 6 | Slices 1, 17–19 |
| 4. D-337 — the health cell becomes a button like the three others, and no longer „holds the place of their frame” | decision (change) | To do 6 (what row 5 makes of D-337's sentence on the health cell) | Slices 1, 17–19 |
| 5. D-44 — the health cell is built of the kind of the button of a cell of the body row too; the hint frame is a shared control the screens build every hint from | decision (change) | To do 6; To do 8 | Slices 1, 5, 6, 18, 19 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C8. The explanation of health reads „Poza walką zdrowie spada o {chilled} na minutę, gdy postać marznie, i o kolejne {starving}, gdy głoduje, a gdy ani nie marznie, ani nie głoduje, wraca o {regain} na minutę. W walce spada od ciosów stworzeń. Przy zerze postać ginie.”, the example of To do 6 with its numbers from the data and the character | the example of road c of question 2, with a fixed regain and no combat — To do 6 corrects it | one sentence of `body-row.ts` |
| C7. `bodyExplanation` takes the map run's character, so that the regain of health is that character's, as the price of lighting follows the character (D-363) | the regain of the data alone — untrue for a character with „Szybkie gojenie” (D-387) | one argument |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:41-42`)

6. Komórka zdrowia w wierszu ciała staje się przyciskiem, a jej kliknięcie otwiera objaśnienie, co obniża zdrowie i jak szybko, z liczbami z danych gry, tak jak D-450 daje objaśnienie temperaturze, sytości i energii natury — to jest podpowiedź przy zimnie z pozycji 22 definicji, obok ośmiu podpowiedzi z punktu 1 (pytanie 2; zmienia D-450). Objaśnienie jest prawdą o postaci tego przejścia: obie straty się sumują, a straty i powrót zdrowia działają poza walką (D-387: „in a game minute outside combat”; w walce krok ciała nie biegnie, `src/browser/sim/run.ts`), a powrót to liczba tej postaci — 0,05 na minutę bez wykupionego stopnia „Szybkie gojenie”, każdy stopień dodaje 0,05 (D-387; `BALANCE.body.healthRegain` plus `skillBonus(…, "healthRegain")` w `src/browser/sim/run.ts`), więc objaśnienie czyta ją z umiejętności postaci, tak jak panel reguły czyta z nich cenę zapalenia (`campfireLightCount` w `src/browser/sim/program.ts`). Nie stoi w nim próg 35, od którego komórka zdrowia jest czerwona, bo to liczba samego wyglądu (`HEALTH_ALARM_BELOW` w `src/browser/view/body-row.ts`), ani siła ciosów, która zależy od stworzenia. Przykład z drogi c pytania 2 podawał powrót 0,05 jako stały i pomijał walkę, więc jest tu poprawiony względem D-387; na przykład, dla postaci bez stopnia „Szybkie gojenie”: „Poza walką zdrowie spada o 0,35 na minutę, gdy postać marznie, i o kolejne 0,35, gdy głoduje, a gdy ani nie marznie, ani nie głoduje, wraca o 0,05 na minutę. W walce spada od ciosów stworzeń. Przy zerze postać ginie.”
7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.

## Notes of the orchestrator

- `bodyExplanation` of `src/browser/view/body-row.ts` already takes the map run's character as its third argument, typed without the skills; the tests of slice 17 pass it there: widen that type.
- The static health cell is drawn as `value-cell-static` in `src/browser/view/body-row-cells.tsx`, with rules of it in `src/browser/styles.css` and `src/browser/run-screen.css`; leave no rule of a thing no longer drawn.
- Where your reading tool caps a page, read the following pages until each file your section names whole is read whole.
- The walk runs the game on this computer and in a real browser as `.claude/skills/loop2-play/SKILL.md` gives; take the screenshots `.the-way/task-cycle/change/ui_check.md` asks for; end the local start and remove the browser's files when done. Your section takes over walks of earlier slices: make every one it names, or say which you could not and why.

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
