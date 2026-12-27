# Handoff — executor of slice 6

The person who requested this task cycle has delegated intermediate choices to the orchestrator. You never ask a human; your questions come back to the orchestrator in your answer.

- **Worktree (your working root):** `the worktree's root`, branch `task/wydobycie-rzemieslnika`. `npm ci` has been run there.
- **Method:** `.the-way/task-cycle/change/SKILL.md`; your variant: "a slice, or the retry of a slice".
- **Stage and boundary:** slice 6 of the plan and no other; commit your work; no review, no push.
- **Task and spec** (read only the passages your section names): `.runs/task-cycles/wydobycie-rzemieslnika/task.md`, `.runs/task-cycles/wydobycie-rzemieslnika/spec.md`; the plan is `.runs/task-cycles/wydobycie-rzemieslnika/plan.md`.
- **Two questions at start:** trust boundary yes for the saved game and the asset folders (your section's *Risk* says whether it is yours); irreversible operation no.
- **Decision numbers** D-959 to D-969 are still free for this task.
- **Directory for working copies:** `.runs/executor-6/`.
- **Report path:** `.runs/task-cycles/wydobycie-rzemieslnika/reports/executor-6-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it as a file.

## Your section of the plan, word for word

### Slice 6 — ruda, kilof and osełka in the data

- **Goal:** Names used in every slice: the material „ruda” is `ore`, the tool „kilof” is `pickaxe`, „osełka” is `whetstone`, „Odłup” is `chip`, „Rozłup” is `split`, the skill „Wydobycie” is `extraction`, the maps „Zbocze — żleb” and „Zbocze — żleb II” are `slopeGully` and `slopeGully2`. The material `ore`, „ruda”, stands among the resources and the items: counted, revealed by the tile that holds it, lying on no map yet. Its item carries one optional property that holds everything extraction asks: 15 game minutes, a chance of 70 in 100, 10 pickaxe uses an attempt, 2 pieces from „Rozłup” and at least 20 uses left for it. The presence of the property is the mark „taken by extraction alone”; there is no second flag, and it stands at the item, not at the resource, since the trial data of the balance instrument can replace items alone. The compiler asks a prop for each resource: `ore` gets one in `SCENE_PROPS`, for now with the picture `stones.png`, at a place of its own as the eighth, over no other prop and not over the campfire, by the rules of the skill of the scene’s art. For now its icon is the one of the stone; slices 7 and 21 bring its picture and its icon. First failing test: the item `ore` with its property and numbers. Tests left failing by the material: `tests/view/scene-landscape.test.mjs`, which counts seven places, and, where it breaks, `tests/view/scene-props.test.mjs`, both until slice 7; `tests/view/icons.test.mjs` and `tests/view/icon-credits.test.mjs`, where they break, until slice 21. The same slice brings two items kept piece by piece. `pickaxe`: made with „Wytwórz” from 2 stones, 1 stick and 1 cord in 40 minutes; 30 uses, drawn and raised by the maker’s level like the uses of `stoneHatchet` (27–33 at level 1, 33–39 from level 4, 48–54 with full „Wytrzymałe narzędzia”); no shortening; its place is the main hand though it is no weapon, so it strikes nothing and „Uderz” and „Rzuć” do not take it; revealed by the first gathered stone, as the hatchet is. `whetstone`: 2 ore, 20 minutes, 4 uses marked as fixed, which nothing draws or raises; lies in the backpack and fits no place; it holds the genitive that stands after „użycie”; revealed by the first gathered ore. Making either grows „Wytwarzanie narzędzi”, and „Sprawne ręce” shortens it. Sharpening them and with them comes in slice 14. For now their icons are those of the hatchet and of the stone wheel; slice 21 brings their own. Next failing tests: the numbers of a pickaxe from makers of level 1 and 4 and with the full branch, and 4 uses of a whetstone from each of them, in the new `tests/sim/extraction-tools.test.mjs`. Tests left failing: `tests/sim/discovery.test.mjs` until slice 12; `tests/view/icons.test.mjs` and `tests/view/icon-credits.test.mjs`, where they break, until slice 21; `tests/view/knowledge-trees.test.mjs`, where it breaks, until slice 19. The pickaxe is shown by the product from this slice on: its walk goes over the first gathered stone that reveals it, its card on the screen Wiedza with the words of slice 4 (uses alone), „Wytwórz” with its price, „Załóż” into the main hand, and its piece in the chest of Siedziba, „Kilof — {n}/{limit} użyć”, in both layouts, one headless browser at a time with at least 6 GB of memory free. The whetstone is not shown before a map lays ore; slice 20 walks it. From slice 5: the test in `tests/sim/data.test.mjs` (about line 1315) asks every `tool` row for both `shortening` and `uses` and every drawn number for a `width` and a `bonus`; it fails on the pickaxe and the whetstone and follows the rule of slice 5 (a tool without shortening, a number marked fixed).
- **Change:** `src/browser/sim/data/resources.ts` · `src/browser/sim/data/items.ts` · `src/browser/sim/data/scene.ts` · `tests/sim/data.test.mjs` · `tests/sim/former-names.test.mjs` · `tests/sim/content-identifiers.test.mjs` · `tests/sim/saved-game-fixture.mjs` · `src/browser/sim/data/skills.ts` · `tests/sim/extraction-tools.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `foundations/part_map.md:37-53` simulation · `guidelines/testing.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md:559-610` What a layout keeps clear, A new layout or a new kind · `foundations/decisions.md:299-328` D-18 · `foundations/decisions.md:15711-15728` D-469 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:40-47` 1. How the data mark a material as taken by extraction alone · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:39-39` To do, item 1 · `tests/sim/data.test.mjs:1160-1360` the items of the data and their draws · `tests/sim/data.test.mjs:677-730` the resources · `tests/sim/data.test.mjs:1585-1720` words and places of the items · `foundations/invariants.md:236-245` content-identifiers · `foundations/decisions.md:15368-15386` D-451 · `foundations/decisions.md:15452-15469` D-456 · `foundations/decisions.md:15471-15486` D-457 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:45-48` To do, item 3 · `.runs/task-cycles/wydobycie-rzemieslnika/task.md:66-72` To do, item 5 · `.runs/task-cycles/wydobycie-rzemieslnika/spec.md:119-127` 8. The pickaxe and the whetstone as data · `tests/sim/data.test.mjs:1681-1720` tools and places · `tests/sim/data.test.mjs:1752-1880` what each skill grows · `.claude/skills/loop2-play/SKILL.md:31-256` Start the game, Operate the game with Playwright CLI, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state · Foundation entries, rows 3, 16, 17, 18, 19, 20 and 22
- **Model:** same — the shape of the data later slices read
- **Risk:** none
- **Checks:** `npm test -- tests/sim/data.test.mjs` · `npm test -- tests/sim/former-names.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/sim/extraction-tools.test.mjs` · `npm test -- tests/sim/pieces.test.mjs`
- **Depends on:** Slice 5 · Foundation entries, rows 3, 16, 17, 18, 19, 20 and 22

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 3 — new: the whetstone — first thing of ore, a fixed number of sharpenings, used only where no stone is held
- Foundation entries, row 16 — D-451 — „Naostrz” and the hand; the whetstone from the backpack — D-451
- Foundation entries, row 17 — D-456 — the pickaxe fits the main hand though no weapon, and why it differs from the hatchet — D-456
- Foundation entries, row 18 — D-457 — an empty hand takes no pickaxe by „Odłup”, „Rozłup” or „Naostrz” — D-457
- Foundation entries, row 19 — D-469 — pickaxe and whetstone among the kinds kept piece by piece, the mark of sharpening, and the sentence on how many pieces a map run counts, extended to extracted pieces — D-469
- Foundation entries, row 20 — D-472 — a tool without shortening, a fixed number that is not drawn — D-472
- Foundation entries, row 22 — D-562 — „Ostrzenie” for both tools; which branches of making act on the pickaxe and none on the whetstone’s uses — D-562

## Current ranges of the foundation entries your section names (where they differ from the plan's, these hold)

- D-18: foundations/decisions.md:299-328
- D-469: foundations/decisions.md:15556-15575
- D-451: foundations/decisions.md:15242-15259
- D-456: foundations/decisions.md:15325-15346
- D-457: foundations/decisions.md:15348-15365
- content-identifiers: foundations/invariants.md:236-245

Ranges of code and test files are as of the base commit; earlier slices may have moved them, so find a passage by the name the section gives.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own
directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never
in the system's temporary directory, in the scratch directory of a session or in the main checkout
of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way`
populated, and the dependencies those checks need installed as the product's own rules give,
before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by
itself under its session's directory is moved into the agent's directory and the original removed,
except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md`
says, to the place the product's foundation settles for screenshots, and into the agent's directory
only where no such place is settled. The files that a product's own tools and tests make by
themselves are no working copy of the agent and stay outside this rule. Before the agent returns,
each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then
`git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and
command of a probe that shows a finding among them, and states in
the report where each copy stood and that it was removed. Where a removal fails, the agent finishes
all the same and names in the report the remainder, with its full path and the reason it stayed. It
removes a copy, as any directory, by its path written out in full in the command, never through a
shell variable: an empty variable turns the removal on the directory the shell stands in.

## Rules of the human for this cycle

- Never remove `node_modules`, or any directory you did not make; never touch `.runs/worktrees/martwa-strefa-proba` or `.runs/worktrees/pakowanie-proba`.
- Before any test or build, at least 5 GB of memory must be free; at most 2 test processes at once; `tests/quality`, `npm ci` and larger test batches always in the background through `python .runs/heavy/heavy.py -- <command>`; no full gate locally.
- Do not read `cycle.md` or other agents' files in the record directory, save those this handoff names.
- Heavy runs of the balance instrument and of the cycle's trial script count as test batches: run them through the same queue, in the background, at most 2 worker processes at once per run.
- One browser at a time, headless, only with at least 6 GB of memory free.
