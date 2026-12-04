# Executor report: slice 11 — a reference program with the toporek

**Status:** done

## Files changed and commits

- Commit `15bca6f7` on `task/pierwsze-narzedzie` (base `3fb55267`, slice 10's head):
  `test: :white_check_mark: the reference program of Zbocze makes a toporek, puts it on under the combat and gathers sticks with it, and the instrument agrees with the game on its map run (slice 11, D-427)`
- `tests/sim/reference-programs.mjs`: +75, -0. New export `slopeToporekKeeper` (before `REFERENCE_PROGRAMS`) and the key `slopeToporekKeeper` added as the last entry of `REFERENCE_PROGRAMS`.
- `tests/balance/agreement.test.mjs`: +25, -0. One import (`slopeToporekKeeper`) and one new test at the end of the file, `on Zbocze with the program that makes a toporek and gathers sticks with it ...`, with the line `// invariant: instrument-game-agreement`.

The program's groups, in order: "Jedzenie" (eat below 75 %), "Walka" (the strike and the kick of `FIGHT`), "Pas" (`[always, equip("stoneHatchet")]`, under the group of combat), "Zimno", "Głód", "Narzędzia" (rope from fibre when none is in the backpack; toporek when none is in the backpack), "Z dala od ogniska" and "Zapasy" (both as in `slopeStoneKeeper`). Its trip plan takes `fiber 3`, `stick 8`, `berry 4` and brings out `stone 15` with the sticks and berries as `slopeStoneKeeper` does. The thresholds are those of `slopeStoneKeeper`, except that the berries taken are 4 instead of 7, so that the take list fits the backpack's 15 pieces after the fibre and the sticks.

## Checks

Run one at a time, in the worktree, from its root.

1. Failing run first (the invariant test seen failing once). Stub program `program({ groups: [] })` in place, before the real program was written:
   `npm test -- tests/balance/agreement.test.mjs` — exit 1. The failing test is the new Zbocze case, with `AssertionError: assert.ok(minutes.size > 1)` at `tests/balance/agreement.test.mjs:638`: the idle stub ends every seed in one minute, so the case's own precondition on the toporek was not reached. This shows the case fails on an assertion, not on a missing export.
2. `npm test -- tests/balance/agreement.test.mjs` with the real program — exit 0, 21 of 21 pass, 0 fail. Includes the new case (about 1.1 s; 40 seeds from real moments, map `slope`, `solvedMaps` = `prerequisitesOf("slope")`). Both preconditions of the case hold: some map run ends with a toporek in a pocket, and some map run ends with that toporek worn.
3. `npm test -- tests/balance/cli.test.mjs` — exit 0, 31 of 31 pass.
4. `npm test -- tests/balance/check-map.test.mjs` — exit 0, 8 of 8 pass.
5. `npm test -- tests/balance/pieces.test.mjs` — exit 0, 10 of 10 pass.
6. Extra, not named in the handoff, because it reads the registry: `npm test -- tests/balance/campaign.test.mjs` — exit 0, 19 of 19 pass.
7. `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
8. Extra, the rule of size for the touched file: `npm test -- tests/quality/test_function_and_file_size.py` — exit 0, 2 tests OK.
9. Extra, format and lint of the two touched files: `node node_modules/prettier/bin/prettier.cjs --check tests/sim/reference-programs.mjs tests/balance/agreement.test.mjs` — exit 0; `node node_modules/eslint/bin/eslint.js tests/sim/reference-programs.mjs tests/balance/agreement.test.mjs` — exit 0.

Not run: `tests/balance/progression.test.mjs` (it imports named programs from the file, not the registry; not named in the handoff's checks). The full suite was not run, as the handoff forbids. `tests/balance/check-map.test.mjs`, `cli.test.mjs` and `pieces.test.mjs` are the handoff's named checks and all passed above.

## Own-work check (section 3)

Requirement, from the handoff's *To do* 13 and Question 5: one program that makes a toporek, puts it on with „Zawsze → Załóż — Toporek” under the combat rules, and gathers sticks with it; the game and the instrument agree on its map run.

Check: the agreement case above, on 40 seeds. It showed agreement on every seed (same end minute, outcome, cause, practice, backpack, gear and loot), and both preconditions held. What it does not show: the game's own refusal wording „już założone: toporek” and the spare waiting in the backpack are game rules I did not test in this slice; the case checks only that a toporek is made, put on and worn. I did not measure the program's balance and tuned nothing to a result.

## Choices

- **Program written from `slopeStoneKeeper`'s groups by hand, not composed from its built object.** Way rejected: mapping the built object's groups as `TAKING_CLUBS` does in the agreement test. Cost if wrong: about 45 lines copied, so a later change to `slopeStoneKeeper` does not reach this program.
- **The toporek is crafted when the backpack holds none, so at most one spare waits there.** Way rejected: crafting only while no pocket holds one, which needs a pocket condition the closed list of conditions does not have. Cost if wrong: a spare can be made beside the one in the pocket while rope and stone last; here rope comes only from the chest's fibre, so in practice the spare count stays bounded.
- **Fibre taken from the chest, since Zbocze lays none** (checked in `src/browser/sim/data/maps.ts`, the `slope` entry: stone, stick, berry, mushroom, herb). Way rejected: taking a finished rope from the chest, which the program would then only carry and not make; it keeps the rope craft inside the program. Cost if wrong: the take list draws on the stock of fibre the balance instrument brings out from solved maps, which is a later measurement.
- **Berries 4 instead of `slopeStoneKeeper`'s 7** so that fibre, sticks and berries fit the backpack's 15 pieces. Way rejected: keeping 7 berries and dropping the fibre, which leaves no rope and so no toporek. Cost if wrong: fewer berries carried in; this is a take-list number, not a threshold.
- **The case runs 40 seeds, `SEEDS_PER_CASE`, not `SEEDS_PER_CLUB_CASE` (150).** Way rejected: more seeds. The 40 seeds already held both preconditions.

## Other places that state what changed

- `.claude/skills/loop2-balance/SKILL.md`, line 116: "(29 programs, about 5 minutes for one map)" — now 30 reference programs; named, not changed (outside my *Change*).
- `.claude/skills/loop2-balance/SKILL.md`, line 336: "`check-map` for an overlay of one map with the 29 reference programs" — now 30; named, not changed.
- `.agents/skills/loop2-balance/SKILL.md`, lines 116 and 336: the same two sentences, the twin copy; named, not changed.
- `foundations/decisions.md`, D-427 and the other entries: they state no count; no change needed.

## Reach beyond the dispatch

- `src/browser/sim/data/items.ts` (the `stoneHatchet` and `rope` entries, to read the recipes: toporek = stone 1, stick 1, rope 1, 15 minutes; rope = fibre 3, 10 minutes).
- `src/browser/sim/data/skills.ts`, lines 95–115 (the toolmaking branch's grown-by list, to confirm the craft of the toporek is a known action).
- `src/browser/sim/data/maps.ts`, the `slope` entry, and the grep of `fiber` in it (to confirm Zbocze lays no fiber).
- `src/browser/sim/program.ts`, lines 300–335 (`itemBelow` reads the backpack only), and the `craft` / `equip` lines of that file (`grep`).
- `src/browser/sim/gathering.ts`, lines 30–75 (a hatchet gathering wears the first pocket that holds one).
- `tests/quality/eslint-size-rules.mjs`, lines 1–60 (the size thresholds: file 800 lines, function 200).
- a private rule file of the author and a private rule file of the author (the global rules the hooks asked me to read before a commit and a heredoc).

## Working copies

No worktree, clone or copy of code was made. The directory `.runs/executor-11/` holds only the text outputs of the checks above (the stub run and the later runs), which I removed before returning; the outputs are quoted in this report.

## Unread material

- `docs/task-cycles/pierwsze-narzedzie/task.md` was not opened; the passages the handoff gives (`task.md:30-30`, `38-39`, `90-94`) were used as copied in the handoff.
- `D-427`, `D-428`, `D-477`, `D-23`, the invariants `instrument-game-agreement` and `balance-instrument-repeatability`, and the `balance-tools` entry of `part_map.md` were read by the ranges the handoff names.
- `guidelines/testing.md`, `guidelines/coding.md` and `guidelines/coding-balance-instrument.md` were read whole, in three reads for the testing file.
- `.claude/skills/loop2-balance/SKILL.md` was read whole.
- `tests/sim/reference-programs.mjs` and `tests/balance/agreement.test.mjs` were read whole before the first edit of each.
- None else.

## Searches not found or unclear

- The rule of the game that a second toporek is refused with „już założone: toporek” and that the spare waits in the backpack: I did not find a test of it in the files I read, and did not search for one beyond `src/browser/sim/program.ts` and `gathering.ts`. Unclear; not verified by this slice.
- The `progression.test.mjs` file: it imports named programs from `tests/sim/reference-programs.mjs`, so I judged it outside the registry's count; not run.

## Problems as observed

- None in the code. The program's spare toporki are bounded in practice by the fibre in the chest, since the rope needs three fibres each time; a balance question for the later measurement, not a defect of this slice.
- The two stale counts of "29 programs" (named above) are in the balance skill's two copies; the handoff's change does not cover them.
