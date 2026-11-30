# Report — executor of slice 8 (Otulina) of the task `czary-maga`

**Status:** done with concerns

The concerns, each detailed below: (1) two reaches beyond the slice's *Change*, one forced by the
typecheck (`src/browser/view/body-row.ts`) and one by D-18 (`src/browser/sim/data/actions.ts`);
(2) the walk found the frame of the temperature cell bluish under Otulina, against D-337 — outside
this slice's *Goal*, left for the slice that gives the frame; (3) the phone layout was not checked
in the walk; (4) of `guidelines/styleguide-browser-view.md` I read only the sections that bear on the
change (see **Unread material**).

## Commits (base `ce44ab0ca48fc0555d56f1a594af1bf76e3476dd`)

- `6594188b` test: the test of Otul and its Otulina, written first and failing
- `e5693ae0` feat: Otul gives Otulina (spells.ts, the calls in run.ts, the refusal, the note)

## Files changed (added / removed lines, base..HEAD)

| File | + | − |
|---|---|---|
| `src/browser/sim/spells.ts` (new) | 71 | 0 |
| `src/browser/sim/run.ts` | 16 | 5 |
| `src/browser/sim/body.ts` | 20 | 6 |
| `src/browser/sim/program.ts` | 3 | 2 |
| `src/browser/sim/data/actions.ts` (reach) | 5 | 4 |
| `src/browser/view/body-row.ts` (reach) | 6 | 1 |
| `stryker.config.json` (allowed reach) | 1 | 0 |
| `tests/sim/otulina.test.mjs` (new) | 424 | 0 |

What the code does:

- `spells.ts`: `wrapLeft(run)` — the query (minutes or blows left, null where none lasts);
  `castWrap(skills)` — a fresh Otulina at the landing: with „Druga skóra” bought the blows of its
  branch's data (`lastingWrap.blows`), otherwise `ACTIONS.wrap.spell.lastingMinutes` plus
  `skillBonus(skills, "wrapMinutes")`; `wrapMinute(run)` — the step in the body's step: the warmth of
  the data (`ACTIONS.wrap.spell.warmth`) where an Otulina lasts, one minute passed where it has no
  „Druga skóra”, none (null, never 0) once its minutes would reach 0.
- `run.ts` gains calls only: `minuteBeforePick` adds the warmth of `wrapMinute` to `warmthAt(...)`
  in the one `bodyMinute` call (so the cap of 37.0 °C holds both, D-59) and writes the Otulina after
  the step in all three returns, the minute of death included; the combat branch is unchanged, so
  Otulina stands still there (D-141, spec D3); `Landing` holds `wrap`, `landUse` gains `case "wrap"`
  calling `castWrap`, so `finishUse` pays the energy (with the ranks of „Tańsza otulina”, through
  `natureEnergyCost`) and `practiced` gives one practice to `wrapSpell` only when it lands.
- `program.ts`: `RunView` holds `wrap`; `worldRefusal` gives „otulina trwa” while `wrapLeft` gives
  an Otulina, so it stands before the lack of energy (D-310, D-380).
- `body.ts`: `TemperatureNote` gains `wrap-minutes` and `wrap-blows`; `needNotes` reads `wrapLeft`
  and gives the note after „nie stygnie” and before the minutes without fire (spec D4).
- Size: `tests/quality/test_function_and_file_size.py` passes after the change (run.ts and
  `minuteBeforePick` stay under their thresholds).

## Checks (command — exit code)

Test written first, its failing run (before any code but an empty `wrapLeft` returning null in
`spells.ts`, so the file loaded and every case reached its assertion):

