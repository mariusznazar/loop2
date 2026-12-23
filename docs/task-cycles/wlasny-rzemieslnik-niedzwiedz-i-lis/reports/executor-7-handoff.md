# Handoff: executor-7, slice 7

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-7-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-7/`.
- Record directory: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/`. `cycle.md` and the other files there are not yours to read unless
  named here or in the slice's *Read*.
- Paths of the plan that start with `.runs/` stand under ``.
- Do not run the product's gate (`npm test` with no file). Run Node tests only as the slice's *Checks*
  name them, one run at a time, at most 3 processes. Commit by naming paths, never `git add -A`; commit
  messages in English in the style of `git log`. Do not push.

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

## Notes (they hold over the slice's section where they differ)

- All twelve variants are committed on the task branch (HEAD 17b78724).
- Night: on `origin/main` no map draws night; the local branch `task/krajobrazy-map` has maps with
  `time: "night"` (`src/browser/sim/data/maps.ts`). Check this again, and make the trial merge in a
  worktree of your own under your directory. That branch belongs to another session: read and merge
  it from your copy only, never write to it.
- Your directory for scripts and screenshots: `.runs/slice-7/` of the task worktree; keep the
  screenshots there.
- One headless browser at a time, with the graphics card, only with 6 GB of memory free; close it and
  any server you start before you return. No window on the human's screen.
- Name in your report every fault with variant, motion, frame and what to change. Separately say what
  you only judged from stills.


## The slice's section of the plan, word for word

### Slice 7 — every variant looked at on the drawings page, and by night

- **Goal:** Every one of the twelve variants, craftsmen `1`, `2` and `3`, each also as `-kaftan`, bears `1`, `2`, `3` and foxes `1`, `2`, `3`, which slices 2 to 6 committed, has been looked at in motion on the drawings page, at both sizes of the scene and at a page 360 px wide. This walk covers *To do* 4 and the night of *To do* 5, which slices 2 to 6 left to it. Where a map with night can be chosen on the page, on `origin/main` or on `task/krajobrazy-map`, each variant is looked at on it too at that width; none could at the start of this cycle, and the slice checks again. Where only that other branch has it, the look is on a trial merge in a worktree in the agent's own directory, never pushed and removed afterwards. The report says for each variant what was seen, whether each motion reads and closes, whether anything is cut off, whether the feet stand on the line where today's figure stands, whether it is told from the mage, or from the two other animals, at a glance, and whether it is readable by night, or that no night map was there, which the request then tells the human. The slice changes no file: a fault is reported with the variant, the motion, the frame and what to change, and the orchestrator adds a correction under the same label before the human sees the drawings. No window opens on the human's screen: the page is built with `node scripts/drawings.mjs --build-only` and served by `serveDrawings` of `scripts/drawings.mjs`, called from a script in the agent's directory, since `npm run drawings` without the switch opens the default browser. One headless browser at a time, drawing with the graphics card, and only with 6 GB of memory free. The page's strips are wider than the page, and canvases out of sight stay empty, so the capture widens the page or scrolls to each cell.
- **Change:** none
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:47-54` To do 4 and 5 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:33-40` To do 2 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:158-165` Q8 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/style.md` · `.claude/skills/loop2-play/SKILL.md` · `scripts/drawings.mjs` · `foundations/decisions.md:13517-13557` D-315 · `foundations/decisions.md:12743-12821` D-349 · `foundations/decisions.md:14110-14125` D-415 · `foundations/decisions.md:1284-1297` D-554 · `foundations/decisions.md:6049-6066` D-600 · `foundations/decisions.md:6068-6083` D-601 · `foundations/invariants.md:607-615` drawings-server-access
- **Model:** same — the slice judges motion and readability by eye, over the page and perhaps a trial merge.
- **Risk:** none
- **Checks:** `node scripts/drawings.mjs --build-only` ends with 0 and names no refused file · the page shows, for each motion, a strip of the craftsman with seven figures, of the bear with four and of the fox with four, and no gap · screenshots of each figure's motions, at 360 px and by night where there is one, with the name of the graphics card the canvas gives, kept where the handoff says · `git status --short` prints nothing, and `git worktree list` names no worktree of the agent
- **Depends on:** Slice 2 · Slice 3 · Slice 4 · Slice 5 · Slice 6
