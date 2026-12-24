# Handoff - executor of slice 14

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-14-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-14/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.

## Your section of the plan, word for word

### Slice 14 — the plan changes with the pace and the program, and bounds the flashes

- **Goal:** `src/browser/view/scene-fight-plan.ts` makes a plan anew from the plan before it, in these cases (Foundation entries, row 1, Foundation entries, row 2). **The pace changed:** a turn that has begun its steps keeps how far they are and plays the rest in what is left of its slot, no slower than its own length; every later one takes its new length; nothing plays twice or is skipped, but turns now too short are passed over and turns not begun that are now long enough are shown. **The looks changed,** compared at the first reading at which time goes on: the plan goes back to the first turn whose look differs, where its time has begun or passed, shown or not, and the turns from it on divide the time left from now; where it has not begun, the turn under way ends when it was to and the later ones divide what is left after it. **The map is now solved first:** the threat stands to the end, and a program that takes the scene out of this makes all turns new in the time left. The last turn keeps its last image to the result, as the spec says. Flashes: the plan keeps a flash of a spell only where fewer than three flashes began in the 1000 ms before it, counting those already shown, also in an earlier plan or an earlier fight; a flash not kept is not shown late, and the spell plays all the same. Also mend a fault of slice 12 (the proposal stands in `reports/executor-13-report.md`): when „Szron” cast with „Rozbłysk” takes the creature's turn in the same turn, the loss shows from the spell on, not before it (D-831), since `characterStep` in `scene-turn-looks.ts` counts only a stun.
- **Change:** `src/browser/view/scene-fight-plan.ts` · `tests/view/scene-fight-plan-changes.test.mjs` · `src/browser/view/scene-turn-looks.ts` · `tests/view/scene-turn-looks.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:30-39` To do 2 · `docs/task-cycles/walka-cios-po-ciosie/task.md:67-67` To do 8 · `docs/task-cycles/walka-cios-po-ciosie/task.md:68-73` To do 9 · `docs/task-cycles/walka-cios-po-ciosie/task.md:86-146` Questions to settle, answered · `docs/task-cycles/walka-cios-po-ciosie/spec.md:80-110` choice 3 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:112-117` choice 4 · `src/browser/view/scene-movement.ts` · `foundations/decisions.md:13869-13961` D-317 · Foundation entries, row 1 · Foundation entries, row 2 · and, made by earlier slices of this change, each whole: src/browser/view/scene-turn-looks.ts, src/browser/view/scene-fight-plan.ts
- **Model:** strongest — a plan made out of a plan under way is where a blow is most easily played twice or lost
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-fight-plan-changes.test.mjs`: a change of the pace in the threat, in a step and in the last turn; a program that changes a turn already shown, one passed over, the one under way and a later one; one that changes a rule number alone and changes nothing; the map solved first and back; and fifteen spells in 5 s with at most three flashes begun in any 1000 ms, also over two fights; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-fight-plan.test.mjs tests/view/scene-fight-plan-changes.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 13

## Current ranges of the foundation entries (these hold over the plan's)

- D-317: `foundations/decisions.md:13857-13945`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 1: D-830 (new) in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 2: D-831 (new) in `foundations/decisions.md`, read whole by its heading

## Passages of the task and the spec, word for word

### task.md:30-39

