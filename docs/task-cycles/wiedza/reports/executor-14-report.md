# Report of the executor of slice 14 — the facts of the card of each kind

**Status:** done with concerns

**Commits** (on `task/wiedza`, slice base `6d8bac8c`, each staged by path):
- `14f408dd` — feat: the facts of the card of each thing as pure functions, with the test and the constant.
- `2e92f085` — test: repair of the `decision:` citations (the orchestrator sent me back to them; see Repair below).

## Files changed

| File | Added | Removed | Note |
|---|---|---|---|
| `src/browser/view/knowledge-card-facts.ts` (new) | 129 | 0 | in my *Change* |
| `src/browser/view/knowledge-facts.ts` | 4 | 0 | in my *Change* |
| `tests/view/knowledge-card-facts.test.mjs` (new) | 196 | 0 | in my *Change* |
| `tests/view/item-details.test.mjs` | 1 | 1 | outside my *Change*: one `decision:` line at :210 (slice 11's test), changed because the orchestrator sent me back to it |

The new module gives, per thing, the pairs of name and value and the closing-sentence flag: `actionFacts`, `itemFacts`, `campfireFacts`, `creatureFacts`. `knowledge-facts.ts` gains the constant `BASE_NUMBERS_SENTENCE` beside `BASE_VALUES_LEAD`. Nothing is wired into a screen, so nothing a player sees changes.

## Repair (second return)

The coordinator's foundation check with `--skip-test-citations` listed 12 errors in my test (`decision:` lines that gave no quotation of a binding sentence) and one in `tests/view/item-details.test.mjs:210`. Fixed in `2e92f085`:
- Each `decision:` line now quotes, in straight double quotes, the start of a binding sentence of its entry: D-293 (two sentences of its first two paragraphs), D-363 (the first paragraph, and the paragraph beginning "An action whose price its target gives"), D-416 (the sentence "The card holds the icon, …" in its second paragraph) and, for `item-details.test.mjs:210`, D-535's first sentence "The tile of a thing is a kind of the shared button (D-44) …".
- My earlier lines had no straight quotes at all, and some quoted mid-sentence text (for instance "each number with no practice or skill counted in" follows a semicolon), which is why they were refused.
- The quotes for the two cases whose sentence was only in *Verification* (no-break space, closing sentence) now quote the D-416 binding sentence the facts come from. The old "each number joined…" and "each number with no practice…" quotes are gone from the test.

## Checks

- Test written first, stub module and constant first so the test reaches its assertions: `npm test -- tests/view/knowledge-card-facts.test.mjs` → exit 1, assertion failures (log deleted with my working directory).
- First green attempt: exit 1, one failure caused by my own expectation: I expected „Iskra” to show no „Zużywa”, but `actions.ts` gives it `natureEnergy: 10`. I corrected the expectation to „tura” plus „10 energii natury”. The module was not changed for this.
- Final, after the repair: `npm test -- tests/view/knowledge-card-facts.test.mjs` → exit 0, 12 of 12 pass.
- `npm test -- tests/view/knowledge-facts.test.mjs` → exit 0, 6 of 6 pass.
- `npm test -- tests/view/item-details.test.mjs` → exit 0, 11 of 11 pass (after the citation fix).
- `npm test -- tests/invariants/test_content_identifiers.py` → exit 0, "OK", 5 tests (run before the repair; the repair changed only comments).
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` → exit 1, 6 errors, all in files outside this slice and outside my diff: `tests/view/knowledge-lines.test.mjs:68`, `:110`; `tests/view/knowledge-screen.test.mjs:153`, `:176`, `:177`, `:268` (D-416 quotations, left until slices 18 and 21 as the coordinator stated).
- `python -B .the-way/elements/common/foundation_check.py` (plain, with test citations) → exit 1, 6 errors, the same six. None names my three files or `item-details.test.mjs`.
- `prettier --check` on the three files and on `item-details.test.mjs` → formatted. `eslint` on the three files → exit 0.
- Not run: the full gate `npm test` (held back by the human's instruction). No walkthrough in the running product: the change alters no behaviour a user sees, since the module is not wired to a screen.

## Own-work check

- Requirement most likely unmet: the „Czas” of a fixed-minute action, including „Załóż” and „Opatrz”; the closing sentence standing only where a number is shown; no character or skill in the facts.
- Check: literal expectations read from the data (`actionFacts` for explore, equip, tend, wrap, renew, lightCampfire, craftCampfire, spark, lightItem, eat, craft, strike, wander; `itemFacts("wolfHide")`; `campfireFacts()`; `creatureFacts` for wolf, fox and wolf with no open maps), plus a sweep over every action and creature that no value has a digit followed by an ordinary space.
- Showed: all pass after the correction above. Mutation thought-check: dropping the no-break join, listing every map instead of the attacking ones, ignoring the solved maps, or a wrong closing flag would each fail a named case.

## Choices made

- The no-break space is applied by one pass over every value (`joinNumbers`), not by changing the existing `priceText`/`itemOrigins` text. Reason: the new module's numbers must use a no-break space, but changing the existing lines would change what the rule panel and the chest show. Rejected: reimplementing the price text (duplicate logic), or changing `priceText` (changes the player's rule panel). Cost if wrong: one regex line.
- Closing sentence: `typeof minutes === "number" || price !== null` for an action; `loot.length > 0` for a creature. Rejected: a digit test on the text, because a map name could hold a digit and then a creature with no loot would wrongly get the sentence. Cost if wrong: one line.
- Creature „Skąd” uses `sendMaps(solvedMaps)` from `map-lines.ts` (all maps when no argument is given), as the slice says.

## Reaches beyond the dispatch

- I read `guidelines/styleguide-browser-view.md` whole, in three reads (the first partial), because the handoff's Read list names it whole.
- I read `.runs/task-cycles/wiedza/plan.md` table rows only (around lines 296–330) to locate settlement rows 8, 14 and 15; I did not read the plan's „Foundation entries” section itself.
- `src/browser/sim/data/maps.ts:51-80`: I read the attacker type and the `solving` fields through a grep with context, not by a whole-range `Read`.
- The repair read the testing guideline's form of the `decision:` line and the binding-sentence rule in `foundation_check.py` (lines 72–92).

## Unread material

- `foundations/invariants.md`, the entry `understanding-order`: not read; not named in my slice's *Read*.
- The plan's „Foundation entries” section (rows 1, 14, 15 as text): not read; I used `decisions.md` D-416, D-293, D-363 and D-535 instead.

## Searches not found or unclear

- The closing-sentence rule and the rule „a fact the data do not have stands nowhere” are in the plan/task only, not in any decision text. The test no longer quotes them; the missing-fact rule is kept in code only.
- The D-416 sentence "each number joined to its unit or noun by a no-break space" sits in *Verification*, not in a binding sentence, so the repair cites the binding D-416 sentence for the facts instead.
- The six remaining foundation errors are in files I did not change; I did not measure them on a base copy, but my diff touches no foundation file and none of those tests, so their inputs are the base's.

## Other places that state what changed

- `src/browser/view/knowledge-lines.ts:33` — its comment says the item lines come from `knowledge-facts.ts` and that an action and a creature have none of the two. Still true today, because the new module is not wired; not changed by this slice. The wiring slice must revise it.
- `tests/view/chest-lines.test.mjs:4` — names `knowledge-facts.ts` as the source of lines the screen writes. Unchanged; still true.
- No other tracked file names the new module or the new constant (search over `git ls-files`, excluding `.the-way`).

## Defects left uncorrected

- None in my slice's scope. The six foundation-check errors above are the open item, left for slices 18 and 21 as the coordinator stated.

## Working copies

- My working directory `.runs/executor-14/` was removed; nothing stays.
