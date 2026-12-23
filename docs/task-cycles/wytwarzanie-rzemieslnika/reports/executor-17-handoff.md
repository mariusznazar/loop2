# Handoff — executor-17

You are the executor of slice 17 of one task cycle of the-way: variant "a slice, or the retry of a slice".
The person who requested the cycle delegated intermediate choices to the orchestrator; send
questions back to the orchestrator, never to a human.

- Worktree (your working directory, run every command from it): .runs/worktrees/wytwarzanie-rzemieslnika
- Method: .the-way/task-cycle/change/SKILL.md — read it, and the files it names only when the step or variant that names them comes.
- Stage and boundary: make slice 17 alone, commit it, and return.
- Slice base: 5cf3fbc6f6e206c72fa8f8575f60ae413c8fdfc8
- Frozen task: docs/task-cycles/wytwarzanie-rzemieslnika/task.md (the passages your slice needs are copied below). Plan: docs/task-cycles/wytwarzanie-rzemieslnika/plan.md (your section is copied below; do not open the plan). Spec: none.
- Report path: docs/task-cycles/wytwarzanie-rzemieslnika/reports/executor-17-report.md. The report file is an input of the cycle's scripts (task-cycle/remarks_check.py reads it): write it as a file.
- Your directory for working copies: .runs/executor-17/
- cycle.md and the other files of the cycle's record directory are not yours to read, apart from those this handoff names.
- Read everything that the slice's *Read* below names; ranges of foundations/ were measured at the plan's base, so find an entry by its identifier where an earlier slice moved it.

## Working copies (copied from the cycle)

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


