# Report of Slice 15 — the card of a thing of Wiedza (executor, stage make-change)

**Status:** `done with concerns`

**Commits** (branch `task/wiedza`, slice base `2e92f085`):
- `e284325e` refactor: :recycle: give the shared content of a thing values of its own, not an item
- `480bc656` feat: :sparkles: draw the card of a thing of Wiedza from the shared content

**Files changed** (added / removed lines):
- `src/browser/view/item-details.tsx`: 34 / 15 — `ThingDetails` takes the values it draws (`icon`, `name`, `description`, `piece`, `facts`, `inChest` or `null`, `isNew`, `closing`); `ItemDetails` keeps its signature and output and passes the chest's values.
- `tests/view/item-details.test.mjs`: 20 / 4 — the four cases that called `ThingDetails` with `item` now pass the values (a `STICK` constant written from the data); the chest-equality case passes `itemFacts` from `chest-lines.js`.
- `src/browser/view/knowledge-card.tsx`: 98 / 0 (new) — `KnowledgeCard({ thing, isNew })`, `thing` is an action, an item, the campfire or a creature; it takes name, icon, description and facts from the data and passes `closing` = `BASE_NUMBERS_SENTENCE` where the kind's `closingSentence` is true.
- `tests/view/knowledge-card.test.mjs`: 233 / 0 (new) — 7 cases.

## Concern to read first

The card of a thing calls `knowledge-card-facts.ts` (Slice 14) for facts, which joins numbers to their units with a no-break space. `ItemDetails` of the chest keeps using `chest-lines.ts`'s `itemFacts`, which does not. So the same item shows the same words with a different space in the chest and in the card. This is as the slices name them; I did not change either.

## Checks

- Red before green, `npm test -- tests/view/item-details.test.mjs` (after the test edit, before the widening): exit 1, 4 of 11 failing. The four failures were `TypeError: Cannot read properties of undefined (reading 'recipe')`, not assertions, because the old `ThingDetails` read `ITEMS[undefined]`. The method asks for an assertion failure; these are not. Logged and not repeated.
- Red, `npm test -- tests/view/knowledge-card.test.mjs` against a stub `KnowledgeCard` returning `null`: exit 1, 7 of 7 failing, each on an assertion (`expected {...}, got {...}`).
- Green after the change: `npm test -- tests/view/item-details.test.mjs` exit 0, 11/11; `npm test -- tests/view/knowledge-card.test.mjs` exit 0, 7/7; `npm test -- tests/view/chest-pieces.test.mjs` exit 0, 4/4; `npm test -- tests/view/headquarters-screen.test.mjs` exit 0, 66/66 (the chest's screen uses `ItemDetails`).
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`: 6 errors, all "the quotation stands in no binding sentence of `D-416`" at `tests/view/knowledge-lines.test.mjs:68`, `:110`, `tests/view/knowledge-screen.test.mjs:153`, `:176`, `:177`, `:268` — the six the handoff expects until Slices 18 and 21. None from my lines. Before the fix, my own `decision:` line quoted "each number … which the card says." (mid-sentence) and gave 4 errors; I replaced it with the whole D-416 card sentence, which begins a sentence.
- `npm run typecheck` (`node scripts/build.mjs --check`): exit 0.
- `npx prettier --check` and `npx eslint` on the four files: exit 0.
- `npm test` with no file: not run (held back).
- Walk in the running product: none. The change alters no screen; the walk is Slice 19's.

## Decision lines (the case → the sentence it holds)

- `D-416`, "The card holds the icon, the name and the description from the game's data and the facts its data hold, computed from those data…which the card says." — facts and closing cases.
- `D-416`, "A thing the Understanding gained since the player's last visit to the screen carries the plaque „nowe” in `discovery` on its tile and in its card." — plaque cases.
- `D-534` (the decision of Foundation entries, row 11), "The plaque „nowe” of a thing new since that visit stands in its card as well, and in the card and beside the name of a tree it is a pill filled with `discovery` with its words in `page`." — the plaque beside the name.
- `D-535` in `item-details.test.mjs` is unchanged.

## Working copies

None made. My logs under `.runs/executor-15-*` were removed. No scratch files left.

## Reaches beyond the dispatch

- Read `src/browser/view/chest-lines.ts` `itemFacts` (for the chest's facts) and `src/browser/view/knowledge-facts.ts` exports (for `BASE_NUMBERS_SENTENCE`).
- Read the D-416 entry by a preview and by grep for the exact sentences (not the whole entry).
- Read `tests/view/page-document.mjs` head only, for `withPage`, `inAct`, `assert`.

## Unread material

- `.the-way/task-cycle/change/walkthrough.md`: not read (no walk).
- `foundations/decisions.md` D-416 (whole entry not read, only the sentences I quote, found by grep), D-535 (not read), D-40, D-44, D-499 (not read).
- `.runs/task-cycles/wiedza/task.md` lines 31–32: read earlier in the session (To do items 5 and 6 are in the handoff's *Read*).
- `guidelines/*` named in the handoff: read whole in the first run; the amended handoff names the same list.
- `src/browser/sim/data/campfire.ts`, `actions.ts`, `creatures.ts`: read for the fields `name`, `icon`, `description`, `label` only.

## Searches not found or unclear

- Whether the chest's item facts should also get the no-break space (the concern above). Not found in the plan or the slices; left as they are.
- The row numbers 14 and 15 of the *Foundation entries* table: the handoff names them without text. I read them from the plan's table as Settlements rows 3 and 8 (`code` entries, no decision). Slice 15 quotes only D-416 and D-534 (row 11), so no line depends on rows 14 and 15.

## Other places that state what changed

- `src/browser/view/item-details.tsx` module comment: "the shared part that the screen of the chest and, later, the card of Wiedza take (`ThingDetails`)" — still true; not changed.
- `src/browser/item-details.css`: the class names are unchanged; no change needed.
- `src/browser/view/chest-grid.tsx`: uses `ItemDetails` with unchanged props; not changed.
- Searched: `ThingDetails|ItemDetails|knowledge-card` in `src` and `tests`: the hits above and nothing else.
- Code taken over: none. `KnowledgeCard` is new; `ThingDetails` is widened, not copied.

## Defects left uncorrected

None.

## Own-work check (section 3)

- Requirement most likely unmet: the card of a thing shows no line or plaque it should not show. Check: the seven cases read the drawn card and compare it whole with the data's values, including empty lists for count, piece and closing where the kind gives none. Result: 7 of 7 pass.
- Mutation in my head: the closing line added to items (caught by the item case), the plaque shown for a not-new thing (caught by the not-new cases), the chest count shown on a card (caught by `count: []`), a changed `ItemDetails` output (caught by `item-details.test.mjs`'s chest-equality case and the existing cases).
- Test-first: the card test ran red against a stub before the implementation; the widened `ThingDetails` ran red on a `TypeError` (see Checks).
