# Report — executor of slice 7, task mapy-maga

## Status

`done with concerns`

Concerns, each detailed below:

1. `python -B .the-way/elements/common/foundation_check.py` exits 1 on the base of the slice and after it, with one error in a test of an earlier slice (`tests/sim/suppression-reasons.test.mjs:185`). Not in this slice's *Change*; not fixed.
2. The `skillsOn` reads in `src/browser/view/item-target-pick.ts` are held by no permanent test: with the game's data no branch of a suppressed skill changes the price or time of an item target.
3. D-289 gives no order between „nie znasz jeszcze celu” and „wygaszone na tej mapie”; I chose one (choice 1).
4. The *Verification* of D-289 still says that for a suppressed action "an agent compares a change with the part no test holds", while `tests/view/suppressed-pick.test.mjs` now holds that part. I edited no foundation file.
5. `src/browser/view/program-editor.ts` stands at 787 lines of code of the 800 of D-425.

## Files and commit

Commit `7f110de17555569552f18c387b775bea47dc1cef` on `task/mapy-maga` (base `72b00af4859da23310ab897dea419d8bdf527721`).

| File | Added | Removed |
|---|---|---|
| `src/browser/view/program-editor.ts` | 27 | 13 |
| `src/browser/view/item-target-pick.ts` | 10 | 6 |
| `tests/view/suppressed-pick.test.mjs` (new) | 141 | 0 |

What changed:

