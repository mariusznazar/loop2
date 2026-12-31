**State: ready** — one item under "Fix or let through" waits for your answer.

## What you will see

The game behaves as before. Four pieces of tidying after carcasses and meat came in:

- The question "what does this action make, and how many" is now answered in one place of its own, and the camp's refusals ask it instead of counting for themselves.
- A new test goes through every animal that leaves a carcass and fails if beating it does not reveal the carcass, what it is dressed into and the food made straight from that.
- The chronicle now gives "no room in the backpack" for any lost thing that takes more than one place, not only for a carcass. Today only carcasses are that large, so no player sees a difference.
- How the screen follows a fight under way now lives in its own file, apart from the game clock.

### Underneath

Code moved to two new files, tests added, and one condition in the chronicle changed. The saved game, the game's numbers and its data do not change. The same programs played on the same seeds give identical results before and after.

## For you to decide

### Needed from you

none

### Fix or let through

1. The product's rule asks for a tool that plants small faults in calculating code to be run before such code is moved, and it was not run before this move. This concerns whoever works on the game later: if a test had held the old code less well than assumed, nobody would know from before the move. The reviewer ran the tool on the moved calculation after the move and its tests caught all 9 planted faults, and the calculation moved without a change of its words. A task for it would now only repeat that run and cost a short session; undoing it, nothing. Letting it through costs nothing today. I recommend letting it through, since the evidence the run before the move would have given now exists. Its weak point: the rule stays skipped once without any step that stops it from happening again. Make a task of it?

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. Two new tests each hold a sentence of a recorded decision, so changing that sentence now also means looking at them: one says that a plain cooking gives one portion and the big pot three, the other that a first beaten wolf or bear brings its carcass, meat and dried meat. The second test hands the game a fight already won and does not play one out.

## Cost

About 45 minutes of work, 23.7 million tokens (most of them read from cache), Claude Sonnet 5.6 for the change and Claude Opus 5.6 for the review, one round of review with a fix. Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing here waits for them and you may remove them by hand.

## How to merge

With a merge commit, which keeps the commits and so the link to the record of this work.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — na Twoją odpowiedź czeka jeden punkt z „Naprawić czy puścić”.

## Co zobaczysz

Gra działa tak jak przedtem. Cztery porządki po wejściu tusz i mięsa:

- Na pytanie „co i ile powstaje z czynności” odpowiada teraz jedno własne miejsce, a odmowy pracy w obozie biorą odpowiedź stamtąd, zamiast liczyć same.
- Nowy test przechodzi po wszystkich zwierzętach, które zostawiają tuszę, i pada, gdy pokonanie któregoś nie odkrywa tuszy, tego, co z niej powstaje, albo jedzenia robionego z tego wprost.
- Kronika daje teraz „za mało miejsca w plecaku” dla każdej straconej rzeczy, która zajmuje więcej niż jedno miejsce, nie tylko dla tuszy. Dziś tak duże są tylko tusze, więc gracz nie widzi różnicy.
- Śledzenie trwającej walki na ekranie mieszka we własnym pliku, poza zegarem gry.

### Pod spodem

Kod przeniesiony do dwóch nowych plików, dopisane testy i jeden zmieniony warunek w kronice. Zapis gry, liczby gry i jej dane się nie zmieniają. Te same programy rozegrane na tych samych ziarnach dają identyczne wyniki przed zmianą i po niej.

## Do Twojej decyzji

### Czego potrzebuję od Ciebie

none

### Naprawić czy puścić

1. Reguła produktu każe uruchomić narzędzie, które podrzuca drobne błędy w kodzie liczącym, zanim taki kod się przeniesie, a przed tym przeniesieniem go nie uruchomiono. Dotyczy to tego, kto będzie później pracował nad grą: gdyby testy trzymały stary kod słabiej, niż się wydaje, sprzed przeniesienia nikt by się o tym nie dowiedział. Recenzent uruchomił narzędzie na przeniesionym liczeniu już po przeniesieniu i testy wykryły wszystkie 9 podrzuconych błędów, a samo liczenie przeszło bez zmiany słowa. Zadanie na to powtórzyłoby teraz tylko ten przebieg i kosztowałoby krótką sesję; cofnięcie nic. Puszczenie dziś nic nie kosztuje. Polecam puścić, bo dowód, który dałby przebieg przed przeniesieniem, już jest. Słaby punkt: reguła zostaje raz pominięta i nic nie chroni przed powtórką. Zrobić z tego zadanie?

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś nie pasuje, napisz który.

