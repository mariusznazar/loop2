PASS 429dc9899e52127366c04b856be76d79da71d7d7

# Review of slice 6 — range `4dee7ef8..429dc989`

Blocking: 0. Minor: 3. Out of scope: 1.

## Critical

none

## Important

none

## Minor

1. **The event that reveals the four actions is held by no test** — `src/browser/sim/data/actions.ts`, `revealedBy` of `enchantFlame`, `enchantEmber`, `enchantFrost`, `enchantWarmth`. The three weapon rows were changed in a built copy to `{ kind: "crafted", item: "stick" }`, and `tests/sim/enchanting.test.mjs` still passed 9 of 9. The values themselves are right against the plan and task point 2. Consequence: a wrong event would stay unseen until slice 7, whose test of the discovery has to catch it for a weapon and for clothing. The author names this gap himself.
2. **The verification of D-380 says something the slice made untrue** — `foundations/decisions.md`, D-380, *Verification*: "For the order of the reasons of the four actions „Zaklnij”, which no test holds yet". `tests/sim/enchanting.test.mjs` now holds that order, with a `decision:` line. The binding sentence and the code agree, so no reader is misled about behaviour; the entry is outside the slice's *Change*, and the author reports it. To correct in the return step, together with D-791 and D-792, whose *Verification* names an agent alone.
3. **A list and its comment no longer complete** — `src/browser/view/scene-gathering.ts:25-46`, `USES_BACKPACK`: "The actions whose end takes pieces out of the backpack" lacks the four kinds, which take a fang. The author suspects an effect; there is none today. The list guards only the reading `backpack[resource]` of the gathered resource, and the fang is an item that no gathering gives, so taking it cannot hide a hit. What is left is a comment that is not true of the four actions. Outside *Change*.

## Out of scope

- `src/browser/view/item-target-pick.ts`, `itemTargetPick`: each target of „Zaklnij” reads the price that also stands at the verb's cell (author's observation). „Odnów” does the same today with its nature energy, so the slice brings no new behaviour of the pick. Slice 16 owns the pick.

## What was checked against the task and the foundation

- Data: order at the end of „Czary” after „Odnów”, 60 minutes, 40 energy, „Zaklina”, „Co zakląć?”, the icon of „Odnów”; the four descriptions compared word for word with the table of the task: the same.
- Refusals and their order (D-380, D-310): thing, enchantment, fang, energy. `judgeRule` asks `outsideReason` first, unchanged.
- D-791: only `flame` gives way, only to `ember` and `frost`; the same power is refused whatever its number; the shield is no target.
- D-792: the fang and the energy leave together, in the last minute, through `finishUse`; where `enchanted` gives `null`, `landUse` returns the very state it got, so no fang, no energy and no practice (`actionLanded` adds practice only where the state changed). Wear of clothing is borne before the landing, so a garment breaking in the very last minute gives no effect either.
- No import closes a circle: `enchanting.ts` takes `combat-spells.ts` as a type alone, and the other imports lead to no caller of it.
- No code made for a test; no reserved choice; no operation that cannot be undone; no screenshot in the range. No invariant test changed. The changes of the two existing test files add the four kinds and weaken no check.
- Trust boundary (`program-check.ts`): an action is built from `kind` and `item` alone and the item is compared with the targets of the data, so inherited names do not pass. Results of the crafted saves below.
- Author's own-work check: it fits the weakest place, the closed lists of actions, and the broad run would catch it. My search for the lists that name `renew`, `sharpen` and `patch` over `src`, `balance`, `scripts` and the tests found no further list in the product but `USES_BACKPACK`.
- Walk: left to slice 7 by the plan. The judgement agrees with the change: a new game shows none of the actions.

## Declined to judge

- A craftsman of a carried save that holds „Odnów” is not refused „robi to mag” yet, since no skill grows the four actions — slice 7 brings the tree.
- `enchantEmber` and `enchantFrost` revealed together with `enchantFlame`, and the icon of „Odnów” at all four — interim states the plan sets, for slices 7 and 13.
- The description of the fang in the data — point 2 of the task, not named in this slice's *Goal*.

