**State: ready** — nothing below waits for your answer.

## What you will see

Nothing changes on any screen. The game can now tell, already at the moment of an attack, the turns the fight will come to with the program as it stands: who does what, in what order, with what effect and how it ends. These are the turns the game itself resolves in the fifth minute. No screen asks for them yet; the later task that shows a fight blow by blow will.

### Underneath

One new function of the simulation passes the game's own minutes on a copy of the state, one by one, until the attack is over, and changes neither the state nor the save. The combat rules and the shape of a turn are untouched.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. New tests hold sentences of three existing decisions: that the turns of an attack are resolved in its fifth minute with the program as it stands then, that a change of the program leaves that minute intact, and in what order a minute of combat passes, a map solved early ending the attack without turns. No decision changes; a later change of one of those sentences has to revisit these tests.

## Cost

About 41 minutes of agents' working time up to this description; the writing and checking was done by a cheaper model (claude-sonnet-5-6) and the independent review by the strongest one allowed (claude-opus-5-6); about 15.3 million tokens, 14.6 million of them read from a cache. One round of review found a problem (the new test file was not listed for mutation testing), one fix and one review of the fix closed it. The table of stages is in the committed record.

## How to merge

Merge with a merge commit, which keeps the commits and with them the link to the record. A second task now in progress changes how combat resolves (new spells): whoever merges later runs the tests of both together, with the new spells in the fight's program.

The foundation has waited for a review through 122 merges since the last one. The task for it already stands in your backlog, "Przegląd fundamentu loop2", done with the skill `the-way-review-foundation` in a session in this repository. Nothing in this request waits for it.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic poniżej nie czeka na Twoją odpowiedź.

## Co zobaczysz

Na żadnym ekranie nic się nie zmienia. Gra umie teraz już w chwili ataku podać tury, na jakie walka się rozstrzygnie z programem takim, jaki jest: kto co robi, w jakiej kolejności, z jakim skutkiem i czym walka się kończy. To te same tury, które gra sama rozstrzyga w piątej minucie. Żaden ekran jeszcze o nie nie pyta; zrobi to późniejsze zadanie, które pokaże walkę cios po ciosie.

### Pod spodem

Jedna nowa funkcja symulacji przeprowadza kopię stanu przez minuty gry, po jednej, aż atak się skończy, i nie zmienia ani stanu, ani zapisu. Zasady walki i kształt tury zostają bez zmian.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

none

### Akceptujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś Ci nie pasuje, napisz który.

1. Nowe testy trzymają zdania trzech istniejących decyzji: że tury ataku rozstrzygają się w jego piątej minucie programem takim, jaki wtedy jest, że zmiana programu nie przesuwa tej minuty, oraz w jakiej kolejności mija minuta walki (mapa rozwiązana wcześniej kończy atak bez tur). Żadna decyzja się nie zmienia; kto kiedyś zmieni jedno z tych zdań, musi wrócić do tych testów.

## Koszt

Około 41 minut pracy agentów do chwili tego opisu; kod pisał i sprawdzał tańszy model (claude-sonnet-5-6), a niezależną recenzję zrobił najmocniejszy dozwolony (claude-opus-5-6); około 15,3 mln tokenów, z tego 14,6 mln odczytanych z pamięci podręcznej. Jedna runda recenzji znalazła problem (nowy plik testów nie był wpisany na listę testów mutacyjnych), zamknęła go jedna poprawka i jedna recenzja poprawki. Tabela etapów leży w zapisanym przebiegu cyklu.

## Jak scalić

Scal commitem scalającym: zachowuje commity, a z nimi odnośnik do przebiegu cyklu. Drugie zadanie w toku zmienia rozstrzyganie walki (nowe czary): kto scala później, puszcza testy obu razem, także z nowymi czarami w programie walki.

