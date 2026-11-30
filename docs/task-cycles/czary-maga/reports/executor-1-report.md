# Executor report — slice 1 of `czary-maga` (the spells in the game's data)

**Status: `done with concerns`**

Concerns, all named below: the walk of the running product was not performed (section 5); the reach into `types.ts` and `program.ts` is a plan/code mismatch that the coordinator approved (section 1); the spell kinds have no refusals yet (slice 7).

**One-line check result:** PASSED — `npm run build` exit 0, `npm run typecheck` exit 0, the focused tests of the slice exit 0 (spells-data 14/14, data, skills, pressure, gear-wear, actions, repertoire), `test_content_identifiers.py` exit 0, `foundation_check.py` exit 0. Not run: the full gate (forbidden by the handoff) and the files the plan leaves failing.

## 1. Commits and the reach

Commits on `task/czary-maga`, oldest first, on the base `b00bdf42`:

- `ca409430` test: the spells' data test, written first and failing, and the pinned lists of the data tests follow the spells.
- `c401f966` feat: the six spells in the game's data (actions, groups, combat effects, five trees, branches, predispositions).
- `ee791d04` feat: **the reach** (plan/code mismatch, approved by the coordinator): `src/browser/sim/types.ts` gains six kinds in the union `Action` (`wrap`, `spark`, `gust`, `gale` with no field; `sense` with `resource`; `renew` with `item`), and `src/browser/sim/program.ts` `worldRefusal` gains one case returning `null` for the six. Why: the build and the typecheck cannot pass with the data alone — `understanding.ts` and `saved-game.ts` type the action kinds, and the new kinds make `worldRefusal`'s exhaustive switch fail (TS2366). Slice 7 adds what remains (the refusals of the spells and their program check) and does not add these lines again.
- `4d3b3f61` feat: the numbers of the spells that later code reads, as data fields (section 4).
- `32ea4a97` test: the first chill reveals „Otul” and its tree (section 2).

The worktree is clean. Commits are by path. The commit author address is the one the base history uses (`mariusznn@gmail.com`).

## 2. Two tests outside the first Change list, fixed (approved)

The cause lies in the requirement: *To do* 9 and D-121 — the first game minute in which a character is chilled brings „Otul” (row 15 of *Settlements to record*), and D-195 — a tree enters with its first action. So the chill now reveals `wrap` and `wrapSpell`, which pauses the game in that minute.

- `tests/sim/actions.test.mjs` (test "„Napraw” enters the Understanding …", the chill part): the chill minute now asserts `trees` equal `["wrapSpell"]` and `actions` includes `wrap`. The other assertions are unchanged.
- `tests/sim/repertoire.test.mjs` (test "a character's death leaves the Understanding as it is"): the fixture's understanding holds `wrap` and `wrapSpell`, and the expected understanding after death holds them too. The premise of the test ("the Understanding already holds what the first chill reveals") holds again. The death and the unchanged Understanding are still asserted as before.

Probe evidence for the repertoire finding, before this fix: `reports/executor-1-probe-death.mjs` and `reports/executor-1-probe-death.out` (`paused: true`, `death: null`, `minute: 84`).

## 3. Checks, each as command and exit code

Red first: on the base, `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs` before the data change — exit 1, all 13 tests failing (assertion, or `undefined` in three of them where a branch or action does not yet exist).

Final run, at the current HEAD (`32ea4a97`):

- `npm run build` — exit 0.
- `npm run typecheck` — exit 0.
- `node scripts/test-node-file.mjs tests/sim/spells-data.test.mjs` — exit 0, 14 pass, 0 fail (the 14th is the agreement test of section 4).
- `node scripts/test-node-file.mjs tests/sim/data.test.mjs` — exit 0, 61 pass.
- `node scripts/test-node-file.mjs tests/sim/skills.test.mjs` — exit 0, 26 pass.
- `node scripts/test-node-file.mjs tests/sim/pressure.test.mjs` — exit 0, 16 pass.
- `node scripts/test-node-file.mjs tests/sim/gear-wear.test.mjs` — exit 0, 16 pass.
- `node scripts/test-node-file.mjs tests/sim/actions.test.mjs` — exit 0, 35 pass (base: 35 pass; the failure seen before the fix is gone).
- `node scripts/test-node-file.mjs tests/sim/repertoire.test.mjs` — exit 0, 34 pass (base: 34 pass).
- `python -B scripts/test.py tests/invariants/test_content_identifiers.py` — exit 0 (5 tests OK).
- `python -B .the-way/elements/common/foundation_check.py` — exit 0, "0 errors".
- Extra, not in the Checks: `prettier --check` on every changed file — exit 0; `eslint` on the changed source and test files — exit 0.

