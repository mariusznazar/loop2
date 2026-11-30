# Report of executor 25 — Slice 25, the blows left of the weapon in the main hand

**Status:** done with concerns (reaches beyond the slice's *Change*: four files, `src/browser/view/world-area.tsx`, `src/browser/character-screen.css`, `tests/view/world-area.test.mjs` and `tests/view/character-gear-pick.test.mjs`, see "Reaches beyond the dispatch"; one wording choice the cycle may want to look at, see "Choices").

**Base:** `8cb681ba4ecb1718e2ee4c5b72fcd6665f22301f`. **Commit:** `8c14b56f609d4a69e660cd00d2c6104624cc5f0c` on `task/kamien-i-tluk` (one commit, by path; nothing pushed; author address checked, `mariusznn@gmail.com`).

## Files changed (base..HEAD)

| File | Added | Removed |
|---|---|---|
| `src/browser/view/gear-lines.ts` | 44 | 9 |
| `src/browser/view/character-gear.tsx` | 33 | 8 |
| `src/browser/view/world-area.tsx` | 1 | 1 |
| `src/browser/character-screen.css` | 10 | 0 |
| `tests/view/gear-lines.test.mjs` | 118 | 30 |
| `tests/view/character-gear.test.mjs` | 198 | 3 |
| `tests/view/world-area.test.mjs` | 22 | 2 |
| `tests/view/character-gear-pick.test.mjs` | 2 | 2 |
| `guidelines/styleguide-browser-view.md` | 29 | 13 |

## What was done

- `gear-lines.ts`: new `wearWords(item, wear, skills)` gives „{Przedmiot} — {n} z {limit} ciosów” („Tłuk — 14 z 20 ciosów”), the item's name capitalised, `{limit}` = `blowLimit(skills, weapon)` of `sim/wear.ts`, `{n}` = limit − `lostBlows(wear, item)`; `null` for an item that is no weapon. `gearLine` now takes the character (`{ gear, wear, skills }`) and writes the words in brackets right after the piece of the main hand: `Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów), 2 × opatrunek pod ręką`. The pockets carry no count.
- `character-gear.tsx` (screen Postać): `handWear(character)` reads the words from the character's own `gear.mainHand`, `wear` and `skills`; a line `<p class="character-gear-wear">` stands right under `.character-gear-body` (before the pick) while the main hand holds a weapon; `slotLine(character, slot)` gives the main hand's weapon as `Ręka główna: Tłuk — 14 z 20 ciosów`, which is both the heading of the pick and the `aria-label` of the tile; the tile keeps its icon alone (no text on it). Nothing is written on the tile.
- `character-screen.css`: the rule of `.character-gear-wear` (margin `--space-s` above, colour `text`); no new role or token.
- `world-area.tsx`: `gearLine(run.character)` (the map run's own gear, counts and skills).
- Style guide: rules *The screen Postać* (decision list, Good, Bad, the tile's name for a reader, the pick's heading, a new bullet „Zużycie broni w ręce głównej (D-467)”) and *The body row of a map run* (decision list, Good, Bad, the line of the gear with the count in brackets) say where the count stands, in which role (`text`, as the other values) and where it does not; no new role, token value or meaning of a role.
- Tests: `gear-lines.test.mjs` (cases written first; the old cases moved to the new signature), `character-gear.test.mjs` (five new cases, two old expectations moved), `world-area.test.mjs` (the D-311 line case: the stick's expectation and a worn club from the map run's own counts), `character-gear-pick.test.mjs` (two expectations of the heading).

## Checks (command, exit code)

| Check | Exit |
|---|---|
| red, cases first, stub of `wearWords` (null) and `gearLine` unchanged: `npm test -- tests/view/gear-lines.test.mjs` | 1 — 5 failing by assertion (the stick's line, the club's line, the limit with a bound rank, the order with pockets, the words of the wear); the case „a hand with no weapon has no count” passed on the stub, as it should |
| red, cases first, `character-gear.tsx` unchanged: `npm test -- tests/view/character-gear.test.mjs` | 1 — 7 failing: the tile's name of the stick (assertion: expected „Ręka główna: Patyk — 8 z 8 ciosów”, got „Ręka główna: patyk”), the manual-run cases (children `["H3","P","DIV","P"]` expected, got three), and five new cases failing at the missing line (`null` read where the line should stand) |
| green: `npm test -- tests/view/gear-lines.test.mjs` | 0 — 12 pass, 0 fail |
| green: `npm test -- tests/view/character-gear.test.mjs` | 0 — 12 pass, 0 fail |
| `npm test -- tests/view/world-area.test.mjs` | 0 — 20 pass (before the expectation of the D-311 line case was moved: 1 failing, 19 pass — the line of the stick now carries its count) |
| `npm test -- tests/view/character-screen.test.mjs` | 0 — 18 pass |
| also run: `npm test -- tests/view/character-gear-pick.test.mjs` | 0 — 11 pass (after its two expectations of the heading moved) |
| mutation 1: `blowLimit({}, item)` in `wearWords` (skills ignored), `npm test -- tests/view/gear-lines.test.mjs` | 1 — 3 failing (the bound-rank case, the club's line, the words case); reverted |
| mutation 2: the counts of the character replaced by `{}` in `handWear`, `npm test -- tests/view/character-gear.test.mjs` | 1 — 13 failing lines; reverted (file restored from a copy before the commit) |
| `npm run typecheck` | 0 |
| `npx eslint` on the three `.ts`/`.tsx` and the four test files | 0 |
| `npx prettier --check` on the same files and `src/browser/character-screen.css` | 0 |
| also run: `python -B .the-way/elements/common/foundation_check.py` (the `decision:` quotations of the new cases) | 0 — "0 errors" |
| also run: `node tests/quality/eslint-size-rules.mjs` | none of my files listed (`character-gear.tsx` 292 lines, the test file 669) |

The full `npm test` was not run (the cycle's run). The base measure of a failing test: every test that failed after my first run (the D-311 line case of `world-area.test.mjs`, the cases of `character-gear.test.mjs` and `character-gear-pick.test.mjs` that name the stick) passed on the base; each failed only because the behaviour D-467 changes, the stick in the hand now carrying its count (and the section holding one line more), reached it; I moved those expectations (cause: the requirement, D-467) and named it here.

## Own-work check

- **Requirement most likely missed:** the count follows the data and the character's skills and is read for the right gear — not a limit written into the view, and on the screen Postać not the counts of the map run going on (task To do 7, D-467: „the count following the limit the data give when the limit changes”; „a limit written into the code of the view” violates).
- **Checks:** (a) the case with one rank of „Mocne wiązanie” (club 6 lost reads „19 z 25”, the stick of the same skills „5 z 8”) and the case that the counts follow each new reading of the state; (b) the case of an earning loop whose map run going on has worn the club to 11 while the character holds 6: the line reads the character's „14 z 20”; (c) mutation 1 (skills ignored) caught by three cases; mutation 2 caught.
- **Result:** pass; both mutations caught.

## Walkthrough (`walkthrough.md`)

The change alters what the user sees: a line and words on two screens. Checked in the running game: `npm run local` (build of this worktree), Playwright CLI 0.1.22 (Chromium), `https://127.0.0.1:61370` (since stopped), Windows 11. State: made with the functions of the built simulation by a script (`newGame`, `createCharacter`; team character „Agent” given `gear.mainHand = "club"`, `gear.pocket1 = "bandage"`, `wear.club = 6`), checked with `loadSavedGame`, sent by the page's own save request to an account made through the login card (address at `example.test`), reload. The script and the check were in `.runs/executor-25/` and are removed.

| Case | By what | Verdict |
|---|---|---|
| Postać, computer layout (page area 1280 × 720, no touch): the line „Tłuk — 14 z 20 ciosów” stands right under the tiles (section children `H3, DIV.character-gear-body, P.character-gear-wear`; line top 8 px under the body, one `--space-s`), in `text` (computed colour equal to the state line „W obozie”, rgb(212,212,216)); the tile of the main hand has `aria-label` „Ręka główna: Tłuk — 14 z 20 ciosów”, empty `textContent`, the icon `wood-club`; the pocket tile „Kieszeń 1: opatrunek” has no count | DOM read by `run-code`, screenshot looked at | passed |
| Postać, a click on the tile of the hand: the pick opens under the line (children `…, P.character-gear-wear, DIV.character-gear-pick`) with the heading „Ręka główna: Tłuk — 14 z 20 ciosów”, the line still standing, „Zdejmij” in the cells | DOM read, screenshot | passed |
| Screen of a map run, computer layout: after „Wejdź” on Skraj lasu the line under „Plecak 0/15” reads „Wyposażenie: tłuk w ręku (Tłuk — 14 z 20 ciosów), opatrunek pod ręką”, class `backpack-text`, same colour as the backpack line | DOM read, screenshot | passed |
| Phone layout (page area 360 × 740, touch, signed in again after the new session): the screen of the map run — the line wraps in two lines inside the frame (21..339, 36 px high), `scrollsToTheSide` false, `controlsSmallerThan48` empty; `contentWiderThanItsBox` lists only the cropped scene picture (`div.world-area` 330 > 318, `div.scene-sheet`) and `outsideTheWindow` the scene's `img`, both pictures of the scene cropped by its frame (D-349) | measure of `loop2-play`, screenshot | passed |
| Phone layout, Postać with the map run still unfinished: the tiles are locked, the sentence of D-287 stands, and the line „Tłuk — 14 z 20 ciosów” stands under the tiles | DOM read (taps by `page.tap`) | passed |
| Phone layout, Postać after „Zakończ” (tapped): a tap on the tile of the hand opens the pick; heading „Ręka główna: Tłuk — 14 z 20 ciosów”; the line and the pick fit the 360 px frame, no side scroll, no control below 48 px; `contentWiderThanItsBox` lists only the clipped figure sheet (`div.character-figure` 192 > 128, the picture of the figure, clipped by its box by design) | measure, screenshot | passed |
| Console | `playwright-cli console error` | passed: two entries, the ordinary 401 of the account request before sign-in and the 404 of the favicon |
| Side observation | — | after „Zakończ” the character kept the club and the bandage on the Postać screen (the gear returns from the map run, D-460); nothing in it bears on this slice |

What I did not check: a club with a bought rank of „Mocne wiązanie” in the browser (the cases of `gear-lines.test.mjs` and `character-gear.test.mjs` hold it), the stick's count in the browser, a break (the count after the break is the next piece's), a page area of 1100 px (no fault seen at 360 or 1280), Firefox and Edge (D-396: by the human), and a screen reader (the name the tile has is read from `aria-label` in jsdom and in the DOM of the browser, not heard). The state is composed, so whether a club worn by 6 blows can be reached by playing is not checked here (the sim slices 12–15 hold it).

**Screenshots.** Four screenshots were taken to look at (computer: Postać with the pick open and the map run; phone: the map run and Postać with the pick open). None was pushed (the handoff forbids it in this slice); no place was used; all four were removed with `.runs/executor-25/`. The later step that shows screenshots to the human takes its own.

## Reaches beyond the dispatch

1. **`src/browser/view/world-area.tsx` (one line) and `tests/view/world-area.test.mjs`.** The *Change* names neither, but `gearLine` needs the counts and the skills of the character, and the only caller, `world-area.tsx`, gave it the gear alone; the signature is now `gearLine(character)` and the caller passes `run.character`. The D-311 case of that test asserted „Wyposażenie: patyk w ręku, 2 × opatrunek pod ręką”, which the new behaviour changes, so its expectation moved and a club case was added (small mismatch of the plan with the code; the *Checks* name that test).
2. **`src/browser/character-screen.css`** (10 lines): the line needs a rule of its own (margin and the colour), and the screen's own stylesheet is where the guide puts the rules of a screen (D-421).
3. **`tests/view/character-gear-pick.test.mjs`** (two expectations): the heading of the pick of the main hand now reads „Ręka główna: Patyk — 8 z 8 ciosów”, which D-467 states („in the header of the pick of the main hand”).
4. Read beyond the *Read*: `.the-way/task-cycle/change/walkthrough.md`, `ui_check.md`, `src/browser/view/character-gear.tsx` and `world-area.tsx` (whole), `src/browser/sim/wear.ts`, `data/items.ts` and `gear.ts` (the rows of the stick and the club), `types.ts` (the `Character`, `RunCharacter` and `Wear` types), `src/browser/character-screen.css` (lines 60–320), `tests/view/character-gear-pick.test.mjs`, `tests/view/world-area.test.mjs` (the D-311 case), `tests/sim/weapon-wear.test.mjs` (the skills of a bound rank), `.claude/skills/loop2-play/compose-state.mjs`, `guidelines/coding-browser-module.md`, `testing.md`, `.the-way/elements/decisions/template.md` (the rule of the `decision:` line), `executor-24-report.md`, and D-455, D-462, D-463, D-467 in `foundations/decisions.md`.

## Choices

- **The wording on the line of the gear: the count in brackets after the place words** — „tłuk w ręku (Tłuk — 14 z 20 ciosów)”. D-467 fixes the form „{Przedmiot} — {n} z {limit} ciosów” and the place („at the piece of the main hand”) but not how the form joins „tłuk w ręku”. Rejected: a separate part after a comma, „tłuk w ręku, Tłuk — 14 z 20 ciosów, 2 × opatrunek…” (reads as a second item), and the form in place of the item's name, „Tłuk — 14 z 20 ciosów w ręku” (the place words then follow „ciosów”). Cost if wrong: one template string in `gearLine` and the literals of two tests; the style guide's two examples.
- **On the screen Postać the form replaces the item's name in „{miejsce}: {rzecz}”** — „Ręka główna: Tłuk — 14 z 20 ciosów”, so the heading and the tile's name read the form whole (with the capital of the name, as the form has it). Rejected: „Ręka główna: tłuk (Tłuk — …)” (three copies of the name). Cost if wrong: `slotLine` and four literals in the tests of the section and the pick.
- **The line on the Postać screen reads the character's own counts and skills** (`character.wear`, `character.skills`), also at a character in an earning loop and at the one of a manual map run, since the tiles show the gear kept at the character outside a map run (D-452, D-462, D-287), and the counts that go with that gear are the character's (`wear` „which the character holds between map runs”). The map run going on of a loop holds its own copy of the counts, which the line does not read (the case with 14 against 11). Cost if wrong: one field in `handWear` and one test.
- **The line stays in `text`, not `text-secondary`:** it is a value to read (like the counts of the body row), not an explanation of the section; the sentence above the tiles stays the explanation. The guide's rule says so.
- **The line comes after the body of the tiles in the section, not inside the grid of the body**, so the grid stays four children (the test of the first case) and the line is a block under all the tiles; the old cases that listed the children of the section for a character with a stick now list four.

## Values that did not pass my reckoning

None. (The example „Tłuk — 14 z 20 ciosów” is the club's 20 blows less 6 lost, the data's limit; the stick's limit 8 and the club's 25 with one rank of „Mocne wiązanie” agree with `tests/sim/weapon-wear.test.mjs`.)

## Working copies

My directory `.runs/executor-25/` (the script that composed the state, the document, the check of it, the file that sent it, the readers of the DOM, the logs of the red and green runs, the four screenshots), the `.playwright-cli/` directory the CLI made in the worktree, and the red-run logs `.runs/executor-25-*.txt` stood in the worktree; all removed. The local game was stopped (`npm run local:stop`: „Local starts stopped: 1”), the browser closed (`playwright-cli close`); no process of mine is left (a `tail` follower of another agent's `review-2/checks.log` stands, not mine). No worktree, no clone.

## Unread material

none — I read whole the `SKILL.md`, `slice.md`, `ui_check.md` and `walkthrough.md` of `task-cycle/change/`, `guidelines/coding.md`, `coding-browser-module.md`, `testing.md` (the trust-boundary table at lines 173–199 only skimmed, it holds no rule for this slice), `styleguide-browser-view.md` (every line), `foundations/part_map.md:3-32` (the browser-view entry), D-461 and D-467 (and D-455, D-462, D-463), `tests/view/character-gear.test.mjs` whole, `.claude/skills/loop2-play/SKILL.md` whole, `gear-lines.ts`, `character-gear.tsx`, `world-area.tsx`, `gear-lines.test.mjs`.

## Searches not found or unclear

- The plan's *Read* names `foundations/decisions.md:13006-13017` D-461; the handoff gave the current range 13111-13123 and I used it. D-467, the source of the place and the wording, stands at 13154-13167 and the *Read* does not name it (the dispatch said to read it).
- The *Change* names no CSS file, no `world-area.tsx`, no `world-area.test.mjs` and no `character-gear-pick.test.mjs`; each needed a small edit (above).
- The plan's *Goal* refers to *Choices* („see *Choices*”); the handoff carries no such section, so the wording choices above are mine.
- D-467 fixes the form of the words but not their join with „w ręku” on the line of the gear (choice 1 above).
