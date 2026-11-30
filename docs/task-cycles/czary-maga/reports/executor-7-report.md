# Report — executor of slice 7 of `czary-maga` (the spells as actions of a program)

## Status

`done` — every check of the slice's *Checks* passes. Two open points stay for later slices (see *Open points*).

## Commits (on the base `f01ba35e`)

| Commit | What |
|---|---|
| `50ec8727` | `test:` `tests/sim/spells-actions.test.mjs` written first and failing, and the file added to `tap.testFiles` of `stryker.config.json` |
| `4c9cd867` | `test:` additions to `tests/sim/saved-game-spells.test.mjs`, written first and failing |
| `8bbb2c3d` | `feat:` the six source files |
| `ce44ab0c` | `test:` `tests/invariants/test_program_closed_lists.py`: the six kinds in the list written out in the test and in its valid program, and the docstring naming `renew` and `sense` among the kinds with a target (applied from the probe diff, as the orchestrator directed) |

## Files changed (added / removed lines, `git diff --numstat f01ba35e HEAD`)

| File | + | − |
|---|---|---|
| `src/browser/sim/program.ts` | 72 | 11 |
| `src/browser/sim/programs.ts` | 9 | 0 |
| `src/browser/sim/run.ts` | 4 | 1 |
| `src/browser/sim/saved-game.ts` | 3 | 0 |
| `src/browser/sim/types.ts` | 8 | 1 |
| `src/browser/sim/understanding.ts` | 3 | 1 |
| `stryker.config.json` (the reach the handoff allows) | 1 | 0 |
| `tests/invariants/test_program_closed_lists.py` | 14 | 1 |
| `tests/sim/spells-actions.test.mjs` (new) | 474 | 0 |
| `tests/sim/saved-game-spells.test.mjs` | 236 | 0 |

## What was made

- `types.ts`: `CombatVerbKind` gains `spark`, `gust`, `gale`; the six kinds of `Action` (slice 1 put them in) get a doc line each.
- `programs.ts`: `checkAction` takes `wrap`, `spark`, `gust`, `gale` (built from the kind alone), `sense` with a resource of the maps (`checkResource`, as `gather` and `patrol`) and `renew` with `checkTarget` (the targets of the mark of repair).
- `saved-game.ts`: `COMBAT_VERBS` holds the three, so they are verbs of a turn (`isTurnAction`) and refused as the activity going on (`currentActivity`). No version raise. The branch check of „Zawierucha” was already in `characterAction` (`branchActionAvailable`).
- `understanding.ts`: `actionInRepertoire` and `undiscoveredPart` count the resource of `sense` as that of `gather`.
- `run.ts`: `startActivity` gives `wrap`, `sense`, `renew` the minutes of their data; `finishUse` reads the price with the character's skills.
- `program.ts`: `natureEnergyCost(action, skills)` (signature change; its two callers are `actionRefusal` and `finishUse`) and the shared `energyPrice` also feed `actionPrice`, so the refusal, the feasibility, the payment and the price of the rule panel read one number: the data's price, less 5 a rank of „Tańsza otulina” (`skillBonus(skills, "wrapEnergy")`) for `wrap` only. New `senseRadius(skills)` (exported; slice 8 needs it): the data's radius plus `skillBonus(skills, "senseRadius")`. New `worldRefusal` cases: `sense` → „wokół wszystko odkryte” where no unrevealed tile lies within the radius by `hexDistance`, the character's own tile included; `renew` → „nic do naprawy” unless the main hand holds the named item and the piece has lost at least one blow; `spark`, `gust`, `gale` → „tylko w walce”. The world's reasons stand before the energy through the existing order of `actionRefusal`.

## Checks (command, exit code)

Written first and failing:

| Command | Exit | Result |
|---|---|---|
| `node scripts/test-node-file.mjs tests/sim/spells-actions.test.mjs` (before the code, after `npm run build`) | 1 | 11 of 13 cases failed, each at its assertion or at the check's refusal of the kind; saved in `reports/executor-7-spells-actions-failing-run.txt`. The two that passed (the check refusing „Wyczuj — Opatrunek”; the energy refusal of „Otul”) hold for a reason that already stood before the code: the check refused every spell kind and the energy refusal existed |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` (before the code) | 1 | 3 of 13 failed (the three turns loading, the „Zawierucha” branch case, an ordinary spell as the activity going on); saved in `reports/executor-7-saved-game-spells-failing-run.txt`. The refusal cases passed before the code because everything was refused as `shape` |

