# Report of the plan's Foundation entries (stage make-change, foundation step)

**Status:** done with concerns (the concerns are listed under *Concerns*; none blocks the next slices).

**Commit:** `00b5a86b` on `task/wiedza` (slice base `4ab88401`), one commit by paths: `foundations/decisions.md`, `foundations/invariants.md` and 18 test files whose lines `decision:` were re-pointed.

## Files changed

| File | Change |
|---|---|
| `foundations/decisions.md` | D-416, D-04, D-276, D-499 replaced in place; D-184, D-327, D-331 gain `narrows D-499`; new D-531, D-532, D-533, D-534, D-535 (the numbers are the next free ones, 531 to 535; none is withdrawn or referenced elsewhere) |
| `foundations/invariants.md` | new `understanding-order` after `loop-run-knowledge` |
| 18 files of `tests/` | lines `decision:` re-pointed, removed or added (list under *Re-pointed lines*) |

Placement (the end of the topical section of each topic): D-532 at the end of "Architecture and technology"; D-531 and D-534 at the end of "Browser view: screens, navigation and their code"; D-535 at the end of "Look of the browser view: styleguide, controls, pictures and fonts"; D-533 at the end of "Screen Mapy and Siedziba".

## Entries (one sentence of meaning in English and in Polish, and the mark)

| Entry | Mark | English | Polish |
|---|---|---|---|
| D-416 | projected | The screen Wiedza has a title with a sentence and four tabs with counters; things stand as tiles with a card (beside the grid, a sheet on the phone), a thing new since the last visit has the plaque and its tab the dot; the trees stay as folded rows with step tiles. | Wiedza ma tytuł ze zdaniem i cztery zakładki z licznikami; rzeczy stoją jako kafle z kartą (obok siatki, na telefonie arkusz), rzecz nowa od ostatniej wizyty ma plakietkę, a jej zakładka kropkę; drzewa zostają jako zwinięte wiersze z kafelkami stopni. |
| D-531 | projected | The game state holds five counts of what the Understanding held at the last entering of Wiedza, an entering returns the same state where nothing grew, and a thing beyond the counts is new for the whole visit. | Stan gry trzyma pięć liczb tego, co miało Zrozumienie przy ostatnim wejściu na Wiedzę; wejście bez przyrostu zwraca ten sam stan, a rzecz poza liczbami jest nowa przez całą wizytę. |
| D-04 | projected | The browser view's sources now include the memories D-532 names and the entering of Wiedza passed to the simulation. | Źródła, z których widok rysuje grę, obejmują teraz pamięci z D-532 i wejście na Wiedzę przekazywane symulacji. |
| D-532 | projected | Besides D-04's sources the view draws only from the judgings in the lasting storage, the setting of the switch „Objaśnienia” and the memories of the page. | Poza źródłami z D-04 widok rysuje tylko z ocen w trwałej pamięci, ustawienia przełącznika „Objaśnienia” i pamięci strony. |
| D-499 | projected | The accent means that the player acts or the game leads the eye, in the listed kinds of uses; a tile of Wiedza whose card is open is framed in it; the uses of one place stand in that place's decision. | Akcent znaczy, że gracz działa albo gra prowadzi wzrok, w wymienionych rodzajach użyć; kafel Wiedzy z otwartą kartą ma w nim ramkę; użycia jednego miejsca stoją w decyzji tego miejsca. |
| D-276 | projected, with the additions of task 4 kept | A tab is a button selected in its group; its counter is in `text-label` and its description in `text-secondary`; sections used one at a time stand in tabs, Wiedza's four included. | Zakładka to przycisk wybierany w grupie; licznik w `text-label`, opis w `text-secondary`; sekcje używane po jednej stoją w zakładkach, w tym cztery zakładki Wiedzy. |
| D-184, D-327, D-331 | projected | Each narrows D-499 for the use of the accent that only its place makes. | Każda zawęża D-499 dla użycia akcentu, które robi tylko jej miejsce. |
| D-533 | projected | On the page of a map in the phone layout the line at the top of the bar is in `accent`. | Na stronie mapy, w układzie telefonu, linia na górze paska jest w `accent`. |
| D-534 | row 1, 2, 5 | A new tree has the plaque beside its name and its tab the dot, the card has the plaque, both a pill in `discovery` with words in `page`, and the screen opens on the first tab with something new, else „Czynności”. | Nowe drzewo ma plakietkę przy nazwie, a jego zakładka kropkę, karta ma plakietkę, obie to pigułka w `discovery` z napisem w `page`; ekran otwiera się na pierwszej zakładce z czymś nowym, a bez niczego nowego na „Czynnościach”. |
| D-535 | row 4, 5 | The tile of a thing is a kind of the shared button: icon over name, width from the grid, plaque in the corner, on `highlight` framed in `control-border`, unchanged under the pointer, framed in `accent` while its card is open, said by `aria-expanded`. | Kafel rzeczy to rodzaj wspólnego przycisku: ikona nad nazwą, szerokość z siatki, plakietka w rogu, na `highlight` z ramką `control-border`, bez zmiany pod kursorem, w ramce `accent`, dopóki stoi jego karta, co mówi `aria-expanded`. |
| `understanding-order` | row 6 | Each of the five lists of the Understanding changes only by a discovery that adds things after the last of its kind. | Każda z pięciu list Zrozumienia zmienia się tylko przez odkrycie, które dokłada rzeczy po ostatniej rzeczy jej rodzaju. |