- `actionPick`: an action the knowledge holds and the repertoire closes reads the branch reason where the character did not buy its branch (`branchActionAvailable` on the character's own skills); else, after „nie znasz jeszcze celu”, „wygaszone na tej mapie” where `suppressedActionOn` holds for the map of the map run. `PICK_REASONS.suppressedOnMap` takes `SUPPRESSED_ON_MAP`.
- `actionTime`, `actionPriceText` (program-editor), `itemTargetTime`, `itemTargetPick` (item-target-pick): the run's skills are read through `skillsOn(skills, mapId)`.

## Checks

Written first, on the product code of the base:

- `npm test -- tests/view/suppressed-pick.test.mjs` — exit 1. Tests 4, fail 3, pass 1. Failing: the two cases of reasons read „gałąź niewykupiona” where „wygaszone na tej mapie” is expected; the case of minutes and prices read „3 min”, „10 energii natury”, „15 energii natury” (branches counted). The passing case (outside a run and on Las — jar) guards behaviour that must not change.

After the change, first run — every one failed:

- `npm test -- tests/view/suppressed-pick.test.mjs` — exit 1: the build stopped on my own error, `src/browser/view/item-target-pick.ts(67,9)` and `(72,9)` TS2451 "Cannot redeclare block-scoped variable 'minutes'"; no test case ran.
- `npm test -- tests/view/program-editor.test.mjs`, `... tests/view/spells-pick.test.mjs`, `... tests/view/rule-editor.test.mjs`, `... tests/sim/rules.test.mjs` — exit 1 each, in the same loop. I did not read these four logs before the rerun overwrote them; that the cause was the same build error is an inference (each command builds first). On the base the build passes (the first run above built and ran its tests); I did not run these four files on the base.
- Fix: the new variable renamed to `taken`.

Final run, on the committed content:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/suppressed-pick.test.mjs` | 0 | 4 of 4 |
| `npm test -- tests/view/program-editor.test.mjs` | 0 | 64 of 64 |
| `npm test -- tests/view/spells-pick.test.mjs` | 0 | 10 of 10 |
| `npm test -- tests/view/rule-editor.test.mjs` | 0 | 82 of 82 |
| `npm test -- tests/sim/rules.test.mjs` | 0 | 6 of 6 |
| `python -B .the-way/elements/common/foundation_check.py` | 1 | 1 error: `tests/sim/suppression-reasons.test.mjs:185: the quotation does not begin a sentence of D-289` |
| `npx prettier --check` on the three files | 0 | |
| `npx eslint` on the three files | 0 | |
| `node tests/quality/eslint-size-rules.mjs` | 0 | 0 functions and files over a threshold in 429 files |

Base result of the foundation check: run in this worktree at `72b00af4`, before any edit: exit 1, the same single error. Not a failing check of this slice. The quotation at that line starts at "and an action", which is inside the first binding sentence of D-289; a quotation that starts at "The pick of the rule panel holds nothing undiscovered" passes (the new test's lines do). The three-case failure of the new test on the base is the written-first run above.

Not run: the full `npm test` (forbidden by the handoff); so also the other quality tests of the gate.

## Own-work check

Requirement I judged most likely unmet: "the minutes and prices the rule panel gives for an action **or its target** … are the ones the character has there, without the branches the map suppresses", whose target half no data of the game can show; with it, that the new reason never greys a verb that two trees grow while one of them stays open.

Check: `node .runs/executor-7/probe.mjs` (exit 0; kept as `reports/executor-7-probe.mjs`, output `reports/executor-7-probe-output.txt`), which changes `MAPS.deadZone.suppresses` in memory alone.

- Data of the game, Martwa strefa, „Sprawne ręce” II (not suppressed): „Wytwórz — sznur” 6 min, without the branch 10 min — a branch of an open skill counts.
- `suppresses = ["toolmaking"]`: „Wytwórz — sznur” 10 min with „Sprawne ręce” II — `itemTargetTime` drops the branch.
- `suppresses = ["tending"]`: „Wytwórz” stays open; „Opatrz” greyed „wygaszone na tej mapie”; „Ucisk” bought reads „wygaszone na tej mapie”, not bought „gałąź niewykupiona”. „Opatrz — Opatrunek” 10 min with „Wprawna dłoń” II.
- Same setting: the **target** pick of „Wytwórz” leaves „Opatrunek” open, with no reason. The slice's *Goal* speaks of the pick of the action field only, and no map of the data suppresses a skill that has item targets; named for a later map.
- Held „Podmuch” on Martwa strefa: chosen, greyed, „wygaszone na tej mapie”.

Mutations in head: removing `skillsOn` from `item-target-pick.ts` fails no permanent test (equivalent on the game's data); moving the suppressed branch before „nie znasz jeszcze celu” fails none either.

## Walk through the running product

The change alters what a user sees: the rule window's pick of actions and the minutes and prices it shows. Where: this computer, Windows 11, `npm run local` at `https://127.0.0.1:56448`, Chromium through Playwright CLI 0.1.22, session `mapy7`, a made-up account at `example.test`. States composed with `reports/executor-7-compose.mjs` (checked with `loadSavedGame`, sent by the page's own save request): a manual map run with the program „Zapal — ognisko”, „Otul”, „Zawierucha”, „Eksploruj”. Verdicts rest on the text and attributes read from the page.

| Case | By what | Verdict |
|---|---|---|
| Martwa strefa, rule rows of suppressed spells (the row slice 6 did not walk) | screen of the map run | passed: „Zapal — ognisko” and „Otul” read „wygaszone na tej mapie”; „Zawierucha” not bought reads „gałąź niewykupiona” |
| Martwa strefa, pick of actions | rule window, field „Czynność”, 1280 × 720 | passed: „Zapal — ognisko”, „Zapal — patyk”, „Iskra”, „Podmuch”, „Otul”, „Wyczuj”, „Odnów” greyed „wygaszone na tej mapie”; „Obchód”, „Zawierucha”, „Ucisk”, „Napraw” „gałąź niewykupiona”; the rest open |
| Held suppressed action, and a click on a greyed cell | same window | passed: „Zapal — ognisko” `aria-pressed` true, greyed, with the reason; a forced click on „Podmuch” left the rule as it was |
| Price with „Czysty płomień” and „Tańsza otulina” II | field value and cells | passed: „Zapal — ognisko (2 patyki, 10 energii natury)”, „Otul (25 energii natury)” |
| Time with „Szybka ręka” II | field value and cells | passed: „Zapal — ognisko” 5 min |
| „Zawierucha” bought on Martwa strefa | rows and pick | passed: „wygaszone na tej mapie” in both |
| Las — jar, the state with the price branches | rows and pick | passed: spells open, „Zapal — ognisko (10 energii natury)”, „Otul (15 energii natury)”, „Zawierucha” „gałąź niewykupiona” |
| Outside a map run | screen Programy after „Zakończ” | passed: spells open, prices of the data, „Zawierucha” „wybierzesz w przejściu postaci, która ją kupiła” |
| Phone layout, 360 × 740 with touch, Martwa strefa | rule window by tap, measurement of the skill | passed for the window: seven cells with „wygaszone na tej mapie”, no sideways scroll, no control under 48 px. The measurement lists `world-area`, `scene`, `scene-sheet` as wider than their box and one scene `img` outside the window (287..543); none is part of the rule window |
| Side observation | the same sessions | the chosen greyed cell shows no chosen frame (below) |

Nothing fell wrong against the task; nothing was corrected from the walk.

What I did not check: the item target pick on Martwa strefa in the browser (no branch of a suppressed skill changes it; see the probe); Firefox, Edge and a real phone; the screen Programy during a map run on Martwa strefa (D-196 gives it the run's repertoire and it reads the same functions); the two console errors the CLI counted at the first opening of the login card, which I did not read (`console error` after sign-in and reloads in both later readings: 0 messages).

Error outside the task's scope: in the rule window a chosen cell that is greyed looks like any other greyed cell. Read on Martwa strefa at „Zapal — ognisko”: class `button pick-cell selected greyed`, `aria-pressed="true"`, border `rgb(82, 82, 92) dashed 1px`, the same as the unchosen greyed „Obchód”. D-289 says such a value is shown "as picked and greyed". `src/browser/styles.css:662-667` (`.button.pick-cell.greyed`) sets the border colour and is unchanged by this slice; that this rule is what overrides the chosen frame is my reading of the style sheet; I did not run the base in the browser.

Screenshots, looked at before the push (only the game's screen, no address): repository `mariusznazar/screenshots`, branch `loop2/mapy-maga`, commit `cfaa92f740f9efa8b3f0cc7d08d935f91fe6bd18` (D-418, D-419).

![Martwa strefa: wybór czynności w oknie reguły, układ komputera](https://github.com/mariusznazar/screenshots/blob/cfaa92f740f9efa8b3f0cc7d08d935f91fe6bd18/loop2/mapy-maga/martwa-strefa-wybor-czynnosci-1280.png?raw=true)

![Martwa strefa: wybór czynności w oknie reguły, układ telefonu 360 px](https://github.com/mariusznazar/screenshots/blob/cfaa92f740f9efa8b3f0cc7d08d935f91fe6bd18/loop2/mapy-maga/martwa-strefa-wybor-czynnosci-360.png?raw=true)

## Choices

1. „nie znasz jeszcze celu” stands before „wygaszone na tej mapie”: row 11 puts „wygaszone” last and an unknown target is a thing not yet discovered. Rejected: the map's reason first, reading D-289's sentence on suppressed actions as covering every case but the unbought branch. Cost if wrong: a suppressed action with no known target reads the other reason; one condition moves. I guess no played game reaches it with today's data (of the suppressed actions only those with a target, „Wyczuj” and „Zapal — patyk”, could, with no known target); not verified, and no test holds the order.
2. The map's reason is given only to an action the repertoire closes, and the branch reason is decided by the character's own branches. Rejected: `suppressedActionOn` alone, which is true for „Wytwórz” where one of its two trees is suppressed and would grey an open verb. Cost if wrong: none on today's maps.
3. A held action the Understanding does not hold gets no map reason, as it gets no branch reason (row 11 puts the undiscovered first; only a composed state or an old save reaches it). Rejected: „wygaszone” on it. Cost if wrong: such a cell shows no reason on Martwa strefa.
4. `skillsOn` is called at each of the four reads; no shared helper. Rejected: a helper for "the run's skills". Cost: four lines to change together.
5. The `decision:` lines of the new test quote the whole first binding sentence of D-289, since a quotation must start at a sentence.

No adaptation of a structural kind; no invariant test changed.

## Reaches beyond the dispatch

- `src/browser/view/program-editor.ts:1-50` and searches in the file: the imports to extend.
- `src/browser/sim/understanding.ts:295-405`: `outsideReason`, for the order slice 6 gave the rows.
- `foundations/decisions.md`: D-425 (the file stands near the limit), D-310 (order of reasons), D-120 and D-363 (binding sentences, for the test's lines), D-293 (searched).
- `.the-way/elements/decisions/template.md`, the lines on `decision:`.
- `src/browser/sim/data/maps.ts` (the row of Martwa strefa), `data/skills.ts`, `data/actions.ts` (searched), `sim/skills.ts` and `sim/program.ts` (searched): the data behind the expected minutes and prices.
- `tests/sim/suppression.test.mjs`, `suppression-reasons.test.mjs`, `suppression-effects.test.mjs`, `understanding-fixture.mjs`, `program-fixture.mjs`, `tests/view/program-editor.test.mjs:1036-1170`: how a run on a map is set up.
- `spec.md` and `task.md` of the record: searched for „nie znasz jeszcze celu” (and the spec for the panel with suppression); no match.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`, `src/browser/styles.css` (searched), `sim/saved-game.ts` (searched), `tests/quality/eslint-size-rules.mjs` (searched): the walk and the size rule.

## Working copies

- `.runs/executor-7/` (logs, the probe, the compose script, composed states and send scripts, the clone of the screenshots repository; the log of the base foundation check stood for a moment as `.runs/executor-7-fc-base.txt` and was moved in): removed.
- `.playwright-cli/` in the worktree's root (working files of Playwright CLI and the screenshots' originals): removed.
- The browser session `mapy7` closed; the local start ended with `npm run local:stop` (one start). `.runs/local-start/` is the product's own and stays.
- Kept beside this report: `executor-7-probe.mjs`, `executor-7-probe-output.txt`, `executor-7-compose.mjs`. Their relative imports expect them in a directory directly under `.runs/`; copy them there, run `npm run build`, then `node .runs/<dir>/executor-7-probe.mjs`, or `node .runs/<dir>/executor-7-compose.mjs <deadZone|forestRavine> <price|time>`.

## Unread material

`src/browser/view/program-editor.ts`: read lines 1-50 and 590-900 only, as the plan gives ("changes by search within the lines its *Read* names"). Every other named file, range and entry read as named.

## Searches not found or unclear

- D-289 and row 11 give no order between „nie znasz jeszcze celu” and „wygaszone na tej mapie” (choice 1).
- No data of the game where a branch of a suppressed skill changes the price or time of an item target, so the "failing case" for `item-target-pick.ts` could not be written on Martwa strefa from the game's data.
- The Playwright MCP server did not connect in this session; Playwright CLI worked, so nothing rests on it.
