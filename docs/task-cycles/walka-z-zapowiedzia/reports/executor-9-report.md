# Slice 9 — the numbers of the fight

## Status

Done with concerns. The numbers are tuned by the chance and the quiet of the seven maps alone, the
tests of the course of a fight are rewritten, and the orchestrator's measurement on GitHub is still
to be run.

## Numbers

The creatures, their stamina, „Iskra”, the costs and the cold are unchanged. Chance per minute and
quiet in minutes, before → after:

| Map | Before | After |
|---|---|---|
| Las — głębiej | 0.01 / 180 | 0.048 / 33 |
| Las — głębiej II | 0.01 / 150 | 0.049 / 32 |
| Las — głębiej III | 0.012 / 120 | 0.05 / 30 |
| Las — głębiej IV | 0.014 / 100 | 0.052 / 30 |
| Las — jar | 0.024 / 60 | 0.034 / 45 |
| Las — jar II | 0.028 / 50 | 0.044 / 36 |
| Las — jar III | 0.032 / 45 | 0.052 / 32 |

Program: `deadZoneSevenBandages` (Martwa strefa, Martwa strefa II) no longer holds
`pressure("bandage")`. The round measurement had D-488 failing on those two maps because the
character built for them cannot buy „Ucisk”. `deadZoneTenBandages` keeps it.

Foundation: D-142 takes 0.048 / 33 / first eligible minute 34, with one sentence of rationale. It is
not among rows 1, 7, 10 and 34; those rows keep their numbers, since no number they state changed.

## Last local measurement

Seeds 1-500, `progression`. Tables: `reports/executor-9-progression-12-maps.txt` (before the last
correction of P62; its D-488 line fails on the two maps) and
`reports/executor-9-progression-8-maps.txt` (after it; D-488 none failed).

| Map | With the opener's character | Opener's best |
|---|---|---|
| Las — głębiej | 90.6 % | 93.6 % |
| Las — głębiej II | 84.6 % | 90.6 % |
| Las — głębiej III | 73.4 % | 84.6 % |
| Las — głębiej IV | 62.4 % | 73.4 % |
| Las — jar | 95.4 % (own character 100 %) | 98.8 % |
| Las — jar II | 99.6 % | 100 % |
| Las — jar III | 92.4 % | 99.6 % |
| Martwa strefa | 90.4 % | 100 % (Las — jar) |
| Martwa strefa II | 81 % (own 88.8 %) | 90.4 % |
| Martwa strefa III | 74.2 % (own 79.8 %) | 88.8 % |

Martwa strefa III was measured with the last P62 change not yet in; its best program is P63, which
that change does not touch.

## The measurement the orchestrator runs

At `f9b229ff1` (last commit that changes a number or a program: `5c7dc77c5`), with the same flags
as the round (`measurements/round/measurement.txt`, 37 maps). The whole list, since the changed
maps give practice to the characters of the later ones. It has to show:

- „Harder than the opener: yes” for Las — głębiej, II, III, IV and Las — jar, II, III;
- Martwa strefa solved by a smaller best share than Las — jar;
- every map „Can be solved: yes”;
- the D-488 line „none failed” (the round: 2 failed);
- Las — jar II is harder by 2 map runs of 500 (99.6 % against 100 %, as on `main`). D-448 asks a
  small difference to be measured on other seeds and told to the human.

Not measured locally: the craftsman maps, Las — matecznik, Las — wataha III and the other maps
outside the two tables. Las — młodnik is not tuned.

## Files

Lines added / removed against `2d8813888`:

| File | +/- |
|---|---|
| `src/browser/sim/data/maps.ts` | 7 / 7 |
| `tests/sim/reference-programs.mjs` | 9 / 7 |
| `foundations/decisions.md` | 2 / 2 |
| `tests/sim/combat.test.mjs` | 87 / 120 (before the one-comment commit) |
| `tests/sim/encounters.test.mjs` | 68 / 58 |
| `tests/sim/fox.test.mjs` | 44 / 24 |
| `tests/sim/joined-program.test.mjs` | 2 / 1 |
| `tests/sim/map-card.test.mjs` | 6 / 6 |
| `tests/sim/rare-attack-fixture.mjs` (new) | 8 / 0 |
| `tests/sim/carried-decisions.test.mjs`, `condition-directions.test.mjs`, `judging-whole-take.test.mjs`, `run-record.test.mjs`, `tests/balance/overlay.test.mjs`, `trace.test.mjs` | 1 / 0 each |

Commits: `5c7dc77c5`, `bda75406c`, `f1fd02851`, `f9b229ff1`. The tree is clean.

## Reaches beyond the dispatch

The seven files from `map-card.test.mjs` down in the table are not in *Change* and no later slice
lists them. The new frequency of Las — głębiej broke them: the same files, run with the old
`maps.ts` and programs, passed (110 cases, the 2 failures being those of `fight-turns`).

