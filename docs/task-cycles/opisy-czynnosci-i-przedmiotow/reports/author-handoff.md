# Handoff — the one author, the whole change

## Delegation and place

The person who requested this cycle has delegated intermediate choices to the orchestrator; never take an answer of the orchestrator for that person's approval. Work only in the task's worktree, `.runs/worktrees/opisy-czynnosci-i-przedmiotow` (branch `task/opisy-czynnosci-i-przedmiotow`, base `519f2329ba9f81877cf3705cfd01233a73f53ef9`), and run every command from its root. `.the-way` is initialised at the pinned commit `1c4e3df4f2b9d2e30ab8a93d5345ad27b0ef5178`; `node_modules` is installed. Do not `cd` to the main checkout `the repository's main checkout`.

## Stage, method and variant

Stage: the code, the foundation entries and the tests of the whole change, as the one author, without a plan. Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), variant "the whole change as the one author". Read that `SKILL.md` whole, and a file it names, one beside it included, only when the step or variant that names the file comes. Your boundary: you make the change, write the foundation entries the task carries (read `.the-way/task-cycle/skill/foundation_step.md` whole for that, and the `SKILL.md` of an element at the path that file gives when you write an entry of that element), commit, and return at your boundary with your report. You do not start review, the return step, the request or any gate. The return step comes later as a message that resumes you.

`cycle.md` and the other files of the cycle's record directory (`.runs/task-cycles/opisy-czynnosci-i-przedmiotow/`) — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them. This handoff names: `task.md` and your report path.

## Inputs

