# Handoff — executor of Slice 10 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 4c099b1a4da6565229d208e52ffab8330e0fb0b7. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-10/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-10-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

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

### Slice 10 — Hand-built gears of the tests of the simulation and the instrument take the ninth slot, second part

- **Goal:** As Slice 9, for the files of *Change*: every gear and gear of pieces a test writes out by hand holds the slot `back` (`back: null`, after the pockets), every comment that counts the slots counts nine, and nothing else changes; a case that fails for another reason is named in the report, not changed.
  Also, since slices 4 and 6: the made-up map runs of `tests/sim/actions.test.mjs` (the case "„Napraw” enters the Understanding with its tree…", about line 930), `tests/sim/fox.test.mjs` and `tests/sim/tree-entry.test.mjs`, which hold only the fields the revealing events read, lack the character's gear that the reading of a full backpack now takes (D-64, D-121): each gains an empty gear of the data (`newGear()` of the simulation, or the nine slots empty); no expectation, case name or `decision:` line changes.
- **Change:** `tests/sim/sense-renew.test.mjs` · `tests/sim/skills.test.mjs` · `tests/sim/team.test.mjs` · `tests/sim/weapon-wear-runs.test.mjs` · `tests/sim/weapon-wear.test.mjs` · `tests/balance/gear.test.mjs` · `tests/balance/loop.test.mjs` · `tests/sim/actions.test.mjs` · `tests/sim/fox.test.mjs` · `tests/sim/tree-entry.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · Foundation entries, row 8 · `src/browser/sim/data/gear.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/sense-renew.test.mjs` · `npm test -- tests/sim/skills.test.mjs` · `npm test -- tests/sim/team.test.mjs` · `npm test -- tests/sim/weapon-wear-runs.test.mjs` · `npm test -- tests/sim/weapon-wear.test.mjs` · `npm test -- tests/balance/gear.test.mjs` · `npm test -- tests/balance/loop.test.mjs` · `rg -U "eight\s+slots" tests/sim/sense-renew.test.mjs tests/sim/skills.test.mjs tests/sim/team.test.mjs tests/sim/weapon-wear-runs.test.mjs tests/sim/weapon-wear.test.mjs tests/balance/gear.test.mjs tests/balance/loop.test.mjs` finding nothing · `npm test -- tests/sim/actions.test.mjs` · `npm test -- tests/sim/fox.test.mjs` · `npm test -- tests/sim/tree-entry.test.mjs`
- **Depends on:** Slice 9

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Wyposażenie ma dziewiąte miejsce „Plecy”, na przedmiot, który zwiększa pojemność plecaka. — entry: D-456


## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 8. D-456 — a ninth slot „Plecy”, one, of a place of its own, which only the item of row 6 of Settlements fits | decision (change) | Settlements row 3 | Slices 5, 6, 7, 18, 19, 20 |

Where each row's entry stands:

- Foundation entries row 8 — D-456

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:13677-13697 D-456`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
