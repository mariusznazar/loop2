# Handoff: executor of slice 13a, task samouczek

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human. Your stage is the executor of slice 13a of the plan: you make that slice and nothing else, and commit it on the branch by path.

- Worktree: `the task's worktree` — work from its root. Branch `task/samouczek`; the slice's base is `1fb26865daf5c5880823632a4789a655f05cb86c` (the head now).
- Method: `.the-way/task-cycle/change/SKILL.md`, read whole; your variant in its table is "a slice, or the retry of a slice". Read a file it names only when its step comes. You have no skill tool: a skill is read as a file.
- Frozen task: `.runs/task-cycles/samouczek/task.md` — the passages your slice needs are copied below; read more of it only where you need it, and name the reach.
- Plan: `.runs/task-cycles/samouczek/plan.md` — your section is copied below. Spec: none.
- Report: `.runs/task-cycles/samouczek/reports/executor-13a-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-13a/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read.
- Run only the focused checks your section names and others you need as focused test files. Never run the whole gate and never `npm test` with no file: the human has the full gate wait for a signal from outside the cycle. The worktree has its `node_modules` and its `.the-way`.

## Your section of the plan, word for word

### Slice 13a — Tests of hint 1 and of the reason at the disabled „Dodaj regułę z tym”

- **Goal:** Tests in two new files, failing until Slices 14 and 16, hold:
  - in `tests/view/hints-maps-screen.test.mjs` (new), built as `tests/view/maps-screen.test.mjs` builds the screen, with `hints`, a tracker of Slice 8 (`createHintTracker` of `src/browser/view/hint-tracker.ts`), among its controls (Choice C6): hint 1 standing above the list „Program:” of the first character of „Kto idzie” in the order of D-54, on the card of any open map, with its words from the data; none while the team is empty; none on the card after the next „Wejdź” of any character once it stood (the store's `send` telling the tracker `sent()`), and the hint standing again on the card when the player leaves Mapy and comes back before any „Wejdź”, as Choice C21 gives for hint 1: „The moment of 1 begins when a card of an open map with a character is drawn, which the screen Mapy tells by `standing({ mapCard: true })`, and lasts until the next „Wejdź” of any character on any map, which the store's `send` tells the tracker by `sent()` — also after the hints are brought back, when characters entered maps before.”;
  - in `tests/view/add-rule-reason.test.mjs` (new), built as `tests/view/discovery-band.test.mjs` and `tests/view/end-window.test.mjs` build the band and the window: under the row of the band's buttons, while „Dodaj regułę z tym” is disabled because the copy holds no rule group, „Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.”, and in the window „Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.”, each the text of `ADD_RULE_REASON` of `src/browser/sim/data/hints.ts` and named by the button's `aria-describedby`; none while the button is enabled.
  Each case names its fault; `decision:` lines quote the entries of rows 1 and 2 as the foundation step wrote them.
- **Change:** `tests/view/hints-maps-screen.test.mjs` · `tests/view/add-rule-reason.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/samouczek/task.md:29-29` To do · `.runs/task-cycles/samouczek/task.md:40-40` To do · Foundation entries, rows 1 and 2 · `foundations/part_map.md:3-32` browser-view · `tests/view/maps-screen.test.mjs:1-80` · `tests/view/discovery-band.test.mjs:1-140` · `tests/view/end-window.test.mjs:1-60`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/hints-maps-screen.test.mjs` and `npm test -- tests/view/add-rule-reason.test.mjs`, failing until Slices 14 and 16 · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 8

Rows of the task's *Settlements to record* that the section above names:
- row 1 — Podpowiedź mówi, co widać na ekranie i jak działa tam gra — co grzeje, co zużywa ognisko, który przycisk co robi — a nie mówi, co postać ma robić ani jaką regułę napisać.
- row 2 — Podpowiedź stoi od początku swojej chwili do jej końca, gracz może zamknąć ją wcześniej („✕”), a pokazana raz nie wraca w tej grze na żadnym urządzeniu, bo pokazane podpowiedzi zapisuje stan gry — raz na grę, nie na postać.

## What the section's *Read* names

Guideline files, each whole, and other files and ranges (where an earlier slice changed a file, find the range again by what stands in it):

- `guidelines/styleguide-browser-view.md`
- `guidelines/coding.md`
- `guidelines/testing.md`
- `src/browser/AGENTS.md`
- `tests/view/maps-screen.test.mjs:1-80`
- `tests/view/discovery-band.test.mjs:1-140`
- `tests/view/end-window.test.mjs:1-60`

Foundation entries, each whole, by identifier, with their ranges in the worktree as it stands now:

- `foundations/part_map.md:3-33` browser-view
- `foundations/decisions.md:13974-14055` D-482
- `foundations/decisions.md:59-230` D-04
- `foundations/decisions.md:3981-4068` D-207
- `foundations/decisions.md:8516-8579` D-313