2. Scena pokazuje tury jedną po drugiej, w kolejności z walki: zaczyna zwierzę, a z gałęzią „Rozbłysk” postać.
   - Zwierzę najpierw wbiega, jak dziś, w czasie 300 ms podzielonym przez tempo. Tury dzielą między siebie po równo czas, który został, więc ostatnia kończy się razem z walką.
   - Im więcej tur, tym szybszy ruch. Gdy tur jest mało, ruch nie zwalnia poniżej własnego rytmu: każda tura zaczyna się wtedy groźbą obu stron, a kończy ciosem (Q7).
   - Zmiana tempa w trakcie walki nie cofa i nie przeskakuje tur. Cios, który się zaczął, kończy się w nowym tempie i nie gra drugi raz; zmienia się tylko wolny czas przed następnymi ciosami.
   - Tura za krótka, żeby ją było widać, jest pomijana i scena jej nie nadrabia, głównie przy 8× i 16×. Przez jej czas obie strony dalej grożą sobie, a gdy za krótkie są wszystkie tury, bo są równe, groźba trwa do końca walki (Q8). Ostatnia tura nie jest wyjątkiem, ale upadek postaci w chwili śmierci gra zawsze.
   - Gdy pierwszy atak jest odkryciem, tury zaczynają się po „Wznów”. W pauzie walka stoi.
   - Po powrocie na ekran albo wczytaniu gry w trakcie walki tury dzielą cały jej czas tak, jak w walce bez przerwy, po czasie na wbieganie; zwierzę stoi już wtedy na miejscu. Jest tak także, gdy gracz wcześniej zmienił program, a scena pokazuje tę, która wypada w tej chwili.
   - Gdy po zmianie programu czas rusza dalej, scena wraca do pierwszej tury, która się zmieniła, i od niej pokazuje resztę. Wraca, gdy czas tej tury już minął albo trwa, także gdy była za krótka, żeby ją pokazać. Gdy jej czas się nie zaczął, scena idzie dalej bez powrotu, a tura, która trwa, kończy się wtedy, kiedy miała. Tura się zmieniła, gdy zmieniło się to, co scena z niej pokazuje; inny numer reguły albo inna liczba obrażeń przy tym samym obrazie to nie zmiana. Tury, które zostały, dzielą po równo resztę czasu (Q1).
   - Gdy mapa rozwiąże się przed końcem walki, scena nie pokazuje żadnego ciosu: do tej chwili obie strony grożą sobie. Gdy gracz zmieni wtedy program, passa spada do zera i zaczynają się prawdziwe tury, w czasie, który został (Q2).
   - Groźba jest ta sama tutaj i przed ciosami krótkiej walki: zwierzę kołysze się z opuszczoną głową i szczerzy zęby, postać stoi w gotowości. Zwierzę, które traci turę, nie grozi w niej: przez całą turę widać, że ją traci (Q9).

### task.md:67-67

8. Ciosy i czary błyskają łącznie najwyżej trzy razy na sekundę, przy każdym tempie i każdej liczbie tur, a błysk nigdy nie obejmuje całej sceny. Błysk, który byłby czwarty w ciągu sekundy, wypada, a ruch i sam czar grają. Gdy system ogranicza ruch, tury zmieniają się jako nieruchome obrazy, po jednym na czynność, w kolejności tury i bez osobnego obrazu groźby przed nimi, a kamera stoi (D-317, D-349).

### task.md:68-73

9. Testy pilnują, że:
   - scena po zmianie programu pokazuje dalej właściwą turę, przy mapie rozwiązanej w trakcie walki nie pokazuje żadnego ciosu, a pokonane zwierzę leży na ostatnim obrazie odkrycia i rozwiązania;
   - w walce, w której wszystkie tury są za krótkie, widać groźbę do końca, a przy piętnastu czarach w 5 s błyski mieszczą się w granicy;
   - każda czynność walki i każda rzecz, którą robi zwierzę, ma w danych gry własny ruch, a czynność albo zwierzę dopisane bez ruchu zatrzymuje test;
   - czynność walki, która używa rzeczy, ma też rekwizyt, a czynność, która żadnej nie używa, go nie potrzebuje. Test czyta to z danych gry, nie z listy nazw, i obejmuje czynności z polem `alsoInCombat`. Własny rysunek ma każda broń i każda rzecz, której używa „Ucisk”;
   - nowa czynność poza walką też nie wchodzi bez własnego obrazu. Test grupy walki stoi w osobnym pliku, obok testów zadań 7 i 8, a to zadanie dokłada sprawdzenie całości. Na jego tymczasowej liście stoi tylko to, co jest winne zadanie 7 albo 8 jeszcze niescalone; po scaleniu obu lista jest pusta.

### task.md:86-146

### Questions to settle

Odpowiedzi na Q1–Q7 dał doradca dnia za Mariusza, w trybie samodzielnym, 2026-12-23. Q8–Q10 to drogi przyjęte tymczasowo, żeby cykl mógł ruszyć. Słowa samego Mariusza stoją tylko tam, gdzie *Source* je przytacza; reszty jeszcze nie potwierdził i może ją zmienić.

