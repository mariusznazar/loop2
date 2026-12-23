### Important

**I-1. A prop keyed `campfire` or `dust` is refused only when a variant folder of that name exists.**
Place: `scripts/drawing-variants.mjs:55-64` (`partsOf`), reached only from the folder loop at `:180-187`.

- What is wrong: the check of the reserved keys runs for an `identifier` read from disk. With `known.props = ["dust"]` and no `things/dust/` folder the module returns normally. With `props = ["chest", "campfire"]` and only a variant of `chest` it returns normally too. A missing `sprite-variants` directory returns `[]` before anything is checked.
- Why it matters: spec decision 9 says "A prop's key equal to one of those two stops the command", about the key in the data, not about a variant of it; the plan asks the module for "every rule of decision 9". The collision is in the data: such a prop shares its group identifier with the campfire or the dust on the page (`drawings-list.ts`, `propGroup` beside `fireGroup` and `dustGroup`), and `variantsOf` would hand the campfire's variants to the prop. The command would not stop today or at any time before somebody makes a variant folder for that key.
- The test (`tests/drawing-variants.test.mjs:413-422`) covers only `campfire` and only with a folder present, so it passes with the rule half built. `dust` has no case, though the plan's *Checks* name both.
- Evidence: `reports/review-7-probe.mjs`, cases "prop key dust, empty place" and "prop key campfire, a variant of another prop": both `ACCEPTED`.
- Contradiction: no

