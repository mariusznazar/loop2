# Handoff: the agent of the plan's *Foundation entries*, second turn, task pierwsze-narzedzie

You are resumed in your stage. Your first handoff (`reports/foundation-handoff.md`) holds apart from what follows.

## What to change

Your report names ten quotations of rewritten sentences in tests that no slice of the plan changes. Change them so that each quotes its sentence as it stands at the head:

- `tests/sim/catalog-wearables.test.mjs:97` (D-469);
- `tests/sim/clothing.test.mjs:165`, `:286`, `:330`, `tests/sim/shield.test.mjs:223`, `tests/sim/weapon-wear.test.mjs:162`, `tests/sim/weapon-wear-runs.test.mjs:222` (D-471);
- `tests/sim/craft-and-tend.test.mjs:162`, `tests/sim/eating-time.test.mjs:83`, `tests/sim/tending.test.mjs:235` (D-374).

These files are changed outside your *Change* because the orchestrator sends you back for them; name them so in your report. Change no other file and no test case: the seventeen other quotations stand in files that later slices change, and stay failing until those slices.

## Report and checks

Commit by path. Run `python -B .the-way/elements/common/foundation_check.py` and report what it still names. Write your report of this turn to `docs/task-cycles/pierwsze-narzedzie/reports/foundation-report-2.md`; the report file is the input of the cycle's scripts, so write it as a file. Your directory for working copies stays `.runs/foundation/`; the rule on working copies of the first handoff holds. This computer is low on memory: run no whole test suite.
