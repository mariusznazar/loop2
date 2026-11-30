PASS ce44ab0ca48fc0555d56f1a594af1bf76e3476dd

# Review of slice 7 of `czary-maga` — the spells as actions of a program

- Range: `f01ba35e..ce44ab0ca48fc0555d56f1a594af1bf76e3476dd` (4 commits: `50ec8727` test, `4c9cd867` test, `8bbb2c3d` feat, `ce44ab0c` test); `git rev-parse HEAD` in the worktree is the head given. `.the-way` at `45802dc2`.
- Kind: a planned slice, trust boundary `src/browser/sim/saved-game.ts` (touched: `COMBAT_VERBS`, lines 349-358). Not a fix.
- Counts: blocking 0 · Minor 4 · out of scope 0 (three lines under *Declined to judge*).

## Findings

### Critical

none

### Important

none

### Minor

**M1 — At this head a program may hold „Podmuch” or „Zawierucha”, and the first fight with such a rule throws; „Iskra” in a fight deals its 6 with no nature energy and takes none.** (plan-mandated sequencing; a defect of the state between this slice and slice 10)

- Place: `src/browser/sim/programs.ts:230-235` (the check now takes `spark`, `gust`, `gale`) together with `src/browser/sim/combat.ts:201-231` (unchanged: an action of combat whose data give neither `damage`, `strikes` nor `reducesNextDamageBy` falls into `throw new Error("combat: selected strike has no weapon to strike with")`) and `src/browser/sim/program.ts:727-743` (`combatRefusal`, unchanged: no energy reason in a combat turn).
- What a player would see at this head: after the first wolf attack „Podmuch” is discovered (data `revealedBy: attacked wolf`) and the editor offers it; a rule „Zawsze → Podmuch” is now taken by `setProgram`, and the next attack stops the game minute with an uncaught error — and the saved game keeps the program, so a reload meets the same error at the next attack. Before this slice the check refused the kind, so the error came at the editor instead. A rule „Iskra” deals 6 damage at 0 nature energy and the energy stays as it was, against D-177 („A mage carries out a spell while its nature energy reaches the spell's price”).
- Evidence: probe `.runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs` (run from the worktree root after `npm run build`: `node .runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs`), output: `spark at energy 0: resolved, first action of the character {"ruleId":1,"action":{"kind":"spark"},...,"damage":6,...} energy after: 0`; `gust at energy 100: THROWS combat: selected strike has no weapon to strike with`; `gale at energy 100: THROWS combat: selected strike has no weapon to strike with`.
- Why Minor and not blocking: the slice's *Goal* mandates that the check take the three spells and that combat give them their effects later; the plan's slice 10 (`plan.md:135-143`, a reach named below) gives the turns of the three spells, their energy in the turn, and checks „Podmuch” ending the encounter in flight, „Zawierucha” taking two turns and a mage with 15 energy carrying out one „Iskra” at 10 and passing the next. No commit between this one and slice 10 reaches a player. Becomes Critical if slice 10 does not land as planned. Asked of the orchestrator: carry the probe's three cases (no throw at „Podmuch” and „Zawierucha”; „Iskra” refused below 10 energy and paid) into the review of slice 10 and of the whole change. The executor's own open point 1 names the free „Iskra” but not the throw.

**M2 — A crafted turn of „Podmuch” or „Zawierucha” dealing damage loads, though neither deals any.**

- Place: `src/browser/sim/saved-game.ts:989-991` (`characterAction`: only „Załóż” and the actions that heal must have damage 0), reached by the change at `saved-game.ts:354-356`.
- What is wrong: the data give „Podmuch” (`endsInFlight`) and „Zawierucha” (`losesTurns`) no damage (D-144), and `guidelines/coding-saved-game.md`, *Odmowa zamiast wyjątku*, asks that everything the data do not allow be refused as `shape` („Wolno odmówić więcej, niewolno mniej”). A turn of either with damage 12 loads and would stand in the record of the encounter as such.
- Why Minor: the base already lets „Odskocz” (which deals no damage either) load with damage 12, and lets „Kopnij” load with any damage, so the slice follows a laxity of the load that stands before it (the executor names that choice); the turns of a result carry no weight in the later game state, and a player can only craft their own save. A one-line widening of the check at line 990 to every action of combat that deals no damage — with „Odskocz” it would reach beyond the slice — and one case in `tests/sim/saved-game-spells.test.mjs` would close it.
- Evidence: probe `.runs/task-cycles/czary-maga/reports/review-7-probe-spell-turn-damage.mjs`, output in `review-7-probe-spell-turn-damage.out` beside it: `base, a dodge (deals none) with a damage of 12: LOADED`; `gust with a damage of 12: LOADED`; `gale with a damage of 12: LOADED`; `equip with a damage of 12: refused (shape)` with the control `equip with a damage of 0: LOADED`.

**M3 — No test of this slice shows that the payment at the end of an ordinary spell reads the ranks of „Tańsza otulina”.**

- Place: `src/browser/sim/run.ts:431` (`natureEnergyCost(action, state.character.skills)` in `finishUse`).
- An ordinary spell lands no effect yet, so `finishUse` returns before paying and no test can tell `natureEnergyCost(action, state.character.skills)` from `natureEnergyCost(action, {})`. The executor names it (open point 2) and the *Goal* says an ordinary spell pays nothing in this slice. To be held by slice 8's test of the payment; named here so the review of slice 8 checks that the case with a rank of „Tańsza otulina” is in it.

**M4 — No test holds that „Otul” has no reason of the world: with every tile revealed it could read „wokół wszystko odkryte” and no test would fail.**

- Place: `src/browser/sim/program.ts:534-535` (`case "wrap": return null;`).
- Evidence: StrykerJS (log `reports/review-7-stryker.txt`) — the mutant that removes `return null` under `case "wrap"`, so that „Otul” falls through to the case of „Wyczuj”, survives: every case of `tests/sim/spells-actions.test.mjs` that judges „Otul” uses the fixture's default of every tile unrevealed. With the mutant a mage on a fully revealed map would have its rule „Otul” passed over with „wokół wszystko odkryte”. A case of „Otul” carried out with every tile revealed (e.g. `actionRefusal(mage({ revealed: () => true }), WRAP)` is `null`) closes it; slice 8 replaces the line with „otulina trwa”, so its test may hold it instead.

### Mutation testing (`testing.md`, *Mutation testing*)

`node node_modules/@stryker-mutator/core/bin/stryker.js run --mutate "<the changed ranges of program.ts, programs.ts, understanding.ts, run.ts and saved-game.ts>"` — exit 0, 160 mutants, 144 killed, 16 survived (`reports/review-7-stryker.txt`). Each survivor classified:

- `program.ts:534` — real gap: M4.
- `programs.ts:228` (`case "dodge"` falling through to the spells' `{ kind: value.kind }`) — equivalent: the same action is built.
- `saved-game.ts:350-356`, every `true` of `COMBAT_VERBS` made `false` (7) — equivalent: `isCombatVerb` reads `Object.hasOwn`, never the value.
- `run.ts:168` (`case "equip"`), `understanding.ts:140` (`case "patrol"`), `understanding.ts:256, 259, 261` (the repertoire's check of the action and of `walkTo` and `patrol`) (6) — lines this slice did not change, inside the ranges I gave; outside the slice, not classified further. The lines the slice added there (`case "sense"` in both functions, `case "wrap" | "sense" | "renew"` in `startActivity`, the price in `finishUse` aside) were killed.
- `run.ts:431` — Stryker made no mutant of the argument `state.character.skills`, so the run says nothing of it; M3 stands as the executor measured it by hand.

## Against the task, the foundation and the guidelines

- *Goal* items, each found in the code and a test: the check takes the six spells, „Wyczuj” with a resource of the maps only (`checkResource`, as „Zbierz”), „Odnów” with the targets of the mark of repair only (`checkTarget`), and refuses „Wyczuj — Opatrunek” in a map run and outside one (D-289 row 12); the load takes the three spells of combat among the verbs of a turn, „Zawierucha” only for a character with its branch (`branchActionAvailable`), with no raise of the version (the test pins 15); the repertoire counts the resource of „Wyczuj” (`actionInRepertoire`, `undiscoveredPart`); `startActivity` gives „Otul” 5, „Wyczuj” 5, „Odnów” 10 minutes through `actionMinutes`; `energyPrice` is the one price of the refusal, the feasibility, the payment and `actionPrice` (D-363), „Otul” 5 lower a rank of „Tańsza otulina” (data `wrapEnergy` 5); the reasons „wokół wszystko odkryte” (any unrevealed tile within `senseRadius` by `hexDistance`, the character's tile included — D-25, Q7 a), „nic do naprawy” (the named item in the main hand with at least one lost blow, no threshold — D-145, D-380) and „tylko w walce” stand in `worldRefusal`, before the energy and the branch in `actionRefusal` (D-310 order; row 14; row 4).
- D-25, D-145, D-177, D-289, D-310, D-363, D-380 and the invariants `program-closed-lists` and `program-rule-pick`: the code does what they say for the part this slice reaches; „otulina trwa” is slice 8's as the *Goal* says.
- Changed invariant test: `tests/invariants/test_program_closed_lists.py` (commit `ce44ab0c`) — `ACTION_KINDS` and the valid program gain the six kinds, the docstring names `renew` and `sense` among the kinds with a target. Additions only; no case, control or tripwire weakened; it runs green (4 tests). Its docstring calls such an update „a foundation step for this check”; the orchestrator gave the file to this slice, and the change is a transcription of the data's keys, so I take it as allowed.
- Guidelines: `coding.md` (size rule: the size test passes; no reformatting mixed in), `coding-simulation-module.md` (no new import outside the simulation, no argument changed: `renewRefusal` and `unrevealedWithin` only read), `coding-saved-game.md` (no version raise, consistent with the plan's choice since no document of version 15 lives outside the branch; strictness: M2), `testing.md` (expected values from the data and decisions, the hex distance written out in the test independently of `hexDistance`, data chosen by identifier, `// invariant: save-version` on the new load cases, the new file in `tap.testFiles`). No reserved choice taken.
- Tests fail when the behaviour breaks: the executor's failing runs (11 of 13 and 3 of 13 failing before the code) are in `reports/`; I found no branch or value in the product code made for a test's input.
- Executor's walk: its judgement that the slice changes what a user sees (a rule of „Otul” now kept) agrees with the change; its unchecked cases give reasons. It did not try a fight with a spell of combat, which is where M1 lies.

## Declined to judge

- The page error when „Wyczuj” is picked in the rule window with no resource (executor's side observation): the pick of a target is the view's, slice 11; before this slice the same choice failed the same way.
- The reader of previous programs (`src/browser/sim/previous-programs.ts`, a trust boundary) now takes a program holding a spell from a document of an earlier version, through the same check: outside this slice's *Change*, and such a program is valid under the present rules; slice 6 owns that reader.
- The load taking „Kopnij” and „Iskra” turns with any damage, and „Odskocz” with damage: a laxity of the base, outside the slice (see M2 for the part the slice reaches).

## Checks run (from the worktree root)

| Command | Exit | Result |
|---|---|---|
| `npm run build` | 0 | |
| `node scripts/test-node-file.mjs tests/sim/spells-actions.test.mjs` | 0 | 13 pass |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` | 0 | 13 pass |
| `node scripts/test-node-file.mjs tests/sim/program.test.mjs` | 0 | 19 pass |
| `node scripts/test-node-file.mjs tests/sim/conditions.test.mjs` | 0 | 17 pass |
| `node scripts/test-node-file.mjs tests/sim/rule-signs.test.mjs` | 0 | 40 pass |
| `node scripts/test-node-file.mjs tests/sim/repertoire.test.mjs` | 0 | 34 pass |
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0 | 60 pass |
| `python -B scripts/test.py tests/invariants/test_program_closed_lists.py` | 0 | 4 tests OK |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 | 2 tests OK |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | 0 | 1 test OK |
| `npm run typecheck` | 0 | |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `node .runs/task-cycles/czary-maga/reports/review-7-probe-combat-spells.mjs` | 0 | M1 |
| `node .runs/task-cycles/czary-maga/reports/review-7-probe-spell-turn-damage.mjs` | 0 | M2 |
| StrykerJS on the changed ranges (command above) | 0 | 144 of 160 killed; M4 |

Not run: the full gate (`npm test`), as the handoff forbids it here; the view tests the executor reports failing on the base and after (`program-editor`, `rule-editor`, `program-panel`) — not re-measured.

## Reaches beyond the dispatch

- `.runs/task-cycles/czary-maga/plan.md:135-143` (slice 10) — to know whether the energy and the effects of the spells of combat in a fight are planned (M1). plan.md is named in the handoff as the source of my section.
- `src/browser/sim/combat.ts:105-240`, `src/browser/sim/skills.ts:90-175`, `src/browser/sim/run-record.ts:1-40`, `src/browser/sim/data/actions.ts` (the six spells' rows), `src/browser/sim/data/skills.ts` (the branches `cheaperWrap`, `furtherSense`), `src/browser/sim/understanding.ts:120-150, 240-270`, `src/browser/sim/saved-game.ts:900-1030` — the callers and contracts of the change.
- `tests/sim/saved-game-spells.test.mjs:12-140` (its helpers, for the probe of M2).

## Working copies

- `.runs/review-7/` (outputs of the checks, the two probes and their output, the Stryker log): removed.
- No git worktree was made; the checks ran in the reviewed worktree, whose `git status` stayed clean; the `node_modules` junction untouched. `dist/`, `.runs/stryker/mutation.json` are written by the product's own tools; Stryker removed its own sandbox. Two older sandboxes, `.stryker-tmp/sandbox-97lFrB` and `sandbox-XD8yjD`, stood there before my run and are not mine; left.
- Kept in `reports/` beside this report: `review-7-probe-combat-spells.mjs`, `review-7-probe-spell-turn-damage.mjs` (both run from the worktree root after `npm run build`, as their first lines say), `review-7-probe-spell-turn-damage.out`, `review-7-stryker.txt`.

## Unread material

none — the handoff's method file, passages, foundation entries (D-23, D-25, D-26, D-144, D-145, D-177, D-289, D-310, D-363, D-380, `program-closed-lists`, `program-rule-pick`, part map `simulation`) and guideline files (`coding.md`, `coding-simulation-module.md`, `coding-saved-game.md`, `testing.md` in two reads, `src/browser/AGENTS.md`) were read whole; the executor's report whole.

## Searches not found or unclear

- The handoff's *Read* names D-177 at `decisions.md:7356-7390` and D-23 at `8240-8348` in the plan's section, while its list gives the ranges as they stand now (`7417-7459`, `8323-8374`); I read the latter.
- The worktree path in the handoff reads `the task's worktree` (a lost `\r`); the dispatch message gives `the task's worktree`, which I used.
