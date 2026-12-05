# Handoff: executor of slice 5, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 5 of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `b9a8db6d539629dc3635b61bbd895136f0e1049d` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-5-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-5/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 5 — Tests of the hint frame, a shared control

- **Goal:** The tests of the shared control of the hint stand, failing until Slice 6 makes `src/browser/view/controls/react-hint.tsx`: in `tests/view/shared-controls.test.mjs`, a case of `ReactHints({ hints, onClose, onShown, over })` — `hints` a list of `{ id, text }`, `over` the element of a layer lying over the stack or null, drawn as one stack in one place of no height (`div.hint-place`), each hint an `aside.hint` holding `p.hint-text` with its text and „✕”, the shared plain button with the label „Zamknij podpowiedź”, whose click calls `onClose(id)`; an empty list draws nothing; in `tests/view/hint-frame.test.mjs` (new), on the document imitation with boxes laid by the test as `tests/view/rule-window.test.mjs` lays them: `onShown(id)` called once for each hint once it stands in a shown page, and not while an ancestor holds `hidden`; each element a player reaches by the keyboard or the mouse that comes after the frame in its area and whose box lies under the frame's box taken out of reach by `inert` while the frame stands and given back when it goes, and none whose box lies elsewhere; and, with `over` given, as Choice C18 gives word for word: „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” — so the cases hold nothing inside `over` taken out of reach, „✕” of a frame whose box lies under `over`'s box taken out of reach and given back when `over` goes, and `onShown` not called while every frame's box lies whole under `over`'s box, then called once a part of it lies outside. Each case names the fault it catches; `decision:` lines quote the new decision of row 1 and D-44 as the foundation step wrote them. This slice leaves both files failing until Slice 6.
- **Change:** `tests/view/shared-controls.test.mjs` · `tests/view/hint-frame.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:33-33` To do · `.runs/task-cycles/samouczek/task.md:35-35` To do · `.runs/task-cycles/samouczek/task.md:42-43` To do · Foundation entries, rows 1, 5 and 8 · `foundations/invariants.md:1198-1206` document-test-memory-limit · `foundations/part_map.md:3-32` browser-view · `tests/view/shared-controls.test.mjs:1-110` · `tests/view/rule-window.test.mjs:1-90`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/shared-controls.test.mjs` and `npm test -- tests/view/hint-frame.test.mjs`, failing on the cases of the hint only · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.
- row 5 — Kliknięcie komórki zdrowia otwiera objaśnienie, co obniża zdrowie i jak szybko, z liczbami z danych gry, tak jak D-450 daje je temperaturze, sytości i energii natury.
- row 8 — Przywrócona podpowiedź wraca przy następnej swojej chwili, czytanej bez słowa „pierwszy”, a podpowiedź 7, której pasek odkrycia ogniska drugi raz nie przychodzi, po przywróceniu staje też w oknie reguły przy czynności wytwarzania, zapalania albo zasilania ogniska.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `tests/view/shared-controls.test.mjs:1-110`
- `tests/view/rule-window.test.mjs:1-90`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/invariants.md:1198-1207` document-test-memory-limit
- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:13974-14055` D-482
- `foundations/decisions.md:59-230` D-04
- `foundations/decisions.md:3981-4068` D-207
- `foundations/decisions.md:5193-5217` D-44
- `foundations/decisions.md:5123-5143` D-40
- `foundations/decisions.md:5159-5177` D-42

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. (new) How does the game teach a new player? — with its *Relations* and *Verification*, its *Scope* `browser-view · simulation` (Choice C1), and the sentences of Settlements rows 1, 2, 7, 8, 9 and 11 | decision | projected entry of the definition carried in *Decisions in play*; To do 9; Settlements rows 1, 2, 7, 8, 9, 11 | Slices 1, 2, 4, 5–15 |
| 5. D-44 — the health cell is built of the kind of the button of a cell of the body row too; the hint frame is a shared control the screens build every hint from | decision (change) | To do 6; To do 8 | Slices 1, 5, 6, 18, 19 |
| 8. D-40 — `window-frame` also means the frame of a hint of the tutorial, a block lying over the screen beneath it | decision (change) | To do 8; *Decisions in play*, D-40 | Slices 1, 5, 6 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C18. „While a window of a rule stands in the column of the program, it lies over the stack of hints of that column: the parts of the frames under the window are hidden by it; the controls of a frame whose boxes lie under the window's box are out of the reach of the keyboard and the mouse while the window stands, and a frame takes nothing inside the window out of reach; a frame counts as having stood only while some part of its box lies outside the window's box, so a frame the window covered whole through its moment spends nothing; when the window closes the stack stands whole again.” | the stack over the window — „+ reguła” opens the window under the new first rule, right under the stack's place, at the very moment hint 8 begins (and hint 5 at the second rule), so the frames would cover the window's header with its „✕” and the cells the player is about to pick, and take them out of reach | while a rule is written, the lower part of a hint is hidden and its „✕” may be out of reach until the window closes; the stack is drawn under one more layer |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:33-33`)

   Każda podpowiedź leży w ramce nad ekranem, przy elemencie, którego dotyczy, nad tym, co stoi obok, i niczego nie przesuwa; zakrywa część tego, co pod nią, aż jej chwila minie albo gracz ją zamknie „✕” (pytanie 9). Ramka nie jest obszarem ekranu przejścia, więc zdanie D-311 o tym, co obszar świata trzyma od góry, się nie zmienia. To, nad czym ramka leży, jest poza zasięgiem klawiatury i myszy, dopóki ona stoi, tak jak D-288 daje to wierszom, nad którymi leży okno reguły („the rows it lies over are out of the reach of the keyboard and the mouse while it stands”), a „✕” ramki jest w zasięgu klawiatury, myszy i dotyku.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:35-35`)

3. Podpowiedź stoi od początku swojej chwili do jej końca, a gracz może zamknąć ją wcześniej przyciskiem „✕”. Pokazana raz nie wraca w tej grze, na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry; raz na grę, nie na postać, tak jak Zrozumienie jest jedno dla gracza (D-119). Zmiana kształtu zapisanego stanu gry podnosi wersję zapisu, więc gra odrzuca każdy zapis wcześniejszej wersji i zaczyna od nowa (D-206, niezmiennik `save-version`) (pytanie 4). Podpowiedź liczy się jako pokazana, gdy kończy się jej chwila albo gracz ją zamknie, i tylko wtedy, gdy choć raz stała na ekranie; do tego czasu gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu. Chwila, która minęła, zanim podpowiedź stanęła na ekranie — przy szybkim tempie albo gdy w minucie odkrycia przejście się kończy i okno końca stoi zamiast paska odkrycia (D-122) — podpowiedzi nie zużywa; tak samo chwila, przez którą miejsce podpowiedzi było cały czas zakryte, na przykład przez okno końca przejścia.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:42-43`)

7. Podpowiedzi, powód z punktu 5 i objaśnienie zdrowia stoją w obu układach (D-396): w układzie telefonu przy obszarze strony 360 px nie przewijają niczego w bok, ramka podpowiedzi mieści się w szerokości ekranu, także w oknie reguły, które w tym układzie zajmuje szerokość ekranu (D-288), i żaden ich tekst nie wychodzi poza ramkę, a każda ich kontrolka, „✕” podpowiedzi i komórka zdrowia też, ma cel dotyku co najmniej 48 × 48 px.
8. Styleguide (`guidelines/styleguide-browser-view.md`) dostaje regułę wyglądu podpowiedzi w obu układach — z tym, co ramka podpowiedzi może zakryć, a czego nie, i z rolą jej ramki, która leży nad ekranem (pytanie 9; `window-frame` znaczy dziś „this block is a window lying over the screen beneath it”, D-40) — a strona kitchen-sink pokazuje podpowiedź, jak reguła „The kitchen-sink page” każe dla wspólnej kontrolki (D-45); regułę pisze się skillem `the-way-maintain-styleguide`.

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