- Q1. Gracz zmienia program w trakcie walki. Co widać dalej?
  - Answer: scena wraca do pierwszej tury, która się zmieniła, i od niej pokazuje resztę. Wraca także do tury, która była za krótka, żeby ją pokazać. Gdy czas zmienionej tury jeszcze się nie zaczął, idzie dalej bez powrotu. Po wczytaniu gry w środku walki albo po powrocie na ekran tury dzielą cały jej czas, jak zwykle. Słaby punkt, przyjęty: po zmianie w ostatniej sekundzie część tur mignie albo zniknie.
  - Not chosen:
    - a) scena zaczyna nową walkę od pierwszej tury, w czasie, który został — gracz drugi raz ogląda ciosy, które się nie zmieniły, a wszystkie tury ściskają się w resztę czasu
    - b) scena idzie dalej od tej samej chwili, nowymi turami — najmniej pracy, ale to, co gracz widział, nie zgadza się z kroniką, a części nowej walki nie zobaczy wcale
    - c) obie strony stoją gotowe do walki aż do wyniku — gracz, który właśnie poprawił reguły walki, nie zobaczy, co zrobiły
  - Source: doradca dnia za Mariusza, 2026-12-23: „1 d”; powrót do pierwszej zmienionej tury potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”. Powrót do tury za krótkiej i powrót na ekran liczony jak wczytanie: doradca, „1 a”
- Q2. Mapa rozwiązuje się w trakcie walki, zanim ta się rozstrzygnie, więc żaden cios nie zajdzie. Co widać do tej chwili?
  - Answer: obie strony grożą sobie bez jednego ciosu. Ten sam ruch wypełnia resztę czasu w krótkich walkach. Trzeba go zrobić każdemu zwierzęciu, bo ich rysunek stania to jedna nieruchoma klatka. Słaby punkt, przyjęty: gracz może czekać na cios, który nie padnie.
  - Not chosen:
    - b) scena pokazuje ciosy, które by padły, i urywa je przy rozwiązaniu — gracz widzi ciosy, których nie było, a definicja mówi, że scena nie wymyśla żadnego ciosu, więc trzeba by ją zmienić
  - Source: doradca dnia za Mariusza, 2026-12-23: „2 a”
- Q3. Walka kończy się śmiercią, odkryciem albo rozwiązaniem mapy, a czas gry staje. Gdzie stoi kamera?
  - Answer: wraca razem z efektem tej chwili, a ostatni obraz jest ze zwykłej odległości. Słaby punkt, przyjęty: kamera oddala się, gdy postać pada, więc śmierć jest mniej wyrazista.
  - Not chosen:
    - b) zostaje blisko, aż gracz wciśnie przycisk — śmierć i zwycięstwo są większe, ale trzeba zmienić definicję i osobno ułożyć plakietki i drobinki na obraz z bliska
    - c) wraca już w ostatniej turze i stoi, gdy zaczyna się efekt — najważniejszy cios widać z oddalającej się kamery, a przy najszybszych tempach kamera musi przeskoczyć
    - d) po śmierci zostaje blisko, po odkryciu i rozwiązaniu wraca razem z efektem — dwa zachowania zamiast jednego i zmiana dwóch zdań definicji
  - Source: doradca dnia za Mariusza, 2026-12-23: „3 a”
- Q4. Co postać trzyma w ręce, gdy uderza?
  - Answer: tę rzecz, którą uderza, na czas ciosu. Rysunki broni powstają tutaj, a zadanie 16 (`bron-w-rece`) weźmie je do noszenia.
  - Not chosen:
    - b) zawsze patyk — cztery rysunki mniej, ale postać z włócznią uderza na obrazie patykiem
    - c) nic, sam ruch ręki — najtaniej, ale uderzenie trudno odróżnić od innych ruchów, a gdy broń się zużyje i pęknie, nie widać tego
  - Source: doradca dnia za Mariusza, 2026-12-23: „4 a”; broń w ręce potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”
- Q5. Czy to zadanie czeka na wybór postaci w zadaniach 4 i 5?
  - Answer: nie czeka. Odpowiedź niczego już nie zmienia: oba zadania są scalone, a rysunki wybrane.
  - Not chosen:
    - b) walka czeka na zadania 4 i 5 — nic nie przepada, ale walka i ruchy czekają na dwa wybory Mariusza
  - Source: doradca dnia za Mariusza, 2026-12-23: „5 a”; potwierdził sam Mariusz tego samego dnia: „4. a, chociaż nie rozumiem b”
- Q6. Czy czynność walki, w której postać niczego nie używa, jak „Kopnij” i „Odskocz”, ma rekwizyt?
  - Answer: nie, ma sam ruch. Dotyczy to każdej takiej czynności walki, także dodanej później. Czynności poza walką dalej wymagają rekwizytu.
  - Not chosen:
    - rekwizyt wymyślony, na przykład smuga ruchu — rzecz, której w grze nie ma
    - wyjątek tylko dla „Kopnij” i „Odskocz”, z nazwy — „bo zadanie 11 projektu 3 dokłada zaraz „Kopnij w łapę” i wyjątek trzeba by pisać drugi raz”
  - Source: doradca dnia za Mariusza, 2026-12-23: „Czynności poza walką dalej wymagają rekwizytu. Test bierze to, czy czynność walki używa rzeczy, z danych gry, a nie z listy nazw.”
