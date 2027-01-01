**State: ready** — every step of the cycle ran, and nothing below waits for your answer.

## What you will see

Nothing changes in the game. The knowledge card, the line of a working dish beside a character's values, the explanations and the warnings on the card that sends a character keep their words, "Nakarm" offers the same things in the same order, and no number or saved game changes.

Behind the screen three things are now said in one place each:

- What a dish does. A new kind of effect that a screen place does not answer is refused by the type check, and so is a dish that would strengthen a spell.
- What those fed eat. The list of each group is the only place; raw meat no longer carries a second mark of its own.
- Who can never feed them. This is a rule of the game now, and the card only asks it.

The same seeds give the same results: the reference programs of every map where a dish works or somebody is fed, and a sample of the others (24 of 76), played the seeds 1 to 500 before and after, with identical result files. The other 52 were not played, as you asked for this session.

### Underneath

A dish has one effect with a kind name and its minutes. The screens take their answers from one table by kind.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. A correction of one entry of the game's foundation that the task did not name: the entry on how an action names what it acts on now says that "Nakarm" takes the things that are food and also what the lists of those fed name. The old sentence became false with the task's second point.
2. A new rule for how code is written, with no decision entry behind it: a place that has to answer something for each kind of dish effect takes its answers from the one table, so a new kind without an answer does not compile.
3. Tests that hold sentences of the foundation changed. New ones cover what "Nakarm" takes, who could never feed those fed, and the warning on the card. One test of saved games quotes the corrected sentence now, and one test of the feeding rule quotes a shorter part of its sentence. The test of the rule on new kinds of action and condition shares its compiler helpers with the new type test and asks for the same things as before.

## Cost

About 34 minutes of working time, counted up to the opening of this request. 32 million tokens, 30 million of them read from cache: one author on Sonnet, reviews on Opus, the orchestrator on Sonnet. Two rounds of fix and review. The table of stages is in the record, linked at the end.

Directories of earlier tasks still stand because the script could not tell they were no longer needed; nothing in this request waits for them, and you may remove them by hand.

## How to merge

With a merge commit, which keeps the commits, since the link to the record survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — wszystkie kroki cyklu przeszły, nic poniżej nie czeka na twoją odpowiedź.

## Co zobaczysz

W grze nic się nie zmienia. Karta wiedzy, wiersz działającej potrawy przy wartościach postaci, objaśnienia i ostrzeżenia na karcie wysyłania mają te same słowa, „Nakarm” daje do wyboru te same rzeczy w tej samej kolejności, a liczby gry i zapis gry się nie zmieniają.

Pod spodem trzy rzeczy stoją teraz każda w jednym miejscu:

- Co robi potrawa. Nowy rodzaj skutku bez odpowiedzi w którymś miejscu na ekranie nie przejdzie sprawdzenia typów, tak samo potrawa, która wzmacniałaby czar.
- Co jedzą podopieczni. Jedynym miejscem jest lista każdej grupy; surowe mięso nie ma już drugiego, własnego znaku.
- Kto nigdy ich nie nakarmi. To teraz zasada gry, a karta tylko o nią pyta.

Te same ziarna dają te same wyniki: programy wzorcowe wszystkich map, na których działa potrawa albo ktoś jest karmiony, i próbka pozostałych (24 z 76) zagrały ziarna 1–500 przed zmianą i po niej, a pliki wyników są identyczne. Pozostałych 52 nie grano, zgodnie z twoim poleceniem na tę sesję.

### Pod spodem

Potrawa ma jeden skutek z nazwą rodzaju i minutami. Ekrany biorą odpowiedzi z jednej tabeli po rodzaju.

## Do twojej decyzji

### Potrzebne od ciebie

none

### Poprawić albo przepuścić

none

### Przyjmujesz, scalając

Scalenie przyjmuje te punkty; jeśli któryś ci nie pasuje, napisz który.

1. Poprawka jednego wpisu z dokumentacji gry, którego zadanie nie wymieniało: wpis o tym, jak czynność nazywa swój cel, mówi teraz, że „Nakarm” bierze rzeczy będące jedzeniem, a także to, co wymieniają listy podopiecznych. Stare zdanie przestało być prawdziwe przez drugi punkt zadania.
2. Nowa reguła pisania kodu, bez wpisu w dzienniku decyzji: miejsce, które dla każdego rodzaju skutku potrawy ma coś odpowiedzieć, bierze odpowiedzi z jednej tabeli, więc nowy rodzaj bez odpowiedzi się nie skompiluje.
3. Zmieniły się testy pilnujące zdań z dokumentacji. Nowe obejmują to, co bierze „Nakarm”, kto nigdy nie nakarmi podopiecznych, i ostrzeżenie na karcie. Jeden test zapisu gry cytuje teraz poprawione zdanie, a jeden test zasady karmienia cytuje krótszą część swojego zdania. Test reguły o nowych rodzajach czynności i warunków dzieli pomocników kompilatora z nowym testem typów i wymaga tego samego co wcześniej.

