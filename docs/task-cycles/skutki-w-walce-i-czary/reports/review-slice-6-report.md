PASS ef6980970cc8061f7f621b868d29e83b4bf46408

# Review of slice 6 — range f38013ce..ef698097

Blocking: 0 · Minor: 3 · out of scope: 0

## Critical

None.

## Important

None.

## Minor

1. **A test this slice turns red stands on no list of the plan.** `tests/view/rule-picks.test.mjs:101`, "the actions stand in six named groups, in the order of the data" (assertion at line 130), lists the group „Żywność i walka” by hand and now fails because `ember` and `frost` stand after `gale`. The *Goal* names the tests that stay red and the slice that repairs each; this file is not among them, and the executor's report lists it only under "the remaining test files", not run. Why it matters: no slice owns the repair, so it would surface only in the full gate. It belongs with the slice 12 list. The hand-written `COMBAT_KINDS` of `tests/view/scene-picture.test.mjs:376` does not hold the two kinds either; that case is red before this slice for another reason (a target missing for „Skrzesaj”/„Naostrz”/„Załataj”), so the gap is hidden there. Evidence: the run of `tests/sim` and `tests/view` below; the diff printed is exactly `+ 'ember', + 'frost'`.
2. **Comments that the change made incomplete or false.** `tests/sim/combat-effects.test.mjs:2` says "No spell carries burning or slowing yet", which is now false. `src/browser/sim/combat-spells.ts:62-66` (doc of `castInCombat`) lists what each spell does at once and names „Zawierucha” alone as a spell that does nothing at once; `src/browser/sim/data/actions.ts:357` says "The spells of combat (D-144): …" and lists three (the new comment above `ember` covers the other two). Code and tests act correctly; only a reader is misled. The executor named the first two and left them as outside its *Change*.
3. **Three decisions still say that no test holds what the new test holds.** *Verification* of D-582 (a comparison by an agent alone), D-309 ("the reason of „Żar” and „Szron” while their effect lasts … no test holds") and D-150 ("the trees of „Żar” and „Szron”, which no test holds yet") in `foundations/decisions.md`. `tests/sim/effect-spells.test.mjs` now holds the recast, the refreshing of „Zawierucha”, the reason and its place before nature energy, and the practice of each tree. No binding sentence disagrees with the code. It needs to be done once in the cycle; no later slice is known to me to hold it.

## What was checked against the task and the foundation

- Data: labels, statuses, prices, effects, descriptions (word for word with *To do* point 2), group, order after „Zawierucha”, revelation by the bear, thresholds, names and order of the trees, predispositions of „Mag żywiołów” alone — all agree.
- D-582 / D-309 / D-177: the refusal reads the data, not a list of spells (so D-580 holds), comes before nature energy, and gives „trwa walka”; outside a turn the view holds no `lasting`, and the signs outside a fight still show „tylko w walce”.
- The engine's view passes the effects as the creature's part of the turn left them, so in a fight the creature opens the spell comes back in the very turn the effect ended, in agreement with D-582.
- D-121 / D-195 / D-548: a carried Understanding with the bear gets both spells and both trees; one with the wolf alone gets neither.
- Trust boundary: crafted actions and documents, below. No value threw outside the refusal, and no run-time effect can be smuggled in (`run.lasting` is refused as `shape`).
- No reserved choice, no irreversible operation, no invariant test changed, no code made for a test, no screenshot in the commits.
- Guidelines: size (no file or function newly near a threshold by the change), comments, isolation, unchanged inputs, no re-export — no departure beyond finding 2. The version of the save stays 28, as slice 5 raised it on the same unreleased branch.
- The executor's own-work check fits (the revelation by the bear is the part its tests do not reach); I confirmed the same result through the carrying. Its reason for making no walk (empty trees; slices 7 and 13 take the walks) is the plan's and holds.

## Declined to judge