- Q7. Gdzie w krótkiej walce stoi groźba, gdy ruchy nie wypełniają czasu?
  - Answer: przed ciosami. Każda tura dostaje równą część czasu, zaczyna się groźbą i kończy ciosem. Koszt, przyjęty: więcej przejść między groźbą a ciosem, a walka z dwóch tur ma długie przerwy.
  - Not chosen:
    - a) przed pierwszą turą — gracz najpierw czeka, a ciosy tłoczą się na końcu
    - c) po ostatnim ciosie — śmiertelny cios pada wcześnie, a postać stoi do końca walki, wbrew temu, że upadek należy do ostatniej tury
  - Source: doradca dnia za Mariusza, 2026-12-23: „b. Ciosy rozkładają się wtedy na całą walkę, a ostatni wypada razem ze zmianą zdrowia i wpisem w kronice. Upadek pokonanego mieści się w ostatniej turze.”
- Q8. Co widać, gdy przy szybkim tempie każda tura jest za krótka, żeby ją pokazać? Na przykład cztery tury przy 16× mają po około 70 ms.
  - Answer: obie strony grożą sobie do końca walki. Zgadza się to z definicją („a turn too short to show is passed over”), z Q1, w którym scena pominiętych tur nie nadrabia, i z Q7, w którym ostatni cios wypada razem ze zmianą zdrowia. Koszt: w szybkiej walce nie widać żadnego ciosu, a pokonane zwierzę znika bez upadku; co się stało, mówi kronika.
  - Not chosen:
    - b) scena pokazuje naraz jedną turę tak długo, jak trzeba, żeby ją było widać, a te pomiędzy opuszcza — ciosy widać przy każdym tempie, ale nie wszystkie, obraz spóźnia się za walką, ostatni cios nie wypada z jej końcem, a definicję trzeba by zmienić, bo tury nie dzieliłyby już czasu walki
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q9. Czy zwierzę, które traci turę po „Zawierusze” albo „Szronie”, grozi w niej postaci?
  - Answer: nie, przez całą turę widać, że ją traci; grozi tylko postać gotowością. Kronika mówi wtedy „zbiera się z ziemi” albo „grzęźnie w szronie”. Koszt: wyjątek od groźby z Q7.
  - Not chosen:
    - b) najpierw grozi, a stratę tury widać w miejscu ugryzienia — jedna zasada dla każdej tury, ale ogłuszone zwierzę szczerzy zęby
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza
- Q10. Czy zwykły cios, kopnięcie i ugryzienie mają błysk?
  - Answer: nie, błyskają tylko czary, a cios czyta się z ruchu obu stron. Koszt: cios jest mniej dobitny.
  - Not chosen:
    - b) błysk przy każdym trafieniu — cios bardziej bije w oczy, ale potrzeba rysunków trafień, a w dłuższej walce granica trzech błysków na sekundę i tak część z nich usuwa
  - Source: doradca dnia, zlecenie nocne 2026-12-24: droga przyjęta tymczasowo, niepotwierdzona przez Mariusza

### spec.md:80-110

### 3. How time is divided

**The time of the turns.** At the reading that brings the attack, the time left to the end of the fight, or 200 ms where less is left, is what the scene has: no result can come before the next reading. The run-in takes 300 ms / pace of it, and the turns divide the rest equally. So one turn at 16× always has at least 181 ms, wherever in the fight the reading fell. After the last turn its last image stands until the reading of the result.

**An attack that is a discovery** has no run-in and no share for it. At the stop the creature stands still beside the character. The turns begin at „Wznów” and divide equally all the time that is left there. The rule holds for the stop itself, however the scene came to it: also where the game is loaded, or the screen returned to, at that stop. It is known by a discovery standing in the very minute of the attack. A game loaded, or a screen returned to, after „Wznów” falls under *No plan is kept* below, with the run-in's share.

**Inside a turn.**

- Every step has a length of its own, the longer of its two movements. Starting values: about 400 ms for an action, about 350 ms for a fall.
- A turn longer than its steps begins with the threat of both sides and ends with the steps, at their own length.
- A shorter one has no threat and all its steps go faster by one share, so each side keeps its proportion and no action is cut off. The two sides therefore get equal time only where their movements are equally long.
- In a turn the creature loses, the lost turn fills the whole of the turn, repeating if need be; outside its own step the character stands ready, and the creature does not threaten at any time of the turn. With „Rozbłysk” the action that stuns or slows may come in the same turn; the lost turn then begins with that action, and before it the creature stands still, so that nothing is seen before its cause.