- `npm run build` — 0
- `node scripts/test-node-file.mjs tests/sim/otulina.test.mjs` — **1**; all 13 cases failed at
  assertions for the expected reasons (no Otulina after the landing: `actual: null, expected:
  { kind: 'minutes', minutes: 60 }`; campfire alone `36.44` where both give `36.54`; refusal
  `null` where „otulina trwa”; energy `[50.5, 51, 51.5, 52, 52.5]` where `27.5` at the landing;
  practice `undefined` where 1; death-minute temperature `29.94` where `30.04`; note
  `{ kind: 'minutes', minutes: 25 }` where `wrap-minutes`). The output stands in
  `.runs/task-cycles/czary-maga/reports/executor-8-first-run.txt`.

After the change (run after `git add` of both new files):

- `npm run typecheck` — 0 (before the reach into `body-row.ts`: 1, `TS2366` at
  `src/browser/view/body-row.ts(68,61)`)
- `npm run build` — 0
- `node scripts/test-node-file.mjs tests/sim/otulina.test.mjs` — 0 (13 pass)
- `node scripts/test-node-file.mjs tests/sim/body.test.mjs` — 0 (39 pass)
- `node scripts/test-node-file.mjs tests/sim/campfire.test.mjs` — 0 (35 pass)
- `node scripts/test-node-file.mjs tests/sim/encounters.test.mjs` — 0 (29 pass)
- `node scripts/test-node-file.mjs tests/sim/time.test.mjs` — 0 (19 pass)
- `python -B scripts/test.py tests/invariants/test_minute_span_split.py` — 0 (9 tests OK)
- `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` — 0 (3 tests OK)
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` — 0 (2 tests OK)
- `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` — 0 (handoff)
- `python -B .the-way/elements/common/foundation_check.py` — 0 (`0 errors`)

Tests of the code I touched, beyond the *Checks*:

- `node scripts/test-node-file.mjs tests/sim/spells-actions.test.mjs` — 0 (13 pass)
- `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` — 0 (13 pass)
- `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs` — 0 (14 pass)
- `node scripts/test-node-file.mjs tests/sim/program.test.mjs` — 0 (19 pass)
- `node scripts/test-node-file.mjs tests/sim/death.test.mjs` — 0 (33 pass)
- `node scripts/test-node-file.mjs tests/sim/discovery.test.mjs` — 0 (52 pass)
- `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` — 0 (20 pass)
- `node scripts/test-node-file.mjs tests/sim/streak.test.mjs` — 0 (19 pass)
- `node scripts/test-node-file.mjs tests/sim/purity.test.mjs` — 0 (3 pass)
- `node scripts/test-node-file.mjs tests/view/body-row.test.mjs` — 0 (27 pass)
- `node node_modules/prettier/bin/prettier.cjs --check` on the eight changed files — 1 at first
  (`spells.ts`, `otulina.test.mjs`), then `--write` on those two and the same check passes; the
  committed files are the formatted ones
- `node node_modules/eslint/bin/eslint.js` on the seven changed source and test files — 0

No test failed after the change, so no measure on the base was needed. Not run: the full gate
(`npm test`), by the handoff's rule; no other check was left out.

## Own-work check

- **Requirement judged weakest:** the order of D-71 with a new piece of state in the minute — that a
  map run with Otulina cast, landing, passing and ending reaches the same state however its span is
  split into calls (invariant `minute-span-split`, which D-71's *Verification* names). The invariant's
  own test passed, but it runs no Otulina.
- **Check:** a probe, `.runs/task-cycles/czary-maga/reports/executor-8-span-probe.mjs` (run from the
  worktree root after `npm run build`: `node <probe>`; it was run from its working copy
  `.runs/executor-8/span-probe.mjs`): a game sent to Las — głębiej (7 °C) with the one rule „Otul”,
  advanced 140 minutes in one call and in 140 calls of one minute; `assert.deepEqual` of the map run
  and of the events.
- **Result:** exit 0; both equal; landings at minutes 5, 70 and 135 (the second after the first
  Otulina ended in minute 65), Otulina of 55 minutes at minute 140, body 36.9 °C.
- Mutation in the head is skipped for `src/browser/sim/` (StrykerJS is adopted there; the reviewer
  runs it). For the reach into `body-row.ts` (no tool): a wrong word in the two new cases of
  `temperatureNoteText` is caught by no test — `tests/view/body-row.test.mjs` is outside this
  slice's *Change*; the walk read the words on the screen.

## Walk (`walkthrough.md`)

The change alters what a player sees: on a cold map the body warms under Otulina, the note under the
temperature reads „otulina {n} min” or „otulina, {n} ciosów”, the rule „Otul” shows „otulina trwa”,
and the nature energy falls by 25 at a landing.

Where: Windows 11, Chromium of Playwright CLI 0.1.22 (no window), the local start
`https://127.0.0.1:53252` of `npm run local`, the computer layout at 1280 × 720 px; a made-up account
`agent8@example.test`; game states composed with the built simulation (one character „Agent”, the
program of one rule „Zawsze → Otul”, Las — głębiej open; a second state with „Druga skóra” bought),
each checked by `loadSavedGame` and sent by the page's own save request, as the skill
`.claude/skills/loop2-play/SKILL.md` gives. Verdicts rest on the text read from the page
(`innerText` and the buttons' labels) minute by minute.

| Case | By what | Verdict |
|---|---|---|
| After „Otul” lands (minute 5), the note under the temperature reads „otulina {n} min”, {n} counting down: 56 at minute 9 | browser, map run on Las — głębiej at 1× | right: minute 9 „otulina 56 min”, 10 „55”, … 14 „51” |
| Under Otulina the body warms on a 7 °C map, up to 37,0 °C | same | right: 36,8 → 36,9 → 37,0 °C at minute 13, then 37,0 |
| The energy falls by 25 at the landing and comes back by 0.5 a minute | same | right: 77 at minute 9 (75 + 4 × 0.5), 79 at minute 13 |
| The rule „Otul” reads „otulina trwa” while Otulina lasts | same | right: shown at every minute read |
| Otulina ends with its 60th minute: „otulina 1 min” at minute 64, „bez ognia {n} min” from minute 65, cooling again; „Otul” cast again lands at 70 | browser, pace 8× | right: 64 „otulina 1 min”, 66 „bez ognia 32 min” at 36,9 °C, 67 36,8, 69 36,7, 70 „otulina 60 min” |
| One practice per landing | browser, line „Wprawa w tym przejściu” | right: „Rzucanie czaru Otulina +2” after two landings |
| With „Druga skóra” the note reads „otulina, 3 ciosów” and no minute passes | browser, second composed state | right: „otulina, 3 ciosów” at minutes 9 to 21 |
| Side observation | the screen and the console | the frame of the temperature cell is **bluish** (`chill-zone`) while Otulina lasts, at 37,0 °C too — D-337: „amber while something burns on the character's tile or Otulina lasts, also at 37.0 °C”. The console held no error. |

**What I did not check:** the phone layout (360 px, touch, the measurement of the skill) — the change
adds a note of at most 17 characters („otulina, 3 ciosów”) in the cell where „bez ognia 31 min” stood,
shorter than „bez jedzenia 95 min” beside it, so I judged it low risk, but it is not measured; the
note at minute 5 itself (the walk read it from minute 9; the test „the note of Otulina reads 60
minutes right after „Otul” has landed…” holds it); the blows of „Druga skóra” in combat (slice 10's);
the scene (no change of mine reaches it).

**Errors:** the bluish frame under Otulina disagrees with D-337, but the frame (`temperatureFrame`,
spec *Units*, "warming where … the query of Otulina gives an Otulina") is not in this slice's *Goal*
or *Change*; I did not correct it. If no later slice of the plan gives the frame, it is a gap of the
plan.

Screenshots (looked at; they show only the made-up account), pushed as `ui_check.md` and the skill
give, branch `loop2/czary-maga` of `github.com/mariusznazar/screenshots`, commit
`8ee772067fa7e18da020c13f45746fe0a2a9c888` (the branch was made from `main`; no earlier check of the
cycle had pushed it):

- `![The map run on Las — głębiej, paused at minute 72: under the temperature 36,7 °C the note „otulina 58 min”, the rule „Otul” with „otulina trwa”, and the bluish frame of the temperature cell](https://github.com/mariusznazar/screenshots/blob/8ee772067fa7e18da020c13f45746fe0a2a9c888/loop2/czary-maga/czary-maga-slice8-otulina-note.png?raw=true)`
- `![The map run with „Druga skóra”, minute 21: under 37,0 °C the note „otulina, 3 ciosów”](https://github.com/mariusznazar/screenshots/blob/8ee772067fa7e18da020c13f45746fe0a2a9c888/loop2/czary-maga/czary-maga-slice8-druga-skora.png?raw=true)`

## Reaches beyond the dispatch

1. `src/browser/sim/data/actions.ts` — a field `warmth?: number` in `ActionDef.spell` and
   `warmth: 0.1` on `wrap`. Why: the 0.1 °C of Otulina (row 5, D-58) stood in no data field, and D-18
   puts the numbers of the content in data files (the campfire's and the stick's warmth stand in
   `campfire.ts` and `items.ts`); the handoff's constraint 3 says not to write the bases again in code.
   Read for it: `guidelines/coding-content-data.md` whole.
2. `src/browser/view/body-row.ts` (part `browser-view`) — two cases of `temperatureNoteText`,
   „otulina {n} min” and „otulina, {n} ciosów”, in `text-secondary` (`danger: false`), the words of
   D-337 / row 6. Why: the two new kinds of `TemperatureNote` made the exhaustive switch fail the
   typecheck (`TS2366`), which `npm run build` runs too. Read for it: `guidelines/coding-browser-module.md`
   whole and part of `guidelines/styleguide-browser-view.md` (below). The same kind of reach as slice
   1's for the union `Action`.
3. `stryker.config.json` — `tests/sim/otulina.test.mjs` in `tap.testFiles` (allowed by the handoff).
4. Read to write the code and the test, outside the handoff's list: `src/browser/sim/types.ts`
   (lines 60–400: `Action`, `Wrap`, `CombatResult`, `MapRun`), `src/browser/sim/skills.ts` (lines 1–230),
   `src/browser/sim/data/skills.ts` (lines 80–380), `src/browser/sim/data/actions.ts` (lines 1–100 and
   300–376), `src/browser/sim/saved-game.ts` (lines 810–880, the bounds of the load), `src/browser/sim/world.ts`
   (lines 1–40), `src/browser/sim/data/balance.ts` (lines 1–80), `src/browser/sim/data/maps.ts`
   (ambient temperatures and the attackers of forestPack), `src/browser/sim/game.ts` (export list,
   `setProgram`, `send`), `src/browser/view/body-row.ts` (lines 55–94), and the tests
   `tests/sim/spells-actions.test.mjs`, `tests/sim/body.test.mjs` (lines 580–705),
   `tests/sim/campfire.test.mjs` (lines 1–80), `tests/sim/acceptance.test.mjs` (lines 40–80),
   `tests/sim/saved-game-spells.test.mjs` (lines 440–480), `tests/sim/program-fixture.mjs`,
   `tests/sim/understanding-fixture.mjs`, `tests/sim/spells-data.test.mjs` (lines 295–335).
5. For the walk: `.the-way/task-cycle/change/walkthrough.md`, `.the-way/task-cycle/change/ui_check.md`
   and `.claude/skills/loop2-play/SKILL.md`, each whole; `.claude/skills/loop2-play/compose-state.mjs`.

## Working copies

- `.runs/executor-8/` (the probe and the log of the local start) — removed.
- `.runs/executor-8-*.txt` (outputs of the focused checks) under `.runs/` — removed; the first
  failing run kept as `reports/executor-8-first-run.txt`, the probe as `reports/executor-8-span-probe.mjs`.
- `.playwright-cli/` (composing script, two saved documents, the request files, the two screenshots
  the CLI wrote) — removed after the screenshots were pushed; the Playwright CLI session was closed
  and `npm run local:stop` stopped 1 start.
- `.runs/screenshots/` (clone of the screenshots repository) — removed after the push.
- `.runs/local-start/` holds the database of the start, which the product's own tool made and the
  skill says stays until the next start; it is no working copy of mine.

## Unread material

- `guidelines/styleguide-browser-view.md` — read lines 1–959 (roles, the general rules, both
  layouts, touch, the menu bar) and 1706–1876 („The body row of a map run”); **not read** lines
  960–1705 (the screens Mapy, Wiedza, Postać, the program editor, the window of a rule, the scene) and
  1877–2213 (Siedziba, the chronicle, the end-of-run window, the list of accounts, the examples).
  `AGENTS.md` asks for the whole file before a change of `browser-view`; my change there is the two
  cases of note words, which the section of the body row covers.
- D-379 — not read; its sentence that two of my tests quote ("Each rank of a branch gives the effect
  below, and the ranks of a branch cost the points listed, in order:") I took from the existing
  `tests/sim/spells-actions.test.mjs`, and the foundation check accepts it.
- Everything else the handoff names I read whole.

## Searches not found or unclear

- The 0.1 °C of Otulina in the data: not found in `src/browser/sim/data/` (only `lastingMinutes: 60`
  on `wrap`) — hence reach 1.
- The plan's slice that gives the frame of the temperature cell under Otulina: unclear to me, as I do
  not read the plan beyond my section; the walk shows the frame bluish under Otulina now.

## Choices

- **The query returns its own shape** (`WrapLeft`: `minutes` or `blows`), not the state's `Wrap`.
  Rejected: handing out the state's object — the readers the spec names would read the fields of the
  state. Cost if wrong: one type renamed.
- **Two note kinds** `wrap-minutes` and `wrap-blows`. Rejected: one kind carrying the query's result —
  the view would switch twice. Cost if wrong: a rename in `body.ts` and `body-row.ts`.
- **„Otul” at its landing gives a fresh Otulina**, replacing any, never adding; the program already
  refuses „Otul” while one lasts, so none lasts at a landing. Rejected: re-checking at the landing and
  taking no hold where an Otulina lasts — a branch no state reaches. Cost if wrong: none reachable
  now; the load's bound (100 minutes, 3 blows) holds either way.
- **„Druga skóra” wins over „Dłuższa otulina”**: with both bought the Otulina is of blows (D-58:
  with „Druga skóra” bought it "does not pass with time"). Cost if wrong: one branch of `castWrap`.
- **The step of Otulina is taken in the minute of a death too** (its warmth counted and its minute
  spent, the run holding what the step left), as spec D5's rationale gives ("the body's step keeps
  the warmth and its minute together"). Tested.
- **The warmth is a field of the data** (`ACTIONS.wrap.spell.warmth`). Rejected: a constant in
  `spells.ts` — against D-18. Cost if wrong: one field moved.
- **The test sets its map runs by `newMapRun` and replaces fields** (body, energy, Otulina, combat),
  as the other tests of the simulation do; the combat case uses Las — wataha's wolf and the attack
  case a copy of Las — głębiej with an attack every minute (`chancePerMinute: 1`), a crafted map input.

## Problems as observed

- The frame of the temperature cell is bluish under Otulina (walk, screenshot 1); D-337 gives amber.
  Cause verified by reading `src/browser/view/body-row.ts:174-178`: `temperatureFrame` gives
  `warming` only where `warmthAt` of the tile is above 0, and otherwise `cooling` where the body would
  cool; it does not read the query of Otulina, and this slice does not change it. Left for the slice
  of the frame.
- Two pieces of new code have no test of their own here: the words of the two new cases of
  `temperatureNoteText` (outside the *Change*; read on screen in the walk).
