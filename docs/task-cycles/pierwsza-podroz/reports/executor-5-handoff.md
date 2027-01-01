# Handoff — slice 5 (executor)

You act on the delegation of the person who requested this cycle. Never label an answer as that person's approval.

- You make: a slice, or the retry of a slice — Slice 5.
- Worktree (work from its root and commit there, on its branch): .runs/slice-5
- Base of the slice: 3f857867168f19c1b16cc51ca926f07bd5af3a7e
- Your method: .the-way/task-cycle/change/SKILL.md (`make-change`). Read it whole; a file it names only when the step that names it comes.
- Frozen task: docs/task-cycles/pierwsza-podroz/task.md (read the passages below; the rest only where your slice needs it). Plan: docs/task-cycles/pierwsza-podroz/plan.md (your section is below; `task.md:...` ranges in it mean the frozen task).
- Spec: none. Answers of the start: trust boundary yes (the saved game: `src/browser/sim/saved-game.ts` and the `carried-*.ts` readers; the page address: `src/browser/view/screen-address.ts`), irreversible operation no.
- Report: docs/task-cycles/pierwsza-podroz/reports/executor-5-report.md. It is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: .runs/slice-5/.runs/executor-5/
- Do not read cycle.md or the other files of the record directory that this handoff does not name.
- New decision numbers D-1470 to D-1489 belong to this task. A new saved-game version is the next number of this branch (the plan's *Choices*).

## Limits of this computer

- Run focused test files only. Never run the whole `npm test`, nor the whole `tests/sim` or `tests/view`, and no full gate; whole runs are ordered in CI by the orchestrator.
- This worktree has no `node_modules` of its own: Node finds the ones of the task worktree above it. Do not run `npm ci`.
- Before tests or a build check that at least 5 GB of memory is free; run tests in at most 2 processes (`LOOP2_INVARIANT_PROCESSES=2`). Several slices run beside yours.
- `tests/quality` and any larger pack of tests go in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`; wait for a result by a loop on the condition, not by a fixed sleep.
- Break code on purpose only with the test that is to catch it. No browser unless your slice's walk asks for one (this plan leaves the walks to Slice 25).
- Do not push and do not merge.

## Your section of the plan

### Slice 5 — The colours of the three lands

- **Goal:** Three roles of colour for a revealed tile of a journey: Las `#3f6e54`, Pustkowie `#8a5a40`, Martwa strefa `#676379`, each with its `Source:`, its row in the Roles table of the styleguide and its sample on the kitchen-sink page. The contrast test holds each at 3:1 or more against `tile-hidden` and against `character`, without rounding, since Las stands at the threshold itself. The slice also creates and links from the page four stylesheets that hold only their opening comment, `journey-map.css`, `journey-strip.css`, `journey-page.css` and `journey-run.css`, so that the slices that fill them change no common file.
- **Change:** `src/browser/tokens.css` ·
  `src/browser/index.html` ·
  `src/browser/journey-map.css` ·
  `src/browser/journey-strip.css` ·
  `src/browser/journey-page.css` ·
  `src/browser/journey-run.css` ·
  `src/browser/kitchen-sink/role-samples.tsx` ·
  `guidelines/styleguide-browser-view.md` ·
  `tests/invariants/test_design_token_contrast.py`
- **Read:** `guidelines/styleguide-browser-view.md` ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/testing.md` ·
  `src/browser/AGENTS.md` ·
  `src/browser/tokens.css:40-60` tile-hidden, tile-revealed ·
  `docs/task-cycles/pierwsza-podroz/task.md:50-53` To do 5 ·
  `docs/task-cycles/pierwsza-podroz/task.md:155-155` Context, the colours of the lands ·
  `foundations/decisions.md:5484-5497` D-41 ·
  `foundations/decisions.md:5499-5520` D-42 ·
  Foundation entries, row 12
- **Model:** same — the class below the orchestrator is the smallest model, and the slice reads over 80 000 tokens under long guidelines before it changes several files
- **Risk:** none
- **Checks:** `npm test -- tests/invariants/test_design_token_contrast.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `npm test -- tests/invariants/test_application_build_kitchen_sink.py`
- **Depends on:** Slice 1 · row 12
- **Can run beside:** Slices 2–4, 6–10, 12–19, 21, 23

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 12 — Na rysunku podróży odkryty kafelek ma kolor swojej krainy, taki jak na scenie, i ten sam próg 3:1 wobec nieodkrytego. — D-41, D-42, invariant design-token-contrast (entry)

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 12 — D-41, D-42, invariant design-token-contrast — D-41 — D-41, D-42, invariant design-token-contrast (entry)

## Passages of the task that your section names

task.md lines 50-53:

5. **Rysunek mapy** pokazuje cały odkryty świat, tak jak dziś całą mapę, z „Powiększ” na komputerze i w zakładce „Teren” na telefonie.
   - Wokół odkrytych kafelków stoi jeden pierścień nieodkrytych sąsiadów.
   - Kafelek obozu ma jedną dużą ikonę ogniska, jak na makiecie; zasobów na nim nie ma (D-1167).
   - Każdy odkryty kafelek ma kolor swojej krainy, a pod rysunkiem i w oknie „Powiększ” stoi legenda „Las”, „Pustkowie”, „Martwa strefa”. Kolory są takie jak na scenie: Las ciemnozielony `#3f6e54`, Pustkowie brązowe `#8a5a40`, Martwa strefa popielatofioletowa `#676379`. Każdy ma co najmniej 3:1 wobec nieodkrytego kafelka i wobec obrysu postaci. Rysunek zwykłej mapy się nie zmienia.
task.md lines 155-155:

- Kolory krain na `pierwsza-podroz-2.png` są tymi z punktu 5. Policzone wobec `tile-hidden` `#1c1814`: Las 3,00:1, Pustkowie 3,04:1, Martwa strefa 3,06:1; wobec obrysu postaci `#ffd230`: 4,07, 4,01 i 3,99:1. Las stoi na samym progu, więc test kontrastu liczy go bez zaokrąglenia.

## Current ranges of the decisions your section names (in your worktree; they replace the plan's ranges)

- D-41: foundations/decisions.md:5490-5505
- D-42: foundations/decisions.md:5507-5530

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
