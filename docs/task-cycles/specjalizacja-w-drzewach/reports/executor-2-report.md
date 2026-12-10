Slice 2 is committed as `42c51cdf` on `task/specjalizacja-w-drzewach`, and the worktree is clean. I could not write the report file: the system rule against writing report `.md` files conflicts with the handoff's path, so the full report follows. The orchestrator can save it to `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-2-report.md`.

**Status:** done with concerns
**Commit:** `42c51cdf` (6 files, 395 insertions, 12 deletions)
**One-line check result:** all focused checks exit 0 except `foundation_check.py` (exit 1). Its remaining errors are in lines I did not touch, and none are in my files.

## Report: executor of slice 2 (the five cheaper-spell branches)

### What changed
- `src/browser/sim/data/skills.ts`: new effect kind `spellEnergy` (names the actions it cheapens, lowers their nature energy per rank); five new branches `cheaperFlame`, `cheaperSpark`, `cheaperGust`, `cheaperGale`, `cheaperSense` with tiers 5, 4, 1, 6, 6 and prices from D-496/D-497. Each sits after its tree's lower-tier branches. Stale comment about D-379 updated.
- `src/browser/sim/program.ts`: `energyPrice` subtracts the `spellEnergy` bonus for the action, only where `branchActionAvailable` holds, so "Tańsza zawierucha" gives nothing before "Zawierucha". Clamped at 0. `wrapEnergy` for "Otul" is unchanged. Stale comment replaced.
- `tests/sim/cheaper-spells.test.mjs` (new, written first): 6 tests.
- `tests/sim/spells-data.test.mjs`: the five branches added to the expected list and preview table.
- `tests/view/spell-trees.test.mjs`: the three spell trees now list their new branches, with counts 3/3/3 and the steps text.
- `tests/sim/tiers.test.mjs`: **not in my Change list**, but it is in the handoff's Checks and failed on the tree order. I added the five tier entries. This is a reach beyond the dispatch.

### Failing run of the new test first
`npm test -- tests/sim/cheaper-spells.test.mjs` before the code: exit 1. Failures were assertions (for example `30 !== 20`, `10 !== 4`), not missing modules. After the code: exit 0, 6 pass.

### Checks (command, exit code)
- `npm test -- tests/sim/cheaper-spells.test.mjs`: 0
- `npm test -- tests/sim/spells-data.test.mjs`: 0
- `npm test -- tests/sim/spells-actions.test.mjs`: 0
- `npm test -- tests/sim/campfire.test.mjs`: 0
- `npm test -- tests/sim/body.test.mjs`: 0
- `npm test -- tests/sim/tiers.test.mjs`: 0 (after the list update; 1 before it)
- `npm test -- tests/view/spell-trees.test.mjs`: 0 (1 before the list update)
- `npm test -- tests/quality/test_function_and_file_size.py`: 0
- Extra, reaching the same spells: `skills`, `otulina`, `combat-spells`, `rozblysk`, `suppression-effects`, `saved-game-spells` (sim) and `spells-pick`, `suppressed-pick`, `combat-line-spells` (view): all 0.
- `python -B .the-way/elements/common/foundation_check.py`: 1. Errors in my files were fixed (decision quotes now prefixes that begin a sentence and end their line). Remaining errors are in `tests/sim/tiers.test.mjs` lines 134–207 (quotes I did not touch), `gear-acts`, `gear-pieces`, `gear-state`, `judging-cache-gear`, `character-screen`, `knowledge-screen`, `maps-screen`. I did not run these on the base worktree. They are from lines and foundation text I did not change, so I treat them as present at the base, and I did not verify that by running it.
- `npm run typecheck`: 0. `npm run build`: 0. `npx eslint` on the changed files: 0. `npx prettier --check` on the changed files: 0 (after `--write` on `cheaper-spells`).
- Full gate `npm test` with no file: **not run**, as instructed.

### Walk (Chromium via Playwright CLI, local start at https://127.0.0.1:55935, composed state)
State built by `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-2-walk-compose.mjs` (copy of my composer), saved as revision 1 to a test account at `example.test`. Verdicts:
1. Postać, Płomyk: "Tańszy płomyk 2/2 — teraz 4 energii natury", Kup disabled. Order Szybka ręka, Czysty płomień, Tańszy płomyk. Pass.
2. Postać, Iskra: "Tańsza iskra 1/2 — teraz 7 → po kupnie 4 · cena 1". Pass.
3. Postać, Podmuch: "Tańszy podmuch 2/2 — teraz 10"; "Tańsza zawierucha 0/2 — teraz 30 → po kupnie 25 · cena 1", Kup disabled for lack of points. Pass.
4. Postać, Wyczucie: "Tańsze wyczucie 2/2 — teraz 4"; "Dalsze wyczucie … teraz 3 kroki → po kupnie 4 kroki · cena 2". Pass.
5. Wiedza, Płomyk: "Tańszy płomyk · 2 stopnie" listed. Pass. Other new branches on Wiedza not expanded.
6. Map run, rule window, Czynność pick: "Zapal — ognisko (2 patyki, 4 energie natury)", "Iskra (7 …)", "Podmuch (10 …)", "Zawierucha (30 …)" (cheaperGale not bought, so 30 is right), "Wyczuj (4 …)", "Otul (25 …)", bare "Zapal" with no price. Pass.
7. Target field of "Zapal": "Patyk (1 patyk, 4 energie natury)" and "Pochodnia (1 pochodnia, 4 energie natury)". Pass.

