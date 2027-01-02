# Handoff: executor-4 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-4/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-4-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
- `cycle.md` and the other files of the record directory are not yours to read, except those named here.
- Commit your work on the branch, by paths; do not push the branch. Commit messages in English, in the form of the repository's history, ending with the attribution line your session gives, if any. The repository is public: no absolute path and no title of a private note in a commit or a tracked file.
- Machine limits: before tests or a build check that at least 5 GB of memory is free (PowerShell `Get-CimInstance Win32_OperatingSystem`, FreePhysicalMemory); tests in at most 2 processes; wait for a result with a loop that reads the state, not a fixed sleep; `tests/quality`, `npm ci` and larger packs of tests always in the background through the shared queue `python .runs/heavy/heavy.py -- <command>`; break code on trial only with the test meant to catch it; never run the whole test command nor the whole directories `tests/sim` or `tests/view` (the full run is CI's); one browser at a time, headless, with at least 6 GB free. A fresh worktree may need `npm ci` through the queue.

Working copies (copied word for word): "An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
shell variable: an empty variable turns the removal on the directory the shell stands in."

## Your stage

You are the executor of Slice 4; your slice's base is `98815f93c`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.
Slice 3 made `src/browser/sim/data/camp-scene.ts` (`CAMP_PICTURE`, `CAMP_SITTING`, types `CampPlace`, `TakesFromChest`). Its `takesFromChest.lightCampfire` is `"bySkills"`: for that action the view asks the simulation's `campfireSticks` whether this character takes sticks. Read the module whole.

## Your section of the plan, copied word for word

### Slice 4 — Who stands where in the camp, and a figure on a flat canvas

- **Goal:** Two parts of the view, with no page and no change on a screen yet.
  One, pure: from the previous memory, a reading of the game state and a moment it gives the next memory and, for any moment, each character of the camp with its place, point, way it faces, movement and sign. The characters are all those of `inCamp`, one whose loop waits for its set included, in the order of the team, each in the gear its tiles show. A character keeps its place while it is in the camp; a freed one goes to the next that comes; a fresh memory gives the places in the order of the team.
  A character with an action under way stands at its place and plays the movement of `PLAYS` for that action, as the scene plays it at a place, with the things its hands hold: the cook in a pot holds the pot. One whose line, `campLine`, says „praca stoi” sits with the exclamation mark; the answer is read from the same facts of the state as that line, never from its words, so a stop the line tells otherwise gives no mark. One with no work sits with no mark.
  Where a reading shows an action that was not under way in the reading before it, and the action takes something from the chest (the answer is in `src/browser/sim/data/camp-scene.ts`, which Slice 3 makes, with the places, the chest's point and the 1200, 600 and 1200 ms of the walk, the sitting pose and the signs), the character walks to the chest, stands there and walks back, from the place it has reached where it is already on its way; it starts its work's movement once back. A new action of the same kind is known by its minutes left standing higher than before. The first reading after an entering of Siedziba starts no walk and ends any under way, so after an absence the picture shows the camp as it is; readings while the screen is not shown keep the places alone. Under reduced motion there is no walk, and each movement shows its first image. The memory enters neither the game state nor the save.
  Two, the drawing of the layers `figureLayers` gives on a two-dimensional canvas with their mirroring and quarter turns, taken out of the standing strip so that both draw by one code; the strip draws as before.
  `tests/view/waiting-character.test.mjs` reads the characters of the camp from the new part in place of `campDrawing` and quotes D-1690 in place of the sentence of D-389 that is gone.
- **Change:** `src/browser/view/camp-figures.ts` · `src/browser/view/figure-canvas.ts` · `src/browser/view/standing-strip.ts` · `tests/view/camp-figures.test.mjs` · `tests/view/figure-canvas.test.mjs` · `tests/view/waiting-character.test.mjs`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:37-42` Postacie · `.runs/task-cycles/obraz-obozu/task.md:51-51` Klawiatura, czytnik i ruch · `.runs/task-cycles/obraz-obozu/task.md:58-60` Acceptance criteria · `src/browser/view/character-status.ts` · `src/browser/view/camp-lines.ts` · `src/browser/view/scene-movement.ts` · `src/browser/view/scene-figure.ts` · `src/browser/view/worn-layers.ts` · `src/browser/sim/action-price.ts:75-110` the sticks of a lighting · `tests/view/standing-figure.test.mjs:1-60` how the strip is tested · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md`
- **Model:** same — the memory across readings has many cases
- **Risk:** none
- **Checks:** written first and failing: `tests/view/camp-figures.test.mjs` (each case of the goal, one of each of the three stops of the line among them, and a state left unchanged by the reading) and `tests/view/figure-canvas.test.mjs` · `tests/view/standing-figure.test.mjs` · `tests/view/waiting-character.test.mjs` · `tests/view/weapon-hand.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` no longer names `tests/view/waiting-character.test.mjs` · the check of types
- **Depends on:** Slice 3 · D-1690 · D-540

