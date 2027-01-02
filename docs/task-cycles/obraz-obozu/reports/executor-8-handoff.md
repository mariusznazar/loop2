# Handoff: executor-8 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-8/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-8-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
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

You are the executor of Slice 8; your slice's base is `4fe45dcc8`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.
The slice fits the limit of reading by ranges of `src/browser/headquarters.css`: read that file over the ranges the section and your search need, not whole. Slices 6 and 7 placed the camp picture on Siedziba (`camp-view.tsx`, `headquarters.tsx`), so the band `Camp` now stands in the windows of the tutorial alone; `tests/view/headquarters-screen.test.mjs` already holds the cases of the camp picture. In the styleguide, say what the made product does: read `camp-view.tsx`'s header for it.

## Your section of the plan, copied word for word

### Slice 8 — The band is the picture of the tutorial's windows alone

- **Goal:** The windows of the tutorial that open a new part of the game look exactly as before: the band 96 px high with its clearing, a fire that burns always, the chest and the characters of the camp in their starting clothes, hidden from readers, with the amber layer. What only Siedziba needed of it goes: the band takes no gear and no switch for it, and its rules move from the sheet of Siedziba to `src/browser/tutorial.css`, which no screen's sheet supplies any more. The order of the two sheets in the page does not change what wins. The animation of the fire's frames in `src/browser/styles.css` stays.
  The tests of the band lose the cases of Siedziba that `tests/view/headquarters-screen.test.mjs` now holds for the camp picture, and the rest quote D-389 and D-272 as the entries read.
  The styleguide, changed through the project skill `the-way-maintain-styleguide`, says of Siedziba the picture with its closer view and its exclamation mark in place of the „pas obozu”: in the rules "No value in place of a design token" (the geometry of the camp), "Nothing scrolls to the side in the phone layout, and no text crosses its frame", "Everything is done by touch, and every control holds the touch target" (the figure of the camp picture as the second exception, D-396 and D-1691), "The screen Siedziba" (its files, no flash, the closer view, the sign of work that stands) and "The screen Postać", where the size of its figure is compared with the band. Only rules that no decision says go in. The table of files of the guidelines for browser modules is not touched. No comment or header in the files of *Change* still says that the band stands on Siedziba.
- **Change:** `src/browser/view/camp.tsx` · `src/browser/view/camp-picture.ts` · `src/browser/view/tutorial-picture.tsx` · `src/browser/headquarters.css` · `src/browser/tutorial.css` · `tests/view/camp-picture.test.mjs` · `tests/view/tutorial-picture.test.mjs` · `tests/view/tutorial-skills-window.test.mjs` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:52-53` Samouczek, Opisy · `.runs/task-cycles/obraz-obozu/task.md:159-170` Decisions in play · `src/browser/headquarters.css:1-90` the rules of the band · `foundations/decisions.md:13515-13545` D-389 · `foundations/decisions.md:5792-5812` D-272 · `.the-way/product-guidelines/styleguide/SKILL.md` · `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md`
- **Model:** same — the styleguide changes through its own skill and the read stands near the limit
- **Risk:** none
- **Checks:** `tests/view/camp-picture.test.mjs` · `tests/view/tutorial-picture.test.mjs` · `tests/view/tutorial-skills-window.test.mjs` · `tests/view/scene-picture.test.mjs` · `tests/view/camp-view.test.mjs` · `tests/invariants/test_browser_view_token_values.py` · `python -B .the-way/elements/common/foundation_check.py` passes with no error · `python -B .the-way/instruction-files/check_instructions.py` · one window of the tutorial seen in the running game in both layouts, equal to the same window at the base
- **Depends on:** Slice 7 · D-389 · D-272