Words added to a row's or a projected entry's wording that make no entry `the cycle's`: the pairs of examples below (kept until a test of the same change holds the sentence) and links.

### Pairs written by me, word for word (for the description under each entry)

- D-531 (*complies*): „a game state whose five counts are each the length of its list, which an entering of the screen Wiedza hands back as the very object it was given and sends no save for; a thing gained while the screen stands showing the plaque „nowe” at once and again at the next entering”; (*violates*): „the counts set when a map run is sent or when the screen is left; the counts kept in the browser's lasting storage or in the memory of the page; an entering that finds no kind grown returning a copy of the game state”.
- D-534 (*complies*): „a game with a new tree and no new thing of another kind opening on the tab „Umiejętności” with its dot and the plaque beside the name of that tree; a game with nothing new opening on „Czynności””; (*violates*): „the plaque „nowe” beside the name of a tree in `discovery` as text with no fill, or in `accent`; the screen opening on the tab last picked, or always on „Czynności”, where something new waits in another tab”.
- D-535 (*complies*): „the tile of a thing of Wiedza at rest and under the pointer on `highlight` framed in `control-border`, and framed in `accent` while its card stands open”; (*violates*): „the tile of a thing taking another background under the pointer; a tile framed in `accent` while its card stands shut; the item tile of D-44 drawn for a thing of Wiedza with a count in its corner”.
- D-499 (*complies*, added): „the tile of a thing of Wiedza framed in `accent` while its card stands open”. The two tutorial examples (the small heading „Nowe · Umiejętności” in `accent`; the small heading of a window of the tutorial in `text-label` as violation) were in the log already and are kept as the part task 6 wrote.
- *Rationale* of D-534 and D-535 is mine (no row gives one); their *Rejected* holds only the ways the rows' sources keep (Q3, Q4, Q5, Q8), each with its cost where the source gives a product cost and `no cost to the product known` where it gives only a cost of the process.

## What each projected entry took, and where it differs from the projected wording

- **F4:** in D-04 (second paragraph) and in the *Rejected* of D-531 the question of the memories decision is replaced by `D-532`. In D-04 it reads „the memories that the decision D-532 names”.
- **D-416:** the projected wording whole; the `TODO` of *Verification* replaced by the parts in words (clause `tests:`), the projected pair kept.
- **D-531:** projected wording; *Verification* names the invariant `understanding-order` (the check requires it, since the invariant derives from the decision) and carries a pair until the slices' tests stand.
- **D-532:** projected wording; the clause on the old name „Opisy” of the switch test dropped (task 5 is merged: `tests/view/descriptions-setting.test.mjs` names „Objaśnienia”); *Relations* `derives from D-04`.
- **D-499:** projected wording; the chest bar, the circle, the card and the line of the bar of the phone are no longer in it (they stand in D-184, D-327, D-331, D-329 and D-533). The projected `TODO` replaced: the dot of the round mark and the tile of Wiedza in the clause `tests:`; the step and the window of the tutorial, the small heading and the chip stay in the part an agent compares.
- **D-276:** projected wording plus, from the log's wording at the base, the additions of task 4: „and a description in `text-secondary`” (first paragraph), the description in the clause `tests:`, „the tabs of a map run in the phone layout” among the things an agent compares, the complies item „Program”, „Kronika” and „Plecak”, the two sentences of *Rationale*, the two ways of *Rejected*. „or in `accent` while the counter invites” is not brought back. `derives from D-499` stands as in the log (the projected `TODO` replaced by it).
- **D-533:** projected wording; the clause `tests:` names the existing case of `tests/view/send-card.test.mjs` (its line `decision:` now quotes D-533).
- **D-534 and D-535:** words are mine from the rows; sentences taken from Settlements to record rows 1, 2, 4, 5; the numbering of D-531 to D-535 follows the order of the plan's table.

## Parts of `tests:` that name tests of later slices (the plan asks for them; the pair holds them now)

The clause names no path (template); here the files the slices name, so that the return step can turn each pair part into a line `decision:`:

