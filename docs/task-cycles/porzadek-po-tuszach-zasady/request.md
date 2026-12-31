**State: ready** — one question waits for your answer: whether to make a task of speeding up a slow check.

## What you will see

Nothing in the game looks or behaves differently. Each of four rules now stands in one place, so the next mechanics, the second cook's map first, change it once: when a carcass goes into the backpack, which rule faults are shown at once, what state a defence rule is judged in and whether the creature gets to strike, and when a map gives its recipe.

### Underneath

The same seed gives the same result: every reference program played 500 seeds before and after the change with identical results. The saved game, its version and the numbers of the game are unchanged.

## For you to decide

### Needed from you

none

### Fix or let through

1. One check of this change was slow: replaying every reference program on 500 seeds, before and after, took about 22 minutes for one side on the author's computer (13 for the other). Whoever rebuilds the game's rules waits that long, and an agent that waits past 30 minutes loses the result. The other checks running on the computer at that time were not counted. A task could be named "speed up the replay of the reference programs"; the author reports that the runs were made one after another and could run side by side, which is not measured. Making a task of it costs a later session, and undoing it, nothing. Letting it through costs nothing today, and the next such rebuild waits as long; undoing it, nothing. I recommend making the task, since rebuilds of the game's rules recur. Its weak point: the time is one reading on a busy computer, so the gain may be smaller than it looks. Make a task of it? (Checks, 2)

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

2. The change adds tests that hold sentences of two recorded decisions about the program and about the signs at rules while an attack is under way: one for a defence rule where the creature does not get to strike, one for its fault, and one for a character that flees by the gust spell. One older test of the same kind was rewritten to share a helper; what it expects is unchanged. (Foundation entries)

## Cost

About 1 hour 40 minutes of working time, of which about 1 hour 30 minutes was waiting for tools, mostly tests and replays. Models: claude-sonnet-5-6 (about 17 million tokens) and claude-opus-5-6 (about 6 million). One review round after the first review, for a missing test. The table of stages stands in the committed record. Directories of two earlier tasks still stand because the cleanup could not tell they are no longer needed; nothing here waits for them, and you may remove them by hand.

## How to merge

Merge with a merge commit that keeps the commits, since the link to the record survives only then.

<details>
<summary>W Twoim języku</summary>

**Stan: gotowe** — jedno pytanie czeka na Twoją odpowiedź: czy założyć zadanie przyspieszenia wolnego sprawdzenia.

## Co zobaczysz

W grze nic nie wygląda ani nie działa inaczej. Każda z czterech zasad stoi teraz w jednym miejscu, więc następne mechaniki, najpierw druga mapa kucharza, zmieniają ją raz: kiedy tusza trafia do plecaka, które usterki reguł widać od razu, w jakim stanie ocenia się regułę obrony i czy zwierzę zdąży uderzyć, oraz kiedy mapa daje przepis.

### Pod spodem

To samo ziarno daje ten sam wynik: każdy program wzorcowy zagrał 500 ziaren przed zmianą i po niej z identycznym wynikiem. Zapis gry, jego wersja i liczby gry się nie zmieniły.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić czy przepuścić

1. Jedno sprawdzenie tej zmiany było wolne: odegranie wszystkich programów wzorcowych na 500 ziarnach, przed zmianą i po niej, zajęło na komputerze autora około 22 minut dla jednej strony (13 dla drugiej). Tyle czeka każdy, kto przebudowuje zasady gry, a agent czekający dłużej niż 30 minut traci wynik. Innych sprawdzeń działających w tym czasie na komputerze nie liczono. Zadanie mogłoby się nazywać „przyspieszyć odgrywanie programów wzorcowych”; autor pisze, że przebiegi szły jeden po drugim i mogłyby iść obok siebie, czego nie zmierzono. Założenie zadania kosztuje późniejszą sesję, cofnięcie — nic. Przepuszczenie nie kosztuje dziś nic, a następna taka przebudowa poczeka tak samo; cofnięcie — nic. Polecam założyć zadanie, bo przebudowy zasad gry się powtarzają. Słaba strona: czas to jeden odczyt na zajętym komputerze, więc zysk może być mniejszy, niż wygląda. Założyć z tego zadanie? (Checks, 2)

