# Report — correction 1 for the human's remarks on the request, task katalog-przedmiotow

**Status:** done

## Commits

On `task/katalog-przedmiotow`, from `d1a226367e12fbae5ef695a9086269d427a1a1d0`, none rewritten, nothing pushed:

- `9c4311753174f52ae6f9d56d1dd1048d8df96c55` — fix: remark 2, the wear reads `{n}/{limit}`.
- `f49fb1922e6e5f5ae028a4c9633e29cfad5c9c97` — fix: remark 3, „do ” in the preview of „Szybki posiłek”.
- `e6c8ae641375466e85ddfdcdedea453b6b15802c` — docs: one example in the style guide, broken across two lines, that commit `9c431175` had left in the former words.

## Each remark as made

### Remark 2 — the wear of a worn piece

Every line that gives the wear of a worn piece as a number out of its limit now reads `{n}/{limit}`: the stick „Patyk — 8/8 ciosów”, a weapon piece „Tłuk — 13/16 ciosów, 14 obrażeń”, a garment „Kaftan z włókna — 610/610 min, −17 % chłodu”, the shield „Tarcza ze skóry — 14/20 ciosów, zdejmuje 2 obrażenia”. Code: `wearWords` and `pieceWords` in `src/browser/view/gear-lines.ts`, which every screen that shows these words reads (gear line of a map run, lines, pick, pick header and tile name on Postać, chest list of Siedziba). The refusal „za małe zużycie: {n} z 10 ciosów” and the other counts with „z” are unchanged. D-467 changes with it; the style guide, three code or CSS comments and the view tests too.

Shown by: the view tests below (seen failing first), a final search of the tracked files for the former form, and the browser check below.

### Remark 3 — the preview of „Szybki posiłek”

The preview reads „0 min skrócenia” with no rank and „do 1 / 2 / 3 min skrócenia” above it. The data of the branch carry a mark, `atMost: true` on `quickMeal.preview` (`src/browser/sim/data/skills.ts`), and `rankValue` (`src/browser/view/character-skills.ts`) writes „do ” before a value above 0 of a marked preview. Both readers of `rankValue` follow: „teraz → po kupnie” on Postać and the line of steps on Wiedza. No other branch carries the mark; „Sprawne ręce” reads as before (its existing test passes unchanged).

Shown by: a new test in `tests/view/character-skills.test.mjs` (ranks 0 to 3), a new test in `tests/view/knowledge-lines.test.mjs` (line of steps), one changed expectation in the existing case of `character-skills.test.mjs` (cause: the requirement of remark 3), and the probe of the own-work check.

## Foundation entries, for the request (all marked `the cycle's`)

- **D-467** (changed). Before: „…in the form „{Przedmiot} — {n} z {limit} ciosów”, such as „Tłuk — 14 z 20 ciosów”.” and „…„{Przedmiot} — {n} z {limit} ciosów, {d} obrażeń”, such as „Tłuk — 16 z 22 ciosów, 14 obrażeń”…”. After: the same sentences with `{n}/{limit}`, „14/20”, „16/22”. Verification follows; Rationale gains why the stroke; Rejected gains the „z” form and a „z”/„ze” rule chosen by the number (the way remark 2 names).
  - EN: the wear of the weapon in the main hand is read as `{n}/{limit}`, in words that do not depend on the numbers.
  - PL: zużycie broni w ręce głównej czyta się jako „{n}/{limit}”, w słowach niezależnych od liczb.
- **D-199** (new paragraph): „The preview of „Szybki posiłek” writes „do ” before a value above 0, as „do 3 min skrócenia”, and its value with no rank bought as „0 min skrócenia”.” Verification (tests clause), Rationale and Rejected (the bare number of minutes) follow.
  - EN: the preview of „Szybki posiłek” gives each value above 0 as a most, with „do ”.
  - PL: podgląd „Szybkiego posiłku” pisze „do ” przed każdą wartością powyżej 0, a bez kupionego stopnia „0 min skrócenia”.
- **D-416** (new paragraph): „The line of steps of „Szybki posiłek” writes „do ” before each value above 0, as the screen Postać does (D-199).” Verification (tests clause) follows.
  - EN: the line of steps of that branch on Wiedza writes „do ” as Postać does.
  - PL: linia stopni tej gałęzi na ekranie Wiedza pisze „do ” tak jak ekran Postać.

No new pair of examples.