- Martwa strefa lets a mage cast both spells: `deadZone.suppresses` in `src/browser/sim/data/maps.ts` lacks `emberSpell` and `frostSpell` (confirmed by the probe). *To do* point 4 needs it; the plan gives it to slice 7. The review of the whole change must see it done.
- A saved document whose last fight holds `creatureEffects` is refused as `shape` (confirmed by the probe). Since this slice the running game can make such a fight, so at this commit a save after a fight with „Żar” or „Szron” would not load strictly. The plan gives the strict load of the record to slice 9; the branch must not be released between the two.
- Branches of the two trees (slice 7), icons (slice 13), and the hand-written lists the *Goal* names as red (slices 11, 12, 13).
- The 16 citation errors of `foundation_check.py`: quotations of D-143 and D-290 in files this range does not touch.
- `checkAction` drops foreign keys of an action instead of refusing them: the behaviour of every action before this slice; the strict load itself refuses the extra key.

## Checks run

All in the reviewed worktree at ef698097, unless said otherwise.

- `npm test -- tests/sim/effect-spells.test.mjs`: exit 0, 5 pass. The same for `tests/sim/combat-effects`, `combat-spells`, `rule-signs`, `saved-game`, `carried-versions` and `tests/view/icon-credits`: exit 0 each.
- `npm run typecheck`: exit 0. ESLint on the changed sources and the new test: exit 0. `prettier --check` on every changed file: clean.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: exit 1, the 16 errors above.
- `node --test --test-concurrency=3 "tests/sim/*.test.mjs" "tests/view/*.test.mjs"`: exit 1, 5596 pass, 26 fail, 11 min 8 s. 21 fail in files the *Goal* names; 1 is finding 1; 4 come from other causes than this slice: `flint.test.mjs:98`, `mending.test.mjs:93` and `:290` (the icon expected of „Skrzesaj”, „Naostrz”, „Załataj”), `scene-picture.test.mjs:376` (known red before the slice). The base was not run; the cause was read from each failure's message.
- Probe on a copy of the build: `checkAction` with foreign keys, `Ember`, `__proto__`, `toString` and an array as the kind (taken as the plain action, or `ProgramCheckError`); `loadSavedGame` with practice −1, a rank of another tree, an unknown rank, a rule with an extra key, an unknown kind, `run.lasting` (all `shape`), rules and combat turns of `ember` and `frost` (load); a fight with „Żar”, „Szron” and „Iskra” together (cast order ember, frost, spark, spark, ember, frost; 100 nature energy to 0; practice 2, 2, 2).
- Nine mutations of the built code against the new test, all killed: view without `lasting`; any lasting effect refusing; another reason; no refusal; „Szron” growing the tree of „Żar”; burn of 3 turns; slow of 3 turns; price 14; nature energy before the lasting effect.

Not run: `tests/balance` and the Python tests (the cycle's full run); Stryker (the reviewer of the whole change's). No check ran longer than 15 minutes.

## Reach beyond the dispatch

- `foundations/decisions.md` D-582, D-580, D-581, D-121, D-195, D-379, D-548: the rows the section names by number, and what a carried game gains from the bear.
- `src/browser/sim/completed-understanding.ts`, `combat.ts`, `program.ts` (passages of combat), `tests/quality/eslint-size-rules.mjs`, `tests/sim/saved-game-spells.test.mjs`, `flint`, `mending`, `rule-picks`, `scene-picture` tests: the callers and the causes of the red tests.
- `reports/slice-6-extra.md` and the start of `reports/executor-6-handoff.md`: the current line ranges of the entries. The handoff keeps other files of the record directory from me; I opened these two beyond that limit, and nothing in the findings rests on them except the note that `scene-picture` was red before the slice.

## Working copies

`.runs/worktrees/skutki-w-walce-i-czary/.runs/review-slice-6/` — a copy of the build and of `tests/sim`, the probe, the mutation script and the log of the test run; removed. A temporary log `.runs/rs6.log` in the reviewed worktree; removed. The builds of `npm test` rewrote the ignored `dist/` there.

## Unread material

- `guidelines/testing.md`: read at the lines the selection gives (1-154, 198, 282-563), not whole.
- D-495: the binding text and *Verification* read (its thresholds agree with the data), *Rationale* and *Rejected* not.
- `task.md`: lines 38-46 and 268, and single lines found by a search for "Verification".

## Searches not found or unclear

- Which slice brings *Verification* of D-150, D-309 and D-582 up to date: not found in what I was given.
