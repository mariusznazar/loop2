# Handoff: executor-15

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-15-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-15/`.
- Do not read `cycle.md` or other files of the record directory beyond those named here. The reconciliation report named in a *Read* is `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md`.
- The ranges of decisions below are those of the worktree now; where a range of code or tests has moved, find it by name.

## Settled by the day's advisor (not yet confirmed by the project's author)

Before the merge the quick `progression` measurement is the one that counts, and the task's limits count quick measurements of every map; `--full` is never run in this cycle. New maps get layouts from pictures the game already has, no new drawing. Each reference program counts only for the archetype it names, and the results of the mage's maps stay the same to the digit: a moved one is a fault of the instrument, never a reason to tune a number.

## Limits of this computer

- Before every run of tests or of a build, check that at least 5 GB of memory are free. Tests run in at most 2 processes at a time.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A balance measurement of every map goes the same way.
- The full gate (`npm test` with no file) is not run on this computer.
- Never run a test or a build while a measurement runs in the same worktree, or the other way round: their builds remove each other's `dist`.
- One browser at a time, headless, only with at least 6 GB of memory free. This holds for the walk of your change too.
- The full measurement of the base `c33cc25a` is `.runs/pomiary/full/progression-c33cc25a.txt`.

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


## Your section of the plan, word for word

### Slice 15 — Each rung that stayed has a layout of its own

- **Goal:** Each rung that Slice 14 left in the data has a layout of its own in place of its opener's, made only from pictures its kind of place already has, with no new drawing, and other elements or places than every map of that kind. `tests/view/scene-frost-contrast.test.mjs` holds its worst ground in the four states, measured on screenshots of the built game as the comment there gives, `tests/view/scene-look.test.mjs` and
  `tests/view/drawings-list.test.mjs` its light and landscape. The slice walks each rung in the built game, on the computer and on the phone: its circle and page on the screen Mapy with its texts, and its scene; it covers what Slice 14 left to it. For the description of the request it pushes, by the skill, a screenshot of each rung and gives the links. After the slice `tests/view/scene-landscape.test.mjs` and the three files above pass; a file of a kind whose rung
  was dropped does not change.
- **Change:** `src/browser/sim/data/map-rows-orders.ts` · `src/browser/sim/data/landscape-words.ts` · `src/browser/sim/data/scene-landscape.ts` · `src/browser/sim/data/landscape-slope.ts` · `src/browser/sim/data/landscape-ridge.ts` · `src/browser/sim/data/landscape-pack.ts` ·
  `tests/view/scene-frost-contrast.test.mjs` · `tests/view/scene-look.test.mjs` · `tests/view/drawings-list.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:60-72` To do, item 2, texts of the rungs and dropping of a rung · `foundations/decisions.md:14169-14182 D-314` · `foundations/decisions.md:6869-6884 D-464` · `foundations/decisions.md:14787-14798 D-621` · `foundations/decisions.md:14800-14817 D-622` · `foundations/invariants.md:396-405` map-run-layout · `foundations/invariants.md:1357-1365` scene-picture-coverage · `foundations/part_map.md:37-53` simulation, part map · `foundations/part_map.md:3-35` browser-view, part map · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code · `guidelines/styleguide-browser-view.md:1797-1841` The screen Mapy · `guidelines/styleguide-browser-view.md:1881-1950` The screen of a map run · `.claude/skills/loop2-scene-art/SKILL.md:6-38` loop2-scene-art · `.claude/skills/loop2-scene-art/SKILL.md:502-604` Landscapes, light and weather, and The still pictures of the kinds of place · `.claude/skills/loop2-play/SKILL.md:6-115` loop2-play to Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · `.claude/skills/loop2-play/SKILL.md:481-645` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:646-698` Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:756-782` End the check, and What this start cannot check · `tests/view/layout-rules.mjs` · `tests/view/scene-landscape.test.mjs:196-310` the rules the layouts of the data keep
- **Model:** strongest — layouts are designed by eye within the rules of a layout
- **Risk:** none
- **Checks:** `npm run typecheck`; `npm run build`; `npm test --` with each of `tests/view/scene-landscape.test.mjs`, `tests/view/scene-frost-contrast.test.mjs`, `tests/view/scene-look.test.mjs`, `tests/view/drawings-list.test.mjs`, `tests/sim/map-landscapes.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`; the walk
- **Depends on:** Slice 14

## Passages your section names, word for word


### task.md:60-72

     Teksty szczebli. Żadne zdanie nie powtarza zdania mapy, z której szczebel wyrasta; pilnuje tego `tests/sim/data.test.mjs` (test o szczeblach, 6f6a61a5), a cykl dopisuje cztery szczeble do jego listy:

     | Szczebel | Zdanie warunku | Krótkie zdanie | Po rozwiązaniu |
     |---|---|---|---|
     | „Las — polana II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 9 sznurów zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i dziewięć sznurów zrobionych na miejscu.” | „Las — polana II rozwiązany” |
     | „Zbocze — rumowisko II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 5 toporków zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i pięć toporków zrobionych na miejscu.” | „Zbocze — rumowisko II rozwiązane” |
     | „Zbocze — przełęcz II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz czapka, kaftan i nogawice z włókna zrobione na tej mapie, w otoczeniu −10 °C, które postać ma w chwili rozwiązania” | „Cztery godziny na mrozie bez jednej zmiany programu i komplet ubrań z włókna zrobiony na miejscu.” | „Zbocze — przełęcz II rozwiązane” |
     | „Las — wilczy trop II” | „240 minut bez utraty zdrowia od zimna i głodu i bez zmiany programu oraz 6 noży z kła zrobionych na tej mapie, które postać ma w chwili rozwiązania” | „Cztery godziny bez jednej zmiany programu i sześć noży z kłów wilka zrobionych na miejscu.” | „Las — wilczy trop II rozwiązany” |

     „Zbocze — przełęcz II” różni się od swojej mapy samą temperaturą, więc zdanie warunku podaje temperaturę otoczenia. Liczba idzie za strojeniem, a słowa „na mrozie” zostają tylko przy temperaturze poniżej 0 °C; inaczej krótkie zdanie mówi „w chłodzie”.
   - Osiem map idzie w jednym cyklu. Cztery mapy podstawowe i ich liczniki powstają i stroją się najpierw, szczeble na końcu; szczeble są w tym zadaniu dodatkiem (Q16).
   - **Gdy strojenie się przeciąga**, cykl oddaje cztery mapy podstawowe, a wszystkie szczeble pomija bez pytania i mówi o tym w opisie prośby (Q16). Znak: cykl liczy pełne pomiary `progression` od pierwszego, w którym stoi któraś mapa zamówienia, i szósty z nich nie jest zdany (punkt 8). Potem stroi już tylko mapy podstawowe. Szybkie sprawdzenia pojedynczej mapy się nie liczą. Nie liczą się też pełne pomiary, których nie zdała tylko „Las — wyręb II”, „Las — wataha II” albo „Las — wataha III”; strojenie z punktu 5 ma własną granicę. Sześć jest wartością początkową tego cyklu, nie wymaganiem gry.
   - **Gdy zmiana jest za duża**, pierwszy wypada szczebel sznurów, bo różni się od swojej mapy jednym sznurem (Q16).

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