| Entry | Part | File of the slice |
|---|---|---|
| D-416 | title, tabs, counters, tiles, card, plaque, dot, facts, steps as tiles | `knowledge-view`, `knowledge-kind-tab`, `knowledge-card`, `knowledge-card-facts`, `knowledge-lines`, `knowledge-trees` tests (Slices 12–15, 17–20) |
| D-531 | counts of a new game, entering sets and saves, plaque and dot through the visit | `tests/sim/knowledge-seen.test.mjs` (Slice 1), `tests/view/knowledge-entering.test.mjs` (Slice 16), `knowledge-view.test.mjs` (Slice 17), `knowledge-lines.test.mjs` (Slice 13) |
| D-531 / `understanding-order` | order of the five lists | `tests/sim/understanding-order.test.mjs` (Slice 3) |
| D-499 | tile of Wiedza framed in `accent` | `tests/view/knowledge-controls-look.test.mjs` (Slice 9) |
| D-534 | plaque at the tree, the dot, the plaque in the card, the tab of the entering | `knowledge-trees`, `knowledge-card`, `knowledge-lines`, `knowledge-view` tests (Slices 13, 15, 17, 20), `knowledge-controls-look.test.mjs` (Slice 9) |
| D-535 | the kind in React form, the look, the states | `shared-controls.test.mjs` (Slice 6), `knowledge-controls-look.test.mjs` (Slice 9), the kitchen-sink page (Slice 10) |
| D-04 | entering of Wiedza handed to the simulation, plaques and dots drawn from the counts before it | `knowledge-entering.test.mjs` (Slice 16), `knowledge-view.test.mjs` (Slice 17) |

## Re-pointed lines `decision:` (18 files)

