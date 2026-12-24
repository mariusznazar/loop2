# Handoff — review of slice 3

You are the reviewer of one slice of a the-way task cycle, an agent that did not make the change. Your questions go to the orchestrator.

- Worktree (work from its root, read-only for the product: you change and commit nothing): `the task worktree`, branch `task/zaklinanie`.
- Method: `.the-way/task-cycle/review/SKILL.md`, the review of a slice. Read it whole, and a file it names only when its step comes.
- Range to review: `8fc223c3..d31302c5`, slice 3 of `.runs/task-cycles/zaklinanie/plan.md`.
- The author's report: `.runs/task-cycles/zaklinanie/reports/executor-3-report.md`. The frozen task: `.runs/task-cycles/zaklinanie/task.md`.
- A junction you make to `node_modules` is removed (the junction alone) before you remove a worktree.
- Trust boundary: yes. Check crafted input at the boundary the slice touches (a saved game read from outside).
- Report: `.runs/task-cycles/zaklinanie/reports/review-slice-3-report.md`, its first line `PASS <sha>`, `FAIL <sha>` or `questions`. That file is the input of the cycle's scripts, so write it, with **Unread material** and **Searches not found or unclear**. Return to me only that first line, one line of checks and the path.
- Your directory for working copies: `.runs/review-slice-3/`. Other files of the record directory are not yours to read.

## Limits of this computer

- Before any test or build at least 5 GB of memory must be free; at most 2 test processes; never `npm test` whole. Heavy commands (typecheck, build, `tests/quality`, larger batches) go through `python .runs/heavy/heavy.py -- <command>` in the background; a single test file runs directly.

## The executor's selection (what its handoff named)

## Your slice (copied word for word from the plan)

### Slice 3 — the power in a weapon acts once a fight

