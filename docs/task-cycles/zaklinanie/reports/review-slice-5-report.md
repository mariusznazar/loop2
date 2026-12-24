PASS 4dee7ef8

Range reviewed: `18d8cb51..4dee7ef8`, slice 5. Blocking: 0. Minor: 2. Out of scope: 1.

## Findings

### Critical, Important

None.

### Minor

1. `tests/sim/completed-understanding.test.mjs`, test "a held action of the crafting of any thing of a list proves no thing, and a held item no crafting". The items it holds, `club` and `tunic`, have no `crafted` event of their own in `CRAFTINGS`, so the test guards only the reading "a held item was itself crafted". The other reading of D-548 "an item held proves no crafting" is open: an item *revealed by* a named crafting (`grip`, by the club), taken as proof as an action is. Evidence: with `provenCrafted` reading `lists.items` beside `lists.actions` through `revealedOf`, the file still passes, 19 of 19. The code is right today, and no item of today's data is revealed by a crafting, so no player is affected. Closing it: hold `grip` too and expect nothing added.

2. `foundations/decisions.md`, D-548, *Verification*: "No test holds yet the crafting that a held action proves." This slice brings those tests, so the sentence is no longer true. The author names it and left it as told; it needs correcting before the cycle ends, by the skill that records decisions. The entry's binding text agrees with the code.

### Out of scope of this slice

1. `sameRevelation` in `src/browser/sim/understanding.ts:645` does not compare `property`, so two `craftedAny` events of different properties would count as the same. Nothing produces the event yet, and the slice's *Goal* leaves the Understanding in play to slice 7. If slice 7 missed it, the first club would also bring „Zaklnij ciepłem”, against D-121. The *Goal* of slice 7 does not name this point, so its handoff should.

## What was checked against the requirements

- The kind `craftedAny` with a property; `enchantable` on exactly the club, the stone knife, the spear and the fang knife, which are also exactly the weapons kept piece by piece; `clothing` joined to `TargetProperty`, held by the five pieces of clothing. No entry of the data uses the new kind; `understanding.ts` needed no change of types.
- The proof goes one way. On today's rows plus two made-up actions: „Odnów” brings the weapons' list and not the clothing's, „Opatrz” neither, each „Skrzesaj” brings the other one, an action of a list proves nothing, all items held prove nothing.
- The guard on today's data lists the four actions with their one event each, and its comment tells the author of a change what to decide, as the *Goal* asks. An action moved to another kind of event, or given a list of events, turns it red.
- The fang's description is word for word that of the task and holds no number and no origin (D-487).
- Trust boundary: the crafted input below gave no exception, no repeated entry and no state the load refuses. Prototype names bring nothing.
- No code made for a test's input, no reserved choice, no invariant test changed, no screenshot committed. The author's own-work check fits the weakest point, the lists of today's rows, and I repeated it. The judgment of the walk, that the player sees only the fang's text change, agrees with the diff.
- Search for other places that state what changed ("materiał na nóż", `TargetProperty`, `"crafted"`, `completedUnderstanding`, `revealedBy`) in `src`, `tests`, `balance`, `scripts`: nothing left behind beside Minor 2.

## Declined to judge

- `tests/sim/data.test.mjs` red for `enchantable: true` on the four rows: the plan leaves it to slice 14, whose *Goal* in the plan now names this mark. The author's concern that it does not is settled.

## Checks

In a worktree of `4dee7ef8`:

| Command | Result |
|---|---|
| `npm test -- tests/sim/completed-understanding.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/sim/carried-combat-set.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/carried-versions.test.mjs` | exit 0, 19 pass |
| `npm test -- tests/sim/action-targets.test.mjs` | exit 0, 21 pass |
| `npm test -- tests/sim/understanding-order.test.mjs` | exit 0, 6 pass |
| `npm test -- tests/sim/descriptions.test.mjs` | exit 0, 2 pass |
| `npm test -- tests/sim/data.test.mjs` | exit 1, 71 pass, 1 fail, only the mark `enchantable` (expected, slice 14) |
| `npm run typecheck` | exit 0 |
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | exit 1, 27 errors, all quotations of D-495, D-337 and D-306 in files this slice does not change; none in its files |
| `npx prettier --check` on the four files; `npx eslint src/browser/sim` and the test | exit 0 |
| `node tests/quality/eslint-size-rules.mjs` | 0 over a threshold |

Mutations of `completed-understanding.ts` by hand, each against its test file: the case `crafted` answering false — caught; `craftedAny` ignoring the property — caught; an action of a list proving its whole list — caught; a held item proving itself crafted — caught; a held item revealed by a crafting proving that crafting — **survived** (Minor 1).

Probe `reports/review-slice-5-probe.mjs`, run as `node <probe> file:///<worktree>/dist/browser/sim file:///<worktree>/tests/sim`: 96 crafted documents (`understanding.actions` and `understanding.items` as null, a number, a text, repeated ids, prototype names mixed with other types, a list of holes, an object like a list, nested lists), all carried, 0 bad.

Not run: whole `npm test` (the cycle's own run), Stryker (the review of the whole change), the browser walk (one sentence of text; the author's evidence not repeated). That the 27 errors stand on the base too is the author's measurement; I checked only that none names a file of this slice.

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/understanding.ts:645-664` and `:780-1029`, `src/browser/sim/data/enchanting.ts`, `src/browser/sim/action-targets.ts` (lines on targets), `src/browser/sim/carried-save.ts:600-650`, `src/browser/sim/data/items.ts:60-240` — callers and the shape of the rows.
- `plan.md`, slices 6, 7 and 14 — whether what this slice leaves is taken up.

## Working copies

- `.runs/review-slice-5/head`, a worktree of `4dee7ef8` with a junction `node_modules`: junction removed alone, then the worktree; `.runs/review-slice-5/` removed.
- Kept: `reports/review-slice-5-probe.mjs`.

## Unread material

none

## Searches not found or unclear

none
