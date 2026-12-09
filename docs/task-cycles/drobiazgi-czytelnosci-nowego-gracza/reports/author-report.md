# Report of the one author — task `drobiazgi-czytelnosci-nowego-gracza`

**Status: done with concerns.** Concerns are listed at the end (the hue of `hint` and the two readings of the rule on a value left to the agent; the foundation entries I mark `the cycle's`; `Enter` in the name field).

Worktree `the task's worktree (the repository root)`, branch `task/drobiazgi-czytelnosci-nowego-gracza`, base `214ed124e42e8e5c03ba7a1c0131da8728fe823d`. Nothing pushed (the screenshots went to their repository, see "Screenshots"). The task's line in the backlog is untouched.

## Commits (base..HEAD, oldest first)

| Commit | What |
|---|---|
| `dfe982b5` | Point 3: the button "Dodaj regułę z tym" and the reason of its disabled state leave the band and the end-of-run window; D-122 edited, D-313 withdrawn, the styleguide's rule of the end-of-run window edited |
| `de37c193` | Point 4: "Wytwórz" revealed by the new kind of revealing event `ingredientCollected`; D-121 and D-128 edited |
| `eb65189b` | Point 2: the link "Wybierz mapę →" in the frame of a character in the camp; D-447, D-280 and the styleguide's rule "The screen Postać" edited |
| `ecb0664c` | Point 5: the stack of hints of the program column stands after the name field |
| `7a2db61f` | Point 1: the background role `hint`; D-39, D-40, D-42, the invariant `design-token-contrast` with its test, the roles table and rules of the styleguide, the kitchen-sink page |
| `9866301e` | the link of point 2 aligned with the lines above it (found in the browser) |
| `5754a94b` | a header comment of `run-screen.tsx` that still named the button (found by the search of the foundation) |
| `9c6ca73d` | the value of `hint`: fuchsia-950 in place of indigo-950, after the check of hues (see "Choices") |
| `f34b0d7a` | a test for loot of a piece no recipe uses beside one a recipe uses, taken whole and with room for the first alone (it kills the mutant `every` for `some` of the loot check) |

Files changed: 47, +606 −1612 up to `9c6ca73d`; the test of `f34b0d7a` adds 32 lines to `tests/sim/discovery.test.mjs` (`git diff --stat 214ed124 HEAD`). Deleted: `src/browser/view/discovery-rule.ts`, `tests/view/discovery-rule.test.mjs`, `tests/view/add-rule-reason.test.mjs`. The big numbers are the deleted code and tests of the button.

## What I did, by the task's points

1. **Hint background.** New background role `hint` in `src/browser/tokens.css` (`--hint: #4b004f`, fuchsia-950 of Tailwind 4.3.3, with its `Source:` comment); `.hint` in `src/browser/styles.css` on `var(--hint)` with `color: var(--text)`, the frame stays `window-frame`. The new role is the sixth background everywhere the five stood: D-39, D-40, D-42, the invariant `design-token-contrast` (text 4.5:1, `control-border`, `focus`, `window-frame` 3:1 on it), its test, the roles table and the rules "Every background with its text", "Contrast of every pair", "Hints of the tutorial" and the entry of `react-hint.tsx` among the states of shared controls; the kitchen-sink page lists the role.
2. **Link to the maps.** `src/browser/view/character-screen.tsx`: `<a class="character-screen-maps-link" href="#/mapy">Wybierz mapę →</a>` as the last child of the frame, only where the new `inCamp(state, characterId)` of `character-status.ts` holds (the condition `statusLine` already used for "W obozie"). The card on Siedziba is not touched.
3. **Button removed.** `discovery-rule.ts`, `ADD_RULE_REASON`, `describedBy` of `ReactButton` (it existed only for the reason), `addDiscoveredRule` and the `opening` request of the program panel, `onAddRule`/`addRule` of the screen, the band, the window and `canAdd` of `discoveryLine`, the two CSS rules of the reason.
4. **"Wytwórz".** `ACTIONS.craft.revealedBy` is `{ kind: "ingredientCollected" }` (a new member of `Revelation`). `understanding.ts` raises it where a gathering or a patrol brings a piece of an item that a recipe of the data uses (`usedByARecipe`), and where the `looted` event of a beaten creature lists such a piece in `taken` (a piece in `lost` brings nothing). The first moss still brings the bandage.
5. **Hint over the name field.** `program-panel.tsx` (`RunHead`): `{hintStack}` moved after the block `program-name`. A frame lies over what follows its place, so the field stands before the stack and no frame lies over it. Chosen among the three ways the task names; see "Choices".

