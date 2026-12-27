You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 9 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-9-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-9/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 9 — the player reads the new names

- **Goal:** The conditions carry the names of the table of the task's point 1 as their labels, and every sentence that names a condition reads name, direction, number, target: „Temperatura poniżej 36,5 °C”, „Czas palenia ogniska poniżej 20 min”, „Ognisko tutaj: nie ma”, „Miejsce wyposażenia puste — Kieszeń”, „Zapas co najmniej 3 szt. · Patyk”. The direction words stand in the field `directions` of each condition's data, which Slice 7 added with the optional key `opposite: true` of a condition, absent in today's direction; `conditionName` of `element-words.ts` takes the direction. This covers the lines of the program and the description of a creature's rules. The band of a discovery and its entry of the chronicle give the name alone, with no direction, number or unit. The descriptions assume no direction, word for word: Temperatura „Porównuje temperaturę ciała postaci z liczbą.”; Sytość „Porównuje sytość postaci z liczbą.”; Zdrowie „Porównuje zdrowie postaci z liczbą.”; Energia natury „Porównuje energię natury postaci z liczbą.”; Miejsce wyposażenia „Sprawdza, czy wybrane miejsce wyposażenia jest puste, czy zajęte.”; Zapas „Porównuje liczbę sztuk przedmiotu w plecaku z liczbą.”; Tu leży „Porównuje liczbę sztuk zasobu na kafelku postaci z liczbą.”; Czas palenia ogniska „Porównuje z liczbą, ile minut popali się jeszcze najbliższe ognisko.”; Ognisko tutaj „Sprawdza, czy ognisko stoi na kafelku postaci.”; Zdrowie przeciwnika „Porównuje w walce zdrowie stworzenia z liczbą.”; Czas do możliwej napaści „Porównuje z liczbą, za ile minut stworzenie będzie mogło napaść.”; Zawsze as today. The order in the groups stays. `itemAtLeast`, today's „Mam co najmniej”, keeps its label and its sentence until Slice 19 merges it into „Zapas”; `rule-sentence.ts` and `combat-line.ts` handle a condition with an item without naming that kind. The failing test written first is `tests/view/condition-lines.test.mjs`; in it and in `combat-line.test.mjs` `itemAtLeast` is written `itemBelow` with `opposite: true`. Left failing on old names: `tests/sim/condition-tree.test.mjs`, `tests/sim/joined-program.test.mjs`, `tests/sim/rule-signs.test.mjs`, `tests/sim/suppression-reasons.test.mjs` for Slice 15; `tests/sim/carried-programs.test.mjs` for Slice 11; `tests/view/condition-window.test.mjs`, `tests/view/chronicle.test.mjs` and `tests/view/discovery-band.test.mjs` for Slice 16; `tests/view/program-editor.test.mjs`, `tests/view/rule-editor.test.mjs`, `tests/view/gear-editor.test.mjs` and `tests/view/gear-rule-panel.test.mjs` for Slice 17; `tests/view/rule-pick-view.test.mjs`, `tests/view/rule-panel-descriptions.test.mjs`, `tests/view/tutorial-bracket.test.mjs`, `tests/view/archetype-band.test.mjs` and `tests/view/status-row.test.mjs` for Slice 18; `tests/sim/data.test.mjs` for Slice 21.
- **Change:** `src/browser/sim/data/conditions.ts` ·
  `src/browser/view/rule-sentence.ts` ·
  `src/browser/view/combat-line.ts` ·
  `src/browser/view/status-row.ts` ·
  `tests/view/condition-lines.test.mjs` ·
  `tests/view/combat-line.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:30-53` To do, point 1 ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:71-72` To do, point 10 ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/element-words.ts` ·
  `foundations/decisions.md:13775-13795` D-345 ·
  `foundations/decisions.md:9493-9508` D-487 ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the words of every condition at once, with a walk
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/view/condition-lines.test.mjs`, `tests/view/combat-line.test.mjs`, `tests/sim/descriptions.test.mjs`; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of a program with conditions of each group and of a discovery.
- **Depends on:** Slice 7 · Slice 8

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-345: `foundations/decisions.md:13750-13769`
- D-487: `foundations/decisions.md:9464-9480`

Ranges of code and test files may have moved by earlier slices: find the passage again by its name.

## Limits the person set for this session (they hold over the section's *Checks*)

- Before any tests or build, at least 5 GB of memory must be free.
- `tests/quality`, `npm ci` and larger batches of tests run always in the background through the shared queue: `python ../../heavy/heavy.py -- <command>`; tests run in 6 processes when at least 10 GB is free (`heavy.py --free 10 -- <command>`), otherwise in 2.
- Wait for a result with a loop that checks for it, not with a fixed sleep.
- The full gate is not run locally; CI on the pull request is enough. These limits do not hold back a walk through the running product that your section asks for.
- A browser: one at a time, at least 6 GB free, headless.
- `node_modules` of the worktree is installed.

## Working copies

"An agent of the cycle that makes a working copy to check something — a worktree of a commit, a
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
