# Handoff: executor-10

The person who asked for this cycle delegated intermediate choices to the orchestrator.

- Worktree (work from its root): `the task's worktree`, branch `task/mapy-rzemieslnika`. Commit your work there, by path, never push.
- Your method is `.the-way/task-cycle/change/SKILL.md`; your variant in its table: "a slice, or the retry of a slice". Read it whole.
- Frozen task: `.runs/task-cycles/mapy-rzemieslnika/task.md`; plan: `.runs/task-cycles/mapy-rzemieslnika/plan.md`. Spec: none. Read of them what this handoff names.
- Start answers: no trust boundary touched, no operation that cannot be undone.
- Report path: `.runs/task-cycles/mapy-rzemieslnika/reports/executor-10-report.md`. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); where the harness refuses the write, return the whole report as your answer.
- Your directory for working copies: `.runs/executor-10/`.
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

### Slice 10 — The tests of the simulation hold the four orders

- **Goal:** The lists of the simulation's tests hold the four base maps with the numbers and texts that stand in the data after Slice 9: regions, the order of D-466, what Zbocze opens, names and completion texts, the identifiers, the register of names, the resources of each map. The test
  „each map's solving condition holds a requirement…” in `tests/sim/data.test.mjs` knows `madeHere`, each count a whole number above zero. New tests in `tests/sim/order-data.test.mjs`: the recipes of the things ordered, opened down to raw materials, stand whole in `keepsOut`, on the order maps the test names one by one, since maps
  of later tasks may leave a part out on purpose; every thing ordered is one no skill of the mage makes, and a mage that enters with as many ready pieces as each order asks has a count of zero and does not solve the map. `tests/sim/made-here.test.mjs` holds that a fang knife made on the spot and thrown with „Rzuć” leaves the
  count, beside the club it holds today. The header of `tests/sim/order-data.test.mjs` no longer says that no map of the data holds an order. Each new test is seen failing once. Nothing a user sees changes. After the slice `tests/sim/data.test.mjs`, `tests/sim/content-identifiers.test.mjs`, `tests/sim/former-names.test.mjs` and `tests/sim/map-run-tiles.test.mjs` pass.
  From Slice 7: the header of `tests/sim/order-data.test.mjs` at line 3 and of `tests/sim/made-here.test.mjs` at line 3 no longer hold.
  From Slices 8 and 9, the reference programs grew and these files that read them have not run since: `tests/balance/` `agreement`, `craftwork`, `engine`, `gear`, `overlay`, `pieces`, `progression-character`, `progression-feed`, `quick-progression`, `trace`; `tests/sim/` `acceptance`, `dead-zone-program`, `first-map-balance`, `judging`, `new-account-first-pass`, `weapon-wear-runs`; `tests/view/judging-cache-gear`. The slice runs them through the shared queue and reports each that fails; it repairs one only where the fix is a list or a count that the new maps or programs change, and else returns it as a finding.
- **Change:** `tests/sim/data.test.mjs` · `tests/sim/order-data.test.mjs` · `tests/sim/made-here.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/map-run-tiles.test.mjs`
- **Read:** `.runs/task-cycles/mapy-rzemieslnika/task.md:28-34` To do, item 1 · `.runs/task-cycles/mapy-rzemieslnika/task.md:78-78` To do, item 3 · `.runs/task-cycles/mapy-rzemieslnika/task.md:123-130` Acceptance criteria · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:47-55` Map data and tests · `.runs/task-cycles/mapy-rzemieslnika/reports/reconcile-report.md:139-144` Tests a new map meets · `foundations/decisions.md:6629-6659 D-136` · `foundations/decisions.md:10734-10759 D-187` · `foundations/decisions.md:6901-6914 D-466` · `foundations/decisions.md:4669-4683 D-549` · `foundations/decisions.md:8296-8315 D-774` · Foundation entries, rows 1 and 7 · `foundations/invariants.md:236-245` content-identifiers · `foundations/invariants.md:1437-1445` former-identifiers · `foundations/invariants.md:296-306` map-run-tiles · `foundations/part_map.md:37-53` simulation, part map · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md:1-155` When to read, Levels and Rules to Trust boundaries · `guidelines/testing.md:284-624` the rules after Trust boundaries, Recipes, Examples and Where in code ·
  the data of the order maps, the file map-rows-orders.ts beside maps.ts that Slice 7 makes, which has no size at the base · `tests/sim/data.test.mjs:100-240` regions, order and openers · `tests/sim/data.test.mjs:415-600` names, rungs and sentences · `tests/sim/data.test.mjs:2520-2553` the solving conditions
