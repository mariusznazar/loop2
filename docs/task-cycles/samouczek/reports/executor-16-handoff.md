# Handoff: executor of slice 16, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 16 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `e3dd50997b21bddfcb7e43a586ba645c935b773c` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-16-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-16/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 16 — The reason stands at the disabled „Dodaj regułę z tym”

- **Goal:** `src/browser/view/discovery-band.tsx` and `src/browser/view/end-window.tsx` draw, while „Dodaj regułę z tym” is disabled, the reason from `ADD_RULE_REASON` of `src/browser/sim/data/hints.ts` — `band` in the band, `endWindow` in the window — under the row of the buttons, in `text-secondary`, named by the button's `aria-describedby` (Choice C15), as Slice 13a's tests of `tests/view/add-rule-reason.test.mjs` ask; its look in `src/browser/run-screen.css`, where the band and the window keep theirs. `EndWindowView` stands at 193 lines of 200: the block of the discovery of the window moves into a component of its own, with no change of what it draws, before the reason enters it. Walk it in both layouts: a copy whose rule groups are all deleted at a discovery, the band and, at an end in the minute of a discovery, the window, the reason under the button and inside the page width. The table *Files of this kind* of `guidelines/coding-browser-module.md` lacks rows for `src/browser/view/controls/react-hint.tsx`, `src/browser/view/hint-moments.ts` and `src/browser/view/hint-tracker.ts`, which Slices 6 and 8 made: add them, in the form of the rows of files that are no exemplar.
- **Change:** `src/browser/run-screen.css` · `src/browser/view/discovery-band.tsx` · `src/browser/view/end-window.tsx` · `guidelines/coding-browser-module.md`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.claude/skills/loop2-play/SKILL.md` · `.runs/task-cycles/samouczek/task.md:40-40` To do · `.runs/task-cycles/samouczek/task.md:42-42` To do · Foundation entries, row 2 · `foundations/decisions.md:8474-8524` D-313 · `foundations/invariants.md:478-486` browser-view-token-values · `foundations/part_map.md:3-32` browser-view · `src/browser/run-screen.css:1-40`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/add-rule-reason.test.mjs` · `npm test -- tests/view/discovery-band.test.mjs` · `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 2 · Slice 13a

Rows of the task's *Settlements to record* that the section above names:
- row 2 — Podpowiedź stoi od początku swojej chwili do jej końca, gracz może zamknąć ją wcześniej („✕”), a pokazana raz nie wraca w tej grze na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry — raz na grę, nie na postać.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `.claude/skills/loop2-play/SKILL.md`
- `src/browser/run-screen.css:1-40`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:8516-8579` D-313
- `foundations/invariants.md:478-487` browser-view-token-values
- `foundations/part_map.md:3-33` browser-view

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 2. D-313 — a reason stands beside the disabled „Dodaj regułę z tym”, in the band and in the end-of-run window, whenever it is disabled, its text in the game's data; *Verification* gains its test | decision (change) | Settlements row 4; To do 5 | Slices 1, 13a, 16 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C15. The reason stands under the row of buttons, in the band and in the window, and the button names it by `aria-describedby` | beside the button — in the phone layout the row breaks, and the reason would stand between the two buttons | a rule of `run-screen.css` |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:40-40`)

5. Przy wyłączonym „Dodaj regułę z tym”, w pasku odkrycia i w oknie końca przejścia, zawsze, gdy przycisk jest wyłączony, stoi powód, na przykład „Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.”; jego tekst stoi w danych gry, jak treść podpowiedzi, i nie znika jak podpowiedź z punktu 3 (pytanie 3; zmienia D-313). Póki stoi okno końca przejścia, nagłówek i trzy obszary ekranu przejścia nie są pokazane (D-370), więc „+ dodaj grupę” jest zakryte, a przycisk w oknie najpierw okno zamyka (D-313); powód w oknie mówi więc o zamknięciu okna, na przykład „Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.”, a w pasku odkrycia stoi zdanie z przykładu wyżej. Powód stoi w roli `text-secondary`, jak powód wyszarzonej kontrolki (styleguide, D-289, D-40), nie w `warning`.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-42`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.

## Notes of the orchestrator

- Where your reading tool caps a page, read the following pages until each file your section names whole is read whole.
- The walk runs the game on this computer and in a real browser as `.claude/skills/loop2-play/SKILL.md` gives; take the screenshots `.the-way/task-cycle/change/ui_check.md` asks for; end the local start and remove the browser's files when done.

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
