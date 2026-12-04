# Report — executor of slice 1 of the task katalog-przedmiotow

## Status

`done with concerns`. The slice is made and its *Checks* pass. The concern: five test files that
the slice's *Goal* does not name fail after the slice (section "Failing tests outside the Goal's
list"). They pass on the base and pass again once `tests/sim/reference-programs.mjs` names the
targets, which is Slice 4's file, so I did not change it.

## Commits and files

- `acea52f5` feat: „Zjedz”, „Zasil” and „Zapal” are verbs with a target (on `task/katalog-przedmiotow`, over `c8bbbed1`)

| File | Added | Removed |
|---|---|---|
| `src/browser/sim/data/actions.ts` | 15 | 9 |
| `src/browser/sim/data/items.ts` | 17 | 5 |
| `src/browser/sim/program.ts` | 22 | 52 |
| `src/browser/sim/programs.ts` | 5 | 8 |
| `src/browser/sim/run.ts` | 14 | 17 |
| `src/browser/sim/types.ts` | 6 | 3 |
| `tests/sim/action-targets.test.mjs` | 210 | 7 |
| `tests/sim/rule-signs.test.mjs` | 112 | 36 |

`tests/sim/pressure.test.mjs`, which *Change* lists, needed no change: it passes before and after,
and its only mention of the three verbs is the kind `eat` in the list of a group, which stays.

## Tests written first

- `npm test -- tests/sim/rule-signs.test.mjs` before the code: exit 1, 38 pass, 3 fail, each an
  assertion: `brak opału: patyk` for `brakuje 1 × patyk`; `null` for `brakuje 1 × próbka` (the old
  code took the berry for another food); `jeszcze nieodkryte: Zjedz — jagoda` for
  `jeszcze nieodkryte: Zjedz`.
- `npm test -- tests/sim/action-targets.test.mjs` before the code: exit 1, 15 pass, 5 fail, the five
  new cases (targets, program check, price, end of the action, end without the target).
- No invariant test written or changed.

