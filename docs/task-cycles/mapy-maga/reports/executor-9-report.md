# Report — executor of slice 9, task mapy-maga

## Status

`done with concerns`

Concerns:

1. The slice fixes a refusal that is not about the new maps and not about suppression: the load
   refused every manual map run completed in the very minute in which a walk ended, on every map,
   so the game wrote a save its own load discarded (D-386). The line stands at the fork point of
   the branch too (`git show 71cb1f1c:src/browser/sim/saved-game.ts`, line 718). The slice's
   *Goal* ("ended, load back from their saved documents as they were") cannot be met on Pustkowie
   or Martwa strefa without it. It widens the admission on every map, so the review and the request
   should see it.
2. `guidelines/coding-saved-game.md` (the paragraph on what the load checks against the data) and
   the row of `src/browser/sim/saved-game.ts` in the trust-boundary table of
   `guidelines/testing.md` do not name the new refusals, the walk rule or
   `tests/sim/saved-game-suppression.test.mjs`. Neither file is in the slice's *Change*, so both
   are left as they were.

## Commits and files

- `4904f3fe` test: the quotation of D-289 begins its binding sentence, no assertion changed.
- `8b3ce975` feat: the load refuses on a suppressing map what only the suppressed skills give, and
  admits a manual map run completed in the minute in which a walk ended.