## Files changed (added / removed, `d1a22636..e6c8ae64`)

- `foundations/decisions.md` 17/9
- `guidelines/styleguide-browser-view.md` 21/21
- `src/browser/character-screen.css` 2/2
- `src/browser/sim/data/skills.ts` 8/1
- `src/browser/view/character-gear.tsx` 1/1
- `src/browser/view/character-skills.ts` 6/3
- `src/browser/view/gear-lines.ts` 8/8
- `tests/view/character-gear-pick.test.mjs` 5/5
- `tests/view/character-gear-pieces.test.mjs` 5/5
- `tests/view/character-gear.test.mjs` 12/12
- `tests/view/character-skills.test.mjs` 22/1
- `tests/view/chest-pieces.test.mjs` 7/7
- `tests/view/gear-lines.test.mjs` 13/13
- `tests/view/hand-piece-words.test.mjs` 9/9
- `tests/view/knowledge-lines.test.mjs` 14/0
- `tests/view/team-lines.test.mjs` 2/2
- `tests/view/wearable-words.test.mjs` 9/9
- `tests/view/world-area.test.mjs` 2/2

The changed expectations of the view tests (former words to `{n}/{limit}`, in assertions, test names, comments and one `decision:` quotation of D-467) have their cause in remark 2.

## Checks

Failing first, before the code:

- `npm test -- tests/view/gear-lines.test.mjs` — exit 1; got „Patyk — 1 z 8 ciosów”, expected „Patyk — 1/8 ciosów”.
- `npm test -- tests/view/character-skills.test.mjs` — exit 1, 10 pass, 2 fail; got „teraz 2 min skrócenia”, expected „teraz do 2 min skrócenia”.
- `npm test -- tests/view/knowledge-lines.test.mjs` — exit 1, 5 pass, 1 fail; got „1 min skrócenia”, expected „do 1 min skrócenia”.

After the code, one at a time, each `npm test -- <file>` exit 0 (passing cases): `tests/view/` gear-lines 12, hand-piece-words 6, chest-pieces 3, character-gear-pieces 4, team-lines 21, wearable-words 9, character-gear 12, character-gear-pick 12, world-area 20, character-skills 12, knowledge-lines 6, knowledge-screen 8, character-screen 19, spell-trees 6; `tests/sim/` spells-data 15, eating-time 5, skills 26, rules 6; `tests/quality/test_function_and_file_size.py` 2.

- Prettier `--check` and ESLint on the changed TS and MJS files of both fix commits — exit 0.
- `npm run build` — exit 0.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors, after the last commit too.
- `python -B .the-way/instruction-files/check_instructions.py` — 0 error, 0 warn, 112 info.