## Koszt

Około 34 minut pracy, liczone do otwarcia tej prośby. 32 miliony tokenów, z czego 30 milionów z pamięci podręcznej: jeden autor na Sonnecie, przeglądy na Opusie, prowadzący na Sonnecie. Dwie rundy poprawki i przeglądu. Tabela etapów jest w zapisie, z odnośnikiem na końcu.

Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie potrafił stwierdzić, że nie są już potrzebne; nic w tej prośbie na nie nie czeka i możesz je usunąć ręcznie.

## Jak scalić

Commitem scalającym, który zachowuje commity, bo tylko wtedy przetrwa odnośnik do zapisu.

</details>

## Technical changes

- What a dish does is one object with its kind and minutes; the three screen places that treat kinds differently answer through a table over every kind (`src/browser/sim/cooking.ts` `byDishEffect`, `data/items.ts`, `data/item-rows-dishes.ts`, `view/knowledge-facts.ts`, `view/body-row.ts`). A strengthening dish may name only the three actions whose damage the fight adds to.
- The second item property for feeding is gone; the target rule of "Nakarm" reads the lists of those fed (`src/browser/sim/action-targets.ts`, `data/actions.ts`, `data/items.ts`, `data/item-rows-meat.ts`).
- The carcass rule and the never-feeds rule moved from the card's words into the rules (`src/browser/sim/dressing.ts`, `fed.ts`, `view/send-lines.ts`).
- The fix after the review of the whole change: D-443, stale comments and one missing test case. The return step and its fix: the *Verification* of D-1331, the guideline paragraph and a test of the card's warning.

## Checks

- The final gate is the CI run on the last head of this request; its result is filled in here once it ends.
- `sweep` of the reference programs before (`3e171456c`) and after (`13f3d5f40`), 24 of 76 programs, seeds 1–500 in two halves: exit 0 on both sides, 48 result files, none differ. The later commits change comments, tests, the foundation and a guideline only.
- Type test of a new kind of dish effect and of a dish that strengthens a spell: pass; each shown to fail on broken code.
- Own-work check of the author: same words and same feed targets on the built base and the change, 296 entries equal, repeated by the review of the whole change with 250 further explanations equal.
- Walk through the running product: none due, since no word, target or look a user sees changes.
- Working copies of the agents and the orchestrator: all removed.
- Directories of earlier tasks left standing: `pierwsza-podroz` (`task/pierwsza-podroz`) and `slice-25` (`task/pierwsza-podroz-s25`), no merge git can see; `testy-karty-i-python` (`task/testy-karty-i-python`), uncommitted changes; `base` (detached), a base copy named for no task.
- Form check of this description and check of private paths: pass. Checks on the record and its copy: filled in with the record's link.

## Foundation entries

- D-443, `the cycle's`: "Nakarm" takes the items that are a food and also the things that the lists of those fed name, which need no property of their own for it.
- D-1331 changed in its *Verification* alone, with no mark: only "sending stays allowed" stays unchecked.
- Guideline rule with *Decision* `none`, in `guidelines/coding-simulation-module.md`: a place that answers something for each kind of dish effect takes the answers through `byDishEffect`.
- Tests with a `decision:` line added or altered: `tests/sim/action-targets.test.mjs` (D-443, D-1091), `tests/sim/saved-game-fed.test.mjs` (D-443), `tests/sim/fed.test.mjs` (D-1331), `tests/view/send-lines.test.mjs` (D-1331).
- Invariant test altered: `tests/invariants/test_new_mechanic_entries.py` (`new-mechanic-entries`), helpers moved to `tests/invariants/loop2_invariant_support.py`.

## Minor findings

- From the review of the return step, not fixed: the rule on `byDishEffect` stands in the guideline of the simulation, while all three places that use it are in the browser view, whose guideline does not mention it (`guidelines/coding-simulation-module.md`, `guidelines/coding-browser-module.md`). Whoever adds a fourth screen place is not sent to the rule.

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** say what dishes do, what those fed eat and who cannot feed them in one place each; an independent task; base `3e171456c`, which was still the head of `main` at the start.
- **Process pin:** `05c7b2724b8d246d007518ad38d3e955c977fef8`.
- **Spec:** none; the task fixes the shape and left only which rule file takes the rules.
- **Route:** one author without a plan, three bounded refactors.
- **Plan:** none.
- **Choices:** the other choices stand in the record's questions table and the author's report.
- **Blocking findings left:** none.
- **Record:** linked after the commit that adds it.