#### Plan, section *Foundation entries*, the rows the *Read* names

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. (new) How does the game teach a new player? — with its *Relations* and *Verification*, its *Scope* `browser-view · simulation` (Choice C1), and the sentences of Settlements rows 1, 2, 7, 8, 9 and 11 | decision | projected entry of the definition carried in *Decisions in play*; To do 9; Settlements rows 1, 2, 7, 8, 9, 11 | Slices 1, 2, 4, 5–15 |
| 2. D-313 — a reason stands beside the disabled „Dodaj regułę z tym”, in the band and in the end-of-run window, whenever it is disabled, its text in the game's data; *Verification* gains its test | decision (change) | Settlements row 4; To do 5 | Slices 1, 13a, 16 |

The foundation entries are written (commits f698edb4, 8cec8673): row 1 is D-482, with D-04 and D-207 changed beside it; rows 2 to 8 are the changes of the entries they name, D-42 beside D-40.

#### Plan, section *Choices*, the choices the section names

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| C6. A screen draws hints only through the tracker its controls carry as `hints`; the entries give it in the game, and the existing tests that build controls without one keep their screens without hints | hints drawn by every screen from the game state alone — every existing test of the run screen, the program panel and Mapy on a new game meets frames and „✕” it never asked for | a screen built without a tracker shows no hint; the walks and the tests of the entries guard it |
| C21. „A moment ends only by the event the task names for it, never by the player leaving the screen of its place, which only stops its frame being drawn; the frame stands again on return while the moment lasts. The moments of 2, 4, 6, 7 at the band and 8 are states of the game state, read by `observe()` after each result. The moments of 3 and 5 begin at a state of the game state and, once begun in a map run, last in the tracker's page memory until their end — 3 until the copy's first rule or the run's end, 5 until the run's end. The moment of 1 begins when a card of an open map with a character is drawn, which the screen Mapy tells by `standing({ mapCard: true })`, and lasts until the next „Wejdź” of any character on any map, which the store's `send` tells the tracker by `sent()` — also after the hints are brought back, when characters entered maps before. The second place of 7 begins at the window's pick (`began(id)`) and ends at the window's close (`ended(id)`). A reload empties the page memory: a hint not yet counted as shown stands again at the next start of its moment.” | the end of a moment read from the frame no longer drawn — leaving the screen would count the hint as shown, against To do 3 („gracz, który zszedł z ekranu jej miejsca i wrócił, widzi ją znowu”); hint 1 ended by the game state holding a map run — after the hints come back the run of an earlier „Wejdź” would end it before the next one | the store's `send` calls the tracker; a reload restarts a moment held in page memory |

#### Task, To do (`.runs/task-cycles/samouczek/task.md:29-29`)

   - Podpowiedź 1: dopóki drużyna jest pusta, sekcja „Kto idzie” nie ma listy „Program:”, tylko zdanie „Drużyna nie ma jeszcze postaci. Załóż ją w Siedzibie.” (D-51, D-329), więc podpowiedź nie stoi, a jej chwila zaczyna się przy pierwszym otwarciu karty mapy z postacią. Stoi jedna, przy liście „Program:” pierwszej postaci w kolejności D-54, na karcie dowolnej otwartej mapy, a kończy ją „Wejdź” dowolnej postaci na dowolnej mapie; „Puść w pętlę” stoi tylko przy mapie rozwiązanej (`src/browser/view/maps-screen.tsx`), więc przed pierwszym „Wejdź” nie wchodzi w grę.

#### Task, To do (`.runs/task-cycles/samouczek/task.md:40-40`)

5. Przy wyłączonym „Dodaj regułę z tym”, w pasku odkrycia i w oknie końca przejścia, zawsze, gdy przycisk jest wyłączony, stoi powód, na przykład „Program nie ma grupy reguł — dodaj ją przyciskiem „+ dodaj grupę”.”; jego tekst stoi w danych gry, jak treść podpowiedzi, i nie znika jak podpowiedź z punktu 3 (pytanie 3; zmienia D-313). Póki stoi okno końca przejścia, nagłówek i trzy obszary ekranu przejścia nie są pokazane (D-370), więc „+ dodaj grupę” jest zakryte, a przycisk w oknie najpierw okno zamyka (D-313); powód w oknie mówi więc o zamknięciu okna, na przykład „Program nie ma grupy reguł — zamknij okno i dodaj ją przyciskiem „+ dodaj grupę”.”, a w pasku odkrycia stoi zdanie z przykładu wyżej. Powód stoi w roli `text-secondary`, jak powód wyszarzonej kontrolki (styleguide, D-289, D-40), nie w `warning`.

## Notes of the orchestrator

- The tracker of slice 8 is `createHintTracker` of `src/browser/view/hint-tracker.ts`; read it for its members. A screen calls `closed`, `ended`, `began` and `sent` from event handlers, never while it draws.
- The shared control `src/browser/view/controls/react-hint.tsx` was changed by slices 10 and 12. The tests of the screens slices 9 and 11 made (`tests/view/hints-run-screen.test.mjs`, `tests/view/hints-program-panel.test.mjs`) show how a screen takes the tracker among its controls.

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
