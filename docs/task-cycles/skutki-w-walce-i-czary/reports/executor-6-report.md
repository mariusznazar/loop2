# Executor of slice 6 — report

**Status:** done with concerns

Concern: Martwa strefa does not suppress the two new trees. `src/browser/sim/data/maps.ts`, map `deadZone`, field `suppresses` still lists six spell trees, so on that map and its rungs a mage could cast „Żar” and „Szron”. The task asks for both trees there (*To do*, point 4), and *Context* lists `data/maps.ts` among the closed lists a new combat action enters. The file is not in this slice's *Change*. I did not check whether a later slice holds it.

## Commit and files

`ef698097` — 10 files, +237 / -12.

| File | + | - |
|---|---|---|
| src/browser/sim/combat.ts | 2 | 2 |
| src/browser/sim/data/actions.ts | 31 | 1 |
| src/browser/sim/data/archetypes.ts | 2 | 0 |
| src/browser/sim/data/skills.ts | 11 | 1 |
| src/browser/sim/program-check.ts | 3 | 1 |
| src/browser/sim/program.ts | 16 | 4 |
| src/browser/sim/saved-game.ts | 2 | 0 |
| src/browser/sim/types.ts | 15 | 3 |
| tests/sim/effect-spells.test.mjs (new) | 143 | 0 |
| tests/sim/saved-game-fixture.mjs | 12 | 0 |

## Checks

Test first:
- `npm test -- tests/sim/effect-spells.test.mjs`, before the data: all the cases that name the new actions stopped on a TypeError (missing data), which is no failure in the sense of the method.
- Same command, with data, types and closed lists but without the refusal and the engine's view: 2 pass, 3 fail on assertions (the two cast orders, and „brak energii natury: 0 z 15” where „trwa walka” is expected). Exit code not printed (piped).
- Same command after the refusal: 5 pass, 0 fail.

Plan's checks, final results (each `npm test -- <file>`):
- effect-spells: exit 0, 5 pass
- combat-effects: exit 0, 10 pass
- combat-spells: exit 0, 9 pass
- rule-signs: exit 0, 53 pass
- saved-game: exit 0, 82 pass
- carried-versions: exit 0, 11 pass
- tests/view/icon-credits: exit 0, 3 pass
- `npm run typecheck`: exit 0
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: **exit 1**, 16 errors "the quotation stands in no binding sentence" of `D-143` and `D-290`, in tests/sim/data, encounters, spells-data, spells-discovery and tests/view/pressure-pick, repair-pick, spells-pick. This slice changes no foundation file and none of those test files. I did not run it on the base; that the errors are the base's is inferred from this.

Earlier failing runs, passed when run again: `carried-versions` gave exit 1 in one run and exit 2 in another, and `icon-credits` exit 1 in one. Cause: my first chain of checks was moved to the background and I started a second chain while it still ran, so two builds wrote `dist/` at once (the log showed `error TS5033: Could not write file ... dist/...`). Run alone afterwards, both exit 0.

Also run:
- `node --test --test-concurrency=1` on chosen files (tests/sim: carried-fields, carried-save, carried-team, carried-trees, carried-programs, carried-outings, saved-game-spells, -spells-cast, -admitted, -archetypes, -pieces, -suppression, -tiers, program, combat, spells-actions, spells-discovery, discovery, descriptions, cheaper-spells, suppression, suppression-effects, suppression-reasons, encounters, rozblysk, repertoire, knowledge-seen, completed-understanding, tree-entry, understanding-order, archetype-reason, character-team, character-maps, document-checks, kept-copy; tests/view matches of spell-trees, combat-line-spells, strip-spells, character-screen, knowledge-screen): 585 pass, 0 fail.
- `prettier --check` and `eslint` on the changed files: exit 0.

Not run: the full suite (the cycle's); the files the *Goal* announces as red until slices 7, 11, 12 and 13; the remaining test files; Stryker (the reviewer's).

## Own-work check

Requirement most likely missed: both spells are revealed by the attack of the bear, with their trees (no test of the slice reaches it). Probe: a mage on `wastelandDen` at minute 180 with a hitting attack draw, one minute advanced. Result: `actions: ["ember","frost"]`, `trees: ["emberSpell","frostSpell"]`, `creatures: ["bear"]`. It holds. The set of combat of task point 12 did not come with the bear in that probe; that is today's data (revealed by the wolf) and not part of this slice.