- `tests/sim/rare-attack-fixture.mjs` lays the old attack of Las — głębiej (fox, 0.01, 180) for the
  cases that read minutes or fights of that map; `encounters.test.mjs` uses it too.
- `map-card.test.mjs` takes the new numbers: mean gap 54.

## Tests rewritten

- `combat.test.mjs`: the fox in place of the wolf where the subject is a weapon or a rule pick, so
  no dodge is drawn. Deleted: the lethal opening strike (the character now acts first) and the
  eight kicks (held by `fox.test.mjs`). „Forty dodges” became a case of the 40-round limit alone.
- `encounters.test.mjs`: the fox in place of the wolf; the case of the discovery pause keeps the
  wolf for its loot.
- `fox.test.mjs`, `joined-program.test.mjs`: the fox's new numbers and moves.

## Checks

| Command | Result |
|---|---|
| Seen failing first: the four old test files of *Change* (from `2d8813888`) on the final code, `node --test` | 39 of 67 fail |
| `heavy.py -- npm run build` | exit 0 |
| `heavy.py -- node --test --test-concurrency=2` with the ten files of *Checks* | 116 cases, 114 pass, 2 fail: two cases of `fight-turns.test.mjs` that Slice 45 owns. They fail the same with the old maps |
| `heavy.py -- node --test` over `tests/sim`, `tests/balance`, `tests/view`, before the fix of the seven files | 9293 cases, 311 fail; outside the slice's list only the seven files above (fixed, rerun green) and the 2 cases of `fight-turns` |
| `python -B .the-way/elements/common/foundation_check.py` | 98 errors, all quotations in test files |

The quotation findings in files no slice of the list owns, all of decisions this slice did not
change: `tests/sim/catch-up.test.mjs:530`, `tests/sim/eating-time.test.mjs:59,77`,
`tests/view/creature-movements.test.mjs:234`, `tests/view/scene-fight-plan-changes.test.mjs:106,369`,
`tests/view/scene-fight-plan.test.mjs` (8 lines). `map-card.test.mjs` is fixed; the D-142 quotation
of `data.test.mjs` is Slice 13's.

Not run: `tests/quality`, `tests/invariants` and the full gate (CI on the request).

## Own-work check

I compared the diff with the slice's goal. The full run of the three test folders came before the
last comment removal; `combat.test.mjs` was rerun after it (18 of 18).

## Other places that state what changed

Searched with `git grep` for the old chances and quiet times outside `tests/`: only D-142, changed.
D-388 points to D-142 and states no number. In tests, comments that still say „the 0.01 chance of
Las — głębiej” while the case passes: `tests/sim/combat-spells.test.mjs:11`,
`dismantle.test.mjs:223`, `great-renewal.test.mjs:248`, `summon.test.mjs:367`,
`flint.test.mjs:272`, `lantern-fire.test.mjs:178`, `catch-up.test.mjs:48`.

## Unread material

For the edit of D-142 I read the record-decision skill and searched
`elements/common/way_of_working.md`, without reading it or the element's template whole.

## Searches not found or unclear

None.

## Questions

1. Las — wataha is not harder than Las — głębiej, which opens it (98.8 % against 90.6 %; on `main`
   61.4 % against 92.2 %). Las — wataha II against wataha (100 % against 98.8 %) and, in the round,
   Las — wilczy trop against Zbocze (48.2 % against 42.6 % with Zbocze's character) fail D-448 too.
   None is among the slice's maps. Recommended: keep them for the measurement at the end of the
   project, which D-448 requires to close it, and tell the human at the merge. Changing them here
   means the numbers of the wolf, hence a measurement of every map, the rewrite of
   `fight-turns.test.mjs` and a new program for Zbocze — stary piec.

## Choices

- Frequency alone, the creatures unchanged. Rejected: a tougher wolf and fox with „Iskra” at 8,
  which I tried; it made wataha harder but failed the reference program of Zbocze — stary piec (13
  of 40 seeds solved). Cost if wrong: question 1 stays open for the end of the project.
- Cold unchanged: from -7 to -15 °C on Las — głębiej the share moved by about 1 point.
- The jar's frequencies are the smaller of two sets measured; the larger (0.045/35, 0.05/32,
  0.056/30) gives wider margins (64 %, 94.8 %, 78.6 %). Cost if wrong: jar II turns out not harder
  on other seeds and takes the larger numbers.
- P62 loses the rule rather than its needs gaining the branch „Ucisk”, which the character's
  practice does not reach.
- A test fixture lays the old attack rather than every case's minutes being moved.

## Problems observed

- With the starting numbers a fight with the fox is so cheap that the maps grow harder only with
  attacks about every 50 minutes, against 280 before. The player meets far more fights on these
  maps.
- A full local `progression` of 37 maps did not end in 30 minutes and was stopped.

## Working copies

`.runs/executor-9/` in the worktree (helper scripts, a copy of the build for measuring, saved
results, logs): removed. No git worktree was made.
