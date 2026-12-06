# Handoff — executor of Slice 24 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 4350b4c5904243dffa209c6a1a98e7a9446fd27d. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-24/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-24-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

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

### Slice 24 — A test of the scene at the end of „Wyrzuć”

- **Goal:** `tests/view/scene-picture.test.mjs` (by search) holds, failing until Slice 25: a reading in which a gathering and „Wyrzuć — {rzecz}” both end starts no effect of the end of the gathering, as a reading in which another action that takes pieces out of the backpack ends does not (D-367), and „Wyrzuć — {rzecz}” leads the mage nowhere, so it stays where it stands, with no walk (D-318 as row 28 of Foundation entries changes it; Choice C28: „„Wyrzuć — {rzecz}” leads the mage nowhere: it stays where it stands, as with „Zjedz” and „Wytwórz” with an item as the target”), the case carrying a line `decision:` that quotes the sentence the foundation step added to D-318. The first case fails until Slice 25; the second may pass at once, the scene's default for an action it does not place being to stay — the report says which. This slice leaves `tests/view/scene-picture.test.mjs` failing; Slice 25 makes it pass.
- **Change:** `tests/view/scene-picture.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · Foundation entries, rows 12 and 28 · `foundations/decisions.md:13247-13259` D-367 · `foundations/decisions.md:12976-13026` D-318 · `foundations/invariants.md:1198-1207` document-test-memory-limit · `foundations/part_map.md:3-33` browser-view · `src/browser/view/scene-picture.ts:570-600` · `tests/view/scene-picture.test.mjs:1-80`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/scene-picture.test.mjs`, written first and failing for „Wyrzuć” alone · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 23

Rows of the task's *Settlements to record* that the section above names:
- row 7 — „Wyrzuć — {rzecz}” wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia, w 1 minutę gry, a sztuka przepada — nie zostaje na polu i nie trafia do skrzyni. — entry: D-484


## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 12. (new) What does „Wyrzuć — {rzecz}” do? — one piece of the thing out of the backpack, never out of the gear, in 1 game minute, outside combat; the piece is lost, left on no tile and put into no chest; a program passes over the rule where the backpack holds no piece of the thing | decision | Settlements row 7; To do 3 | Slices 3, 4 |
| 28. D-318 — „Wyrzuć — {rzecz}” leads the mage nowhere: it stays where it stands (Choice C28), added as a sentence of its own so that the quoted list stays word for word (Choice C23); *Verification* gains the case Slice 24 writes | decision (change) — the cycle's | To do 3 (what the new action makes of D-318); Choice C28 | Slices 24, 25 |

Where each row's entry stands:

- Foundation entries row 12 — D-484
- Foundation entries row 28 — D-318

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:13254-13266 D-367`
- `foundations/decisions.md:12983-13033 D-318`
- `foundations/invariants.md:1198-1207 document-test-memory-limit`
- `foundations/part_map.md:3-33 browser-view`
- `foundations/decisions.md:7097-7111 D-484`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
