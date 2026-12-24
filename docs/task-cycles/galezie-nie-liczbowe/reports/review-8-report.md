FAIL 291379f0

Range reviewed: bc729a2d..291379f0 (Slice 8 alone). `git rev-parse HEAD` = 291379f0; `.the-way` on the pinned commit 49639a42.

## Findings

### Critical

None.

### Important (blocking)

**I1. The paragraph of a fight does not name the thrown weapon.**

- **Place:** `src/browser/view/combat-line.ts`, `characterTurnWords` (about lines 180-186). The instrumental is added only where `character.action.kind === "strike"`. The slice does not change this file.
- **What is wrong:** a throw reads „Mag rzuca: niedźwiedź 46/70”. It has to read „Mag rzuca kamiennym nożem: niedźwiedź 46/70”, and the same for „tłukiem”, „nożem z kła” and „włócznią”.
- **What requires it:** D-147 (`foundations/decisions.md:8023`): „A throw of „Rzuć” names its weapon by the same instrumental from the same data”. Its *Verification* lists „Mag rzuca bronią: niedźwiedź 46/70” under *violates*, and the printed line says even less. Task point 14 (`task.md:275`), which the slice's *Read* carries, asks the same and says a test checks each of the four weapons. No such test exists in `tests/sim/throw.test.mjs` or elsewhere in the range.
- **Why it matters:** the player cannot read from the chronicle what was lost. This matters most with two kinds of weapon in the backpack and a hand that already held one, where no refill element names it.
- **Evidence:** `reports/review-8-probe.mjs`, run on a build of 291379f0, printed: `... Mag bierze kamienny nóż z plecaka do ręki · Mag rzuca: niedźwiedź 46/70 · ...`. The executor reports the same as concern 1.
- **Note for the orchestrator:** the slice's *Change* list leaves `combat-line.ts` out. I did not read the plan, so I do not know whether a later slice holds this paragraph. At this head the requirement is unmet, and nothing in the dispatch names a slice that will meet it.
- Contradiction: yes — D-147

### Minor

**M1. A comment on the item targets is now incomplete.** `src/browser/sim/data/items.ts:196-197` says „`weapon` gives „Uderz” its targets (D-144)”. Since this slice the same property gives „Rzuć” its targets too, narrowed to the kinds kept piece by piece.

**M2. One assertion cannot tell a broken throw from a correct one.** The last assertion of `tests/sim/throw.test.mjs` compares `suppressedActionOn("throwWeapon", "deadZone")` with `suppressedActionOn("strike", "deadZone")`. Both sides come from the product, and both are false for an action of a weapon. So the assertion also passes if the function returns false for everything (`guidelines/testing.md`, "Test inputs and expected values").

## What I checked and found in order

- **Trust boundary** (`saved-game.ts`, `program-check.ts`). A record of a throw loads unchanged. It is refused with `broke: true`, with the stick, `__proto__` or `constructor` as the item, with no item, and with an extra key. `checkAction` refuses `stick`, `toString`, `undefined` and `7`. `throwWeapon` is in `COMBAT_VERBS`, so a throw as the activity of a map run is refused like every other action of combat. The record's `broke` check names `strike` alone, which is right, as a throw breaks nothing.
- **Effect.** The piece leaves slot and `gearPieces`. The refill takes the piece that came first. Another weapon in the hand is named before the lack. The wear takes nothing from the damage. No rank of „Mocniejszy cios” or „Parowanie” applies, since their data name `strike` alone. One throw gives one practice.
- **Other sites that treat a strike apart.** The refill and break words, the price, the targets, and the note „brak w plecaku — reguła poczeka” (absent at „Rzuć”, as D-306 and D-363 ask).
- **The shared sentence** `unknownPlace` in `character.ts` adds no import cycle, since both callers already imported that file.
- **Foundation.** D-774, D-457, D-772 (price, rank, tier 4) and the thresholds of D-495 (1270, 1760) agree with the code.
- **Size.** The quality test passes.
- **Executor's walk.** Its verdict that the paragraph case is not met agrees with I1. The cases it left unchecked give no separate reason; none of them bears on a finding.

## Declined to judge

- `tests/sim/former-names.test.mjs` does not register `throwWeapon` or `weaponThrow` and is red (1 failure, also for the ids of Slices before this one). `guidelines/coding-content-data.md` asks for them "in the same change". The slice's section declares red the hand-listed tests that later slices repair, so I set it aside. The orchestrator should confirm that Slice 25 or another slice lists this file.
- `tests/sim/skills.test.mjs` lists the old thresholds: the same declared class of red.
- The icon borrowed from „Uderz”: the slice's section gives it to Slice 13.
- The `progression` measurement the new thresholds need before the merge: the cycle keeps it for the human's signal.

## Checks

Build, tests and typecheck ran in a detached copy of 291379f0, each with more than 5 GB free.

| Check | Result |
|---|---|
| `npm run build` | exit 0 |
| `node --test --test-concurrency=2 tests/sim/throw.test.mjs tests/sim/paw-kick.test.mjs tests/sim/gear-combat.test.mjs tests/sim/pieces-run.test.mjs` | 40 pass, 0 fail |
| `node --test tests/sim/former-names.test.mjs` | 16 pass, 1 fail (see Declined to judge) |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` (in the task worktree) | 0 errors |
| `heavy.py -- python -B tests/quality/test_function_and_file_size.py` (shared queue) | exit 0, 2 tests OK |
| `node reports/review-8-probe.mjs <root of a built 291379f0>` | the paragraph without the weapon (I1); every crafted input refused, the unchanged record loaded |

Not run: `npm test` and the other test files (rule of the cycle), ESLint and Prettier (the executor's claim, unverified), a browser walk (the probe shows the paragraph, so I opened no browser), mutation testing (belongs to the review of the whole change).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `foundations/decisions.md`: D-147 (the paragraph of a throw; this is where I1 rests), D-143 (when „Rzuć” is revealed), D-150 (practice), D-495 (thresholds), found by searching „Rzuć” and „1270”.
- `src/browser/view/{combat-line,rule-picks}.ts`, `src/browser/sim/{action-targets,understanding,data/items}.ts`: other places that treat a strike apart.
- `tests/sim/former-names.test.mjs`: the register that the content-data guideline names.

## Working copies

- `.runs/review-8/head`, a detached worktree of 291379f0 with a junction `node_modules`. I removed the junction first (`rmdir`), then the worktree (`git worktree remove --force`, `git worktree prune`), then `.runs/review-8/`. The task worktree's `node_modules` is intact.
- `reports/review-8-probe.mjs` is kept beside this report.

## Unread material

I read the dispatch's passages of the task, its guideline ranges and the entries D-457, D-772 and D-774 whole. Of the entries in the plan's foundation rows, I did not read D-479 and D-144 whole.

## Searches not found or unclear

- Which slice writes the paragraph of a throw: nothing in the dispatch or the executor's report says.
