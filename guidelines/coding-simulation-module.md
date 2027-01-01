# Coding guidelines — simulation-module

- **Discipline:** coding
- **Applies to:** simulation

## When to read

Przed dodaniem lub zmianą modułu symulacji w `src/browser/sim/`, poza danymi
treści gry i poza plikami zapisu gry `src/browser/sim/saved-game.ts` oraz
czytnika zapisów poprzednich wersji (`carried-*.ts`, `closed-outings.ts` i
`completed-understanding.ts`), które mają własne wytyczne w
`guidelines/coding-saved-game.md`. Czytaj również ogólne
wytyczne kodowania.

Zmiana symulacji, która nie ma zmieniać rozgrywki — przeniesienie kodu między
plikami, przebudowa funkcji — dowodzi tego identycznym wynikiem `sweep` przed
nią i po niej: każdy program wzorcowy gra mapę, dla której jest napisany, na
ziarnach 1–500, z tymi samymi flagami. Gdy przebudowa dotyka kodu zaklętych
rzeczy, których `sweep` nie gra, dowodem jest identyczny wynik dwóch pełnych
pomiarów `progression --full`. Flagi, zakres tego dowodu i oba sposoby opisuje
sekcja „A rebuild of the simulation” w `.claude/skills/loop2-balance/SKILL.md`.

## Files of this kind