## Foundation entries written (as `foundation_step.md` gives)

Written with the code, following the pinned `elements/decisions/template.md`, `read.md`, `decide_entry.md` of the decisions skill and the product's own sections; no entry is left for later. Each: one sentence in English, one in the task's language, the mark.

| Entry | English | Po polsku | Mark |
|---|---|---|---|
| D-122 (edited) | The band of a discovery holds "Wznów" alone and the end-of-run window names the discovery with no button; the *Rejected* now keeps the button, the button with a place chosen by the player and the fixed sentence (from the *Not chosen* of Q1 and Mariusz's words). | Pasek odkrycia ma samo „Wznów”, a okno końca przejścia nazywa odkrycie bez przycisku. | `row 1` |
| D-313 (withdrawn, row in the list of withdrawn identifiers, successors `none`) | The button "Dodaj regułę z tym" is gone, because the game cannot know where in the player's program a rule made of the discovery belongs. | Przycisk „Dodaj regułę z tym” zniknął, bo gra nie wie, w którym miejscu programu gracza ma sens reguła z odkrycia. | `row 1` |
| D-306 (the words "D-313 changed" taken out of its *Rejected*, which the check of a reference to a withdrawn number demands) | a reference to a withdrawn number is removed | usunięte odwołanie do wycofanego numeru | `the cycle's` |
| D-40 (edited, 599 of 600 words) | A hint of the tutorial lies on the background `hint`, a hue that no other background and no signal colour has, with its text in `text`; the *Rejected* keeps the two *Not chosen* of Q2. To make room I took out of the binding sentences, with meaning kept, the contrast clause of the scale of temperature that D-42 states too and two words of the plaque sentence. | Podpowiedź samouczka leży na tle `hint`, w odcieniu, którego nie ma żadne inne tło ani kolor sygnałowy, z tekstem w `text`. | `row 2`, and `the cycle's` for the pair of examples I added (below) and for the *Rationale* sentences |
| D-42 (edited) | Every role of the kind text keeps 4.5:1 on `hint` too. | Każda rola tekstu ma co najmniej 4,5:1 także na `hint`. | `the cycle's` (the task's To do 1 and *Decisions in play* name D-42 and the invariant; no row carries them) |
| D-39 (edited) | The signal colours stand as text on `hint` too. | Kolory sygnałowe stoją jako tekst także na `hint`. | `the cycle's` (not named by the task; the sentence lists the backgrounds) |
| invariant `design-token-contrast` (edited) and its test | The six backgrounds, `hint` among them, hold every pair. | Sześć teł, wśród nich `hint`, trzyma każdą parę. | `the cycle's` (see above) |
| D-447 (edited) | Where the frame reads "W obozie", its last line is the link "Wybierz mapę →" to `#/mapy`, under the line of a stop, and the card on Siedziba has none; the *Rejected* keeps Q3's *Not chosen*. | Gdy ramka mówi „W obozie”, jej ostatnią linią jest odnośnik „Wybierz mapę →” do `#/mapy`, pod linią zatrzymanej pętli; karta w Siedzibie go nie ma. | `row 3` |
| D-280 (edited) | The link "Wybierz mapę →" leads from the screen Postać to `#/mapy` and holds the touch target. | Odnośnik „Wybierz mapę →” prowadzi z ekranu Postać do `#/mapy` i trzyma cel dotyku. | `the cycle's` (Q3's answer says it changes D-280; the row goes to D-447 alone) |
| D-121 (edited) | "Wytwórz" comes with the first piece of any item some recipe uses to enter a character's backpack, by "Zbierz", "Obchód" or as loot; lost loot brings nothing; the first moss brings the bandage. | „Wytwórz” przychodzi z pierwszą sztuką dowolnego przedmiotu, którego używa jakiś przepis, przez „Zbierz”, „Obchód” albo jako zdobycz; zdobycz, która przepadła, nic nie odsłania. | `row 4` |
| D-128 (its *Verification* names the new kind among the kinds of revealing event) | The new kind of revealing event stands in the data beside "Wytwórz". | Nowy rodzaj zdarzenia odsłaniającego stoi w danych przy „Wytwórz”. | `the cycle's` |

**Pairs of examples I added (word for word, for the description to quote under D-40):**
- complies: "a hint of the tutorial lying over the screen on a deep fuchsia `hint` with its frame in `window-frame`."
- violates: "a hint of the tutorial on `panel` or on a signal colour, or in the hue of one of them;"

In D-121 I took out of the pair the two parts a test now holds (the wolf beaten with no room); that is no addition.

The styleguide `guidelines/styleguide-browser-view.md` is edited in its rules, not as an entry: roles table (row `hint`), "Every background with its text", "Contrast of every pair", "States of shared controls" (the entry of the hint frame), "Hints of the tutorial" (look and the place of the stack with the name field), "The screen Postać" (the link), "The end-of-run window" (no button, no reason). `guidelines/coding-browser-module.md` loses its row of `discovery-rule.ts`.

## Checks (command, exit code)

All run in the worktree root; the full gate was not run (WAY-160).

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint` on every changed `.ts`, `.tsx`, `.mjs` | 0 |
| `npx prettier --check` on every changed `.ts`, `.tsx`, `.mjs`, `.css` | 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 (0 over a threshold in 474 files) |
| `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` | 0 (4077 tests, 4077 pass, 89 s) at `9c6ca73d`; `node --test tests/sim/*.test.mjs` again at `f34b0d7a`: 0 (1669 pass) |
| `python -B -m unittest test_design_token_contrast test_design_token_sources test_browser_view_token_values test_application_build_kitchen_sink` in `tests/invariants` | 0 (12 tests) |
| `python -B -m unittest test_node_test_selection test_mutation_test_selection test_function_and_file_size` in `tests/quality` | 0 (4 tests) |
| `ruff format --check` and `ruff check --config ruff.toml tests/invariants/test_design_token_contrast.py` (ruff of the main checkout's `.runs/quality-venv`) | 0 and 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn, 116 info) |

**Not run:** `npm test` (the full gate, the orchestrator's and CI's); `tests/http.test.mjs` and the other files of `tests/` outside `view`, `sim` and `balance`, the account-server, deployment and agent-workflow Python tests (no change of theirs); StrykerJS (the reviewer's, WAY-253). Nothing ran longer than 15 minutes; the longest was the node run, 89 s.

**Failing runs before the code (test first).**
- Point 4: `node --test tests/sim/discovery.test.mjs` exit 1, 7 failing tests (gathered stick, berry, fibre, herb, stone, the patrol, the wolf), the patrol and wolf cases first failing on a mock without `gear` and on a program with no kick, which I corrected so that they failed on the missing "Wytwórz"; exit 0 after.
- Point 2: `node --test tests/view/character-screen.test.mjs` exit 1, 2 failing (the frame in every state and the new link test); exit 0 after. The guard on the card of Siedziba in `tests/view/headquarters-screen.test.mjs` passes before and after, by design.
- Point 5: `node --test --test-name-pattern="name field" tests/view/hints-program-panel.test.mjs` exit 1 ("the stack follows the field in the page: expected true, got false"); exit 0 after.
- Point 1, the invariant's test (a changed invariant test, named): `python -B -m unittest test_design_token_contrast` in `tests/invariants` exit 1 ("--hint is declared 0 times, not once"), exit 0 after the token. The case of the stylesheet (`.hint` on `hint`) I saw failing by putting `var(--panel)` back for a moment (exit 1) and restored (exit 0).
- Point 3 is a removal: the tests of the button were deleted or turned to "no button" in the same change, so no new failing test came first.

**Tests that expected what the task changes, changed with the cause in the requirement:** `tests/sim/data.test.mjs` (rows of D-121: moss alone no longer brings "craft"; a row for `ingredientCollected`), `tests/sim/discovery.test.mjs` (the rows of the first gathered stick, berry, fibre, herb and stone and four more "known" fixtures: "craft" is new in those minutes), `tests/sim/tree-entry.test.mjs` (the first fibre without "Wytwórz" held now brings it and the two trees), `tests/sim/actions.test.mjs` (the test the task names, "Napraw entering with its tree", now also holds the first fibre with "Wytwórz" not yet known: "craft" and "repair" together), `tests/sim/craft-and-tend.test.mjs`, `tests/sim/tending.test.mjs` (quotes). The test the task names did not fail: it holds "craft" known.

## Own-work check (WAY-164)

The requirement I judged most likely unmet: **"loot lost for want of room does not reveal "Wytwórz"" (point 4) and "a hint's field is reachable without closing the hint" (point 5)**.
- Lost loot: the wolf test with a backpack of 15 mushrooms (no room, `taken` empty, `lost` both pieces) asserts that the six items of D-121 are revealed (D-128, D-480) and "craft" is not; the same test with room asserts both; a laid row of a mushroom and a fang is taken whole in one case and only its mushroom in the other (room for one piece), and "craft" comes in the first alone. I ran the mutant `taken.every(...)` for `some`: 2 tests failed (exit 1), restored, 0 failed. A mutant that reads the loot from the difference of the backpack instead of `taken` is equivalent for every minute in which only the loot enters the backpack, so I left it.
- The field: measured in Chromium, not guessed: with hint 8 standing and the field open, `inert` on the field false, focus on the field, hint boxes at 273–340 px under the field's 241–265 px (script in the walk below); the name typed and saved with the hint still standing.

Mutations in the head and what catches them: the wrong item list of `usedByARecipe` (the mushroom test and the six gathered kinds); "Wytwórz" kept on the moss (the data test of D-121's rows); the link shown in a run or a loop (the frame test); the link above the stop line (the frame test); `hint` equal to `panel` (the stylesheet test and the contrast test with `hint` at 1:1 on every text role); the stack back before the field (the order test).

## Walk through the running game (`walkthrough.md`)

The change alters what a user sees, so the walk was made. **Where:** Chromium by `playwright-cli` 0.1.22, `npm run local` (HTTPS, `https://127.0.0.1:56851/` and `https://127.0.0.1:57206/`, two starts, two accounts at `example.test`), computer layout 1280×720 and phone layout 360×740 with touch (`.playwright/cli.phone.config.json`), Windows 11.

**What the change alters, in the player's words:** hints are on a purple-magenta block with lighter text; the screen of a character in the camp ends with a link to the maps; no button "Dodaj regułę z tym" in the band of a discovery and in the window of the end; "Wytwórz" comes with the first stick, berry, fibre, herb, stone or wolf's loot; the name field of "Zapisz jako nowy program" is not covered. Shared code touched: `ReactHints` (not changed), the program panel's head, `ReactButton` (a prop removed), `statusLine`'s neighbour `inCamp`.

| Case | By what | Verdict |
|---|---|---|
| The screen Postać of a character in the camp ends the frame with "Wybierz mapę →"; a click opens `#/mapy` with "Wybierz mapę z listy." | browser, 1280, reading the page and the address | passed |
| The link keeps the touch target at 360 px, nothing scrolls to the side, the text starts where "W obozie" starts | browser, phone, `getBoundingClientRect` (106.1 × 48; the first version stood 4 px right of the line above: corrected in `9866301e`) | passed after the correction |
| No link at the same character while its manual map run goes ("Przejście: Skraj lasu · minuta 27") | browser, phone, reading the page | passed |
| No link in an earning loop; no link after the stop of a loop, only under the stop line | **unchecked** in the browser: an earning loop needs a solved map; held by the frame test | unchecked |
| A hint on the map card (hint 1) and in the run (hints 2, 4, 8, 5) stands on the new background with the lighter text, frame and "✕" readable; the colour computed `rgb(75, 0, 79)` / `rgb(212, 212, 216)` | browser, 1280 and phone; screenshots | passed |
| Hint 8 standing, "Zapisz jako nowy program" opens the field; it is not `inert`, takes the focus, the name is typed and "Zapisz" saves it with the hint still on the screen | browser, 1280, `inert` and `activeElement` read by script | passed |
| The band at the first discovery has the text and "Wznów" only; the one at the first stick names "Wytwórz" with "Wytwórz — ognisko" and the trees | browser, 1280, reading `.discovery-band` | passed |
| "Wytwórz" with a wolf's loot or a patrol | **unchecked** in the browser (a wolf and a bought branch); held by tests and by the probe `author-probe_wolf.mjs` | unchecked |
| The end-of-run window names the discovery with no button | **unchecked** in the browser (needs a death or a completion); held by `end-window.test.mjs`, `end-window-game.test.mjs`, `end-window-lines.test.mjs` | unchecked |
| The kitchen-sink page draws the hint samples on the new background | browser, `npm run kitchen-sink`, screenshot (the table of roles not looked at) | passed for the samples |
| Side observation | — | `Enter` in the field "Nazwa programu" does not save the name; "Zapisz" does. Code not touched by me; not checked on the base, so I do not call it a regression. |

What I did not check: the table of roles of the kitchen-sink page; the phone layout of hints 2, 4, 5, 8 (only hint 1); the hint over the window of a rule at the colour of the new background; the focus order of the link on a keyboard; the earning loop; a death; every map but Skraj lasu and Las in the probe.

## What "Wytwórz" now changes in the course of the game (acceptance criterion)

Measured by `author-probe_effect.mjs` (in `reports/`, with its output `author-probe_effect.out`): a new account, a program that picks up whatever lies around (gathers each kind where it stands, walks to each kind, explores, wanders), 300 seeds from `1760000000000`, up to game minute 400, the base behaviour emulated by putting the revealing event back on the first gathered moss in the built data (the rest of the code is the changed one, which reads no event of it then). Medians are of the game minute of the first discovery that holds the tree.

By discovery (what enters with the first piece of each kind, as `discover` gives it, derived also by hand from D-121 and D-195):

| First piece of | "Wytwórz" now | A crafting tree that enters with it now | Before |
|---|---|---|---|
| stick | yes | none new (the tree "Wytwarzanie ogniska" already enters with "Wytwórz — ognisko") | "Wytwórz" only with the first moss |
| berry | yes | none new ("Jedzenie" already enters with "Zjedz") | same |
| fibre | yes, with "Napraw" | "Wytwarzanie ogniska" (the torch's pair) and "Wytwarzanie prostych narzędzi" (the rope's pair) | at the later of the first moss and the first fibre: with the moss first, the first fibre already brought "Napraw", the rope and the tools tree; with the fibre first, nothing until the moss |
| herb | yes, with "Ucisk" | "Opatrywanie małych ran" (the poultice's pair) | at the first moss (the bandage's pair), with "Ucisk"; the herb alone brought only the poultice |
| stone | yes, with "Napraw" | "Wytwarzanie prostych narzędzi" (the club's pair) | at the later of the first moss and the first stone, as for the fibre |
| moss | yes | "Opatrywanie małych ran" | same minute as now |
| a wolf's skin or fang taken into the backpack | yes, with "Napraw" | "Wytwarzanie prostych narzędzi" (the fang knife's pair) | at the later of the first moss and the first wolf's loot taken |
| mushroom; loot with no room | no | none | — |

In the game, the pass of the probe's program:
- **Skraj lasu** (only sticks and berries lie there): "Wytwórz" enters in 300 of 300 seeds at the first stick or berry, minute 30 at the median, in the discovery of "Wytwórz — ognisko" ("…, Wytwórz, Szczapa, Ognisko, …") or of "Zjedz"; before, never on that map in this pass. No crafting tree enters earlier or later there: "Wytwarzanie ogniska" stays at minute 190, "Jedzenie" at 30; the other two trees never come on that map.
- **Las:** "Wytwórz" enters at minute 30 (300 of 300 seeds) against minute 100 (122 of 300). "Wytwarzanie prostych narzędzi" enters at the median minute 30, with the first fibre ("Wytwórz, Napraw, rope", 130 seeds), against 150, and in 144 seeds instead of 63 within 400 minutes. "Wytwarzanie ogniska" at 40 against 140 (243 seeds instead of 189). "Opatrywanie małych ran" at 100 as before, but its discovery no longer holds "Wytwórz" in 58 of 122 seeds. "Jedzenie" unchanged (median 120).

A paragraph for the description of the request (the figures are of that probe, not of every program): "Wcześniejsze „Wytwórz” (pierwsza sztuka dowolnego składnika przepisu) sprawia, że przy pierwszym patyku, jagodzie, włóknie, ziołach, kamieniu albo łupie z wilka gracz od razu dostaje „Wytwórz”, a z włóknem, kamieniem i łupem z wilka także „Napraw” i drzewo „Wytwarzanie prostych narzędzi”, z włóknem też „Wytwarzanie ogniska”, a z ziołami „Ucisk” i „Opatrywanie małych ran”. Dotąd drzewa wytwarzania przychodziły z późniejszym z dwóch odkryć: pierwszego mchu i pierwszej sztuki własnego przedmiotu (opatrywanie — zawsze z pierwszym mchem). Na Skraju lasu zmienia się tylko moment „Wytwórz” (minuta 30 zamiast nigdy w tym przejściu); na Lesie drzewo narzędzi wchodzi w medianie w minucie 30 zamiast 150.”

## Choices (with the way rejected and its cost if wrong)

1. **Position of the hint, point 5.** The stack stands after the name field. Rejected: hiding the hint while the field is open (the hint would not count as seen and vanishes while the player is deciding what to save; costs code in the tracker); a layer for the field over the frame (the frame's text would be cut by the field). Cost if wrong: where the field opens, the hint stands one field lower, over the first rows; D-482 says it moves nothing, and it still moves nothing in the page. It is a rule of the look in the styleguide, not a decision.
2. **The hue of `hint`.** `#4b004f`, fuchsia-950 of Tailwind 4.3.3 read at line 188 of ``theme.css` of the package tailwindcss in the node_modules of the author's other repository `loop` (outside this repository)` (the way earlier tokens cite). I first took indigo-950 (`#1e1a4d`) and measured its hue at 244.7° (HSV) against 252.8° of `player-change`, which D-39 counts among the signal colours (the task's list names `selected` instead); fuchsia-950 is 297°, at least 44° from every signal colour and 94° from `rule-running`. Rejected: indigo-950 (8° from `player-change`), purple-950 (21°), violet-950, pink-950 (24° from `danger`), blue-950 (near `rule-running`). Margins on fuchsia are thin by the 3:1 of the frame (3.08:1) and the 4.5:1 of `text-label` (4.52:1); the test holds them, a lighter fuchsia would break the frame. If the human prefers the calmer indigo, it is one value in `tokens.css` (its ratios: 3.32:1 and 4.88:1) and the words "deep fuchsia" in D-40.
3. **`hint` as a sixth background in the whole invariant** (every text role 4.5:1, `control-border`, `focus`, `window-frame` 3:1), not only the three pairs the task lists (text, frame, "✕"): simpler, and the "✕" at rest and under the pointer (on `highlight`, where the pairs already stand) falls under it. Cost: a later colour of `hint` must satisfy more pairs than the hint uses.
4. **A new kind of revealing event `ingredientCollected`** in the data, not a list of items in the action row: D-128 wants what reveals an action in the data beside it, and a new recipe then needs no change of code. Rejected: reading the recipe list in the action's row (the action would list items). The loot is read from the `looted` event, not from the backpack difference, so a piece that did not fit is not counted (D-480). Cost: the `looted` event must stay the one that says what entered the backpack.
5. **`describedBy` removed from `ReactButton`** with the button, since the commit that added it says it was for that reason alone. Cost if wrong: a later control that needs `aria-describedby` on a button adds it back.
6. **The text of the old reasons gone from the game's data** with `ADD_RULE_REASON`; "Dodaj regułę z tym" appears now only in D-122's and D-313's records.
7. **The link's colour** `text` (not `text-label` as "← Siedziba"): it is an invitation in the frame next to `text` lines. Cost if wrong: one rule in `character-screen.css`.
8. **D-40's words.** The decision stood at exactly 600 words; I removed two clauses with the meaning kept (listed in the table of entries) to fit one sentence. A reviewer may prefer a new decision for the background of a hint.

## Reaches beyond the dispatch (what, where, why)

- ``theme.css` of the package tailwindcss in the node_modules of the author's other repository `loop` (outside this repository)` (read, version 4.3.3 from its `package.json`, lines 152 and 188) and the palette functions in `.runs/author/oklch.py` (deleted): the source of the value of `--hint`, as the file of tokens cites the palette for the earlier values. Outside the worktree, read only.
- ``ruff.exe` of the environment `.runs/quality-venv` of the main checkout (outside the worktree)` of the main checkout, to format-check and lint the changed Python test: the worktree has no such environment. Read-only use.
- `elements/decisions/skill/read.md`, `decide_entry.md`, `elements/decisions/template.md`, `elements/common/way_of_working.md` ("Reading the foundation"), `task-cycle/change/ui_check.md` and `walkthrough.md`: the foundation step and the walk name them.
- `tests/invariants/test_browser_view_token_values.py`, `test_design_token_sources.py`, `test_application_build_kitchen_sink.py`, `tests/quality/test_node_test_selection.py`, `test_mutation_test_selection.py`, `test_function_and_file_size.py`: run for the files they guard.
- `src/browser/view/discovery-rule.ts`'s callers (`program-panel.tsx`, `end-window-lines.ts`) and `character-status.ts`, `screen-address.ts`, `react-hint.tsx`, `styles.css`, `character-screen.css`, `kitchen-sink/*`: files the change touches or reads for it.
- `foundations/decisions.md` entries D-39, D-124, D-306, D-123, D-312, D-195 (whole, to edit or to keep consistent), D-368, D-480 (their index files only).

## Other places that state what changed (search of section 1)

Searched from the root over the files git lists, `.the-way` left out, with `\s+` between words (`rg -U` in Git Bash): "Dodaj regułę z tym" and "Dodaj reg…", `ADD_RULE_REASON`, `discoveryRule`, `addDiscoveredRule`, `discovery-rule`, `onAddRule`, `canAdd`, `describedBy`, `D-313`; the first gathered moss and "Wytwórz"; "hint"/"podpowiedź" near `panel` and `text-secondary`, the five backgrounds listed together; "holds no button but", "Innych przycisków", "W obozie".
- **Changed:** `run-screen.tsx` header comment (commit `5754a94b`); `program-panel.tsx` comment of `countsNextFrame`; `run-screen.css` comment of the band; the references to D-313 in `item-verb-panel.test.mjs`, `program-panel.test.mjs`, `run-screen.test.mjs`, D-306's *Rejected*; the `decision:` quotes of D-122 in `discovery.test.mjs`, `chronicle.test.mjs`, `end-question.test.mjs`, `scene-picture.test.mjs`, `scene.test.mjs`, `end-window.test.mjs`, `end-window-lines.test.mjs`, `discovery-band.test.mjs`, `run-screen.test.mjs`; the quotes of D-121 in `craft-and-tend.test.mjs` and `tending.test.mjs`; D-121's *Rationale* and *Verification*; D-128's *Verification*; the invariant text and the docstring of its test; the styleguide places listed above.
- **Named, not changed:** `src/browser/view/rule-list.tsx:120` and `program-editor.ts:229` speak of the old "Dodaj regułę" (no "z tym"), another thing, not altered. D-121's *Rejected* still keeps "the bandage, „Wytwórz” and „Opatrz” all brought by the first gathered moss": a way weighed and not chosen, true as it stands. D-195's text names no moment of "Wytwórz".
- A search that found nothing else is this section; the section "Searches not found or unclear" holds only what I could not settle.

## Screenshots

Of the final colour, in `github.com/mariusznazar/screenshots`, branch `loop2/drobiazgi-czytelnosci-nowego-gracza`, commit `0093481f6b444466f8bd299bdf2100651fb35134` (the earlier commit `5c726f4` of that branch holds the same names in the first, indigo colour; embed only the last commit). They hold only the made-up account's screens: no address shows (the menu "Konto" stands closed or without the address).

- ![The screen Postać of a character in the camp with the link "Wybierz mapę →"](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/postac-camp-1280.png?raw=true)
- ![The same screen in the phone layout](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/postac-camp-phone.png?raw=true)
- ![Hint 1 on the card of a map, on the new background](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/mapy-hint1-1280.png?raw=true)
- ![Hints 2 and 8 in a run](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/run-hints-1280.png?raw=true)
- ![The name field of "Zapisz jako nowy program" above hint 8](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/name-field-hint-1280.png?raw=true)
- ![The band of a discovery with "Wytwórz" at the first stick and with "Wznów" alone](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/band-wytworz-1280.png?raw=true)
- ![A hint in the phone layout](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/mapy-hint-phone.png?raw=true)
- ![The samples of the hint on the kitchen-sink page](https://github.com/mariusznazar/screenshots/blob/0093481f6b444466f8bd299bdf2100651fb35134/loop2/drobiazgi-czytelnosci-nowego-gracza/kitchen-sink-hints.png?raw=true)

The browser was closed and both local starts stopped (`npm run local:stop`, "Local starts stopped: 1" twice).

## Unread material

- `.runs/author/pbv.md` and `.runs/author/psim.md` (the indexes by `--part browser-view` and `--part simulation`, 284 KB and 201 KB) and the section indexes of "Look of the browser view", "Browser view: screens, navigation and their code", "Screen of a map run and the end-of-run window" and "Screen Mapy and Siedziba": written, **not read**; I read the indexes of "Discovery and the Understanding" and "Tutorial" and the decisions I touch in the log itself.
- Decision entries named by the handoff that I did not open whole in the log, only in the index form: D-120, D-128, D-287, D-331, D-368, D-480 (I read D-122, D-313, D-121, D-312, D-195, D-482, D-447, D-280, D-40, D-42, D-39, D-124, D-306 whole, and D-123).
- `guidelines/styleguide-browser-view.md`: read lines 1–606, 1596–1672 and 2252–2448 and the rules I edited; the rules between (Mapy, Wiedza, Programs, scene, body row…) not read.
- Invariants: read `design-token-contrast` and `first-exploration-discovery` whole; `design-token-sources` and `browser-view-token-values` only through their tests; no other invariant of the two parts opened.
- Glossary: none read.

## Searches not found or unclear

- Which rule governs a value of a design token that the task leaves to the agent: the handoff and the styleguide ("Every value with its source": a choice the accepted task leaves to the agent, in the threshold) say the hue is mine; `src/browser/AGENTS.md` says that without a human a missing or changed value is named in the report and not chosen. I chose, as the styleguide and the earlier tokens do, and name it here.
- The task's list of signal colours for the hue names `selected`; D-39's five signal colours include `player-change` and not `selected`. I kept the hue clear of both.
- Where the task says the test of D-121 "Napraw entering with its tree, in the game minute the first fibre is gathered" would change: it holds "Wytwórz" known and did not fail; I added the case without it.
- No spec and no plan existed (as the handoff says); nothing else unclear.

## Concerns (what the orchestrator and the human should look at)

1. The hue of `hint` is a choice of mine inside the bound; the thin margins on the frame and on `text-label` are noted above; it should be looked at on the screenshots.
2. Entries I marked `the cycle's` (D-42, D-39, D-280, D-128's words, the invariant, the pair of D-40, the *Rationale* of D-40, D-306's reference) go before the human at the merge.
3. D-40 stands at 599 of 600 words after trimming two clauses; the next change to it needs a split.
4. A mutant that reads the loot from the backpack difference instead of the `taken` list stays alive; it is equivalent where only the loot enters the backpack in the minute.
5. The *Rejected* of D-122 keeps the old button as the first way not chosen, with the reason Mariusz gave (the game does not know where the rule belongs) and the cost the task's *Not chosen* names; the cost of the button itself is the cost of what the player did not choose.
6. `Enter` in the field of "Nazwa programu" does nothing (see the walk).

## Working copies

All stood in `.runs/author/` under the worktree: `shots/`, `shots2/` (the screenshots before they went to their repository), `screenshots-clone/` (the clone of `mariusznazar/screenshots` that I pushed from), the probes, `oklch.py`, the commit messages, logs and `last.out`, and `.playwright-cli/` in the worktree root. All removed before I returned, by their full paths. Kept in `reports/` beside this report: `author-probe_effect.mjs`, `author-probe_effect.out`, `author-probe_wolf.mjs`, `author-probe_wolf.out` (the probe of the effect: run from the worktree root as `node .runs/task-cycles/drobiazgi-czytelnosci-nowego-gracza/reports/author-probe_effect.mjs` after `npm run build`). `dist/` is the product's own build output and stays (ignored).