### Akceptujesz scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

2. Zmiana dodaje testy trzymające zdania dwóch zapisanych decyzji o programie i o znakach przy regułach w czasie ataku: jeden dla reguły obrony, gdy zwierzę nie zdąży uderzyć, jeden dla jej usterki i jeden dla postaci, która ucieka czarem podmuchu. Jeden starszy test tego rodzaju przepisano, żeby dzielił pomocniczą funkcję; to, czego oczekuje, się nie zmieniło. (Foundation entries)

## Koszt

Około 1 godziny 40 minut pracy, z czego około 1,5 godziny to czekanie na narzędzia, głównie testy i odegrania. Modele: claude-sonnet-5-6 (około 17 milionów tokenów) i claude-opus-5-6 (około 6 milionów). Jedna runda przeglądu po pierwszym przeglądzie, o brakujący test. Tabela etapów leży w zatwierdzonym zapisie cyklu. Katalogi dwóch wcześniejszych zadań nadal stoją, bo sprzątanie nie umiało stwierdzić, że są zbędne; nic tu na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, bo tylko wtedy przetrwa odnośnik do zapisu cyklu.

</details>

## Technical changes

The four rules moved, in the simulation and one view helper (commit 7235ea965), after two tests pinning the current behaviour (dd9c51109):

- When a carcass goes into the backpack, and when „Opraw” will not start: `src/browser/sim/dressing.ts`; the fact that a map's creature leaves a thing stands in the new `src/browser/sim/map-loot.ts`.
- Which fault reasons are in sight at once: `inSightAtOnce` in `src/browser/sim/rule-faults.ts`, read there and in `fault-marks.ts`.
- The defence turn: `firstDefenceTurn` in `src/browser/sim/combat.ts` cuts the program to the character's repertoire itself. The difference the task keeps stays: the signs judge the rule even where the creature does not strike, the fault says it will not start.
- When a map gives its recipe, and which discoveries are recipes: the new `src/browser/sim/map-recipe.ts`, called by `game.ts` and `src/browser/view/status-row.ts`.

The fix of the review's one Minor finding adds one test (aab43fa5c).

## Checks

1. The final gate is the CI run on the last head of this request; its result follows here.
2. The replay proof: `node balance/cli.mjs sweep` for the 74 reference programs, seeds 1-500, before and after, outputs compared with `cmp`: 74 identical (exit 0). One thread; before side about 13 minutes on dd9c51109, after side about 22 minutes on 7235ea965. Other runs beside it were not counted. The reviewer did not repeat it.
3. Focused tests, build, typecheck, lint, format, size test, foundation check and instruction-file check passed on this computer (author and reviewer); the reviewer's mutation run killed 109 of 119 mutants, the rest judged equivalent, held by view tests, or closed by the fix. The whole `npm test` was not run locally, by the rules of this computer.
4. Own-work checks: the author's on "the game plays the same" (the replay above); the fix's, that the new test fails for the break it is for.
5. Form check and private-path check of this description: passed before publishing.

## Foundation entries

No foundation entry is written or changed. Changed invariant tests: new tests in `tests/sim/rule-faults.test.mjs` (holds a sentence of D-1263) and `tests/sim/rule-signs.test.mjs` (two, holding sentences of D-309); the test "no defence wins where the character's turn beats the creature" now builds its club through a shared helper, with the same assertion.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the rules of the carcass, the defence turn and the recipe in one place each, with no change of play; an independent task, accepted 2026-12-31.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`, unchanged.
- **Spec:** none; no open design choice.
- **Route:** one author without a plan: four moves of one rebuild that one agent can hold.
- **Plan:** none.
- **Choices:** 3 of how to make it, in the record's questions table.
- **Blocking findings left:** none.
- **Record:** added after it is committed.
