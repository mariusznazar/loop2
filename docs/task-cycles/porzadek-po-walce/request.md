**State: ready** — two items wait for your answer, and both can also be let through by merging.

## What you will see

In the game, nothing changes: the same results from the same seed, the same words in the chronicle, at the rules and in the reasons of faults, the same numbers, and saves that load as before.

Inside, six places that would have broken quietly with the next fight mechanic are tidied:

- the list of actions a creature answers is now computed from the game's data instead of being written by hand;
- which rules played in a round is asked in one place instead of three;
- the chronicle learns from the data which actions throw a creature over;
- which actions a creature strikes back at now stands in the creature's data;
- the program editor no longer lists two conditions by name to know what each one aims at;
- the cost of strength and the split into the character's turn and the creature's turn moved out of the file of the program.

### Underneath

A rebuild of the simulation and of two screens' code, proven by identical results of all reference programs before and after.

## For you to decide

### Needed from you

none

### Fix or let through

1. One run of the tests of the simulation and of the screens lasted 16 minutes on your computer, over the 15 minutes at which you are told. Whoever makes a change and runs these tests waits that long, and a run cut off by a time limit loses its result, which happened once here at a limit of 10 minutes. The ways: make a task that speeds up this run of the simulation and screen tests — it costs a later session, undoing it nothing; the tests can run in more processes, and this run was held to two to spare the memory of your computer, so the task would start by measuring what more processes give. Or let it through — it costs nothing now, and the wait stays; undoing it, nothing. I recommend letting it through, since the limit of two processes was yours for this work and the run on GitHub is the one that counts. Its weak point: every next change of the fight pays the same wait. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The written decision on what a saved game is refused for now says one more thing: the game refuses a save whose last fight holds a creature's reaction after an action that today's data no longer let a creature answer, also when a later change of the data took that action away. The other way was to keep a second list written by hand, which would have to follow every new action.
3. New tests now quote decisions of the product word for word: one on the saved game, and one on what the chronicle tells of a round. A later change of those sentences has to change the tests too.

## Cost

About 1 hour 17 minutes of work of the agents. Tokens: 27.3 million in all, of which 25.9 million read from cache; 19.8 million by Sonnet and 7.5 million by Opus. One round of fixes of minor review findings and one review of the final comparison of the written decisions with the code. The table of stages is in the record linked under Course of the cycle. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits and the link to the record. If the new maps of the mage are merged first, say so, and this branch takes the target branch in once more.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — dwie sprawy czekają na twoją odpowiedź, obie można też przepuścić samym scaleniem.

## Co zobaczysz

W grze nic się nie zmienia: te same wyniki z tego samego ziarna, te same słowa w kronice, przy regułach i w powodach usterek, te same liczby, a zapisy gry wczytują się jak dotąd.

W środku uporządkowane jest sześć miejsc, które po cichu zepsułyby się przy następnej mechanice walki:

- listę czynności, na które zwierzę odpowiada, gra wylicza teraz z danych, zamiast trzymać ją spisaną ręcznie;
- o to, które reguły zagrały w rundzie, pyta się w jednym miejscu zamiast w trzech;
- kronika czyta z danych, które czynności przewracają zwierzę;
- czynności, na które zwierzę kontratakuje, stoją w danych zwierzęcia;
- edytor programu nie wymienia już dwóch warunków z nazwy, żeby wiedzieć, co jest ich celem;
- koszt sił i podział na turę postaci i turę zwierzęcia wyszły z pliku programu.

### Pod spodem

Przebudowa symulacji i kodu dwóch ekranów, potwierdzona identycznymi wynikami wszystkich programów wzorcowych przed i po.

## Do twojej decyzji

### Potrzebne od ciebie

brak

### Naprawić albo przepuścić

1. Jeden przebieg testów symulacji i ekranów trwał na twoim komputerze 16 minut, powyżej 15 minut, od których dostajesz o tym znać. Kto robi zmianę i puszcza te testy, tyle czeka, a przebieg przerwany limitem czasu traci wynik — tu zdarzyło się to raz przy limicie 10 minut. Drogi: założyć zadanie przyspieszające ten przebieg testów — kosztuje późniejszą sesję, cofnięcie nic; testy mogą iść w większej liczbie procesów, a ten przebieg był ograniczony do dwóch, żeby oszczędzić pamięć komputera, więc zadanie zaczęłoby od pomiaru, co daje więcej procesów. Albo przepuścić — dziś nic nie kosztuje, czekanie zostaje, cofnięcie nic. Polecam przepuścić, bo limit dwóch procesów był twój na tę robotę, a liczy się przebieg na GitHubie. Słaby punkt: każda następna zmiana walki płaci to samo czekanie. Założyć z tego zadanie?

### Przyjmujesz scaleniem

Scalenie przyjmuje poniższe; jeśli któreś nie pasuje, powiedz które.

