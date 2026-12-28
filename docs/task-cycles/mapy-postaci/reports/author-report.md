# Report of the one author: mapy-postaci

## Status

done with concerns. The concerns:

- The tests of the change were written after the code, so no new test has a failing run from before its code. The only failing runs seen are those listed under "Checks".
- Two new decisions (D-1014, D-1015) take rows whose column "Goes to" names D-331 and D-329, because those decisions cannot hold them within 600 words.
- D-280 and D-330, which the task names under "Decisions in play", are not edited: D-1015 names them as `narrows`, and D-329 is not edited either.

## Commits and files

Commit: `d22d69e56` feat: :sparkles: show on the screen of the maps what one character completed (base `ed1ecbd5`).

| File | Added | Removed |
|---|---|---|
| foundations/decisions.md | 66 | 5 |
| foundations/invariants.md | 2 | 2 |
| guidelines/styleguide-browser-view.md | 6 | 4 |
| src/browser/character-portrait.css | 23 | 3 |
| src/browser/kitchen-sink/control-samples.tsx | 9 | 0 |
| src/browser/maps-screen.css | 84 | 2 |
| src/browser/tokens.css | 6 | 0 |
| src/browser/view/card-pick.ts (new) | 49 | 0 |
| src/browser/view/catalog-lines.ts | 39 | 5 |
| src/browser/view/character-portrait.tsx | 6 | 5 |
| src/browser/view/controls/react-button.tsx | 9 | 1 |
| src/browser/view/map-catalog.tsx | 44 | 9 |
| src/browser/view/maps-screen.tsx | 23 | 8 |
| src/browser/view/maps-who.tsx (new) | 51 | 0 |
| src/browser/view/region-strips.tsx | 31 | 7 |
| src/browser/view/strip-lines.ts | 49 | 13 |
| src/browser/view/viewer-lines.ts (new) | 34 | 0 |
| tests/invariants/test_design_token_contrast.py | 8 | 3 |
| tests/view/maps-who.test.mjs (new) | 250 | 0 |
| tests/view/shared-controls.test.mjs | 18 | 0 |

## Checks

Tests ran with `--test-concurrency=2`; batches went through the shared queue (`heavy.py`). No check ran longer than 15 minutes.

| Command | Exit |
|---|---|
| `npm ci` (queue) | 0 |
| `npm run build` | 0 |
| `npm run typecheck` | 0 |
| `npx eslint src tests` (first run failed with 1 error, an unused import in `map-catalog.tsx`; fixed; later runs) | 0 |
| `npx prettier --check src tests` | 0 |
| `node --test --test-concurrency=2 "tests/view/*.test.mjs"` (all view tests) | 0 |
| `node --test --test-concurrency=2 tests/browser/screen-layout.test.mjs tests/browser/screen-acts.test.mjs` (34 of 34) | 0 |
| `python -B -m unittest discover -s tests/invariants -p test_<name>.py` for design_token_contrast, design_token_sources, browser_view_token_values, browser_view_focus_outline, browser_view_framework, cross_part_imports, application_build_kitchen_sink | 0 each |
| the same under `tests/quality` for function_and_file_size, quality_invariants, styleguide_length, guideline_tables, source_tool_scope | 0 each |
| `python -B .the-way/elements/common/foundation_check.py` (first run: 2 errors, a `decision:` quotation in no binding sentence of D-44, and D-1015 held by nothing while the new test file was untracked; final run) | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors |

Failing runs while the tests were written:

- `node --test ... tests/view/maps-who.test.mjs`: 5 passed, 1 failed (the never-solvable case). The faults were in the test (field `rows`, not `maps`; the map was not open in the composed state).
- The first run of the maps test files: 354 of 357. Two cases of `strip-lines.test.mjs` failed because every circle got a new field `practice`; the field is now set on the circle of a map somebody else solved alone, and both pass unchanged.