- Base of the slice: `a603d0b0`. Head: `8b3ce975`.

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/saved-game.ts` | 187 | 43 |
| `tests/sim/saved-game-suppression.test.mjs` | 553 | 0 |
| `tests/sim/suppression-reasons.test.mjs` | 1 | 1 |

`SAVED_GAME_VERSION` stays 15: the shape of the game state does not change.

`saved-game.ts` is the file exception of D-425; the run of the size rule reports nothing.

## The set the load refuses, as `shape`

All of it applies to a map whose data suppress the skill, to a manual map run and to the map run of
an earning loop. On today's data that is Martwa strefa alone. The character's own skills of the map
run, with practice and bought ranks in suppressed trees, and the rules of spells in the copy and in
the programs stay admitted (D-120).

| Place | Refused |
|---|---|
| activity going on | one whose pair of verb and target the map suppresses: `wrap`, `sense`, `renew`, `lightCampfire`, `lightItem` (`spark`, `gust`, `gale` were refused there already as actions of combat) |
| activity going on | `feedCampfire`, where the map suppresses lighting a campfire (it starts only over a burning one, and its end adds to an unlit one, so it would light a fire there) |
| map run `wrap` | any Otulina, of minutes or of blows |
| `campfires` | one with minutes of burning left; an unlit one loads (the character crafts them there) |
| `burningItems` | any |
| map run `practice` | a suppressed tree |
| earning loop `practice` | a suppressed tree (every map run of a loop stands on one map) |
| manual run `minutesByAction` | a count above 0 for an action the map suppresses |
| result: turn of the character | an action the map suppresses (`spark`, `gust`, `gale`) |
| result `outcome` | `characterFled`, where the map suppresses every action whose data end an encounter in flight |
| result `characterFirst` | `true`, where no branch that acts on the map gives the first strike („Rozbłysk”) |
| result `wrap` | any Otulina |
| result `practice` | a suppressed tree |

A turn lost to „Zawierucha” and a turn with no action of the creature follow from the rows above
through the checks that stood before.

Not refused, on purpose (the choices are below): nature energy under the cap, revealed tiles, the
wear of pieces, rule counts and rule starts, minutes counted to `feedCampfire`, the practice of
`stoppedLoops`.

## The walk-end rule

`currentActivity` asked every move's `stepTo` to be a neighbour of the character's tile. Where the
completion falls in the minute in which the walk ends (D-71: the finish applies, then completion is
checked), the map run keeps the finished activity and the character already stands on `stepTo`.
The load now asks distance 0 where the run is completed and the activity's `endMinute` equals the
completion minute, and distance 1 everywhere else.

Found by loading game-made runs before the fix: on the base of the slice an exploration run refused
the saves of Pustkowie seeds 5 and 10 and of Martwa strefa seed 6, traced to `currentActivity`, and
the new test fails there at Pustkowie (seed 5).

## Checks

Written first, on the code of the base `a603d0b0` (only the new test file added):

| Run | Command | Exit | Result |
|---|---|---|---|
| base, first version of the test | `npm test -- tests/sim/saved-game-suppression.test.mjs` | 1 | 1 pass, 4 fail. The case of admission failed on its own precondition: it waited for an encounter on Pustkowie, which no creature attacks. A fault of my test, corrected. |
| base, the test as committed | the same | 1 | 2 pass, 3 fail, each failing assertion the expected one |
| after the code | the same | 0 | 5 pass |
| at the head, after the mutants were restored | the same | 0 | 5 pass |

Results of each case of the new file on the base (the test as committed), and under the two mutants:

| Case (short) | Base `a603d0b0` | After |
|---|---|---|
| game-made map runs on the two maps load back | pass | pass; fail under mutant A |
| a run completed as a walk ended loads back | **fail** (`wasteland`: refused) | pass |
| what only a suppressed skill gives is refused | **fail** (`activity „wrap” going on` admitted) | pass |
| spell minutes and loop practice are refused | **fail** (`a minute of „wrap”` admitted) | pass |
| no value a document can hold throws | pass | pass; fail under mutant B |

Invariant tests (`save-version`) that pass on the base were seen failing once, same command, the
code restored with `git checkout -- src/browser/sim/saved-game.ts` after each:

- Mutant A (`agreeFiresWithMap` refusing an unlit campfire too, `minutesLeft >= 0`): exit 1; the
  admission case failed at `a campfire crafted on Martwa strefa`, and the sweep case at its
  precondition.
- Mutant B (`String(value)` before `oneOf` in `combatOutcome`): exit 1; the sweep case failed with
  `Got unwanted exception: game.run.lastCombat.result.outcome`, `TypeError`.

Both cases pass on the base and after the code.

Slice's *Checks*, at the code as committed:

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/saved-game-suppression.test.mjs` | 0 | 5 pass |
| `npm test -- tests/sim/saved-game.test.mjs` | 0 | 60 pass |
| `npm test -- tests/sim/saved-game-spells.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | 0 | 3 pass |
| `npm test -- tests/sim/saved-game-pieces.test.mjs` | 0 | 14 pass |
| `npm test -- tests/sim/weapon-wear.test.mjs` | 0 | 12 pass |
| `npm test -- tests/sim/suppression-reasons.test.mjs` | 0 | 9 pass |
| `python -B .the-way/elements/common/foundation_check.py` (at head) | 0 | 0 errors |

On the base the foundation check printed `tests/sim/suppression-reasons.test.mjs:185: the quotation
does not begin a sentence of D-289`, `1 error` (the command was piped into `tail`, so its exit code
was not captured).

The other test files that import `saved-game.js`, one `npm test -- <file>` each, all exit 0:
`tests/sim/` pressure (16), team (27), program-list (34), previous-programs (31), loop (46),
loop-record (24), judging-record (16), discovery (52), death (33), content-revision (39), catch-up
(35); `tests/view/` uncaught-failure (19), trip (8), scene-picture (79), previous-save (46),
judging-cache-page (6), game-saver (25), end-window-game (27), end-question (17),
combat-line-spells (8), account-screen (133).

On the three files of the slice: `npx prettier --check` exit 0; `npx eslint` exit 0 (run on the
three files); `node tests/quality/eslint-size-rules.mjs` exit 0, 0 functions and files over a
threshold.

Not run: the full gate (`npm test` with no file), by the rule of the session and WAY-160; the
mutation tool, which is the reviewer's.

## Own-work check

Requirement most likely not met: "the load of a saved game admits the game states the game's own
functions make on Pustkowie and on Martwa strefa" — a refusal too wide, or an older check refusing
a state of the new maps.

Check: a probe that saves and loads the game state after every game minute of many runs, manual and
of earning loops, on `wasteland`, `deadZone`, `forest` and `forestRavine`, with a living program
that holds every spell rule and an exploring one, a knowing and a new Understanding, six seeds,
deaths and completions settled. Kept as `reports/executor-9-sweep.mjs` with
`reports/executor-9-trace-build.mjs` (records where a refusal happens) and the output
`reports/executor-9-sweep.log`. To run again: copy both scripts into `.runs/executor-9/`, then from
the root `npm run build`, `node .runs/executor-9/trace-build.mjs`,
`node .runs/executor-9/sweep.mjs`.

Result: exit 0, **89 711 loads, 0 refused**; ends reached: wasteland 18 deaths, 6 completions (1 as
a walk ended), 57 loop ends; deadZone 19, 5, 79; forest 18, 6, 57; forestRavine 24, 0, 81.

Earlier runs of the probe failed for faults of the probe, each corrected: exit 1,
`ProgramCheckError` (a condition value of 100 over its range of 50); exit 0 with 37 116 of 89 790
refused and then 37 037 of 89 711, all of the latter in `uniqueOf` at `game` (the probe wrote a
solved map twice; the former also loaded states with a death not yet settled, which the load refuses
by design).

## Walk of the running product

The change alters behaviour a user sees: which saved games come back. It alters the look of no
screen, so no screenshot was made for the request.

Where: Windows 11, `npm run local` at `https://127.0.0.1:57644`, Playwright CLI 0.1.22, page area of
the ordinary setting (computer layout), a made-up account at `example.test`. Documents composed with
the simulation's functions (`reports/executor-9-walk-states.mjs`, same way to run as above; it
writes one `send-<name>.js` for `playwright-cli run-code --filename`) and sent by the page's own
save request.

