# Handoff — retry of slice 15 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `f16045b7`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-15-retry/`. Report path: `.runs/task-cycles/mapy/reports/executor-15-retry-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-15-retry-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `f16045b7`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `f16045b7`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-327: `foundations/decisions.md:11539-11557`
- D-149: `foundations/decisions.md:6214-6228`
- D-133: `foundations/decisions.md:6103-6142`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 15 — the words of the page of a map, as pure functions

- **Goal:** `src/browser/view/map-lines.ts` gives what the page of a map writes (task To do 8-9;
  Foundation entries, rows 2, 6 and 8-10), from the map's data through the functions of D-333: the tag
  „✓ rozwiązana” once solved and „● czeka” before, with its role; „Cel”: the short sentence of the
  demand, a bar for each requirement of the solving condition with its name and „0 / {required}” in
  the order and with the names of the bar in the header of a map run (D-133), the streak in hours or in
  minutes where it is not a whole number of hours, the pieces of an item with its icon and „w tej
  samej minucie, w której domyka się passa — zapas trzeba utrzymać, nie zdobyć raz”, and the sentence
  of the solving condition; „Teren” as today; „Co tu jest”: each resource with its icon, name,
  approximate tiles, stock and renewal or „nie odnawia się” in `warning`, then each creature that
  attacks with its icon, its name in `danger`, its health and blow, the chance of an attack in a
  minute, the quiet time and the mean gap, and, at the creature of the record, the number of D-440;
  „Odbiera” as today; a part the map lacks gives nothing. The words of the old card that the page no
  longer writes are gone from the module. Written first: these cases in `tests/view/map-lines.test.mjs`,
  each changed case naming the entry that forces it, and every line `decision:` of that file that the
  foundation check reports quoting the wording of Foundation entries, rows 2, 5 and 6. No walk: the
  module draws nothing; the page is Slice 16's.
- **Change:** `src/browser/view/map-lines.ts` · `tests/view/map-lines.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:44-45` To do ·
  Foundation entries, rows 2, 5, 6 and 8-10 · `foundations/decisions.md:14032-14082` D-440 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `src/browser/sim/data/maps.ts` · `src/browser/view/map-card.tsx` · mockup M:305-320 the page's sections
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/map-lines.test.mjs` · `npm run typecheck` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the two files ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about `tests/view/map-lines.test.mjs`)
- **Depends on:** Slice 14 · Foundation entries, rows 2, 5, 6 and 8-10

Rows of the task's *Settlements to record* that the section above names:
- row 10 — W układzie komputera „Odbiera” stoi pod parą „Teren” i „Co tu jest”, na całą szerokość lewej kolumny. [entry: D-327]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]

## The failed executor and the orchestrator's answers

- The first executor of this slice (class `cheaper`) returned with no code and no commit; its report is `.runs/task-cycles/mapy/reports/executor-15-report.md` and is yours to read as the failed executor's report. The branch stands at `f16045b7`, your base; nothing was reset.
- It asked three things; the orchestrator's answers (the smallest reversible readings; they are the orchestrator's, not the human's):
  1. Old exports: keep every export of `src/browser/view/map-lines.ts` that `map-card.tsx`, `catalog-lines.ts`, `maps-entry.ts`, `maps-screen.tsx` and `tests/view/maps-record.test.mjs` import, unchanged, and add the page's functions beside them; Slice 16 replaces the card and removes what is then unused, and the typecheck stays green in this slice.
  2. Names of the page's functions and their return types: yours to choose, as a choice of how to make what the task settles (the words of the page are the entries' D-327, D-133, D-149, D-328, D-333, D-464 and the numbers come from the simulation's functions); name them in your report so that Slice 16 uses them.
  3. The `decision:` quotations of `tests/view/map-lines.test.mjs` that the foundation check lists (17 lines at the base): re-point each to the current binding sentence that holds the same requirement, as slices 3–6 did; where none holds it, say so in the report.
- Read in the order the method gives; where the *Read* is long, read the ranges named, and if a range does not hold what the slice needs, name that in **Searches not found or unclear**. Return `returned` again only for an open design choice, as the method gives.