Fundament czeka na przegląd od 122 scaleń. Zadanie na ten przegląd stoi już w Twoim backlogu, „Przegląd fundamentu loop2”, robione skillem `the-way-review-foundation` w sesji w tym repozytorium. Nic w tym PR na niego nie czeka.

</details>

## Technical changes

- The game can now be asked for the turns of the attack under way: `encounterTurns` in `src/browser/sim/run-readouts.ts` returns the turns with their outcome, "the map is solved first" or "no attack" (commit `20ffda4f`), with ten test cases in `tests/sim/encounter-turns.test.mjs`. No existing simulation function is moved or changed.
- The new test file now takes part in mutation testing: one line in `stryker.config.json` (commit `279722af`, the fix of the review's finding).

## Checks

- The final gate is the CI run on the head of this request; its result is added here when the run ends.
- No gate ran on the base: the base is a merge commit with the files of its merged branch, so the list of tests failing before the change comes from merged request #237, whose CI passed; no test failed before.
- Not run by the cycle: the full gate on its own computer, and the `progression` measurement (the change adds a function and moves no existing one).
- Mutation testing was not completed with the repository's own configuration: its initial test run timed out on the first commit and was not repeated. A run limited to the new test file killed 13 of 13 mutants of the new function.
- Focused checks of the last author and reviewer runs, all passing: the ten new cases, the mutation-test selection test, the Node test selection test, the foundation check and the instruction check. The mutation-test selection test failed once, before the fix, and passed after it.
- The author's own-work check: the turns of the whole fight from any minute, although the game's loop stops at a discovery; the discovery case passes on the code and fails when the loop is replaced by one call.
- No check of the cycle took over 15 minutes.
- Directories of earlier tasks left standing by the cleanup script (name, branch, reason): krajobrazy-map, `task/krajobrazy-map`, commits not on origin, not merged; serwer-i-kopie, `task/serwer-i-kopie`, uncommitted changes, not merged; skutki-w-walce-i-czary, `task/skutki-w-walce-i-czary`, commits not on origin, not merged; strona-przegladu-rysunkow, `task/strona-przegladu-rysunkow`, uncommitted changes, commits not on origin, not merged; testy-karty-i-python, `task/testy-karty-i-python`, uncommitted changes; base, detached, a base copy named for no task; testy-w-przegladarce, `task/testy-w-przegladarce`, uncommitted changes, not merged; wlasny-mag-i-wilk, `task/wlasny-mag-i-wilk`, commits not on origin, not merged; wytwarzanie-rzemieslnika, `task/wytwarzanie-rzemieslnika`, uncommitted changes, commits not on origin, not merged.

## Foundation entries

- No entry is written or changed. Three decisions gain tests that hold a sentence of them: D-141 (two sentences, `tests/sim/encounter-turns.test.mjs`), D-71 (the order of a combat minute, same file) and D-131 (which edits reset the solving progress, same file).

## Minor findings

none

## Findings outside the task's scope

1. A player who edits their own save to put the end of a fight very far off would freeze the page when a screen first asks for the turns; the game itself never writes such a save, and no screen asks yet. Reviewer (graded Minor): "a hand-edited save with a distant `resolveMinute` makes one call very long" — the loop in `src/browser/sim/run-readouts.ts:151`; the cause is the load at `src/browser/sim/saved-game.ts:931`, which admits any `resolveMinute` not before `attackMinute`; with 200,000 minutes one call took 31.6 s.

## Course of the cycle

- **Task and sources:** "tury walki znane w chwili ataku", the plan item `tury-walki-z-gory` of the plan of project 5; base `main` 80866e7c.
- **Process pin:** `49639a42`, unchanged.
- **Spec:** none; the task leaves only choices of how to make what it settles.
- **Route:** one author without a plan: one function with its tests.
- **Plan:** none.
- **Choices:** the cycle's other choices are few; see the questions table of the record.
- **Blocking findings left:** none.
- **Record:** added after the commit of the record.
