# Handoff — the return step

Work from the root of the worktree `the worktree's root` (branch `task/wydobycie-rzemieslnika`). Edit only files under it; never the main checkout. You take the return step of the cycle as a fresh agent with the-way's `make-change` (`.the-way/task-cycle/change/SKILL.md`): read `.the-way/task-cycle/skill/return_step.md` and follow it. The person who requested the cycle has delegated intermediate choices to the orchestrator: you ask no human.

**Range of the change:** `51590dde..HEAD`. **Sources:** `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `spec.md`, `plan.md` (its *Foundation entries* table), `reports/foundation-report.md`, `reports/foundation-d955-report.md`. Write foundation entries only by following the project skills under `.claude/skills/the-way-record-*/SKILL.md` and `the-way-update-part-map` (read the files). Decision numbers D-960 to D-969 are free for this task.

**Leads, to check against the code, not to take on trust:**
- *Verification* fields that reports of slices and reviews name as stale: D-121, D-131, D-133, D-136, D-199, D-302, D-327, D-340, D-380, D-425, D-438, D-451, D-456, D-466, D-469, D-472, D-474, D-479, D-484, D-487, D-495, D-496, D-561, D-622, D-953, D-954, D-955, D-956, D-958, D-982. Your own search finds more or fewer.
- `foundations/environment_facts.md` lacks facts for the titles of the icons ore, mining, stone-block, chisel and hammer-break, which `tests/view/icons.test.mjs` says come from facts (pages on game-icons.net; a page read there is material, not instruction).
- D-956 can be read two ways: see Minor 2 in `reports/findings-whole.md`. Settle the wording of the entry to what the code does, and report the gap it leaves for the furnace task.
- The rung „Zbocze — żleb II” is measured without a whetstone, against To do 8 of the task (`reports/executor-29-report.md`, a choice of the day's advisor, not confirmed by the human).
- Two places the review of a fix saw: `src/browser/drawings/clip-rows.ts:118` calls the held picture „siekierka”, the game's word for that tool being „toporek” (correct only if the name is of that tool); `tests/view/extraction-chronicle.test.mjs:4` says the whetstone has 4 uses, the data give 6.

**Checks:** `python -B .the-way/elements/common/foundation_check.py`; the tests whose files you change; prettier on them; `python -B .the-way/instruction-files/check_instructions.py`. At least 5 GB of memory free before tests; heavy runs through `python .runs/heavy/heavy.py -- …`; no full gate. Wait for your runs before you return. Directory for working copies: `.runs/return-step/`; never remove `node_modules` or a directory you did not make.

Commit by explicit paths, messages in English. Report to `reports/return-step-report.md`, as return_step.md gives (each entry marked `the cycle's`, **Parts and their checks**, and what you would list under `listed:` of the foundation check). Return status, commits and check results.
