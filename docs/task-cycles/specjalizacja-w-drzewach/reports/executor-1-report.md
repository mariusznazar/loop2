# Executor 1 report: slice 1 — the new thresholds, the tiers of today's branches and the refusal of a purchase

**Status:** done with concerns

**Commit:** `1bc8455a` on `task/specjalizacja-w-drzewach` (one commit; worktree clean afterwards).

**Files changed (git diff HEAD~1 --stat):** 11 files, +355 / −65.

| File | Change |
|---|---|
| `src/browser/sim/data/skills.ts` | `tier` field on `BranchDef` (required); tier on each of the 30 today's branches; thresholds of the 14 deepened trees (D-495); „Ucisk” moved before „Szybkie gojenie” |
| `src/browser/sim/skills.ts` | new `tierReached(skills, id)`; `buyBranch` refuses a branch whose tier is not reached |
| `tests/sim/tiers.test.mjs` | new file, 6 tests (see checks) |
| `tests/sim/skills.test.mjs` | curve table moved to D-495 (all 15 trees); point counts and the campfire purchase sequence changed for the new thresholds |
| `tests/sim/spells-data.test.mjs` | five spell trees' thresholds; D-379 → D-495 quotation |
| `tests/sim/tending.test.mjs` | thresholds; `tier` in the three deep-equal branch expectations; D-379 quotations moved to D-495 |
| `tests/sim/pressure.test.mjs` | **not in the slice's Change list** — one line: `tier: 2` in the deep-equal of `BRANCHES.pressure` (adding the field broke it) |
| `tests/sim/saved-game-spells-cast.test.mjs` | Podmuch practice 30 → 55 in three fixtures (Zawierucha's tier 5) |
| `tests/view/character-skills.test.mjs` | last-threshold row of Eksploracja: level 8, „3 pkt”; D-379 → D-495 quotation |
| `tests/view/spell-trees.test.mjs` | Otulina row at 35 practice: 35 / 80, share 0.4375; D-379 quotation of the first paragraph replaced by its present text („Zwinny odskok” price 2) |
| `tests/view/character-screen.test.mjs` | new helper `knowingExplorationAt(practice)`; the three Zwiad tests use 200 practice; `knowingExploration()` stays at 100; labels of points adjusted |

## Choices made

- `tierReached(skills, id)` takes a `BranchId`, mirroring `branchRank(skills, id)`. Rejected: taking a `BranchDef`, which would make callers look the branch up twice. Cost if wrong: a signature change in one or two call sites in Slice 11 or the load.
- `tier` is required on `BranchDef` and written on each branch (no per-skill list of tiers, which the spec rejected).
- Branch key order in `BRANCHES` is the order of the tree: the tending tree now reads `strongerRoll, deftHand, pressure, quickHealing`. This order drives `skillBonus` iteration, so it has no effect on balance (`skillBonus` sums).
- Tier of „Zwiad” is 5 (D-496), though the plan's text says „dziś od poziomu 4” for today's branch; I followed D-496.
- The Zwiad tests in the screen test use 200 practice (4 points). Labels changed to „4 points”; the „points left refuse” assertion became „the one point left buys Wprawny krok”. Rejected: changing the shared fixture to 200, which would break the bar and waiting-practice tests that rely on 100.
- Test changes, each caused by the new curves of D-495 (requirement, not a weakened assertion): thresholds lists; points totals at practice 1000 (campfire 4 → 7 total, tree-spent 3 → 4 left; oneHandedCombat 0 → 2); the campfire purchase sequence in `skills.test.mjs` now buys the third rank of „Neat construction” (cost 2, which the old points did not pay) and then refuses a fourth rank and a third rank of „Careful feeding” at 0 points. Cost if wrong: low.

## Checks

Base: the slice's base is `732880e0`. Every focused test below passed on the base before my change (exit 0 each; logs in `.runs/executor-1/executor-1-base-*.log`).

**The failing run first (test written first).** `npm test -- tests/sim/tiers.test.mjs` on the file with the stubbed `tierReached` (returns false), before the tier data and the refusal existed: exit 1, 5 of 6 failing: the tier table, "a whole tier from level 1", "first tier reached at 0 and tier opens at the threshold", "a rank of a tier of level 4 refused at level 3 ... bought at level 4", "the purchase refuses a branch whose tier is not reached ... buys it at the tier". The sixth, "points bought in the tree open no tier", was made to check the tier itself after the first run. Log: `.runs/executor-1/red-tiers-1.log`.

**Green run (final, after prettier):**

| Command | Exit |
|---|---|
| `npm test -- tests/sim/tiers.test.mjs` | 0 (6 pass) |
| `npm test -- tests/sim/skills.test.mjs` | 0 (27 pass) |
| `npm test -- tests/sim/spells-data.test.mjs` | 0 |
| `npm test -- tests/sim/tending.test.mjs` | 0 |
| `npm test -- tests/sim/pressure.test.mjs` | 0 |
| `npm test -- tests/sim/saved-game-spells-cast.test.mjs` | 0 (3 pass) |
| `npm test -- tests/view/character-skills.test.mjs` | 0 |
| `npm test -- tests/view/spell-trees.test.mjs` | 0 |
| `npm test -- tests/view/character-screen.test.mjs` | 0 (20 pass) |
| `npm test -- tests/view/knowledge-screen.test.mjs` | 0 |
| `npm test -- tests/invariants/test_content_identifiers.py` | 0 (5 tests OK) |
| `npm test -- tests/invariants/test_simulation_inputs.py` | 0 (2 tests OK) |
| `npm test -- tests/sim/data.test.mjs` | 0 (66 pass) — beyond the list; it reads the skill data |
| `npm test -- tests/sim/tree-entry.test.mjs` | 0 (5 pass) — beyond the list |
| `npm test -- tests/sim/death.test.mjs`, `judging-record`, `loop`, `pieces-run`, `saved-game`, `trip`, `tests/view/account-screen`, `tests/view/program-panel` | 0 each — files that call `buyBranch` |
| `python -B .the-way/elements/common/foundation_check.py` | 1 — 14 errors, none in a line this slice changed (see below) |
| `npx prettier --check` on every changed TS/JS file | pass (after `--write` on `tiers.test.mjs` and `tending.test.mjs`) |

**Foundation check, 14 errors, none from this slice's lines.** `gear-acts.test.mjs:61,163`, `gear-pieces.test.mjs:134`, `gear-state.test.mjs:137`, `judging-cache-gear.test.mjs:127,153,172,195,215,357` (all D-463), `knowledge-screen.test.mjs:392` (D-416), `maps-screen.test.mjs:1446` and `character-screen.test.mjs:415` (D-287). The lines are not in my diff, and my diff touches no foundation file, so these stand on the base too. The two errors that were mine (`tending.test.mjs:106` D-495 quotation not a sentence start; `tending.test.mjs:124` D-379 quotation of a sentence moved to D-495) are fixed. Log: `.runs/executor-1/s1-foundation-check3.log` (last run).

**Not run:**
- The full gate `npm test` with no file: held back by the orchestrator.
- `tests/balance/*` (agreement, campaign, progression, cli and others): not run. `balance/campaign.mjs` reads thresholds from the data, so it should follow; `tests/balance/agreement.test.mjs:264` comments on „160 practice reaches three thresholds” and stays true. Not verified by a run.
- The full `progression` measurement that `AGENTS.md` requires before the merge for a change of the curves or the prices of branches: not done (it is for the merge, not for a slice).

## Own-work check (SKILL.md section 3)

Requirement most likely missed: a branch whose tier is not reached must be refused, and a branch at its tier bought, with the level coming from practice and not from points. Check: `tests/sim/tiers.test.mjs`, the boundaries 14/15 (longStep), 159/160 (fullHand), 199/200 (scout), 59/60 (quickHealing at level 3 with its 2 points to pay, refused; at level 4, bought), and a purchase in the tree that leaves the level at 4. Showed: all pass. A mutation I reasoned through: dropping the `tierReached` clause from `buyBranch` makes the refusal tests fail (the 59 and 199 cases have points to pay); `>` instead of `>=` in `tierReached` fails the 15, 160 and 200 boundary cases.

## Walk of the running product (walkthrough.md)

What changes for the user: the thresholds of 14 trees on the screen Postać and the order of the tending tree (Ucisk before Szybkie gojenie), and the refusal of a purchase at a tier not reached. The screen Postać still offers „Kup” active (Slice 11 greys it), as the plan says.

Done: `npm run local` started at `https://127.0.0.1:63780`; through `playwright-cli` an account was made with the test address `agent-s1@example.test`, a character „Ala” (Mag żywiołów) was created, and Postać (`#/postac/1`) opened. The screen shows no skill tree at all: a new character knows none (a tree appears after its discovery). The local start was stopped with `npm run local:stop`, and the browser session closed. No screenshot taken; nothing shown to the human.

Verdicts:

| Case | By what | Verdict |
|---|---|---|
| Postać shows the new thresholds of a tree (e.g. Eksploracja „0 / 15”, first threshold unchanged) | browser, Postać | unchecked — no tree is shown until the character discovers one by a map run; not reached in this session |
| Postać shows the new thresholds beyond level 1 (e.g. „x / 340” at level 6) | browser | unchecked — needs practice of 100 to 340, which this session did not reach |
| „Ucisk” listed before „Szybkie gojenie” in the tending tree | browser | unchecked — the tree is shown only after discovery, as above |
| „Kup” at a tier not reached buys nothing | browser | unchecked — at practice 0 the points are 0, so „Kup” is disabled by the points, which proves nothing about the tier; the refusal is checked by the simulation tests (`tiers.test.mjs`) |
| side observation | — | none |

**What I did not check:** every Postać row and purchase case above, for the reasons given. The reason is the session's length: practice beyond the first thresholds needs many game minutes of map runs, which I did not run.

**Requirements left to a later slice:** the screen greys a „Kup” at a tier not reached (Slice 11); the load of ranks (the spec says the load asks `tierReached` too; not in this slice's Change list — see the concerns below).

## Concerns for the orchestrator

1. `tests/sim/pressure.test.mjs` changed (one line, `tier: 2`) and is not in the slice's Change list.
2. The spec says the load asks `tierReached` as well as the purchase and the screen (spec, Units, "Whether a tier is reached"). The slice's Change list and its text name only `buyBranch`, so the load is not changed here. Reading `src/browser/sim/saved-game.ts` was not part of this slice, so I did not verify whether the load admits a rank whose tier is not reached; flagged, not changed.
3. The foundation check's 14 errors above need the cycle to decide: they are not this slice's, but the check does not pass until they are fixed by the slices named.

## Other places that state what changed

Searched the repository (outside `.the-way`) for the old threshold lists (`[15, 45, 100, 200]`, `[30, 80, 160, 280, 450]`, `[10, 28, 60, 110]`, `[5, 15, 30]`, `[10, 30, 70]`, `[20, 55, 110, 190]`, `[15, 40, 80]`, `[15, 40, 100, 300]`, `[10, 30]`, `[4, 15]`, `[2, 6, 14]`) and for „najwyższy”, „Zwiad” and „Zawierucha” with their practice.

- Changed here: every hit listed in the file table above.
- `tests/sim/data.test.mjs:1178–1180` — toolmaking thresholds `[5, 15, 35]` unchanged; passes.
- `tests/view/hints-program-panel.test.mjs:225, 921` — `[10, 30]` is a bounding box of the page, not a threshold; untouched.
- `balance/campaign.mjs:625–637` and `tests/balance/campaign.test.mjs:54` read `SKILLS[id].thresholds` from the data; not run.
- `tests/balance/agreement.test.mjs:264` — a comment on 160 practice (three thresholds), still true; not run.
- Foundation text (D-379, D-495, D-496) is the foundation step's; not touched by this slice.

## Unread material

- `guidelines/testing.md`: lines 1–168 and 251–511 read whole; lines 169–250 (the boundary table of the Trust boundaries rule) read only as a 2 KB preview. None of it concerns the tier or the curves.
- `foundations/invariants.md:214-235` (simulation-isolation, simulation-inputs) and `:236-246` (content-identifiers): not read; the two invariant tests named in the Checks were run and pass.
- `foundations/part_map.md:35-66` (simulation): not read.
- `.runs/task-cycles/specjalizacja-w-drzewach/task.md` and `spec.md`: the passages were taken from the handoff as it quotes them; the files themselves were not opened.
- `.claude/skills/loop2-play/SKILL.md`: lines 1–130 and the section list read; the rest not read (the walk used only the sign-in and the character steps).
- `ui_check.md`: read with `head -80`; it ended before that line count.

## Searches not found or unclear

- The load of ranks (spec, Units, "The purchase, the load and the screen Postać ask there"): no separate load check found in this slice's files; it is not in the Change list. Looked for `tierReached` callers outside `buyBranch`: none.
- `ui_check.md` — no screenshot was made, so the place for screenshots (the settled place in the foundation) was not looked up.

## Working copies

None made as a git worktree or clone. The directory `.runs/executor-1/` holds only logs and the commit message file (`commit-msg.txt`, `run-focused.sh`), kept as evidence. The Playwright session files `.playwright-cli/` are the browser tool's own working files, ignored by git. The local start's database under `.runs/local-start/` belongs to the game's own start, which stopped.