After the code (final run in `reports/executor-7-final-checks.txt`):

| Command | Exit |
|---|---|
| `npm run build` | 0 |
| `node scripts/test-node-file.mjs tests/sim/spells-actions.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game-spells.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/program.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/conditions.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/rule-signs.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/repertoire.test.mjs` | 0 |
| `node scripts/test-node-file.mjs tests/sim/saved-game.test.mjs` | 0 |
| `python -B scripts/test.py tests/invariants/test_program_closed_lists.py` | 0 (all 4 cases; run after commit `ce44ab0c`; before it, exit 1 on the base and on my source change alone) |
| `python -B scripts/test.py tests/quality/test_quality_invariants.py` | 0 |
| `python -B scripts/test.py tests/quality/test_function_and_file_size.py` | 0 |
| `python -B scripts/test.py tests/quality/test_mutation_test_selection.py` | 0 |
| `npm run typecheck` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 (0 errors) |

Also run, beyond the *Checks* (tests of the code touched), all exit 0: `tests/sim/` `actions`, `action-targets`, `combat`, `campfire`, `craft-and-tend`, `copy-actions`, `gear-combat`, `gear-acts`, `pressure`, `spells-data`, `spells-discovery`, `previous-programs`, `saved-game-pieces`, `run-record`, `discovery`, `skills`, `program-counts`, `weapon-wear-runs`, `rules`, `purity`, `tending`; `tests/view/` `rule-window`, `rule-signs`, `gear-rule-panel`. ESLint and `prettier --check` on the changed files: clean.

Failing on the base and after, with the same failures (measured by stashing my source change on the base and comparing the `✖` lines): `tests/view/program-editor.test.mjs` (5 failures), `tests/view/rule-editor.test.mjs` (3), `tests/view/program-panel.test.mjs` (1). They are the editor's cases of later slices (the five named groups of D-290, „every program the editor builds passes setProgram”, the first-chill rule); not this slice's fault.

## Plan/code mismatch resolved by the orchestrator

**`tests/invariants/test_program_closed_lists.py` failed on the base too.** The tripwire of that test (`ACTION_KINDS`, transcribed from the data, "update ACTION_KINDS through a foundation step") fails since slice 1 put the six kinds in `ACTIONS`: "the data lists the action kinds [25 kinds], the check writes out [19]". The same message on the base (measured by stashing the source change). My *Goal* does not announce it and the file is not in my *Change*, so I did not edit it (`slice.md`: a failing test on the base is not a failing check of the slice, and is not made to pass outside the *Change*). The slice's *Checks* hold it, so the plan seems to expect it green after this slice. Measured instead: with `ACTION_KINDS` and the program `VALID` extended by the six kinds, the other three cases and the tripwire all pass against my code (exit 0, the four tests ran), which shows the check and the load accept the six kinds as the invariant demands and still refuse the unlisted ones. The diff of that probe is `reports/executor-7-closed-lists.diff` (a transcription of six names and six rules; the test file was restored before any commit). The orchestrator then gave the file to this slice (the cause lies in the requirement: *To do* 1 and 10, rows 1 and 16 — new actions of a program, so the invariant's list of kinds follows) and put it in the *Change*; I applied the probe diff, added `renew` and `sense` to the docstring's sentence on the kinds that take a target, and re-ran it: exit 0, all 4 cases pass. Committed alone as `ce44ab0c`.

## Open points