| File | Status | Decision |
| --- | --- | --- |
| `src/browser/sim/action-kinds.ts` | copy | — |
| `src/browser/sim/action-price.ts` | copy | — |
| `src/browser/sim/action-products.ts` | copy | — |
| `src/browser/sim/action-targets.ts` | copy | — |
| `src/browser/sim/activity-start.ts` | copy | — |
| `src/browser/sim/attack-cooldown.ts` | copy | — |
| `src/browser/sim/body.ts` | copy | — |
| `src/browser/sim/branch-actions.ts` | copy | — |
| `src/browser/sim/branch-ranks.ts` | copy | — |
| `src/browser/sim/camp-landing.ts` | copy | — |
| `src/browser/sim/camp-minutes.ts` | copy | — |
| `src/browser/sim/camp-pick.ts` | copy | — |
| `src/browser/sim/camp-programs.ts` | copy | — |
| `src/browser/sim/camp-state.ts` | copy | — |
| `src/browser/sim/camp-walk.ts` | copy | — |
| `src/browser/sim/carried-closing.ts` | copy | — |
| `src/browser/sim/carried-elements.ts` | copy | — |
| `src/browser/sim/carried-numbers.ts` | copy | — |
| `src/browser/sim/carried-outings.ts` | copy | — |
| `src/browser/sim/carried-programs.ts` | copy | — |
| `src/browser/sim/carried-save.ts` | copy | — |
| `src/browser/sim/carried-team.ts` | copy | — |
| `src/browser/sim/carried-trees.ts` | copy | — |
| `src/browser/sim/character.ts` | copy | — |
| `src/browser/sim/chest-leave.ts` | copy | — |
| `src/browser/sim/closed-outings.ts` | copy | — |
| `src/browser/sim/combat-pieces.ts` | copy | — |
| `src/browser/sim/combat-rules.ts` | copy | — |
| `src/browser/sim/combat-spells.ts` | copy | — |
| `src/browser/sim/combat.ts` | copy | — |
| `src/browser/sim/completed-understanding.ts` | copy | — |
| `src/browser/sim/cooking.ts` | copy | — |
| `src/browser/sim/document-checks.ts` | copy | — |
| `src/browser/sim/dressing.ts` | copy | — |
| `src/browser/sim/element-words.ts` | copy | — |
| `src/browser/sim/enchanting.ts` | copy | — |
| `src/browser/sim/equipping.ts` | copy | — |
| `src/browser/sim/extraction.ts` | copy | — |
| `src/browser/sim/fault-marks.ts` | copy | — |
| `src/browser/sim/fed.ts` | copy | — |
| `src/browser/sim/fight-resources.ts` | copy | — |
| `src/browser/sim/first-rule.ts` | copy | — |
| `src/browser/sim/first-tools.ts` | copy | — |
| `src/browser/sim/former-names-lookup.ts` | copy | — |
| `src/browser/sim/function-acts.ts` | copy | — |
| `src/browser/sim/function-copy.ts` | copy | — |
| `src/browser/sim/function-uses.ts` | copy | — |
| `src/browser/sim/function-variables.ts` | copy | — |
| `src/browser/sim/furnace.ts` | copy | — |
| `src/browser/sim/game.ts` | exemplar | D-35 |
| `src/browser/sim/gathering.ts` | copy | — |
| `src/browser/sim/gear-places.ts` | copy | — |
| `src/browser/sim/gear.ts` | copy | — |
| `src/browser/sim/gone-parts.ts` | copy | — |
| `src/browser/sim/ground.ts` | copy | — |
| `src/browser/sim/hex.ts` | copy | — |
| `src/browser/sim/hints.ts` | copy | — |
| `src/browser/sim/journey-opening.ts` | copy | — |
| `src/browser/sim/journey-paths.ts` | copy | — |
| `src/browser/sim/journey-records.ts` | copy | — |
| `src/browser/sim/journey-tiles.ts` | copy | — |
| `src/browser/sim/journey-world.ts` | copy | — |
| `src/browser/sim/journey.ts` | copy | — |
| `src/browser/sim/judging-record.ts` | copy | — |
| `src/browser/sim/judging.ts` | copy | — |
| `src/browser/sim/kept-copy.ts` | copy | — |
| `src/browser/sim/knowledge-seen.ts` | copy | — |
| `src/browser/sim/landing.ts` | copy | — |
| `src/browser/sim/layout.ts` | copy | — |
| `src/browser/sim/loop-state.ts` | copy | — |
| `src/browser/sim/loop.ts` | do not copy | — |
| `src/browser/sim/loot.ts` | copy | — |
| `src/browser/sim/made-here.ts` | copy | — |
| `src/browser/sim/map-card.ts` | copy | — |
| `src/browser/sim/map-loot.ts` | copy | — |
| `src/browser/sim/map-recipe.ts` | copy | — |
| `src/browser/sim/mending.ts` | copy | — |
| `src/browser/sim/new-condition.ts` | copy | — |
| `src/browser/sim/now-next.ts` | copy | — |
| `src/browser/sim/opponent.ts` | copy | — |
| `src/browser/sim/outing.ts` | copy | — |
| `src/browser/sim/pick-reading.ts` | copy | — |
| `src/browser/sim/piece-keeping.ts` | copy | — |
| `src/browser/sim/pieces.ts` | copy | — |
| `src/browser/sim/places.ts` | copy | — |
| `src/browser/sim/program-check.ts` | copy | — |
| `src/browser/sim/program-functions.ts` | copy | — |
| `src/browser/sim/program-lookup.ts` | copy | — |
| `src/browser/sim/program.ts` | copy | — |
| `src/browser/sim/programs.ts` | copy | — |
| `src/browser/sim/random.ts` | copy | — |
| `src/browser/sim/reset-scope.ts` | copy | — |
| `src/browser/sim/resurrection.ts` | copy | — |
| `src/browser/sim/revealing-events.ts` | copy | — |
| `src/browser/sim/rule-conditions.ts` | copy | — |
| `src/browser/sim/rule-faults.ts` | copy | — |
| `src/browser/sim/run-end.ts` | copy | — |
| `src/browser/sim/run-readouts.ts` | copy | — |
| `src/browser/sim/run-record.ts` | copy | — |
| `src/browser/sim/run-start.ts` | copy | — |
| `src/browser/sim/run.ts` | copy | — |
| `src/browser/sim/safe-moment.ts` | copy | — |
| `src/browser/sim/shared-condition.ts` | copy | — |
| `src/browser/sim/skills.ts` | do not copy | — |
| `src/browser/sim/solving.ts` | copy | — |
| `src/browser/sim/spells.ts` | copy | — |
| `src/browser/sim/surroundings.ts` | copy | — |
| `src/browser/sim/tools.ts` | copy | — |
| `src/browser/sim/trip.ts` | copy | — |
| `src/browser/sim/tutorial.ts` | copy | — |
| `src/browser/sim/types.ts` | copy | — |
| `src/browser/sim/understanding.ts` | copy | — |
| `src/browser/sim/unusable-rules.ts` | copy | — |
| `src/browser/sim/variable-check.ts` | copy | — |
| `src/browser/sim/variable-edits.ts` | copy | — |
| `src/browser/sim/waited-things.ts` | copy | — |
| `src/browser/sim/waiting-loop.ts` | copy | — |
| `src/browser/sim/walk-targets.ts` | copy | — |
| `src/browser/sim/walk-things.ts` | copy | — |
| `src/browser/sim/wear.ts` | copy | — |
| `src/browser/sim/world.ts` | copy | — |
| `src/browser/sim/worn.ts` | copy | — |

