# Handoff: review-slice-2 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/review-slice-2/`. Report path: `.runs/task-cycles/obraz-obozu/reports/review-slice-2-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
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

You are the reviewer of Slice 2, an agent that did not make it. Read `.the-way/task-cycle/review/SKILL.md` (`review-change`) whole; the files it names as your step comes. Read-only: commit nothing. Range to review: `b21ac834f..d4e417c52`. The executor's report: `.runs/task-cycles/obraz-obozu/reports/executor-2-report.md` (yours to read). The slice's *Risk* names a trust boundary: `assets/sprites/**` is served to the player's page — check crafted content of the new file there. The section below is the selection of the slice; read what its *Read* names (find moved passages by identifier or heading).

## Your section of the plan, copied word for word

### Slice 2 — The two signs over a head are drawn

- **Goal:** The game has one new own drawing, `assets/sprites/camp-signs.png`, 22 × 11 pixels: two cells of 11 × 11, the first an exclamation mark on a small dark plate with an amber edge, 9 × 11, that says that work stands still, the second a light triangle pointing down with a dark edge, 9 × 6, resting on the bottom row of its cell, that points at the chosen character. Each is centred in its cell, on a fully clear ground, legible at 1× on snow and over dark trees. Draw it by the steps and the three checks of the skill `loop2-scene-art`; the exclamation mark stands apart from the signs of a fight by its plate. The file holds pixels alone. `README.md` names it in point 2 among the game's own drawings, and the list of origins in the test of the icons holds it. No picture of a pack is added or changed, and nothing in the game asks for the file yet. The paragraph of `README.md` on the graphics of the game no longer says that the picture band stands at the top of Siedziba: it says that the camp picture stands there, put together from pictures the game has and own drawings, and that the band of the clearing is the picture of the tutorial's windows (D-271, D-389 as they now read).
- **Change:** `assets/sprites/camp-signs.png` · `README.md` · `tests/view/icons.test.mjs`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:38-45` Postacie, Zbliżenie · `README.md:32-32` the graphics of the game · `.claude/skills/loop2-scene-art/SKILL.md:6-194` the order of steps, the three checks · `.claude/skills/loop2-scene-art/SKILL.md:750-760` who judges · `foundations/decisions.md:5643-5676` D-271 · `guidelines/styleguide-browser-view.md` · `guidelines/testing.md` · `guidelines/coding.md`
- **Model:** same — a drawing of few pixels is judged by eye
- **Risk:** trust boundary — a new picture under `assets/sprites/**` is served to the player's page
- **Checks:** first `tests/view/icons.test.mjs` fails, naming the file with no origin, then passes · `tests/invariants/test_sprite_file_content.py` · `tests/png-check.test.mjs` · a look at the two cells at 1× and 4× on snow and on dark trees
- **Depends on:** Slice 1 · D-271