Not run, by design: the full gate `npm test` (forbidden by the handoff); `tests/sim/saved-game*.test.mjs` and the `tests/view/*` files the plan leaves failing (owned by slices 3, 5, 12, 13). I did not run them, so I cannot say what they show now.

## 4. The numbers the later slices read, as data (approved)

Each base number of the spells is a field in the data, and the previews keep their values:

- `ActionDef` (`src/browser/sim/data/actions.ts`) gains an optional `spell` object: `{ lastingMinutes?, radius?, tiles?, blows? }`, documented as the numbers of a spell's own effect that later code reads (D-18).
  - `wrap` (Otul): `spell: { lastingMinutes: 60 }` — Otulina's 60 minutes.
  - `sense` (Wyczuj): `spell: { radius: 2, tiles: 1 }` — the radius in steps and the tiles revealed at once.
  - `renew` (Odnów): `spell: { blows: 4 }` — the blows of wear given back.
  - The damage of Iskra stays where it is: `combat.damage: 6`, as Kopnij's `damage: 3`. The price of Otul stays `natureEnergy: 25`.
- The base of „Druga skóra” (3 blows) is a field of its branch effect: `{ kind: "lastingWrap"; blows: 3 }` (`src/browser/sim/data/skills.ts`), a member of the union `BranchEffect` of its own, since the branch carries no amount.
- The previews keep their `base` values; a new test in `tests/sim/spells-data.test.mjs` ("the numbers the later code reads are in the data, and the previews agree with them") asserts that each preview base equals its field: `longerWrap` 60 = `wrap.spell.lastingMinutes`; `cheaperWrap` 25 = `wrap.natureEnergy`; `strongerSpark` 6 = `spark.combat.damage`; `furtherSense` 2 = `sense.spell.radius`; `widerSense` 1 = `sense.spell.tiles`; `deeperRenew` 4 = `renew.spell.blows`; and `secondSkin` effect `blows` 3.

Shape chosen: a per-action `spell` object for numbers of the action's own effect, and a field in the branch effect for a number that belongs to a branch. Rejected: (a) the numbers in the later modules (`spells.ts`) as constants — against D-18 and the content-data guideline, which put game numbers in the data files; (b) one flat field per number on `ActionDef` — it spreads spell-only fields over every action; (c) keeping the numbers only in the previews — the previews are for display, and reading them back as the game's values would make a display change a rule. Cost if wrong: a rename of `spell` fields in slices 8–10, a few lines.

## 5. Walk (`walkthrough.md`) and screenshot (`ui_check.md`)

- Judged: the change alters what the user sees. The first game minute in which the character is chilled now also reveals „Otul” and its tree, which pauses the game for the discovery, as any discovery does; the first finished exploration reveals „Wyczuj” and its tree; the first wolf attack reveals „Iskra” and „Podmuch”; the first crafted club reveals „Odnów”; the pick data gain the group „Czary”.
- Walk: **not performed.** The visible parts are settled by later slices: the spells cannot be cast before slice 7, the pick is slices 12–13, the Understanding and skills screens are slices 3–4, the spell effects are slices 8–10. A walk now would check half a feature. The first case for the cycle's walk is the discovery pause at the first chill.
- Screenshot: not taken; the states are checked in code (`spells-data.test.mjs`: groups, order, icons, titles). The view tests that pin the pick are slices 12–13.

## 6. Own-work check (SKILL section 3)

- Requirement judged weakest: the spell numbers the later slices read must be data, not constants in code. Check: `grep` for the bases in `src/browser/sim/data/` (60, 2, 1, 4, 3 as fields), plus the agreement test of section 4. What it showed: each base is a field, and each preview agrees with its field; the test passes.

## 7. Choices, with the way rejected and its cost if wrong

