# Slice 20 — The strip and the page of the journey on Mapy

**Status:** done with concerns

Concerns: (1) the page of a journey does not take over the character picked in the switch of the screen Mapy (choice 2); (2) nothing of the look was seen: no browser, no screenshot.

## Commits

- `4e01572509d37b4b5c1ad66dd61a8cc629a573c9` — feat: :sparkles: send a character on a journey from Mapy (branch `task/pierwsza-podroz-s20`, base `417c7dfca`). Not pushed, not merged.

## Files (added / removed lines)

In *Change*:
- `src/browser/view/journey-strip.tsx` 82 / 0 (new)
- `src/browser/view/journey-page.tsx` 132 / 0 (new)
- `src/browser/view/journey-card.tsx` 164 / 0 (new)
- `src/browser/view/journey-page-entry.ts` 61 / 5
- `src/browser/view/maps-screen.tsx` 9 / 1
- `src/browser/view/send-card.tsx` 91 / 35
- `src/browser/journey-strip.css` 70 / 0
- `src/browser/journey-page.css` 33 / 0
- `tests/view/journey-strip.test.mjs` 129 / 0 (new)
- `tests/view/journey-page.test.mjs` 230 / 0 (new)

Outside *Change* (adaptations):
- `src/browser/view/game-view.ts` 1 / 1 — the entry of the page needs the store.
- `src/browser/view/map-catalog.tsx` 13 / 7 — a slot `overRegions`, since the tab „Krainy” is drawn there.
- `src/browser/sim/data/lands.ts` 5 / 0 — field `gives`, the words of each land.
- `src/browser/view/trip-lines.ts` 4 / 2 — `entersLine` takes `TripLimits`, so a journey (no map) can use it.
- `src/browser/view/waiting-lines.ts` 29 / 4 — `journeyMissingSentence`, sharing the count and the sentence with the map's.

## Checks

Memory free before runs: 15.7 GB and 17.1 GB. `LOOP2_INVARIANT_PROCESSES=2`.

Failing runs of the tests written first:
- `npm test -- tests/view/journey-strip.test.mjs` — exit 1, 3 of 4 failed on assertions. The case "no strip before" passed, so it was broken on purpose later (guard `journeysOpen` removed): exit 1, that case failed with `expected null, got <section class="journey-strip">`; code restored.
- `npm test -- tests/view/journey-page.test.mjs` — exit 1, 7 of 7 failed on assertions.

On the way:
- both files — exit 1, build error TS2459 (`rowProgram` imported from `sim/game.js`); import fixed.
- `journey-page` — exit 1, 6 of 7: my expected tile line „Podróż: Las” lacked the resurrections that every tile line holds (D-217); the literal was corrected to „Podróż: Las · wskrzeszenia 3 z 3”.
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 5 quotations in my `decision:` lines did not begin a sentence; fixed.

Final, all exit 0:
- the five *Checks*: `journey-strip` (4/4), `journey-page` (7/7), `maps-screen` (5/5), `map-catalog` (16/16), `send-card` (64/64).
- more test files by name: `send-card-waiting`, `unusable-rules-card`, `journey-address`, `journey-elsewhere`, `journey-program`, `shared-controls`, `maps-who`, `maps-record`, `journey-terrain`, `over-screen`, `region-strips`, `region-strip-layer`, `menu-bar-look`, `page-reset-scope`, `tutorial-step`, `run-controls-look` (all `tests/view/`), `tests/sim/journey-opening`, `tests/sim/land-bounds`, `tests/sim/content-identifiers`. This is wider than WAY-441 asks of an executor with *Checks*.
- `npx eslint` and `npx prettier --check` on the changed files; `node tests/quality/eslint-size-rules.mjs` (0 over a threshold).
- `tests/invariants/`: `design_token_sources`, `design_token_contrast`, `browser_view_token_values`, `browser_view_framework`, `browser_view_focus_outline`, `cross_part_imports`, `simulation_isolation`, `simulation_type_check`, run one by one with `python -B -m unittest`.
- `foundation_check.py` (0 errors), `instruction-files/check_instructions.py`.

The size script of `tests/quality` and the invariant tests ran directly, not through the shared queue `heavy.py`.

Not run: whole `npm test`, whole `tests/sim` or `tests/view`, the test files of `tests/quality` (left to CI, as the handoff gives). No command ran longer than 15 minutes. No long measurement left.

## Own-work check

Requirement most likely unmet: "In the phone layout the card stands first". It is a stylesheet order that no test of the slice holds. A one-off probe built the page on jsdom, loaded the game's stylesheets and looked for rules with `order` that match the column of the card: exactly one, `.journey-page .map-page-side { order: -1 }` under `(width < 1280px)`; `node --test` exit 0. The order as painted was not seen.

## Walk and screenshot

The change alters what the player sees. The walk of To do 2 and To do 3 in the running game (strip before and after the journeys open, during and after a journey; page at computer and phone width; setting off; labels readable on the pictures; nothing scrolling sideways at 360 px) is left to Slice 25, as the plan gives. Screenshot unchecked: the handoff allows no browser.

## Reach beyond the dispatch

