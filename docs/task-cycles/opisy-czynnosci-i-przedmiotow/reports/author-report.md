# Author report — opisy-czynnosci-i-przedmiotow (the whole change as the one author)

**Status:** done

## Commits and files

Branch `task/opisy-czynnosci-i-przedmiotow`, base `519f2329`, eight commits:

- `7db3c9d8` feat: descriptions in the data rows and their test
- `753404ee` feat: the screen Wiedza shows description, origin and base values
- `5187456d` feat: the setting of the switch „Opisy” in the browser's lasting storage
- `50fb797f` feat: the switch „Opisy” in the window of a rule and of a rule group, descriptions in the pick cells
- `95ac82b5` test: the cases of the data rows read every field but the description
- `e6013ebb` refactor: the top of the window of a rule moves into `rule-window.tsx` (size limit)
- `f2af9e78` docs: D-486, D-487, D-416, D-444, invariant `descriptions-setting-reading`, part map
- `af7e1457` docs: styleguide and testing guidelines

Files (added / removed lines, `git diff --numstat 519f2329..HEAD`):

| File | + | − |
|---|---|---|
| foundations/decisions.md | 52 | 9 |
| foundations/invariants.md | 10 | 0 |
| foundations/part_map.md | 2 | 1 |
| guidelines/styleguide-browser-view.md | 36 | 7 |
| guidelines/testing.md | 3 | 2 |
| src/browser/kitchen-sink/control-samples.tsx | 10 | 3 |
| src/browser/knowledge-screen.css | 22 | 1 |
| src/browser/program-panel.css | 12 | 0 |
| src/browser/sim/data/actions.ts | 42 | 0 |
| src/browser/sim/data/campfire.ts | 6 | 0 |
| src/browser/sim/data/conditions.ts | 25 | 1 |
| src/browser/sim/data/creatures.ts | 5 | 0 |
| src/browser/sim/data/items.ts | 32 | 3 |
| src/browser/sim/data/resources.ts | 13 | 0 |
| src/browser/styles.css | 14 | 0 |
| src/browser/view/controls/react-pick-cell.tsx | 25 | 1 |
| src/browser/view/descriptions-setting.ts (new) | 77 | 0 |
| src/browser/view/game-view.ts | 8 | 4 |
| src/browser/view/knowledge-facts.ts (new) | 156 | 0 |
| src/browser/view/knowledge-lines.ts | 45 | 7 |
| src/browser/view/knowledge-screen.tsx | 28 | 3 |
| src/browser/view/program-panel-acts.ts | 9 | 2 |
| src/browser/view/program-panel.tsx | 11 | 0 |
| src/browser/view/rule-panel.tsx | 69 | 8 |
| src/browser/view/rule-window.tsx | 41 | 1 |
| tests/sim/data.test.mjs | 41 | 34 |
| tests/sim/descriptions.test.mjs (new) | 54 | 0 |
| tests/sim/fox.test.mjs | 11 | 1 |
| tests/view/descriptions-setting.test.mjs (new) | 164 | 0 |
| tests/view/knowledge-facts.test.mjs (new) | 178 | 0 |
| tests/view/knowledge-lines.test.mjs | 6 | 1 |
| tests/view/knowledge-screen.test.mjs | 49 | 0 |
| tests/view/rule-panel-descriptions.test.mjs (new) | 274 | 0 |
| tests/view/shared-controls.test.mjs | 82 | 0 |

## What the change does

- Data: `description` is a required field of `ActionDef`, `ItemDef`, `ResourceDef`, `CreatureDef`, `ConditionDef` and `CampfireDef`; every row holds one short Polish sentence with no number and no origin. An item that is a resource takes its description through `wordsOf` from its resource row (D-444).
- Screen Wiedza: under each thing's name its description; under an item and the campfire one line per way it comes from and one line of base values, computed in the new pure module `src/browser/view/knowledge-facts.ts`, names of undiscovered actions, items and creatures included.
- Window of a rule and of a rule group: the switch „Opisy” before „✕” in the heading row; while on, each cell of the pick of a condition, an action, an item target and a resource target shows its data's description under its name; a place of the gear (target of „Puste”) has none (out of scope). One setting for both windows of both program panels, kept in `localStorage` under `loop2-descriptions-1` by `src/browser/view/descriptions-setting.ts`, the new file on the trust boundary.
- Styleguide, testing guidelines, decisions, invariant and part map as below.