1. Labels `Wyczuj` and `Odnów`, without „— {rzecz}”, as `Zbierz` and `Napraw`. Rejected: the suffix, as `Zapal — ognisko` has. Cost: a label changes before slice 12.
2. Status words `Otula`, `Wyczuwa`, `Odnawia` (as `Zakłada`, `Naprawia`); combat `Rzuca iskrę`, `Rzuca podmuch`, `Rzuca zawieruchę` as the plan gives. Rejected: `Otula się`. Cost: text on the program screen.
3. Combat effects named by what they do: `{ endsInFlight: true }` (Podmuch), `{ losesTurns: 2 }` (Zawierucha). Rejected: one generic kind with a name key. Cost: a rename in slice 10.
4. Branch effect kinds: `wrapMinutes` (+20), `wrapEnergy` (−5), `lastingWrap` (blows), `firstStrike`, `senseRadius` (+1), `senseTiles` (+1), `renewBlows` (+2). „Mocniejsza iskra” uses the existing `damage` kind; „Zawierucha” the existing `action` kind. Rejected: one `spellNumber` kind. Cost: a reader per kind in slices 8–10.
5. Trees and branches as D-379 gives: thresholds, costs, descriptions (Q8 point 2 verbatim), previews with Q8 point 3 units. The preview of „Tańsza otulina” has no `minimum` (none is given).
6. Revealing events: Otul `chilled`; Wyczuj `explored`; Iskra and Podmuch `attacked wolf`; Odnów `crafted club`; Zawierucha `treeDiscovered gustSpell`. The four new trees with no action of their own enter with their first action (D-195).
7. `gustSpell` grows both `gust` and `gale` (D-150); the branch „Zawierucha” of it opens `gale`. Rejected: a separate tree. Cost: one data row.
8. Group key `spells`, label `Czary`, last in `ACTION_GROUPS`. In `ACTIONS`: `spark`, `gust`, `gale` after `dodge` and before `pressure`; `wrap`, `sense`, `renew` at the end.
9. The red run had three tests fail by `TypeError` on a missing branch or action, not by an assertion on a value. Accepted: they fail for the missing data, which is why the test comes first.
10. Decision lines in the new test quote only sentences checked verbatim in `foundations/decisions.md` (D-379, D-290, D-143, D-144); quotes first written from memory were removed.
11. Approved reach: the kinds in `types.ts` and the `worldRefusal` case in `program.ts` (section 1).

## 8. Reach beyond the handoff

- Read `src/browser/AGENTS.md` (the coordinator's instruction; I had missed it). It governs design tokens in CSS and view files. My changes touch only sim data and tests, so it requires no change; nothing in it applies to these files.
- Read whole: the four guideline files (coding, coding-content-data, coding-simulation-module, testing; testing.md in four reads); `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`; `src/browser/sim/data/actions.ts`, `skills.ts`, `archetypes.ts` (before their change); `src/browser/sim/skills.ts`; `foundations/decisions.md` at D-379, D-150, D-290, D-143, D-144, D-121; the six `game-icons-*-title` entries of `foundations/environment_facts.md`.
- Read in part: `tests/sim/data.test.mjs` (lines 1–60, 628–690, 1061–1330), `tests/sim/skills.test.mjs` (741–800), `tests/sim/pressure.test.mjs` (100–125), `tests/sim/gear-wear.test.mjs` (470–493), `tests/sim/actions.test.mjs` (926–965), `tests/sim/repertoire.test.mjs` (7–40, 429–440, 507–530), `src/browser/sim/types.ts` (55–100), `src/browser/sim/program.ts` (455–480), `src/browser/sim/understanding.ts` (425–440). The large test files were not read whole before their edits.
- Hook reads: the `rules-on-demand` hook made me read `.ai/rules/scripts.md` and `.ai/rules/git.md`; both applied.

## 9. Working copies and removal

- The probe (`reports/executor-1-probe-death.mjs`, `.out`) and the reach patch (`reports/executor-1-reach-types-program.patch`) are kept in `reports/` as evidence. The probe imports `../../dist`; it runs from the worktree root, not from `reports/`.
- Scratch of this agent in `.runs/` (edit helper scripts and `executor-1-*.log`): removed by full path. The `.runs/executor-1/` directory was removed earlier.
- `dist/` holds the last build (ignored by git, current with HEAD). The worktree's `node_modules` junction was not touched.
- No git worktree was made.

**Unread material:** `foundations/decisions.md` D-18 (319–344), D-120 (7893–7923), D-195 (7571–7591), D-128 (8157–8198) — not read; their sentences are quoted by the existing tests and the plan. `foundations/invariants.md:236-247` (`content-identifiers`) and `foundations/part_map.md:34-65` — not read; the invariant test passes. The task passages (`task.md`) — given word for word in the handoff and the coordinator's message, not opened. The large test files named in section 8 — read in part only.

**Searches not found or unclear:** where the spells' bases were to live (not in the data and not in the handoff); answered by section 4. Whether a tree whose action is revealed by the same event as its other pairs enters with that event (D-195) — I followed the tests as written.
