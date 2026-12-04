# Handoff: executor of slice 9, task pierwsze-narzedzie

## Delegation and boundary

The person who requested this cycle has delegated intermediate choices to the orchestrator. Send your questions back to the orchestrator; never ask the human, and never label an answer as the human's approval. Your stage is the executor of one slice: make this slice alone, commit it by path, and return before any review.

- Worktree: `the task's worktree` — work from its root. Branch `task/pierwsze-narzedzie`.
- Method: `.the-way/task-cycle/change/SKILL.md`, variant: "a slice, or the retry of a slice".
- Slice 9. Base of the slice: `ad48f5e4eaa0f3049987d6028cb458f955fda17e`. Head you start from: `ad48f5e4eaa0f3049987d6028cb458f955fda17e`.
- Frozen task: `docs/task-cycles/pierwsze-narzedzie/task.md` (sha256 8e29635210a1200e). Plan: `docs/task-cycles/pierwsze-narzedzie/plan.md`. Spec: none. Read of both only what stands below or what *Read* names.
- Trust boundary of the task: `src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`. The plan marks no risk on this slice.
- Operation that cannot be undone: none.
- Report: `docs/task-cycles/pierwsze-narzedzie/reports/executor-9-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file even where your harness advises returning findings as text.
- Your directory for working copies: `.runs/executor-9/`.
- `cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.
- This computer is low on memory. Run the focused checks of the slice, one command at a time; never the whole suite (`npm test` with no file), and no test in the background beside another.
- The dependencies of the worktree are installed.

## Notes of the orchestrator

- The entries your goal makes true (D-293, D-387, D-374) stand; you write no foundation entry.
- Slices 1 to 8 are made. Slice 8 gave the simulation's one computation: `actionMinutes(base, action, skills, item?, gear?)` in `src/browser/sim/skills.ts` takes the minutes of the tool of the gear off before the floor, and `actionTarget(action)` there gives the resource of „Zbierz” as the target. The toporek's row stands in `src/browser/sim/data/items.ts` under the identifier `stoneHatchet`; no code outside the data names it.
- The two view callers of `actionMinutes` pass no gear yet: `src/browser/view/program-editor.ts` (about line 887) and `src/browser/view/item-target-pick.ts` (about line 73).
- For the walk, a state with a toporek in a pocket is composed as `.claude/skills/loop2-play/SKILL.md` gives; the first toporek is made by „Wytwórz” from 1 stone, 1 stick and 1 rope, and a composed saved game state may hold a piece of it in a pocket, which the load of version 17 admits.

## Your section of the plan, word for word (from `plan.md`)

### Slice 9 — the time the program editor shows with a toporek in a pocket

- **Goal:** During a map run, the program editor shows beside a rule's action the time one carrying out takes as the simulation computes it for the character of the map run, the toporek included (D-293, D-387, D-374).
  - **What the player reads:** with a toporek in a pocket, the row of the rule „Zbierz — Patyk” and the action chosen in its panel read the minutes of the gathering less the toporek's minutes, such as „6 min”. „Zbierz — Jagoda”, the bare cell „Zbierz” of the pick of actions, and every time outside a map run read as today.
  - **How the view gets it:**
    - `actionTime` in `src/browser/view/program-editor.ts` takes the action's target, the item or the resource, and calls the one computation of the simulation that Slice 8 gives, with the character of the map run, its gear included.
    - `itemTargetTime` in `src/browser/view/item-target-pick.ts` calls the same computation in the same way.
    - The callers in `src/browser/view/rule-list.tsx` and `src/browser/view/rule-panel.tsx` pass the target of a gathering too.
    - No code of the view names the tool, its minutes or its rule (Choices, row 13).
  - **Size:** `src/browser/view/program-editor.ts` stands at about 787 lines of code against the 800 of D-425, so the change replaces the call it holds and adds no more lines than that needs.
  - **Tests:** a new test file, `tests/view/hatchet-time.test.mjs`, holds the cases; the cases of time in the tests of the editor still pass.
  - **Walk:** this slice walks through the row and the panel of „Zbierz — Patyk” and „Zbierz — Jagoda” during a map run with a toporek in a pocket and with none.
