# Coding guidelines — content-data

- **Discipline:** coding
- **Applies to:** simulation

## When to read

Przed dodaniem lub zmianą pliku danych treści gry w `src/browser/sim/data/`.
Czytaj również ogólne wytyczne kodowania.

## Files of this kind

| File | Status | Decision |
|---|---|---|
| `src/browser/sim/data/resources.ts` | exemplar | D-34 |
| `src/browser/sim/data/about.ts` | copy | — |
| `src/browser/sim/data/action-nouns.ts` | copy | — |
| `src/browser/sim/data/action-rows-furnace.ts` | copy | — |
| `src/browser/sim/data/actions.ts` | copy | — |
| `src/browser/sim/data/archetypes.ts` | copy | — |
| `src/browser/sim/data/balance.ts` | copy | — |
| `src/browser/sim/data/branch-effects.ts` | copy | — |
| `src/browser/sim/data/branches-of-cooking.ts` | copy | — |
| `src/browser/sim/data/branches-of-dressing.ts` | copy | — |
| `src/browser/sim/data/branches-of-extraction.ts` | copy | — |
| `src/browser/sim/data/branches-of-furnace.ts` | copy | — |
| `src/browser/sim/data/branches-of-making.ts` | copy | — |
| `src/browser/sim/data/branches-without-number.ts` | copy | — |
| `src/browser/sim/data/camp-programs.ts` | copy | — |
| `src/browser/sim/data/camp.ts` | copy | — |
| `src/browser/sim/data/campfire.ts` | copy | — |
| `src/browser/sim/data/conditions.ts` | copy | — |
| `src/browser/sim/data/creature-movements.ts` | copy | — |
| `src/browser/sim/data/fed-people.ts` | copy | — |
| `src/browser/sim/data/fight-effects.ts` | copy | — |
| `src/browser/sim/data/figure-parts.ts` | copy | — |
| `src/browser/sim/data/figures.ts` | copy | — |
| `src/browser/sim/data/former-names.ts` | copy | D-549 |
| `src/browser/sim/data/furnace.ts` | copy | — |
| `src/browser/sim/data/held-things.ts` | copy | — |
| `src/browser/sim/data/creatures.ts` | copy | — |
| `src/browser/sim/data/enchanting.ts` | copy | — |
| `src/browser/sim/data/gear.ts` | copy | — |
| `src/browser/sim/data/hints.ts` | copy | — |
| `src/browser/sim/data/item-rows-dishes.ts` | copy | — |
| `src/browser/sim/data/item-rows-meat.ts` | copy | — |
| `src/browser/sim/data/items.ts` | copy | — |
| `src/browser/sim/data/lands.ts` | copy | — |
| `src/browser/sim/data/item-rows-clothing.ts` | copy | — |
| `src/browser/sim/data/landscape-clearcut.ts` | copy | — |
| `src/browser/sim/data/landscape-dead-zone.ts` | copy | — |
| `src/browser/sim/data/landscape-deep.ts` | copy | — |
| `src/browser/sim/data/landscape-den.ts` | copy | — |
| `src/browser/sim/data/landscape-edge.ts` | copy | — |
| `src/browser/sim/data/landscape-lair.ts` | copy | — |
| `src/browser/sim/data/landscape-pack.ts` | copy | — |
| `src/browser/sim/data/landscape-ravine.ts` | copy | — |
| `src/browser/sim/data/landscape-ridge.ts` | copy | — |
| `src/browser/sim/data/landscape-slope.ts` | copy | — |
| `src/browser/sim/data/landscape-wasteland.ts` | copy | — |
| `src/browser/sim/data/landscape-words.ts` | copy | — |
| `src/browser/sim/data/map-checks.ts` | copy | — |
| `src/browser/sim/data/map-defs.ts` | copy | — |
| `src/browser/sim/data/map-food.ts` | copy | — |
| `src/browser/sim/data/map-rows-cook.ts` | copy | — |
| `src/browser/sim/data/map-rows-furnace.ts` | copy | — |
| `src/browser/sim/data/map-rows-mage.ts` | copy | — |
| `src/browser/sim/data/map-rows-ore.ts` | copy | — |
| `src/browser/sim/data/map-rows-orders.ts` | copy | — |
| `src/browser/sim/data/maps.ts` | copy | — |
| `src/browser/sim/data/movement-legs.ts` | copy | — |
| `src/browser/sim/data/movements.ts` | copy | — |
| `src/browser/sim/data/movements-branches.ts` | copy | — |
| `src/browser/sim/data/movements-cooking.ts` | copy | — |
| `src/browser/sim/data/movements-doings.ts` | copy | — |
| `src/browser/sim/data/movements-fight.ts` | copy | — |
| `src/browser/sim/data/movements-gathering.ts` | copy | — |
| `src/browser/sim/data/ready-hands.ts` | copy | — |
| `src/browser/sim/data/revelations.ts` | copy | — |
| `src/browser/sim/data/scene-landscape.ts` | copy | — |
| `src/browser/sim/data/scene.ts` | copy | — |
| `src/browser/sim/data/skills.ts` | copy | — |
| `src/browser/sim/data/things-doings.ts` | copy | — |
| `src/browser/sim/data/traits.ts` | copy | — |
| `src/browser/sim/data/worn-things.ts` | copy | — |