- The frozen task: `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/task.md` (read it whole; it is the task document of the author's backlog, frozen at the base above; its status is `ready for cycle`, its settlements were accepted 2026-12-08). It has no spec and no plan: step 4 of the cycle found no open design choice, so you are the one author.
- Answers of step 4 of the cycle:
  - Trust boundary: **yes**. The setting "Opisy" is read back from the browser's lasting storage, data from outside the code. The part map names `src/browser/view/judging-cache.ts` as a trust boundary of `browser-view`; the task's own text names it as the nearest pattern. The file you add that reads the stored setting is of that kind: write it so that a crafted stored value (not the two values you write, a very long string, a failing `getItem` or `setItem`, no storage at all, a blocked storage) gives the default and never throws, and add the file to the part map's trust-boundary list of `browser-view` through `the-way-update-part-map`. Every code review of the cycle is told so.
  - Irreversible operation: **no**.
  - Open design choice: **none**. The four *Questions carried to cycle* of the task are yours: they are choices of how to make what the task, its answers 1–8 and the styleguide settle. Decide each by the styleguide's rules, and name each in your report (the choice, the rule it follows, the way you did not take) so that the orchestrator enters it in the questions table. A choice that no rule of the styleguide, decision or task settles and that the foundation would need as an entry is an open design choice: return `returned` with no code (`make-change` says how).
- The gate: the final gate of this repository is CI on the request. Run no full `npm test` and no run of the whole gate. Run the focused checks of your own work (the tests you write and the ones your change touches: `node --test tests/view/*.test.mjs tests/sim/*.test.mjs tests/balance/*.test.mjs` takes about 90 seconds; `npm run typecheck`; `npm run build`; ESLint and Prettier on the changed files; `node tests/quality/eslint-size-rules.mjs`; the invariant tests of the design tokens and of the kitchen-sink build named in the part map when you touch a stylesheet or the kitchen-sink page; `python -B .the-way/elements/common/foundation_check.py` and `python -B .the-way/instruction-files/check_instructions.py` after writing foundation entries or guidelines). Report each with its command and exit code.

## What the change is (words of the task, copied)

The task document is the source; its sections *To do* 1–5, *Acceptance criteria*, *Questions to settle* 1–8, *Settlements to record* rows 1–5 and *Out of scope* bind. Do not widen it. In short: a `description` word in the data row of every action, item, campfire, creature and condition (a resource's description in its row of `src/browser/sim/data/resources.ts`, read by `wordsOf` in `items.ts`), a test that stops the tests when one is missing or empty after trimming; the screen Wiedza shows the description under the name of every discovered action, item, campfire and creature and, under an item's and the campfire's description, an origin line computed from the data (gathered by "Zbierz" from the tiles of maps; made by "Wytwórz" with the pieces from the recipe; a creature's loot from a beaten attack; the campfire by "Wytwórz — ognisko" with its cost; naming undiscovered things too, as D-328 does) and the base values the data hold for that thing and the player feels (the task's *To do* 3a gives the wording and the source); the window of a rule and of a rule group get a switch "Opisy" (one setting for both windows, on by default, remembered by the browser across reloads, the same on the computer and on the phone layout) that puts the description of the data under the name in each cell of the pick of an action, a condition and an item; the styleguide gets the rule texts the task's *To do* 5 names.

Hold the acceptance criteria: a hand-written description gives no number or origin that other fields of the data hold; on the phone layout the player reads the description in the window of the rule before picking, with no hover and no change of the rule.

## Reading the author selects for you

Foundation entries (read by their identifiers through `.the-way/elements/common/decision_index.py`, `python -B .the-way/elements/common/decision_index.py --output .runs/author/index.md --decision <id> ... --part browser-view --part simulation`, with `--section` for the topics below; read whole each entry the work changes or goes against, as `.the-way/elements/common/way_of_working.md` "Reading the foundation" gives):

- Decisions in play of the task, read whole: D-416, D-18, D-306, D-288, D-289, D-293, D-363, D-328, D-44, D-396, D-444, D-121; and D-131 (a change of the copy in a streak resets it, which is why the description is read before picking).
- Sections of the decision log to run through: "Discovery and the Understanding", "Rule panel and the signs of a rule", "Program editor", "Look of the browser view: styleguide, controls, pictures and fonts", "Browser view: screens, navigation and their code", "Judging a program" (what the view remembers in lasting storage), "Gathering, campfire and backpack", "Catalog of items", "Items kept piece by piece", "Combat" (creatures and loot), "Code rules, exemplars and static checks", "Testing discipline".
- Invariants, each whole: `content-identifiers` (no file of `src/browser/` outside `src/browser/sim/data/` writes the name of a map, resource, item or archetype), `browser-view-framework`, `browser-view-token-values`, `browser-view-focus-outline`, `design-token-contrast`, `design-token-sources`, `application-build-kitchen-sink`, `node-test-selection`, `focused-test-execution`, `eslint-source-rules`, `prettier-source-format`.
- Part map: the entries `browser-view` and `simulation` of `foundations/part_map.md`. Glossary: the terms Understanding, program rule, rule group, streak, beaten attack, completion, and any word your texts add.

Guidelines, each whole: `guidelines/coding.md` (with its index of kinds), `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-simulation-module.md` (only if you add a module of the simulation outside the data files), `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`, and `src/browser/AGENTS.md`. `guidelines/coding-saved-game.md` is not selected: the setting is no part of the saved game; if you find it must be, say so in your report as a reach.

Other places the task's own context names: the code files `src/browser/sim/data/{actions,items,creatures,conditions,campfire,resources,skills}.ts`, `src/browser/view/knowledge-lines.ts`, `src/browser/view/knowledge-screen.tsx`, `src/browser/knowledge-screen.css`, `src/browser/view/rule-panel.tsx`, `src/browser/view/controls/react-pick-cell.tsx`, `src/browser/view/judging-cache.ts` (the nearest pattern of a stored value), `tests/view/rule-editor.test.mjs`, `tests/view/item-verb-panel.test.mjs`, `tests/view/gear-rule-panel.test.mjs` (their `nameOf` strips `.pick-cell-reason` only, so a description in a cell changes what they compare; the choice between the accessible name and `aria-describedby` is yours), the kitchen-sink page `src/browser/kitchen-sink/` (the page of all states of shared controls: the switch is a new control or a new state of one), and `foundations/decisions.md` (D-416 and D-444 each get the sentence the settlements 1 and 5 name; settlements 2, 3 and 4 become decisions through `the-way-record-decision`).

For a user interface change read the order of work the styleguide gives as an example, and check each state you change in the running game: `.claude/skills/loop2-play/SKILL.md` says how to run the game and operate it in a real browser at the computer layout and at the phone layout with touch. `.the-way/task-cycle/change/ui_check.md` gives where a screenshot shown to the human goes; none is kept in the record.

## Foundation entries the task carries

Settlements to record (task section of that name): row 1 — a sentence of D-416; row 2 — a decision (the "Opisy" switch); row 3 — a decision (origin computed from data, description one short sentence without numbers and origin the data hold elsewhere); row 4 — a sentence of the decision of row 3; row 5 — a sentence of D-444. Also the part map: the entry `browser-view` gets the new setting in the list of what it keeps in lasting storage, and the new file in its trust-boundary list. Write them as `.the-way/task-cycle/skill/foundation_step.md` gives: the decisions by `.the-way/elements/decisions/skill/SKILL.md`, the part map by `.the-way/elements/part-map/skill/SKILL.md` (and the other elements' `SKILL.md` where your change needs them), each read whole when you write an entry of that element, never from memory, and withdraw no entry the task does not name. The styleguide edits (task *To do* 5) are a change of `guidelines/styleguide-browser-view.md`: read the method of `.the-way/product-guidelines/styleguide/` (its `SKILL.md`, whole) before editing that file and name in your report which route you took.

## Working copies (first paragraph of the cycle's rule, word for word)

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

Your directory for working copies: `.runs/author/` (your index of decisions and probes go there). Task-cycle files you write: `reports/` of `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/` only, as your report and the files it keeps.

## Report

Write your full report to `.runs/task-cycles/opisy-czynnosci-i-przedmiotow/reports/author-report.md` as the method gives it. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): a write of a file named so is the case a note of Claude Code's refusal of such names leaves open; where the harness refuses the write all the same, return the report whole as your answer. Its first line is yours; it holds your own-work check, the checks with command and exit code, the choices you made (the four carried questions first), the reaches beyond this handoff, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`), **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), **Other places that state what changed**, and the working copies line. Return your status, your commits, a one-line check result naming what failed or did not run, and the report's path.
