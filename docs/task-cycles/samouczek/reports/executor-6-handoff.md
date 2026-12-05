# Handoff: executor of slice 6, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 6 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `847b26286940443357670b02612d3d97e183cddc` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-6-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-6/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 6 — The hint frame, its look in both layouts and its sample on the kitchen-sink page

- **Goal:** `src/browser/view/controls/react-hint.tsx` (new) makes `ReactHints` as Slice 5's tests ask — a stack of hints in one place of no height, each `aside.hint` with `p.hint-text` and „✕”, the shared `ReactButton` labelled „Zamknij podpowiedź”; `onShown` once a hint stands in a shown page; the reachable elements after it whose boxes lie under its box made `inert` while it stands and given back when it goes, measured as `useCoverBelow` of `src/browser/view/rule-window.tsx` measures, with the `liesUnder` that file exports, `rule-window.tsx` itself unchanged; with `over`, a layer lying over the stack, as Choice C18 gives word for word: „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” It knows nothing of the game: it takes texts and identifiers. Its look stands in `src/browser/styles.css`, as the rule of Slice 1 gives: the place of no height with the frame lying under it as a layer (`position: absolute`), as wide as the area it lies in; background `panel`, text in `text-secondary`, frame in `window-frame` of `--frame-width`, no shadow; „✕” at the right end of the first line; in the phone layout, in a block `@media (width < 1280px)` with its D-396 comment, the frame within the page width and „✕” holding `--touch-target-min`; every value from the tokens, none new. The kitchen-sink page shows the hint, from values made up on the page, at rest and with two hints in one stack, in `src/browser/kitchen-sink/hint-samples.tsx` (new), mounted by `src/browser/kitchen-sink/kitchen-sink.tsx`, its sample layout, if any, in `src/browser/kitchen-sink/kitchen-sink.css`. The running product shows no hint before Slice 10, which walks the frame through what To do 1 (its last paragraph), To do 3 and To do 7 ask. The entry of the hint frame in the rule „States of shared controls” of `guidelines/styleguide-browser-view.md` names no path of a component yet, since the file did not exist when the rule was written: add the path of `src/browser/view/controls/react-hint.tsx` to it, as that rule asks for a component that departs from its list of states, and change nothing else of the file. The rule of the styleguide „Focus does not fall to the page” holds for „✕” of a hint too.
- **Change:** `src/browser/view/controls/react-hint.tsx` · `src/browser/styles.css` · `src/browser/kitchen-sink/hint-samples.tsx` · `src/browser/kitchen-sink/kitchen-sink.tsx` · `src/browser/kitchen-sink/kitchen-sink.css` · `guidelines/styleguide-browser-view.md`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:33-33` To do · `.runs/task-cycles/samouczek/task.md:42-43` To do · Foundation entries, rows 5 and 8 · `foundations/decisions.md:5176-5189` D-45 · `foundations/invariants.md:478-486` browser-view-token-values · `foundations/invariants.md:488-496` browser-view-focus-outline · `foundations/invariants.md:518-526` application-build-kitchen-sink · `foundations/part_map.md:3-32` browser-view · `src/browser/view/controls/react-button.tsx` · `src/browser/view/rule-window.tsx:55-170` · `src/browser/kitchen-sink/control-samples.tsx:1-80`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hint-frame.test.mjs` · `npm test -- tests/view/shared-controls.test.mjs` · `npm test -- tests/view/rule-window.test.mjs` · `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm test -- tests/invariants/test_browser_view_focus_outline.py` · `npm test -- tests/invariants/test_application_build_kitchen_sink.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Kliknięcie komórki zdrowia otwiera objaśnienie, co obniża zdrowie i jak szybko, z liczbami z danych gry, tak jak D-450 daje je temperaturze, sytości i energii natury.
- row 8 — Przywrócona podpowiedź wraca przy następnej swojej chwili, czytanej bez słowa „pierwszy”, a podpowiedź 7, której pasek odkrycia ogniska drugi raz nie przychodzi, po przywróceniu staje też w oknie reguły przy czynności wytwarzania, zapalania albo zasilania ogniska.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- `src/browser/view/controls/react-button.tsx`
- `src/browser/view/rule-window.tsx:55-170`
- `src/browser/kitchen-sink/control-samples.tsx:1-80`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/decisions.md:5218-5232` D-45
- `foundations/invariants.md:478-487` browser-view-token-values
- `foundations/invariants.md:488-497` browser-view-focus-outline
- `foundations/invariants.md:518-527` application-build-kitchen-sink
- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:5193-5217` D-44
- `foundations/decisions.md:5123-5143` D-40
- `foundations/decisions.md:5159-5177` D-42

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 5. D-44 — the health cell is built of the kind of the button of a cell of the body row too; the hint frame is a shared control the screens build every hint from | decision (change) | To do 6; To do 8 | Slices 1, 5, 6, 18, 19 |
| 8. D-40 — `window-frame` also means the frame of a hint of the tutorial, a block lying over the screen beneath it | decision (change) | To do 8; *Decisions in play*, D-40 | Slices 1, 5, 6 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C18. „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” | the stack over the window — „+ reguła” opens the window under the new first rule, right under the stack's place, at the very moment hint 8 begins (and hint 5 at the second rule), so the frames would cover the window's header with its „✕” and the cells the player is about to pick, and take them out of reach | while a rule is written, the lower part of a hint is hidden and its „✕” may be out of reach until the window closes; the stack is drawn under one more layer |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:33-33`)

   Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). Ramka nie jest obszarem ekranu przejścia, więc zdanie D-311 o tym, co obszar świata trzyma od góry, się nie zmienia. To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły („the rows it lies over are out of the reach of the keyboard and the mouse while it stands”), a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-43`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.
8. Styleguide (`guidelines/styleguide-browser-view.md`) dostaje regułę wyglądu podpowiedzi w obu układach — z tym, co ramka podpowiedzi może zakryć, a czego nie, i z rolą jej ramki, która leży nad ekranem (pytanie 9; `window-frame` znaczy dziś „this block is a window lying over the screen beneath it”, D-40) — a strona kitchen-sink pokazuje podpowiedź, jak reguła „The kitchen-sink page” każe dla wspólnej kontrolki (D-45); regułę pisze się skillem `the-way-maintain-styleguide`.

## Notes of the orchestrator

- The tests slice 5 made (`tests/view/hint-frame.test.mjs`, new cases at the end of `tests/view/shared-controls.test.mjs`) read „the area” of a frame as its nearest ancestor with the class `screen-area`, and lay boxes as `tests/view/rule-window.test.mjs` does. Make the control as those cases ask; where a case asks something the product cannot or should not hold, say so in your report rather than working around it.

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