**1. The energy of the three combat spells inside a fight is not read by this slice** (the orchestrator: slice 10's, combat). `combatRefusal` (`program.ts`) lets an action with `combat` pass, so in a fight a program rule with `spark`, `gust` or `gale` is not refused for lack of nature energy, nor is the energy taken; „Iskra” already deals the 6 damage of its data. My *Goal* gives outside combat only („tylko w walce”), and the effect and payment inside a fight read as slice 9's. If slice 9 does not carry the energy refusal into `combatRefusal`, the three spells are free in a fight.

**2. The payment of an ordinary spell is unobservable here** (the orchestrator: slice 8's). `finishUse` now reads the price with the character's skills, but no ordinary spell lands an effect yet, so `landUse` returns the state unchanged and nothing is paid (as the *Goal* says); no test of this slice can show whether `finishUse` reads the ranks of „Tańsza otulina”. Slice 8's test of the payment must hold the ranks of „Tańsza otulina” (mutation: `natureEnergyCost(action, {})` in `finishUse` is not caught today).

## Own-work check

Requirement judged weakest against the passages: row 14 / D-380 and the second *To do* paragraph on „Odnów” — „nic do naprawy” for „an empty hand, another item in it and a piece with no wear”, and the world's reasons before the energy for „Wyczuj” and „Odnów”.

- Check: the case `„Odnów — Tłuk” reads „nic do naprawy” with an empty hand, another item in it and a club not worn…` (hand empty, stick in hand, club worn 0, club worn 1 and 12 → carried out) and `a reason of the world stands before the lack of nature energy…` (no energy with nothing to reveal or renew, and energy 0 with a worn club reading „brak energii natury: 0 z 15”).
- It showed: all hold. A further reading of the code showed that `renewRefusal` calls `blowsLostIn`, which throws where the hand names a club and the piece list holds none — the same exposure `repairRefusal` has, which the load of a saved game rules out (a hand holds a piece exactly where the item is kept piece by piece).

Second requirement: „An ordinary spell that ends still changes nothing and pays nothing”. Probe `reports/executor-7-probe-spells.mjs` (run from `.runs/executor-7/` with `node probe-spells.mjs`, against `dist` of the final code): „Otul” and „Wyczuj” end after 5 game minutes, „Odnów” after 10, with the energy 100 → 100, no tile newly revealed, no practice, no Otulina, the club's wear unchanged at 3.

Mutation in the head: the discount applied to every spell (caught: the prices of the other nine kinds), `<=` against `<` of the radius (caught: 2 steps carried out, 3 refused), own tile left out of the radius (caught), `held === item` left out or `> 0` made `>= 0` of „Odnów” (caught: empty hand throws, club worn 0 refused), a combat spell missing from the verbs of a turn or the branch check dropped (caught by the load cases), the minutes of `wrap`/`sense`/`renew` missing (caught: a wait of 1 minute), `sense` missing from the repertoire (caught), the payment's price not reading the ranks (not caught, open point 2).

## Walk of `walkthrough.md`

The slice alters what a user sees: before it the check of a program refused every spell kind, so a rule of „Otul” could not be kept. Real browser, Chromium through Playwright CLI at `https://127.0.0.1:<port>` of `npm run local` in this worktree, one account of a made-up address, Skraj lasu, one character; started and stopped by the way of `loop2-play`.

| Case | By what | Verdict |
|---|---|---|
| The first chill reveals „Otul” (slice 5's), the editor offers it in „Czary” with its price | the editor of the running game after the chill at minute 84 | pass: „Otul (25 energii natury)”, 5 min |
| A rule „Zawsze → Otul” is accepted (changed from „Eksploruj”) | the rule window | pass: chronicle „Zmieniono regułę 1.2: „Zawsze → Eksploruj” na „Zawsze → Otul””, no error |
| The character starts „Otul” by the rule and it lasts 5 game minutes | the chronicle and the minute line at 1× | pass: „Otul” at 104 and again at 109; the rule counted 1× at 104 |
| Nothing is paid and nothing changes at its end | the energy button | pass: „Energia natury 100” before and after (as the slice's *Goal* says) |
| A rank of „Tańsza otulina” shows 20 in the panel | — | unchecked: no rank can be bought in a map run where no spell has an effect yet, since the practice of „Otul” comes with a successful effect (slice 8) |
| Side observation: choosing „Wyczuj (10 energii natury)” in the rule window | the rule window and the console | the editor builds a rule of „Wyczuj” with no resource; the check refuses it and the page logs one `uncaught … place=view/last-resort.installLastResort`. Not caused by this slice: before it the check refused the kind, so the same choice failed the same way; the pick of its target is the view's later slice |

What I did not check: the phone layout, „Odnów” and the three combat spells in the browser (no way to a worn club or to a fight within the slice's behaviour), a saved game reloaded in the browser after the spells (covered by the load tests), the two console lines `401 /api/account` (before sign-in) and `404 /favicon.ico`, which are not of this slice.

No screen changed in its look (the price text, the group „Czary” and the 5-minute label were already drawn); no screenshot taken, so `ui_check.md` has no artifact to keep.

## Reaches beyond the handoff

- `stryker.config.json`: the new test file added to `tap.testFiles` (allowed in the handoff).
- Read beyond what the handoff names: `foundations/decisions.md` D-140 (the paragraph "Combat verbs can be carried out only in combat", to quote it in a test), D-120 (its sentence, copied from `tests/sim/actions.test.mjs`) and D-379 (its first sentence), each by its heading and sentence; `src/browser/sim/action-targets.ts`, `skills.ts`, `wear.ts`, `run-record.ts`, `data/actions.ts`, `data/skills.ts`, `hex.ts`, `data/balance.ts`, `data/maps.ts` (to read the helpers the code calls); `.claude/skills/loop2-play/SKILL.md` (the way to the running product, lines 1–260); `tests/invariants/test_program_closed_lists.py` (its tripwire, before the orchestrator gave it to the slice); `.the-way/elements/common/foundation_check.py` around `check_decision_line` (to know how a `decision:` quotation is matched). These gaps are small; none changed what the work means.

## Working copies

- `.runs/executor-7/` (outputs of runs, the probes, snapshots of the browser session): removed. What the report needs is kept in `reports/` as `executor-7-closed-lists.diff`, `executor-7-probe-spells.mjs`, `executor-7-spells-actions-failing-run.txt`, `executor-7-saved-game-spells-failing-run.txt`, `executor-7-final-checks.txt`.
- `.playwright-cli/` (the session files of the CLI) and `.runs/local-start/31312-62800-908fcff605395536/` (the database of my start): removed; the start stopped with `npm run local:stop`, the browser closed.
- `node_modules` (the junction) untouched. No git worktree made. Nothing remains.

## Unread material

none — every file, entry and passage the handoff names was read whole: the method files, the five guideline files (`testing.md` in two reads), the passages and entries it copies (D-23, D-25, D-26, D-177, D-380, D-289, D-310, D-363, D-145, D-144 and the two invariants) came with the handoff; of those I also opened D-380, D-310, D-177, D-25, D-363, D-289 in `foundations/decisions.md`. D-23, D-26, D-145, D-144, `program-rule-pick` and the `simulation` part map were read as the handoff gave them, not reopened in the file.

## Searches not found or unclear

- The plan's section for slice 9 is not in the handoff, so whether it carries the energy refusal of the combat spells into `combatRefusal` is unknown (open point 1).
- Whether the plan means the invariant test `test_program_closed_lists.py` to be updated by this slice or by a foundation step is unclear (the mismatch above); the file's tripwire says "through a foundation step".

## Choices (way rejected, cost if wrong)

- **`natureEnergyCost` takes the skills (signature change), one `energyPrice` for the refusal, the payment and the price.** Rejected: a second function for the price of the panel — two numbers that can part. Cost if wrong: the two callers and the view's `actionPrice` readers, which already pass the skills, so none.
- **The discount is written as `kind === "wrap"` with `skillBonus(skills, "wrapEnergy")`.** Rejected: reading the discount from the branch's effect with the action it names (the effect `wrapEnergy` names no action, as `duration` does). Cost if wrong: a second spell with a bought discount needs the check widened.
- **„Odnów” refuses with the one reason unless the hand holds the very item named and the piece has lost ≥ 1 blow.** Rejected: any item with the mark of repair in the hand — D-380's rationale says another item in the hand reads „nic do naprawy”. Cost if wrong: none while the club is the only target.
- **No test of „an ordinary spell pays nothing at its end”.** Rejected: such a test would pin the interim state slices 8 and 9 replace; a deliberate-decision test checks nothing worth keeping. The probe above shows it; the tests of slice 8 will hold the real payment.
- **The saved-game test does not assert that an extra key on the action of a turn is refused**: the load reads the action through the program check, which builds it from the kind alone and drops a foreign key, as for „Kopnij”; I kept the behaviour of the other verbs. Cost if wrong: a crafted extra key loads and is dropped, nothing leaks into the state.
- **A turn of „Iskra”, „Podmuch” and „Zawierucha” is not refused for a damage other than the one of its data**: the load does not do it for „Kopnij” or „Odskocz” either (it checks only the damage of „Załóż” and „Ucisk”). Cost if wrong: a crafted turn with another damage loads; the turns of a result carry no weight in the later game state.

## Problems as observed

- A page error on choosing „Wyczuj” in the rule window of the running game (walk, side observation), evidence: the console line `[ERROR] uncaught kind=Error code=none place=view/last-resort.installLastResort`; cause guessed (a rule with no resource refused by the check), not verified in the view's code.
