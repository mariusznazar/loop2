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
plikami, przebudowa funkcji — dowodzi tego identycznym wynikiem pełnego pomiaru
`progression --full` przed nią i po niej; szybki pomiar, domyślny, tu nie
wystarcza. Za „przed” może służyć zapisany pełny pomiar, gdy zgadzają się oba
jego odciski, gry i przyrządu. Jak to zrobić, mówi sekcja „Changes that need a
measurement before the merge” w `.claude/skills/loop2-balance/SKILL.md`.

## Files of this kind

| File                                         | Status      | Decision |
| -------------------------------------------- | ----------- | -------- |
| `src/browser/sim/action-targets.ts`          | copy        | —        |
| `src/browser/sim/attack-cooldown.ts`         | copy        | —        |
| `src/browser/sim/body.ts`                    | copy        | —        |
| `src/browser/sim/branch-actions.ts`          | copy        | —        |
| `src/browser/sim/carried-numbers.ts`         | copy        | —        |
| `src/browser/sim/carried-outings.ts`         | copy        | —        |
| `src/browser/sim/carried-programs.ts`        | copy        | —        |
| `src/browser/sim/carried-save.ts`            | copy        | —        |
| `src/browser/sim/carried-team.ts`            | copy        | —        |
| `src/browser/sim/carried-trees.ts`           | copy        | —        |
| `src/browser/sim/character.ts`               | copy        | —        |
| `src/browser/sim/closed-outings.ts`          | copy        | —        |
| `src/browser/sim/combat-spells.ts`           | copy        | —        |
| `src/browser/sim/combat.ts`                  | copy        | —        |
| `src/browser/sim/completed-understanding.ts` | copy        | —        |
| `src/browser/sim/document-checks.ts`         | copy        | —        |
| `src/browser/sim/element-words.ts`           | copy        | —        |
| `src/browser/sim/enchanting.ts`              | copy        | —        |
| `src/browser/sim/fault-marks.ts`             | copy        | —        |
| `src/browser/sim/first-rule.ts`              | copy        | —        |
| `src/browser/sim/former-names-lookup.ts`     | copy        | —        |
| `src/browser/sim/game.ts`                    | exemplar    | D-35     |
| `src/browser/sim/gathering.ts`               | copy        | —        |
| `src/browser/sim/gear.ts`                    | copy        | —        |
| `src/browser/sim/gone-parts.ts`              | copy        | —        |
| `src/browser/sim/hex.ts`                     | copy        | —        |
| `src/browser/sim/hints.ts`                   | copy        | —        |
| `src/browser/sim/judging-record.ts`          | copy        | —        |
| `src/browser/sim/judging.ts`                 | copy        | —        |
| `src/browser/sim/kept-copy.ts`               | copy        | —        |
| `src/browser/sim/knowledge-seen.ts`          | copy        | —        |
| `src/browser/sim/landing.ts`                 | copy        | —        |
| `src/browser/sim/layout.ts`                  | copy        | —        |
| `src/browser/sim/loop.ts`                    | do not copy | —        |
| `src/browser/sim/loot.ts`                    | copy        | —        |
| `src/browser/sim/made-here.ts`               | copy        | —        |
| `src/browser/sim/map-card.ts`                | copy        | —        |
| `src/browser/sim/mending.ts`                 | copy        | —        |
| `src/browser/sim/now-next.ts`                | copy        | —        |
| `src/browser/sim/pick-reading.ts`            | copy        | —        |
| `src/browser/sim/pieces.ts`                  | copy        | —        |
| `src/browser/sim/program-check.ts`           | copy        | —        |
| `src/browser/sim/program.ts`                 | copy        | —        |
| `src/browser/sim/programs.ts`                | copy        | —        |
| `src/browser/sim/random.ts`                  | copy        | —        |
| `src/browser/sim/reset-scope.ts`             | copy        | —        |
| `src/browser/sim/resurrection.ts`            | copy        | —        |
| `src/browser/sim/rule-conditions.ts`         | copy        | —        |
| `src/browser/sim/rule-faults.ts`             | copy        | —        |
| `src/browser/sim/run-end.ts`                 | copy        | —        |
| `src/browser/sim/run-readouts.ts`            | copy        | —        |
| `src/browser/sim/run-record.ts`              | copy        | —        |
| `src/browser/sim/run.ts`                     | copy        | —        |
| `src/browser/sim/safe-moment.ts`             | copy        | —        |
| `src/browser/sim/shared-condition.ts`        | copy        | —        |
| `src/browser/sim/skills.ts`                  | do not copy | —        |
| `src/browser/sim/solving.ts`                 | copy        | —        |
| `src/browser/sim/spells.ts`                  | copy        | —        |
| `src/browser/sim/tools.ts`                   | copy        | —        |
| `src/browser/sim/trip.ts`                    | copy        | —        |
| `src/browser/sim/tutorial.ts`                | copy        | —        |
| `src/browser/sim/types.ts`                   | copy        | —        |
| `src/browser/sim/understanding.ts`           | copy        | —        |
| `src/browser/sim/wear.ts`                    | copy        | —        |
| `src/browser/sim/world.ts`                   | copy        | —        |
| `src/browser/sim/worn.ts`                    | copy        | —        |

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
