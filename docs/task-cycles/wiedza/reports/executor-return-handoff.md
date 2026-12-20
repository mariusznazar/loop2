# Handoff to the agent of the return step (`make-change`, the return step)

## Delegation
The person who requested this cycle has delegated intermediate choices to the orchestrator; its answers are never that person's approval. No human contact: questions go to the orchestrator as `questions`.

## Where you work
- Worktree (work from its root): `the task's worktree`, branch `task/wiedza`, head `ff5ecc5d` (the reviewed head, the whole change accepted). Commits by path (`git add <path>`, never `-A`), messages in English.
- Stage: the return step. Read whole `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md`; read whole `.the-way/task-cycle/change/SKILL.md` (the return step of a planned change, section 1) and the `SKILL.md` of an element when you write an entry of it, at the path `foundation_step.md` gives. Foundation entries only through those methods.
- The change under comparison: `git diff 4ab88401..ff5ecc5d` (the cycle's whole range; the foundation entries of commit `00b5a86b`, the amendment of D-519 in `c86c5d04`, the fix of the whole-change review in `189f0ce6..ff5ecc5d`).
- Frozen task: `.runs/task-cycles/wiedza/task.md` (whole); plan: `.runs/task-cycles/wiedza/plan.md` (its *Foundation entries*, *Choices* and slice *Goal*s). Settlements to record: rows 1-9 of the task; the entries the foundation step wrote (D-416, D-531 what is new on Wiedza, D-532 the memories outside the game state, D-533 the bar of the phone, D-534 the tree plaque and the first tab, D-535 the tile of a thing, invariant `understanding-order`, D-04, D-276, D-499, D-184, D-327, D-331) and the changes of the fix rounds (D-519 amended; D-421, D-499 *Verification*, D-535 *Verification*).
- Report: `.runs/task-cycles/wiedza/reports/executor-return-report.md` (the report file is the input of the cycle's scripts; where the write is refused, return the report whole). Required sections: Unread material, Searches not found or unclear, Defects left uncorrected, Other places that state what changed, own-work check, and the record's *Return step* items (Foundation compared with code; Decisions written or changed; Invariants; Environment facts; Glossary terms; Part-map changes; Projected entries written whole or in part; Rows of *Settlements to record* written, each with the place it went to).
- Your directory for working copies: `.runs/executor-return/`.
- `cycle.md` and other files of the record directory are not yours to read unless named here.

## Working copies (word for word)
An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason.

Remove your copies before you return and say in the report where each stood.

## What the orchestrator asks you to compare, besides what return_step.md gives
- The part map (`foundations/part_map.md`) of `browser-view` and `simulation` against the files the change adds (`src/browser/sim/knowledge-seen.ts`, `src/browser/view/knowledge-view.tsx`, `knowledge-kind-tab.tsx`, `knowledge-card.tsx`, `knowledge-trees.tsx`, `knowledge-card-facts.ts`, `src/browser/kitchen-sink/tile-kind-samples.tsx`, `sample-parts.tsx`, the tests) — through the project method `the-way-update-part-map` where a line must change; run `python -B .the-way/elements/common/foundation_check.py` for files no part claims.
- Entries that name the old screen Wiedza or the removed pieces: D-421 (already corrected in the fix), D-396, D-282, D-407, D-486 and others the search by the words the change adds („Zrozumienie” as an area, „{n} poznanych rzeczy”, `knowledge-areas`, `group-heading` of Wiedza) finds.
- D-519: the second paragraph was amended in slice 4's fix; read the wording once more and the entries that cite it (D-482, D-280).
- Glossary: the words „kafel rzeczy”/„tile of a thing”, „plaque”, „entering of the screen” if the foundation uses them in a meaning WAY-95 gives an entry for.
- The seven gaps of the task's *Context* and the readings of the chronicle member and the switch member of the memories decision (D-532) against the code after task 5.
- Do not run the full gate. Run `python -B .the-way/elements/common/foundation_check.py` (with test citations, 0 errors expected) and `python -B .the-way/instruction-files/check_instructions.py`; the four view guideline files stay at most 127 000 estimated tokens (characters / 2.5).
