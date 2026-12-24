# Handoff - take the newer „Załóż” from task 8

The user who requested this cycle delegated intermediate choices to the orchestrator.

- Worktree: `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, as far as it fits; no row of its variants table. Read `guidelines/coding.md`, `guidelines/testing.md` and `guidelines/coding-content-data.md` first.
- Change: task 8 changed the movement „Załóż” (`PUTS_ON`), `assets/sprites/held-belt.png` and the `belt` row of its things in commit `ec174e92` on the local branch `task/ruchy-pozostalych-czynnosci` (read with `git show ec174e92:<path>`; never check it out or change its worktree). Take the picture, the row and the whole movement unchanged into our files (`movements-fight.ts`, `held-things.ts`, the picture), and take over the tests of ours that these change. If a part of their row needs a form our code does not have (the picture now has two cells, the held belt and the worn one), take what the movement needs and say in the report what you left out. Bandage and poultice do not change.
- Checks: `npm run typecheck`, `npm run build` (background, outside the queue, 5 GB free), `node --test --test-concurrency=2 tests/view/fight-movements.test.mjs tests/view/held-things.test.mjs tests/view/icons.test.mjs tests/view/drawings-list.test.mjs tests/view/scene-pictures.test.mjs tests/view/gathering-movements.test.mjs`, `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_sprite_file_content.py`, `python -B .the-way/elements/common/foundation_check.py`. Never the full gate.
- Commit by path, message in English.
- Report: `docs/task-cycles/walka-cios-po-ciosie/reports/belt-report.md`, with "Unread material", "Searches not found or unclear" and each check with its exit code. Working copies only in `.runs/belt/`, removed before you return. `cycle.md` is not yours to read.