- **Model:** same — the reading is large, and one test decides that the mage cannot solve an order
- **Risk:** none
- **Checks:** `npm test --` with each of the six files of *Change*; `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 9

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-136, the *complies* example of a map whose data name the archetype that measures it — D-136
- Foundation entries, row 7 — 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed — D-466

## Passages your section names, word for word


### task.md:28-34

1. Mapy zamówień korzystają z mechanizmu zadania 14 i niczego w nim nie zmieniają: warunek prosi o sztuki zrobione na tej mapie w tym przejściu (`solving.madeHere`), a rzeczy, których postać nie wniesie, wymienia `keepsOut` (`src/browser/sim/data/maps.ts`). Jak gra liczy te sztuki, zeruje licznik i go pokazuje, mówią D-136, D-131, D-133, D-187 i D-327.
   - Każde zamówienie prosi też o passę, kilka godzin bez utraty zdrowia od zimna i głodu (Q6 b). Mapa jest rozwiązana w minucie, w której passa i zamówienie są spełnione razem. Rana od wilka passy nie zeruje (D-136). Passa startowa: 240 minut na każdej z tych map; to liczba do strojenia.
   - Program wzorcowy nie wnosi gotowych sztuk przedmiotu, o który mapa prosi: „Mam co najmniej” liczy każdą sztukę w plecaku, także tę, która się do zamówienia nie liczy (D-376), więc program skończyłby robotę za wcześnie.
   - Każda z czterech map ma listę rzeczy, których postać nie wniesie na nią ze skrzynki (Q12), a szczebel bierze ją z mapy, z której wyrasta.
     - Stoi na niej cały ich materiał razem z półproduktami: sznury — włókno; toporki — kamień, patyk, sznur, włókno; komplet — włókno; noże — kieł wilka. Jedzenie, krzesiwo, opatrunki i gotowe sztuki wchodzą; gotowe się nie liczą.
     - Test danych rozwija przepisy rzeczy z zamówienia aż do surowców i sprawdza na tych czterech mapach i ich szczeblach, że na liście stoi każdy składnik. Mapy z zadań 12 i 13 mogą mieć listę niepełną celowo, więc test wymienia mapy, których pilnuje.
   - Test trzyma, że nóż zrobiony na miejscu i rzucony czynnością „Rzuć” z zadania 11 przestaje się liczyć, a licznik spada. Zadanie 14 nie mogło tego sprawdzić, bo „Rzuć” jeszcze nie było.

### task.md:78-78

3. Przedmiot z zamówienia jest już w grze i umie go zrobić tylko rzemieślnik: broń, narzędzie, sznur albo ubranie. Mechanizm przyjmuje tylko rzeczy trzymane po egzemplarzu i sznur, więc nosidło, suszona jagoda, opatrunek, okład, szczapa i pochodnia odpadają. Zadanie nie dodaje przedmiotów, umiejętności ani gałęzi.

### task.md:123-130

### Acceptance criteria

- W zbudowanej grze mag, który wnosi na mapę tyle gotowych sztuk, o ile prosi zamówienie, widzi licznik na zerze i mapy nie rozwiązuje. Rzemieślnik, który robi te sztuki na miejscu, rozwiązuje ją.
- Rzemieślnik, który zrobił na miejscu całe zamówienie i złamał albo wyrzucił jedną sztukę, mapy nie rozwiązuje, dopóki nie zrobi następnej. Po zmianie programu licznik stoi na zerze, choć sztuki leżą w plecaku.
- Postać, której plan wyprawy wymienia materiał z listy mapy, wchodzi bez niego, a gracz czyta o tym przed wysłaniem. Ubranie i toporek założone na postać wchodzą.
- W mapy zamówień da się zagrać bez zadań 12 i 13: cały materiał na zamówienie leży na mapie albo zostaje po stworzeniach pokonanych na niej.
- „Las — wyręb II” i „Las — wataha II” mają w grze te same liczby co przed zmianą. Inne liczby ma tylko mapa, która w pełnym pomiarze cyklu nie była trudniejsza od mapy otwierającej ani na ziarnach 1–500, ani na 501–1500; opis prośby podaje wtedy oba wyniki. Gdy któraś nie była trudniejsza na 1–500, a była na 501–1500, jej liczby zostają, a prośba jest zablokowana, podaje oba wyniki i pyta.
- Tabele pomiaru w opisie prośby o scalenie nie pokazują treści programów (D-428).

### plan.md, Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-136, the *complies* example of a map whose data name the archetype that measures it | decision, changed | projected entry of the task, the part its code makes true | Slices 4, 7 |
| 7. D-466, the list of the maps of Las and the order in *Verification*, with the four base maps only; a rung enters in Slice 14, once it passed | decision, changed | the entry in *Decisions in play*, To do, item 10 | Slices 7, 10, 11, 14 |

Your report gives each check with its command and exit code, **Unread material** and **Searches not found or unclear** (`none` where nothing), your own-work check as the method gives, **Other places that state what changed**, and a line on working copies. Return the short answer the method gives: status, commits, one line of checks naming what failed or did not run, and the report path.
