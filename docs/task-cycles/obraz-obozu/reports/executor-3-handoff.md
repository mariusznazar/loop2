# Handoff: executor-3 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-3/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-3-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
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

You are the executor of Slice 3; your slice's base is `d4e417c52`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.

## Your section of the plan, copied word for word

### Slice 3 — The data of the camp picture

- **Goal:** A new data module holds every number and name the camp picture is drawn from, with no logic and no import outside the data.
  The picture is 336 × 160 pixels. Its ground is the picture `forest-scene.png`, 336 × 152, drawn 22 pixels up, with its bottom 32 rows drawn once more right under it to the bottom edge. The fire takes the two pictures of `SCENE_FIRE` (`fire.png`, `fire-small.png`), middle at x 158, bottom line 134, the small flame at 60 minutes of burning left or fewer; the chest the picture of `CAMP.chest`, middle 206, bottom 116; the log the picture of `FED_LOG`, middle 108, bottom 118.
  The places, in the order they are given out, each the middle of the figure, its bottom line and the way it faces, always toward the fire: (130, 137, right), (196, 142, left), (98, 121, right), (122, 122, right), (226, 140, left), (246, 124, left), (98, 143, right), (182, 157, left), (136, 157, right), (256, 154, left), (66, 150, right), (210, 157, left), (48, 134, right), (284, 146, left), (112, 158, right), (276, 130, left). Where two figures of these places cover each other by more than half at 16 characters, a place may move by up to 12 pixels, never over the fire, the chest or past the edge; the reading of the pictures is made in Slice 9. A character past the sixteenth takes the place of its number less sixteen again, moved 7 pixels outward and 4 up for each further round, kept inside the picture.
  At the chest a character stands at middle 188, bottom 119, facing right. The way there lasts 1200 ms, the stay 600 ms, the way back 1200 ms.
  For each action of a camp program the data say whether it takes something from the chest, by what the landing and the pick of the camp do: eating, adding fuel, making, both cookings and the dressing of a carcass do; a lighting does where it takes sticks, a flint or a lantern, which the slice reads off the rules of the simulation, and what depends on the character's skills is left to the view to ask from the simulation's own function.
  The sitting pose is a described movement of one still image built of drawings the figures have: an upright torso and the bent legs of `CROUCHED`, the arms at rest, the seat on the ground, with a pose of the weapon and the pickaxe so that they hang by the hand and cross neither the face nor the ground. It joins neither `MOVEMENTS` nor `PLAYS`, so no play of the scene and no row of the drawings page changes.
  The crop of the closer view is 84 × 51 pixels drawn 4 times; the signs are the two cells of `camp-signs.png`, 22 × 11, cells of 11 × 11, the exclamation mark 12 pixels above the head, the arrow 8 pixels above the head, or 13 more where the exclamation mark stands.
  The data of the band, `CAMP`, and everything in `SCENE_FIRE` stay as they are.
- **Change:** `src/browser/sim/data/camp-scene.ts` · `tests/sim/camp-scene-data.test.mjs`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:31-45` To do 1–5 · `.runs/task-cycles/obraz-obozu/task.md:135-137` Context · `src/browser/sim/data/scene.ts:60-110` the size of the scene · `src/browser/sim/data/scene.ts:270-320` the fire, the log · `src/browser/sim/data/scene.ts:570-605` the band · `src/browser/sim/data/movements.ts` · `src/browser/sim/data/movement-legs.ts` · `src/browser/sim/data/movements-gathering.ts` · `src/browser/sim/data/figure-parts.ts` · `src/browser/sim/data/ready-hands.ts` · `src/browser/sim/data/camp-programs.ts` · `src/browser/sim/camp-landing.ts` · `src/browser/sim/camp-pick.ts:170-330` what an action asks of the chest · `src/browser/sim/action-price.ts:60-110` the sticks of a lighting · `.claude/skills/loop2-scene-art/SKILL.md:241-363` movements · `foundations/decisions.md:15944-15964` D-711 · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/coding-simulation-module.md` · `guidelines/testing.md`
- **Model:** same — the pose is composed of parts whose joints have to meet
- **Risk:** none
- **Checks:** written first and failing: `tests/sim/camp-scene-data.test.mjs` — sixteen distinct places inside the picture and facing the fire, every picture named standing in `assets/sprites/` in the size given, an answer on the chest for every action of `CAMP_ACTIONS`, each of them with a play whose movement repeats, and every drawing of the sitting pose standing in the parts of the figure · `tests/invariants/test_simulation_isolation.py` · the check of types of the browser
- **Depends on:** Slice 2 · D-1690