## Checks on the commit

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/sim/rule-signs.test.mjs` | 0 | 41 pass |
| `npm test -- tests/sim/action-targets.test.mjs` | 0 | 20 pass |
| `npm test -- tests/sim/pressure.test.mjs` | 0 | 16 pass |
| `npm test -- tests/sim/actions.test.mjs` | 0 | 35 pass |
| `npm test -- tests/sim/program.test.mjs` | 0 | 19 pass |
| `npm test -- tests/invariants/test_simulation_type_check.py` | 0 | 4 tests |
| `npm test -- tests/quality/test_function_and_file_size.py` | 0 | 2 tests |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `npm run typecheck` | 0 | |
| `npx eslint` on the 8 changed source and test files | 0 | |
| `npx prettier --check` on the two changed test files, `--write` on the sources with no change | 0 | |

Failed, then passed: the first run of `foundation_check.py` after the code, exit 1, 4 errors, all
"the quotation does not begin a sentence" for new `decision:` lines (two of D-380 in
`rule-signs.test.mjs`, two of D-63 in `action-targets.test.mjs`). I rewrote those lines to begin at
the start of their sentences and removed the two that added nothing; the rerun gave exit 0, 0 errors.

Beside these, one file at a time: all 80 files of `tests/sim/`, the 22 invariant test files of the
part `simulation`, the 19 files of `tests/view/` that the *Goal* names and `gear-words`,
`item-verb-panel`, `judging-cache-gear`, `maps-record` and `spell-trees`, and all 12 files of
`tests/balance/`. Those that fail stand in the two sections below; every other one passes.

Not run: the full gate (the handoff forbids it); the other files of `tests/view/`;
`tests/*.test.mjs` (server); the invariant tests of other parts; the quality tests other than the two
rows above; `tests/deploy/`; `tests/agent_workflow/`; `check_instructions.py`; StrykerJS (the
testing guidelines give it to the reviewer).

## The Goal's list of tests left failing

Each file of the list was run alone after the change.

**Do not fail after this slice**, though the list names them:

- until Slice 3: `tests/sim/repertoire.test.mjs` (34 pass), `tests/sim/suppression.test.mjs` (10 pass)
- until Slice 5: `tests/sim/spells-data.test.mjs` (15 pass), `tests/sim/gear-wear.test.mjs` (16 pass),
  `tests/invariants/test_program_rule_pick.py` (8 tests, OK)
- until Slice 6: `tests/view/scene.test.mjs` (75 pass)
- until Slice 7: `tests/view/suppressed-pick.test.mjs` (5 pass)
- until Slice 9: `tests/view/scene-picture.test.mjs` (79 pass)
- until Slice 11: `tests/view/pressure-pick.test.mjs` (7 pass), `tests/view/repair-pick.test.mjs`
  (5 pass), `tests/view/spells-pick.test.mjs` (10 pass), `tests/view/scene-otulina.test.mjs` (5 pass)

**Fail, as announced** (failing cases in brackets):

- Slice 2: `saved-game` (27), `saved-game-suppression` (5), `previous-programs` (1)
- Slice 3: `campfire` (19), `skills` (5), `discovery` (2), `gear-state` (2), `gear-combat` (1),
  `body` (1), `acceptance` (1)
- Slice 4: `loop` (2), `trip` (2), `run-record` (1), `judging` (16), `judging-record` (1),
  `content-revision` (35), `craft-and-tend` (1); all twelve `tests/balance/*.test.mjs` fail
  (`agreement` 18, `campaign` 12, `check-map` 6, `cli` 10, `engine` 4, `gear` 2, `loop` 9,
  `overlay` 3, `pieces` 6, `progression-feed` 13, `progression` 18, `trace` 2)
- Slice 5: `test_simulation_inputs.py` (2), `test_program_closed_lists.py` (2),
  `test_minute_span_split.py` (9), `test_map_run_repeatability.py` (3),
  `test_simulation_randomness.py` (3), `spells-actions` (1)
- Slice 6: `chronicle-entries` (1), `tile-list` (4), `status-row` (1)
- Slice 7: `program-editor` (6), `terrain-picture` (6), view `rule-signs` (4)
- Slice 8: `rule-editor` (1), `gear-editor` (1), `end-window-lines` (1)
- Slice 9: `tabs-area` (3)
- Slice 10: `chronicle` (6), `icons` (3)

`program-closed-lists` is an invariant of the foundation: its test fails until Slice 5, because the
valid program of the test holds the former actions with no target.

## Failing tests outside the Goal's list

By `slice.md` these are failing checks of the slice: they pass on the base and the *Goal* does not
announce them by name (it names the readers of `reference-programs.mjs` under `tests/balance/` only).

| File | After the change | On the base `81bfa931` | With the probe |
|---|---|---|---|
| `tests/sim/dead-zone-program.test.mjs` | 0 pass, 2 fail | 2 pass | 2 pass |
| `tests/sim/first-map-balance.test.mjs` | 3 pass, 2 fail | 5 pass | 5 pass |
| `tests/sim/new-account-first-pass.test.mjs` | 2 pass, 1 fail | 3 pass | 3 pass |
| `tests/sim/weapon-wear-runs.test.mjs` | 8 pass, 1 fail | 9 pass | 9 pass |
| `tests/view/maps-record.test.mjs` | 7 pass, 3 fail | 10 pass | 10 pass |

Cause, verified: each imports `tests/sim/reference-programs.mjs`, and each failure read is
`program: item undefined is not a target of the action kind eat`. The probe: in a copy of the built
tree and tests, replace lines 40-42 of `reference-programs.mjs` with
`export const lightItem = { kind: "lightItem", item: "stick" };`,
`export const feedFire = { kind: "feedCampfire", item: "stick" };`,
`export const eat = { kind: "eat", item: "berry" };` and run
`node scripts/test-node-file.mjs <copy>/tests/.../<file>`; all five pass. Slice 4 should hold these
five among its *Checks*.

## Changed expectations of existing tests (cause in the requirement)

- `rule-signs`: „brak opału: patyk” is now „brakuje 1 × patyk” (Choice C3, D-380); „jeszcze
  nieodkryte: Zjedz — jagoda” is now „jeszcze nieodkryte: Zjedz” (the label, Choice C1); the rules
  with the three verbs carry their item; „an action that can start gives no reason” gained the feeding
  at a burning campfire.
- `action-targets`: `eat` left the list of kinds with no target (Choice C1), `lightCampfire` stands
  in its place; the header comment of the file names the new cases.

## Own-work check

Requirement most likely missed: „no price at the verb” for „Zapal”, whose price holds nature energy
besides the piece, with no view file in the slice. Check: a script reading `actionPriceText` of the
built rule panel (and the walk). It showed no price at `eat`, `feedCampfire` and `lightItem`, „2
patyki, 10 energii natury” still at `lightCampfire`, „1 jagoda”, „1 patyk” and „1 patyk, 10 energii
natury” at the targets. The same script showed „Szybka ręka” and „Szybki posiłek” taking a minute off
`lightItem` and `eat` with the stick or berry and with an item the data do not hold.

## Walk

The change alters what the player sees. Where: Windows 11, Playwright CLI session of its own
(Chromium, 1280 x 720), `npm run local` of the commit at `https://127.0.0.1:50879`, an account made
through the login card at `example.test`; states composed with the game's functions and sent by
`PUT /api/saved-game` (skill `loop2-play`), played at 16x and 4x.

| Case | By what | Verdict |
|---|---|---|
| Rule refusals with an empty backpack: „Zasil — Patyk” with no fire, „Zapal — Patyk” on an unrevealed tile, then short of a stick, „Zjedz — Jagoda” short of a berry | rows of the copy in a map run | pass: „tu nie płonie ognisko”, „kafelek nieodkryty”, „brakuje 1 × patyk”, „brakuje 1 × jagoda” |
| Pick of actions: „Zapal”, „Zasil”, „Zjedz” with no price, „Zapal — ognisko” keeps its price | rule panel | pass |
| Pick of the target and chosen action | rule panel | pass: „Zjedz — Jagoda (1 jagoda)” and „Jagoda (1 jagoda)”; „Zasil — Patyk (1 patyk)” and „Patyk (1 patyk)”; „Zapal — Patyk (1 patyk, 10 energii natury)” and „Patyk (1 patyk, 10 energii natury)” |
| Rows of rules name verb and target, no price | rows of the copy | pass |
| „Zjedz — Jagoda” carried out | „Teraz”, backpack, body | pass: berries 3 to 2, satiety 88 to 100 |
| „Zasil — Patyk” carried out | backpack, tab „Teren” | pass: carried twice, the last 2 sticks used, „ognisko — płonie, zostało 51 min” at minute 104 |
| „Zapal — Patyk” carried out | backpack, energy, „Teraz”, „Teren” | pass: sticks 10 to 9, energy 100 to 90, „patyk — płonie, zostało 2 min” |
| New account: discovery of the verb and the rule written from it | discovery band, „Dodaj regułę z tym”, chronicle | pass: „Odkryto: Zjedz, drzewo umiejętności Jedzenie”, rule „Zawsze → Zjedz — Jagoda”, pick of target „Jagoda (1 jagoda)” |
| Chronicle names the actions with their target | chronicle | pass |
| A save holding the new actions loads | reload of the page | pass: the same rules, no „Zapis był uszkodzony” |
| „Wiedza” and the window of the end of a run (a death composed) | both screens | pass: „Zapal — ognisko”, „Zapal”, „Zasil”, „Zjedz”; time shares „Zjedz 15%”, „Zasil 10%”; „Zawsze → Zapal — Patyk” among the rules never carried out |
| Side observation | console | `console error` after the later page loads: 0 messages. The first load, before sign-in, showed 2 console errors that I did not read |

What I did not check: the phone layout (no browser-view file changed, and the longest new text is as
long as the one it replaces); the refusal for want of nature energy in the browser (held by
`rule-signs`); combat and an earning loop; a saved game or a previous save of version 15 that holds
the former actions (left to Slice 2: the version is not raised yet and the reader translates nothing
of the three). Left to later slices, as the plan's list shows: the saved game version and the reader
of previous programs (Slice 2), the reference programs (Slice 4), and whatever of task point 5 is not
in this slice's *Goal* (the descriptions of „Oszczędne dorzucanie” and „Mocniejszy zwój”). Errors
outside the task's scope: none seen.

Screenshots: I looked at the rule panel, the discovery and the end window. None is shown or kept: the
handoff forbids a push, and the place D-418 settles is reached by a push.

## Choices

| Choice | Way rejected | Cost if wrong |
|---|---|---|
| `actionPrice` of the bare „Zapal” (no target) names no nature energy either, so the cell of the verb shows no price (D-363, Choice C2) | keep 10 energy at the bare verb and hide it in the view in a later slice | a later case that asks `actionPrice("lightItem", skills)` for 10 energy (`tests/sim/spells-actions.test.mjs`, `tests/sim/campfire.test.mjs`, `tests/view/program-editor.test.mjs`) must name the target; one line in `program.ts` to undo. `natureEnergyCost`, which the refusal and the end of the spell read, is unchanged |
| The `status` texts of the three rows are „Je”, „Zasila”, „Zapala”, as „Wytwarza” and „Opatruje” | keep „Je jagodę”, „Zasila ognisko”, „Zapala patyk”, false with another target | wording of data no screen draws for these three today |
| `itemFor`, `ItemUse` and `firstItemFor` removed | keep them for the test that calls `itemFor` | `test_simulation_inputs.py` names `itemFor` (lines 102 and 461); Slice 5 takes it out |
| A helper `shortOfOne` serves the three verbs and also „Opatrz” and „Załóż”, which held the same two lines | three more copies | none known |
| The new cases lay a second food, fuel and thing to light on the built `ITEMS` | wait for the catalog's items | none known; ids `probe`, `probeMeal`, `probeLog`, `probeWick` |
| The comment of `FORMER_ACTION_ITEMS` reworded to cover kinds whose name stays | leave „the item each former kind named in its own kind” | none |

Adaptations of the plan: none.

## Other places that state what changed

Searched the repository without `.the-way`, `node_modules`, `.runs`, `dist` for the former labels and
status texts, „brak opału”, `itemFor`, the kinds `eat`, `feedCampfire`, `lightItem`, „first item”,
„picks the pieces”, „campfire and the backpack”, and the decision log for „no test holds” near the
three verbs; `balance/`, `guidelines/` and `.claude/skills/` hold none of the labels or kinds.

Changed (in *Change*): the comments of `data/actions.ts`, `data/items.ts`, `program.ts`
(`actionPrice`), `programs.ts` (`checkAction`), `run.ts` (`landUse`), `types.ts`, and the header of
`action-targets.test.mjs`.

Named only, outside *Change*:

- `src/browser/view/program-editor.ts:129-133`, the comment of `ResourceAction`: „Every other action
  names nothing — … the actions on the campfire and the backpack among them, whose campfire and pieces
  the simulation picks”; no longer true of the three. No announced failing test points a later slice
  at this comment.
- `tests/invariants/test_simulation_inputs.py:102` and `:461` call `itemFor` (Slice 5).
- `foundations/decisions.md`, passages of *Verification* that say no test holds something the new
  cases now hold in part: D-380 (line 8823 onward, the refusals of the three with a target other than
  the berry and the stick), D-63 (about line 6809, the lighting of a thing other than the stick:
  targets, price, end), D-72 (about line 6964, „kafelek nieodkryty” for another thing to light, not
  the passing over by the program), D-177 (about line 7516, the energy refusal of „Zapal” with another
  target), D-363 (line 10862 onward, the price of the three at their targets: the simulation's, not
  the panel's).
- Former labels in tests the later slices hold: `tests/sim/campfire.test.mjs` (162-164, 237, 259, 283,
  578), `discovery.test.mjs` (535, 793), `gear-state.test.mjs` (219, 235), `gear-combat.test.mjs`
  (267), and the failing files of `tests/view/` listed above.

## Reaches beyond the dispatch

- `.the-way/task-cycle/change/slice.md`, `walkthrough.md`, `ui_check.md`: the method.
- D-425 whole: the thresholds that `function-and-file-size` refers to. D-121, D-63, D-72, D-128, D-177
  and D-363 passages: how the rewritten actions are named and what *Verification* leaves unheld.
- Code to see who reads what changed: `sim/skills.ts`, `understanding.ts`, `previous-programs.ts`,
  `action-targets.ts`, parts of `saved-game.ts` and `character.ts`; `view/program-editor.ts`,
  `item-target-pick.ts`, `now-lines.ts`, `discovery-rule.ts`, `scene-picture.ts`; parts of
  `campfire.test.mjs`, `spells-actions.test.mjs`, `view/program-editor.test.mjs`,
  `understanding-fixture.mjs`; `scripts/test.py`, `test-node-file.mjs`, `build.mjs`.
- `.claude/skills/loop2-play/SKILL.md` and `compose-state.mjs`: the walk.
- The user's global rules on scripts and on git, which a hook gave.

## Working copies

All removed. `.runs/executor-1/base/` (a `git archive` of `81bfa931`, compiled with the worktree's
TypeScript), `.runs/executor-1/probe/` (a copy of the built tree and tests with the probe),
`.runs/executor-1/` itself with scripts, composed states and logs, and `.playwright-cli/` were removed
by their full paths. One log first written directly under `.runs/` was moved into the directory at
once. The Playwright session was closed and the local start stopped; `.runs/local-start/` is the
product's own database of that start. `.runs/base/` was not touched.

## Unread material

none

## Searches not found or unclear

- The slice's *Goal* names, among the readers of `tests/sim/reference-programs.mjs` left failing, those of `tests/balance/` only; `tests/sim/dead-zone-program.test.mjs`, `tests/sim/first-map-balance.test.mjs`, `tests/sim/new-account-first-pass.test.mjs`, `tests/sim/weapon-wear-runs.test.mjs` and `tests/view/maps-record.test.mjs` read it too and fail until it is rewritten.
- The slice's *Change* and *Checks* name `tests/sim/pressure.test.mjs`, and I found nothing in it that this slice changes.
- The skill `loop2-play` and D-418 have a screenshot shown by a push to a public repository, while the handoff says not to push; I followed the handoff and showed none.
