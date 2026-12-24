# Handoff - executor of slice 16

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-16-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-16/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`). `npm run build` and `npm run typecheck` run in the background outside the shared queue, when at least 5 GB is free; this holds over the words of your section that send them through the queue. `tests/quality`, `npm ci`, stryker and larger batches of tests go through the queue: `python the shared queue script of the main checkout -- <command>`, which runs three commands at once in the order they arrived. Never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.
- A wait for the queue is not the run of the check: the run starts when the queue prints `heavy: start`, and the limit of 30 minutes counts from there.
- Where you write into `src/browser/sim/`, run `python the shared queue script of the main checkout -- npm test -- tests/invariants/test_simulation_isolation.py` too: a name of a host global there, even as a type parameter, fails it.
- This slice alters what a user sees: walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives. The limits below hold back the full gate only, never the walk; a walk left out for lack of memory is reported as left out.

## Your section of the plan, word for word

### Slice 16 — fourteen pixels between the two sides

- **Goal:** The creature's frame begins 14 px from the character's envelope, 2 today: `gap` of `SCENE_FIGHT` in `src/browser/sim/data/scene.ts`. The rule that picks the side stays, the right where the frame fits in the scene, else the left, so a fight at the berry bush moves to the left side. An archetype met on a map keeps its own gap of 2 px, as a number of its own; beside a creature that attacks in the same minute no figure stands on another. The hat of the mage lying dead does not reach the muzzle of the creature, and the muzzle of the fox does not reach the mushroom in a fight at the herb. The character fights where the attack found it and no prop moves (D-318). The new test goes over every creature, both archetypes and every place the scene puts a character at, those of a second place of a resource too where the data hold them. The game shows this at once, so the slice looks at a fight at the berry bush, at the herb and after a death itself, at 1× in the computer layout and at a page area 360 px wide.
- **Change:** `src/browser/sim/data/scene.ts` · `src/browser/view/scene-archetype.ts` · `src/browser/view/scene-fight.ts` · `tests/view/scene-fight-places.test.mjs` · `tests/view/layout-rules.mjs` · `tests/view/scene-props.test.mjs` · `tests/view/scene-archetype.test.mjs` · `tests/view/scene-timeline-effects.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `docs/task-cycles/walka-cios-po-ciosie/task.md:54-57` To do 5 · `docs/task-cycles/walka-cios-po-ciosie/spec.md:131-146` choice 6 · `tests/view/scene-picture.test.mjs:1726-1762` the place of the wolf · `foundations/decisions.md:13778-13812` D-316, its sentences; the entry whole is in the log · `.claude/skills/loop2-play/SKILL.md:30-255` Start the game, Operate the game, Check the phone layout · `.claude/skills/loop2-play/SKILL.md:750-767` End the check
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** first the failing `tests/view/scene-fight-places.test.mjs`: the filled pixels of the lying mage and of the standing creature do not meet on either side, nor do those of the fox and the mushroom, and both frames lie inside the scene; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-fight-places.test.mjs tests/view/scene-props.test.mjs tests/view/scene-archetype.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-picture.test.mjs tests/view/scene-timeline.test.mjs tests/view/scene-depth.test.mjs`; `python the shared queue script of the main checkout -- npm test -- tests/quality/test_function_and_file_size.py`; `python -B .the-way/elements/common/foundation_check.py`; the walk above in one headless browser. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Slice 11

## Current ranges of the foundation entries (these hold over the plan's)

- D-316: `foundations/decisions.md:13792-13856`

## Passages of the task and the spec, word for word

### task.md:54-57

5. Postać i zwierzę stoją w walce tak, że nie nachodzą na siebie.
   - Czubek kapelusza leżącego maga nie zachodzi na pysk stojącego zwierzęcia.
   - Pysk lisa nie zachodzi na grzyb, gdy walka zaczyna się przy zbieraniu zioła, na mapach z rodziny „Las — jar”.
   - Rekwizyty stoją tam, gdzie stoją, a postać walczy w miejscu, w którym zastał ją atak (D-318).

### spec.md:131-146

### 6. The gap is 14 pixels, and the side rule stays

The creature's frame begins 14 px from the character's envelope, 2 today. The rule that picks the side stays: the right where the frame fits in the scene, else the left. So a fight at the berry bush moves to the left side, as it is at the right edge now.

- The lying mage reaches column 55 of its frame and the creature's frame begins at column 59; mirrored on the left the distance is the same.
- At the herb the fox stands with its nose from column 253, and 249 in its bite; the mushroom ends at 248.
- A blow bridges the gap by a shift in its own movement: the side that acts leaps in and comes back. No shift takes a creature of the herb's place over the mushroom except in the leap itself.
- An archetype met on a map keeps its own gap of 2 px, as a number of its own; it is not a fight.

Rejected:

- *More gap on the left side only, and 2–3 px at the bush on the right.* The hat still lies on the muzzle there, one of the two overlaps to remove.
- *Letting the creature's frame leave the scene on the right.* The phone layout crops there, and the wolf's tail and the bear's back end with the frame.
- *Moving the fighters or the prop.* D-318 and the task forbid it.

If wrong: one number, checked by a test over all creatures, both archetypes and all places the scene puts a character at. The gathering task adds second places; the test goes over those too once both are in.


## Since the merge of `main` (the gathering task): where your section no longer fits the code

- **Slice 16:** the most affected.
  - The second places exist, so its test must go over `spot.across`, and over the places in between, where an attack can catch the character.
  - By the rule of the side, a creature with a gap of 14 px stands on the right only while the character's frame begins at 213 px or less (225 px today). So the fight goes to the left at the berry bush from both places (224 and 256) and also at the far place of the mushroom (225). The plan names only the bush.
  - The test "a creature beside the mage at a prop stands whole in the frame, on the right but at the far side of the berry bush" in `tests/view/scene-props.test.mjs` and the comment of `SCENE_FIGHT` say the old thing.
  - The far place of the fibre begins at -17 px, so the lying mage has to be checked there too.

## Working copies (copied from the cycle's rules)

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

