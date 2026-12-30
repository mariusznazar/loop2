# Findings of the review of slice 5 — to fix

## Important (blocking)

### 1. `tests/balance/dishes-unmeasured.test.mjs` fails after this slice and is not announced

- Place: `tests/balance/dishes-unmeasured.test.mjs:32-34`.
- What is wrong: the test "the game has its two dishes, each with the property dish and no recipe" expects exactly `["berrySoup", "mossBrew"]`. The data now hold `mushroomsWithBerries` too.
- Why it matters: the slice's *Goal* lists the tests it leaves failing, and this file is not among them. It is also not a load of the current saved-game document. As far as this section and the handoff say, no later slice repairs it, so the branch would reach the request with a red test. I did not read the rest of the plan; if a later slice holds this file in its *Change*, the orchestrator can see that and this finding has its repair there.
- Evidence: `node --test --test-concurrency=2 tests/balance/dishes-unmeasured.test.mjs` gives 3 pass, 1 fail (that case).
- Fix: add the third name and correct "two" in the title and the comment (lines 32-33). The other three cases already pass with the third dish, so the file's real protection (no reference program names a dish) holds.

