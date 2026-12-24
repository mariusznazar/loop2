# Handoff — executor of slice 2

You are the executor of one slice of a the-way task cycle. The person who requested the cycle delegated intermediate choices to the orchestrator; your questions go to the orchestrator.

- Worktree (work from its root, run nothing elsewhere): `the task worktree`, branch `task/zaklinanie`. Base of the slice: `18d73549b3440b8e70ed81850decc08d0e0a2e31`. Commit your work, `git add` by path only, commit messages in English in the form of `git log --oneline`. Do not push.
- Method: `.the-way/task-cycle/change/SKILL.md`, your variant: "a slice, or the retry of a slice". Read it whole, and a file it names only when its step comes.
- Frozen task: `.runs/task-cycles/zaklinanie/task.md`; plan: `.runs/task-cycles/zaklinanie/plan.md` (read only what *Read* below names). No spec.
- The foundation entries of the plan are already written (commits 2f55a42f and 7e6e02e3); you write none, save what your *Goal* names. Where your test holds the sentence of an entry that says no test holds yet, leave the entry as it is and say so in your report.
- Report: `.runs/task-cycles/zaklinanie/reports/executor-2-report.md`. That file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it, with every section your method gives. Return to me only status, commits, a one-line check result and the report's path.
- Your directory for working copies: `.runs/executor-2/`. Other files of the record directory are not yours to read.
- Answers of the two questions at start: trust boundary yes (saved-game readers and `assets/icons/`: check crafted input where your slice touches them); irreversible operation no.

## Limits of this computer (the human's, and the day advisor's)

- Before any test or build at least 5 GB of memory must be free. Tests run with at most 2 processes at once. Never run `npm test` whole: the full gate runs in CI only.
- Heavy commands (typecheck, build, `tests/quality`, larger batches of test files, `npm ci`) go through the shared queue, in the background: `python .runs/heavy/heavy.py -- <command>`. It waits for its turn and for 5 GB free and returns the command's exit code. A single test file (`npm test -- <one file>`) and a browser do not go through it: run them directly.
- The report has, among the sections of the method, **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear**.
- One browser at a time, headless, with at least 6 GB free. A walk of your *Goal* runs the product as `.the-way/task-cycle/change/walkthrough.md` gives.
- Where a check could not run for memory, say so in the report; it is unchecked, never passed.

## Your slice (copied word for word from the plan)

### Slice 2 — a piece of an item carries an enchantment, through a map run, a save and a carrying

