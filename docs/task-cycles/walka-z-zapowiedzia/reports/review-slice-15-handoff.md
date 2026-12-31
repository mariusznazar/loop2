# Handoff: reviewer of Slice 15 (role `review-slice-15`)

The person who requested this cycle delegated the intermediate choices to the orchestrator. Send questions to the orchestrator by returning `questions`; no question goes to a human.

- Worktree (work from its root): ``, branch `task/walka-z-zapowiedzia`, task base commit `3d32afc5df3e40b5e660d1af1bff3bbcfc4fd3f6`
- Method of the stage: `.the-way/task-cycle/review/SKILL.md`
- What you review: Slice 15 of the plan, the range `a0b48e6cb..86d73760f`; you made none of it. Read-only: you change no file of the branch
- Answers of the cycle's two questions: the change touches a trust boundary (here `assets/icons/**` and `assets/sprites/**`, which are picture files the game takes in) — check crafted input there, such as active content in an SVG file; the task holds an irreversible operation (the carrying of saved games) that the change must only prepare, never perform
- The author's report: `.runs/task-cycles/walka-z-zapowiedzia/reports/executor-15-report.md`
- Frozen task: `.runs/task-cycles/walka-z-zapowiedzia/task.md`; plan: `.runs/task-cycles/walka-z-zapowiedzia/plan.md` (read the passages below and what the section's Read names). Spec: none
- Your report: `.runs/task-cycles/walka-z-zapowiedzia/reports/review-slice-15-report.md`. This report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); if your harness refuses the write, return the report whole as your answer.
- Your directory for working copies: `.runs/review-slice-15/`
- `cycle.md` and the other files of the record directory beyond those named here are not yours to read.
- The full gate is not run; run only tests named by their file, under the limits below.

## Current ranges of the foundation entries your Read names (they hold over the ranges in the section)

- none

## Given by the requester

- Creatures will later also react to what the character does; a separate session describes those reactions, and they will be built on this branch. Do not tune the numbers of the creatures, and leave the kinds of a move and the record of a turn open to additions.
- New decisions take numbers from D-1240 to D-1259.
- A parallel session (variables in functions) takes saved-game version 45; this task takes 46. `src/browser/sim/types.ts` and `src/browser/sim/program-check.ts` may be shared with it: keep the changes there narrow.
- Before any test or build at least 5 GB of memory must be free; tests in 2 processes; wait for a result by a loop, not a fixed sleep. `tests/quality`, `npm ci` and larger batches of tests run in the background through the shared queue: `python .runs/heavy/heavy.py -- <command>`. A deliberate breaking of code is run only with the test that should detect it. Never run the full gate locally (CI on the request is it). One browser at a time, with at least 6 GB free, headless.

## Working copies (word for word from the cycle's rules)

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

## Your section of the plan, word for word

### Slice 15 — the three signs of an announced move are drawn

