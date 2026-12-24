# Handoff - executor of slice 27

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-27-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-27/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 27 — no action and no creature without its own picture

- **Goal:** The invariant `scene-picture-coverage` says of the actions of a fight and of the creatures what it says today of resources (Foundation entries, row 19), with its tests written here. The group of the fight stands in a file of its own, `tests/view/fight-coverage.test.mjs`: every action with `combat` or `alsoInCombat` in the data has a movement no other shares; one that uses a thing, by `strikes` or `heals`, has the picture of each such thing, and one that uses none needs none; every creature has a movement for each thing it does. It reads the data and no list of names, and an action or a creature added without a movement fails it. The test of the whole, `tests/view/action-coverage.test.mjs`, goes over every action of the game. Its temporary list holds only what task 7 or task 8 owes while it is not merged, each entry with the task that owes it, „Załóż” and the dressing and the compress of „Ucisk” among them while they are not in; an entry whose picture exists fails the test, so the list empties itself. Slice 8 took „Załóż” and the pictures of the dressing and the compress from the branch of task 8, so the sentences of D-720 and D-832 that state their exception are untrue: change them by `.the-way/elements/decisions/skill/SKILL.md`, and keep their entries off the temporary list. Since the second merge of `main`: partly done by main. The invariant `scene-picture-coverage` already covers every action outside a fight, and `tests/view/doing-movements.test.mjs` holds it, „Załóż” included. Left: the sentence for the actions of a fight and the creatures, and `fight-coverage.test.mjs`. Tasks 7 and 8 owe nothing any more, so the temporary list of `action-coverage.test.mjs` would be empty: the test can go without a list. D-720's sentence on „Załóż” is true of the merged code and is quoted by a test. D-832's sentence on a thing of „Ucisk” with no picture is no longer an exception waiting for task 8; it holds for a future item. D-720 is at line 14455, the invariant at 1357.
- **Change:** `foundations/invariants.md` · `tests/view/fight-coverage.test.mjs` · `tests/view/action-coverage.test.mjs` · `tests/view/fight-movements.test.mjs` · `foundations/decisions.md`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:68-73` To do 9 · `docs/task-cycles/walka-cios-po-ciosie/task.md:292-310` Settlements to record · `docs/task-cycles/walka-cios-po-ciosie/spec.md:123-129` choice 5, the tests · `foundations/invariants.md:1347-1356` scene-picture-coverage · `.the-way/elements/invariants/skill/SKILL.md` · `tests/view/scene-props.test.mjs:50-90` the present test of the invariant · `src/browser/sim/data/movements.ts` · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/creatures.ts` · `foundations/decisions.md:14472-14483` D-720 · and, made by earlier slices of this change, each whole: src/browser/sim/data/creature-movements.ts, src/browser/sim/data/movements-fight.ts, src/browser/sim/data/held-things.ts, src/browser/sim/data/fight-effects.ts
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** each new test is seen failing once: with an invented action and an invented creature that have no movement, and with an entry of the temporary list whose picture exists; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/fight-coverage.test.mjs tests/view/action-coverage.test.mjs tests/view/fight-movements.test.mjs tests/view/creature-movements.test.mjs tests/view/scene-props.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 8 · Slice 5 · Slice 6 · Slice 9 · Slice 24 · Foundation entries, row 19

## Current ranges of the foundation entries (these hold over the plan's)

- D-720: `foundations/decisions.md:14455-14481`
- scene-picture-coverage: `foundations/invariants.md:1357-1366`

## Passages of the task and the spec, word for word

### task.md:68-73

9. Testy pilnują, że:
   - scena po zmianie programu pokazuje dalej właściwą turę, przy mapie rozwiązanej w trakcie walki nie pokazuje żadnego ciosu, a pokonane zwierzę leży na ostatnim obrazie odkrycia i rozwiązania;
   - w walce, w której wszystkie tury są za krótkie, widać groźbę do końca, a przy piętnastu czarach w 5 s błyski mieszczą się w granicy;
   - każda czynność walki i każda rzecz, którą robi zwierzę, ma w danych gry własny ruch, a czynność albo zwierzę dopisane bez ruchu zatrzymuje test;
   - czynność walki, która używa rzeczy, ma też rekwizyt, a czynność, która żadnej nie używa, go nie potrzebuje. Test czyta to z danych gry, nie z listy nazw, i obejmuje czynności z polem `alsoInCombat`. Własny rysunek ma każda broń i każda rzecz, której używa „Ucisk”;
   - nowa czynność poza walką też nie wchodzi bez własnego obrazu. Test grupy walki stoi w osobnym pliku, obok testów zadań 7 i 8, a to zadanie dokłada sprawdzenie całości. Na jego tymczasowej liście stoi tylko to, co jest winne zadanie 7 albo 8 jeszcze niescalone; po scaleniu obu lista jest pusta.

### task.md:292-310

## Settlements to record

Candidates: 15 shown, 12 accepted — 2026-12-23