- **Goal:** A `Piece` can carry an optional field `enchantment` with two keys: `kind` — `flame`, `ember`, `frost` or `warmth` — and `value`, a whole number from 1: for `flame` the damage taken off the creature's nearest blow, for `ember` the damage of the burn a turn, for `frost` the turns of the slowing, for `warmth` the minutes of a map run it lasts. An absent field is a piece with no enchantment, as `madeHere` is optional (Choices: „The enchantment is an optional key of the piece”). The new data file `src/browser/sim/data/enchanting.ts` holds the powers by these identifiers with their base numbers — flame 4, ember 5 damage a turn with 4 turns, frost 1 turn, warmth 60 minutes with 0.1 °C a minute — and the kind of thing each goes into: the first three a weapon kept piece by piece that is no counted one (club, stone knife, spear, fang knife), warmth a piece of clothing. It imports nothing of `src/browser/sim/data/skills.ts`, which will include it in slice 7. `copyPiece` copies the enchantment too, so no two pieces share the object, and `samePiece` compares it. The strict load reads the key wherever it reads a piece — chest, gear of the team, backpack and gear of a map run, result of a fight — and refuses an unknown kind, a missing or foreign key, a value that is no whole number from 1, and a power on a thing it does not go into; `piece` in `src/browser/sim/saved-game.ts` is the one place. The reader of older saves keeps it: `carriedPiece` in `src/browser/sim/carried-team.ts` passes the field on, a piece without it is unenchanted, and a wrong enchantment loses that one piece, as a wrong number does, while the character stays. The full document of the current version gains an enchanted piece in the chest, in the gear of a character and in a map run, without raising the version again: slice 1 raised it to 30 for the whole task. `guidelines/coding-saved-game.md` says today that `madeHere` is the only optional key; it names both, with what the load checks of the new one, and `guidelines/coding-content-data.md` gains the new file in its table. The failing test first, a new file: a character whose weapon got an enchantment during a map run without a single blow holds the enchanted weapon after the run ends (`teamAtRunEnd` in `src/browser/sim/gear.ts` would today keep the old piece); then the same through a save and a load, a change of the original not reaching the copy, two pieces that differ by the enchantment alone being different, and each refusal. „Odnów”, „Napraw” and „Załataj” leave the enchantment as it was: a case each. What a player reads of it comes in slice 9, since no player can enchant before slice 7; that slice takes the walk over, `.runs/task-cycles/zaklinanie/task.md:79-79`.
- **Change:** `src/browser/sim/pieces.ts` · `src/browser/sim/character.ts` · `src/browser/sim/saved-game.ts` · `src/browser/sim/carried-team.ts` · `src/browser/sim/data/enchanting.ts` · `guidelines/coding-saved-game.md` · `guidelines/coding-content-data.md` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/enchanted-piece.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:284-592` from AI in tests to the end · `guidelines/testing.md:199-199` Trust boundaries, src/browser/sim/saved-game.ts · `guidelines/testing.md:201-201` Trust boundaries, src/browser/sim/carried-team.ts · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `guidelines/coding-content-data.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/zaklinanie/task.md:33-35` To do, point 2 · `.runs/task-cycles/zaklinanie/task.md:55-64` To do, point 3 · `.runs/task-cycles/zaklinanie/task.md:83-85` To do, point 7 · Foundation entries, rows 1, 2, 6, 7 and 28 · `foundations/decisions.md:4060-4128` D-206 · `foundations/decisions.md:707-796` D-213 · `foundations/decisions.md:15091-15108` D-469 · `foundations/decisions.md:15110-15121` D-470 · `foundations/decisions.md:15123-15142` D-471 · `foundations/decisions.md:15157-15168` D-473 · `foundations/invariants.md:1067-1075` save-version · `foundations/invariants.md:1417-1425` saved-game-reader · `foundations/invariants.md:226-234` simulation-inputs · `src/browser/sim/gear.ts:370-420` teamAtRunEnd · `src/browser/sim/wear.ts` · `src/browser/sim/mending.ts` · `tests/sim/made-here-kept.test.mjs`
- **Model:** same — the shape every later slice stands on, on both sides of a trust boundary
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts` and `src/browser/sim/carried-team.ts`
- **Checks:** `npm test -- tests/sim/enchanted-piece.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/saved-game-pieces.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm test -- tests/sim/carried-team.test.mjs` · `npm test -- tests/sim/pieces.test.mjs` · `npm test -- tests/sim/pieces-transfer.test.mjs` · `npm test -- tests/sim/mending.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 1 · Foundation entries, rows 1, 2, 6, 7 and 28

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama, w rękach każdej postaci: w broni raz na walkę, w ubraniu przez pierwszą godzinę wyprawy. Wybór człowieka. — D-791
- Settlements to record, row 4 — Siłę zaklęcia dają tylko gałęzie maga w chwili zaklinania, nigdy los ani ryzyko porażki. Wybór człowieka. — D-470
- Settlements to record, row 5 — Tarczy się nie zaklina. Wybór człowieka. — D-791
- Settlements to record, row 7 — Płomyk w broni dodaje się do czekającego osłabienia ciosu, ale sam nigdy nie zbija ciosu do zera. Wybór człowieka. — D-791, D-144
- Settlements to record, row 10 — Egzemplarz niesie jedno zaklęcie na zawsze; tylko płomyk ustępuje żarowi albo szronowi, a tej samej mocy drugi raz włożyć się nie da. — D-791
- Settlements to record, row 11 — Żar i szron w broni to skutki walki z zadania 7 z własnymi liczbami; gałęzie czarów ich nie zmieniają, a póki trwa skutek jednego źródła, drugie tego samego rodzaju nie działa: czar odpada, a moc czeka na cios tą samą bronią. Szron czeka też na koniec ogłuszenia, a moc, która czeka, nie jest zużyta. — D-791
- Settlements to record, row 17 — „Zaklęcie” to moc włożona w egzemplarz przedmiotu; to, co mag rzuca, to „czar”. — glossary `enchantment`
- Settlements to record, row 18 — Raz na walkę liczy się tylko moc z broni, która zadziałała: gdy moc pierwszej zaklętej broni tylko czekała, moc drugiej działa. Wybór człowieka. — D-791
- Settlements to record, row 19 — Płomyk z broni działa z chwilą ciosu, który go niesie, także gdy osłabienie czeka na cios stworzenia, więc zużywa jedyną moc walki. — D-791

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-790 „Who enchants a piece of an item?” — D-790
- Foundation entries, row 2 — 2. D-791: what the enchantment in a piece gives — the spell's power acting by itself in the hands of any character; the shield left out; one enchantment for good, flame alone giving way; the flame beside the waiting reduction; ember and frost as effects of combat with numbers of their own; the power that acted, not the one that waited; the flame acting at the blow that carries it — D-791
- Foundation entries, row 6 — 6. D-470: the numbers of an enchantment come from the enchanter's branches at that moment, never from chance — D-470
- Foundation entries, row 7 — 7. D-471: a piece also carries its enchantment, drawn at no making — D-471
- Foundation entries, row 28 — 28. „Zaklęcie” against „czar” — glossary `enchantment`

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-206: `foundations/decisions.md:4060-4129`
- D-213: `foundations/decisions.md:707-797`
- D-469: `foundations/decisions.md:15170-15188`
- D-470: `foundations/decisions.md:15189-15205`
- D-471: `foundations/decisions.md:15206-15228`
- D-473: `foundations/decisions.md:15242-15254`


## Working copies (word for word from the cycle's skill)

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