- `foundations/decisions.md`: D-425 (size thresholds, `send-card.tsx` grows), D-1022 (place of „Brakuje do kompletu”), D-1472 in part (seen beside D-1470).
- Code: `tokens.css`, `styles.css`, `maps-screen.css`, `map-catalog.tsx`, `region-strips.tsx`, `send-lines.ts`, `card-pick.ts`, `trip-lines.ts`, `waiting-lines.ts`, `screen-address.ts`, `journey-entry.ts`, `game-view.ts`, `sim/data/lands.ts`, `sim/journey.ts`, `sim/trip.ts`, `sim/character.ts`, test fixtures and helpers, `tests/sim/content-identifiers.test.mjs` — to build from what exists.
- `a note in the author's private notes` and `git.md`, which the user's instructions require.

## Working copies

`.runs\slice-20\.runs\executor-20\` held edit scripts, test logs, a kept copy of `journey-strip.tsx` for the deliberate break and the probe. Removed.

## Choices

1. „Brakuje do kompletu: …” stands where „Wejdzie: …” stood, above the button, as the words of To do 3 give. Rejected: under the button, as on the card of a map (D-1022). Cost if wrong: move one paragraph.
2. The page of a journey picks the first character that takes a pick (`useCardPick(state, null, null)`). The character picked in the switch of the screen Mapy is not carried over: the page is its own screen with its own root, as its address was registered. Rejected: carrying the switch's pick across the two screens (state shared by two entries). It can be read against „reszta zachowuje się jak na karcie mapy”, since the page of a map does follow the switch. Cost if wrong: a player who picked a character over the maps finds another one picked on the page; the fix is a small shared pick.
3. The words of the lands are the field `gives` of `LANDS`. Rejected: a table keyed by land in the view, which names map identifiers (`forest`, `wasteland`) and breaks the invariant content-identifiers. Cost if wrong: move three strings.
4. The pictures of the strip are as high as the picture of the page of a map (`--map-hero-height`, 180 px; 120 px on the page in the phone layout), not as the strips of the regions (200 px). Rejected: a new token. Cost if wrong: one CSS line.
5. The card and the page reuse the classes of the card and page of a map (`.card.send-card`, `.send-card-*`, `.map-page-*`, `.maps-back`, `.maps-phone-bar`) and the tiles and list „Program” are now exported parts of `send-card.tsx`. Rejected: own classes copying the look.
6. In the phone layout the card is set first by CSS `order`; the order of the document (keyboard, reader) keeps „Krainy” first. Rejected: rendering by layout in TypeScript. Cost if wrong: a few lines.

## Problems observed

- The *Change* list lacked `game-view.ts`, `map-catalog.tsx`, `lands.ts`, `trip-lines.ts` and `waiting-lines.ts`, without which the Goal cannot be met.

**Other places that state what changed:** searched tracked files outside `.the-way` for "heading alone", "page of a journey shows", `headingScreen`, `journeyPage`, „Wyślij w podróż”, `journey-page`, `LandDef`; and read the passages of the entries and styleguide that speak of what changed. Changed in *Change*: the header comment of `src/browser/view/maps-screen.tsx`. Only named, all outside *Change*:
- `src/browser/view/journey-entry.ts:13` — says the page of a journey shows `headingScreen` too; it no longer does (line 4 still holds for the screen of a journey).
- `foundations/decisions.md`, D-272, *Verification* — says no test checks the pictures of the strip and of the page of a journey or their labels; `tests/view/journey-strip.test.mjs` now checks the files and the label of the strip, `journey-page.test.mjs` the count of pictures and the title's sentence.
- `foundations/decisions.md`, D-1470 and D-1471, *Verification* — say no test checks any part; the new tests hold sentences of both with `decision:` lines.
- `guidelines/styleguide-browser-view.md`, section "The screen Mapy" (line 1223) — says nothing of the strip and the page, and its line „Plik:” does not name their files.
- `src/browser/maps-screen.css` — its classes now style the page of a journey too, which the styleguide would put in a sheet of a shared part.

Repeats, only named:
- `src/browser/view/journey-card.tsx`, `JourneyPhoneBar` — repeats the markup of `MapsPhoneBar` (`src/browser/view/maps-phone-bar.tsx`, outside *Change*); it differs in having no line of unusable rules, no tutorial mark, its own text and handler.
- `src/browser/journey-strip.css`, `.journey-lands-labels` and `.journey-land-picture` — repeat the shade and picture rules of `.map-page-labels` and `.map-page-picture` (`src/browser/maps-screen.css`, outside *Change*).
- The boundary of `createJourneyPage` and the act wrapper of `journey-page-entry.ts` repeat the shape of `createMapsScreen` and `maps-entry.ts`, which a new screen copies on purpose.

**Unread material:** `plan.md` — not read beyond the section copied in the handoff; the invariant page-address-fragment — read only as its row and test lines give it; of the mock-ups, `pytanie-4a.png`, `pierwsza-podroz-1.png` and `pierwsza-podroz-3.png` viewed, the other pictures of the folder not.

**Searches not found or unclear:**
- The three descriptions of the lands („patyki i jedzenie”, „prawie nic”, „magia nie działa”) were in no data, though the plan says the lines come from the data.
- „w miejscu „Wejdzie: …”” (task, To do 3) can mean the place on the card or only "instead of it"; D-1022 puts the sentence of the map's card under the button.
- „reszta zachowuje się jak na karcie mapy” does not say whether the character picked in the switch of Mapy is picked on the page of a journey.
