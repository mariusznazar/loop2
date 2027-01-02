# Handoff: executor-9 — obraz-obozu

The person who requested this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is that person's approval.

- Worktree (work from its root): `the task's worktree`, branch `task/obraz-obozu`, cycle base `060e67a257e53a32bf246bc86064997242bb5867`, the-way pinned at `bbcd3b94`.
- Frozen task: `.runs/task-cycles/obraz-obozu/task.md`. No spec. Do not open the plan: what you need of it is copied below.
- Two questions at start: trust boundary — yes, new pictures under `assets/sprites/**`; irreversible operation — no.
- Your directory for working copies: `.runs/executor-9/`. Report path: `.runs/task-cycles/obraz-obozu/reports/executor-9-report.md`. That report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it, and return only the short answer your method gives.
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

You are the executor of Slice 9; your slice's base is `277c047e7`. Read `.the-way/task-cycle/change/SKILL.md` (`make-change`, variant "a slice, or the retry of a slice") and the files it names as your step comes. Read what the *Read* of the section names. The foundation step has written its entries since the plan was made (D-1690, D-1691 are new), so ranges in the foundation files and in files it changed may have moved: find an entry or passage by its identifier or heading.
The camp picture stands on Siedziba and the foundation check passes. The directory of this cycle for screenshots is `loop2/obraz-obozu/` on the branch `loop2/obraz-obozu` of the repository D-418 names. The screenshots are what the author of the task judges the look from, so compose the states with care (made-up names; several different actions visible at once; a camp minute is 60 real seconds, so wait over a minute after loading a composed state before work shows). Besides the passages of your section, look at and report: the sitting pose (it is only 3–5 px lower than standing); whether a mark or arrow reads as the chest's, fire's or log's; the craftsman's signs, which may float higher than the others'; at 1280 × 720 whether the first tutorial window of a new game scrolls the top of the camp picture out of sight, and whether the base does the same with its band; the 16 places and 17 characters. At 6 GB or more free memory only for a browser.

## Your section of the plan, copied word for word

### Slice 9 — The whole change is walked through, measured and shown

- **Goal:** The measure of the phone layout knows the one exception D-396 now has, and the whole task is checked in the built game.
  `phone-measure.js` of the skill `loop2-play`, in both of its copies, lists the buttons over the figures of the camp picture apart, by their class in `src/browser/view/camp-view.tsx`, and no longer among the touch areas under 48 px; every other control of Siedziba stays measured. The skill, in both copies, says what the new list is and why it may be filled. The permanent test of the layout in a real browser still reads the one file.
  The walk of the change is made here, for the passages of the task given in *Read*, in both layouts, by mouse, touch and keyboard, with states composed as the skill gives: the sixteen places filled and seventeen characters; twelve characters on a page 360 px wide, each chosen on the picture or by the arrows; each action of a camp program at the fire; the fire at 61, 60 and 0 minutes and with embers; a return after an absence; the save of the same state before and after; the windows of the tutorial. A fault in the product is reported as a failed check with what shows it, and not repaired here.
  The cost is measured with twelve characters at work in the phone layout, over at least 60 seconds: the share of the time of the main thread the page takes with the picture shown and on the same state with another screen shown, how often the canvas is painted in a second, the longest painting, and the same once motion is reduced and while the page is hidden. The report gives the numbers and how they were read, in words ready for the request.
  The screenshots, in PNG, put where D-418 and D-419 say, on the branch of this task, and named in the report with their addresses: the camp with a burning fire and several different actions; the camp with the fire out and characters whose work stands; twelve characters on the phone; the closer view on the computer and on the phone; the camp with one character at work and the rest on maps. Their data hold made-up names alone.
- **Change:** `.claude/skills/loop2-play/phone-measure.js` · `.agents/skills/loop2-play/phone-measure.js` · `.claude/skills/loop2-play/SKILL.md` · `.agents/skills/loop2-play/SKILL.md`
- **Read:** `.runs/task-cycles/obraz-obozu/task.md:22-61` Need, To do, Acceptance criteria · `.runs/task-cycles/obraz-obozu/task.md:144-147` Questions carried to cycle · `.claude/skills/loop2-play/SKILL.md:33-117` start and operate the game · `.claude/skills/loop2-play/SKILL.md:244-420` the phone layout · `.claude/skills/loop2-play/SKILL.md:556-630` a composed state · `.claude/skills/loop2-play/SKILL.md:820-872` a screenshot for the human · `.claude/skills/loop2-play/SKILL.md:930-946` the end of the check · `tests/browser/screen-layout.test.mjs` · `tests/browser/known-game.mjs` · `src/browser/view/character-status.ts` · `foundations/decisions.md:1891-1920` D-418, D-419 · `foundations/decisions.md:6034-6044` D-396 · `.the-way/task-cycle/change/ui_check.md` · `guidelines/styleguide-browser-view.md:565-726` the two layouts, touch, the check in both · `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md`
- **Model:** same — the numbers and the looks decide whether the change is fit to show
- **Risk:** none
- **Checks:** the measure run on the composed camp of twelve characters fails before the change of its file by naming the figures and passes after it, with no scroll to the side · `tests/agent_workflow/test_loop2_play_skill.py` · `tests/browser/screen-layout.test.mjs` through the queue · `python -B .the-way/instruction-files/check_instructions.py` · the two copies of the skill equal byte for byte · the walk and the numbers of the cost in the report · the browser and the started game closed at the end
- **Depends on:** Slice 8 · D-396 · D-1691

