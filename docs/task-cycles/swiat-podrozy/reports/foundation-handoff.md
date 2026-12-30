# Handoff — foundation entries

Stage: the foundation step of the planned route — write the plan's *Foundation entries*, before any code. Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`) read whole, and `.the-way/task-cycle/skill/foundation_step.md` read whole; the `SKILL.md` of an element at the path it gives, when you write an entry of that element. Boundary: foundation entries only, committed; no code and no test (slice 1 writes the invariants' tests after you, so run the foundation check with `--skip-test-citations` where the method allows).

## Delegation and limits (all agents of this cycle)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never present an answer as that person's approval. Send questions back to the orchestrator; never ask the human.

- Worktree (work only here; run every command from its root; never `cd` to the main checkout): `the task's worktree`
- Process root: `.the-way`. You have no skill tool: read every method as a file. Never substitute a global skill.
- Another session works in parallel in another worktree of this repository; do not touch other worktrees. Never use bare `git stash`.
- Write all texts of the product (comments, identifiers, commit messages) in English; strings the game shows and the foundation's entries follow the repository's own convention. Commit by explicit paths, never `git add -A`.
- New decisions are numbered from D-1160 up to D-1179. Do not raise the version of the saved game state.
- Do not run the whole `tests/sim` or `tests/view` directories locally, only named files; never run the full gate (`npm test`) locally. All tests run later on GitHub.
- Before any test or build, check that at least 5 GB of memory is free; run tests in at most 2 processes; wait for a result with a loop that checks for it, never with a fixed sleep.
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script of the main checkout> -- <command>`.
- A probe that breaks code on purpose runs only with the test meant to catch it.
- The files of the cycle's record directory (`cycle.md`, other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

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

The report file named below is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file. If the write is refused, return the whole report as your answer.

Your directory for working copies: `.runs/foundation/`.

## Inputs

- Base of your commits: b86c3c01cacb63d809c97eec47d8762b6be97f5a
- Frozen task, read whole (its answered questions are the source of the entries' Rationale and Rejected): `.runs/task-cycles/swiat-podrozy/task.md`
- Plan: `.runs/task-cycles/swiat-podrozy/plan.md` (only the table below)
- Project definition, its section "Projected foundation changes": `the project definition in the author's private notes`
- New decision numbers: from D-1160, at most D-1179.
- Foundation to read, by identifier, besides what the element's method selects: D-18, D-22, D-24, D-25, D-26, D-58, D-67, D-104, D-120, D-206, D-325, D-464, D-1029; invariants `simulation-randomness`, `map-run-repeatability`; glossary `map run`. Part: `simulation`.

## The plan's table, word for word

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| Neighbouring patches are always of different lands; the camp is in the middle of a patch of the starting land | decision | Settlements to record, row 1 | Slice 1 |
| A patch of a land is about 8 tiles wide | data or code (no entry): the lands' data | Settlements to record, row 2 | Slice 1 |
| The bounds of a land are the spread of the numbers of its maps of today | data or code (no entry): the lands' data | Settlements to record, row 3 | Slice 1 |
| A map of a land keeps within the bounds only in what it gives; in a journey resources always renew | decision | Settlements to record, row 4 | Slices 1 and 2 |
| A tile draws from a half of the bounds that moves with the distance, full hardness from the 40th tile, never outside the bounds | decision | Settlements to record, row 5 | Slice 1 |
| Distance is the fewest steps and a journey's way also leads over unrevealed tiles | decision | Settlements to record, row 6 | Slice 2 |
| Nothing lies on the camp tile | decision | Settlements to record, row 7 | Slice 1 |
| The saved journey world holds the seed, the revealed tiles and the state of those alone that miss something | decision | Settlements to record, row 8 | Slice 2 |
| One seed gives one tile at one place in any order of discovery | invariant, method test; checked by the journey tiles' test of slice 1 | Settlements to record, row 9 | Slice 1 |
| The term for a land of a journey, apart from a region of maps | glossary term | Settlements to record, row 10 | Slices 1 and 2 |
| What world does a journey go through? — the first sentence, as a description of the world | decision | projected entry of the project definition | Slices 1 and 2 |
| Whose are the lands of a journey? — whole without the attacks of creatures | decision | projected entry of the project definition | Slice 1 |
| What grows harder with the distance from the camp? — whole | decision | projected entry of the project definition | Slice 1 |
| `journey` | glossary term | projected entry of the project definition | Slices 1 and 2 |
| `simulation-randomness` — the seed of a journey's world joins the allowed sources | invariant, changed; method test, `tests/sim/simulation-randomness.test.mjs` | the task's *Decisions in play* | Slice 1 |

## The task's settlement rows, word for word

## Settlements to record

Candidates: 10 shown, 10 accepted — 2026-12-30

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Dwa płaty obok siebie to zawsze różne krainy, a obóz leży w środku płatu Lasu. | decision | pytanie „Jak duże są krainy…” z *Not chosen* | losowałby krainę płatu bez zakazu powtórki |
| 2 | Płat krainy ma około 8 kafelków szerokości. | data or code: dane krain | pytanie „Jak duże są krainy…” z *Not chosen* | wybrałby własną wielkość |
| 3 | Granice liczb krainy to rozpiętość liczb jej dzisiejszych map. | data or code: dane krain | pytanie „Jakie są granice…” z *Not chosen* | poszerzyłby granice, żeby kafelki bardziej się różniły |
| 4 | Mapa krainy ma się mieścić w granicach tylko tym, co podaje; brak odnawiania na mapie jest dozwolony, a w podróży zasoby zawsze się odnawiają. | decision | pytanie „Co z mapami, które nie podają…” z *Not chosen* | uznałby wyręb za błąd danych albo wyłączył odnawianie w podróży |
| 5 | Liczby kafelka losują się z połowy granic, która przesuwa się z odległością, z pełną trudnością od 40. kafelka, i nigdy nie wychodzą poza granice. | decision | pytanie „Które liczby rosną…” z *Not chosen* | dałby liczbom rosnąć bez końca albo ustaliłby inne tempo |
| 6 | Odległość to najmniejsza liczba kroków, a droga w podróży prowadzi też przez kafelki nieodkryte. | decision | pytanie „Czy odległość liczy się…” z *Not chosen* | prowadziłby drogę tylko przez odkryte kafelki |
| 7 | Na kafelku obozu nie ma niczego do zebrania. | decision | pytanie „Co leży na kafelku obozu?” z *Not chosen* | wylosowałby na nim zasoby jak w Lesie |
| 8 | Zapis świata podróży trzyma ziarno, odkryte kafelki i stan tylko tych, z których coś ubyło; reszta odtwarza się z ziarna. | decision | pytanie „Co z odkrytego świata…” z *Not chosen* | zapisałby całe kafelki, jak na mapie |
| 9 | To samo ziarno daje w danym miejscu ten sam kafelek niezależnie od kolejności odkrywania. | invariant | punkt 4 *To do*; wynika z odpowiedzi na pytanie „Co z odkrytego świata…” | losowałby kafelki po kolei odkrywania, więc świata nie dałoby się odtworzyć |
| 10 | Kraina to wzór w danych gry, z którego powstają kafelki podróży, a nie region map na ekranie Mapy, choć zakładka nazywa się tam „Krainy”. | glossary term | the project definition, „Touched parts and decisions”: „kraina podróży to coś innego niż region” | użyłby jednego słowa na region i na krainę |

## Output

Commits on the task branch and your report at `.runs/task-cycles/swiat-podrozy/reports/foundation-report.md`, which gives each entry its row of the plan and its identifier.