`former-names.ts` (D-549) to tabela dawnych nazw: dla każdego katalogu danych, w którym
zniknął identyfikator, autor dopisuje jeden wiersz z tym identyfikatorem jako kluczem.
Wiersz `removed` podaje nazwę, jaką gracz znał dla usuniętego elementu (dla czynności
albo warunku samą etykietę), a wiersz `became` podaje identyfikator, który zajął jego
miejsce, a wiersz warunku także `opposite: true`, gdy element obowiązuje w drugim
kierunku tego następcy. Przy zmianie nazwy identyfikatora dopisuje się wiersz
„stare → nowe”. Każdy identyfikator nowego elementu dopisuje się do rejestru w `tests/sim/former-names.test.mjs`
w tej samej zmianie, a usunięty zostaje w rejestrze, bo rejestr trzyma wszystko, co katalog
miał od wersji 24. Tabele mają wiersze tylko dla tego, co zniknęło z danych od wersji 24
zapisu.

Krajobrazy sceny stoją w dwóch tabelach z `scene-landscape.ts` (D-622): `SCENE_KINDS`
z rodzajami miejsc i `SCENE_LAYOUTS` z układami map. Każdy rodzaj miejsca poza lasem
ma własny plik `landscape-<kind>.ts` z obrazkami, rodzajem i układami, a
`scene-landscape.ts` trzyma typy, las i obie tabele. Element układu nazywa obrazek
i miejsce, bez rozmiaru.

## Rules

### Izolacja symulacji

- **Decision:** D-04
- **Invariant:** simulation-isolation
- **Good:** Dane są stałą, niezależną od zegara i środowiska uruchomienia.
- **Bad:** Dane odczytują czas systemowy podczas importu.

Importuj wyłącznie pliki symulacji. Nie odczytuj strony, timerów, czasu
systemowego ani obiektów dodawanych przez przeglądarkę lub Node.js.

```good simulation-isolation src/browser/sim/data/guideline-case.ts
export const initialCount = 0;
```

```bad simulation-isolation src/browser/sim/data/guideline-case.ts
export const initialCount = Date.now();
```

## Examples

### Typowany katalog

`src/browser/sim/data/resources.ts` pokazuje katalog sprawdzany przez `satisfies`
oraz typ identyfikatora wyprowadzony z kluczy przez `keyof typeof`.
Nazwę i ikonę widok odczytuje z danych przez otrzymany identyfikator.
To przykład przydatny dla katalogu; pozostałe dane mogą mieć inny kształt.

## Where in code

- `src/browser/sim/data/`
- `src/browser/sim/data/resources.ts`
