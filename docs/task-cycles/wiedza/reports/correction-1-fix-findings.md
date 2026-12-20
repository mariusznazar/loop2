FAIL 6c5b113a8979bff8b2c2765ce2968334b47c5a3f
## Findings

### Important

**I-1. The mapping of a tile to its card's thing is no longer held by any test. Earlier tests held it, and the correction moved the mapping out from under them.**
- Place: `src/browser/view/knowledge-lines.ts:104` (`thing: { kind: "action", id: kind }`), `:116` (`{ kind: "campfire" }`), `:122` (`{ kind: "item", id }`), `:133` (`{ kind: "creature", id }`). Tests: `tests/view/knowledge-kind-tab.test.mjs:34-47`, which now hands every tile a ready-made `thing`.
- What is wrong: Minor 2 moved the choice of a card's thing from `cardThing(key)` in the tab into the four list functions of `knowledge-lines.ts`. At `049c416c` the tab's tests drove tiles keyed `stick`, `berry`, `wolf` and `explore` through the product's `cardThing`. They checked the card names „Patyk”, „Jagoda”, „Wilk” and „Eksploruj” (base `knowledge-kind-tab.test.mjs:117, 135, 144, 161, 165, 176`), so a wrong mapping failed them. After the correction those tests build `thing` themselves. They no longer touch the product's mapping. No test of `knowledge-lines` or of the view checks `thing`. The only card that goes through the real lists is the wolf's (`knowledge-view.test.mjs:244`), and it passes even when every creature maps to the wolf.
- Why it matters: D-416 says a click on a tile „shows its card”. That is the card of the tile's own thing. In the product, a tile could open another thing's card with every test green. The remark that asked for this change gave its reason as a break that „pęknie bez śladu” („breaks without a trace”). The new mapping can break the same silent way. The type system does not stop it, because each mutant below typechecks. This also falls under "Changing an existing test" in `guidelines/testing.md`: the check was weakened (the expected card no longer comes through the product's mapping) with no replacement. WAY-419 applies too: the base gave this part of the binding sentence a test, and the change leaves it without one.
- Evidence (mutants in a worktree of the head, each built and run against the focused files; all typecheck, exit 0):
  - (c) campfire tile → `{ kind: "item", id: "stick" }`: knowledge-lines 9/9, knowledge-view 13/13, knowledge-kind-tab 15/15, knowledge-entering 5/5, knowledge-card 7/7 pass.
  - (d) every non-campfire item → `{ kind: "item", id: "stick" }`: the same four view files all pass.
  - (e) every action → `{ kind: "action", id: "wander" }`: all pass.
  - (f) every creature → `{ kind: "creature", id: "wolf" }`: knowledge-view 13/13 passes.
- Fix it needs: one case, written first, that reads the card's thing through the real lists for an action, an item, the campfire and a creature. Either assert `thing` from `knownTabs` in `knowledge-lines.test.mjs`, or click a tile of each kind in `knowledge-view.test.mjs` and read the card's name. It must fail under mutants (c) to (f).
- Contradiction: no