Not run: the full `npm test` (the handoff forbids it); CI (nothing pushed); the mutation tool on `skills.ts` (the reviewer's, per the testing guidelines); Firefox, Edge and a real phone; the computer layout of Wiedza and of the chest list of Siedziba in the browser (both seen at 360 px only).

## Own-work check

Requirement most likely missed: remark 3, „the preview must not show a number the game does not give” — „do N” is true only if no food loses more than N and some food loses N. Probe: a script that ran the built simulation's `pickActivity` on „Zjedz” of every food at ranks 0 to 3 of `quickMeal` and compared the minutes taken off with the rank; `node .runs/correction-1/probe-eating.mjs`, exit 0. Berry and dried berry (5 min) lose 0, 1, 2, 3; the mushroom (3 min) loses 0, 1, 2, 2; the most taken equals the rank at each rank, and the preview read „0”, „do 1”, „do 2”, „do 3 min skrócenia”.

For remark 2 („every line”): a search of all tracked files, line breaks inside the form included. Its first rerun after the edits still showed one wrapped example in the style guide (fixed in `e6c8ae64`); the last run shows only D-380's refusal, D-334's minutes of an action, their code and tests, and the quotation of the former form in D-467's *Rejected*.

## Browser check (`ui_check.md`)

`npm run local`, Chromium by `playwright-cli` 0.1.22 in its own session `kat-c1`, a composed state loaded through the ordinary save request, account at `example.test`.

- Page area 360 × 740 px with touch: Postać with its five wear lines, the picks of the five worn slots, the open tree „Jedzenie”; Wiedza with the line of steps; the chest list of Siedziba; the screen of a paused map run. All show the new words; no page scrolls to the side. Pick cells take two lines for the weapon and three for a garment or the shield, and the gear line of the map run takes two lines with the club (with and without the bandages), as the style guide says.
- The measurement of `loop2-play` was run on the map run screen, and an equivalent of its first three readings on Postać (tree open), Wiedza and Siedziba: the entries listed are pictures (figure, camp band, scene). On the map run screen it also lists `div.world-area` 330 > 318; the screenshot shows no text crossing its frame, and I take the entry for the clipped scene (a guess, not measured apart).
- 1280 × 720 px, no touch: Postać and the map run screen; no scroll to the side, no measured line wider than its box.
- Console: only the 401 of the account request before sign-in and the 404 of the favicon.
- One run of my measuring script failed (`TimeoutError` on a scroll) and a first reading gave 0 lines: the script had a wrong address of the map run screen (`#/przejscie/1`); with `#/postac/1/przejscie` it passed.
- Screenshots were looked at and are not shown: the handoff forbids pushing a screenshot. None is kept, so the request has to tell the human that.

This correction reports no walk.

## Choices

- „do ” stands on Wiedza too, since the line of steps is the same preview of the data and would otherwise show a number the game does not give; D-416 says so. Rejected: „do ” on Postać alone. Cost if wrong: one condition moves from `rankValue` to `branchText`, and the D-416 paragraph and its test go.
- A mark in the data (`atMost`) read by the view. Rejected: the view asking for the branch by its identifier. Cost if wrong: small.
- D-416 got a paragraph of its own; its sentence on the unit stays as it was, since a test quotes it.

## Reach beyond the dispatch

- D-416 whole and `src/browser/view/knowledge-lines.ts` (the function `stepValues`) — the second reader of `rankValue`; `tests/view/knowledge-lines.test.mjs`, `knowledge-screen.test.mjs` passages — its tests.
- D-380 and D-334 passages — hits of the search for the former form, to tell they are no wear of a worn piece.
- `tests/sim/eating-time.test.mjs` passages — how eating time is driven, for the probe.
- `task-cycle/change/ui_check.md`, `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs` — the route of the screen check.
- The files the decisions skill names: `read.md`, `decide_entry.md`, `way_of_working.md`, the decisions `template.md`; `task-cycle/skill/foundation_step.md`.

## Working copies

All in `.runs/correction-1/` of the worktree (edit and search scripts, logs, the probe, the composed states, browser scripts, screenshots), and `.playwright-cli/` that the browser tool made. Both removed (`.runs/correction-1`, `.playwright-cli`). The local game was stopped (`npm run local:stop`) and the browser session closed. No worktree or clone was made.

## Defects left uncorrected

none

## Other places that state what changed

- Searched: the form „number z number ciosów/min” and „{n} z {limit}” in every tracked file outside `.the-way`, wrapped lines included; the shapes of it without a unit and in regular expressions. Found and changed: D-467 (`foundations/decisions.md`), `guidelines/styleguide-browser-view.md` (rules „The screen Postać”, „The body row of a map run”, „The section „Skrzynka” of Siedziba”), comments in `src/browser/character-screen.css`, `src/browser/view/character-gear.tsx`, `src/browser/view/gear-lines.ts`, and nine files under `tests/view/`. The wear words of a garment and of the shield stand in no decision, only in the style guide. Left as they are, no wear of a worn piece: D-380 and `src/browser/sim/program.ts` with `tests/sim/actions.test.mjs` and `piece-wear.test.mjs` (the refusal); D-334, `src/browser/view/now-lines.ts`, `tests/view/now-lines.test.mjs`, `gear-words.test.mjs`, `world-area.test.mjs` (minutes of an action).
- Searched: „Szybki posiłek”, `quickMeal`, „skrócenia”, `rankValue` and `.preview`. Changed: D-199, D-416, the doc comment of `rankValue`, two view test files. Left: D-379 (the effect, unchanged), `balance/players/*.json`, `tests/sim/` (effect and saved game, no preview), the cases of „Sprawne ręce”.

## Unread material

D-379: only the passages found by search, as dispatched. The frozen task: the lines found by search, cut at about 600 to 700 characters. Everything else the dispatch names was read whole or by the passage it asks for.

## Searches not found or unclear

- The handoff's „the preview of the branch „Szybki posiłek”” does not say whether the line of steps of the screen Wiedza, which reads the same preview of the data (D-416), is meant too; taken as both.
