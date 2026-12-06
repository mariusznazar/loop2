# Handoff — executor of Slice 7 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base d162ce5693b387d60c3093d62f7ce86f3f341724. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: trust boundary — `src/browser/sim/saved-game.ts`
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-7/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-7-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
- Do not run every test file of a directory one by one either: that is a stage of the gate, which the orchestrator holds back; run the tests your *Checks* name and those your change plausibly reaches.
- A guideline file your *Read* names is read whole, in parts where it is over a read's cap.
- Your report holds these sections by these names: **Own-work check** (a section of its own, made as section 3 of `change/SKILL.md` gives, before you return; a report without it comes back to you), **Other places that state what changed**, **Unread material**, **Searches not found or unclear** (each `none` where nothing), and each check with its command and exit code.
- `foundation_check.py` quotations left to slices: D-456 to Slices 5 and 7; D-64 and D-187 to Slice 5; D-188 to Slices 5, 21b, 21c and 28; D-439 to Slices 5 and 8; D-468 to Slice 11; D-438 to Slice 13. The listed line of `trip-transfer` is no error.
- Slice 6 and its fix (reports `.runs/task-cycles/sciany-drabiny/reports/executor-6-report.md` and `review-6-report.md`, which you may read): the load's height checks and the refusals at the slot „Plecy” are held by no kept test yet; its probe `reports/executor-6-probe-load.mjs` builds such states. A Minor finding of its review (the load checks a combat result's backpack against the run's height, not the result's own gear) is not yours to fix; it goes to the review of the whole change.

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

### Slice 7 — The saved game of version 19

- **Goal:** The saved game holds what Slices 4 and 6 added and is read strictly at the trust boundary, as `guidelines/coding-saved-game.md` gives: `SAVED_GAME_VERSION` in `src/browser/sim/saved-game.ts` rises to 19 — the gear's ninth slot `back`, the item `hideCarrier` among the items of the backpack and the chest, and the ordinary action `drop` among the keys of the minutes of the record of a manual map run (Choice C25: „one rise of the version, to 19, for the slot, the item and the action”). `tests/sim/saved-game.test.mjs` (by search; the file is the one its ranges name) starts from failing cases and ends with: the document of version 18 kept and refused as version in a case „the document of version 18 is refused as version, whatever its game holds”; the document of version 19 holding „nosidło ze skóry” on „Plecy” of a character and of its map run, a backpack above 15 pieces at that character's run, and minutes of „Wyrzuć” in the record, loading whole into the state it describes; crafted documents refused whole as `shape` — the item of „Plecy” in another slot, another item on „Plecy”, a run's backpack above its height; its quotation of D-456 „The gear has eight slots…” brought to the words of row 8 of Foundation entries; the case of no value at any place throwing reaching the new slot. In `guidelines/testing.md`, the row of `src/browser/sim/saved-game.ts` of the table of trust boundaries says „od wersji 19 także przypadek „the document of version 18 is refused as version, whatever its game holds”” after the case of version 17, and names the crafted cases of the slot „Plecy” by their names in the test; the row of `src/browser/sim/previous-programs.ts` says „po dokumencie każdej wersji od 1 do 19, a 19 jest bieżącą”. `src/browser/sim/previous-programs.ts` is not changed: it reads up to `SAVED_GAME_VERSION`. This slice leaves failing the tests that pin version 18 — `tests/sim/saved-game-pieces.test.mjs`, `tests/sim/saved-game-spells.test.mjs`, `tests/sim/pieces-run.test.mjs`, `tests/sim/pieces-transfer.test.mjs` and `tests/sim/previous-programs.test.mjs` — which Slice 8 makes pass.
- **Change:** `src/browser/sim/saved-game.ts` · `tests/sim/saved-game.test.mjs` · `guidelines/testing.md`
- **Read:** `guidelines/coding.md` · `guidelines/coding-saved-game.md` · `guidelines/testing.md` · Foundation entries, rows 8, 12 and 24 · `foundations/decisions.md:3929-3981` D-206 · `foundations/decisions.md:4288-4306` D-386 · `foundations/decisions.md:699-743` D-213 · `foundations/decisions.md:13673-13693` D-456 · `foundations/decisions.md:6891-6915` D-64 · `foundations/invariants.md:1048-1057` save-version · `foundations/invariants.md:1378-1387` previous-save-programs-reader · `foundations/part_map.md:34-66` simulation · `tests/sim/saved-game.test.mjs:1-140` · `tests/sim/saved-game.test.mjs:1030-1060` · `tests/sim/saved-game.test.mjs:1505-1530` · `tests/sim/saved-game.test.mjs:4990-5020`
- **Model:** same — the strict load of a trust boundary, where a missed refusal is a hole
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/saved-game.test.mjs` (written first, failing) · `npm test -- tests/sim/saved-game-suppression.test.mjs` · `npm test -- tests/invariants/test_simulation_type_check.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 6

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Wyposażenie ma dziewiąte miejsce „Plecy”, na przedmiot, który zwiększa pojemność plecaka. — entry: D-456
- row 7 — „Wyrzuć — {rzecz}” wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia, w 1 minutę gry, a sztuka przepada — nie zostaje na polu i nie trafia do skrzyni. — entry: D-484
- row 8 — Przedmiot na „Plecy” podnosi pojemność o 5 sztuk i powstaje z 2 skór wilka i 1 sznura w 20 minut; 5 to punkt startowy strojony pomiarem Zbocza. — entry: data: `src/browser/sim/data/items.ts`, no entry


## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 8. D-456 — a ninth slot „Plecy”, one, of a place of its own, which only the item of row 6 of Settlements fits | decision (change) | Settlements row 3 | Slices 5, 6, 7, 18, 19, 20 |
| 12. (new) What does „Wyrzuć — {rzecz}” do? — one piece of the thing out of the backpack, never out of the gear, in 1 game minute, outside combat; the piece is lost, left on no tile and put into no chest; a program passes over the rule where the backpack holds no piece of the thing | decision | Settlements row 7; To do 3 | Slices 3, 4 |
| 24. Settlements row 8 — the item of „Plecy” in `src/browser/sim/data/items.ts`, +5 a starting point | data | Settlements row 8 | Slices 6, 15 |

Where each row's entry stands:

- Foundation entries row 8 — D-456
- Foundation entries row 12 — D-484
- Foundation entries row 24 — data, no entry

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:3929-3981 D-206`
- `foundations/decisions.md:4288-4306 D-386`
- `foundations/decisions.md:699-743 D-213`
- `foundations/decisions.md:13677-13697 D-456`
- `foundations/decisions.md:6891-6915 D-64`
- `foundations/invariants.md:1048-1057 save-version`
- `foundations/invariants.md:1378-1387 previous-save-programs-reader`
- `foundations/part_map.md:34-66 simulation`
- `foundations/decisions.md:7094-7108 D-484`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
