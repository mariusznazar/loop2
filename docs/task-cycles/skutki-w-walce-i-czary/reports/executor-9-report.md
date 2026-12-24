# Executor of slice 9 — report

**Status:** done

The strict load reads the turns of burning and slowing. A fight in which „Żar” or „Szron” acted now survives a save and a reload.

## Files and commits

`9d321153` and `8e019e8c` (the head comment of one test file). Lines over both commits:

| File | added / removed |
|---|---|
| `src/browser/sim/saved-game.ts` | 78 / 14 |
| `tests/sim/carried-combat-set.test.mjs` (new) | 90 / 0 |
| `tests/sim/carried-fields.test.mjs` | 24 / 23 |
| `tests/sim/saved-game-fixture.mjs` | 42 / 6 |
| `tests/sim/saved-game-spells-cast.test.mjs` | 151 / 0 |

The version stays 28. The reader of older saves is unchanged.

## Checks

Test first: `npm test -- tests/sim/saved-game-spells-cast.test.mjs` before the code, exit 1; the failing case was „a fight with turns of burning and slowing, the fire beating the wolf, loads back as it was saved”. The refusal case passed then too, because the old load refused every turn with effects. After the code: exit 0.

Exit 0 on the last run of each, `npm test -- tests/…`: `sim/saved-game-spells-cast`, `sim/carried-combat-set`, `sim/saved-game`, `sim/saved-game-spells`, `sim/carried-fields`, `sim/carried-save`, `view/combat-line-spells`, `sim/saved-game-pieces`, `sim/saved-game-tiers`, `sim/saved-game-archetypes`, `sim/saved-game-suppression`, `sim/saved-game-admitted`, `sim/carried-versions`.

Runs that failed before that:

- `sim/saved-game`, exit 1: my first fixture change appended turns to the run's fight, and one case lists all its turns. I put the effects on the existing turns instead. Then exit 0.
- `sim/carried-save`, exit 1: the practice I gave the two new skills (15) did not pay for the bought ranks, so the reader emptied the trees. Raised to 130. Then exit 0.
- `sim/carried-fields` and `sim/carried-save`, exit 124: my own `timeout 170`/`175` cut them. Rerun without it: exit 0.
- `sim/saved-game-admitted`, exit 1: `ERR_MODULE_NOT_FOUND dist/browser/sim/run.js`. It ran while a second run of mine was rebuilding `dist`, against the handoff's one build at a time. Rerun alone: exit 0 (13 of 13).

Also: `npx eslint` on the changed files, exit 0. `npx prettier --check src tests`, exit 0. Build with type check, exit 0. `foundation_check.py`: exit 1, 11 errors, none naming a file I changed (they include `tests/view/spells-pick.test.mjs:104` and `craftsman-first-maps` cited by no test); not measured on the base.

Times: `carried-fields` 272 s and `carried-save` 178 s (file duration 167 s). None over 15 minutes.