Not run: `npm test` (the handoff forbids the full gate locally; CI on the request runs it), the simulation tests (no file of the simulation changed) and the other invariant and quality tests.

## Own-work check

| Requirement (task "To do") | Check | Result |
|---|---|---|
| 1 switch: order, pictures, from the second character, wraps, any character | maps-who test, walk | holds |
| 1 „Cała drużyna” at entry, pick lasts under tabs and after „← Mapy” | test, walk | holds |
| 2 „Cała drużyna” as before | existing view tests unchanged and passing, walk | holds |
| 3 marks, amber words, none at a never-solvable map, reader's words, order | test, walk | holds |
| 4 counters | test, walk | holds |
| 5 opening place, every change repositions, then stays | `stripLines` test, walk | holds |
| 6 card | test, walk | holds |

The styleguide's states: the button selected in its group with a picture has its sample on the kitchen-sink page in each state.

## Walk

The change alters what the player sees. Windows 11, Chromium headless through `playwright-cli` 0.1.22, `npm run local` at `https://127.0.0.1:57555`, a made-up account at `example.test`, a composed state: Kuba (craftsman, in an earning loop), Ola (craftsman), Iskra (mage), six solved maps with different completions. Computer layout 1280 x 720, phone layout 360 x 740 with touch.

| Case | By what | Verdict |
|---|---|---|
| switch with three characters, „Cała drużyna” selected, pictures 28 px | DOM, screenshot | pass |
| picking Kuba, Ola, Iskra: circles, „da wprawę”, counters, strip openings | DOM | pass |
| mage: no „da wprawę” at „Las — polana”; present at others | DOM, lists | pass |
| „Postęp” and „Co daje” marks, colours, header „Iskra: 1 z 18 poznanych” | DOM, screenshot | pass |
| search dims a dashed circle and keeps the dash | computed styles | pass |
| strip stays where scrolled after „← Mapy”, with the team and with a character | scrollLeft read after the smooth scroll ended | pass |
| card: Kuba in a loop picks Ola; Ola picks Ola; change in card to Iskra leaves the switch; next map Ola; team pick kept apart | DOM | pass |
| entering Mapy from Siedziba starts at „Cała drużyna” | DOM | pass |
| phone: switch wraps, buttons 48 px high, counters „Kuba: 2 z 19”, `phone-measure.js` on „Krainy” and „Postęp” (no side scroll, no text over a frame, no touch area under 48 px) | measure, screenshot | pass |
| phone: a 60-character name with no space in a switch button and a region counter | DOM text replaced, page width 360 | pass |
| „da wprawę” under a two-line name on a lower circle stays inside the strip | measured with the words added to every circle | pass, 1 px to spare |
| side observation | — | the counter „jeszcze {n} →” lies over „da wprawę” (as over names today) of a circle at the right faded edge; a tutorial step over the screen takes every click until „Pomiń” or „Dalej”, as before |

What I did not check: a character in the manual map run picked in the switch (the earning loop was walked); a map solved by a character no longer in the team (the code treats it as any map the picked one has not completed; no test sets it up); a team of one in the browser (test only); the card in the phone layout (its layout is unchanged).

Screenshots, pushed to the public screenshots repository as D-418 gives (made-up account only):