## Checks run (command → exit code)

Tests written first and the invariant's test seen failing:

- `node --test tests/sim/descriptions.test.mjs` before the data rows held descriptions → 1 (2 of 2 failed at their assertions: actions etc. listed as lacking, `undefined` against the stick's resource description); after → 0 (2 pass).
- Invariant `descriptions-setting-reading`: `node --test tests/view/descriptions-setting.test.mjs` with `descriptions-setting.ts` broken for a moment (no `try`/`catch` around `getItem`/`setItem`, a reading that trimmed and lower-cased the value) → 1 (4 of 9 failed: the crafted values, the no-text answers, the throwing storage, the refused write); with the file restored → 0 (9 pass). The broken copy was never committed.

Focused checks:

- `npm run typecheck` → 0; `npm run build` → 0 (at the end).
- `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` first run (11:58:08–11:59:37) → 1: 9 of 4106 failed, the cases in `tests/sim/data.test.mjs` and `tests/sim/fox.test.mjs` that compare whole data rows; cause in the requirement (every row gains `description`, To do 1); they now compare the rows without the description, which `tests/sim/descriptions.test.mjs` holds. Last run (12:10:41–12:12:31) → 0: 4106 pass, 0 fail.
- `npx eslint --max-warnings 0` on the 25 changed TS/JS files → 0.
- `npx prettier --no-config --no-editorconfig --ignore-path .gitignore --check` on the 29 changed TS/JS/CSS files → 0.
- `node tests/quality/eslint-size-rules.mjs`: one run reported `src/browser/view/rule-panel.tsx:684: Function 'RulePanelView' has too many lines (202)` (the script itself exits 0 and prints; the test that reads it would have failed); fixed by `e6013ebb`; final run → 0, "0 functions and files over a threshold in 478 files".
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` right after the entries (first run → 1: `descriptions-setting-reading` named before it stood, and a `decision:` line of D-387 that did not begin a sentence; both fixed); `python -B .the-way/elements/common/foundation_check.py` final → 0, "0 errors".
- `python -B .the-way/instruction-files/check_instructions.py` → 0 ("0 error, 0 warn, 124 info").
- `npm test -- tests/invariants/test_browser_view_token_values.py` → 0; `…test_browser_view_focus_outline.py` → 0; `…test_design_token_contrast.py` → 0; `…test_design_token_sources.py` → 0; `…test_application_build_kitchen_sink.py` → 0; `…test_content_identifiers.py` → 0; `…test_browser_view_framework.py` → 0; `npm test -- tests/quality/test_node_test_selection.py` → 0. The first five and the framework/identifier tests were run again after the last code commit → 0.

Not run: the full `npm test` (the handoff and the method leave it to CI on the request); `tests/quality/test_quality_invariants.py` as a whole (ESLint and Prettier were run on the changed files instead; no Python or Bash file changed, so Ruff, ShellCheck and shfmt have nothing new to read); `tests/quality/test_test_gate.py` (`focused-test-execution`: the change touches no part of the gate). No command ran longer than 15 minutes.

## Own-work check

Requirement most likely missed: "under each discovered item a line of where it comes from" (To do 3) — an item of the data with no way the code recognises would show none; and the acceptance criterion that no hand-written description gives a number or an origin. Probe (a one-time script over the built data, removed with the working copies): every item's `itemOrigins` non-empty, and no description holding a digit or the name of another item as its origin. Result: `{"items":28,"noOrigin":[],"digits":[],…}`; the names it found in descriptions are each thing's own name (mech, kamień, sznur, opatrunek, grzyb, pochodnia, zioło) and „Ziołowy okład” of the poultice, whose own name is „okład z ziół” — no description names another thing it is made from. Mental mutation of the code: an origin line written once (caught by the recipe-changed case), a resource read from its item row (caught), a description under an action field missing (caught by the "every action is described" assertion), `!== OFF` turned into a loose comparison (caught by the crafted-values table), a switch that commits the rule (caught by "no rule changed and no window closed").

## The four questions carried to the cycle (choices)

1. **Where the switch „Opisy” stands and how it looks.** At the right end of the heading row of the window, before „✕”, in the window of a rule and of a rule group, in both layouts (`RuleWindowTop` in `src/browser/view/rule-window.tsx`). It is the shared button with `selected` (`aria-pressed`): on, the look of the button selected in its group (frame in `selected`, text in `text-strong`); off, the plain button. Rules followed: D-44 (every button from the shared controls), styleguide "States of shared controls" (button selected in its group), "The window of a rule and of a rule group" (window-level controls in the heading, „✕” at its right end; the phone-layout bottom bar holds the acts on the rule, „↑”, „↓” and deletion), "Everything is done by touch…" (the button holds `--touch-target-min`; measured 49 × 48 px at 360 px). Ways not taken: a checkbox — a new shared control, a new entry in D-44's list and a new set of states on the kitchen-sink page; a line of its own under the heading — one more line of height in every window; the bottom bar — it exists in the phone layout alone and holds acts that change the rule. Cost if wrong: the button moves inside `RuleWindowTop` and one styleguide paragraph changes. Since the switch is an existing kind and state of the shared button, the kitchen-sink page gets no new switch sample (To do 5 asks for one only for a new control or state); the pick cell with a description is a new state and has its sample.
2. **Wording of the origin line and of the base values.** One line per way: „Skąd: Zbierz z kafelków mapy”, „Skąd: Wytwórz (3 jagody)”, „Skąd: łup po pokonanym ataku — wilk”, „Skąd: Wytwórz — ognisko (6 patyków)”; then „Bazowo, bez wprawy i umiejętności: ” and parts joined by „ · ”. The pieces follow the price notation of D-363 (name of the action, the pieces in brackets in the form their count takes), with the plural forms the data hold. Way not taken: the task's example „z 3 jagód” — after „z” a count of 1 needs a genitive singular („z 1 kamienia”) that the data do not hold. Base-value fields taken (the data's numbers the player feels): food satiety and eating minutes, fuel minutes, a thing to light's burning minutes and warmth, healing, the backpack raise, weapon damage and blows, clothing insulation and minutes, shield reduction and blows, tool shortening (with the action and target it serves) and uses, the repair's blows, the recipe's minutes; for the campfire its burning minutes, warmth and the pieces lighting uses. Left out: the widths and bonuses of the draws, the binding mark, `keeping` and `fits` (no number felt as such), the nature energy of lighting and the minutes of making a campfire (numbers of the actions, not of the campfire's row). Decimal comma as the program editor writes it (D-57).
3. **Role and size of the description and of the origin line; a greyed cell.** Wiedza: description in `text-secondary` at body size, as the description of a branch on the same screen; origin and base values in `text-secondary` at `--font-size-detail`, as the details of a row of „Leży tu” on the card of a map. Pick cell: description in `text-secondary` at `--font-size-detail` (the size the token's source names for "buttons, descriptions"), on a line of its own under the name. Greyed cell: name in `text-disabled` as before, then the description, kept in `text-secondary` (D-42: `text-disabled` holds no contrast threshold, and the player reads the description before a pick), then the reason in `text-secondary` as before. Ways not taken: the description greyed with the cell (no contrast floor); the reason before the description (the description would move between greyed and pickable cells).
4. **Accessible name or description.** The description is the button's accessible description (`aria-describedby` to a span inside the button marked `aria-hidden`), not part of its name; the reason stays part of the name. Checked in Chromium through the accessibility tree: name „Zawsze”, description „Spełniony zawsze.”. Way not taken: the description in the name, as the reason is — every cell's name would be a sentence long and a reader of the screen would hear the whole sentence before the next cell. The `nameOf` helpers of `tests/view/rule-editor.test.mjs`, `item-verb-panel.test.mjs` and `gear-rule-panel.test.mjs` stay unchanged: those panels are drawn with no setting, and a window given no setting draws no switch and no description.

## Other choices

- A window (and a program panel) given no setting draws no switch and no description; the game always gives one (`createProgramPanelActs(store, openDescriptionsSetting(storage))` in `game-view.ts`). Way not taken: a default setting inside the panel — every existing panel test would change for no requirement. Cost if wrong: a panel built elsewhere without the setting shows no descriptions.
- The setting is one for the browser, not per account: the key `loop2-descriptions-1` holds no account; values `on` / `off`; read once when the game view is built; a write the storage refuses leaves the change for the open page. Way not taken: a key per account as the judging cache has — the task says „pamięta przeglądarka”, and the setting holds nothing of an account. Cost if wrong: a second account on the same browser shares the switch.
- Resource targets („Zbierz — Patyk”, „Tu leży mniej niż — Patyk”) get the item's description: a resource is an item (D-444). Places of the gear get none (Out of scope).
- `knowledge-facts.ts` is a module of its own so `knowledge-lines.ts` stays small.
- The data-row cases of `tests/sim/data.test.mjs` and `fox.test.mjs` compare the rows through `withoutDescription`; the cause lies in the requirement (To do 1 adds a field to every row), and the description is held by `tests/sim/descriptions.test.mjs`.
- The move of the window's top into `rule-window.tsx` (`e6013ebb`) is no WAY-365 move: `RulePanelView` was under the threshold at the base, and my own additions took it to 202 lines; way not taken: a shorter inline form of the switch, which would have kept the function at the edge.
- The written descriptions stand in the data files; they say what a thing is and does from the decisions (D-25 explore, D-375 wander, D-26 walking, D-66 a missed gathering, D-197 Obchód, D-484 Wyrzuć, D-146 Podmuch, `conditionHolds` in `src/browser/sim/program.ts` for the conditions).

## Foundation entries (foundation step)

- **D-486 (new, section "Rule panel and the signs of a rule") — `the cycle's`** (row 2, with a pair of examples the cycle added for the phone layout and touch). EN: the windows of a rule and of a rule group hold the switch „Opisy”, one setting, on by default and kept by the browser, which puts each pick cell's data description under its name. PL: okno reguły i okno grupy mają przełącznik „Opisy”, jedno ustawienie, domyślnie włączone i zapamiętane w przeglądarce, który stawia pod nazwą każdej komórki wyboru jej opis z danych. *Rejected* from answer 1's *Not chosen* a) and b). The added pair, word for word:
  - complies: at a page area 360 px wide with touch, a tap on „Opisy” taking the descriptions out of the cells of the open pick and a second tap bringing them back, each description standing under the name of its cell before any pick and breaking in its cell
  - violates: a description that stands only under the pointer or only after a pick; the switch drawn in the computer layout alone; a tap on „Opisy” that picks a cell or moves the window to another field
- **D-487 (new, section "Discovery and the Understanding") — `the cycle's`** (row 3, its second paragraph row 4, with a pair of examples the cycle added for the words of a description, which no test reads; the first sentence also places the description in each row, as To do 1 gives). EN: a hand-written description is one short sentence of what a thing is and what it is for, with no number or origin another field holds, and where an item comes from is computed from the data, naming undiscovered things too without changing the Understanding. PL: ręczny opis to jedno krótkie zdanie o tym, czym rzecz jest i do czego służy, bez liczb i pochodzenia z innych pól, a skąd się bierze przedmiot, gra wylicza z danych, nazywając też rzeczy nieodkryte, bez zmiany Zrozumienia. *Rejected*: the origin written by hand in the description (the alternative answer 3's question and source weigh). The added pair, word for word:
  - complies: the dried berry described as a filling snack for a longer trip, while the line „Skąd: Wytwórz (3 jagody)” comes from its recipe
  - violates: a description of the dried berry saying that it is made of three berries or how much satiety it gives
- **D-416 (changed) — `the cycle's`** (row 1, plus the base values of To do 3a, which no row carries). A new paragraph of two sentences, the Verification's tests and phone-layout pair extended, a sentence of *Rationale* and one *Rejected* way (the description shown only after a click, from answer 2's source). EN: the screen Wiedza shows under each thing its description and under an item and the campfire where it comes from and its base values. PL: ekran Wiedza pokazuje pod nazwą każdej rzeczy jej opis, a pod przedmiotem i ogniskiem skąd się go bierze i jego wartości bazowe. Added to the pair, word for word: complies "the description of a thing and its lines of where it comes from and of its base values breaking between their words in the column of the thing, in both layouts"; violates "the description of a thing hidden in the phone layout or crossing the column of its thing".
- **D-444 (changed) — `row 5`.** The description joins the list of an item's words, and the sentence "A thing's description is one of its words, so an item that is a resource takes its description from its resource row, as it takes its name and its icon." *Verification* names the test; *Rejected* gains answer 8's *Not chosen* a). EN: a description is one of a thing's words, so a resource's item takes it from the resource row. PL: opis jest jednym ze słów rzeczy, więc przedmiot będący zasobem bierze go z wiersza zasobu.
- **Invariant `descriptions-setting-reading` (new) — `the cycle's`.** Derives from D-486; Method test; Part browser-view. EN: the stored setting reads off only for the value written for off, everything else reads on, and nothing of the storage throws out. PL: ustawienie z pamięci przeglądarki jest wyłączone tylko przy wartości zapisanej dla „wyłączone”, każda inna wartość i odmowa pamięci dają „włączone”, a nic z pamięci nie rzuca wyjątku.
- **Part map `browser-view` (changed) — `the cycle's`** (named by the handoff): its sentence lists the setting among what it keeps in lasting storage, and *Trust boundary* gains `src/browser/view/descriptions-setting.ts`.
- **Styleguide** (`guidelines/styleguide-browser-view.md`): route — the cycle's author writes the file as `product-guidelines/styleguide/template.md` "Writing the file" gives, the meanings from the task's settlements and the decisions above, no value written (the method `maintain-styleguide` itself runs only in a refinement). Rules changed: "States of shared controls" (the description in a pick cell; *Decision* + D-486, D-42), "The kitchen-sink page" (the pick cell with a description; + D-486), "The screen Wiedza" (description, origin lines, base values; + D-487, D-363), "The window of a rule and of a rule group" (the switch; + D-486). These are rules of the look the cycle wrote, for the human at the merge.
- **Testing guidelines** (`guidelines/testing.md`, rule "Trust boundaries"): *Decision* + D-486, *Invariant* + `descriptions-setting-reading`, and a row of the table for `src/browser/view/descriptions-setting.ts` naming its cases — a rule the cycle wrote, for the human at the merge.

## Walk through the running product

The change alters what the player sees (Wiedza, the window of a rule). Checked with `npm run local` (address `https://127.0.0.1:58332`), Playwright CLI 0.1.22 in Chromium, a made-up account `agent@example.test`, and a composed state whose Understanding holds every thing of the data (built with the simulation's own functions and checked with `loadSavedGame` before the send).

| Case | By what | Verdict |
|---|---|---|
| Wiedza at 1280 × 720: under each of 58 things its description; patyk, suszona jagoda, ognisko, skóra wilka, toporek and nosidło with their origin and base-value lines; wilk and the actions with the description alone; description `rgb(159,159,169)` 13 px, facts the same colour at 12 px, name `rgb(212,212,216)` | reading of the page in the browser | pass |
| Window of a new rule on Programy at 1280 × 720: „Opisy” before „✕”, pressed with nothing stored; 26 action cells, each with a description, greyed „Obchód” showing description then reason | reading of the page | pass |
| Accessible name and description of a cell | Chromium accessibility tree: name „Zawsze”, description „Spełniony zawsze.”, one button of that exact name | pass |
| „Opisy” clicked: off, no description in the cells, the field „Czynność” still open, the rule's row unchanged, `localStorage` `loop2-descriptions-1` = `off`; after a reload and a new window the switch off and no description | reading of the page and of the storage | pass |
| The window of the group follows the same setting (off), and turning it on there brings the descriptions back | reading of the page | pass |
| Wiedza at 360 × 740 with touch: no scroll to the side, no text over its box, no control under 48 px | measurement of the skill | pass |
| Screen of a map run at 360 × 740 with touch: a tap on a rule's row opens the window with the note of the copy, „Opisy” before „✕” (49 × 48 px), 26 described action cells; a tap on „Opisy” turns it off with the field „Czynność” still open, the rule unchanged and „Passa 3/480” unchanged | taps through `page.tap`, reading of the page | pass |
| side observation | measurement on the screen of a map run at 360 px | see below |

What I did not check: Firefox and Edge, Chrome on a real Android phone (outside this start, D-396); the window of a rule on the screen of a map run at 1280 × 720 (the panel and the setting are the ones of Programy, checked there); the keyboard path through the switch (no key handler was added; it is a native button). Side observation outside the task: at 360 px the measurement lists `div.world-area` content 330 > box 318, `div.scene` 339 > 336, `div.scene-sheet` and an `img` of the scene spanning 287..543 on the screen of a map run — the scene's picture, which the skill calls a sign rather than a verdict; nothing of this change touches the scene. A part of a base-value line such as „+25 %” may break between the number and „%” in a narrow column (seen in the phone screenshot); within the styleguide's rule (no text crosses its frame), named for the review.

Screenshots shown to the human (place settled by D-418/D-419, branch `loop2/opisy-czynnosci-i-przedmiotow`, commit `47f35d9451bda4662188464c5e981f218dc22e74`):

- ![Wiedza w układzie komputera: opisy pod nazwami czynności](https://github.com/mariusznazar/screenshots/blob/47f35d9451bda4662188464c5e981f218dc22e74/loop2/opisy-czynnosci-i-przedmiotow/wiedza-komputer.png?raw=true)
- ![Okno reguły w układzie komputera z przełącznikiem „Opisy” i opisami w komórkach czynności](https://github.com/mariusznazar/screenshots/blob/47f35d9451bda4662188464c5e981f218dc22e74/loop2/opisy-czynnosci-i-przedmiotow/okno-komputer-opisy.png?raw=true)
- ![Wiedza w układzie telefonu: przedmioty z opisem, linią „Skąd” i wartościami bazowymi](https://github.com/mariusznazar/screenshots/blob/47f35d9451bda4662188464c5e981f218dc22e74/loop2/opisy-czynnosci-i-przedmiotow/wiedza-telefon.png?raw=true)
- ![Okno reguły kopii w układzie telefonu z przełącznikiem „Opisy” i opisami w komórkach](https://github.com/mariusznazar/screenshots/blob/47f35d9451bda4662188464c5e981f218dc22e74/loop2/opisy-czynnosci-i-przedmiotow/okno-telefon-opisy.png?raw=true)

The console of the page held one line, `Failed to load resource … 401 (Unauthorized) … /api/account`, the ordinary answer before signing in (skill "Read the console").

## Reaches beyond the handoff

- `.the-way/elements/invariants/skill/SKILL.md` with `decide_entry.md`, `draft.md`, `write.md` and `template.md`, and the new invariant `descriptions-setting-reading` in `foundations/invariants.md`: the rule "Trust boundaries" of `guidelines/testing.md` gives each trust boundary of the map a refusal invariant with a permanent test seen failing once, so adding the file to the map's *Trust boundary* needs one.
- `guidelines/testing.md`, rule "Trust boundaries" (*Decision*, *Invariant*, a row of its table), for the same reason; `.the-way/product-guidelines/template.md`, `styleguide/template.md` and the "Trust boundaries" item of `testing/template.md` for the route of the guideline edits.
- Binding sentences of D-23, D-25, D-26, D-58, D-59, D-175, D-177, D-192, D-197, D-375, D-380, D-387, D-443 (through `decision_index.py`), and `conditionHolds` in `src/browser/sim/program.ts`, to write descriptions and base values that agree with the game.
- `.claude/skills/loop2-play/SKILL.md` whole, and `.claude/skills/loop2-play/compose-state.mjs`, for the walk.

## Working copies

- `.runs/author/` of the worktree (decision indexes, logs, a line counter, the data-insertion scripts, the composer of the game state, the own-work probe, the broken-and-restored copy of `descriptions-setting.ts`): removed before return.
- `.runs/screenshots/` (clone of `github.com/mariusznazar/screenshots`): removed after the push.
- `.playwright-cli/` (state document, phone measurement, screenshots written by the tool): removed; the browser session was closed and the local start stopped (`npm run local:stop` → "Local starts stopped: 1").
- The database `npm run local` made under `.runs/local-start/` is the product's own tool's and stays until the next start, as the skill gives.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' ':!.runs' | xargs -0 rg -U -n -l` for: the list of an item's words (`plural\s+forms\s+of\s+its\s+name,\s+its\s+icon\s+and`) — none left after D-444's edit; `lasting\s+storage` and `localStorage` — `foundations/part_map.md` changed; `foundations/decisions.md` D-441 and D-211 state what the judgings and the unsaved state are, not a list of all the view keeps, left; `tests/view/uncaught-failure.test.mjs:496` and the judging-cache tests speak of the judgings only, left; `one\s+reach\s+of\s+the\s+browser` — the comment of `src/browser/view/game-view.ts` changed (one reach, two memories); `tests/view/judging-cache-page.test.mjs:2` still true (the page reaches the storage once), left; `words\s+from\s+its\s+resource\s+row` — D-444 and the new test; `stands\s+with\s+its\s+icon\s+from\s+the\s+game` — D-416's unchanged sentence, quoted by tests, still true; `ikona\s+z\s+danych\s+gry\s+i\s+nazwa` — the styleguide's Wiedza rule, which gained the description bullet; what a pick cell holds — the styleguide rule "States of shared controls", the comment of `react-pick-cell.tsx` and the comment of `.pick-cell-description` in `styles.css` changed; the kitchen-sink rule's list of samples changed. No place outside the change was left saying the old thing.

## Unread material

- Decisions the handoff names as "read whole": read whole D-416 and D-444 (and D-484, D-363's *Verification*/*Rationale*/*Rejected*, D-312's end, which stand beside the new entries); D-18, D-306, D-288, D-289, D-293, D-328, D-44, D-396, D-121 and D-131 read only as their binding sentences in the index (`decision_index.py`), not their fields, *Rationale* or *Rejected*.
- The sections of the decision log the handoff names: their decisions read as the index lists them (binding sentences and *Scope*) and the headings outside them run through; no other entry opened whole.
- Invariants the handoff names: read whole `content-identifiers` and `judging-cache-reading`; `browser-view-framework`, `browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources`, `application-build-kitchen-sink`, `node-test-selection`, `focused-test-execution`, `eslint-source-rules`, `prettier-source-format` not read as entries (their tests or tools were run).
- Glossary terms (Understanding, program rule, rule group, streak, beaten attack, completion): not read.
- `guidelines/styleguide-browser-view.md`: read whole up to the rule "Hints of the tutorial" and the sections "Examples" and "Where in code"; the rules from "The scene of a map run" to "The list of accounts" read by headings and a search for the words of this change only.
- `guidelines/testing.md`: read whole but the very long rows of the trust-boundary table, of which the row of `judging-cache.ts` was read whole and the others in their first 600 characters.
- `guidelines/coding-simulation-module.md`: not read (no module of the simulation outside the data was added, as the handoff allows).

## Searches not found or unclear

- The handoff names the part map's trust-boundary list as the one place the new file enters, while the rule "Trust boundaries" of `guidelines/testing.md` requires a refusal invariant with a permanent test and a row of its table for every trust boundary of the map; the handoff names no invariant. I wrote both (`descriptions-setting-reading` and the row), marked as the cycle's.
- The task does not say whether the setting „Opisy” is kept per account or per browser („pamięta przeglądarka”); I kept one for the browser.
- `foundation_step.md` makes an entry `the cycle's` when the writer adds a pair of examples its row does not give; D-486 and D-487 each carry such a pair (the phone layout, the words of a description, which no test reads), so the two rows' entries go before the human as the cycle's.
