# Handoff: executor-7 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-7/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-7-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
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

You are the executor of Slice 7; your slice's base is `627fd1001`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.
Slice 6 made `src/browser/view/camp-view.tsx` (`CampOverview({ state, visit })`) and `camp-choice.ts`, and moved the watching of reduced motion and of the tab into `src/browser/view/page-watch.ts`. Read `camp-view.tsx` whole. From its report: the phone figures' touch areas are smaller than 48 px by D-396; the controls lie at the character's place also while it walks. Slice 9 will measure the phone layout.

## Your section of the plan, copied word for word

### Slice 7 — The camp picture stands on Siedziba

- **Goal:** Siedziba shows from its top the camp picture with its closer view in place of the band; everything under it keeps its order and its looks. The component is `src/browser/view/camp-view.tsx` (Slice 6).
  The component is `CampOverview({ state, visit })`: `visit` is null while Siedziba is not shown and takes a new number at each entering; it keeps the memory and the choice itself and listens to resize, reduced motion and page visibility, and it needs every new game state. The canvas stub of `tests/view/page-document.mjs` (there and in `drawnPictures`) gets the methods the painter calls (`canvas`, `save`, `restore`, `beginPath`, `ellipse`, `fill`).
  Siedziba lives as long as the page, so its session keeps the memory of the places and walks of `src/browser/view/camp-figures.ts` (Slice 4) and the chosen character. An entering says so to the memory and sets the choice anew, a leaving drops the choice and stops the painter, a change of the tab touches neither. Each new result of the game reaches the memory, also while another screen is shown, so a character keeps its place.
  The screen skips a drawing where nothing it shows changed. That comparison now also reads what the picture shows: which fire stands, and the action of each character with its start; a game minute that changes only satiety or the minutes left of a work draws nothing anew, and the painter's own beat needs no drawing of React.
  The cases of the band in `tests/view/headquarters-screen.test.mjs` become cases of the camp picture on the real entry of Siedziba: its place at the top, all characters of the camp and nobody away from it, the gear they wear and its change at once, the cases of the craftsman and of leaving and coming; they quote D-1690, D-1691 and D-502 as the entries read. The saved document of a state is the same before and after the picture is used. The comments of `src/browser/view/headquarters.tsx` that name the picture band at the top of Siedziba name the camp picture. The two comments of `src/browser/view/camp-figures.ts` that say a movement shows its first image under reduced motion say what the painter does: its still image (D-317).
  The slice looks at the built game in both layouts: a new game with the fire out, a character at work, one whose work stands, the walk to the chest at a new action, a choice by mouse, by touch and by keyboard, the empty camp, and reduced motion. The whole measure and the screenshots are left to Slice 9, with the whole list of the acceptance criteria.
- **Change:** `src/browser/view/headquarters.tsx` · `src/browser/view/headquarters-entry.ts` · `tests/view/headquarters-screen.test.mjs` · `src/browser/view/camp-figures.ts` · `tests/view/page-document.mjs`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:31-33` Miejsce · `.runs/task-cycles/obraz-obozu/task.md:47-51` Zbliżenie, Klawiatura, czytnik i ruch · `.runs/task-cycles/obraz-obozu/task.md:57-60` Acceptance criteria · `tests/view/headquarters-screen.test.mjs:1-120` the helpers · `tests/view/headquarters-screen.test.mjs:241-312` the order of the screen · `tests/view/headquarters-screen.test.mjs:434-446` the link of the credits · `tests/view/headquarters-screen.test.mjs:747-790` the craftsman · `tests/view/headquarters-screen.test.mjs:2654-2845` the band · `tests/view/headquarters-screen.test.mjs:2895-2945` what draws nothing · `foundations/decisions.md:13582-13588` D-502 · `.claude/skills/loop2-play/SKILL.md:33-117` start and operate the game · `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md`
- **Model:** same — the life of the screen and the skipped drawings decide whether the picture tells the truth
- **Risk:** none
- **Checks:** written first and failing: the new cases of `tests/view/headquarters-screen.test.mjs` · `tests/view/waiting-character.test.mjs` · `tests/view/camp-view.test.mjs` · `tests/view/camp-figures.test.mjs` · `python -B .the-way/elements/common/foundation_check.py` names only quotations in `tests/view/camp-picture.test.mjs`, `tests/view/tutorial-picture.test.mjs` and `tests/view/tutorial-skills-window.test.mjs` · the check of types · the build · the look at the running game in both layouts
- **Depends on:** Slice 6 · D-1690 · D-1691 · D-502

