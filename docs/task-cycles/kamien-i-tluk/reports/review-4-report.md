PASS ad04985ddfc3d996bed904c0078a10c35b1d69a6

# Review of Slice 4 („Uderz — {rzecz}”), range `0a0a1ce7..ad04985d`

Reviewer of stage `review-change`, read-only. `git rev-parse HEAD` in the task's worktree is
`ad04985d…`, the head given; the range holds one commit, `ad04985d`. The diff was computed with
`git diff 0a0a1ce7..ad04985d` and `git log 0a0a1ce7..ad04985d`.

Counts: blocking 0 · Minor 1 · out of scope 0.

## Findings

### Critical

None.

### Important

None.

### Minor

**M1. `src/browser/sim/program.ts:617-622`: `otherInHand` checks for `null` a value that cannot be `null`.**
The `.find((piece) => piece !== null && piece !== item)` already drops the empty slot, so `held` is
either an item or `undefined`. The `held === null` half of the return condition is dead code. It
makes the reader think an empty hand can reach that line, which it cannot.
Evidence: Stryker mutant `program.ts:620:32` (`held === undefined || held === null` → `held ===
undefined || false`) survives as an equivalent mutant
(`.runs/task-cycles/kamien-i-tluk/reports/review-4-stryker.log`). It has no effect on behaviour. Polish.

## What I checked, claim by claim

- **The strike is one verb whose targets are the weapons in the data (D-443, D-144, Q4 a).**
  `ACTIONS.strike` has `itemTargets: { property: "weapon" }` and `combat: { strikes: "target" }`.
  `TargetProperty` gains `"weapon"`. The stick has `weapon: { damage: 6 }` and the club
  `weapon: { damage: 12 }` (Q8). `itemTargets("strike")` gives `["stick","club"]`, and a weapon
  added to `ITEMS` in a test becomes a target that deals its own row's damage. That is D-144's
  "complies: a weapon added by a row of the items' data becoming a target of „Uderz”" and its
  "violates: the damage of a weapon written into the code of combat". `combatDamage` reads
  `ITEMS[item].weapon.damage`; no number is written into `combat.ts`. Stryker kills every mutant of
  `combat.ts:190-191` (the base damage and the bonus).
- **The weapon comes from the main hand only, and an empty hand takes the named weapon from the
  backpack in the same turn (D-456, D-457).** `pieceSlots` gives `[WIELDING_SLOT]` for the strike.
  `combatPiece` takes the named item from the hand, or refills an empty hand that it fits from the
  backpack. In the test, a club in `pocket1` is not taken. In the refill table, the other weapon
  stays in the backpack.
- **Another weapon in the hand: the strike is not carried out, with „w ręku: {rzecz}”, and the hand
  state comes before the lack (D-380, D-144 "the strike swapping none").** `combatRefusal` returns
  `otherInHand(...) ?? "brakuje 1 × {rzecz}"` only where `combatPiece` is `null`. A hand that holds
  another weapon therefore never refills or swaps. Stryker kills every mutant of
  `program.ts:597-599`. I also checked D-144's comparison case "„Załóż — Tłuk” above „Uderz — Tłuk”
  with the stick in the hand" with a probe. Turn 1: „Załóż” puts the club in the hand and the stick
  in the backpack. Turns 2 and 3: the strike deals 12 and 12, the wolf is defeated, health is 79
  (`reports/review-4-probes.txt`). That matches D-144 "complies".
- **Not a finding, a point of wording.** `otherInHand` names *any* item in the hand that is not the
  named weapon. D-380 speaks of "another weapon". The executor flagged this (choice 2). With today's
  data only the stick and the club fit the main hand, and both are weapons, so the two readings give
  the same result. My probe that forces a bandage, rope or stone into the hand gives „w ręku:
  opatrunek / sznur / kamień”, but the gear's own check refuses those states. For a non-weapon in
  the hand, D-380 says nothing, and „brakuje …” would be false there because the hand is not empty.
  No finding.
- **Damage with „Mocniejszy cios” for every weapon (D-379, settlement row 8), and growth of „Walka
  bronią jednoręczną” for every target (D-150, settlement row 7).** `BRANCHES.strongerStrike.effect.actions`
  is `["strike"]`, and `skillBonus` matches on the kind alone. `oneHandedCombat.grownBy` is
  `[{ action: "strike" }]` with no item, and `pairCovers` treats a pair with no item as covering
  every target. The tests cover club +2/+4 and stick +2/+8, and practice for stick and club.