**Too short to show.** A turn that would last less than **160 ms of real time**, whatever its number of steps, is passed over. Starting value: about 80 ms, five frames, for a side. The reading that brings the attack may come up to 200 ms late, so with it all turns are shown of a fight of up to 2–3 turns at 8×, 6–7 at 4×, 13–14 at 2× and 28–29 at 1×; at 16× only a single turn. The longest fight measured has 15 turns and is shown at 1×; one of all 40, which no measured fight reached, is a threat at every pace. While it is passed over, both sides threaten. Since the turns that share a time are equal, they are shown or passed over together. The threat runs on without starting again from turn to turn.

*How the starting values are judged:* in the built game, one agent watches fights of each action at 160, 120 and 200 ms a turn and names the actions without the chronicle; the shortest at which every action is named stands. The lengths of the movements are judged at 1× the same way, with stills or recordings in the merge request.

**A plan in the memory.** The scene's memory holds a plan of the fight: the looks, and for each turn the scene time it begins and ends at. Scene time stands still at a pause and at a stop, so the fight does too. A frame only looks an instant up in the plan. The plan is made anew only at a reading, in these cases:

- **The pace changed.** A turn that has begun its steps keeps how far they are, and the rest of them plays in what is left of its slot at the new pace, going no slower than its own length. Where the slot is longer, what remains of it shows the threat, with two exceptions: in the last turn the last image of its steps stands, the fallen creature lying, until the reading of the result; and in a turn the creature loses, the lost turn goes on and the character stands ready. In a last turn that is also lost, the last image stands. A turn still in its threat, and every later one, takes its new length; only the threat before the steps gets longer or shorter. Nothing plays twice or is skipped, but turns that are now too short are passed over, and turns not begun that are now long enough are shown.
- **The looks changed**, compared at the first reading at which time goes on, so several edits during a pause count as one. The first turn whose look differs is found. Where its time has begun or passed, shown or not, the turns from it on divide the time left from now. Where it has not, the turn under way ends when it was to and the later ones divide what is left after it.
- **The map is now solved first.** The threat stands to the end. Where a change of the program takes the scene out of this, all turns are new and divide the time left.
- **No plan is kept**, after a load or a return to the screen, save at the stop of the attack itself (above). The turns divide the whole time of the fight after the run-in's share, by the game's own minutes, and the scene enters at the place the clock is at; the creature already stands. The whole time counts at most the last five minutes before the fight's end.

Rejected for the division:

- *The whole fight by the game's minutes also at the attack's own reading.* Simplest, one rule for both cases, but at 4× and faster a late reading would eat the first turn or two of a fight the player is watching from its start.
- *Half of a turn for each side.* Easy to say, but a lost turn or a missing action would leave half of a turn empty, and a fall would need a third rule.
- *Turns counted from the time alone, no plan.* It cannot hold what Q1 and the change of pace ask: which turns have had their time.

If wrong: the lengths are numbers in the data and in one constant. The plan is one unit, so another division changes it alone.

### spec.md:112-117

### 4. Threat, stills and flashes

- The threat is a movement of its own for each creature, swaying with the head down and bared teeth, and a readiness of the character. It is the same before blows, in passed-over turns and where the map is solved first.
- Under reduced motion a turn's slot is divided equally among its steps and each shows one still picture, the acting side's and the answer's still images together; the fall is a step here too. No threat stands before them, and a spell shows its picture that does not flash. The threat's own still image stands only where no turn is shown at all, since something has to stand there.
- Only spells flash. A spell has a picture that flashes and one that does not, such as sparks, a gust, a flame or rime, and the second always plays. The plan keeps a flash only where fewer than three flashes began in the 1000 ms before it, counting those already shown, also in an earlier plan or an earlier fight. A flash not kept is not shown late. No flash picture is larger than a creature's frame, 64 × 64 px.
- The held things, the pictures of the spells, the flashing ones too, and the signs stand in the light and the warmth of the scene like everything it draws (D-315); none is added to that decision's exceptions.

## From slice 13

The report of slice 13 is at `docs/task-cycles/walka-cios-po-ciosie/reports/executor-13-report.md`; you may read it, for the fault of slice 12 and for how the plan of the fight is formed.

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