## Walk

The slice alters behaviour a user sees, but the trees are empty until slice 7, so as the *Goal* gives, the walk of *To do* point 2 is left to slice 7, and the icons and the pick to slice 13. No walk was made here.

## Choices

- The view the program reads carries `lasting?: Partial<Record<LastingEffect["kind"], LastingEffect>>`, typed from the data's `LastingEffect`. Rejected: importing `LastingEffects` from `combat-spells.ts`, which already imports from `program.ts`. Cost if wrong: one type line.
- The refusal reads the data (`combat.leaves.recast === "refused"` and an effect of that kind on the creature), not a list of spells, so any combat action may use it (D-580). It stands right after „trwa walka” for a non-combat action, before full health, missing item and energy.
- The description comment above „Żar” in `actions.ts` covers both spells; the existing comment on the spells of combat stays.

## Reach beyond the dispatch

- `src/browser/sim/data/creatures.ts`, `balance.ts`: the bear's health and strike, for the test's expected numbers.
- `tests/sim/combat-effects.test.mjs`, `program-fixture.mjs`, `spells-discovery.test.mjs`: test shape and the probe's set-up.
- `grep` of `task.md` for Martwa strefa: found the concern above.

## Working copies

No worktree or clone. I made `.runs/executor-6/probe.mjs` (the probe above), `.runs/executor-6-edit.py` (edit script), `.runs/executor-6-count.txt` and `.runs/executor-6-*.log`; all removed, `.runs/executor-6/` included.

## Other places that state what changed

Searched across tracked files (without `.the-way`), with whitespace between words: "six spell", "five spell", "six trees of", "three spells", "three (spells) of combat", "spells of combat", "three combat spells", "lost to „Zawierucha”", the old description of „Zawierucha”, "No spell carries", "sześć drzew", "trzy czary walki".

Changed (in *Change*): the comment on a lost turn in `types.ts`; "six spell trees" to "eight" in `data/skills.ts`; "and the three of combat" in `program-check.ts`; the doc of `combatRefusal` in `program.ts`.

Named only, outside *Change*:
- `src/browser/sim/data/maps.ts`, `deadZone.suppresses` and its comment (around lines 711-745): lacks `emberSpell`, `frostSpell` (the concern above).
- `src/browser/sim/combat-spells.ts`, doc of `castInCombat`: lists what „Iskra”, „Podmuch”, „Zawierucha” do at once; „Żar” and „Szron” also do nothing at once and are not named.
- `tests/sim/combat-effects.test.mjs:2`: "No spell carries burning or slowing yet" is no longer true. Its cases lay effects on „Iskra” and still pass.
- "six spells" / "six spell trees" / "five spell trees" / "three spells of combat" in names and comments of `tests/sim/suppression-effects.test.mjs:4`, `suppression.test.mjs:35`, `saved-game-suppression.test.mjs:50` (which also says Martwa strefa suppresses all of them), `spells-data.test.mjs:9,86,144`, `spells-actions.test.mjs:1,132`, `data.test.mjs:1714`, `team.test.mjs:44`, `saved-game-spells.test.mjs:608-630`, `tests/view/spell-trees.test.mjs:1,32,242`.
- `foundations/decisions.md` around lines 7805, 8455, 8604: counts of spells and spell trees inside *Verification* and decision text; these belong to the plan's *Foundation entries*.

## Unread material

- `foundations/decisions.md:11564-11603` (D-309) and the other ranges of *Read*: read at the ranges of the handoff's notes where those differ; the printed block of D-144 and neighbours was read through its saved output, with the tail of D-120 cut mid-entry (not named by the dispatch).
- `.runs/task-cycles/.../task.md:38-46, 268`: read.
- `src/browser/sim/saved-game.ts:340-370`, `combat-spells.ts`: read. `program.ts`, `combat.ts`: read whole.
- `types.ts`, `data/actions.ts`, `data/skills.ts`, `data/archetypes.ts`, `program-check.ts`, `saved-game.ts`, `saved-game-fixture.mjs`: **not read whole** before changing; read the passages around each changed place, found by search.

## Searches not found or unclear

- `foundation_check.py --skip-test-citations` still reports quotation errors in tests; unclear from the flag's name.
