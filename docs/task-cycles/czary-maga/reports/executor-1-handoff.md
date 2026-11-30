# Handoff — the executor of slice 1 of the task `czary-maga`

## The delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator. Answers the orchestrator gives are never the human's approval. Ask the human nothing; questions go to the orchestrator in your report (`questions`, `blocked`, `returned`).

## What you make and where
- You make **slice 1** of the plan, a slice of a planned change: variant of `make-change` "a slice, or the retry of a slice". Method: `.the-way/task-cycle/change/SKILL.md` (read it whole) and, for a slice, `.the-way/task-cycle/change/slice.md` (whole). Read `.the-way/task-cycle/change/ui_check.md` before you finish a change that alters what a screen shows, and `.the-way/task-cycle/change/walkthrough.md` before you finish a change that alters behaviour a user sees in the running product (SKILL.md section 3 says when).
- The worktree: `the task's worktree` (branch `task/czary-maga`); work from its root. **The base of this slice: `b00bdf42351875bcf380d7ed7368370e7f711ce2`** (the head of the branch now; your commits stand on it). Pinned the-way: the worktree's `.the-way` (`45802dc2`).
- Commit by path (`git add <path> ...`, never `git add -A`, `.` or `commit -a`), English messages in the form of the repository's own (`feat: :sparkles: ...`, `test: :white_check_mark: ...`, `docs: :memo: ...`). Commit before you return; return no uncommitted work. Do the work yourself; dispatch no subagent.
- Your report: `.runs/task-cycles/czary-maga/reports/executor-1-report.md` (its name begins with the role so that the harness does not refuse the write; the file is the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; if the harness refuses all the same, return the report whole as your answer). Return to the orchestrator the status, the commits, a one-line check result naming what failed or did not run, and the report's path.
- Your directory for working copies: `.runs/executor-1/` of the worktree.
- `cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.
- **Never run the product's full gate**: not `npm test`, not `npm test -- ...` on many files, not `python -B scripts/test.py` with no file. Your checks are the focused ones of your slice's *Checks* (they run one test file: `npm run build`, then `node scripts/test-node-file.mjs <file>`, or `python -B scripts/test.py <file>`). The worktree has no `node_modules` of its own: link or install as the product's rules give (`AGENTS.md`, `guidelines/coding.md`), in your own directory or in the worktree where a check needs it and git ignores it.
- A command that may run longer than four minutes runs in the background; one not ended 30 minutes after it started is stopped and reported as unfinished.

## The answers of step 4 of the cycle
- Trust boundary: **yes** (`src/browser/sim/saved-game.ts`, `src/browser/sim/previous-programs.ts`, `assets/icons/**`). Slices that touch those files are reviewed by an agent of their own; check crafted input at the boundary where your slice touches it.
- Irreversible operation: no.
- A reviewed spec exists: `.runs/task-cycles/czary-maga/spec.md`; the foundation entries of the plan are written (commits `58718f34`, `50511556`, `b00bdf42`, before slice 1); the decisions you read are the ones now in the log.
- The tests of earlier slices the plan says it leaves failing stand in the *Goal* of the slice that makes them pass; you decide by a measure on your slice's base (`slice.md`) whether a failing test is your slice's fault.

## Working copies (word for word from the process)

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

## Your section of the plan (word for word from `.runs/task-cycles/czary-maga/plan.md`)

### Slice 1 — the spells in the game's data

- **Goal:** The data of the game hold the spells as the task gives them, and nothing else changes yet. `src/browser/sim/data/actions.ts` holds six actions — `wrap` („Otul”), `spark` („Iskra”), `gust` („Podmuch”), `gale` („Zawierucha”), `sense` („Wyczuj”) and `renew` („Odnów”) — each with its price in nature energy and its time (*To do* 2: Otul 25 and 5 minutes, Iskra 10, Podmuch 20, Zawierucha 30 a combat turn each, Wyczuj 10 and 5 minutes, Odnów 15 and 10 minutes), its icon and the icon's title as the environment facts of the plan's Foundation entries give them (*To do* 10), what reveals it (*To do* 9; „Zawierucha” by its tree, as „Obchód” and „Ucisk” are revealed), „Odnów” taking the targets of the mark of repair that „Napraw” takes (row 13), the three of combat with an effect of combat each — „Iskra” 6 damage of its own, as „Kopnij” has 3; „Podmuch” and „Zawierucha” each a kind of combat effect of its own, which slice 10 carries out — and status words: „Rzuca iskrę”, „Rzuca podmuch”, „Rzuca zawieruchę” for the combat record (*To do* 5), and for the three others words in the form of the existing ones. `ACTION_GROUPS` gains a sixth group „Czary” after „Wytwarzanie” with „Otul”, „Wyczuj” and „Odnów”; the three of combat stand in „Żywność i walka” after „Odskocz” and before „Ucisk”, in the order Iskra, Podmuch, Zawierucha, so „Załóż” still ends it (row 16; the order of a group is that of `ACTIONS`). `src/browser/sim/data/skills.ts` holds after the existing trees, in the order of *To do* 8, five trees — `wrapSpell`, `sparkSpell`, `gustSpell`, `senseSpell`, `renewSpell` — with the thresholds, the branches, their prices, their descriptions (Q8 point 2) and, for a branch that is a number, its preview with the unit of Q8 point 3 („Druga skóra”, „Rozbłysk” and „Zawierucha” have none), the pairs each tree grows („Zawierucha” grows `gustSpell`, row 3), and the effect of each branch: „Mocniejsza iskra” as the existing kind of damage of `spark`, „Zawierucha” as a branch that opens `gale`, and new kinds of branch effect for the minutes of Otulina, the lower price of „Otul”, „Druga skóra”, „Rozbłysk”, the radius and the count of „Wyczuj” and the blows of „Odnów”, which slices 7 to 10 read. `src/browser/sim/data/archetypes.ts` holds the five trees among the predispositions of the elemental mage after the existing ones (row 20). No program can hold a spell yet: their kinds of action come in slice 7. The tests that pin the lists of the data follow them: `tests/sim/data.test.mjs`, `tests/sim/skills.test.mjs`, `tests/sim/pressure.test.mjs` and `tests/sim/gear-wear.test.mjs`. This slice leaves failing: `tests/sim/saved-game.test.mjs` and `tests/sim/saved-game-pieces.test.mjs`, whose documents of version 14 lack the new kinds of `minutesByAction`, which slice 5 makes pass; `tests/sim/discovery.test.mjs`, `tests/sim/encounters.test.mjs` and `tests/sim/craft-and-tend.test.mjs` where they pin what a revealing event brings, which slice 4 makes pass; `tests/view/icons.test.mjs` and `tests/invariants/test_icon_credits.py`, which slice 3 makes pass; `tests/view/rule-editor.test.mjs`, `tests/view/pressure-pick.test.mjs` and `tests/view/gear-editor.test.mjs`, which slice 12 makes pass; `tests/view/program-editor.test.mjs`, which slice 13 makes pass.
- **Change:** `src/browser/sim/data/actions.ts` · `src/browser/sim/data/skills.ts` · `src/browser/sim/data/archetypes.ts` · `tests/sim/spells-data.test.mjs` · `tests/sim/data.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/pressure.test.mjs` · `tests/sim/gear-wear.test.mjs`
- **Read:** `.runs/task-cycles/czary-maga/task.md:28-29` To do · `.runs/task-cycles/czary-maga/task.md:32-32` To do · `.runs/task-cycles/czary-maga/task.md:35-37` To do · `.runs/task-cycles/czary-maga/task.md:133-141` Questions to settle · `.runs/task-cycles/czary-maga/task.md:232-234` Settlements to record · `.runs/task-cycles/czary-maga/task.md:247-251` Settlements to record · `foundations/decisions.md:319-344` D-18 · `foundations/decisions.md:7698-7739` D-379 · `foundations/decisions.md:7263-7279` D-150 · `foundations/decisions.md:7818-7912` D-120 · D-121 · `foundations/decisions.md:7086-7107` D-143 · `foundations/decisions.md:7502-7522` D-195 · `foundations/decisions.md:8074-8115` D-128 · `foundations/decisions.md:10193-10223` D-290 · `foundations/invariants.md:236-247` content-identifiers · `foundations/part_map.md:34-65` simulation · the plan's Foundation entries D-379, D-150, D-144, D-121 and D-143, D-290, row 20 and the six environment facts · `src/browser/sim/skills.ts` · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm run build`, then `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs` written first and failing (the six actions with their prices, times, icons, titles, groups and revealing events; „Czary” the sixth group with its three; the combat spells after „Odskocz” and before „Ucisk”; the five trees last in the skills and in the predispositions, with the thresholds, prices, descriptions and units of *To do* 8 and Q8; „Zawierucha” growing the tree of „Podmuch”) · `node scripts/test-node-file.mjs tests/sim/data.test.mjs` · `node scripts/test-node-file.mjs tests/sim/skills.test.mjs` · `node scripts/test-node-file.mjs tests/sim/pressure.test.mjs` · `node scripts/test-node-file.mjs tests/sim/gear-wear.test.mjs` · `node scripts/test-node-file.mjs tests/sim/actions.test.mjs` · `node scripts/test-node-file.mjs tests/sim/repertoire.test.mjs` · `python -B scripts/test.py tests/invariants/test_content_identifiers.py` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries

Rows of the task's *Settlements to record* that the section above names:
- row 3 — „Zawierucha” rozwija „Rzucanie czaru Podmuch”, drzewo gałęzi, która ją otwiera, jak w danych starej gry. — D-150
- row 13 — Czar „Odnów — {rzecz}” działa poza walką na egzemplarz w ręce głównej, którego rodzaj dane gry każą naprawiać — ten sam znak co cele naprawy sznurem, dziś sam tłuk, patyk nie — i cofa 4 ciosy jego zużycia; nie wykonuje się, gdy w ręce głównej nie ma takiego przedmiotu albo nie jest on zużyty. — D-145
- row 16 — Wybór czynności panelu reguły ma szóstą grupę „Czary” z „Otul”, „Wyczuj” i „Odnów”; „Iskra”, „Podmuch” i „Zawierucha” stoją w „Żywność i walka”, a Płomyk zostaje w „Ogień”. — D-290
- row 20 — Pięć nowych drzew czarów stoi wśród predyspozycji Maga żywiołów. — data, no entry (`src/browser/sim/data/archetypes.ts` with its test)


## The passages of the task, the spec and the plan your *Read* names (word for word; the file and its lines are the address)

### `.runs/task-cycles/czary-maga/task.md:28-29` To do

```text
1. Gra ma pięć nowych drzew czarów maga, drzewa starej gry (pytanie Q1), razem z Płomykiem sześć: „Rzucanie czaru Otulina” z czarem „Otul”, „Rzucanie czaru Iskra” z czarem „Iskra”, „Rzucanie czaru Podmuch” z czarem „Podmuch” i czarem „Zawierucha”, który otwiera gałąź tego drzewa, „Rzucanie czaru Wyczucie” z czarem „Wyczuj — {rzecz}” i „Rzucanie czaru Odnowa” z czarem „Odnów — {rzecz}” (pytanie Q5). Każdy czar jest czynnością maga i rozwija drzewo, w którego nazwie stoi, a „Zawierucha” — „Rzucanie czaru Podmuch”, drzewo gałęzi, która ją otwiera (wiersz 3 *Settlements to record*).
2. Ceny w energii natury i czasy (pytanie Q2, punkt 1): „Otul” 25, 5 minut gry; „Iskra” 10, tura walki; „Podmuch” 20, tura walki; „Zawierucha” 30, tura walki; „Wyczuj — {rzecz}” 10, 5 minut gry; „Odnów — {rzecz}” 15, 10 minut gry — w danych gry. Energię i odmowę z jej braku daje wiersz 4 *Settlements to record*: energia odchodzi, gdy czar się dokona, a czar przerwany napaścią nie zabiera nic, jak przy Płomyku (D-63, D-175), przy energii mniejszej niż cena program pomija regułę z czarem i bierze następną, a reguła zostaje w programie, jak D-177 mówi dziś o Płomyku; powód reguły brzmi „brak energii natury: {ma} z {trzeba}” (D-380, D-310). Nowe powody „otulina trwa”, „wokół wszystko odkryte” i „nic do naprawy” stoją w kolejności powodów D-310 razem z powodami świata i plecaka — jak „zdrowie pełne” przed „brakuje …” (D-380, uzasadnienie) — więc przed brakiem energii natury, a „gałąź niewykupiona” po nich; reguła pokazuje jeden powód naraz.
```

### `.runs/task-cycles/czary-maga/task.md:32-32` To do

```text
5. „Podmuch” i „Zawierucha” (pytanie Q2, punkty 4 i 5): „Podmuch” to czynność walki bez celu, która kończy starcie bez pokonanego stworzenia, a po takiej ucieczce następna napaść może przyjść już po połowie karencji mapy (D-142, D-146); „Zawierucha” to czynność walki, którą otwiera gałąź Podmuchu: stworzenie traci dwie najbliższe tury, a starcie trwa (D-140). Stracone tury to dwie najbliższe czynności stworzenia, których jeszcze nie było po rzuceniu czaru — z „Rozbłyskiem”, przy którym postać działa w turze pierwsza, także czynność stworzenia z tej samej tury; każda stracona tura liczy się do limitu tur starcia (D-146). Zawierucha rzucona, gdy stracone tury jeszcze czekają, ustawia je znowu na dwie i nie dodaje do nich, jak odskok odświeża zmniejszenie (D-144: „Another dodge refreshes that reduction”). Po ucieczce Podmuchem napaść może przyjść w minucie, w której od końca tego starcia minęło więcej niż pół karencji mapy — to samo ostre porównanie co przy pełnej karencji (D-142; `src/browser/sim/run.ts`, `run.minute - run.attackCooldownStart > attacker.cooldownMinutes`). Starcie zakończone Podmuchem ma w zapisie starcia własny wynik, inny niż odejście stworzenia po limicie tur, bo po nim karencja jest połowiczna (D-146, D-147). Słowa w zapisie starcia (pytanie Q8, punkt 1), w kształcie dzisiejszych zdań („Wilk gryzie: −7”, „Mag uderza patykiem: wilk 18/24”, „Wilk odszedł.”, `src/browser/view/combat-line.ts`): „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24”, ze słowem czynności małą literą, jak kod gry pisze je dziś w tym zdaniu; tura, którą stworzenie traci przez Zawieruchę — „Wilk zbiera się z ziemi”; koniec starcia po Podmuchu — „Wilk odleciał — starcie przerwane.”; przy innym stworzeniu stoi jego nazwa, jak w dzisiejszych zdaniach.
```

### `.runs/task-cycles/czary-maga/task.md:35-37` To do

```text
8. Drzewa i gałęzie (pytanie Q2, punkt 8; progi wprawy jak w starej grze): „Rzucanie czaru Otulina” — progi 5 · 15 · 35, gałęzie „Dłuższa otulina” (+20 minut Otuliny na stopień, ceny 1 · 1), „Tańsza otulina” (−5 energii natury na stopień, ceny 1 · 1) i „Druga skóra” (nie liczba: Otulina nie mija z czasem, a pęka po 3 ciosach, cena 3); „Rzucanie czaru Iskra” — 10 · 30 · 70, „Mocniejsza iskra” (punkt 4, ceny 1 · 1 · 1) i „Rozbłysk” (nie liczba: pierwszy cios starcia zawsze należy do postaci, także gdy na nią napadnięto, cena 3; D-140); „Rzucanie czaru Podmuch” — 5 · 15 · 30, „Zawierucha” (cena 3); „Rzucanie czaru Wyczucie” — 10 · 30 · 70, „Dalsze wyczucie” (+1 krok promienia na stopień, ceny 1 · 2) i „Szersze wyczucie” (+1 kafelek odsłonięty naraz na stopień, ceny 1 · 2); „Rzucanie czaru Odnowa” — 5 · 15 · 35, „Głębsza odnowa” (+2 cofnięte ciosy na stopień, ceny 1 · 1 · 1). Drzewo każdego nowego czaru stoi wśród predyspozycji Maga żywiołów (`src/browser/sim/data/archetypes.ts`, `predispositions`), bo czynność, którą rozwija umiejętność spoza predyspozycji archetypu, jest dla postaci zamknięta (D-120). Drzewa stoją na ekranie Postać i w Wiedzy tak jak pozostałe (D-199, D-416); gałęzie, które nie są liczbą — „Druga skóra”, „Rozbłysk” i „Zawierucha” — stoją tam jak „Obchód”, „Czysty płomień”, „Zwiad” i „Ucisk”: z ceną, bez wartości „teraz → po kupnie” i bez linii stopni. Przy „Drugiej skórze” do 3 ciosów liczy się każdy cios stworzenia, także ten, który odskok zmniejszył do zera (D-144: „the strike consumes it with damage floored at zero”; stara gra, `src/sim/combat.ts`: „Każdy cios, który doszedł, zdejmuje jeden.”, odejmowane przy każdym ciosie stworzenia), a Otulina nie zmniejsza obrażeń. Z „Rozbłyskiem” postać działa pierwsza w każdej turze starcia, nie tylko w pierwszej (D-140; `src/browser/sim/combat.ts`, `resolveCombat`: w każdej turze działa najpierw stworzenie, które napadło, potem postać — „Rozbłysk” zamienia tę kolejność na całe starcie; stara gra, `src/sim/data/skills.ts`: „postać ma pierwszą turę każdego starcia”), a zapis starcia (D-147) podaje czynności w kolejności, w jakiej zaszły. Każdy dokonany czar daje jedną wprawę drzewu, które rozwija, czary walki w minucie, w której starcie się rozstrzyga (D-193). Pięć nowych drzew stoi w danych umiejętności i w predyspozycjach po drzewach, które już są, w kolejności tego punktu, jak w danych starej gry, gdzie drzewa czarów stoją na końcu. Opisy gałęzi na ekranie Postać i w Wiedzy (pytanie Q8, punkt 2): „Dłuższa otulina” — „Otulina trwa dłużej”; „Tańsza otulina” — „Otul kosztuje mniej energii natury”; „Druga skóra” — „Otulina nie mija z czasem, pęka po 3 ciosach”; „Mocniejsza iskra” — „Większe obrażenia Iskrą”; „Rozbłysk” — „Pierwszy cios starcia zawsze należy do postaci, także napadniętej”; „Zawierucha” — „Odbiera stworzeniu dwie najbliższe tury, a starcie trwa”; „Dalsze wyczucie” — „Wyczucie sięga dalej”; „Szersze wyczucie” — „Więcej pól odsłoniętych jednym Wyczuciem”; „Głębsza odnowa” — „Odnowa cofa więcej ciosów zużycia”. Jednostka przy wartości „teraz → po kupnie”, jedna stała na gałąź, jak dziś (pytanie Q8, punkt 3): „Dłuższa otulina” „min” (60 → 80 → 100), „Tańsza otulina” „energii natury” (25 → 20 → 15), „Mocniejsza iskra” „obrażeń” (6 → 8 → 10 → 12), „Dalsze wyczucie” „kroki” (2 → 3 → 4), „Szersze wyczucie” „szt.” (1 → 2 → 3), „Głębsza odnowa” „ciosów” (4 → 6 → 8 → 10).
9. Odkrycie (pytanie Q2, punkt 9; D-121, D-128): „Otul” odsłania pierwsze wychłodzenie, „Wyczuj — {rzecz}” pierwsza ukończona eksploracja, „Iskra” i „Podmuch” pierwsza napaść wilka, „Odnów — {rzecz}” pierwszy wytworzony tłuk, a „Zawierucha” wchodzi do Zrozumienia razem ze swoim drzewem (D-195).
10. Panel reguły (pytanie Q2, punkty 10 i 11): każdy nowy czar ma komórkę w siatce wyboru z ceną w nawiasie po nazwie (D-363) i ikoną z game-icons.net z wpisem w sekcji podziękowań (D-27, D-291) — „Otul” `heat-haze`, „Iskra” `spark-spirit`, „Podmuch” `wind-slap`, „Zawierucha” `whirlwind`, „Wyczuj — {rzecz}” `radar-sweep`, „Odnów — {rzecz}” `glowing-hands` (autor Lorc). Siatka dostaje nową grupę „Czary” z „Otul”, „Wyczuj” i „Odnów”; „Iskra”, „Podmuch” i „Zawierucha” stoją w grupie „Żywność i walka”, a Płomyk zostaje w „Ogień” (D-290). „Czary” są szóstą grupą, po „Wytwarzanie”; w „Żywność i walka” czary walki stoją po „Odskocz” i przed „Ucisk”, w kolejności „Iskra”, „Podmuch”, „Zawierucha”, więc „Załóż” dalej kończy grupę (D-290, uzasadnienie: „„Ucisk” stands after „Odskocz”, with the actions of combat, and „Załóż” ends the group „Żywność i walka””); w grupie czynności stoją w kolejności `ACTIONS` (`src/browser/sim/data/actions.ts`, komentarz przed `ACTION_GROUPS`).
```

### `.runs/task-cycles/czary-maga/task.md:133-141` Questions to settle

```text
- Q8. Jakie słowa dostają nowe czary w zapisie starcia i nowe gałęzie na ekranie Postać i w Wiedzy?
  - Answer: Ustawienia domyślne bez weta, punkty 1–3, jak stoją w punktach 5 i 8 *To do*:
    1. Zapis starcia (akapit pod sceną, D-147), w kształcie dzisiejszych zdań („Wilk gryzie: −7”, „Mag uderza patykiem: wilk 18/24”, „Wilk odszedł.”): „Mag rzuca iskrę: wilk 18/24”, „Mag rzuca podmuch: wilk 24/24”, „Mag rzuca zawieruchę: wilk 24/24” (kod gry pisze słowa czynności w tym zdaniu małą literą); tura, którą stworzenie traci przez Zawieruchę: „Wilk zbiera się z ziemi” (stara gra: „{stworzenie} zbiera się z ziemi.”); koniec starcia po Podmuchu: „Wilk odleciał — starcie przerwane.” (stara gra: „{stworzenie} odlatuje — starcie przerwane.”; tu w czasie przeszłym, jak „Wilk odszedł.”).
    2. Opisy gałęzi na ekranie Postać i w Wiedzy, krótko jak dzisiejsze („Większe obrażenia patykiem”, „Krótsze rzucanie Płomyka”), ze słowem „pole” zamiast „kafelek”, bo tak gra mówi dziś graczowi („Odkrywa również sąsiednie pola”): Dłuższa otulina — „Otulina trwa dłużej”; Tańsza otulina — „Otul kosztuje mniej energii natury”; Druga skóra — „Otulina nie mija z czasem, pęka po 3 ciosach”; Mocniejsza iskra — „Większe obrażenia Iskrą”; Rozbłysk — „Pierwszy cios starcia zawsze należy do postaci, także napadniętej”; Zawierucha — „Odbiera stworzeniu dwie najbliższe tury, a starcie trwa”; Dalsze wyczucie — „Wyczucie sięga dalej”; Szersze wyczucie — „Więcej pól odsłoniętych jednym Wyczuciem”; Głębsza odnowa — „Odnowa cofa więcej ciosów zużycia”.
    3. Jednostka przy wartości „teraz → po kupnie” — jedna stała na gałąź, jak dziś: Dłuższa otulina „min” (60 → 80 → 100), Tańsza otulina „energii natury” (25 → 20 → 15), Mocniejsza iskra „obrażeń” (6 → 8 → 10 → 12), Dalsze wyczucie „kroki” (2 → 3 → 4), Szersze wyczucie „szt.” (1 → 2 → 3, jak dziś „Pełna garść”), Głębsza odnowa „ciosów” (4 → 6 → 8 → 10).
    Koszt podany przy ustawieniach: nic ponad zadanie; cofnięcie każdego tanie — zmiana danych. Słaby punkt podany przy ustawieniach: „odleciał” brzmi dziwnie przy niedźwiedziu z Lasu — matecznika; przy pierwszym stopniu Głębszej odnowy stoi „4 ciosów”, błąd odmiany, jaki gra ma już dziś przy „Cięższym kopie” („3 obrażeń”) — poprawić go porządnie, odmianą jednostki przy liczbie, to zmiana ekranu Postać i Wiedzy dla wszystkich gałęzi, poza tym zadaniem.
  - Not chosen:
    - c) zostawić słowa cyklowi — Mariusz zobaczyłby je dopiero w opisie prośby o scalenie.
  - Source: human — Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 13 = pytanie Q8 rozmowy `.runs/project-refinement/czary-maga.md` repozytorium loop2 (tura 30): „13 bez weta”; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md`, tura 27, pozycja 13. Materiał: stara gra, `src/sim/combat.ts` (zdania walki) i `src/sim/data/skills.ts` (pole `hint` gałęzi); loop2 przy 71cb1f1c, `src/browser/view/combat-line.ts` (kształt zdań starcia) i `src/browser/sim/data/skills.ts` (opisy i jednostki gałęzi, które już są).
```

### `.runs/task-cycles/czary-maga/task.md:232-234` Settlements to record

```text
| 1 | Mag ma poza Płomykiem pięć drzew czarów: „Rzucanie czaru Otulina” (progi 5 · 15 · 35; „Dłuższa otulina” +20 minut Otuliny na stopień, ceny 1 · 1; „Tańsza otulina” −5 energii natury na stopień, ceny 1 · 1; „Druga skóra”, cena 3), „Rzucanie czaru Iskra” (10 · 30 · 70; „Mocniejsza iskra” +2 obrażenia Iskry na stopień, ceny 1 · 1 · 1; „Rozbłysk”, cena 3), „Rzucanie czaru Podmuch” (5 · 15 · 30; „Zawierucha”, cena 3), „Rzucanie czaru Wyczucie” (10 · 30 · 70; „Dalsze wyczucie” +1 krok promienia, ceny 1 · 2; „Szersze wyczucie” +1 kafelek naraz, ceny 1 · 2) i „Rzucanie czaru Odnowa” (5 · 15 · 35; „Głębsza odnowa” +2 cofnięte ciosy na stopień, ceny 1 · 1 · 1). | sentence of D-379 | Pytanie Q1 (Not chosen: b, c, d) i pytanie Q2, punkt 8 (Not chosen tam) — wybór Mariusza; nazwy drzewa i gałęzi Odnowy: pytanie Q5 (Not chosen: a, c) — wybór Mariusza | ile drzew, jakie progi, gałęzie i ceny, i czy brać czar naprawy | accepted — wybór Mariusza |
| 2 | „Iskra” rozwija „Rzucanie czaru Iskra”, a „Podmuch” — „Rzucanie czaru Podmuch”. | sentence of D-150 | Pytanie Q1 („drzewa czarów maga”, Not chosen: b, c, d) — wybór Mariusza | czy czar walki rozwija drzewo czaru, czy któreś z drzew walki | accepted — wybór Mariusza |
| 3 | „Zawierucha” rozwija „Rzucanie czaru Podmuch”, drzewo gałęzi, która ją otwiera, jak w danych starej gry. | sentence of D-150 | Mariusz, przez doradcę dnia w jego imieniu, 2026-11-29, drugi pakiet rundy, pozycja 12 (wiersz 3 tej tabeli): „12 a” — przyjmuje wiersz; koszt podany przy drodze: nic ponad zadanie — wiersz danych drzewa i test, cofnięcie tanie; słaby punkt: Zawierucha kosztuje 30 energii, a daje drzewu tyle samo wprawy co Podmuch za 20. Not chosen: b) odrzucić wiersz, a cykl daje Zawierusze wprawę innego drzewa albo żadnego — ten sam wiersz danych i test z innym drzewem; przy „żadnego” czynność, której nie rozwija żadna umiejętność, jest według D-120 otwarta dla każdej postaci, więc Zawierucha wymykałaby się zasadzie, że czary otwiera drzewo maga. Materiał: D-150 („„Ucisk — {rzecz}” grows „Opatrywanie małych ran””, drzewo gałęzi Ucisk); `src/browser/sim/data/skills.ts` („Obchód” rośnie „Zbieranie małych przedmiotów”); `a path on the author's disk`, `feat/archetypes`, `src/sim/data/skills.ts`, drzewo `gust`, `grownBy`: `gust` i `gale`; brzmienie pokazane: `.runs/project-refinement/kamien-i-tluk.md` repozytorium loop2, tura 27, pozycja 12 | czy Zawierucha daje wprawę drzewu Podmuchu, czy żadnemu | accepted — wybór Mariusza |
```

### `.runs/task-cycles/czary-maga/task.md:247-251` Settlements to record

```text
| 16 | Wybór czynności panelu reguły ma szóstą grupę „Czary” z „Otul”, „Wyczuj” i „Odnów”; „Iskra”, „Podmuch” i „Zawierucha” stoją w „Żywność i walka”, a Płomyk zostaje w „Ogień”. | sentence of D-290 | Pytanie Q2, punkt 11 (Not chosen: wszystkie czary, Płomyk też, w „Czary”) — wybór Mariusza | czy czary dostają własną grupę i gdzie stają czary walki | accepted — wybór Mariusza |
| 17 | Póki trwa Otulina, scena pokazuje wokół maga jej trwały efekt; czary walki zostają w szamotaninie bez błysku. | sentence of D-316 | Pytanie Q4 („28 b”; Not chosen: a, c) — wybór Mariusza | czy Otulina ma w scenie obraz i czy czary walki dostają efekt | accepted — wybór Mariusza |
| 18 | Efekt Otuliny wokół maga nie jest efektem zwykłego zdarzenia, ograniczonym do 300 ms: trwa, póki trwa Otulina. | sentence of D-317 | Pytanie Q4 („trwały efekt wokół maga, póki trwa”) — wybór Mariusza | czy efekt Otuliny gaśnie po 300 ms jak efekt zdarzenia | accepted — wybór Mariusza |
| 19 | Przy „Otul”, „Wyczuj — {rzecz}” i „Odnów — {rzecz}” mag zostaje, gdzie stoi. | sentence of D-318 | Pytanie Q4 („reszta jak w a”; Not chosen: a, c) — wybór Mariusza | czy mag idzie przy Wyczuj na brzeg sceny jak przy eksploracji | accepted — wybór Mariusza |
| 20 | Pięć nowych drzew czarów stoi wśród predyspozycji Maga żywiołów. | data or code: predyspozycje maga w `src/browser/sim/data/archetypes.ts`, z testem, który je trzyma | Pytanie Q1 („drzewa czarów maga”, Not chosen: b, c, d) — wybór Mariusza | czy drzewa stoją poza predyspozycjami, co zamknęłoby magowi czary (D-120) | accepted — wybór Mariusza |
```

## The foundation entries your *Read* names — each whole, from its heading to the next heading, at the ranges as they stand now

Decisions (`foundations/decisions.md`):

- D-18 — `foundations/decisions.md:319-344`
- D-379 — `foundations/decisions.md:7768-7814`
- D-150 — `foundations/decisions.md:7320-7340`
- D-120 — `foundations/decisions.md:7893-7923`
- D-121 — `foundations/decisions.md:7924-7995`
- D-143 — `foundations/decisions.md:7121-7146`
- D-195 — `foundations/decisions.md:7571-7591`
- D-128 — `foundations/decisions.md:8157-8198`
- D-290 — `foundations/decisions.md:10294-10329`
- D-144 — `foundations/decisions.md:7147-7192`

Invariants (`foundations/invariants.md`):

- `content-identifiers` — `foundations/invariants.md:236-247`

Other ranges:

- `foundations/part_map.md:34-65` simulation

Also named by your *Read* (entries the foundation step wrote, or notes):

- the plan's Foundation entries D-379, D-150, D-144, D-121 and D-143, D-290, row 20 and the six environment facts

## The guideline files — each whole

- `guidelines/coding.md`
- `guidelines/coding-content-data.md`
- `guidelines/coding-simulation-module.md`
- `guidelines/testing.md`

## Files and ranges of code or tests your *Read* names

- `src/browser/sim/skills.ts`

## Every file you change — read it whole before you change it

- `src/browser/sim/data/actions.ts`
- `src/browser/sim/data/skills.ts`
- `src/browser/sim/data/archetypes.ts`
- `tests/sim/spells-data.test.mjs`
- `tests/sim/data.test.mjs`
- `tests/sim/skills.test.mjs`
- `tests/sim/pressure.test.mjs`
- `tests/sim/gear-wear.test.mjs`

## From the orchestrator

- The worktree's root now holds `node_modules`, a directory junction to the main checkout's `node_modules` (git ignores it). Never delete it through a recursive removal; if you must remove it, use `rmdir node_modules` on the junction alone.
- The six environment facts the foundation step wrote (titles of the six icons, read from game-icons.net): `game-icons-heat-haze-title`, `game-icons-spark-spirit-title`, `game-icons-wind-slap-title`, `game-icons-whirlwind-title`, `game-icons-radar-sweep-title`, `game-icons-glowing-hands-title`, in `foundations/environment_facts.md` (search each by its identifier and read it whole). The titles of the icons in the data (`iconTitle`) are the titles those facts give, never from memory.
- The twin of an existing action in the data is your pattern: read how „Napraw — {rzecz}” and „Zapal — ognisko” are written in `src/browser/sim/data/actions.ts` and how „Ucisk” and „Naprawa” (a branch that opens an action) are written in `src/browser/sim/data/skills.ts`.


## What you return

The report as `.the-way/task-cycle/change/SKILL.md` section 6 gives: status, files changed with line counts, each check as its command and exit code (the failing run of each test written first included, and for each test that fails the result on the slice's base), the own-work check (the requirement of your slice you judge weakest read against the passages above, the check you made, what it showed), the walk of `walkthrough.md` or the sentence that your slice alters no behaviour a user sees, each reach beyond this handoff, each working copy and its removal, **Unread material:** (each file, entry or passage this handoff names that you did not read whole or read in part, with what you read, or `none`), **Searches not found or unclear:** (each, or `none`), every choice with the way rejected and its cost if wrong, problems as observed.
