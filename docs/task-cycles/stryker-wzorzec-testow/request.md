**State: ready** — no item waits for your answer; merging accepts the items below.

## What you will see

Nothing changes in the game. The tool that breaks the game's code on purpose, to see whether the tests notice, now finds its test files by one pattern instead of a hand-written list of 203 files. A new test file of the game rules no longer has to be added anywhere.

One trial run of the tool, which runs the tests and breaks nothing, reported 203 tests, and there are 203 test files it should take. The earlier review case (AIR-933) asked for two runs, before and after. One run was made, because the old check already guaranteed that the list was complete, so the number before was known.

### Underneath

The check that guards the setting now asks for exactly this pattern, and the foundation records what the pattern means to the tool.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The foundation now records one more outside fact: in the pattern library the tool uses, the "everything except" notation takes in every name that matches none of the names listed in it. You did not see this sentence in the task. It is recorded because the guarding check only compares the text of the pattern, so the rule rests on what the library takes that text to mean.
2. The check that guards the setting was rewritten: it asks for the exact pattern and no longer looks at which test files exist, as the task asked. An emptied test folder would pass it; the trial run of the tool would show that.

## Cost

About 15 minutes of agent work, of which about 9 waiting for tools. About 9.2 million tokens, most of them read from a cache: 7.8 million on Sonnet and 1.3 million on Opus. No review round with a fix. The table of stages is in the record linked below.

One plain note: directories of earlier tasks still stand because the script could not tell they were no longer needed. Nothing in this request waits for them, and you may remove them by hand.

## How to merge

Merge with a merge commit, which keeps the commits, so that the link to the record keeps working.

<details>
<summary>Po polsku</summary>

**Stan: gotowe** — żaden punkt nie czeka na Twoją odpowiedź; scalenie oznacza akceptację punktów poniżej.

## Co zobaczysz

W grze nic się nie zmienia. Narzędzie, które celowo psuje kod gry i sprawdza, czy testy to zauważą, znajduje teraz pliki testów po jednym wzorcu zamiast po ręcznej liście 203 plików. Nowego pliku testu zasad gry nigdzie już nie trzeba dopisywać.

Jeden próbny przebieg narzędzia, który puszcza testy i niczego nie psuje, pokazał 203 testy, a plików testów, które ma brać, jest 203. Wcześniejsza sprawa z przeglądu (AIR-933) przewidywała dwa przebiegi, przed zmianą i po niej. Zrobiony jest jeden, bo dotychczasowe sprawdzenie gwarantowało, że lista jest pełna, więc liczba sprzed zmiany była znana.

### Pod spodem

Sprawdzenie pilnujące ustawienia wymaga teraz dokładnie tego wzorca, a fundament zapisuje, co ten wzorzec znaczy dla narzędzia.

## Do Twojej decyzji

### Potrzebne od Ciebie

none

### Poprawić albo przepuścić

none

### Akceptujesz, scalając

Scalenie oznacza akceptację tych punktów; jeśli któryś Ci nie pasuje, napisz który.

1. Fundament zapisuje o jeden fakt z zewnątrz więcej: w bibliotece wzorców, której używa narzędzie, zapis „wszystko oprócz” obejmuje każdą nazwę, która nie pasuje do żadnej z wymienionych w nim nazw. Tego zdania nie było w zadaniu. Jest zapisane, bo sprawdzenie porównuje tylko sam tekst wzorca, więc reguła stoi na tym, jak biblioteka ten tekst rozumie.
2. Sprawdzenie pilnujące ustawienia zostało przepisane: wymaga dokładnie tego wzorca i nie patrzy już, jakie pliki testów istnieją, tak jak chciało zadanie. Opróżniony katalog testów by je przeszedł; pokazałby to próbny przebieg narzędzia.

## Koszt

Około 15 minut pracy agentów, z czego około 9 to czekanie na narzędzia. Około 9,2 mln tokenów, w większości czytanych z pamięci podręcznej: 7,8 mln na Sonnecie i 1,3 mln na Opusie. Żadnej rundy poprawek po recenzji. Tabela etapów jest w zapisie cyklu z odnośnika niżej.

Katalogi wcześniejszych zadań nadal stoją, bo skrypt nie mógł stwierdzić, że są już niepotrzebne. Nic w tym requeście na nie nie czeka; można je usunąć ręcznie.

## Jak scalić

Scal commitem scalającym, który zachowuje commity, żeby odnośnik do zapisu cyklu dalej działał.

</details>

## Technical changes

The setting and its check (commit 265c3a33): `stryker.config.json` `tap.testFiles` is `["tests/sim/!(rules).test.mjs"]`; `tests/quality/test_mutation_test_selection.py` asserts exactly that list; `guidelines/testing.md` says the pattern takes the files in; D-94, `mutation-test-selection` and the new fact `stryker-test-file-patterns` are written. The return step (commit 40efdc89): the fact `glob-pattern-negation`, and D-94 *Verification* names the parts nothing checks. No fix round.

## Checks

- The final gate is the CI run on the last head of this branch: its result is added here when it ends.
- Full `npm test`, the rest of `tests/quality` and larger batches were not run on the author's computer; CI runs them.
- Trial run of the tool: `node node_modules/@stryker-mutator/core/bin/stryker.js run --dryRunOnly --mutate "src/browser/sim/hex.ts:10-30"`, exit 0, "Ran 203 tests in 7 minutes and 24 seconds"; `tests/sim/*.test.mjs` without `rules.test.mjs`: 203.
- The guarding test failed with the old list (exit 1) and passes with the pattern (exit 0). Own-work check: the pattern leaves out `rules.test.mjs` alone, probed with the tool's own file search on names such as `rules-extra.test.mjs`.
- `foundation_check.py` exit 0, 0 errors; `check_instructions.py` exit 0, 0 errors; Ruff on the changed test exit 0.
- No mutation run of the reviewer: no simulation code changed.
- Form check of this description and check of private paths: exit 0.
- Record checks: filled in with the link to the record.
- Directories of earlier tasks left standing: `testy-karty-i-python` (branch `task/testy-karty-i-python`, uncommitted changes); `base` (detached, a base copy named for no task, which goes only with the directory that holds it).

## Foundation entries

- D-94 (changed, projected by the task): the mutation run takes in the simulation tests by one pattern instead of a list.
- `mutation-test-selection` (changed, projected by the task): the configuration selects the tests by the pattern `tests/sim/!(rules).test.mjs`.
- `stryker-test-file-patterns` (row 1): StrykerJS 10.0.0 with its TAP runner takes the entries of `tap.testFiles` as glob patterns.
- `glob-pattern-negation` (the cycle's): in glob 13.0.6, `!(…)` in a part of a path pattern matches anything that matches none of the patterns in the parentheses.
- Invariant test altered: `tests/quality/test_mutation_test_selection.py`.

## Minor findings

none

## Findings outside the task's scope

none

## Course of the cycle

- **Task and sources:** independent task "Stryker takes test files by a pattern instead of a hand list", from the author's backlog, updated 2026-12-26; base `2fe597c4`, which holds the merged ore extraction the task waited for.
- **Process pin:** `bc3ad67e`, unchanged.
- **Spec:** none; the task leaves no open design choice.
- **Route:** one author without a plan.
- **Plan:** none.
- **Choices:** none that the task or the foundation left open beyond the items above.
- **Blocking findings left:** none.
- **Record:** added after this request opened.