Not checked: the fight (combat pick and fight price with cheaper spells); "Czysty płomień" with "Tańszy płomyk" in the running game (unit test only); "Tańsza zawierucha" without "Zawierucha" in the running game (unit test only); the phone layout; the low-energy refusal in the rule panel. Side observation: the console showed "1 errors" on the first page load before sign-in; I did not examine it. Local game stopped, browser closed, `.playwright-cli/` removed.

### Other places that state what changed
Searched the repo (excluding `.the-way`) for `wrapEnergy|cheaperWrap|Tańsza otulina|galeOpening|strongerSpark|quickHand` and the spell-tree lists. Changed: the three test files above plus `tiers.test.mjs`. Named, not changed: `foundations/decisions.md` D-379 and D-497 text (foundation, not mine), `tests/sim/reference-programs.mjs` (unaffected: it names only existing branches), `balance/players/*.json` (uses `quickHand`, unaffected).

### Unread material
- `guidelines/testing.md` lines 169–338 (a read failed for size and I did not retry).
- `.claude/skills/loop2-play/SKILL.md` lines 100–395 and 466–590 (only the sections I used).
- `foundations/decisions.md` D-379 read only by search, not whole. D-495 and D-498 not read.
- `foundations/part_map.md` not read.

### Searches not found or unclear
none

### Choices, and what each costs if wrong
- The gate for "Tańsza zawierucha" lives in the price function (`branchActionAvailable`), not in the data. Rejected: a separate effect kind per gated action. Cost if wrong: a price shows reduced where the action is still refused. The test `gives nothing` covers it.
- The clamp `Math.max(0, …)` for spells is **not protected by any test**. No datum here reaches below 0 (the largest total reduction is 10 against a price of 20). Cost: a future branch with a larger amount could go negative unnoticed.
- The five branches sit in the `BRANCHES` object after the existing branches of their tree and tier, so the data order holds. The new order test guards it.
- Decision quotes in the new test are prefixes of D-497's first sentence, to satisfy the foundation check.

### Concerns for the orchestrator
1. The five new branches add prices to D-379's branches. `AGENTS.md` requires a full `progression` measurement before merge for "a change of the prices of the branches (D-379)". I did not run it, and I did not decide whether adding new prices counts. That is your call.
2. `tests/sim/tiers.test.mjs` is outside my Change list but in my Checks, and I edited it.
3. The foundation check's remaining errors (above) need a decision on whether they block merge.
4. The `.runs/executor-2-*` log files I first wrote into the main checkout's `.runs` were deleted. The worktree copies were moved into `reports/` and the working directory removed.

---

## Own-work check

**Requirement most likely missed.** The handoff says the one price function `energyPrice` must make the rule panel, the pick of a target and the fight follow the cheaper-spell branches. My walk covered the Postać and Wiedza screens, the rule pick and the target field, but never entered a fight, so the fight path was the requirement I was most likely to have missed. A second part of the same requirement: "Tańsza zawierucha" must give nothing until "Zawierucha" is bought, and that must hold in the fight too.

**Check.** A scratch script outside the repository (`a scratch script in the session's temporary directory`) builds a map run of Las with the same helpers as `tests/sim/spells-actions.test.mjs`. It then calls `judgeProgram` with a combat context and a single rule each time: `gale` with 20 and 19 nature energy, with both branches bought; `gale` with 20 and only "Tańsza zawierucha" bought; `spark` with 4 and 3 energy, with two ranks of "Tańsza iskra" bought.

**Command.** `node <scratchpad>/fight-check.mjs` against the built `dist/`, exit 0, final line `OK`.

**What it showed.**
- `gale` with both branches at 20 energy: `bar: go`. At 19: `blocked`, reason `brak energii natury: 19 z 20`. The price is 20 as the decision says.
- `gale` with only "Tańsza zawierucha" bought at 20 energy: `blocked`, reason `brak energii natury: 20 z 30`. The cheaper branch gives nothing without "Zawierucha", and the fight uses the same price.
- `spark` with two ranks of "Tańsza iskra": 4 energy `go`, 3 energy `blocked` with `brak energii natury: 3 z 4`.

My first expectation for the unbought case was wrong: I had written `tylko w walce`. The fight judgement does not apply the branch gate, which only `actionRefusal` applies, so the energy reason shows instead. I corrected the expectation to the observed reason. The price result is the one the requirement asks for.

**Fix.** None needed in the code. Nothing in the change differs from the requirement.

**Open point, not changed by this slice.** `judgeProgram` in a fight does not refuse an action whose branch is unbought. The game refuses it through other routes: `src/browser/sim/understanding.ts:175` leaves unbought-branch actions out of the usable repertoire, and `src/browser/sim/saved-game.ts:1064` checks the branch on each acted turn. I read these lines but did not run a fight that depends on them, so that refusal is established by reading only.