- **The program check (`programs.ts:200-207`) accepts the strike only with a weapon target.**
  `case "strike"` goes through `checkTarget`. It reads `itemTargets` at each call and keeps only
  string values among the targets, then builds the action from `kind` and `item` alone.
  `strikeWithStick` is off the closed list (`default` throws `ProgramCheckError`). The invariant
  `program-closed-lists` still holds in the code. Its test `tests/invariants/test_program_closed_lists.py`
  still names `strikeWithStick` (lines 129 and 168) and fails for Slice 5, as the Goal says. The
  invariant test was not changed in this range.
- **The trust boundary `src/browser/sim/saved-game.ts` (crafted input).** The range changes only the
  key of `COMBAT_VERBS` (`strikeWithStick` → `strike`). `Record<CombatVerbKind, true>` makes a
  missing or extra key a type error. I read how a document's action is read (`saved-game.ts:255-354`,
  `690-839`):
  - `action()` builds a one-rule program and passes it to `program()`, which runs `checkProgram`
    and then `matches(value, checked)`.
  - So a strike with no target, a rope, the stone, an item outside the data, a non-string item, the
    former kind `strikeWithStick`, or an extra key (`damage: 999`, which `checkProgram` drops and
    `matches` then refuses as a foreign key) each end in `ProgramCheckError` or `refuse()`, which
    is a `shape` refusal, not a throw.
  - My probe of the check alone (`reports/review-4-probes.txt`) refused `__proto__`, `constructor`,
    `toString`, `["stick"]`, an object with `toString`, `null`, `"Stick"`, `"stick "` and the kind
    `"Strike"`. It accepted `{kind:"strike",item:"club",damage:999}` with the key stripped, which
    `matches` refuses in the load.
  - `currentActivity` refuses a strike as the activity under way, because `strike` is in
    `COMBAT_VERBS` (`saved-game.ts:715`).
  - `characterAction` still admits `refill: true` for a strike, because `combatItem` gives its
    target.

  No running test reaches this: `loadSavedGame` refuses every document on the base and at the head
  (the executor's probe; `tests/sim/saved-game.test.mjs` already fails, Slice 16). The judgment above
  rests on reading the code and on the probes of `checkProgram`. The saved-game cases of the strike
  belong to Slice 16, as the handoff says.
- **`actionPrice("strike", …)` gives no price.** It falls to `default` with no pieces and no
  nature energy. The test asserts it.
- **Reference programs.** `strike = { kind: "strike", item: "stick" }`.
  `tests/balance/agreement.test.mjs` passes (12/12), so the reference programs fight as before.
- **The `decision:` line of D-145 in `tests/sim/combat.test.mjs` is dropped**, as the plan allows.
  `foundation_check.py` reports no line on any file of this slice. Its 7 errors are the D-121 and
  D-145 quotations of `data.test.mjs`, `encounters.test.mjs`, `gear-combat.test.mjs` and
  `gear-combat-wear.test.mjs`, which other slices own.
- **The tests against the Goal (handoff note 4).** The Goal's failing cases are all present and
  each asserts its value:
  - the club's 12 (two strikes, 86 health);
  - the stick's 6 (the existing four strikes, 79, and the refill row 6);
  - each weapon with „Mocniejszy cios” (14, 16, 8, 14);
  - the refused strike with the other weapon in the hand, with its reason and with the kick taken
    instead;
  - the refill of the named weapon into an empty hand, the other weapon left in the backpack.

  Expected values come from D-144's numbers (wolf 24 health, bite 7, kick 3) and from D-379's +2,
  not from the code. Reasons are asserted word for word, which D-380 fixes. These cases cannot
  fail at an assertion on the base, because the kind does not exist there and the error is a type
  or `TypeError`. The mutation run at the head shows that they fail when the behaviour breaks:
  - every mutant of the damage, the bonus, the refusal order and the `case "strike"` of the check
    is killed;
  - the four mutations the executor reports in its own-work check fit these kills.

  Mutating the shared `ITEMS` (the `mace` row, restored in `finally`) follows the practice already
  used in `tests/sim/tree-entry.test.mjs` and `tests/view/program-editor.test.mjs`.
- **Code that passes a test without meeting the requirement.** I found no branch or value that
  exists for a test input, and no expected value written into the product.
- **Reserved choices.** None taken.
- **Guidelines.**
  - The data stay constants (simulation isolation).
  - No exported function writes to its argument: `withPiece` and `combatPiece` build new values.
  - Size rule: 0 over threshold.
  - Linter and Prettier pass.
  - Saved-game guideline, "Wersja podnoszona razem z kształtem": the type `Action` changes shape,
    but the plan gives the version to Slice 16. See *Declined to judge*.
  - The strike is no ordinary action (it has `combat`), so it is no key of `minutesByAction`.
- **The executor's walk.** It was not performed, and the report gives the reason: the screens that
  would show the strike still read the old kind until Slices 8, 9, 23 and 24, and no saved game
  loads. The reason holds for this intermediate state.

### Mutation run (testing guideline, "Mutation testing")

StrykerJS ran at the head on the changed ranges: `program.ts:507-623`, `combat.ts:183-205` and
`programs.ts:200-207`. It used the 41 `tests/sim` files that pass at the head. The 14 files that
fail now for later slices were left out, since Stryker's first run needs a green suite. Result: 104
killed, 38 survived, 12 with no coverage.

How I class the survivors:

- **Equivalent with today's data:**
  - `combat.ts:192` `damage > 0` → `true` or `>= 0` (no damaging action deals 0);
  - `combat.ts:196` `?? undefined` → `&& undefined` (a pair with no item covers every target);
  - `combat.ts:199` `"reducesNextDamageBy" in effect` → `true` (only „Odskocz” reaches it);
  - `program.ts:528` and `program.ts:530` (a target of the strike is always a weapon that the check
    admits);
  - `program.ts:615` (only the bandage fits a pocket, so „Ucisk” never meets another item in a
    pocket);
  - `program.ts:619-620` (reached only where the named weapon is not in the hand; see M1).
- **Covered by test files left out because they fail until a later slice:**
  - the „Ucisk” and healing lines (`combat.ts:184`, `program.ts:542-543`, `563`, `573-575`,
    `592-595`): `tests/sim/pressure.test.mjs`, Slice 7;
  - the reduction bonus of „Odskocz” (`combat.ts:201-202`): `tests/sim/skills.test.mjs`, Slice 6;
  - the `case` labels of `craft`, `tend`, `pressure` and `equip` in `programs.ts:202-205`:
    `tests/sim/action-targets.test.mjs` and `tests/sim/previous-programs.test.mjs`, Slices 5 to 9.

  None of these lines is strike-specific code of this slice.
- **No coverage:** the two throws that cannot be reached (`combat.ts:185` and `203-204`, a chosen
  strike whose target has no weapon), plus the pocket and full-health lines left to the excluded
  files above.

**No real gap needs a new assertion in this slice.** Log, configuration and JSON report:
`.runs/task-cycles/kamien-i-tluk/reports/review-4-stryker.log`,
`.runs/task-cycles/kamien-i-tluk/reports/review-4-stryker-config.json` and
`.runs/task-cycles/kamien-i-tluk/reports/review-4-stryker-mutation.json`.

## Declined to judge

- **The version of the saved game.** `SAVED_GAME_VERSION` stays though the type `Action` changes
  shape (`strike` with `item`). The slice's Goal keeps the version and the plan gives it to Slice 16.
  This is an intermediate state of the branch that no merge carries alone.
- **`loadSavedGame` refuses every document**, on the base `0a0a1ce7` as well as at the head
  (executor's probe). This predates this range, and the plan gives it to Slice 16.
- **The words of the branch „Mocniejszy cios”** („Większe obrażenia patykiem”, preview from 6):
  owned by Slice 11, per the handoff.
- **`GEAR_PLACES.mainHand.refill` („bierze patyk z plecaka do ręki”) and the status „Uderza”**,
  which the line of combat prints as „Mag uderza”: owned by Slice 23, per the handoff.
- **Test files that fail now for a later slice**, as the Goal lists them, and the failures of
  `action-targets`, `repertoire`, `gear-rule-panel` and `item-verb-panel`, the same on the base:
  owned elsewhere, per the handoff.

## Checks run

Run in a detached worktree of `ad04985d` under `.runs/review-4/head`, with `node_modules` and
`.the-way` joined by junctions to the task's worktree (`.the-way` at
`6ed3cb364adedacea214d2a0df690cea32f2e72f`, the pinned commit).

| Command | Result |
|---|---|
| `npm test -- tests/sim/combat.test.mjs` | exit 0, 20 of 20 pass |
| `npm test -- tests/balance/agreement.test.mjs` | exit 0, 12 of 12 pass |
| `npm run typecheck` | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | "0 functions and files over a threshold in 387 files" |
| `npx eslint` on the 10 changed files | exit 0 |
| `npx prettier --check` on the 10 changed files | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py` | exit 1, 7 errors, none on a file of this slice (listed above) |
| `node node_modules/@stryker-mutator/core/bin/stryker.js run stryker.review.json` (the changed ranges, the 41 passing `tests/sim` files) | exit 0; 104 killed, 38 survived, 12 no coverage; survivors classed above |
| probe `review-4-probes-source.mjs.txt` (crafted strike actions at `checkProgram`; a non-weapon in the hand; „Załóż — Tłuk” above „Uderz — Tłuk”) | results in `reports/review-4-probes.txt`, as described above |

Not run: the full gate `npm test`, which is the orchestrator's or CI's run. Not run either: a load
of a saved document holding the strike. `loadSavedGame` refuses every document at the head and on
the base, so such a run would show nothing about the key; that check is unverified until Slice 16.

## Reaches beyond the dispatch

- `src/browser/sim/skills.ts`, `practiced`, `skillsGrowing`, `pairCovers` and `skillBonus`:
  to judge D-150 and D-379 for every target.
- `src/browser/sim/understanding.ts:40-99`: how the pairs of a verb with targets enter the
  repertoire.
- `src/browser/sim/data/gear.ts`, searched for `pocket`: whether the slot `pocket1` in a test is
  real.
- `balance/trace.mjs:45-55` and searches of `balance/`: whether the balance instrument names the old
  kind, or prints the strike's item, or lays weapon rows. It does none of these.
- `tests/invariants/test_program_closed_lists.py`, searched for `strike`: why it fails (Slice 5).
- `src/browser/sim/program.ts:90-130` and `:440-640`, `src/browser/sim/combat.ts` whole,
  `src/browser/sim/programs.ts:1-300`, `src/browser/sim/saved-game.ts:255-354` and `:690-839`:
  the code that the change and its callers reach.
- Searches of `src/` for `"strike"`, `strikeWithStick`, `kick`, `TargetProperty`/`itemTargets`
  and `.combat`: every place that names combat kinds or reads a combat effect.
- `a note of the author's vault`: read before writing the probes, as the
  user's instructions require.

## Working copies

- A worktree of `ad04985d` at `.runs/review-4/head`, with
  junctions for `node_modules` and `.the-way`, its build output (`dist/`), the Stryker sandbox and
  its configuration `stryker.review.json`. I removed the junctions with `rmdir` first, so their
  targets stayed; `node_modules` and `.the-way` of the task's worktree are intact, and `.the-way`
  is still at `6ed3cb36…`. Then `git worktree remove --force`, then `git worktree prune`.
  `git worktree list` no longer shows it.
- The probes and their outputs, and the logs, in `.runs/review-4/`:
  removed with the directory. What the report needs is kept in
  `.runs/task-cycles/kamien-i-tluk/reports/`:
  - `review-4-stryker.log`
  - `review-4-stryker-config.json`
  - `review-4-stryker-mutation.json`
  - `review-4-probes.txt`
  - `review-4-probes-source.mjs.txt`
- `git status --short` of the task's worktree is clean.

## Unread material

- `src/browser/sim/saved-game.ts` (1558 lines): read 255-354 and 690-839, plus searches of the
  file for `COMBAT_VERBS`, `checkProgram`, `CombatVerbKind`, `strike`, `equip` and `refill`. The
  rest is unread.
- `src/browser/sim/programs.ts` (883 lines): read 1-300. The rest is unread; a search of `src/`
  finds no other place in it that names a kind of action.
- `src/browser/sim/program.ts` (738 lines): read 90-130 and 440-640, and the diff. The rest is
  unread.
- `src/browser/sim/types.ts`, `src/browser/sim/data/actions.ts`, `src/browser/sim/data/items.ts`
  and `src/browser/sim/data/skills.ts`: read the diff and its context. The rest is unread.
- `.runs/task-cycles/kamien-i-tluk/task-frozen.md`: not opened. Its three passages were read word
  for word as the handoff carries them.
- Everything else the dispatch names was read whole: the five guideline files,
  `foundations/part_map.md:34-65`, the invariant `program-closed-lists`, D-144, D-150, D-379,
  D-380, D-443, D-456, D-457, D-290, `src/browser/sim/action-targets.ts` and the executor's report.

## Searches not found or unclear

- I did not find what makes `loadSavedGame` refuse every document on the base and at the head. I
  did not look for the cause; Slice 16 owns it.
- A mutation run over the full `tests/sim` list could not be made: 14 of its files fail at the
  head for later slices, so Stryker's first run would fail. The run used the 41 passing files, and
  the survivors this leaves are classed above.
