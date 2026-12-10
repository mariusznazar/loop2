# Report: executor of slice 14

**Status:** done with concerns

Concerns: „Kup” and „Cofnij” drop the keyboard focus to the page when they disable themselves (behaviour of
slice 11's buttons, unchanged here); D-199's *Verification* is out of date (see "Other places"); with today's data most tiers hold one branch, so on a desktop the open tree is mostly one
column and much taller than the list it replaces.

## Files and commits

| File | + | - |
|---|---|---|
| `src/browser/view/character-trees.tsx` | 88 | 34 |
| `src/browser/view/character-skills.ts` | 28 | 13 |
| `src/browser/character-screen.css` | 102 | 4 |
| `guidelines/styleguide-browser-view.md` | 25 | 11 |
| `tests/view/character-screen.test.mjs` | 151 | 16 |
| `tests/view/character-skills.test.mjs` | 33 | 33 |
| `tests/view/spell-trees.test.mjs` | 34 | 25 |
| `tests/view/branch-words.mjs` (new) | 13 | 0 |
| `guidelines/coding-browser-module.md` (outside my *Change*, at the orchestrator's request) | 9 | 6 |

- `143de929` feat: stand the branches of an open tree as tiles in tiers on the screen Postać
- `0de5e2af` docs: say the tiles in tiers of an open tree in the rules of the screen Postać
- `0b61941e` test: refuse „Kup” of a tile where the points of the tree do not reach its price
- `f7f4e520` docs: name `branchTiers` in place of the removed `branchText` in the example of the screen Postać
- `99fc80b7` docs: add the take-back of a rank to the example of the screen Postać

## Checks

| Command | Exit |
|---|---|
| `npm test -- tests/view/character-screen.test.mjs`, new cases before the code | 1 (21 pass, 6 fail) |
| `npm test -- tests/view/character-screen.test.mjs` | 0 (27 pass) |
| `npm test -- tests/view/account-screen.test.mjs` | 0 |
| `npm test -- tests/view/character-skills.test.mjs` | 0 |
| `npm test -- tests/view/spell-trees.test.mjs` | 0 |
| `npm test -- tests/invariants/test_browser_view_token_values.py` | 0 |
| `npm test -- tests/invariants/test_design_token_contrast.py` | 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 |
| `npm test -- tests/quality/test_quality_invariants.py` | 0 |
| `npm test -- tests/quality/test_mutation_test_selection.py` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 |
| `npx prettier --check` on the changed code and test files | 0 |
| `npx prettier --check guidelines/styleguide-browser-view.md` | 1 |

- Failing check, `foundation_check.py`: one error, `tests/view/knowledge-screen.test.mjs:410: the quotation
  stands in no binding sentence of D-416`. **On the slice's base `8c7ddb2a`: the same error, exit 1.**
- Prettier on the styleguide: it also fails on the file as it stood before my change (checked on the `HEAD`
  version at that moment); not reformatted.
- Red run: four failures were assertions; the unit-form case and the greyed-tier case stopped on the missing
  element (`TypeError` on `null`), the expected cause.
- Not run: the full `npm test` (held back by the orchestrator), and so `check_instructions.py` too (no
  instruction file changed).
- After `f7f4e520` (`guidelines/coding-browser-module.md`): `foundation_check.py` exit 1, the same one error of
  D-416; `npx prettier --check guidelines/coding-browser-module.md` exit 0;
  `python -B .the-way/instruction-files/check_instructions.py` exit 0; no `branchText` left in the files git lists.
- After `99fc80b7` (the same file): `foundation_check.py` exit 1, the same one error of D-416;
  `npx prettier --check guidelines/coding-browser-module.md` exit 0; `check_instructions.py` exit 0.
- No command ran longer than 15 minutes.

## Own-work check

1. Requirement most likely not met: „w rzędzie kafelki stoją obok siebie, tyle, ile zmieści obszar, a w
   układzie telefonu przy 360 px jeden pod drugim” (To do 7), which jsdom cannot show. Check: boxes of the
   tiles read in Chromium. At 1280 px the two tiles of „od poziomu 4” stand at x=387 and x=604 on the same y;
   at 360 px every tile stands at x=33, 306 px wide, with `scrollsToTheSide` false. Met.
2. Mutation by hand: `card.price === null || points < card.price` cut to `card.price === null`. All 27 cases
   passed, so „Kup” refusing for too few points was unprotected. Added the assertion; with the break
   `npm test -- tests/view/character-screen.test.mjs` exit 1 („two points do not buy it at 3”), restored exit 0.
3. Not catchable with today's data: the sort of the tiers by level in `branchTiers` (every tree's data already
   lists its branches in ascending tiers). Kept, since D-199 says „from the lowest”.

## Walk

Windows 11, Chromium through Playwright CLI 0.1.22, `https://127.0.0.1:60144` (this branch), desktop
1280×720 without touch and phone 360×740 with touch (`tap`). States composed with the built simulation, checked
with `loadSavedGame` and sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| Tiers from the lowest, each under „od poziomu {n}”, tiles under their own tier | screen Postać, both layouts, Eksploracja (1, 2, 5, 7) and Zbieranie (1, 4, 6) | pass |
| A tier not reached is greyed, its heading the reason, „Kup” and „Cofnij” off | computed colours: name and dots `text-disabled`, dashed frame, heading, description, value, price `text-secondary` | pass |
| Tile parts; a branch bought partly, fully, not at all | screen, text and screenshots | pass |
| Side by side at 1280 px, one under another at 360 px, nothing sideways, controls ≥ 48 px | measurement of the play skill | pass; no control under 48 px; the only listed items are the clipped sprite sheets of the figure |
| „Cofnij”, „Kup”, „Kup” on „Długi krok” by touch; dots, value, price, points follow; kept after reload | phone | pass |
| Keyboard: Tab order fold → buttons of the tiles → next fold, focus outline, Enter and Space act | desktop | pass for order, outline and action; after Enter on „Cofnij” that disables itself the focus is on the page (concern above) |
| 1100×800 (phone layout, wider than a phone) | measurement | one column, tiles 1046 px wide, nothing sideways; as D-199 says |
| Beside a manual map run waiting in a pause: the sentence stands, „Kup” and „Cofnij” follow points and ranks | desktop | pass |
| Fight paragraph with „Odskocz” and „Kontra”, no shield | chronicle on „Las — głębiej”, both layouts | pass: „Mag odskakuje: wilk 22/24 · … wilk 20/24” |
| Same with „tarcza ze skóry” in the second hand | both layouts | pass: „Mag odskakuje” while the shield holds; once it broke, the counted health „wilk 22/24”. Phone row 318 px in a 318 px box |
| Errors in the console | `console error` of this branch's sessions after the taps, the waiting run and both fights | 0 errors |
| Side observation | | „Długi krok” at rank 2 reads „teraz 1 min → po kupnie 1 min” (the data's floor; the old list read the same). The world area of the run screen measures 330 > 318 px (the case the play skill names) |

Not checked: Firefox, Edge, a real Android phone; how a screen reader reads the dots; a manual map run going
on while the screen Postać stands (leaving the run pauses it; the case in the test file holds it); a greyed
tier turning reached in the running game (held by a case); the console of the base's sessions.

Left to a later slice from this walk: none.

## Screenshots (To do 11)

Pushed to `mariusznazar/screenshots`, branch `loop2/specjalizacja-w-drzewach`, commit
`361396a4363545d5fcfb70e319d5a1eccdddc200`. Looked at: only the character „Agent”, no e-mail address, no other
personal datum. „After” was taken at `0de5e2af` (the later commit changes a test only), „before” from the base
`aaa97ac4`. Full-page shots.

- Before, desktop: https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-before-1280.png?raw=true
- After, desktop: https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-after-1280.png?raw=true
- Before, 360 px: https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-before-360.png?raw=true
- After, 360 px: https://github.com/mariusznazar/screenshots/blob/361396a4363545d5fcfb70e319d5a1eccdddc200/loop2/specjalizacja-w-drzewach/trees-after-360.png?raw=true

Practice and ranks, the same on both sides (character in the camp, every other skill 0):

- Eksploracja: practice 340; „Wprawny krok” 3/3, „Długi krok” 1/3, „Zwiad” 0/1 (after also „Czujny krok” 0/1).
- Zbieranie małych przedmiotów: practice 280; „Wprawne oko” 1/3, „Pełna garść” 0/1, „Obchód” 1/1 (after also
  „Zwinne palce” 0/2).

What differs for the same state: before, Eksploracja reads level 5 „najwyższy” with no point (the base's
thresholds end at 200); after, level 6, „340 / 540” and 1 point.

## Odstępstwa od odpowiedzi Q7 / punktu 7 (do opisu prośby o scalenie)

- Rząd, do którego postać nie doszła: wyszarzone są nazwa, kropki, ramka (przerywana) i przyciski, a opis,
  „teraz → po kupnie” i cena zostają w kolorze opisów. Dlaczego: kolor rzeczy nieczynnych nie ma kontrastu,
  przy którym da się to przeczytać, a gracz ma widzieć, co otworzy dalszy poziom; tak samo wygląda już
  wyszarzona komórka wyboru z opisem. Nagłówek „od poziomu {n}” nie jest wyszarzony, bo jest powodem.
- Jeden kafelek pod drugim także w oknach szerszych niż 360 px, a węższych niż 1280 px: tak zapisuje to
  decyzja o ekranie Postać (D-199, „w układzie telefonu”). Skutek: przy 1100 px kafelek ma około 1046 px
  szerokości.
- Kafelki mają równą szerokość kolumny i rząd z jednym kafelkiem nie rozciąga go na cały obszar.
- Kropki stopni czytnik ekranu czyta jako „stopnie {r} z {m}”; cena stoi jako „cena {n}”, jak na dawnej liście.

Do oceny na zrzutach, nie odstępstwo: dziś tylko trzy rzędy w całej grze mają po dwie gałęzie (Zbieranie
poziom 4, Opatrywanie poziom 1, Wytwarzanie narzędzi poziom 1), więc na komputerze drzewo stoi głównie w
jednej kolumnie, z pustym miejscem po prawej, i jest wyraźnie wyższe niż dawna lista (dwa rozwinięte drzewa
nie mieszczą się już na jednym ekranie 1280×720).

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the method names them.
- `src/browser/view/controls/react-button.tsx`, `src/browser/styles.css` (greyed pick cell, buttons, phone
  block), `src/browser/tokens.css`: to take roles and the greyed look that already exist.
- `src/browser/sim/data/skills.ts`, `src/browser/sim/skills.ts` (`tierReached`), D-496 in
  `foundations/decisions.md`: tiers and expected values of the cases.
- `tests/view/character-skills.test.mjs`, `tests/view/spell-trees.test.mjs`: they called `branchText`.
- `src/browser/view/combat-line.ts`, `src/browser/sim/game.ts`, `programs.ts`, `data/maps.ts`,
  `data/items.ts`, `tests/sim/saved-game-tiers.test.mjs`, `counter.test.mjs`, `combat-spells.test.mjs`,
  `understanding-fixture.mjs`, `program-fixture.mjs`, `.claude/skills/loop2-play/compose-state.mjs`: to compose
  the states of the walk.

## Working copies

All removed: in `.runs/executor-14/` the worktree of the base `aaa97ac4` (with its `node_modules`), the worktree
of the slice's base `8c7ddb2a`, the clone of the screenshot repository, scripts, composed states and outputs;
`.playwright-cli/` in the worktree's root (screenshots, those of the fights among them, which were not pushed,
snapshots, console files). Both local starts stopped.

Kept as the play skill gives: `.runs/checks/slice14-after-console-files.txt`
and `slice14-base-console-files.txt` (the tool's console files; I did not also save `console debug` of each
session before closing it).

## Other places that state what changed

Searched (git files without `.the-way`): `branchText`, `character-screen-branch`, `character-branches`, the
phrases of the old branch list („its words”, „to its branches”, „Gałąź rozwiniętego”, „po kupnie”), of the tiles
and of „which no test holds yet”.

- Changed: the rules of the screen Postać in `guidelines/styleguide-browser-view.md` (Decision line with D-496,
  Good, Bad, the bullets of the tree), the header comments of `character-trees.tsx` and `character-screen.css`.
- Changed outside my *Change*, at the orchestrator's request: `guidelines/coding-browser-module.md`, the example
  of the screen Postać, which named `branchText`; it names `branchTiers` and the section that imports it.
- Changed there too, at the orchestrator's request: the same example's `createCharacterScreen({ … })` and the
  sentence of the screen's acts now take `onTakeBack` (D-492).
- Named only, same example, not part of what was asked: `createCharacterScreen` also takes `onPutOn` and
  `onTakeOff` (the gear, D-461), which the example's call and its sentence of the acts leave out.
- Named only, outside my *Change*: `foundations/decisions.md:7892-7893`, D-199 *Verification*: „For the tiles in
  tiers, the dots of the ranks and „Cofnij”, which no test holds yet” — cases of
  `tests/view/character-screen.test.mjs` now hold the tiles, the tiers, the greying and the dots.
- Left on purpose: `guidelines/styleguide-browser-view.md:1265` is the tree of the screen Wiedza.

## Unread material

- Passages my *Read* names: none.
- Files I changed and did not read whole: `tests/view/character-screen.test.mjs` (read the ranges of the *Read*
  and from line 700 to the end; not the rest); `tests/view/character-skills.test.mjs` and
  `tests/view/spell-trees.test.mjs` (read the head and the cases around `branchText`; changed by replacing the
  call and the import); `guidelines/styleguide-browser-view.md` (the ranges of the *Read*).

## Searches not found or unclear

- D-199 says one tile under another „in the phone layout” (every window under 1280 px), To do 7 and the slice's
  *Goal* say „in the phone layout at 360 px”; they differ between 361 and 1279 px. I followed D-199.
- The handoff asks `prettier --check` on every changed file; the styleguide was not Prettier-formatted before
  this slice either.

## Choices (way rejected, cost if wrong)

- Greyed tile keeps description, value and price in `text-secondary`. Rejected: the whole tile in
  `text-disabled`. Cost: the greyed tier looks less greyed.
- Phone layout one column at every width under 1280 px. Rejected: columns by room everywhere. Cost: wide tiles
  between 361 and 1279 px.
- Grid `auto-fill`, least column 16em. Rejected: `auto-fit`, stretching a single tile across the area. Cost:
  empty room on the right.
- Dots as `role="img"` named „stopnie {r} z {m}”. Rejected: bare circles for a screen reader; „{r}/{m}” shown
  beside the dots. Cost: one string.
- Grouping as the pure function `branchTiers` in `character-skills.ts`. Rejected: grouping in the component.
- Test helper `tests/view/branch-words.mjs` joins the parts of `branchCard`, so every expected literal of the
  two older test files stays as it was. Rejected: rewriting them as objects of parts. Cost: a line format that
  now lives only in tests.
- No new shared control, role or token; the kitchen-sink page is unchanged (a tile is a block of one screen).

## Adaptations

- Small mismatch: the plan's *Change* does not list `tests/view/character-skills.test.mjs` and
  `tests/view/spell-trees.test.mjs`, which import `branchText`; removing it needed both adapted (and the helper).
- No invariant test changed.
- `guidelines/coding-browser-module.md` changed outside the slice's *Change* at the orchestrator's request.