![computer layout, Kuba picked](https://github.com/mariusznazar/screenshots/blob/e1124426221921960a6ae4b06066c7c65c3a7813/loop2/mapy-postaci/desk-kuba.png?raw=true)
![computer layout, the list „Postęp” with the mage picked](https://github.com/mariusznazar/screenshots/blob/e1124426221921960a6ae4b06066c7c65c3a7813/loop2/mapy-postaci/desk-postep.png?raw=true)
![phone layout, Kuba picked](https://github.com/mariusznazar/screenshots/blob/e1124426221921960a6ae4b06066c7c65c3a7813/loop2/mapy-postaci/phone-kuba.png?raw=true)

## Reaches beyond the dispatch

- Read the mockup `mapy-przejscia-postaci-warianty-ab.html` in the author's vault (its first part) and `mock.css` and the head of `mock-who.tsx` under `.runs/mapy-postaci/` of the main checkout, read only, for the grey of the „✓” and the sizes of the words and of the switch's pictures.
- Changed the invariant `design-token-contrast` and its test: the grey „✓” of a circle dimmed by the search is a third role mixed with `panel` (5.37:1 at the share 0.8). The task names no invariant.
- Pushed branch `loop2/mapy-postaci` with three screenshots to the screenshots repository.

## Working copies

- `.runs/author/` (edit scripts, composed state, test logs, clone of the screenshots repository): removed.
- `.playwright-cli/` in the worktree's root (the browser tool's files and screenshots): removed.
- `/tmp/edit.py`, a helper of the edit scripts: written first in the system's temporary directory, against the handoff's rule, copied into `.runs/author/` and removed from `/tmp` in the same command.
- The browser is closed and the local start stopped. `.runs/local-start/` (the start's database) and `.runs/quality-venv/` stay, as the skill and the gate give.

## Other places that state what changed

Searched tracked files outside `.the-way` and `foundations` for: „three sizes”, „three places”, „first character that can/takes”, „pierwsza postać”, „strip opens”, „opens a strip”, „pas krainy otwiera”, „solved or waiting”, „„Rozwiązana” albo”, „tile of a character”, „pick lives”, „counter of its solved”, „picture of the tile”; in `foundations` for „three sizes”, „scrolled to the first map”, „state circle”, „on its card on Siedziba and”; README for the maps screen.

Changed: the head comments of `maps-screen.tsx`, `map-catalog.tsx`, `region-strips.tsx`, `strip-lines.ts`, `maps-screen.css`, `character-portrait.tsx` and `character-portrait.css`; in the styleguide's section "The screen Mapy" the decision list, the file line, the counter rule, the reader's words and two new rules (the switch, the focus); D-134 and D-272.

Named only: `maps-screen.css:1177` („A solved or waiting circle is a link”), still true; D-446 („in both places”, the pictures of Siedziba and the header card), about the screen Postać alone; D-550 („show a figure and what it wears from the same picture files”), still true; D-04, which lists what the view draws the game from and names no choice of a screen (the tab, the typed text), so the switch's pick is left as they are; README line 105, still true.

No code was taken over, so no repeat.

## Unread material

The mockup HTML was read in part (about the first 9 KB); `tests/quality` and the other view tests were run, not read. The styleguide was read in its parts that bear on the change and the section "The screen Mapy", not every line.

## Searches not found or unclear

- The `decision:` lines and the test descriptions of D-280 and D-329 make any edit of their binding sentences a rewrite of their *Verification*; this weighed in the choice of `narrows`.
- A tutorial step swallowed the first clicks of the walk with no sign in the tool's answer; `loop2-play` names „Pomiń samouczek” for the map run only.

## Foundation entries

### D-1013 — the cycle's (row 1, plus „any character can be picked” from "To do" 1 and a pair of examples)

- EN: From the second character the player picks over the tabs the whole team or one character, any of them, and every tab then tells what it completed from what only somebody else did.
- PL: Od drugiej postaci gracz wybiera nad zawartością zakładek całą drużynę albo dowolną jedną postać, a wszystkie zakładki pokazują, co przeszła ona, a co tylko ktoś inny.
- Added pair: „complies: the button of a character in an earning loop picked as any other, its maps marked” / „violates: the button of a character in an earning loop dimmed and taking no click, as its tile in the card does”.

### D-1014 — the cycle's (rows 2, 4, 5 and the marks of the lists; split off D-331 by the word limit)

- EN: A map only somebody else solved has a dashed green circle with a grey „✓” (on lists „○”) and „da wprawę”, save where the picked character can never solve it, and a strip opens at the first map the character can still do, anew at each change of the pick.
- PL: Mapa rozwiązana tylko przez kogoś innego ma przerywane zielone kółko z szarym „✓” (na listach „○”) i napis „da wprawę”, chyba że wybrana postać nigdy jej nie rozwiąże, a pas otwiera się na pierwszej mapie, którą postać może jeszcze przejść, od nowa przy każdej zmianie wyboru.
- Added pair: „complies: at a map only another character solved, a dashed frame in `positive`, a „✓” in `text-secondary` and „da wprawę” in `accent`” / „violates: that circle framed in `accent` as a waiting one; „da wprawę” in light text”.

### D-1015 — the cycle's (row 6; split off D-329 by the word limit; narrows D-280, D-329, D-330)

- EN: With a character picked over the maps, each opening of a map page picks it in the card, or the first that can be sent, and a change in the card lasts only on that page.
- PL: Przy postaci wybranej nad mapami każde otwarcie strony mapy zaznacza ją w karcie albo pierwszą, którą można wysłać, a zmiana w karcie trwa tylko na tej stronie.

### D-325 — the cycle's (rows 3 and 7, plus the sentence on the counters that stay the team's, from "To do" 4)

- EN: With a character picked, the counters of a region and of „Postęp” count its completions and name it, and the screen opens with „Cała drużyna”.
- PL: Po wybraniu postaci liczniki krainy i „Postępu” liczą jej przejścia i mówią, czyje są, a ekran zaczyna od „Cała drużyna”.
- *Rejected* gained the way of question 4 and „unknown” for row 7.

### D-134 — the cycle's

- EN: With a character picked, a map somebody else solved is marked as D-1014 gives, not as the team's solved map.
- PL: Po wybraniu postaci mapa rozwiązana przez kogoś innego ma znak z D-1014, a nie znak mapy rozwiązanej przez drużynę.

### D-272 — the cycle's

- EN: A character's picture may stand on its button in the switch, and „da wprawę” is a short label on the strip, in `accent`.
- PL: Obrazek postaci może stać na jej przycisku w przełączniku, a „da wprawę” to krótki napis na pasie, w kolorze `accent`.

### Invariant design-token-contrast — the cycle's

- EN: `text-secondary`, mixed with `panel` at the share of the dimmed circle, keeps 4.5:1 too.
- PL: `text-secondary` zmieszany z `panel` w udziale przygaszonego kółka też trzyma 4,5:1.

## Choices

| Choice | Rejected way | Cost if wrong |
|---|---|---|
| D-1015 and D-1014 as new decisions with `narrows` | cut down D-329 and D-331 to fit, or edit D-280 and D-330 | a reader of D-280, D-329, D-330 or D-331 alone does not see the exception there |
| the switch built of the shared button with a new `picture` part | the pick cell, or a control of its own | a later button with a picture reuses a part made for one place |
| a portrait size `switch` of 28 px with five tokens from the mockup | the tile's 40 px picture | five tokens more |
| changing the pick clears every strip's place and remounts the strips | keep a place for each character | none beyond question 9's weak point |
| the card's pick in its own hook `card-pick.ts` | in `maps-screen.tsx` | none known |
| „✓” of the dashed circle in `text-secondary`, as the mockup draws | `positive` | a repaint of one rule |
| the words stand beside the name inside the row's name in the lists | a line of their own | a long name wraps sooner |
| a pick of a character who leaves the team falls back to „Cała drużyna” | — | none known |
| changed invariant test: `text-secondary` added to the dimmed roles and to the roles of its control case | leave the invariant at two roles | a later darker grey would pass unchecked |

## Problems

- The first try of `foundation_check.py` reported D-1015 as held by nothing while the new test file was not yet known to git (`git add -N` fixed it).
- In the walk, a `scrollLeft` set from a script read back its old value at once, because the strip scrolls smoothly; read after 800 ms it held, so it is no defect.