| Case | By what | Verdict |
|---|---|---|
| A manual run of Pustkowie completed as a walk ended comes back after a reload | `PUT /api/saved-game`, reload, „Wróć do przejścia” | pass: „Przejście: Pustkowie · minuta 480 · mapa rozwiązana”, then „Koniec przejścia”, „Pustkowie rozwiązane”, „Restart” and „Zakończ”; no sentence of a damaged save |
| A manual run of Martwa strefa after an encounter, with rules of spells, comes back and goes on | the same, then „16×”, „Wznów”, reload | pass: back paused at minute 171, the rules of spells „wygaszone na tej mapie”; it went on to minute 283, and the save the page itself wrote came back at minute 283 |
| An earning loop on Martwa strefa comes back | the same | pass: „Pętla: Martwa strefa · przejście 1 · minuta 201 · domknięte 0” |
| A crafted run of Martwa strefa with an Otulina is refused | the same | pass: „Zapis był uszkodzony i nie dał się wczytać. Zaczynasz od nowa.” and a new game |
| side observation | the pages above | nothing to add |

Console errors: 2 entries at the first opening of the login card, before any account (not read; the
play skill names a 401 and a favicon 404 as ordinary there); `playwright-cli console error` showed 0
after each case.

What I did not check: the phone layout; in the browser, a death on either map and a loop after one of
its ends (the tests and the probe load them); `characterFled`, the other crafted places and any
refusal besides the Otulina in the browser (the tests hold them); a completed run of Martwa strefa
in the browser.

## Choices, with the way rejected and its cost if wrong

1. **Judged by the pair of verb and target** (`suppressedPair`: every skill that grows the pair is
   suppressed). Rejected: `suppressedActionOn` of `understanding.ts`, which judges by the verb alone
   and on a later map suppressing „Wytwarzanie prostych narzędzi” would refuse a game-made
   „Wytwórz — Opatrunek”. No map of today differs, and no test tells the two apart. Cost if wrong:
   a few lines doubling a helper.
2. **`feedCampfire` going on is refused** where lighting a campfire is suppressed. Rejected:
   admitting it, as the activity is no action of a suppressed skill; its end would light an unlit
   campfire and the next save would be refused by this load. Cost if wrong: only a crafted document
   is affected.
3. **Minutes counted to `feedCampfire` are admitted**: the count gives nothing and `feedCampfire` is
   no action of a suppressed skill. Cost if wrong: a crafted record shows such minutes.
