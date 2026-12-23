# Handoff: executor of slice 12

The person who requested this task cycle has delegated intermediate choices to the orchestrator.

- Worktree (work from its root): the worktree's root, base of your slice: 1ebf8732
- Method: `.the-way/task-cycle/change/SKILL.md` — read it whole; your variant is "a slice, or the retry of a slice".
- Your section of the plan stands below, word for word; its *Read* is your selection. Line ranges of code, tests and guidelines in it were measured before earlier slices: where they moved, find the passage by the name given. The current ranges of the foundation entries stand below and hold over the plan's.
- The frozen task, the spec and the plan lie in `docs/task-cycles/mechanizm-zamowien/` (`task.md`, `spec.md`, `plan.md`); read the passages your *Read* names, copied below.
- Write your report to `docs/task-cycles/mechanizm-zamowien/reports/executor-12-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file; only if the write is refused, return the report whole as your answer.
- Your directory for working copies: `.runs/executor-12/`
- `cycle.md` and the other files of the record directory are not yours to read unless named here.
- Limits on running checks, set by the person who started the cycle: do not run the full gate (`npm test` with no argument). One test file is `npm test -- <path>`. Run one test run at a time and at most 3 test processes (`--test-concurrency=3` where you call `node --test` yourself); run long commands in the background. No `progression` measurement. A browser only one at a time, headless, with at least 6 GB of memory free. Never run anything that opens a window on the screen.
- `node_modules` is installed in the worktree. Commit your work by path, in English, in the form of the repository's history.
- Other agents and sessions work in other worktrees: write only in yours.

## Working copies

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

## Your slice

### Slice 12 — the card says when the picked character cannot make what the order asks for

- **Goal:** A function of `src/browser/sim/understanding.ts` says of an item, an archetype's predispositions and a map whether the character could ever make the item there: whether the pair of „Wytwórz” and the item is open to the predispositions without the skills the map suppresses, by the reading the repertoire already uses (D-120). It looks at no discovery, material or bought branch, and an item whose making grows no skill is open to everyone. Where it says no to any item of the map's order (`solving.madeHere` of slice 1), the card „Wyślij na wyprawę” holds for the picked character, in `warning`, after the warnings of an entry of slice 11 (the clipped plan, then the list of items that do not go in): „Mag nie robi toporków, więc tej mapy nie rozwiąże.” — the subject the word of the archetype with a capital letter from `archetypeWords`, the thing `plural.many` of the item, or the kit's `many` for a kit, also where one part alone is out of reach: „Mag nie robi ubrań z włókna, więc tej mapy nie rozwiąże.” The sentence is made by a function of `src/browser/view/send-lines.ts`. Entry is refused to nobody. The new `tests/sim/order-making.test.mjs` and `tests/view/order-maker-warning.test.mjs`, which start red, show: the mage and the craftsman; a map that suppresses the skill; an action not yet discovered and no material giving no sentence; an item no skill grows (the cord, where the data say so); a kit with one part out of reach; the order of the three warnings; no sentence with no character picked and on a map that is no order. No map of the game is an order, so a player sees nothing of this. After the tests pass, look once at every new part of the view of slices 9 to 12 in a real browser: in a temporary copy of the worktree under the agent's directory, lay an order with one item, one with a kit and a list of items that do not go in on maps of the data, run it as `.claude/skills/loop2-play/SKILL.md` gives, headless, one browser and only with at least 6 GB of memory free, in the computer and the phone layout, and report what was seen (the header bars, „Cel”, „Odbiera”, the entry in the lists, the warnings of the card). The laid data never enter a commit.
- **Change:** `src/browser/sim/understanding.ts` · `src/browser/view/send-lines.ts` · `src/browser/view/send-card.tsx` · `tests/sim/order-making.test.mjs` · `tests/view/order-maker-warning.test.mjs`
- **Read:** `guidelines/testing.md:1-154` When to read to Behaviour, not implementation · `guidelines/testing.md:282-563` AI in tests to the end · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `guidelines/coding-simulation-module.md` · `guidelines/styleguide-browser-view.md:1-104` the opening, Roles and the first rules · `guidelines/styleguide-browser-view.md:1631-1674` The screen Mapy · `docs/task-cycles/mechanizm-zamowien/task.md:40-40` To do, point 4, the card · `docs/task-cycles/mechanizm-zamowien/task.md:214-214` Questions carried to cycle, what a character can make · `docs/task-cycles/mechanizm-zamowien/task.md:341-341` Settlements to record, the card · `docs/task-cycles/mechanizm-zamowien/spec.md:151-158` Decision 11 · `docs/task-cycles/mechanizm-zamowien/spec.md:165-165` Decision 12, warnings of an entry · `foundations/decisions.md:8819-8860` D-120 · `foundations/decisions.md:11782-11799` D-327 · `foundations/invariants.md:236-245` content-identifiers · `src/browser/view/archetype-words.ts` · `tests/view/send-card.test.mjs:1-226` the setup of the card
- **Model:** same — the orchestrator of this cycle runs on Sonnet, so the class below it is Haiku; the slice carries rules of its own that a failed retry would stop the cycle on
- **Risk:** none
- **Checks:** `npm test -- tests/sim/order-making.test.mjs` · `npm test -- tests/view/order-maker-warning.test.mjs` · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/send-lines.test.mjs` · `npm test -- tests/sim/suppression.test.mjs` · `npm test -- tests/sim/repertoire.test.mjs` · `npm test -- tests/sim/content-identifiers.test.mjs` · `npm test -- tests/quality/test_function_and_file_size.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slices 1 and 11 · Foundation entries, rows 8, 9 and 17

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — D-327: „Cel”, „Odbiera” and the warning of a character that cannot make the thing — D-327
- Foundation entries, row 9 — D-329: the warnings of D-188 and D-327 in the card — D-329
- Foundation entries, row 17 — glossary term „zamówienie”, the order — order map

For the look in a browser that your *Goal* asks for: run it as `.claude/skills/loop2-play/SKILL.md` and `.the-way/task-cycle/change/walkthrough.md` give, always headless, never a window on the screen; check free memory first (at least 6 GB) and stop your browser and server when done. Look also at the two warnings of slice 11 one under another in the header beside „Restart”, in the phone's menu and in the end-of-run window: nobody has seen them in a browser. Screenshots stay in your directory and never enter a commit.

## Current ranges of the foundation entries

- D-120: `foundations/decisions.md:8837-8879`
- D-327: `foundations/decisions.md:11802-11822`
- content-identifiers: `foundations/invariants.md:236-246`

## Passages of the task and the spec your *Read* names

### docs/task-cycles/mechanizm-zamowien/task.md:40-40 — To do, point 4, the card

   - Karta „Wyślij na wyprawę” na stronie mapy mówi przy wybranej postaci, która nie umie zrobić rzeczy z zamówienia, na przykład „Mag nie robi toporków, więc tej mapy nie rozwiąże.” Zdanie wynika z tego, co postać umie, nie z nazwy archetypu (11.3 a): stoi wtedy, gdy umiejętności, która rozwija się przy robieniu tej rzeczy, nie ma w predyspozycjach archetypu postaci albo mapa ją gasi (D-120). Brak materiału i czynność jeszcze nieodkryta zdania nie wywołują. Zdanie stoi w roli `warning`, jak inne ostrzeżenia tej karty (D-188). Nazwę rzeczy zdanie bierze z formy `plural.many` przedmiotu, a przy komplecie z danych mapy: „Mag nie robi ubrań z włókna, więc tej mapy nie rozwiąże.”
### docs/task-cycles/mechanizm-zamowien/task.md:214-214 — Questions carried to cycle, what a character can make

- Skąd zdanie „Mag nie robi toporków […]” bierze to, czy postać umie zrobić rzecz. Na gałęzi robienie rzeczy rozwija umiejętność (`grownBy` w `src/browser/sim/data/skills.ts`), a archetyp ma ją w predyspozycjach albo nie (D-120); słowo archetypu daje `archetypeWords` w `src/browser/view/archetype-words.ts`.
### docs/task-cycles/mechanizm-zamowien/task.md:341-341 — Settlements to record, the card

| 4 (5) | Karta wysyłania uprzedza, gdy wybrana postać nie umie zrobić rzeczy z zamówienia; zdanie wynika z umiejętności postaci. Wybór człowieka. | sentence of D-327 i D-329 | Q11 (11.3 a), z *Not chosen* | stronę bez uprzedzenia albo zakaz wejścia |
### docs/task-cycles/mechanizm-zamowien/spec.md:151-158 — Decision 11

### 11. Whether a character can make a thing

A function of the Understanding's module says of an item, an archetype's predispositions and a map whether the character could ever make the item there: the pair of „Wytwórz” and the item is open to the predispositions without the skills the map suppresses. It is the reading of D-120 the game already uses for the repertoire, so the two cannot differ. It looks at no discovery, material or bought branch. An item whose making grows no skill is open to everyone.

The card gives the sentence where the function says no to any item of the order. The subject is the word of the archetype from its data with a capital letter. The thing is `plural.many` of the item, or `kit.many` for a kit, also where only one part is out of reach.

- Rejected: asking whether „Wytwórz” is in the repertoire — an action not yet discovered would then give the sentence. A list of makers in the data of the item — a second place for what the skills say.
- Cost if wrong: low.
### docs/task-cycles/mechanizm-zamowien/spec.md:165-165 — Decision 12, warnings of an entry

- **Warnings of an entry.** What the trip plan loses at an entry becomes a list of sentences in place of one or none: the clipped plan, then the list of items. The card, the header, the menu „⋯” and the end-of-run window draw them in that order, each as a line of its own. The second stands where a working entry of the take list names a listed item, whatever the chest holds. It names the whole list. In the card the sentence of decision 11 follows them.