2. Dwa nowe testy trzymają po jednym zdaniu zapisanej decyzji, więc zmiana takiego zdania każe teraz zajrzeć też do nich: jeden mówi, że zwykłe gotowanie daje jedną porcję, a garnek trzy, drugi, że pierwszy pokonany wilk albo niedźwiedź przynosi swoją tuszę, mięso i suszone mięso. Drugi test podaje grze walkę już wygraną i jej nie rozgrywa.

## Koszt

Około 45 minut pracy, 23,7 miliona tokenów (większość czytana z pamięci podręcznej), Claude Sonnet 5.6 przy zmianie i Claude Opus 5.6 przy przeglądzie, jedna runda przeglądu z poprawką. Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są niepotrzebne; nic tu na nie nie czeka i możesz usunąć je ręcznie.

## Jak scalić

Commitem scalającym, który zachowuje commity, a z nimi odnośnik do zapisu tej pracy.

</details>

## Technical changes

- **What an action makes has its own file**, so no caller counts pieces itself: `madeBy` moved from `src/browser/sim/dressing.ts` to the new `src/browser/sim/action-products.ts`; the three refusals in `camp-pick.ts` read it; `waited-things.ts` changes its import line only.
- **A test holds that every animal with a carcass reveals its meat**, read from the game's data: `tests/sim/carcass-discovery.test.mjs`. `tests/sim/action-products.test.mjs` is new beside it.
- **The reason of a lost loot follows the places of the thing**, so the first large thing that is no carcass gets a true reason: `lossReason` in `src/browser/view/chronicle-entries.ts`.
- **Following a fight on the screen has its own file**, moved word for word from `clock.ts` to `src/browser/view/fight-followed.ts`.
- **Fix of the review's two Minor findings:** a case that holds the room asked of an over-full chest for a cooking (`tests/sim/camp-cooking-pick.test.mjs`) and a comment wrapped again.
- Rows for the two new files in the coding guideline tables of the simulation and of the browser modules.

## Checks

- **Final gate:** the CI run on the last head of this request; its result is added here when it ends.
- Focused tests by the author on the change: 585 passed, 0 failed; after the fix, 45 passed, 0 failed; the reviewer ran 171, 0 failed. Lint, formatting, the foundation check (0 errors) and the instruction-file check (0 errors) passed.
- Proof of unchanged play: all 74 reference programs on seeds 1-500, before and after, 76 result files compared, 0 differing. The camp is not played by it; the camp's tests hold the first change.
- Own-work check of the author: the moved count broken on purpose made the camp's cooking refusal tests fail.
- Mutation run by the reviewer: 18 mutants, 13 killed, 2 survived, 3 reached by no test; one survivor stood in a changed statement and the fix added its test; the other four are in statements this change did not alter.
- Not run: the mutation tool before the move; the whole set of tests on this computer (left to CI).
- Directories of earlier tasks left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy that goes with the directory holding it); `zasady-z-kafelka` (branch `task/zasady-z-kafelka`, uncommitted changes and not merged).

## Foundation entries

The change writes and alters no entry. New tests that hold a sentence of a decision: `tests/sim/action-products.test.mjs` (D-1026) and `tests/sim/carcass-discovery.test.mjs` (D-121).

## Minor findings

none

## Findings outside the task's scope

- A function that tells whether a thing is a carcass is now used only inside its own file, so it need not be exported; harmless. Reviewer: "`isCarcass` no longer needs its `export`. `src/browser/sim/loot.ts:75`. (…) The word can go once the neighbouring cycle is merged."
- A recorded decision speaks of a carcass, the chronicle now of any thing of several places; no such thing exists today, so nobody sees a difference, but the first one added should widen the decision. Reviewer: "D-1314 speaks of a carcass, the code now of any thing of several places" (`src/browser/view/chronicle-entries.ts`, `lossReason`).

## Course of the cycle

- **Task and sources:** an independent task, "loop2: porządek po tuszach — cztery naprawy, które mogą iść od razu", ready for the cycle on 2026-12-31, from the author's backlog; base `152fb7732` of `main`.
- **Process pin:** `05c7b272`, unchanged.
- **Spec:** none; the task leaves no open design choice.
- **Route:** one author without a plan, since one agent can hold the four moves; the review of the whole change passed with two Minor findings, fixed and reviewed.
- **Plan:** none.
- **Choices:** 1 other choice of the orchestrator (the new test stands apart from a test file a parallel cycle changes); the author's own are in its report in the record.
- **Blocking findings left:** none.
- **Record:** added by the commit that the link here will name.