Not run: the full gate, `progression`, `tests/balance/`, mutation (the reviewer's).

## The probe of slice 7

`reports/executor-7-probe.mjs` still prints `after the fight false shape`. This is now a different refusal, and a correct one. The mage dies in that fight, and the probe saves the state from `advanceMinutes` without `settleDeath`; the load refuses an unsettled death (D-221), verified by a stack trace (`refuse` < `deathSettlement` < `mapRun`). With `settleDeath` added in a copy of the probe it prints `true`. The page settles the death itself, as the walk shows.

## Own-work check

Requirement most likely missed: the load must admit every record the game itself writes (D-386). Check: a one-time sweep of `resolveCombat` over every three-rule program of „Żar”, „Szron”, „Kopnij”, „Iskra”, „Podmuch”, „Odskocz” and „Zawierucha”, every creature, two health values, with and without „Rozbłysk”, each result saved and loaded: 4116 fights, 0 refused or changed, among them 193 ending in a fire death, 97 of those with the mage acting first.

## Walk

The change alters what a player sees: a reload after such a fight keeps the game. Local game, Windows, Chromium through Playwright CLI, 1280 × 720, `https://127.0.0.1:59273`. State composed with the simulation: a mage stood before the bear, program „Szron; Żar; Kopnij; Eksploruj”, sent by the ordinary save request.

| Case | By what | Verdict |
|---|---|---|
| The fight with both effects, played by the page, is saved with its turns and their ends | `GET /api/saved-game` after „Wznów” | ok: revision 4, turns with `burn` and `slow`, both ends, turns taken by slowing |
| A reload keeps the game: no „Zapis był uszkodzony” sentence, the fight's paragraph reads as before | page text after reload | ok |
| The console after the reload | `console debug` | ok: no `saved-game`, `uncaught` line |
| Side observation | — | nothing |

What I did not check: the phone layout (no view code changed); a reload of a running map run after a fight the mage survives (the tests hold the load of that record); the carrying of an older save in the browser (the reader's code is unchanged; the three cases are tests); „Rozbłysk” in the browser. No screenshot is shown: no screen changed. Console saved in `.runs/checks/slice9-console.txt`.

## Choices

- A turn with no part of the creature that the old rule allows (the character acted first and ended the fight) loads as before, whatever effects it carries; the conditions „no `slow`, no `ends`” apply to the fire's case alone, as the *Goal* words it. Rejected: also refusing effects on such a turn when they are not a fire death, a refusal the plan does not name. Cost if wrong: a crafted save with such a turn loads.
- A turn where the fire left 0 health and the creature still struck loads. The *Goal* names no such refusal (D-213 asks a decision for a new one).
- The full document got the effects on three turns of the run's fight and on the lost turn of the loop's fight, two rules „Żar” and „Szron” in „Trzy czasowniki”, practice 130 with two ranks in each new skill for Ala, and the two trees in the Understanding.
- `carried-fields`: the two older versions share one loop; the reason of the skipped branch of the fight names `creatureEffects`.

## Other places that state what changed

Searched tracked files without `.the-way` and `decisions.md` for `no\s+action\s+of\s+the\s+creature`, `no\s+part\s+of\s+the\s+creature`, `creature's\s+part\s+is\s+none`, `12\s+trees`, `version\s+26\s+(is|are)\s+checked`, and `foundations/` for „czynności stworzenia”.

- Changed: the comment of `exchanges` in `saved-game.ts`; the head of `carried-fields.test.mjs`; the head of `saved-game-spells-cast.test.mjs`; the count of trees over `SEEN` in the fixture (it read 12 while the list held 14; now 16).
- Already right: `types.ts` (`CombatExchange`) and `combat.ts` name the fire. `saved-game-spells.test.mjs` speaks of turns without effects, where its sentences still hold.
- Only named, outside *Change*: `tests/sim/saved-game.test.mjs`, case „a count of the Wiedza from 0 up to the length of its list loads…”, gives `trees: 12` as the length of the list; it is 16 now (14 before this slice). The case passes, since it needs only counts within the length.
- No code was taken over.

## Reach beyond the dispatch

- `src/browser/sim/combat.ts` (`startedTurn`, `creatureTurn`, `combatTurn`) and `combat-spells.ts`: which records the game writes.
- `src/browser/sim/data/actions.ts`, `conditions.ts`: the entries of the basic set.
- D-425 and `tests/quality/eslint-size-rules.mjs`: `saved-game.ts` is a listed exception to the file limit, so no move was made first.
- `.claude/skills/loop2-play/SKILL.md`, `walkthrough.md`: the walk.

## Working copies

`.runs/executor-9/` (edit scripts, probes, logs, compose script) and `.playwright-cli/`: removed. The local start was stopped. No worktree made.

**Unread material:** `guidelines/testing.md` read in the ranges given; `task.md` lines 68 and 107–112 read; `tests/sim/carried-versions.test.mjs` read to about line 260, the rest by search; `tests/sim/saved-game-fixture.mjs` changed by search and read by ranges; `foundations/decisions.md` D-206, D-213, D-144, D-548, D-580, D-582 read whole.

**Searches not found or unclear:** none.
