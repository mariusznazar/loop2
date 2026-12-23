# Handoff: reviewer-2.3, review of slice 2.3

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. You did not make this change. Read-only.

- Range to review: `2257f673..1716f864`, in `the task's worktree`.
- Method: `.the-way/task-cycle/review/SKILL.md` (read whole).
- The author's report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2.3-report.md`.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/reviewer-2.3-report.md`.
- Directory for working copies: `.runs/reviewer-2.3/`.
- `cycle.md` and the other files of `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/` are not yours to read unless named here or in the
  slice's *Read*. Paths of the plan that start with `.runs/` stand under ``.
- Both answers at start: trust boundary yes (`assets/sprite-variants/**` are files from outside:
  check crafted input at that boundary); irreversible operation no.
- Run no product gate.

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

## What to judge besides the method

Bear 2 and fox 1 stand in the game unchanged; both directories of variants are gone; the styleguide
says what Foundation entries row 9 asks and nothing false; the walk and screenshots of the author. A
chosen drawing is not to be changed. The author reports that To do 9 of the task says a beaten creature
lies on the last image of a discovery, and the game shows none, for the unchanged wolf too: judge
whether this change causes it. Trust boundary: `assets/sprites/**`, `assets/sprite-variants/**`.
Another agent works in the same worktree meanwhile: check the range in a detached worktree of 1716f864
under your directory, and remove it.


## The slice's section of the plan, word for word (your selection is its *Read*)

### Slice 3 — the chosen bear and fox stand in the game

- **Goal:** The scene shows bear 2 and fox 1 in every motion. The four pictures of `assets/sprite-variants/creatures/bear/2/` and of `assets/sprite-variants/creatures/fox/1/` take, unchanged, the place of `assets/sprites/bear-idle.png`, `bear-run.png`, `bear-bite.png`, `bear-death.png` and of the fox's four files of the same names; both directories of variants, `bear/` and `fox/`, then go whole, and `assets/sprite-variants/README.md` stays. Frame size, frame counts (bear 1, 5, 3, 4; fox 1, 4, 4, 4) and the lines each stands lowered by (bear 4, fox 16) are those the data already hold, so neither data nor code of the scene changes here. The chosen drawings are not changed, flaws included (task, Q10). The styleguide, `guidelines/styleguide-browser-view.md`, gets Foundation entries, row 9, in its section on the style of the mage and of the wolf, with the craftsman, the bear and the fox of the game named beside the two patterns; in the section on the screen of a map run, the point on creatures no longer says that no pixel is drawn in, and the point on bending says what the first frame of each character's bending sheet is: a full bend for the mage and, since slice 2 brought craftsman 3, for the craftsman too. `README.md`, the credits and their tests stay for slice 4, the comments of `src/browser/sim/data/scene.ts` for slice 5. The slice walks through its change in the running game, at both sizes of the scene: *To do* 9, and of *To do* 10 and the acceptance criteria what concerns the animals, the wolf included. Where a map with night has reached this branch, it looks at every motion there at a page 360 px wide; an unreadable figure is reported, never redrawn.
- **Change:** `assets/sprites/bear-*.png` · `assets/sprites/fox-*.png` · `assets/sprite-variants/creatures/**` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:77-78` To do 9 and 10 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:94-97` To do 14 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:104-105` Acceptance criteria, the game playable and night · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:148-152` Q6 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:171-172` Q10 · `src/browser/sim/data/scene.ts:135-202` SCENE_CREATURES and SCENE_FIGHT · `.claude/skills/loop2-play/SKILL.md` · `.the-way/product-guidelines/styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/orchestrated_mode.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5787-5801` D-273 · `foundations/decisions.md:6103-6119` D-601 · `foundations/decisions.md:13594-13728` D-316 · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, rows 1, 3 and 4
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**` and `assets/sprite-variants/**`
- **Checks:** `for m in idle run bite death; do test "$(git hash-object assets/sprites/bear-$m.png)" = "$(git rev-parse ed618247:assets/sprite-variants/creatures/bear/2/$m.png)" && test "$(git hash-object assets/sprites/fox-$m.png)" = "$(git rev-parse ed618247:assets/sprite-variants/creatures/fox/1/$m.png)" && echo same $m; done` prints four lines · `git ls-files assets/sprite-variants` prints `assets/sprite-variants/README.md` alone · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `node scripts/drawings.mjs --build-only` ends with 0 · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2