## Answers of the cycle's step 4
- Trust boundary: yes — src/browser/sim/saved-game.ts and the carried-*.ts readers, assets/icons/**, /package-lock.json.
- Irreversible operation: no.

## Binding words of the human
- Node tests may run in the background without asking, one test run at a time. Do not run the full gate (`npm test` with no argument); CI on the request is the final gate. Long runs go through run_in_background.
- The deliberately-broken-code test (StrykerJS) does not start with the project's settings; its set of tests is chosen by hand.
- New decisions are numbered from D-560; lower numbers are taken by other branches.
- D-416, D-380, D-96, D-145, D-379 and D-199 are at the limit of 600 words.
- A new action looks in the scene like today's similar one.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed and fix what they report; CI runs both over the whole repository.
- If you change TypeScript under src/browser/, also run `npm test -- tests/sim/content-identifiers.test.mjs` and `npm test -- tests/sim/rules.test.mjs`: no file outside sim/data may name an item, skill, archetype or other content by identifier or word.
- One test run at a time. A browser may be opened, one at a time, only while at least 6 GB of memory is free; say in the report what that left unchecked.
- Other branches (a new scene, four defects from play) run beside this one; whoever merges later merges main. Do not merge or fetch yourself.
- Do not make a full `progression` measurement unless your slice asks for it.

## Your section of the plan (word for word)

### Slice 17 — the reference programs of the mage make no weapon, tool, clothing, rope or carrier

- **Goal:** Every reference program that makes a thing of the craftsman's stays and changes as *To do*, point 8 says, and in nothing else: its rules „Wytwórz” of such things go, and from „Zabierz” what it took for them alone — 3 fibre in `slopeStoneCarrier`, `slopeBandages` and `slopeToporekKeeper`, 2 stones in `ravineClub` and `deadZoneClubAndBandages`. The things a program uses itself stand on „Zabierz”: 1 hatchet in `slopeToporekKeeper`, 2 clubs each in `ravineClub` and `deadZoneClubAndBandages`. The club leaves „Wynieś” of `slopeStoneCarrier` and `slopeBandages`. `forestClearcutMaker` and `forestClearcut2Bandages` bring out 4 wolf hides in place of the carrier and the leather tunic, and get no rule „Wyrzuć — skóra wilka”. The remaining rules, thresholds and order stay, the gathering of fibre a program brings out included. The comments above the changed programs and above `forestLairClub` say what is true now, and so does the sentence of the balance skill „(the club of Zbocze)” with „This is how the club, which no map lays, reaches a take list that asks for it …”, in both copies, which stay identical; its example becomes a thing the mage still makes, such as the bandage. The tests that ran a program making a club or a hatchet run it with the thing brought from the chest, or make their piece another way. No measurement of the balance is run here: the full one is slice 40. `tests/balance/progression-character.test.mjs` and `tests/balance/progression-feed.test.mjs` stay red until slice 19. Besides: the lists of the decisions whose change needs a full measurement, in `AGENTS.md` and in `.claude/skills/loop2-balance/SKILL.md` with its copy in `.agents/skills/`, name D-562 too (the craftsman's branches), beside D-379, D-495 to D-498.
- **Change:** `tests/sim/reference-programs.mjs` · `tests/sim/dead-zone-program.test.mjs` · `tests/balance/agreement.test.mjs` · `tests/balance/pieces.test.mjs` · `.claude/skills/loop2-balance/SKILL.md` · `.agents/skills/loop2-balance/SKILL.md` · `AGENTS.md`
- **Read:** `guidelines/testing.md:1-154` When to read to Changing an existing test · `guidelines/testing.md:282-563` from AI in tests to the end · `guidelines/coding.md` · `docs/task-cycles/wytwarzanie-rzemieslnika/task.md:84-96` To do, point 8, the programs and the control · `foundations/decisions.md:14313-14349` D-477 · `foundations/decisions.md:6706-6725` D-438 · `foundations/invariants.md:1457-1465` instrument-game-agreement
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/dead-zone-program.test.mjs` · `npm test -- tests/balance/agreement.test.mjs` · `npm test -- tests/balance/pieces.test.mjs` · `npm test -- tests/sim/acceptance.test.mjs` · `npm test -- tests/sim/judging.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/view/judging-cache-gear.test.mjs` · `git diff --no-index .claude/skills/loop2-balance/SKILL.md .agents/skills/loop2-balance/SKILL.md` prints nothing
- **Depends on:** Slice 16

## Passages of the task your section reads (word for word)

### task.md lines 84-96

8. Programy wzorcowe maga przestają robić broń, narzędzia, ubrania, sznur i nosidło; biorą je z zapasu wyniesionego przez przyrząd, jak dziś biorą wyposażenie (D-438, drugi akapit). Każdy program, który dziś taki wyrób robi, zostaje i zmienia się tak:
   - Traci reguły „Wytwórz” wyrobów rzemieślnika, a z „Zabierz” to, co brał tylko na nie (3 włókna w `slopeStoneCarrier`, `slopeBandages` i `slopeToporekKeeper`, 2 kamienie w `ravineClub` i `deadZoneClubAndBandages`). Pozostałe reguły, progi i ich kolejność zostają, także zbieranie włókna tam, gdzie program je wynosi.
   - Wyrób, którego sam używa, nazywa na liście „Zabierz”: `slopeToporekKeeper` 1 toporek, a `ravineClub` i `deadZoneClubAndBandages` po 2 tłuki, bo dziś biorą kamień na dwa. Zakłada go tą regułą „Załóż”, którą ma dziś. Programy, które wyrób tylko noszą, nazywają go w wyposażeniu jak dziś (*Context*). Tłuka ze Zbocza nikt już nie wynosi, więc znika z „Wynieś” w `slopeStoneCarrier` i `slopeBandages`; tłuk dla Lasu — matecznika robi przyrząd.
   - `forestClearcutMaker` i `forestClearcut2Bandages` (Las — wyręb i Las — wyręb II) wynoszą zamiast nosidła i kaftana 4 surowe skóry wilka, po 2 na każdą z tych rzeczy (`src/browser/sim/data/items.ts`, `hideCarrier`, `leatherTunic`). Dziś żaden program skór nie wynosi, a bez nich Zbocze II nie dostałoby nosidła, a Zbocze — grań kaftana ze skóry. Reguły „Wyrzuć — skóra wilka” programy te nie dostają; gdy bez niej któraś mapa nie przechodzi, cykl jej nie dopisuje, tylko staje i pyta (Q12).
   - Na mapie, na której wyrobu nie ma, program idzie bez niego i niczego w jego miejsce nie dostaje: reguła „Załóż” albo „Uderz” z tą rzeczą się nie wykonuje i działa następna. Do mapy spotkania włącznie dotyczy to tylko Zbocza: `slopeStoneCarrier` idzie bez nosidła, więc z plecakiem na 15 sztuk zamiast 20, a `slopeToporekKeeper` bez toporka, więc zbiera patyki bez skrócenia. `slopeStoneKeeper` żadnego wyrobu nie używa, a programy Lasu — wyrębu i Lasu — wyrębu II swoich nie noszą.
   - Zdania, które opisują dzisiejsze robienie tych rzeczy przez maga, cykl poprawia razem z programami: komentarze nad zmienianymi programami i nad `forestLairClub` w `tests/sim/reference-programs.mjs` oraz w skillu przyrządu balansu (`.claude/skills/loop2-balance/SKILL.md` i jego kopia w `.agents/skills/`) słowa „(the club of Zbocze)” i zdanie „This is how the club, which no map lays, reaches a take list that asks for it: Zbocze's own best program makes it of the stone of Zbocze […]”.

   **Kontrola przed pełnym pomiarem.** Cykl sprawdza, czy zapas daje składniki wyrobu na mapie, dla której program jest napisany: nosidła `slopeBandages` na Zboczu II, kaftana `slopeRidgeTunic` na Zboczu — grani, tłuka `forestLairClub` na Lesie — mateczniku i po dwóch tłuków `ravineClub` na Lesie — jarze i `deadZoneClubAndBandages` w Martwej strefie. Zapas pochodzi z przejść jednej mapy, najwyżej z jej dostawcą, czyli mapą, z której wziął zapas jej własny najlepszy program (D-477), więc wszystko z listy musi się spotkać w takiej parze; u `forestLairClub` także 3 opatrunki, które nosi w kieszeniach.
   - Tłuki daje Zbocze II: stoi w danych przed tymi trzema mapami i kładzie kamień, a jego program `slopeBandages` bierze 3 opatrunki z Lasu — wyrębu II, który jako dostawca daje też włókno na sznur.
   - Toporka dla `slopeToporekKeeper` kontrola nie wymaga ani na Zboczu, ani na Zboczu II. Przed Zboczem II kamień kładzie tylko Zbocze, a żaden program nie bierze tam już włókna, więc jego dostawcą będzie najpewniej Skraj lasu, który włókna nie ma. Brak toporka nie jest porażką, gdy Zbocze II przechodzi innym programem. Włókna na listę `slopeStoneCarrier` cykl dla toporka nie przywraca: program nie ma go na co zużyć, a zajęłoby 3 z 15 miejsc. Przy spotkaniu na Zboczu toporek może przyjść najwcześniej na Zboczu III, z kamieniem ze Zbocza II i włóknem od jego dostawcy.
   - Gdy brakuje innego składnika albo opatrunków, choć daje je któraś mapa przed mierzoną, cykl zmienia listy „Zabierz” i „Wynieś” programów, które zmienia to zadanie (Q12: „skąd zmieniane przez nie programy wzorcowe biorą jego wyroby”), a gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta.

   **Pełny pomiar i naprawa.** Przed scaleniem cykl robi jeden pełny pomiar `progression`, w którym każda mapa spełnia każdy warunek (D-438, D-448, D-488), i pokazuje tabele bez treści programów w opisie prośby o scalenie (D-428; `AGENTS.md` loop2 i sekcja „Changes that need a full measurement before the merge” w `.claude/skills/loop2-balance/SKILL.md`: pełnego pomiaru wymaga zmiana programów wzorcowych, krzywych wprawy, rzędów i cen gałęzi — to zadanie zmienia je wszystkie). Gdy mapa oblewa, najpierw działa reguła mapy spotkania z punktu 9. Porażki, które po niej zostają, cykl naprawia, zmieniając najpierw liczby, które wnosi to zadanie, najmniejszą zmianą, w granicach udziału z Q6.2, i mówi o tym w opisie prośby o scalenie; gdy to nie wystarcza, zatrzymuje się w zablokowanej prośbie i pyta człowieka. Liczb map nie rusza, a programów wzorcowych — poza tym, co zmienia samo zadanie (Q12).

