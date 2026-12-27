You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You review one planned slice that another agent made. Method: `.the-way/task-cycle/review/SKILL.md` — read it whole, a file it names only when its step comes. You are read-only on the product.
- Range to review: `f7f3a73d..73e3caa5`, slice 10.
- Author reports: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-10-report.md`.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md`.
- Trust boundary: yes — check crafted input from files and the network at the boundary the range touches. No operation that cannot be undone.
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/review-slice-10-report.md`, its first line `PASS <sha>` or `FAIL <sha>`. The report file is the input of the cycle's scripts, so write it as a file.
- Your directory for working copies: `.runs/review-slice-10/`.
- `cycle.md`, `plan.md` and the other files of the record directory are not yours to read, save those named here.

## The slice's section of the plan, word for word

### Slice 10 — the condition „Wolne miejsca w plecaku”

- **Goal:** The closed list holds a new kind `backpackRoomBelow`, „Wolne miejsca w plecaku”, in the group Plecak right after „Zapas”, with no target and no unit: it reads `backpackRoom` of `character.ts`, how many more pieces the backpack takes with the item worn on the back, never below 0, in both directions, „poniżej” being today's and „co najmniej” the one the key `opposite: true` stands for, both words in the field `directions` of its data. Its number runs from 0 to 50 in steps of 1 and starts at 1. Its description is, word for word, „Porównuje liczbę wolnych miejsc w plecaku z liczbą. Poniżej 1: plecak jest pełny.” It is revealed by the event `backpackFull`, as „Wyrzuć” is. The program check admits it in both directions, and `rule-conditions.ts` reads 0 as its lowest value, as of the other counts, so „poniżej 0” is a condition no value fulfils. The version of the save stays 34, raised by Slice 8, and no save of it stands outside this change. The register of `former-names.test.mjs` and the closed list of `program-closed-lists.test.mjs` name the new kind. The editor makes the condition from the data since Slice 1. The failing test written first is `tests/sim/free-places.test.mjs`: the condition at, below and above the number, with and without a hide carrier on the back, with a backpack over its height, what the check refuses, and the first full backpack bringing it with „Wyrzuć”. `tests/sim/discovery.test.mjs` and `tests/sim/data.test.mjs` may fail on the new kind and are left for Slice 21, `tests/sim/rule-pick-data.test.mjs` for Slice 20, `tests/view/program-editor.test.mjs` for Slice 19 and `tests/view/rule-pick-view.test.mjs` for Slice 19. Also these comments, which still use old names of conditions (find them by the name), take the new names: in `types.ts` at `Condition` (about lines 52-54), `rule-conditions.ts` (about line 38), `program-check.ts` (about line 113).
- **Change:** `src/browser/sim/types.ts` ·
  `src/browser/sim/data/conditions.ts` ·
  `src/browser/sim/program.ts` ·
  `src/browser/sim/program-check.ts` ·
  `src/browser/sim/rule-conditions.ts` ·
  `tests/sim/free-places.test.mjs` ·
  `tests/sim/former-names.test.mjs` ·
  `tests/sim/program-closed-lists.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:42-42` To do, point 1, Wolne miejsca w plecaku ·
  `.runs/task-cycles/brakujace-warunki-regul/task.md:60-60` To do, point 4 ·
  `guidelines/coding.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` ·
  `src/browser/sim/character.ts:55-75` backpackRoom ·
  `foundations/decisions.md:7420-7447` D-64 ·
  `foundations/decisions.md:9899-9928` D-376 ·
  `foundations/decisions.md:9144-9215` D-121 ·
  `foundations/decisions.md:9493-9508` D-487 ·
  `foundations/invariants.md:236-245` content-identifiers ·
  `foundations/invariants.md:1437-1445` former-identifiers ·
  `foundations/invariants.md:363-372` program-closed-lists ·
  `foundations/invariants.md:226-234` simulation-inputs ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the orchestrator's mark: the reading stands near the limit of the size or the slice rewrites tests or quotations whose checks must not get weaker
- **Risk:** trust boundary — `src/browser/sim/program-check.ts`
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/free-places.test.mjs`, `tests/sim/former-names.test.mjs`, `tests/sim/program-closed-lists.test.mjs`, `tests/sim/descriptions.test.mjs`, `tests/sim/simulation-inputs.test.mjs`; `python ../../heavy/heavy.py -- npm test -- tests/quality/test_function_and_file_size.py` in the background, its result awaited with a loop that checks for it; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the condition in the pick and in a line of the program.
- **Depends on:** Slice 1 · Slice 9

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-64: `foundations/decisions.md:7423-7451`
- D-376: `foundations/decisions.md:9870-9897`
- D-121: `foundations/decisions.md:9129-9198`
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

## Later slices

The plan gives to Slice 12 the reading of `opposite` by `fulfillable` and `implies` of `rule-conditions.ts` with the mark „!”; to Slice 25 the missing kind in the list of `condition-direction-check.test.mjs`.
