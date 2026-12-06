# Handoff — executor of Slice 22 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 9c2dfee274ed6729e1b75b873f6edb4b46b0e252. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-22/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-22-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.

## Working copies (copied word for word)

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

## Your section of the plan (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

### Slice 22 — Tests of „Wyrzuć” in the rule panel

- **Goal:** `tests/view/rule-editor.test.mjs` (by search; the file is the one its ranges name) holds „Wyrzuć” as rows 15 to 17 of Foundation entries give it: its case of the six groups lists „Zbieranie” as „Zbierz”, „Obchód”, „Wyrzuć” (Choice C2: „„Wyrzuć” stands in the group Zbieranie, after „Obchód””), the cell with its icon and its time „1 min”, no price at its cell and the price of one piece of each target in the pick of its target (Choice C5: „„Wyrzuć” with an item as the target is priced by one piece of it, shown at its target, as „Zjedz””), and a rule „Wyrzuć — {rzecz}” with none of the thing in the backpack reading „brakuje 1 × {rzecz}” (Choice C3) in the row of the copy during a map run. Its quotations of D-290 and D-363 stay valid as the foundation step wrote them. Slice 4 made the product hold this, so the cases pass once written; a case that fails names a fault of Slice 4's code in the report.
- **Change:** `tests/view/rule-editor.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/sciany-drabiny/task.md:30-30` To do · Foundation entries, rows 15 to 17 · `foundations/decisions.md:10629-10669` D-290 · `foundations/decisions.md:10997-11015` D-363 · `foundations/invariants.md:1198-1207` document-test-memory-limit · `foundations/part_map.md:3-33` browser-view · `tests/view/rule-editor.test.mjs:1-80` · `tests/view/rule-editor.test.mjs:1695-1740`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/rule-editor.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 21c


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 30-30, To do

3. Nowa czynność „Wyrzuć — {rzecz}” (3.5 a): wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia — przy rzeczy trzymanej sztuka po sztuce tę, która pierwsza trafiła do plecaka (D-474), trwa 1 minutę gry, poza walką; sztuka przepada — nie zostaje na polu i nie trafia do skrzyni; czynności bez sztuki rzeczy w plecaku program nie wykonuje i przechodzi do następnej reguły. Gracz poznaje ją przy pierwszym pełnym plecaku — nowe zdarzenie odkrycia z testem (9.4 a).

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 15. D-380 — „Wyrzuć — {rzecz}” with no piece of the thing in the backpack reads „brakuje 1 × {rzecz}” (Choice C3) | decision (change) — the cycle's | *Questions carried to cycle*; Choice C3 | Slices 3, 4 |
| 16. D-290 — „Wyrzuć” stands in the group Zbieranie, after „Obchód” (Choice C2) | decision (change) — the cycle's | *Questions carried to cycle*; Choice C2 | Slices 3, 4, 22, 23 |
| 17. D-363 — „Wyrzuć” with an item as the target is an action whose price its target gives, one piece of it, as „Zjedz” (Choice C5) | decision (change) — the cycle's | Choice C5 | Slices 3, 4, 22 |

Where each row's entry stands:

- Foundation entries row 15 — D-380
- Foundation entries row 16 — D-290
- Foundation entries row 17 — D-363

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:10635-10676 D-290`
- `foundations/decisions.md:11004-11022 D-363`
- `foundations/invariants.md:1198-1207 document-test-memory-limit`
- `foundations/part_map.md:3-33 browser-view`
- `foundations/decisions.md:8952-8974 D-380`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