- **Change:** `src/browser/view/program-editor.ts` · `src/browser/view/item-target-pick.ts` · `src/browser/view/rule-list.tsx` · `src/browser/view/rule-panel.tsx` · `tests/view/hatchet-time.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1369-1528` Program editor · The window of a rule and of a rule group ·
  `docs/task-cycles/pierwsze-narzedzie/task.md:31-31` To do · `docs/task-cycles/pierwsze-narzedzie/task.md:204-205` Settlements to record ·
  `foundations/decisions.md:10175-10206` D-293 · `foundations/decisions.md:6768-6787` D-387 · `foundations/decisions.md:7836-7848` D-374 · `foundations/decisions.md:10884-10900` D-363 · `foundations/decisions.md:854-872` D-425 ·
  `foundations/invariants.md:236-247` content-identifiers · `foundations/invariants.md:1428-1437` function-and-file-size · `foundations/part_map.md:3-32` browser-view ·
  `src/browser/sim/skills.ts:135-190` · `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first in `tests/view/hatchet-time.test.mjs`, then `npm test -- tests/view/hatchet-time.test.mjs` · `npm test -- tests/view/program-editor.test.mjs` · `npm test -- tests/view/gear-editor.test.mjs` · `npm test -- tests/view/pressure-pick.test.mjs` · `npm test -- tests/view/suppressed-pick.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py`
- **Depends on:** Slice 5 · Slice 8

## The plan's *Choices* your section names, word for word

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| 13. The editor's time takes the action's target and the run's character and calls the simulation's computation; the bare cell of a verb keeps the time of the verb with no target | a time of the editor computed from the skills alone, as today — it shows 10 min where a gathering takes 6 | a change of the editor's calls and its tests |

## Read, with the current ranges

Where a range below differs from the one in the section above, the range below holds. A file marked whole is read whole.

- `guidelines/coding.md` — whole
- `guidelines/coding-browser-module.md` — whole
- `guidelines/testing.md` — whole
- `src/browser/AGENTS.md` — whole
- `guidelines/styleguide-browser-view.md:1369-1528` Program editor
- The window of a rule and of a rule group
- `foundations/decisions.md:10184-10214` D-293
- `foundations/decisions.md:6768-6790` D-387
- `foundations/decisions.md:7843-7856` D-374
- `foundations/decisions.md:10893-10908` D-363
- `foundations/decisions.md:854-871` D-425
- `foundations/invariants.md:236-246` content-identifiers
- `foundations/invariants.md:1428-1436` function-and-file-size
- `foundations/part_map.md:3-32` browser-view
- `src/browser/sim/skills.ts:135-190`
- `.claude/skills/loop2-play/SKILL.md` — whole

## Passages of the task, word for word (from `task.md`)

### `task.md:31-31` To do

5. „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, więc lepszy egzemplarz skraca je bardziej: liczba rodzaju w danych, środek przedziału, to 4 minuty, czyli 6 minut zamiast 10; szerokość przedziału losu i premię za poziom umiejętności wytwórcy ustala cykl, jak przy tłuku (dokument zadania 10, pytanie 3). Czynność trwa co najmniej minutę gry (D-374, rozszerzony o narzędzie). Każdy egzemplarz toporka skraca zbieranie co najmniej o jedną minutę gry, więc najgorszy toporek też daje przewagę: przy wstępnym środku 4 minut przedział losu przy pierwszym poziomie umiejętności wytwórcy nie schodzi poniżej 1 minuty, więc jego połowa ma najwyżej 3 minuty, a cykl, zmieniając liczby toporka według pytania 4, nie przesunie dolnego końca przedziału poniżej 1 minuty. Ta granica trafia do D-387, więc jest wymaganiem gry, którego pilnuje test, a nie wstępną liczbą jak liczby toporka (*Settlements to record*, wiersz 16). Wywód stoi na celu definicji („zużywalnym przedmiotom dającym przewagę”, definicja, *Goal*), na ustawieniu wspólnym pytania 1 („narzędzie daje tylko przewagę”, postawionym przeciw narzędziu wymaganemu) i na tym, że gra liczy minuty czynności w całych minutach (fakt z kodu na 71cb1f1c: `actionMinutes` w `src/browser/sim/skills.ts` odejmuje od minut z danych całe minuty gałęzi), więc najmniejsza przewaga w czasie to minuta; przyjął go Mariusz przez doradcę dnia, 2026-11-30: „3: przyjmuję”. Szansa zbioru, liczba sztuk, „Wprawne oko” i „Pełna garść” zostają bez zmiany (pytanie 2, punkt 4).

### `task.md:204-205` Settlements to record

| 1 | „Zbierz — Patyk” z toporkiem w kieszeni trwa krócej o liczbę egzemplarza toporka, a szansa, liczba sztuk, „Wprawne oko”, „Pełna garść”, „Obchód — Patyk” i zbieranie innych surowców zostają bez zmiany. | sentence of D-387 | Pytanie 1 (Not chosen: b, c), pytanie 2, punkty 4 i 4.1 (Not chosen tam) — wybór Mariusza | czy toporek skraca czas, czy podnosi szansę zbioru, i czy skraca też „Obchód — Patyk” |
| 2 | Czynność skrócona kupionymi gałęziami albo narzędziem trwa co najmniej minutę gry. | sentence of D-374 | Pytanie 2, punkt 4 a (Not chosen tam) — wybór Mariusza | czy podłoga jednej minuty obejmuje zbieranie skrócone toporkiem z wysokim losem i premią wytwórcy |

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
