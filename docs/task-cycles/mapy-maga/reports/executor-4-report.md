# Report — executor of slice 4, task mapy-maga

**Status:** done

## What the slice made

A skill the map of a map run suppresses (`suppresses` in the map's data, Slice 2) leaves the repertoire on that map, as if it did not stand among the predispositions of the archetype, and its bought branches open no action there (D-120 as changed). One computation, `repertoireOf` in `src/browser/sim/understanding.ts`, takes the suppressed skills as a new optional fourth input; `suppressedOn(mapId)` reads them from the map's data where they are used, and returns none without a map. `programOf` in `src/browser/sim/game.ts` takes the map as a new optional fifth input, `mapId?`; every caller in a map run passes it: the start of a manual map run (`startRun`, so also `send` and `restart`), both reductions in `advanceMinutes` (the ordinary pick and the combat turn, which reads the reduced program), the earning loop (`beginRun`, `advanceLoopRun`), the judging (`judgeOnSeeds`) and the instrument (`startOf` in `balance/engine.mjs`). `editorRepertoire` passes `suppressedOn(state.run?.mapId)`, so the editor of the copy and the rule signs (`ruleSigns`, `nowAndNext`) follow it during that map run and nothing is suppressed outside one. `knownRepertoire` and discovery are unchanged. No call site of `programOf` or `repertoireOf` in the tests was rewritten; nothing of the suppression enters the game state.

## Commits

- `11053693` feat: :sparkles: a skill the map suppresses leaves the repertoire on that map, for the pick, the combat turn, the earning loop, the judging, the editor of the copy and the instrument alike, while the Understanding and the discoveries stay as on any map (D-120, D-126, D-119)

## Files changed

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/understanding.ts` | 37 | 7 |
| `src/browser/sim/game.ts` | 15 | 5 |
| `src/browser/sim/loop.ts` | 4 | 3 |
| `src/browser/sim/judging.ts` | 2 | 1 |
| `balance/engine.mjs` | 4 | 2 |
| `tests/sim/suppression.test.mjs` (new) | 273 | 0 |
| `tests/balance/agreement.test.mjs` | 31 | 0 |

## Checks

Tests written first, failing run on the base of the slice (`440800ff`, code unchanged, the new test file added):

- `npm test -- tests/sim/suppression.test.mjs` — exit 1: 7 of 10 cases failed at their assertions (the pick, the combat turn, „Zawierucha”, the repertoire per map, `programOf` with a map, the earning loop, the last assertion of the discovery case — the discovery itself was made, only `editorRepertoire` still held „Wyczuj”); the precondition, the knowledge case and the judging case of that first version passed. The judging case of that first version (a rule „Otul” first) passed on the base because every seed ended in the same fight whatever „Otul” did, so it caught nothing; I replaced it before the code with a rule „Iskra” first, and a probe on the base showed that on Martwa strefa the twelve results with and without „Iskra” differed (e.g. seed 1: death of hunger at 294 against death in combat at 216), so the replaced case fails on the base. I did not rerun the whole file on the base after that replacement; the evidence of its failure there is that probe.
- After the code, first run: `npm test -- tests/sim/suppression.test.mjs` — exit 1: 9 passed, 1 failed — my own expectation was wrong: I had expected „Zawierucha” in the editor outside a map run, which D-120 rules out (outside a map run the editor offers no branch action). I corrected the expectation (with a comment and the case's title naming it), not the code. Second run: exit 0, 10 passed.

Invariant test `instrument-game-agreement` (the new case on Martwa strefa), seen failing once: after the change of the game and before the change of `balance/engine.mjs`, `npm test -- tests/balance/agreement.test.mjs` — exit 1, only the new case failing (the game suppressed and the instrument did not). After the change of the engine it passes (below).

Final runs, on the committed state `11053693`:

| Command | Exit |
|---|---|
| `npm test -- tests/sim/suppression.test.mjs` | 0 (10 pass) |
| `npm test -- tests/balance/agreement.test.mjs` | 0 (20 pass) |
| `npm test -- tests/sim/repertoire.test.mjs` | 0 (34 pass) |
| `npm test -- tests/sim/judging.test.mjs` | 0 (20 pass) |
| `npm test -- tests/sim/loop.test.mjs` | 0 (46 pass) |
| `npm test -- tests/sim/rule-signs.test.mjs` | 0 (40 pass) |
| `npm test -- tests/sim/discovery.test.mjs` | 0 (52 pass) |
| `npm test -- tests/balance/engine.test.mjs` | 0 (10 pass) |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 (2 pass) |
| `python -B .the-way/elements/common/foundation_check.py` | 0 („0 errors”) |
| `npx prettier --check` on the seven files | 0 (after `prettier --write` of the new test file, which was 1 before) |
| `npx eslint` on the seven files | 0 (after one fix: an unnecessary type assertion in `suppressedOn`, which was 1 before) |

No test fails after the change, so no result on the base is owed for a failing test. Not run: the full gate (`npm test` without a file), by the rule of this session and the method; no CI ran.

## Own-work check

- Requirement most likely missed: during a map run on Martwa strefa the row „Potem” of the map run (`nowAndNext`, from `ruleSigns`, which reads `editorRepertoire`) must never name the rule of a suppressed spell, also after „Restart”, and on Las — jar it must. Check: a probe that sent a character with the program `Zawsze → Otul`, `Zawsze → Eksploruj` to each map, read „Teraz” and „Potem” every 3 minutes for 90 minutes, then pressed `restart`. Result: on Martwa strefa only „Eksploruj”, also after „Restart”; on Las — jar „Otul” and „Eksploruj”, „Otul” after „Restart”. Exit 0.

## Walk through the running product

The change alters what a player sees: on Martwa strefa the character does not cast, and the editor of the copy does not offer the spells.

What the change alters, in the player's words: a character on Martwa strefa skips the rules that cast „Otul”, „Iskra” or any other spell of the mage and goes to the next one; those rules stay in the program; the action pick of the copy greys the spells; on every other map nothing changes.

Where: `npm run local` on this computer (Windows 11), Playwright CLI 0.1.22 (Chromium), address `https://127.0.0.1:52810`, a made-up account at `example.test`, a game state composed as `loop2-play` gives (full Understanding, the maps up to Las — jar solved, the program `Zawsze → Otul`, `Zawsze → Eksploruj`, `Zawsze → Iskra`), checked with `loadSavedGame` before it was sent.

| Case | By what | Verdict |
|---|---|---|
| On Martwa strefa the first pick skips „Otul” and explores; „Potem” names „Eksploruj”; the rules „Otul” and „Iskra” stay in the copy, carried out 0× | Screen of the map run, text read with `eval` | pass — „Teraz” „Eksploruj, reguła 1.2”, „Potem” „Eksploruj”, rule 1.1 „Otul” and 1.3 „Iskra” stand, „Wykonano 0×” |
| On Martwa strefa the action pick of a new rule greys every spell of the mage | Window of a new rule, field „Czynność”, snapshot; screenshot looked at | pass for the behaviour — „Zapal — ognisko”, „Zapal — patyk”, „Iskra”, „Podmuch”, „Zawierucha”, „Otul”, „Wyczuj”, „Odnów” disabled, the rest enabled; the reason they read is „gałąź niewykupiona” (see below) |
| On Las — jar the same program casts „Otul” first, with no reason at its rules | Screen of the map run | pass — „Teraz” „Otul, reguła 1.1”, „Wykonano 1×”, „Iskra” reads „tylko w walce” |
| Side observation | Console of the page, log of the start | no console error; the one failure line of the start's log is the expected `mail` one |

What I did not check: the reason a suppressed rule and cell show — they read „gałąź niewykupiona”, since `outsideReason` sees an action the knowledge holds and the repertoire lacks; „wygaszone na tej mapie” is Slice 6's, and the greyed cell's look Slice 7's, so this is the expected state between the slices, not corrected here. A fight on Martwa strefa in the browser (an attack comes at random after 90 minutes; the tests cover the combat turn). The earning loop and the judging in the browser (the tests cover both). The card of the map (Slice 8). The phone layout (no layout changed). The screenshot was looked at and is not shown: it shows the interim reason that Slice 6 replaces, so I pushed none to the screenshots repository.

## Choices

- The map enters `programOf` as an optional fifth input `mapId`, and `repertoireOf` takes the suppressed skills as an optional fourth input. Rejected: a new function beside `programOf` — two names for one computation, and a caller in a map run could take the one without the map; cost if wrong: an optional input lets a future caller in a map run forget the map, which the agreement case on Martwa strefa and the suppression tests catch only for the callers there today.
- `repertoireOf` takes the list of suppressed skills, not the map, so the function stays free of the maps' data; `suppressedOn(mapId)` reads the data. Rejected: passing the map into `repertoireOf`; cost if wrong: none beyond a second name.
- Suppressed skills are removed from the predispositions and also from the skills given to `branchActionAvailable`, so a branch action of a suppressed skill closes even where no suppressed skill grows its pair (none such stands in today's data: „Zawierucha” is grown by „Rzucanie czaru Podmuch”). Rejected: predispositions alone, which would leave such an action open; cost if wrong: none for today's data.
- The `trees` of a repertoire leave out the suppressed trees too, as „as if not among the predispositions” reads; no code reads `trees` of a repertoire today.
- In the agreement case on Martwa strefa I took the reference program `forestDeepSparkBest` (it fights with „Iskra” and lights its fire with „Płomyk”), with a precondition that some seed meets an attack there, so a disagreement of the instrument would show.

No adaptation of the plan was needed; no invariant test was changed (a new case was added to `tests/balance/agreement.test.mjs`).

## Reaches beyond the dispatch

- `.runs/task-cycles/mapy-maga/plan.md`, a search for `Slice|Rozbłysk|bierne|passive` (headings and the coverage row only): to see whether the passive effects of bought branches of a suppressed skill (the *To do* 3 first bullet, D-120's „Rozbłysk”) were mine; the coverage row gives them to Slice 5, so this slice leaves them.
- `.claude/skills/loop2-play/SKILL.md`: the way to the running product for the walk.
- `src/browser/sim/data/maps.ts`, `data/skills.ts`, `data/actions.ts`, `data/archetypes.ts`, `skills.ts`, `run.ts` (search), `program.ts` (lines 60–100), `tests/sim/combat-spells.test.mjs`, `tests/sim/program-fixture.mjs`, `tests/sim/understanding-fixture.mjs`, `tests/sim/reference-programs.mjs` (search): to see the field of Slice 2, which pairs the spell trees grow, that the combat turn reads the reduced program, and the fixtures.

## Working copies

- `.runs/executor-4/` under the worktree (check outputs, probes of the judging and of the own-work check, the compose script, the state, the screenshot, the log of the local start): removed.
- `.playwright-cli/` under the worktree (the CLI's working files): removed.
- The browser session was closed and the local start stopped (`npm run local:stop`: 1 stopped); its database under `.runs/local-start/` is the product's own file of a start, which the next start removes.
- No worktree or clone was made.

## Unread material

- `guidelines/testing.md`: read whole, in two parts (lines 1–186 and 187–510).
- `.runs/task-cycles/mapy-maga/plan.md`: only the lines the search above found; the handoff gives my section, and the method says not to open the whole plan.
- Otherwise none.

## Searches not found or unclear

- None that changed the work. Unclear and settled by D-120: whether the editor outside a map run offers „Zawierucha” — it does not (D-196, D-120's rationale); my first expectation said otherwise and was corrected.