4. **Nature energy under the cap is admitted**, though on Martwa strefa nothing spends it. Rejected:
   asking for the cap there, which ties the load to every action that costs energy being suppressed
   and discards every save of that map when the cap rises. Cost if wrong: a crafted save starts the
   mage with less energy, which only a condition „Energia natury poniżej” reads and which comes
   back.
5. **Revealed tiles, wear of pieces, rule counts and rule starts, practice of `stoppedLoops`** are
   admitted: a document does not show that a spell gave them (exploring reveals too, a piece may
   come worn from the chest, a rule of the copy keeps its identity when edited), and `stoppedLoops`
   holds no map. Cost if wrong: a crafted value of these loads.
6. **Practice of a suppressed tree and minutes of a suppressed action are refused** although they
   are records: the practice of a run and of a loop is paid into the character, and the record goes
   on counting. Rejected: admitting them. Cost if wrong: only crafted documents are affected.
7. **The walk-end rule is exact** (distance 0 only for a completed run whose activity ends in the
   completion minute). Rejected: admitting 0 or 1 for any ended run. Cost if wrong: a game-made case
   I did not find would still be refused; the probe found none.
8. **The new quotation of D-289** runs from the start of its first binding sentence to „gałąź
   niewykupiona”;, the clause the case verifies. Rejected: the whole sentence, a much longer line.

Adaptations of the plan: none besides the walk-end rule above. No invariant test of before is
changed; the one changed line of `suppression-reasons.test.mjs` is a `decision:` comment.

## Reaches beyond the dispatch

- The earlier slices' diffs of `src/browser/sim/` and, in it, `understanding.ts`, `run.ts`,
  `combat.ts`, `combat-spells.ts`, `spells.ts`, `program.ts`, `skills.ts`, `loop.ts`,
  `run-record.ts`, `action-targets.ts`, parts of `types.ts`, `game.ts`, `body.ts`, `data/skills.ts`,
  `data/maps.ts`, `data/actions.ts`, `data/campfire.ts`, `data/creatures.ts` — to settle what the
  game can make on a suppressing map.
- `tests/sim/suppression.test.mjs`, the head of `suppression-effects.test.mjs`, lines 370-479 of
  `saved-game-spells.test.mjs`, `understanding-fixture.mjs`, `program-fixture.mjs` — fixtures and
  the form of the sweep of hostile values.
- `.runs/task-cycles/mapy-maga/spec.md`: a search for words of the load (D-386, saved, shape,
  campfire, energy, suppress); the matching lines only.
- D-425 (`foundations/decisions.md:854-871`) and `tests/quality/eslint-size-rules.mjs` — the rule of
  size for `saved-game.ts`.
- `.the-way/elements/decisions/template.md`, the lines on the form of a `decision:` quotation.
- `.the-way/task-cycle/change/slice.md` and `walkthrough.md`, `.claude/skills/loop2-play/SKILL.md`,
  the head of its `compose-state.mjs`, D-417 to D-420 (`foundations/decisions.md:1615-1724`),
  `.gitignore` — the walk.

## Working copies

All stood in `.runs\executor-9\` (exploration, debug, probe and
walk scripts, a traced copy of the built simulation, logs) and
`.playwright-cli\` (the browser tool's files). Both directories
were removed. The local start was ended with `npm run local:stop` and the browser session closed.
Kept beside this report: `executor-9-sweep.mjs`, `executor-9-trace-build.mjs`,
`executor-9-sweep.log`, `executor-9-walk-states.mjs`. No remainder.

## Unread material

none

## Searches not found or unclear

- "A map run of an earning loop ... ended": a saved document with an ended map run of a loop is
  `shape` (D-241), and `passLoops` and `catchUp` take an end in the step that reaches it. I read
  "ended" for a loop as the loop after an end of its map run was taken (a completion and a death),
  and tested that.
- "Where it holds what only the actions or the branches of that skill give there and the simulation
  would carry it on": which records count as carried on is not said; the table above gives my
  reading, choices 3 to 6.