- **Goal:** The three signs exist as pictures. `assets/icons/blow-sign.svg`, `assets/icons/strong-blow-sign.svg` and `assets/icons/guard-sign.svg` are drawn on the grid of 16 × 16 from the patterns of the task in their own colours, light from the top left, with no dark outline and no plate; they are the product's own drawings and need no credit. `assets/sprites/fight-signs.png` gains three cells at its end with the same drawings and a dark outline, its present cells unchanged, `src/browser/sim/data/fight-effects.ts` raises the number of its frames and gains an entry for each kind of a move, still, standing over the head beside the place of the stars, never on it. The kinds of a move in `src/browser/sim/data/creatures.ts` name their icons. `assets/icons/kick-paw.svg` is deleted. The checks of a drawing are made with the preview of the skill. No screen shows the signs yet: Slice 22 shows them on the scene and Slice 27 at the condition, and they take the walk of To do 13.
- **Change:** `assets/icons/blow-sign.svg` · `assets/icons/strong-blow-sign.svg` · `assets/icons/guard-sign.svg` · `assets/icons/kick-paw.svg` · `assets/sprites/fight-signs.png` · `src/browser/sim/data/creatures.ts` · `src/browser/sim/data/fight-effects.ts` · `tests/view/icons.test.mjs` · `tests/view/fight-effects.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` · `guidelines/coding-content-data.md` · `.claude/skills/loop2-scene-art/SKILL.md:447-466` A spell and a sign · `.claude/skills/loop2-scene-art/SKILL.md:690-728` Icons · `.runs/task-cycles/walka-z-zapowiedzia/task.md:53-53` To do, item 13 · `.runs/task-cycles/walka-z-zapowiedzia/task.md:164-219` the drawings of the three signs · Foundation entries, row 4
- **Model:** same — set at the review of the plan: the class below the orchestrator's holds too little for a slice that reads more than 100 000 tokens and then has to make its change
- **Risk:** trust boundary — `assets/icons/**` and `assets/sprites/**` of the part map
- **Checks:** written first, failing: the cases of the three signs in `tests/view/icons.test.mjs` and `tests/view/fight-effects.test.mjs`; `python .runs/heavy/heavy.py -- npm run build`; `python .runs/heavy/heavy.py -- node --test --test-concurrency=2 tests/view/icons.test.mjs tests/view/icon-credits.test.mjs tests/view/fight-effects.test.mjs tests/view/scene-pictures.test.mjs tests/view/game-icon.test.mjs`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_icon_file_content.py"`; `python .runs/heavy/heavy.py -- python -B -m unittest discover -s tests/invariants -p "test_loop2_container_sprites.py"`; `python -B .the-way/elements/common/foundation_check.py`, whose only findings are quotes in files a later slice owns; before each build or test at least 5 GB of memory free, the result waited for by a loop
- **Depends on:** Slice 9 · Slice 5 · Slice 3 · Foundation entries, row 4

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 9 — Zapowiedź pokazują poza, znak nad głową i zdanie w kronice; ten sam znak stoi przy warunku. — see the entry of the plan table row that names this row

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 4 — D-1243, an announced move is shown by the pose of the creature, a sign over its head that stands through the whole turn, and a sentence of the chronicle, and the same coloured sign stands at the condition — D-1243

## Passages of the task your Read names, word for word

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:53-53`

13. Zapowiedź widać na scenie po pozie zwierzęcia, z klatek, które gra już ma (wybór w *Context*), i po małym znaku nad jego głową, jednym na rodzaj ruchu: wykrzyknik, dwa wykrzykniki albo tarcza. Ten sam znak, własny i kolorowy, w pikselach, stoi przy warunku w regule. Znak stoi przez całą turę, aż do wykonania ruchu. Przy ograniczonych animacjach stoi nieruchomo nad obrazami czynności, bez osobnego obrazu zapowiedzi. Stracone tury mają jeden znak, dzisiejsze gwiazdki ogłuszenia, niezależnie od źródła. Widoczna zmiana: po „Szronie” nie ma już na zwierzęciu osobnego znaku lodu, a w kronice zdań o szronie. Oba znaki nie zasłaniają się.

### `.runs/task-cycles/walka-z-zapowiedzia/task.md:164-219`

- Rysunki trzech znaków, `#` to piksel znaku, światło z lewej góry:

  zwykły cios: jasna krawędź #fff3b0, środek #ffd84f, ciemna krawędź #ff8f1f

  ```text
  .....#####......
  .....#####......
  .....#####......
  .....#####......
  .....#####......
  ......###.......
  ......###.......
  ......###.......
  ................
  ......###.......
  .....#####......
  .....#####......
  ......###.......
  ```

  mocny cios: jasna krawędź #ff9aa8, środek #d8405c, ciemna krawędź #8f2440

  ```text
  .#####...#####..
  .#####...#####..
  .#####...#####..
  .#####...#####..
  .#####...#####..
  ..###.....###...
  ..###.....###...
  ..###.....###...
  ................
  ..###.....###...
  .#####...#####..
  .#####...#####..
  ..###.....###...
  ```

  osłona: jasna krawędź #d6efff, środek #6ec4ff, ciemna krawędź #2f74b5

  ```text
  .......##.......
  .....######.....
  .##############.
  .##############.
  .##############.
  .##############.
  .##############.
  ..############..
  ..############..
  ...##########...
  ....########....
  .....######.....
  ......####......
  .......##.......
  ```