## Rules

### Izolacja symulacji

- **Decision:** D-04
- **Invariant:** simulation-isolation
- **Good:** Upływ czasu trafia do obliczenia jako argument.
- **Bad:** Obliczenie odczytuje czas systemowy.

Importuj wyłącznie pliki symulacji. Korzystaj z obiektów języka JavaScript,
bez strony, timerów, czasu systemowego i obiektów środowiska uruchomienia.

```good simulation-isolation src/browser/sim/guideline-time.ts
export function elapsed(start: number, now: number): number {
  return now - start;
}
```

```bad simulation-isolation src/browser/sim/guideline-time.ts
export function elapsed(start: number): number {
  return Date.now() - start;
}
```

### Niezmienione argumenty

- **Decision:** D-04
- **Invariant:** simulation-inputs
- **Good:** Eksportowana funkcja tworzy wynik bez zapisywania do argumentu.
- **Bad:** Eksportowana funkcja dodaje pole do przekazanego obiektu.

Twórz nowy stan zamiast zmieniać przekazany stan lub osiągalne z niego wartości.

```good simulation-inputs src/browser/sim/guideline-copy.ts
export function copyValue(value: object): object {
  return { ...value, guidelineChanged: true };
}
```

```bad simulation-inputs src/browser/sim/guideline-copy.ts
export function copyValue(value: object): object {
  Object.assign(value, { guidelineChanged: true });
  return value;
}
```

### Gdzie dochodzi nowa mechanika

- **Decision:** D-1040 · D-1070
- **Invariant:** simulation-import-cycles · new-mechanic-entries
- **Good:** Nowa czynność ma swój plik z odmową, ceną i skutkiem, a `program.ts` ma dla niej gałąź, która tylko woła funkcję z tego pliku, jak `return cookingRefusal(run, action);`.
- **Bad:** Warunki odmowy i cena nowej czynności wpisane wprost w `program.ts`, `action-price.ts` albo `landing.ts`, albo plik mechaniki importujący plik, który pośrednio importuje jego.

Zasady mechaniki — kiedy odmawia, ile kosztuje, co zmienia — leżą w jej własnym
pliku, a pliki wspólne dostają tylko wpis, który do niego odsyła: gałąź, która
woła funkcję z pliku mechaniki. Nowa czynność i nowy warunek programu mają
kształt w `types.ts` i dane gry w `data/`, a do tego wpis w każdym miejscu
z listy pod tą regułą, które ich dotyczy; bez niego kompilator zgłasza błąd.
Mechanika, która nie jest czynnością, trzyma się tej samej zasady:
pliki, w których musi zadziałać, tylko ją wołają. Plik mechaniki nie importuje
pliku, który pośrednio importuje jego; liczy się tylko import, który zostaje
w działającym kodzie, a import samych typów, także zapisany jako `type` przy
pojedynczej nazwie, kółka nie zamyka. Reguła nie każe przepisywać istniejących
czynności. Powód: zasady zebrane w jednym pliku zmienia się w jednym miejscu,
a pliki wspólne nie obrastają w zależności, które zamykają się w kółko.
Test niezmiennika simulation-import-cycles sprawdza z tej reguły tylko zakaz
kółek importu, a nie to, gdzie dochodzi mechanika.

