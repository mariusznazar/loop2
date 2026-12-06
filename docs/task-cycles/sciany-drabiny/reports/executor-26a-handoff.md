# Handoff — executor of Slice 26a (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 94726278390bcf3bb19f722e7bf0f01a0eaa1a2a. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-26a/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-26a-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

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

### Slice 26a — Tests of the catalog of the screen Mapy with the three walls

- **Goal:** `tests/view/map-catalog.test.mjs` (by search; the file is the one its ranges name) holds the catalog of the screen Mapy with the data that Slices 13 to 17 left: the counts of the regions as the data rows now give them („Las · {m} z 10”, „Pustkowie · {m} z 3”, „Zbocze · {m} z 2”), the walls in their regions in the order of the data (D-466, row 5 of Foundation entries), and the bear's record, where the file holds it, in the words the bear's health in `src/browser/sim/data/creatures.ts` gives; each changed expectation names its source, the data rows and D-466; nothing else changes.
- **Change:** `tests/view/map-catalog.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · Foundation entries, rows 5 and 26 · `foundations/decisions.md:6362-6376` D-466 · `foundations/decisions.md:11049-11080` D-325 · `foundations/part_map.md:3-33` browser-view · `src/browser/sim/data/creatures.ts` · `tests/view/map-catalog.test.mjs:1-60` · `tests/view/map-catalog.test.mjs:100-140` · `tests/view/map-catalog.test.mjs:235-295` · `tests/view/map-catalog.test.mjs:615-640`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/map-catalog.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 17

Rows of the task's *Settlements to record* that the section above names:
- row 5 — Przedmiot na „Plecy” się nie zużywa, a jego premia jest stała, bez losowania. — entry: D-481
- row 10 — Las — matecznik ma pułap wejścia 0, wpuszcza wyposażenie, a jego niedźwiedź jest słabszy niż w starej grze (start 70 zdrowia i cios 12, strojony pomiarem); ten sam niedźwiedź stoi na ścianie o Podmuch. — entry: data: `src/browser/sim/data/maps.ts` and `creatures.ts`, no entry


## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 5. D-466 — *Verification*: the maps of the data in their order with the three walls in their places (… Las — głębiej IV, Las — wyręb, Pustkowie, Pustkowie — legowisko, Zbocze, Zbocze — grań, Las — matecznik, Las — jar, Martwa strefa); the binding sentences unchanged | decision (change of *Verification*) | To do 4; question 9.1; *Decisions in play* D-466 | Slice 13 |
| 26. Settlements row 10 — Las — matecznik with entry cap 0 and gear let in, the bear weaker than in the old game (start 70 health, strike 12, tuned), the same bear on Pustkowie — legowisko | data | Settlements row 10 | Slices 13, 14, 16 |

Where each row's entry stands:

- Foundation entries row 5 — D-466
- Foundation entries row 26 — data, no entry

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:6362-6376 D-466`
- `foundations/decisions.md:11056-11087 D-325`
- `foundations/part_map.md:3-33 browser-view`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
