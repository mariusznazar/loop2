# Handoff — executor of Slice 8

Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), read whole. Your variant: "a slice, or the retry of a slice". Commit your work, adding files by path, with English commit messages in the form of the repository's history (no `git add -A`).

Frozen task: `.runs/task-cycles/krotszy-pomiar-map/task.md`. Spec: `.runs/task-cycles/krotszy-pomiar-map/spec.md`. Plan: `.runs/task-cycles/krotszy-pomiar-map/plan.md`. Read of them what your *Read* names.
Report: `.runs/task-cycles/krotszy-pomiar-map/reports/slice-8-report.md`. Working copies directory: `.runs/slice-8/`.
Read also `.runs/task-cycles/krotszy-pomiar-map/reports/common-constraints.md` — delegation, computer limits, report form, working copies. It binds you, also where a check of your section names a command: larger batches of tests and `npm ci` go through the shared queue in the background, tests at most 2 processes, never the full gate.

"Foundation entries, row 1" of the plan is decision D-980 (`foundations/decisions.md:15265-15283`), "row 2" is D-981 (`foundations/decisions.md:15284-15298`), "row 3" is the environment fact `esbuild-metafile-inputs` (`foundations/environment_facts.md:1440-1445`).

## Your section of the plan (word for word)

### Slice 8 — the test of the cut stock runs in the lists of tests

- **Goal:** The two lists of test files by level in `guidelines/testing.md` (the recipes of the unit test, as its
  exceptions, and of the integration test) name `tests/balance/stock-cut.test.mjs`, which Slice 7 made and which
  starts worker threads, among the integration tests. Nothing else changes.
- **Change:** `guidelines/testing.md`
- **Read:** `guidelines/testing.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npx prettier --check balance tests/balance`; `python -B .the-way/elements/common/foundation_check.py`.
- **Depends on:** Slice 7