- D-416 → its new wording: icons of creatures and items (`tests/sim/data.test.mjs`, `tests/sim/fox.test.mjs`, `tests/view/icons.test.mjs`, `tests/view/knowledge-screen.test.mjs`), counters (`catalog-lines`), where an item comes from and its base values (`chest-lines`, `knowledge-facts`, `knowledge-screen`), the trees, their steps and their units (`knowledge-lines`, `knowledge-screen`, `spell-trees`).
- D-276 → its new first and second paragraph: `character-screen`, `headquarters-screen`, `shared-controls`, `tabs-area`; a counter in `accent` gained a second line `decision: D-499` in `shared-controls` (the case that tests it).
- D-499 → the counter (`character-screen`, `map-catalog`), the tile of the chest or Wiedza (`shared-controls`, `over-screen`), the dot of the round mark (`shared-controls`).
- Lines that quoted uses moved out of D-499: `headquarters-screen` (the bar of the chest, D-184 stands beside it already) and `send-card` (the card, D-329 stands beside it) are removed; `send-card`, the bar of the phone, now quotes D-533.
- New lines of D-532: two cases of `judging-cache-page.test.mjs` (a judging remembered under the account and the moment; one under another account or another game's moment) and the second case of `descriptions-setting.test.mjs`.
- Left as they stand, as the plan gives: the quotations of the dropped left area, its groups and „{n} poznanych rzeczy” — `knowledge-lines.test.mjs:56`, `:98`, `knowledge-screen.test.mjs:166`, `:189`, `:190`, `:281`. The check reports them until Slices 18 and 21.

## Checks

| Command | Exit / result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` before my change | 0 errors |
| the same after the commit | 6 errors, all of the kind „the quotation stands in no binding sentence of D-416”, at exactly the six lines above, which the plan keeps until Slices 18 and 21 |
| `python -B .the-way/elements/common/foundation_check.py` (without the switch) | the six, and `understanding-order` reads `test` and no test cites it (Slice 3 writes it; the switch skips that report) |
| no full gate (`npm test`) was run, as the handoff says; no test was run; the 18 changed test files differ only in comment lines |

The invariant `understanding-order` was not seen failing: its test is Slice 3's.

## Own-work check

- Requirement most likely not met: „every line `decision:` that quotes a sentence these entries change is re-pointed, and the sentences that stay hold”. Check: the foundation check run over every tracked file. It showed 46 errors after the entries were written; after re-pointing, the six the plan expects remain and no other. A second risk, a re-pointed line whose test no longer holds the new sentence, I judged by reading each test's name and body (the contexts of `shared-controls` 1614, 4860, 4905, `tabs-area` 268, 309, `knowledge-screen` 237, 238, `spell-trees` 244, 245); the judgments stand as written above, and the check does not prove them.
- Binding words: the check reports no excess of words or sentences (D-416 stands at 599 of 600 as the task says).

## Other places that state what changed

Searched: `poznanych rzeczy`, `left area`, `line of steps`, `Zrozumienie” with` and the memories of D-04 over the tracked files outside `.the-way`; the decisions that name D-04's memory list (none found besides D-532); D-329 (already `narrows D-499`, its sentences carry the card and the dot).
Found and not changed (outside my *Change*):
- `guidelines/styleguide-browser-view.md:1419` and `:1433` (the card „Zrozumienie” and „{n} poznanych rzeczy” in the rule on section headings) — Slice 23.
- Comments and code of the old screen: `src/browser/knowledge-screen.css:141`, `:224`; `src/browser/view/knowledge-screen.tsx:8`, `:208`; `src/browser/view/knowledge-lines.ts:44`, `:47`, `:51`, `:70`, `:93`, `:114`, `:162`, `:191`; `src/browser/view/knowledge-facts.ts:28` — Slices 12, 18, 21.
Repeated code taken over: none (no code).

## Concerns and questions

1. **The chip beside a heading** (D-499, first paragraph and projected `TODO`): no code and no test of it exists in the repository (a search for `chip` in `src` and `tests` finds only a token comment); no slice of the plan writes one. The sentence stands as projected; its test is not named. Recommended answer: leave it; the review reads it as a use no screen makes yet.
2. **D-276 complies/violates items that the projected wording does not have** and that the log had (not task 4's): `complies` „Krainy, Co daje and Postęp of Mapy as three tabs…” and „Cel”, „Teren” and „Co tu jest” as cards; `violates` „Teren” and „Co tu jest” as two tabs. Dropped, following „whole, projected”; the sentences they illustrate stand in the binding paragraph. Recommended: leave.
3. **Clause `tests:` names parts that no test holds yet** (D-416, D-531, D-534, D-535, D-499, D-04), as the plan asks; the skill would name them only once their lines stand. Each such part also stands in a pair until the return step. A reviewer who reads the clause as „holds today” will be misled for the length of the cycle.
4. **Costs in *Rejected*:** the ways of D-534 and D-535 taken from Q5 and Q4 carry only process costs in their sources; I wrote `no cost to the product known` for them.
5. **Reading of the chronicle member and comparison of the switch member (plan row 4):** the member of the chronicle is not reworded; the review reads it as the task's *Context* gives (the choice of the phone tab lives in the same memory, `pickPhoneTab` of `src/browser/view/chronicle.ts`). Compared with the merged code: the switch member matches `src/browser/view/descriptions-setting.ts` (lasting storage, key `loop2-descriptions-1`, one setting for both screens) and D-486 as it stands; the only other use of the lasting storage in `src` is `judging-cache.ts` (D-441), which the first member names. No other memory outside the game state was found by a search for `localStorage`, `sessionStorage` and `getItem` in `src`.
6. D-04 now says the page area's width is a source (D-396) — taken with the projected wording; it was not in the log's D-04 at the base.

## Unread material

- The whole of `.runs/task-cycles/wiedza/plan.md` was not read: I read *Foundation entries*, *Coverage*, *Choices* whole and the goals of Slices 3, 6, 7, 9, 13, 15–20; Slices 1, 2, 4, 5, 8, 10–12, 14, 21–23 only by their lists of test files.
- The *SKILL.md* of the invariants element, its template up to the section "Part" (rest unread), `elements/common/way_of_working.md`, `rules.md`, the decisions template and `projected.md` were read whole; `examples.md` of the decisions element, the glossary, environment-fact and part-map elements were not read (no entry of those kinds was written).
- The projected `definicja_projektu_4_loop2.md` was read only at the entries named (D-416, D-531, D-04, D-532, D-499, D-276, D-327, D-331, D-184, D-533) and, by a script, compared with the log; not the rest.

## Searches not found or unclear

- The place of „the chip beside a heading”: not found in code or tests (concern 1).
- The handoff says to name the tests of later slices „by the files the slices name” while the template says the clause names no path: resolved by words in the clause and the file table above.
- The projected D-499 first paragraph says „the counter under the name of a tab or the chip beside a heading”; the log's tests quote only the counter; I could not tell whether a test of the chip was meant.

## Reaches beyond the dispatch

- `.the-way/elements/common/way_of_working.md`, `rules.md`, the decisions `SKILL.md`, `projected.md`, `read.md`, `decide_entry.md` and `template.md`; the invariants `SKILL.md` and its files (the method file gives them for an entry of those kinds).
- `foundations/decisions.md` D-184, D-329, D-486 and D-04 as they stand, to compare with the projected wording.
- `tests/view/descriptions-setting.test.mjs` and `tests/view/judging-cache-page.test.mjs` (the cases F4 names).

## Working copies

`.runs/foundation-entries/` (scripts, drafts of entries, output of the check) stood under the worktree's ignored `.runs/`; removed before returning.