## Checks

Run in a worktree of the head commit, unless said otherwise.

- `npm run typecheck`, `npm run build` — finished with no error printed (output read through `tail`, exit code not read).
- `node --test` on one built copy, exit 0 each: `tests/sim/enchanting` 9/9, `mending` 25/25, `rule-signs` 53/53, `saved-game` 84/84, `combat-spells` 9/9, `carried-versions` 19/19, `content-identifiers` 6/6, `saved-game-spells` 16/16, `tests/view/scene-picture` 86/86.
- `node --test --test-concurrency=2` on the ten announced red files (`tests/sim`: `program-closed-lists`, `former-names`, `rule-pick-data`, `data`, `spells-data`; `tests/view`: `spells-pick`, `icons`, `rule-picks`, `rule-pick-view`, `program-editor`): 252 pass, 15 fail. Fourteen show in their output only the four new kinds or `enchantable: true` missing from hand-written lists. The fifteenth, the case of `rule-pick-view` „the six groups of the pick of an action…”, printed no difference in the lines I filtered, so its cause was not read. All ten files are announced by the plan. The other two announced files, `content-identifiers` and `carried-versions`, pass, as the author says.
- Mutations of the built code, each against `tests/sim/enchanting.test.mjs`: flame taking flame — caught; 59 minutes — caught; 39 energy — caught; the fang not taken — caught; landing going on with no effect — caught; another `revealedBy` — not caught (Minor 1).
- Crafted saves, `reports/review-slice-6-probe.test.mjs` (copy it to `tests/sim/` of a built checkout, run `node --test tests/sim/review-slice-6-probe.test.mjs`): exit 0, nothing thrown. Refused as `shape`: each weapon action with a stick, a shield, a tunic, `__proto__`, `constructor`, `null`, a number, a list, an object, no item, an extra field; „Zaklnij ciepłem” with a club; an unknown kind; a move's tile; the count of minutes missing or negative; gear with no piece. A save in the last minute of an enchanting with no fang, no energy, an empty hand or a piece with `frost` loads and lands with no effect, no fang and no energy taken; the control lands with `ember` 5, 0 fangs and 60 energy.
- `npx eslint` on `src/browser/sim`, `rule-picks.ts` and the three changed test files — exit 0. `npx prettier --check` on the same — all in style.
- `npm test -- tests/quality/test_function_and_file_size.py` through `heavy.py` — exit 0, 2 tests.
- `foundation_check.py --skip-test-citations` — exit 1, 27 errors; without the switch also 27. None names a file of the slice. That the base gives the same 27 is the author's claim; I did not run the base.
- Not run: `npm test` whole, the browser tests and the broad run of 6290 tests (limits of this computer; the full suite is the cycle's own run).

No command ran longer than 15 minutes.

## Reach beyond the dispatch

- D-791 and D-792 whole, glossary `enchantment` — the rows of the handoff name them.
- `program.ts`, `run.ts`, `landing.ts`, `pieces.ts`, `saved-game.ts`, `understanding.ts` (parts), `scene-gathering.ts`, `item-target-pick.ts`, `program-editor.ts`, `rule-pick.tsx` (parts) — callers and readers of the closed list.
- `tests/sim/order-fixture.mjs`, `saved-game-spells.test.mjs` (parts) — helpers of the tests and of the probe.
- `plan.md` by search for D-380 and `scene-gathering` — who corrects them; no later slice names `scene-gathering.ts`.

## Working copies

`.runs/review-slice-6/` with the worktree `wt` of `429dc989` and a junction `node_modules`: the junction removed first (its target intact), then `git worktree remove --force`, `git worktree prune` and the directory. No remainder. Kept: `reports/review-slice-6-probe.test.mjs`.

## Unread material

- `tests/sim/mending.test.mjs:1-70` — run, not read.
- The foundation sections, guidelines and passages of the task the handoff names were otherwise read whole.

## Searches not found or unclear

- Whether a later step corrects the *Verification* of D-380, D-791 and D-792: the plan's row for D-380 names slice 6 alone, and the slice's *Change* names no foundation file.