Miejsca, które wymagają wpisu, jako plik w `src/browser/sim/` i nazwa funkcji
albo tabeli w nim:

- `program.ts`, `worldRefusal` — odmowa czynności na mapie
- `action-price.ts`, `priceOfKind` — cena czynności
- `program-check.ts`, `checkAction` — sprawdzenie czynności w regule
- `activity-start.ts`, `stepOf` — pierwszy krok czynności, która przesuwa postać
- `landing.ts`, `landUse` — skutek czynności
- `revealing-events.ts`, `revealedByEnd` — co gracz odkrywa na końcu czynności
- `rule-faults.ts`, `gatheredAtOnce` — ile sztuk daje naraz czynność zbierania
- `camp-pick.ts`, `refusalOf` — odmowa startu czynności w obozie
- `camp-landing.ts`, `endRefusal` — odmowa końca czynności w obozie
- `camp-landing.ts`, `landedUse` — skutek czynności w obozie
- `program.ts`, `kindHolds` — kiedy warunek jest spełniony
- `program-check.ts`, `checkKind` — sprawdzenie warunku w regule
- `rule-conditions.ts`, `LOWEST_READ` — najmniejsza liczba, którą warunek czyta
- `camp-pick.ts`, `READ_BY_CONDITION` — liczba, która w obozie budzi stojącą postać

O czynność albo warunek miejsca obozu pytają dopiero wtedy, gdy są w tabelach
`data/camp-programs.ts`. Miejsce, w którym odpowiedź da się odczytać z danych gry
albo z kształtu czynności czy warunku, odczytuje ją i na listę nie wchodzi: ile
czynność trwa, czy przesuwa postać, co dokłada do plecaka, jaką rzecz albo zasób
nazywa. Czytaj ją przez `action-kinds.ts` albo z kształtu (`"resource" in
action`), a nie przez wpis „nic” powtórzony dla wielu czynności; odczyt opiera
się na polu, które wiersz danych musi mieć. Wyjątkiem są pola,
których wiersz nie musi mieć: `natureEnergy` (bez niego czynność nie kosztuje
energii natury), `itemTargets` (nie nazywa rzeczy) i `resourceTargets` (czynność,
której zasób reguła programu sprawdza przez `checkTargetResource`, odrzuca bez niego
każdy zasób, a sprawdzana przez `checkResource`, jak `walkTo` i `sense`, przyjmuje bez
niego każdy). Kompilator nie zgłosi ich braku, więc sprawdź je w wierszu sam: nowy
czar bez `natureEnergy` nic by nie kosztował. W miejscu z listy nie dopisuj gałęzi
`default`, która odpowiada za resztę: nowa czynność dostałaby jej odpowiedź po
cichu. Lista stoi tylko tutaj: test niezmiennika `new-mechanic-entries` czyta ją
stąd, więc nowe miejsce, które wymaga wpisu, dopisz do niej.

Miejsce, które dla każdego rodzaju skutku potrawy ma coś odpowiedzieć, jak karta
wiedzy albo wiersz działającej potrawy, bierze odpowiedzi przez `byDishEffect`
z `src/browser/sim/cooking.ts`, bez gałęzi dla reszty rodzajów. Powód: nowy rodzaj
bez odpowiedzi nie przechodzi wtedy kompilacji, a przy warunku `if` na rodzaju
potrawa działałaby po cichu, o czym gra by nie mówiła.

## Examples

### Stan i zdarzenia

`src/browser/sim/game.ts` przyjmuje jawny stan oraz dane operacji. Zwraca stan
i zdarzenia przez `GameResult`; `passRealTime` przyjmuje liczbę milisekund,
a `advanceMinutes` liczbę minut gry. Widok przekazuje wybory gracza do tych
funkcji. Pomocnik obliczający mniejszy wynik może zwracać własny odpowiedni typ;
nie musi opakowywać go w `GameResult`.

## Where in code

- `src/browser/sim/`
- `src/browser/sim/game.ts`
