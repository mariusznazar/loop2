**State: ready** — nothing below waits for your answer; merging accepts the three points under "You accept by merging".

## What you will see

On a phone, the screen of a map run now has four tabs: „Program”, „Kronika”, „Plecak” and „Teren”. The new tab „Teren” holds the drawing of the map with the line of a tapped tile, and under it the table of revealed tiles. „Plecak” keeps the backpack, the gear and the sentences under them. „Teren” has nothing written under its name and no enlarge button. The hint of the tutorial at a discovery now ends by naming the tab „Teren”. The computer layout looks as before.

![The tab „Teren” with a marked tile and the table under the drawing](https://github.com/mariusznazar/screenshots/blob/2809c710209b99308ecc1c681d38ec1b523b8248/loop2/zakladka-mapa-na-telefonie/telefon-zakladka-teren.png?raw=true)

![The tab „Plecak” without the drawing and the table](https://github.com/mariusznazar/screenshots/blob/2809c710209b99308ecc1c681d38ec1b523b8248/loop2/zakladka-mapa-na-telefonie/telefon-zakladka-plecak.png?raw=true)

The screenshots were taken before the main branch was merged into this one; that merge changed no stylesheet and had no conflict.

### Underneath

The parts that already existed moved from one tab to another. The word „Teren” is written in one place in the code.

## For you to decide

### Needed from you

none

### Fix or let through

none

### You accept by merging

Merging accepts these items; if one does not suit you, say which.

1. The one place that holds the word „Teren” also names the older tab „Teren” of the computer layout, which holds the table alone. So a new name for the phone tab renames the computer tab too. Separating them is a one-line change; the cycle kept one word because you asked for the name to be written once.
2. The explanations and examples of two older recorded decisions about tabs were brought in line with four tabs and with what the tests now check. No binding rule changed by that.
3. Several automatic checks that hold recorded decisions were changed or newly tied to them: those of the phone tabs, of the computer tabs, of the screens with maps, of the page of a map and of the screen with the team and the chest. The last one now checks both the phone and the computer layout.

## Cost

About one hour of agents' working time. Claude Sonnet 5.6 used 35.2 million tokens and Claude Opus 5.6 8.3 million, most of them read from a cache. Two rounds of fix and review.

## How to merge

Merge with a merge commit, which keeps the commits; the link to the record of the cycle survives only then.

<details>
<summary>Po polsku</summary>

**Stan: gotowy** — nic poniżej nie czeka na odpowiedź; scalając, przyjmujesz trzy punkty z części „Przyjmujesz, scalając”.

## Co zobaczysz

Na telefonie ekran przejścia mapy ma teraz cztery zakładki: „Program”, „Kronika”, „Plecak” i „Teren”. Nowa zakładka „Teren” pokazuje rysunek mapy z linią dotkniętego kafelka, a pod nim tabelę odkrytych kafelków. W „Plecaku” zostają plecak, wyposażenie i zdania pod nimi. Pod nazwą „Teren” nic nie stoi i nie ma przycisku „Powiększ”. Podpowiedź samouczka przy odkryciu kończy się teraz nazwą zakładki „Teren”. Układ komputera wygląda jak dotąd.

Zrzuty są wyżej, w części angielskiej. Zrobiono je przed dołączeniem gałęzi głównej; to dołączenie nie zmieniło żadnego arkusza stylów i nie miało konfliktów.

### Pod spodem

Istniejące części przeniesiono z jednej zakładki do drugiej. Słowo „Teren” stoi w kodzie w jednym miejscu.

## Do rozstrzygnięcia

### Potrzebne od ciebie

nic

### Poprawić albo przepuścić

nic

### Przyjmujesz, scalając

Scalając, przyjmujesz te punkty; jeśli któryś nie pasuje, napisz który.

1. To jedno miejsce ze słowem „Teren” nazywa też starszą zakładkę „Teren” w układzie komputera, w której jest sama tabela. Nowa nazwa zakładki na telefonie zmieni więc i tę na komputerze. Rozdzielenie ich to zmiana jednej linii; cykl zostawił jedno słowo, bo prośba brzmiała: nazwa w jednym miejscu.
2. Uzasadnienia i przykłady dwóch starszych zapisanych decyzji o zakładkach uzgodniono z czterema zakładkami i z tym, czego pilnują testy. Żadna wiążąca reguła przez to się nie zmieniła.
3. Kilka testów pilnujących zapisanych decyzji zmieniono albo nowo z nimi powiązano: testy zakładek na telefonie, zakładek na komputerze, ekranów z mapami, strony mapy i ekranu z drużyną i skrzynką. Ten ostatni sprawdza teraz i telefon, i komputer.

## Koszt

Około godziny pracy agentów. Claude Sonnet 5.6 zużył 35,2 mln tokenów, a Claude Opus 5.6 8,3 mln, w większości z pamięci podręcznej. Dwie rundy poprawki i przeglądu.

## Jak scalić

Scal przez commit scalający, który zachowuje commity; tylko wtedy przetrwa odnośnik do zapisu cyklu.

</details>

## Technical changes

- `4e42b2917` — the change: the phone tab „Teren” (`run-screen.tsx`, `chronicle.ts`, `world-area.tsx`, `tabs-area.tsx`, `map-card.tsx`, `run-screen.css`), the constant `TERRAIN_TAB_NAME` in `src/browser/sim/data/hints.ts` with the discovery hint, the kitchen-sink sample, the tests, the styleguide, both copies of the skill `loop2-play`, and D-1420 with D-515, D-276 and D-282.
- `bac1674dc` — the fix of the Minor findings of the review of the whole change.
- `49a205176` — the return step.
- `73ad44650` — the fix of the blocking finding of the review of the return step: the test of the two tabs of Siedziba runs at the computer and the phone width.
- `707d02dc6` — the merge of the main branch at `47a900b30`, without a conflict; reviewed.

## Checks

- The final gate is the run of CI on the last head of this request; its result is filled in here once it ends. The whole gate and the browser tests were not run on the cycle's own computer.
- After the merge of the main branch: build, `node --test` on 45 files (981 of 981), Prettier and ESLint on the changed files, `foundation_check.py`, `check_instructions.py`, the size test and the styleguide length test — each passed.
- Own-work check: at 360 px with 12 rule groups each of the four tabs is 86 px wide, with no sideways scroll and no text outside its tab.
- The walk through the running product passed every case it ran, before the merge. Not looked at in a browser: a real phone, the end-of-run window on a phone, and the two sentences of a solved map and of the plan of bringing under „Plecak”; the view tests hold them.
- Screenshots: inspected, both linked above.
- Image check of the record, remarks check, check of unread material and private-path checks: run results are added with the link to the record.

## Foundation entries

- D-1420 (`row 1`, new): on a phone the drawing of the map with the line of a tile and the table of revealed tiles have their own tab „Teren”, and „Plecak” holds only the backpack, the gear and the lines below them.
- D-515 (`row 1`, changed): the phone layout of a map run has four tabs, with nothing under „Teren”. Its *Rationale* was corrected for that (`the cycle's`).
- D-276 (`row 1`, changed): the sections that stand in tabs include „Teren” of the phone layout. Its *Rationale* and the examples of its *Verification* were corrected (`the cycle's`).
- D-282 (`row 1`): one example of its *Verification* names four tabs.
- Tests that hold a sentence of a decision, changed or newly tied: `tests/view/run-screen-phone.test.mjs`, `run-screen-phone-look.test.mjs`, `chronicle-picks.test.mjs`, `map-catalog.test.mjs`, `map-page.test.mjs`, `tabs-area.test.mjs`, `world-goods.test.mjs`, `headquarters-screen.test.mjs`.
- No invariant test altered, no surface altered, no *Violated* mark set or cleared.

## Minor findings

- Two lines are longer than their neighbours after a rewrap: in `guidelines/styleguide-browser-view.md` the line „naraz (D-311, D-276, D-1420); inny ekran …” and in `tests/view/run-screen-phone-look.test.mjs` the comment „drawing; and any part of the column moved by `order` …”. Nothing fails on it.
- The violating example of a wrapping tab bar in D-276 now names only the screen Wiedza, and no test probed catches a bar that wraps. All bars share one style rule (`src/browser/styles.css`).

## Findings outside the task's scope

- A tapped or hovered tile may stay marked when „Teren” is left by an act that picks „Program” by itself (a click or key on „Teraz”/„Potem”, „Zakończ”), as it did with „Plecak” before; only a click on a tab clears it (`run-screen.tsx`, `programFirst`).
- The test of the two tabs of the screen Postać sets no width, so the computer layout is not checked there (`tests/view/character-screen.test.mjs`).

## Course of the cycle

- **Task and sources:** give the drawing of the map its own tab on a phone; an independent task, ready on 2026-12-31.
- **Process pin:** `05c7b272`, unchanged.
- **Spec:** none; the task answered its three questions.
- **Route:** one author without a plan, since the change fits one agent.
- **Plan:** none.
- **Choices:** one choice beyond those listed above; see the table of questions in the record.
- **Blocking findings left:** none.
- **Record:** added with the next commits.