- **Goal:** A strike „Uderz” with an enchanted weapon — a piece with the field `enchantment` of slice 2, `kind` and `value` — carries its power, in the hands of any character, after the damage of the blow, while the creature still lives, also where the weapon breaks at that blow. One power acts in a fight: after it no other enchanted weapon gives one, while a power that only waited is not spent and leaves that one to a second enchanted weapon. (a) `flame`: the creature's nearest blow deals `value` damage less. The weakening waits while the creature dodges or loses its turn, goes with its nearest blow also where that blow would take nothing anyway, and is lost at the end of the fight. It acts at the blow that carries it, so it spends the one power of the fight at once and never waits for another effect. It stands beside the waiting reduction of „Odskocz”, „Parowanie” or „Podcięcie”, neither replacing the other. The order of what is taken off a creature's blow: the waiting reduction, the flame, the shield. The flame alone never brings a blow to zero: a blow that still takes at least 1 after the waiting reduction takes at least 1 after the flame; the shield then takes its own as today. Example, a wolf's 7: „Parowanie” 4 leaves 3, flame 4 leaves 1, a shield of 2 leaves 0. The practice of the dodge and the wear of the shield follow today's rules. (b) `ember`: the creature burns for `value` damage a turn over 4 of its turns, the number of turns from `src/browser/sim/data/enchanting.ts`; the power waits while the creature burns, and does not wait at a stun. (c) `frost`: the slowing of `LastingEffects` in `src/browser/sim/combat-spells.ts` for `value` turns, so with 1 the creature loses its nearest turn and shakes the frost off in it; the power waits while the creature is slowed or stunned. A power that waits acts at the first blow with the same weapon after the last turn of that effect. Both are the effects of the spells „Żar” and „Szron”, so „Podsycenie” reads the burn, their damage counts as today, `combatRefusal` in `src/browser/sim/program.ts` refuses the same spell while they last with no change there, and the branches of those two trees do not change the weapon's numbers. No power gives practice. A stick, a kick and „Kontra” carry none. The new module `src/browser/sim/enchanting.ts` holds the one function that says which power a piece carries now — slice 10 adds there that a map can silence it — and what a power does at a blow; `src/browser/sim/combat.ts` only calls it, as small local additions, since task 11 changes the same file; the module joins the table of `guidelines/coding-simulation-module.md`. The record of the character's action in a turn, `CombatCharacterAction`, gets an optional key `power` — `flame`, `ember` or `frost` — present only at the blow whose power acted; the strict load reads it, only at a strike and only where the creature still had health, and `tests/sim/carried-fields.test.mjs` lists it as skipped, since a fight belongs to a map run that ends at a carrying. The full document holds one such blow. The comment in `tests/sim/saved-game.test.mjs` that 29 is the current version says 30, and version 29 joins the refused ones beside it. The failing test first, a new file: the wolf's example above; then each waiting and its end, among them „Zawierucha” with a frost club at the bear — a turn lost, the blow waits, a second turn lost, the blow acts, a third lost — and the spell „Szron” of 2 turns before a frost blow; two weapons in one fight, by „Załóż”; the last blow of a weapon; a creature beaten by the blow; a craftsman's hands. The words of a power come in slice 11, which takes the walk over, `.runs/task-cycles/zaklinanie/task.md:80-80`.
- **Change:** `src/browser/sim/combat.ts` · `src/browser/sim/combat-spells.ts` · `src/browser/sim/types.ts` · `src/browser/sim/enchanting.ts` · `guidelines/coding-simulation-module.md` · `src/browser/sim/saved-game.ts` · `tests/sim/saved-game-fixture.mjs` · `tests/sim/saved-game.test.mjs` · `tests/sim/carried-fields.test.mjs` · `tests/sim/weapon-powers.test.mjs`
- **Read:** `guidelines/testing.md:1-155` When to read to Behaviour, not implementation · `guidelines/testing.md:199-199` Trust boundaries, src/browser/sim/saved-game.ts · `guidelines/coding.md` · `guidelines/coding-simulation-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-saved-game.md:84-118` Odmowa zamiast wyjątku · `.runs/task-cycles/zaklinanie/task.md:55-62` To do, point 3 · `.runs/task-cycles/zaklinanie/task.md:64-64` To do, point 3 · `.runs/task-cycles/zaklinanie/task.md:85-85` To do, point 7 · Foundation entries, rows 2, 14 and 15 · `foundations/decisions.md:7657-7729` D-140 · `foundations/decisions.md:7814-7881` D-144 · `foundations/decisions.md:8143-8167` D-580 · `foundations/decisions.md:8169-8183` D-582 · `foundations/decisions.md:15030-15085` D-481 · `foundations/invariants.md:1067-1075` save-version · the whole file src/browser/sim/data/enchanting.ts (slice 2 makes it, so its size is not measured here) · `src/browser/sim/pieces.ts` · `tests/sim/combat-effects.test.mjs:1-80` the helpers of a fight · `tests/sim/saved-game.test.mjs:225-300` the refused versions · `tests/sim/saved-game-fixture.mjs:1-60` the head of the document
- **Model:** same — three powers meet the waiting reduction, the effects of spells and the shield in one turn
- **Risk:** trust boundary — `src/browser/sim/saved-game.ts`
- **Checks:** `npm test -- tests/sim/weapon-powers.test.mjs` · `npm test -- tests/sim/combat-effects.test.mjs` · `npm test -- tests/sim/combat.test.mjs` · `npm test -- tests/sim/combat-spells.test.mjs` · `npm test -- tests/sim/weakening.test.mjs` · `npm test -- tests/sim/shield.test.mjs` · `npm test -- tests/sim/counter.test.mjs` · `npm test -- tests/sim/saved-game.test.mjs` · `npm test -- tests/sim/carried-fields.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py --skip-test-citations`
- **Depends on:** Slice 2 · Foundation entries, rows 2, 14 and 15

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Zaklęcie wkłada w broń albo ubranie moc czaru, która działa sama, w rękach każdej postaci: w broni raz na walkę, w ubraniu przez pierwszą godzinę wyprawy. Wybór człowieka. — D-791
- Settlements to record, row 5 — Tarczy się nie zaklina. Wybór człowieka. — D-791
- Settlements to record, row 7 — Płomyk w broni dodaje się do czekającego osłabienia ciosu, ale sam nigdy nie zbija ciosu do zera. Wybór człowieka. — D-791, D-144
- Settlements to record, row 10 — Egzemplarz niesie jedno zaklęcie na zawsze; tylko płomyk ustępuje żarowi albo szronowi, a tej samej mocy drugi raz włożyć się nie da. — D-791
- Settlements to record, row 11 — Żar i szron w broni to skutki walki z zadania 7 z własnymi liczbami; gałęzie czarów ich nie zmieniają, a póki trwa skutek jednego źródła, drugie tego samego rodzaju nie działa: czar odpada, a moc czeka na cios tą samą bronią. Szron czeka też na koniec ogłuszenia, a moc, która czeka, nie jest zużyta. — D-791
- Settlements to record, row 18 — Raz na walkę liczy się tylko moc z broni, która zadziałała: gdy moc pierwszej zaklętej broni tylko czekała, moc drugiej działa. Wybór człowieka. — D-791
- Settlements to record, row 19 — Płomyk z broni działa z chwilą ciosu, który go niesie, także gdy osłabienie czeka na cios stworzenia, więc zużywa jedyną moc walki. — D-791

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — 2. D-791: what the enchantment in a piece gives — the spell's power acting by itself in the hands of any character; the shield left out; one enchantment for good, flame alone giving way; the flame beside the waiting reduction; ember and frost as effects of combat with numbers of their own; the power that acted, not the one that waited; the flame acting at the blow that carries it — D-791
- Foundation entries, row 14 — 14. D-144: a short reference to D-791 (587 of 600 words stand) — D-144
- Foundation entries, row 15 — 15. D-582: a reference to D-791 for an effect that comes from a weapon — D-582

## Current ranges of the decisions named above

The foundation step moved lines of `foundations/decisions.md`; these ranges hold in place of the plan's. Find a range of code or tests that an earlier slice moved by its heading or name.

- D-140: `foundations/decisions.md:7667-7740`
- D-144: `foundations/decisions.md:7824-7894`
- D-580: `foundations/decisions.md:8157-8182`
- D-582: `foundations/decisions.md:8183-8202`
- D-481: `foundations/decisions.md:15109-15165`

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
