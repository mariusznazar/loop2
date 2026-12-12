# Handoff — slice 5 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `ed199dfd`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-5/`. Report path: `.runs/task-cycles/mapy/reports/executor-5-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-5-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `ed199dfd`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back.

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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `ed199dfd`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-149: `foundations/decisions.md:6214-6228`
- D-134: `foundations/decisions.md:6143-6157`
- D-53: `foundations/decisions.md:11472-11499`
- D-39: `foundations/decisions.md:5126-5154`
- D-169: `foundations/decisions.md:9433-9453`
- D-173: `foundations/decisions.md:9522-9555`
- D-215: `foundations/decisions.md:6255-6282`
- D-384: `foundations/decisions.md:9578-9598`

## The lines the foundation check lists in your files (made by the orchestrator at head `ed199dfd`)

```
tests/sim/completion.test.mjs:208: the quotation stands in no binding sentence of `D-134`
tests/view/end-question.test.mjs:407: the quotation stands in no binding sentence of `D-53`
tests/view/end-question.test.mjs:437: the quotation stands in no binding sentence of `D-53`
tests/view/end-question.test.mjs:481: the quotation stands in no binding sentence of `D-53`
tests/view/end-question.test.mjs:548: the quotation stands in no binding sentence of `D-53`
tests/view/end-window-game.test.mjs:850: the quotation stands in no binding sentence of `D-53`
tests/view/end-window-game.test.mjs:910: the quotation stands in no binding sentence of `D-53`
tests/view/end-window-game.test.mjs:943: the quotation stands in no binding sentence of `D-53`
tests/view/end-window-game.test.mjs:965: the quotation stands in no binding sentence of `D-53`
tests/view/end-window-game.test.mjs:1007: the quotation stands in no binding sentence of `D-53`
```

These are the quotations that no longer find a sentence. Where a file of your *Change* has no line here, the check reports nothing in it and you leave it unchanged. A line may name D-504 or D-505 only if you re-point to them.

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 5 — the quotations in the tests of the end of a map run

- **Goal:** Every line `decision:` of `tests/view/end-window-game.test.mjs`,
  `tests/view/end-question.test.mjs`, `tests/view/end-window.test.mjs`,
  `tests/view/run-header.test.mjs` and `tests/sim/completion.test.mjs` that the foundation check
  reports quotes the wording the foundation step wrote (Foundation entries, rows 5, 7, 13, 17, 33
  and 42), as Slice 3 does for its files: each quotation it reports is replaced by the passage of the
  written entry that holds the same requirement the case checks, nothing else of these files changes,
  a case no passage holds is reported and left, and a file with no report stays as it is. The
  behaviour these files check does not change: „Otwarte: {mapa} →” still leads to the address of the
  map it opened. No walk: nothing a user sees changes.
- **Change:** `tests/view/end-window-game.test.mjs` · `tests/view/end-question.test.mjs` ·
  `tests/view/end-window.test.mjs` · `tests/view/run-header.test.mjs` · `tests/sim/completion.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:82-84` To do ·
  Foundation entries, rows 5, 7, 13, 17, 33 and 42 · `guidelines/coding.md` · `guidelines/testing.md` ·
  `tests/view/end-window-game.test.mjs:448-464` · `tests/view/end-window-game.test.mjs:846-1019` the cases that quote D-53 and D-132
- **Model:** cheaper
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` (no report about these five
  files) · `npm test -- tests/view/end-window-game.test.mjs` · `npm test -- tests/view/end-question.test.mjs` ·
  `npm test -- tests/view/end-window.test.mjs` · `npm test -- tests/view/run-header.test.mjs` ·
  `npm test -- tests/sim/completion.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` on the five files
- **Depends on:** Slice 4 · Foundation entries, rows 5, 7, 13, 17, 33 and 42

Rows of the task's *Settlements to record* that the section above names:
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]
