**State: ready** — nothing below waits for your answer; merging accepts the two items listed.

## What you will see

A player who returns after 30 days with twelve characters now waits about two seconds while the game works out what happened, instead of up to five and a half. The longest of the five setups measured fell to 2.3 seconds, and the agreed limit is 5 seconds. The game computes exactly the same result as before; only the time differs. The times were measured on your computer, not on a phone.

### Underneath

The game stops doing work that nobody used, in five places of its computation: it no longer searches paths over a whole map when the answer is already known, builds the ✓ and ✗ marks only where someone reads them, and walks shorter lists.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The written reason behind the five-second limit now gives the new times and no longer says the limit is exceeded. It keeps the earlier observation that your computer has sometimes been about twice as slow. The limit itself is unchanged.
2. The written reason behind the speed of the earning loop now gives the new time it takes to catch up one character's week away. The rule itself is unchanged.

## Cost

About half an hour of agents' work: the change and its proof on Claude Sonnet 5.6, an independent review on Claude Opus 5.6, no round of fixes. About 18.7 million tokens so far, 17.8 million of them read from cache. The table of stages is in the record of the cycle, linked at the end.

Directories of earlier tasks still stand on your computer because the cleanup script could not tell they were no longer needed; nothing in this request waits for them, and you may remove them by hand.

## How to merge

Merge with a merge commit, not a squash: the link to the record of the cycle survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — nic poniżej nie czeka na twoją odpowiedź; scalenie przyjmuje dwie wymienione pozycje.

## Co zobaczysz

Gracz, który wraca po 30 dniach z dwunastoma postaciami, czeka teraz około dwóch sekund, aż gra policzy, co się działo, zamiast do pięciu i pół. Najdłuższy z pięciu mierzonych układów spadł do 2,3 sekundy, a ustalony limit to 5 sekund. Gra liczy dokładnie ten sam wynik co przedtem; zmienia się tylko czas. Czasy zmierzono na twoim komputerze, nie na telefonie.

### Pod spodem

Gra przestaje wykonywać pracę, z której nikt nie korzystał, w pięciu miejscach obliczeń: nie szuka dróg po całej mapie, gdy odpowiedź jest już znana, znaki ✓ i ✗ tworzy tylko tam, gdzie ktoś je czyta, i przegląda krótsze listy.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić czy przepuścić

none

### Przyjmujesz scaleniem

Scalenie przyjmuje te pozycje; jeśli któraś ci nie odpowiada, napisz która.

1. Zapisane uzasadnienie limitu pięciu sekund podaje teraz nowe czasy i nie mówi już, że limit jest przekroczony. Zachowuje wcześniejszą obserwację, że twój komputer bywał około dwa razy wolniejszy. Sam limit się nie zmienia.
2. Zapisane uzasadnienie tempa pętli zarobkowej podaje teraz nowy czas nadrabiania tygodnia nieobecności jednej postaci. Sama reguła się nie zmienia.

## Koszt

Około pół godziny pracy agentów: zmiana i jej dowód na Claude Sonnet 5.6, niezależny przegląd na Claude Opus 5.6, bez rundy poprawek. Dotąd około 18,7 miliona tokenów, z czego 17,8 miliona czytanych z pamięci podręcznej. Tabela etapów jest w zapisie cyklu, z linkiem na końcu.

Na twoim komputerze nadal stoją katalogi wcześniejszych zadań, bo skrypt sprzątający nie mógł uznać ich za niepotrzebne; ta prośba na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, nie przez squash: tylko wtedy przetrwa link do zapisu cyklu.

</details>

## Technical changes

Commit `82221acb3` removes needless work in five places of `src/browser/sim/` and adds one test; commit `234666172` updates the times in the rationales of D-247 and D-239.

- `walk-targets.ts`: `nearestByWalking` answers at once when no tile matches or the tile stood on matches.
- `program.ts`: a pick that stops at the winner (`throughWinner`) no longer builds the condition marks; the marks on screen come from a path that does not set it.
- `skills.ts`: `skillBonus` walks the branches a character bought. The sum now follows the order of the ranks in the save. Every effect kind with a fractional amount has one branch in today's data, so no result differs; a later data change giving one kind three or more fractional branches could make the last bit of the sum depend on the order of purchase, and nothing guards it.
- `worn.ts`, `places.ts`: the same lists and sums without intermediate arrays.

How the proof was made: `sweep` of all 78 reference programs, each on the map of `REFERENCE_PROGRAM_MAPS`, seeds 1-500, base `a42951e35` against `82221acb3` with the same flags (`--ranks`, `--gear`, `--chest` and overlays as "A rebuild of the simulation" gives), result files compared by `cmp`: 78 of 78 identical. A digest of the whole 30-day catch-up (state and events) is identical in all five layouts. The rebuilt functions of both builds also agree on random inputs. `enchanting.ts` is untouched, so the proof is `sweep` and not two full measurements.

How the times were taken: `performance.now()` around `catchUp` alone, 5 repeats from the same state, the median; base and change one after another for each layout; Intel Core i7-12700H, Node v24.17.0; no other run in the shared queue. Characters have no bought branches and no gear.

| Map and program | 12 characters, 30 days | Before | After |
| --- | --- | --- | --- |
| Las — głębiej, `forestDeepBest` | loops that never die | 5.45 s | 2.25 s |
| Las — głębiej, `forestDeepBest` | loops that can die | 5.00 s | 2.27 s |
| Las — głębiej, `forestDeepBest` | six in loops, six at camp work | 2.84 s | 1.59 s |
| Las, `forestBest` | loops that never die | 3.75 s | 1.78 s |
| Las, `forestBest` | all at camp work | 1.45 s | 0.91 s |

Single repeats of the new code reached 3.5 s in one layout.

## Checks

- Final gate: the CI run on the last commit of this request; its result is added here when it ends.
- Own-work check of the author: the requirement most likely unmet was "the same result down to every draw"; the full `sweep` and the comparison on random inputs showed no difference.
- Review of the whole change: PASS, no finding. It repeated five sweeps and one catch-up digest (identical), measured 2.30 s and 1.99 s for the two longest layouts, and ran a mutation check of the changed lines (49 mutants, 41 killed, 8 survivors judged equivalent or covered by other test files).
- Not run on the author's computer: the whole test set and the whole directories `tests/sim` and `tests/view`; CI runs them.
- Directories of earlier tasks kept by the cleanup script: `nieaktualne-opisy-fundamentu` (`task/nieaktualne-opisy-fundamentu`, uncommitted changes, commits not on origin), `testy-karty-i-python` (`task/testy-karty-i-python`, uncommitted changes), `base` (detached, a base copy named for no task).

## Foundation entries

- D-247, `the cycle's`: the catch-up of 12 characters over 30 days now takes under half of the limit in every measured layout; the rationale no longer says the limit is exceeded. The binding sentences are unchanged.
- D-239, `the cycle's`: a week of absence of one earning loop catches up in 43 ms on Las and 55 ms on „Las — głębiej”. The binding sentences are unchanged.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** the return after a long absence fits in five seconds; an independent task, dated 2027-01-02.
- **Process pin:** `bbcd3b94`.
- **Spec:** none; the task names the five places and left no open design choice.
- **Route:** one author without a plan, since the change is small and in one part.
- **Plan:** none.
- **Choices:** 0 recorded in the questions table.
- **Blocking findings left:** none.
- **Record:** added after the request opens.
