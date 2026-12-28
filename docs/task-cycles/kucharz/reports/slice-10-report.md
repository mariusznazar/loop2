# Slice 10 — „Rozpal latarenką — ognisko” on a map

**Status:** done with concerns (two tests that no slice's *Goal* announces fail after this slice: `tests/view/action-coverage.test.mjs`, `tests/view/rule-pick-view.test.mjs`)

## Commit and files

Base c05445ac. Commit `84967d83` (author the author's address), not pushed.

| File | + | - |
|---|---|---|
| src/browser/sim/data/actions.ts | 22 | 1 |
| src/browser/sim/data/skills.ts | 2 | 0 |
| src/browser/sim/landing.ts | 12 | 18 |
| src/browser/sim/program-check.ts | 2 | 0 |
| src/browser/sim/program.ts | 39 | 12 |
| src/browser/sim/revealing-events.ts | 10 | 1 |
| src/browser/sim/run.ts | 1 | 0 |
| src/browser/sim/types.ts | 3 | 0 |
| src/browser/view/rule-fault-words.ts | 1 | 0 |
| tests/sim/lantern-fire.test.mjs (new) | 226 | 0 |
| tests/sim/former-names.test.mjs (outside *Change*) | 1 | 0 |

## Checks

- Test first: `npm test -- tests/sim/lantern-fire.test.mjs` before the code, exit 1: 9 of 10 tests failed (the order of `ACTIONS` and the meeting by assertion; the others because the kind did not exist: `TypeError` reading its row, „action kind lanternCampfire is not on the closed list”). The attack case passed before the code, so that run shows nothing of it.
- After the code the same command gave exit 1 once: the refusal case expected „brakuje 1 × patyk” with 0 sticks, the code rightly said 2. The mistake was in my expected value; the case now gives 1 stick. Final run exit 0.
- `npm run typecheck` — 0
- `npm test -- tests/sim/flint.test.mjs` — 0 (22 pass)
- `npm test -- tests/sim/campfire.test.mjs` — 0 (36 pass)
- `npm test -- tests/sim/archetype-condition.test.mjs` — 0 (8 pass)
- `npm test -- tests/sim/craftsman-first-maps.test.mjs` — 0 (3 pass)
- `npm test -- tests/sim/lantern.test.mjs` — 0 (7 pass)
- `npm test -- tests/view/rule-fault-words.test.mjs` — 0
- `npm test -- tests/quality/test_function_and_file_size.py` (through heavy.py) — 0
- `python -B .the-way/elements/common/foundation_check.py` — first run 1 (two `decision:` quotations of mine did not begin a sentence of D-560), after the fix 0
- `npm test -- tests/sim/former-names.test.mjs` — 0 after the register line
- prettier `--check` and eslint on the changed files — 0
- Beyond the *Checks*: `node --test --test-concurrency=2 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"` through heavy.py, about 14 min, 7749 tests, 87 fail (run before the register line).
- Not run: the full gate (`npm test`), by the handoff.

## Failing tests of the batch

Announced by the *Goal* (left as they are): tests/sim `carried-fields`, `content-identifiers`, `data`, `enchanted-piece`, `furnace-walk`, `pieces`, `program-closed-lists`, `repertoire`, `saved-game`, `saved-game-camp`, `saved-game-extracted-here`, `saved-game-made-here`, `saved-game-meal`; tests/view `action-suggestion`, `doing-movements`, `icons`, `program-editor`, `rule-picks`.

Not announced, each passing on the base (measured in a worktree of c05445ac):

- `tests/sim/former-names.test.mjs` — the register lacked `lanternCampfire`. Fixed by one line, as `coding-content-data.md` asks for a new identifier in the same change. Outside my *Change*.
- `tests/view/action-coverage.test.mjs` — „the action lanternCampfire on null has no movement in the scene”. Not fixed: it needs a row in `src/browser/sim/data/movements-doings.ts` (To do, item 10). I recommend Slice 23, which already repairs `doing-movements.test.mjs`.
- `tests/view/rule-pick-view.test.mjs:494` — the written-out cells of the group „Ogień” lack the new cell. Not fixed: a view test outside my *Change*. I recommend Slice 24, which already repairs `rule-picks.test.mjs`.

## Own-work check

Requirement most likely to be missed: the mage has the skill the action grows and must still not do it, while a lantern is needed only at the start. Cases in `lantern-fire.test.mjs`: the mage reads „robi to kucharz” and the cook and craftsman do not; an end with no lantern still lights the fire; a finished lighting leaves the lantern and a flint of the backpack as an idle minute does; every rank of every branch leaves 5 minutes and 2 sticks. All pass.

## Walk and screen

- Left to Slice 23, as the *Goal* says: the walk of To do, item 6.
- Item 8 (the meeting reveals the action, „Zasil” and no „Energia natury”): **not walked**. It is checked by simulation tests only. The screens that show the action are not finished (movement, pick, icons: the failing view tests above), so I recommend that it joins the walk of Slice 23.
- Screenshot of the new cell in the pick: **unchecked**, for the same reason.

## Choices

- New field `ActionDef.needsInBackpack` (`'lantern'` on this action), read by the refusal. Rejected: the item id in `program.ts` (the invariant `content-identifiers` forbids it) and reading the `lamp` mark of the items (it says what a lamp is, not which action asks for one). Cost if wrong: one field and one function.
- New `campfireSticks(kind, skills)` in `program.ts`, used by the price, the refusal and the landing, in place of two ternaries. Rejected: a third arm in each.
- The landing of the lantern does not call `flintUsed`/`toolUsed`, as the *Goal* asks. The refusal still passes through `lackingTool`, which returns null for it and takes no use.
- The reveal of „Zasil” reads the practice of `campfireCrafting` rising, as the flint reads `fireStriking`.
- Description of the action: „Zapala ognisko na kafelku postaci latarenką.” — my wording, shaped on that of „Skrzesaj — ognisko”; the task gives only the camp's.
- Tests carry `decision:` lines (D-290, D-560, D-380, D-1017, D-120).

## Other places that state what changed

Searched: the lists of campfire actions by identifier (`flintCampfire`, `flintItem`, `feedCampfire`, `lightCampfire`) over `src/browser`; phrases „by the spell „Zapal” or”, „both/two lightings”, „by the flint”, „either way”; the nature-energy wording the *Goal* names.

Changed: the doc of `NATURE_ENERGY_NAME` (`data/actions.ts`), the doc of `finishUse` (`landing.ts`), the header doc of `happened` (`revealing-events.ts`).

Named only, outside my *Change*:

- `src/browser/sim/data/revelations.ts:37` — the doc of `kindled` names only „Zapal” and „Skrzesaj” as lightings that start a fire.
- `src/browser/sim/data/hints.ts` (about line 530) — the campfire hint's `secondPlace.actions` lists `lightCampfire`, `flintCampfire`, not `lanternCampfire`. Whether the hint should point at it is for the slice or return step that takes it.
- `src/browser/sim/camp-pick.ts:167-168` — repeats the choice of the sticks of a campfire lighting with its own ternary; `campfireSticks` now holds it. It should be merged when the camp takes the lantern.
- `foundations/decisions.md`, *Verification* of entries that now have a test line for a part they call unchecked: D-290 (place of the action), D-380 (order of its reasons), D-560 (the lighting with a lantern), D-1017 („No invariant and no test checks any part”), and possibly D-120.

## Reaches beyond the dispatch

- D-290, D-380, D-451, D-560, D-1017, D-120 read whole from `foundations/decisions.md` (the rows the handoff names).
- `understanding.ts` (`pairOpen`), `tools.ts`, `character.ts` (the refusal words), `camp-programs.ts`, `hints.ts`, `content-identifiers.test.mjs`, `archetype-condition.test.mjs`, `lantern.test.mjs`, `flint.test.mjs` — by ranges, to see how the mark of Slice 8 and the existing lightings work and are tested.
- `.the-way/elements/decisions/template.md`, section "Verification" — for the `decision:` lines.

## Working copies

`.runs/executor-10/` (edit script, logs, and the base worktree `base/` with a junction to the task's `node_modules`) and `.runs/executor-10-red.log`: removed. The junction was removed on its own before the worktree; the task's `node_modules` is intact.

## Unread material

`types.ts`, `program-check.ts`, `data/skills.ts`, `rule-fault-words.ts`: read by the ranges around the changed places, not whole.

## Searches not found or unclear

- The *Goal*'s list of tests left failing omits `action-coverage`, `rule-pick-view` and `former-names`.

## Problems observed

- The hook `rules-on-demand` stopped two Bash calls once each to show its rule files; the calls were repeated.