2. Zapisana decyzja o tym, za co gra odrzuca zapis, mówi teraz o jednej rzeczy więcej: gra odrzuca zapis, którego ostatnia walka ma odpowiedź zwierzęcia po czynności, na którą dzisiejsze dane nie pozwalają zwierzęciu odpowiadać — także wtedy, gdy odebrała ją późniejsza zmiana danych. Drugą drogą była ręczna lista obok danych, którą trzeba by uzupełniać przy każdej nowej czynności.
3. Nowe testy cytują słowo w słowo decyzje produktu: jeden o zapisie gry, jeden o tym, co kronika mówi o rundzie. Późniejsza zmiana tych zdań wymaga zmiany testów.

## Koszt

Około 1 godziny 17 minut pracy agentów. Tokeny: 27,3 mln razem, z czego 25,9 mln czytane z pamięci podręcznej; 19,8 mln Sonnet i 7,5 mln Opus. Jedna runda poprawek drobnych uwag z przeglądu i jeden przegląd końcowego porównania zapisanych decyzji z kodem. Tabela etapów jest w zapisie przebiegu, do którego prowadzi odnośnik na końcu opisu. Katalogi wcześniejszych zadań dalej stoją, bo skrypt nie umiał stwierdzić, że nie są potrzebne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity i odnośnik do zapisu przebiegu. Jeśli nowe mapy maga wejdą wcześniej, powiedz, a ta gałąź jeszcze raz dołączy gałąź główną.

</details>

## Technical changes

The five small fixes, so that each rule of a fight stands in one place (commit 9c18add66): `answeredActions()` in `saved-game.ts` in place of the hand list; `rulesOfRound` in the new `combat-rules.ts`, called by `combat.ts`, `game.ts` and `saved-game.ts`; `threwOver` in `combat-line.ts` asks `actionsOfEffect("throwsOver")`; the new field `strikesBackAt` of a creature's defence; `rule-pick.tsx` asks `conditionTarget`.

The one larger move, so that the program file holds no strength of a fight (commit 558ce62c2): `shortOfStrength` and `fightStrengthRefusal` in `fight-resources.ts`, `turnOfRule` in `combat-rules.ts`, and `dodgeOutOfStrength` compares no text.

The fix of two minor review findings, one of which adds a test that a creature strikes back only at actions it defends against (commit 625df2036). The comparison of the written decisions with the code removed two outdated example clauses of D-213 (commit b2d610a3f).

## Checks

The final gate is the run of CI on the last head of this request; its result is written here once it ends.

- The tests of the simulation and of the screens passed, 9056 of 9056, on 558ce62c2: `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"`, exit 0, 979 s; a long run, with other gate runs beside it not counted. A first try under a 590 s limit ended unfinished with exit 124.
- The behaviour is the same before and after: the sweep of 69 reference programs on seeds 1-500 is identical (author, `diff -rq` exit 0), and the reviewer's own comparison on 20,000 random fights and 7,308 crafted save rounds is identical. The reviewer did not repeat the sweep.
- Later commits change one test, one decision field: `tests/sim/data.test.mjs` 92 of 92; `saved-game.test.mjs` with `saved-game-fight.test.mjs` 113 of 113; the foundation and instruction checks exit 0.
- The author's own check of the weakest place, a dodge without the strength for it: the identical sweep, and a deliberate break that its test caught.
- Mutation testing of the changed statements by the reviewer: 92 mutants, 9 survived, none a real gap.
- The user interface: no screen changes its look or words, so no screenshot was taken.
- Directories of earlier tasks kept by the cleanup script: `nowe-mapy-maga`, branch `task/nowe-mapy-maga`, no merge of the branch seen on the target; `testy-karty-i-python`, branch `task/testy-karty-i-python`, uncommitted changes; `base`, detached, a base copy that goes with its directory.

## Foundation entries

- D-213, `the cycle's`: One agreement of fields reads the game's data, that of a creature's reaction with the action it follows: the load refuses it where the data name that action neither as one a creature defends against nor as one that takes its defence, also where a later data change took the action out. Its *Verification* no longer lists the agreement of fields as unchecked and lost two example clauses that tests hold.

Tests that hold a sentence of a decision by a `decision:` line and are new in this change: in `tests/sim/saved-game-fight.test.mjs`, "a reaction loads after every action the data of a creature or of a branch name" (D-213, D-386; invariant `save-version`); in `tests/view/combat-line.test.mjs`, "a creature thrown over after any action the data of the branch name is told" (D-147). No existing invariant test changed its assertion, no surface or *Violated* mark changed.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** six cleanups after the new fight, an independent task, frozen as approved on 2026-12-31.
- **Process pin:** 05c7b272, unchanged.
- **Spec:** none, since each of the six points names its place and behaviour.
- **Route:** one author without a plan; the change is six local moves one agent holds.
- **Plan:** none.
- **Choices:** four choices of the author, in the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the record's commit.
