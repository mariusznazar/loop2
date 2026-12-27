You are an agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; nothing here is the human's approval.

- Worktree (work from its root): `the worktree`
- You are the executor of one planned slice. Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Boundary: slice 12 only; commit your work (by path, message in English, Conventional Commits with an emoji as the repository's log shows), leave a clean worktree, do not push.
- Frozen task: `.runs/task-cycles/brakujace-warunki-regul/task.md` (read the passages your *Read* names).
- Report path: `.runs/task-cycles/brakujace-warunki-regul/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- Your directory for working copies: `.runs/executor-12/`.
- `cycle.md`, `plan.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read, save those named here.
- Answers of step 4: trust boundary — data from files and the network in the simulation (`saved-game.ts`, `carried-*.ts`, `program-check.ts`, `document-checks.ts`); no operation that cannot be undone.

## Your section of the plan, word for word

### Slice 12 — the mark „!” knows every condition and its opposite

- **Goal:** A rule whose conditions, with those of its group, hold a condition and its opposite that no value fulfils together gets the mark, with a sentence that says so. A condition's opposite is the same kind with the key `opposite: true`, which Slice 7 gave every kind but `always`. Two conditions of one kind and one target contradict where one is below a and the other at least b with b not below a; without a number they contradict where they are the two directions, of one place for `emptyPlace`. `itemAtLeast`, which Slice 19 removes, counts as the opposite of `itemBelow` until then. Covering by a „Wędruj” above and a threshold of stock read directions too: an opposite with a lower or equal number holds whenever one with a higher does, and `itemBelow` with `opposite` asks for pieces as `itemAtLeast` does. Where something is uncertain there is no mark, as today. The save keeps only the kind of a mark, so its shape does not change. Sentences, each after „Ta reguła nigdy nie ruszy.”: „Zdrowie nie może być naraz poniżej 30 i co najmniej 50.” and so for Temperatura, Sytość, Energia natury, Zdrowie przeciwnika, Czas palenia ogniska and Czas do możliwej napaści; „Zapas patyków nie może być naraz poniżej 3 i co najmniej 5.” as today; „Patyk: na kafelku postaci nie może leżeć naraz mniej niż 1 szt. i co najmniej 3 szt.” (the resource's name first, as written in the data, also after „W warunku jej grupy ”); „Wolnych miejsc w plecaku nie może być naraz poniżej 1 i co najmniej 3.”, for the condition `backpackRoomBelow` that Slice 10 added; „Kieszeń nie może być naraz pusta i zajęta.” with „pusty i zajęty” for Tułów and „nie mogą być naraz puste i zajęte” for Nogi and Plecy; „Ognisko nie może naraz tutaj być i nie być.” Both in the group's condition: „W warunku jej grupy ” and the same sentence with a small letter. One in each: for stock today's two sentences; for every other, „Jej grupa działa przy warunku „Zdrowie poniżej 30 pkt”, a reguła przy warunku „Zdrowie co najmniej 50 pkt”.”, each quoted by `conditionSentence`. The code that chooses the words has a default for a kind with a number, so a later kind compiles. The failing test written first is `tests/sim/condition-contradictions.test.mjs`. `tests/sim/rule-conditions.test.mjs` and `tests/sim/rule-faults.test.mjs`, which state today's shape of a contradiction, are left failing for Slice 14. Also these comments, which still use old names of conditions (find them by the name), take the new names: in `rule-faults.ts` (about lines 66, 112, 301). In `rule-conditions.ts`, `fulfillable` and `implies` read today `kind` and `value` only: they read `opposite` too, so that „co najmniej 0” of a count is a condition every value fulfils and gets no mark.
- **Change:** `src/browser/sim/rule-conditions.ts` ·
  `src/browser/sim/rule-faults.ts` ·
  `src/browser/view/rule-fault-words.ts` ·
  `tests/sim/condition-contradictions.test.mjs` ·
  `tests/view/rule-fault-words.test.mjs`
- **Read:** `.runs/task-cycles/brakujace-warunki-regul/task.md:63-66` To do, point 7 ·
  `guidelines/coding.md` ·
  `guidelines/coding-browser-module.md` ·
  `guidelines/styleguide-browser-view.md` ·
  `src/browser/AGENTS.md` ·
  `guidelines/coding-simulation-module.md` ·
  `guidelines/testing.md` ·
  `foundations/decisions.md:11526-11593` D-305 ·
  `.claude/skills/loop2-play/SKILL.md:31-69` Start the game ·
  `.claude/skills/loop2-play/SKILL.md:70-115` Operate the game with Playwright CLI ·
  `.claude/skills/loop2-play/SKILL.md:116-256` Check the phone layout ·
  `.claude/skills/loop2-play/SKILL.md:391-465` Compose a game state ·
  `.claude/skills/loop2-play/SKILL.md:756-782` End the check
- **Model:** same — the logic of three reasons over two directions
- **Risk:** none
- **Checks:** `python ../../heavy/heavy.py -- npm run typecheck`; each alone through the shared queue, which waits for 5 GB of free memory, `python ../../heavy/heavy.py -- npm test -- <file>` with `tests/sim/condition-contradictions.test.mjs`, `tests/view/rule-fault-words.test.mjs`, `tests/view/rule-fault.test.mjs`, `tests/view/rule-fault-both.test.mjs`, `tests/sim/fault-marks.test.mjs`, `tests/sim/fault-marks-kept.test.mjs`; the walk of the change in one headless browser with at least 6 GB free, on the computer layout at 1280 × 720 and on the phone layout at 360 px wide with touch, of the marks of a rule with such a pair and of a rule and its group.
- **Depends on:** Slice 9 · Slice 10

## Current ranges of the decisions of *Read* (where they differ from the section's, these hold)

- D-305: `foundations/decisions.md:11495-11567`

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