Wiersze 1 i 2 powtarzają wybór między pokazanymi drogami. Wiersze 3–11 to propozycje agentów, które przyjął doradca dnia za Mariusza, 2026-12-23: „Propozycje W1–W6, M1–M5 i R1–R5 oraz cytat z dokumentu zadania 2 przyjęte.” Mariusz sam potwierdził tylko wiersz 2 (Q4). Dwunasty przyjęty wiersz, o stroju dorysowanym rzemieślnikowi z paczki, wypadł, bo tej postaci nie ma już w grze.

| # | Settlement | Goes to | Source | What the cycle would otherwise guess |
|---|---|---|---|---|
| 1 | Gdy żadna tura nie zajdzie, bo mapa rozwiąże się w trakcie walki, i, poza zwierzęciem, które traci turę (Q9), przed ciosem w każdej turze walki tak krótkiej, że ruchy nie wypełniają jej czasu, obie strony grożą sobie: zwierzę kołysze się z opuszczoną głową i szczerzy zęby, postać stoi w gotowości. | decision | Q2 i Q7 | Zostawiłby zwierzę jako nieruchomą klatkę, pokazał ciosy, których nie było, albo rozegrał walkę na początku i kazał obu stronom czekać. |
| 2 | Postać trzyma na czas uderzenia tę rzecz, którą uderza. | decision | Q4 | Dałby jej zawsze patyk albo sam ruch ręki. |
| 3 | Upadek pokonanego zwierzęcia kończy się przed efektem odkrycia albo rozwiązania mapy, a gdy na upadek zabrakło czasu, zwierzę od razu leży. | sentence of D-316 | To do 4; propozycja W2 | Grałby upadek razem z efektem, choć D-322 pozwala ruszać się wtedy tylko efektowi i kamerze, albo pominął leżące zwierzę przy szybkim tempie. |
| 4 | Od scalenia tego zadania nowa czynność, także poza walką, nie przechodzi testów bez własnego obrazu, a na tymczasowej liście wyjątków stoi tylko to, co jest winne zadanie jeszcze niescalone. | data or code: test obrazów czynności | To do 9; propozycja W3 i „Test z zadania 6 ma objąć także te zaległości, bez stałej listy wyjątków.” (doradca dnia za Mariusza, 2026-12-23) | Pilnowałby samych czynności walki albo dopisywał nowe czynności do listy wyjątków. |
| 5 | Gdy tur jest mało, ruch nie zwalnia poniżej własnego rytmu. | decision | To do 2; propozycja W4 | Rozciągnąłby jedną turę na całe 5 s. |
| 6 | Ugryzienie, które nie odbiera zdrowia, wygląda w scenie inaczej niż to, które odbiera. | decision | To do 4; propozycja W4 | Pokazałby to samo ugryzienie, choć tarcza zatrzymała cały cios. |
| 7 | Obraz sceny nie trzęsie się przy ciosach. | guidelines: styleguide | To do 7; propozycja W4 | Przeniósłby trzęsienie obrazu z próby three.js. |
| 8 | Kamera zbliża się w walce i wraca w takim samym czasie zegarowym przy każdym tempie. | sentence of D-349 | To do 7; propozycja W5 | Przyspieszyłby kamerę razem z tempem, więc przy 16× obraz by skakał. |
| 9 | Przy ataku, który jest odkryciem, kamera rusza dopiero po „Wznów”. | sentence of D-322 | To do 7; propozycja W5 | Pokazałby plakietkę odkrycia na obrazie z bliska. |
| 10 | Wbieganie zwierzęcia skraca się z tempem gry. | sentence of D-317 | To do 2; propozycja W5 | Dałby wbieganiu stałe 300 ms, czyli przy 8× połowę walki. |
| 11 | „Ucisk” pokazuje opatrunek albo okład, którego używa. | decision | To do 3; propozycja W6 | Pokazałby sam ruch rąk, taki sam dla obu rzeczy. |

### spec.md:123-129

- Each of the five weapons has a straight and a slanted picture with its grip. The order of hand, thing and head is set by the movement, so that the face stays free.
- A weapon that breaks falls apart into the two halves of its own picture at the end of the strike; the hand is empty until the turn ends. No second drawing is needed, and the break is part of the character's step.
- „Ucisk” has its own movement of the hands, which plays also with no picture of the thing. Until task 8 brings the pictures and „Załóż”, the hand is empty in „Ucisk”, and through an „Załóż” the character stands, as with no action, and not in readiness. „Załóż” takes the movement of task 8 with empty hands.

Rejected: *a row for each weapon in the play of „Uderz”*, the form the data have today: every weapon would be written in two places and the second forgotten.

The test of the fight reads from the data which actions a fight has (`combat` and `alsoInCombat`) and which use a thing (`strikes` and `heals`). The whole-game test beside it goes over every action and holds a temporary list, each entry with the task that owes it; an entry whose picture exists fails the test, so the list empties itself.


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 27:** the invariant's sentence is longer now; the new words are added to it. `tests/view/gathering-movements.test.mjs` is one more test of it. Nothing of task 7 belongs on the temporary list, only what task 8 owes.

## Working copies (copied from the cycle's rules)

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

