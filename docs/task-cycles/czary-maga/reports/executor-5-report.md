# Executor 5 report — slice 5 of `czary-maga`: the state of the spells and the saved game of version 15

**Status:** done with concerns

The concerns are three: the guideline lines that name the version raise were not changed (they are outside this slice's *Change*); `tests/sim/saved-game-pieces.test.mjs` passed on the base, where the plan expected it to fail; and the upper bound of Otulina's minutes holds only if slice 8 gives a cast of „Otul” a fresh count. Each is set out below.

## Commits (on base `5acc081f096cefa3bdf723b574557942a7650b70`)

- `0faeb6dc` test: the spells test, written first and failing (`tests/sim/saved-game-spells.test.mjs`)
- `72d8729d` feat: the spell fields in the game state and the load of version 15 (`types.ts`, `saved-game.ts`, `run.ts`, `combat.ts`; the spells test reformatted by Prettier)
- `dc2e8966` test: the document of the current version moves to version 15, and version 14 stays among the documents refused as version (`saved-game.test.mjs`, `saved-game-pieces.test.mjs`)

Between `72d8729d` and `dc2e8966`, `tests/sim/saved-game.test.mjs` fails because its document is still of version 14. The slice ends green.

## Files changed (added / removed lines, `git diff --numstat 5acc081f HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/sim/types.ts` | 36 | 6 |
| `src/browser/sim/saved-game.ts` | 82 | 6 |
| `src/browser/sim/run.ts` | 6 | 2 |
| `src/browser/sim/combat.ts` | 3 | 0 |
| `tests/sim/saved-game-spells.test.mjs` (new) | 502 | 0 |
| `tests/sim/saved-game.test.mjs` | 233 | 47 |
| `tests/sim/saved-game-pieces.test.mjs` | 10 | 7 |

## The form this slice chose (spec, *Left to the maker*)

- **Otulina:** `MapRun.wrap: Wrap | null`, where `Wrap = { kind: "timed"; minutesLeft } | { kind: "lasting"; blowsLeft }` (`types.ts`).
  - Each count is a whole number from 1. An Otulina with no minute or no blow left is `null`. Slice 8 must set `null` when the count reaches 0, never 0.
  - `newMapRun` sets `wrap: null`, so a send, a restart and each earning-loop run start with none (row 5).
- **Flight:** `CombatOutcome` gains `"characterFled"`, separate from `"creatureDeparted"` (D-146).
- **Lost turn:** `CombatCreatureAction` gains `{ kind: "lost" }`, so an exchange whose creature part is the lost turn is its own entry among the turns (D-140, *To do* 5).
- **Result of the turns:** `CombatResult` gains `natureEnergy: number` and `wrap: Wrap | null`.
  - `resolveCombat` returns them as the map run held them, the Otulina as a copy.
  - `finishMinute` writes both back to the map run in the minute of the turns, together with health, as the spec's unit „The result of the turns” gives. Today this changes no value.
- **Half cooldown after a flight:** no new field. The map run reads it from `lastCombat.result.outcome === "characterFled"`.
  - Only the next attack replaces `lastCombat` (`run.ts:857`, `run.ts:914`; `newMapRun` sets null), and `attackCooldownStart` already marks the end of that encounter.
  - The doc comment of `attackCooldownStart` says so. Slice 10 reads it there.
- **Load (`saved-game.ts`):**
  - `wrap` is a required key on every map run (manual and loop) and on every combat result.
  - Each form of Otulina is read with its own key alone. `minutesLeft` is admitted from 1 to `WRAP_MINUTES_MOST`, `blowsLeft` from 1 to `WRAP_BLOWS_MOST`.
  - `WRAP_MINUTES_MOST` is „Otul”'s `lastingMinutes` plus every rank of each `wrapMinutes` branch: today 60 + 20 × 2 = 100.
  - `WRAP_BLOWS_MOST` is the largest `lastingWrap.blows` in the data: today 3.
  - `natureEnergy` of a result is read as the run's is: 0 to the cap of 100.
  - `"characterFled"` is added to the closed list of outcomes, and `lost` to the closed list of creature actions (key `kind` alone).
  - `SAVED_GAME_VERSION` is 15, and its comment names what version 15 holds.

## Checks (command → exit code)

Every node test ran after `npm run build`. The worktree's `node_modules` is the existing junction.

**Written first, on the base code (before `72d8729d`):**

- `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` → **1**.
  - 6 of 7 failed, each at its assertion: a refused load where `ok` was expected, `SAVED_GAME_VERSION` 14 where 15 was expected, and `wrap` undefined where `null` was expected.
  - The no-throw sweep passed. The base load already throws nothing.

**Before the slice (base `5acc081f`, same worktree, before any edit):**

- `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` → **1** (25 of 58 failed: the document of version 14 is refused as shape, its `minutesByAction` lacking `wrap`, `sense` and `renew` from slice 1).
- `node scripts/test-node-file.mjs tests/sim/saved-game-pieces.test.mjs` → **0** (14/14). The plan expected it to fail on the base. It builds its documents with `savedGame`, so they follow the data. It would have failed after the version raise at `assert.equal(SAVED_GAME_VERSION, 14)`.
- `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` → 0 (20/20)
- `node scripts/test-node-file.mjs tests/sim/loop-record.test.mjs` → 0 (24/24)
- `node scripts/test-node-file.mjs tests/sim/previous-programs.test.mjs` → 0 (31/31)

**After the slice:**

- `npm run typecheck` → 0. A first run failed with TS2769 on the `reduce` initial value typed as `60`. I fixed it with `reduce<number>`, and the run that followed gave 0.
- `npm run build` → 0
- `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` → 0 (7/7)
- `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` → 0 (60/60).
  - A first run after moving the document to version 15 gave 1: 3 tests still read the record and the Understanding of version 14. I changed them (see *Changed existing tests*), and the next run gave 0.
- `node scripts/test-node-file.mjs tests/sim/saved-game-pieces.test.mjs` → 0 (14/14)
- `node scripts/test-node-file.mjs tests/sim/combat.test.mjs` → 0 (20/20)
- `node scripts/test-node-file.mjs tests/sim/loop-record.test.mjs` → 0 (24/24)
- `node scripts/test-node-file.mjs tests/sim/previous-programs.test.mjs` → **1**. This is the one failure the Goal announces: „precondition: the last document of the table is the current version, 15 !== 14”. It passed on the base. Slice 6 repairs it.
- `python -B scripts/test.py tests/invariants/test_map_run_repeatability.py` → 0 (3 tests)
- `python -B scripts/test.py tests/quality/test_function_and_file_size.py` → 0 (2 tests)
- `python -B .the-way/elements/common/foundation_check.py` → 0 („0 errors”), run after `git add` of the new test and again after the last commit.
- Prettier `--check` on the 7 changed files → it reported 2 files (`saved-game.ts`, the spells test). I applied `--write`, which changed formatting only (one object literal split over lines), and the recheck passed. ESLint on the 7 files → 0.

**Not run, by the handoff:** the full gate (`npm test`).

## Changed existing tests, with their cause

Each change follows the version raise or the document of version 15, which the slice's *Goal* requires (D-206; guideline „Wersja podnoszona razem z kształtem”).

**`saved-game.test.mjs`:**

- The former `DOCUMENT` is now `DOCUMENT_V14`.
- The new `DOCUMENT` (version 15) adds:
  - the manual run: Otulina of 40 minutes, `minutesByAction` with `wrap: 5` taken from `gather`, and `sense: 0`, `renew: 0`;
  - the run's last combat: energy 72 and Otulina of 57 minutes;
  - the Understanding: `wrap` and `wrapSpell`;
  - Ola's loop run: Otulina of 2 blows and the last combat `OLA_FLIGHT`, a wolf strike, a lost turn and the flight, with energy 70 and Otulina of 2 blows, and `attackCooldownStart` 25.
- `HEADQUARTERS` is version 15 and its loop run holds `wrap: null`.
- The version literals 14/13 became 15/14, and 15 became 16 in „a document of another version …”.
- The `SAVED_GAME_VERSION === V13 + 1` assertion moved from the version-13 test to the new test „the document of version 14 is refused as version, whatever its game holds”.
- A new test reads the new fields back from the loaded document.
- The tail-order assertions of the Understanding moved by one: `trees.slice(-2)` became `slice(-3)` with `wrapSpell`, and `at(-1)` became `at(-2)` for `toolmaking` and `repair`. The document now holds „Otul” and its tree, discovered after those.
- The record tests read `MINUTES_BY_ACTION_15`, and the edge test of the record gains „every game minute counted to „Otul””.

**`saved-game-pieces.test.mjs`:** the version assertion is 15, and the game of the current version under version 14 is refused as version too.

No assertion was weakened.

## Own-work check

**Requirement judged weakest: D-386 read with the Goal.** The load must admit every state the game makes with the new fields, a fight's result with an Otulina and energy included. Otherwise the game writes a save that its own load discards.

**Check:** a probe script in my working directory. It plays a fight through the game's own `advanceMinutes` for each Otulina (none, 100 minutes, 3 blows) times each energy (0, 37.5, 100). It saves each state with `savedGame(withSaveTime(...))` and loads it back.

**What it showed:**

- All 9 states load (`ok: true`), and each result holds the run's energy and Otulina.
- A first version of the probe stepped the run with `stepMinute` alone. That leaves `minutesByAction` short of the minute, so every load was refused. The fault was in the probe, not the load, and the probe was redone through `advanceMinutes`.
- The walks of D-386 in `saved-game-pieces.test.mjs` (every minute of a club's map run, an earning loop and its merge, and deaths) also pass with the new fields.

**Mutations, as a cross-check:** the testing guidelines adopt StrykerJS for `simulation`, and the reviewer runs it. I note two that no test catches:

- `finishMinute` not writing `natureEnergy`/`wrap` back is equivalent today, because `resolveCombat` returns the run's values.
- The load not comparing an outcome with its turns. The load reads neither for any outcome, as on the base.

## Walk of `walkthrough.md`

**Change a user sees:** a player whose save is of version 14 has it discarded at the next load and starts anew, with the sentence of D-206/D-96. Games saved now are of version 15 and come back. Nothing on screen shows Otulina, a flight or a lost turn yet: no code sets them yet (slices 8–10).

**Where:** `npm run local` (`.claude/skills/loop2-play/SKILL.md`) at `https://127.0.0.1:57667`, on Windows 11, in Chromium through `playwright-cli` 0.1.22. Accounts were made up at `example.test`.

| Case | By what | Verdict |
|---|---|---|
| A new account and game, with a map run entered on Skraj lasu, are saved as version 15 with `run.wrap` null and the three new kinds in `minutesByAction` | the page's `fetch('/api/saved-game')` read in the page | pass: `version: 15`, `run.wrap: null`, `wrap`/`sense`/`renew` at 0 |
| After a reload the same map run comes back paused, with no message of a damaged or other-version save | reload, then the text of the page | pass: „Minuta 19 (pauza)”, no „uszkodzony” |
| A save of version 14 is discarded: a new game with the sentence of another version, saved again as 15 | a second account made through `POST /api/accounts`, `PUT /api/saved-game` with `version: 14`, then reload and a read of the page and the save | pass: „Zapis pochodził z innej wersji gry i nie dał się wczytać. Zaczynasz od nowa.”, the team empty, the stored save `version: 15`, revision 2 |
| Side observation | the local log | nothing beyond the expected mail `ESOCKET`; `/api/previous-saved-game` answered 403 for an account without the privilege, as D-400 gives |

**What I did not check:**

- The previous-save pull of a version-14 save's programs (D-401) is slice 6's reader. It was not walked.
- The phone layout and the screenshots of `ui_check.md`: the slice changes no drawing.
- Otulina, the flight and the lost turn on screen: nothing makes them yet.

## Reaches beyond the handoff

- `foundations/decisions.md` D-140, read whole: for „Zawierucha” taking the creature's next two turns, which shapes the lost turn.
- `.runs/task-cycles/czary-maga/spec.md`, a grep for „Zawierucha|Podmuch|flight”: lines 6, 283–290 and 341–343, read as found, to settle the lost turn as the creature's part of a turn.
- `src/browser/sim/data/actions.ts`, `data/skills.ts`, `data/creatures.ts`, `data/balance.ts`, `run-record.ts`, `skills.ts` (`skillBonus`), `game.ts` (`restart`), `view/combat-line.ts`, `tests/quality/eslint-size-rules.mjs` and `.claude/skills/loop2-play/SKILL.md` (lines 1–200), read in parts: for the numbers of Otulina, the minute kinds, the size rule and its exception for `saved-game.ts`, the view's reading of outcomes (its `else` branches compile with the new values), and the walk.
- `tests/sim/saved-game.test.mjs` beyond its named ranges (lines 1–160, 400–720, 1100–1700, 1840–2000, 2395–2445, 4420–4830): for the fixtures and the tests the version move touched.

## Working copies

- `.runs/executor-5/` held logs, a copy of `saved-game.ts` before Prettier and the probe script `probe.mjs`. It is removed before return.
  - The probe's command: `node .runs/executor-5/probe.mjs`, run from the worktree root after `npm run build`.
  - Its input: the program `kick`, Ala sent to Las, a fight set at minute 0 resolving at 1, for the 9 combinations named above. Its output is quoted in the own-work check.
- Left by the product's own tools and outside the rule:
  - the local start's database under `.runs/local-start/` (removed by the next start);
  - `.playwright-cli/` (git ignores it);
  - `dist/`.
- The local start is stopped (`npm run local:stop` → „Local starts stopped: 1”), and the browser session is closed.

## Unread material

- `guidelines/testing.md`: read whole (lines 1–510) in two reads.
- `foundations/decisions.md` D-141 and D-142: read at 7063–7120 as the handoff's current ranges give, which cover both whole.
- `tests/sim/saved-game.test.mjs` ranges 1142–1240, 1359–1380, 1500–1660, 2110–2160 and 2256–2330: read whole, and more.
- `foundations/part_map.md:34-65`: read up to line 65, at the trust-boundary lines. The section's remaining lines after 65 were not read.

## Searches not found or unclear

- **How a cast of „Otul” while Otulina lasts acts:** reset to the full count or add to it? D-58 says „gives 60 minutes”, which I read as a fresh count. If slice 8 makes it add, `WRAP_MINUTES_MOST` (100) would refuse states the game makes (D-386), and must change with it.
- **Whether a lasting Otulina needs „Druga skóra” bought by the run's character.** The load does not check it (see *Choices*).

## Choices, with the way rejected and the cost if wrong

1. **The half cooldown is read from `lastCombat.result.outcome`.** Rejected: a field `fledAt` or a flag on the map run, which is a second copy of a fact the state already holds. Cost if wrong: if a later change replaced or cleared `lastCombat` before the next attack, the half cooldown would be lost silently. Slice 10's test of E+91 would show it.
2. **Otulina as a tagged union `{ kind: "timed" | "lasting" }`, with counts from 1.** Rejected: one object with both counts, one of them null, which leaves more crafted mixtures for the load to refuse. Rejected too: admitting 0. Cost if wrong: slice 8 must turn a spent Otulina into `null`, never into 0, or its states are refused.
3. **The bounds of minutes and blows come from the data's maxima, not from the ranks of the run's character.** Rejected: checking the ranks of „Dłuższa otulina”/„Druga skóra” against the character's skills, which is stricter but risks refusing a state the game makes if ranks and Otulina ever part. Cost if wrong: a crafted save could hold a lasting Otulina without „Druga skóra”, or 100 minutes without the ranks. That affects its own player alone.
4. **The lost turn is the creature's part of an exchange (`creatureAction: { kind: "lost" }`).** Rejected: a separate list of lost turns, or a mark on the exchange, which are two places for one fact. Cost if wrong: slice 9 would have to move it, a change of shape inside version 15 before anything is merged (allowed while no save of version 15 exists anywhere).
5. **`finishMinute` writes the result's energy and Otulina back now.** It follows the spec's unit and changes no value today. Rejected: leaving it to slice 9, which would then have to touch `run.ts` near its threshold.
6. **The fixtures for the lost turn and the flight go in Ola's earning-loop run, not the manual run's last combat.** Rejected: appending a sixth exchange to the manual combat, which would have changed the tests that list its five turns.

## Problems, as observed

- **Guideline lines not changed.** The trust-boundary row of `guidelines/testing.md` (the table names „od wersji 14 także przypadek „the document of version 13 …””) and the lines of `guidelines/coding-saved-game.md` that *Left to the maker* names for the raise are outside this slice's *Change*. They are not changed: the row for „the document of version 14 is refused as version …” and for the new spells file is missing. Is a later slice or the foundation step meant to add them?
- **Combat spells are not admitted as turn actions.** The load does not yet admit „Iskra”, „Podmuch” or „Zawierucha” as an action of the character's turn (`isTurnAction`, `CombatCharacterAction["action"]`). The flight in the test document therefore stands without a turn of „Podmuch”. Slice 9 adds them, and may rewrite the document of version 15 without another raise only while no save of version 15 exists anywhere.
