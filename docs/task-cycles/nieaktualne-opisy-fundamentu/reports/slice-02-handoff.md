# Handoff — executor of slice 2

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `3453a0df89e57870c8b4b8f8e5ab00d71d909900`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-02-report.md`. It is the input of the cycle's scripts,
  so write it as a file.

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

Your directory: `.runs/slice-02/`.

## Rules of this cycle and of this machine

- Do not touch D-207, D-208, D-239, D-247, D-404 or the invariant `new-account-first-pass`: a
  parallel task changes them. D-448, D-449, D-980 and D-1030 are read in their present wording.
- A new decision, should one be needed, is numbered from D-1675.
- The repository is public: no private path, no title of a private note, in a file or a commit.
- `npm ci` has run in this worktree; do not run it again without need.
- Before every test run or build, check that at least 5 GB of disk is free. Tests run in 2
  processes: set `LOOP2_INVARIANT_PROCESSES=2`, and do not run two test files at once.
- `npm test -- <file>` takes exactly one file. Never run the whole gate, nor the whole of
  `tests/sim` or `tests/view`.
- `tests/quality/*` and any larger batch of test files (and `npm ci`) run in the background
  through the shared queue of this machine, also for your own agents:
  `python the shared heavy-run queue script -- <command>`. The time a command waits in
  the queue does not count against its limit. Wait for a result by reading the output in a loop,
  not by one long fixed sleep.
- Break code on trial only together with the test that is to catch the break, and restore it.
- Never use `git stash`: other sessions share its stack.
- A Bash hook of this machine may refuse a first call and print a file of rules: read it and
  repeat the call.

## Your section of the plan (copied from `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`)

The line *Read* is given under "What to read" with the current ranges; "Depends on" is done.

### Slice 2 — decisions of the game and its look that leave the lines of the tests as they are

- **Goal:** The ready words of each entry are in the plan's section Ready wordings, item by item, and in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. The decisions D-03, D-39, D-42, D-44, D-54, D-56, D-69, D-123, D-128, D-149, D-177, D-194, D-197, D-199, D-218, D-293, D-317, D-338, D-344, D-363, D-367, D-379, D-386, D-397, D-398, D-448, D-454, D-466, D-476, D-480, D-495, D-507, D-528, D-529, D-555 stand as their rows of the task and the Ready wordings give, with no file of the tests changed. What is added stands in a sentence of its own, after the sentence it adds to, so that every quotation of a test stays word for word: in D-44 the collapser (D-500) as a kind of the shared button, in D-128 that the field `revealedBy` of an archetype says it is not known from the start of the game, in D-338 that of the fights the chronicle holds the account of the last one (D-147), in D-507 that a button which confirms the act of a destructive button, such as „Tak, zablokuj”, is destructive too, in D-528 that every window and every step that takes the screen out of reach waits for the menu „Konto” to close, in D-529 that the menu „Konto” (D-285) closes at an Escape first as the menu „⋯” does; in D-338 the tab „Kronika” of the phone layout (D-515) follows the words „under the world”. D-03 excepts „the panel that stands in place of a card React took down (D-265, D-323)”. In D-317 the old sentence on the pixels of a wolf's frame is gone already on the base, so only its binding words and what rests on them change. In D-476 the act is written as the game writes it. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-03, D-317, D-529 and D-555; the cases of D-555 „after its pictures have loaded” and „after a load” are likely held by no test with its line. In D-448 only *Rejected* changes. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md`
- **Read:** see below
- **Model:** same — thirty-five entries, each judged against what it says elsewhere
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'D-265\s+leaves|single\s+target,\s+that\s+gives'` with no match in `foundations/decisions.md`
- **Depends on:** Slice 1

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:44-57` D-03
- `foundations/decisions.md:5460-5477` D-39
- `foundations/decisions.md:5527-5550` D-42
- `foundations/decisions.md:5569-5594` D-44
- `foundations/decisions.md:7184-7203` D-54
- `foundations/decisions.md:7205-7229` D-56
- `foundations/decisions.md:7745-7758` D-69
- `foundations/decisions.md:9705-9736` D-123
- `foundations/decisions.md:9780-9833` D-128
- `foundations/decisions.md:6712-6725` D-149
- `foundations/decisions.md:8634-8671` D-177
- `foundations/decisions.md:8760-8776` D-194
- `foundations/decisions.md:8813-8827` D-197
- `foundations/decisions.md:8845-8872` D-199
- `foundations/decisions.md:7462-7482` D-218
- `foundations/decisions.md:12363-12395` D-293
- `foundations/decisions.md:15365-15452` D-317
- `foundations/decisions.md:14866-14890` D-338
- `foundations/decisions.md:15116-15153` D-344
- `foundations/decisions.md:13141-13164` D-363
- `foundations/decisions.md:15693-15708` D-367
- `foundations/decisions.md:8961-8988` D-379
- `foundations/decisions.md:4523-4546` D-386
- `foundations/decisions.md:6796-6807` D-397
- `foundations/decisions.md:6809-6820` D-398
- `foundations/decisions.md:6876-6897` D-448
- `foundations/decisions.md:16684-16701` D-454
- `foundations/decisions.md:6950-6981` D-466
- `foundations/decisions.md:17112-17125` D-476
- `foundations/decisions.md:8347-8383` D-480
- `foundations/decisions.md:9106-9131` D-495
- `foundations/decisions.md:6121-6139` D-507
- `foundations/decisions.md:17469-17483` D-528
- `foundations/decisions.md:17485-17500` D-529
- `foundations/decisions.md:15850-15861` D-555

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 134-134 (Decisions in play):

- D-03 (F-52): „except a screen D-265 leaves in the browser's DOM APIs until a task moves it” → „except the panel that stands in place of a card React took down (D-265, D-323)”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 138-138 (Decisions in play):

- D-44 (loop2#213-5): lista rodzajów wspólnego przycisku „the button in its kinds (the plain button, …)” → wymienia też zwijak (D-500).

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 142-142 (Decisions in play):

- D-338 (F-7): „A manual map run keeps a chronicle of what happened in it” → dodaje, że z walk stoi w niej opis ostatniej (D-147).

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 145-145 (Decisions in play):

- D-507 (F-54): lista „are destructive buttons (D-44)” → dochodzi osobne zdanie: przycisk, który potwierdza czynność przycisku niszczącego, jak „Tak, zablokuj”, też jest niszczący.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 152-152 (Decisions in play):

- D-44 (F-67): „in the editor a red sign stands in every row” → znika, razem z „the earlier wording” i „two decisions changed” oraz odrzuconą drogą o przycisku w wierszu reguły.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 154-155 (Decisions in play):

- D-128 (loop2#231-11): „What reveals an archetype stands in the data of the game map that places its figure” → mówi też, co trzyma pole `revealedBy` w danych archetypu: że nie jest on znany od początku gry.
- D-149 (loop2#215-14): „a circle on `panel` framed in `divider`” → bez zmiany; *Relations* dostaje „narrows D-40”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 157-157 (Decisions in play):

- D-199 (loop2#212-7): „the three tiles of a tier standing side by side” → rząd, jaki gra ma dziś w danych.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 161-162 (Decisions in play):

- D-379 (loop2#212-8): „a bigger step for each rank of „Długi krok” in place of fewer ranks — no cost to the product known” → podaje koszt i drugą drogę, dwa stopnie po 3 minuty, z opisu https://github.com/mariusznazar/loop2/pull/212.
- D-386 (loop2#166-8): akapit o zużytych wskrzeszeniach → bez zmiany; *Relations* dostaje „derives from D-190”.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 168-169 (Decisions in play):

- D-480 (F-60): „the game has no action that throws a thing out of the backpack, so a player who writes no rule that uses the loot” → „so a player who writes no rule that uses the loot or throws it out (D-484)”.
- D-555 (loop2#237): „such as after its pictures have loaded, after a change of its size, after „Restart” and after a load” → bez zmiany; *Verification* nie pomija dwóch przypadków, których nie trzyma test, jeśli takie są.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 171-171 (Decisions in play):

- D-476, przykład „the clubs of the game all made by „Wytwórz — tłuk”” (loop2#233, punkt 6): nazwa czynności pisana jak w grze.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 185-186 (Decisions in play):

| D-338 | „in the area with the tabs under the world on the screen” | „in the area with the tabs under the world, and in the phone layout in its tab „Kronika” (D-515)” | W telefonie kronika ma własną zakładkę na pasku (`src/browser/view/run-screen.tsx`). | luka |
| D-344 | „„Las rozwiązany” or „Las — głębiej rozwiązany”” | „the completion text of the map from its data, such as „Las rozwiązany”” | Każda mapa ma własny tekst, na przykład „Zbocze — chata rozwiązana”. Decyzja dopuszcza tylko dwa. | **rozjazd** |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 188-188 (Decisions in play):

| D-421 | „(`.section-heading`, `.group-heading`, `.group-heading-count`)” | dochodzi `.part-name` | Klasa stoi w `src/browser/styles.css` i używa jej kilka ekranów. | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 190-191 (Decisions in play):

| D-528 | na zamknięcie menu „Konto” czeka tylko okno pierwszego nawiasu | dochodzi „as every window and every step that takes the screen out of reach does” | Czeka każde okno i każdy krok, który przyciemnia ekran (`src/browser/view/tutorial-tracker.ts`, `update`). | luka |
| D-529 | „where the menu „⋯” of the header of a map run (D-501) or a block over the screen that the player opened stands” | dochodzi „the menu „Konto” (D-285)” | Escape zamyka najpierw także menu „Konto” (`src/browser/view/controls/tutorial-reach.ts`, `OPENED_BLOCKS`). | luka |

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 354-354 (Ready wordings):

- D-39, *Rejected*: „1.19:1” → „1.13:1”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 358-363 (Ready wordings):

- D-42, *Rationale*: „the green and the amber bar keep” → „the green, the amber and the blue bar keep”
- D-44, *Rationale*: „and in the editor a red sign stands in every row, a risk to be seen in the game” → struck
- D-44, Rationale: strike „the earlier wording” and „two decisions changed”, which tell the history of a change, and the way not chosen about the button in a rule's row; the cost that red stands at rest on every button that may drop something stays
- D-54, *Rationale*: „only the position number of a character on the list shifts, when a character before it leaves” → struck
- D-56, *Rationale*: „shifts when a character before it leaves” → the same assumption, in Rationale and in Rejected: the game removes no character, so give the reason without it
- D-69, *Rationale*: „fewer sticks than „Zapal — ognisko” uses” → „fewer sticks than „Zapal — ognisko” uses without „Czysty płomień””

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 365-365 (Ready wordings):

- D-123, *Rejected*: „stays stuck until a hint exists” → the hint exists (D-482); the rule is kept on purpose for a player who skipped its steps. *Relations* names D-482

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 368-368 (Ready wordings):

- D-177, *Rationale*: „lights very often” → „lights very often or casts other spells often”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 371-374 (Ready wordings):

- D-194, *Rejected*: „the payment of the first completion and the earning loop entering the game in one push” → strike this way with its reason: it is a way of delivery, not a variant of the game
- D-197, *Rationale*: „a tile emptied by gathering is full again only after five to six game hours” → add „on Las”
- D-199, *Verification*: „the three tiles of a tier standing side by side” → the row as today's data have it: a tier holds at most two branches
- D-218, heading: „How does the headquarters show a character's generation number?” → „Where does the player read a character's generation number?”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 383-383 (Ready wordings):

- D-293, *Rationale*: „and while a verb has a single target that gives the player nothing” → struck

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 387-387 (Ready wordings):

- D-317, binding words: „the run of a wolf” → „the run of a creature”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 392-397 (Ready wordings):

- D-363, *Rationale*: „while a verb has a single target, that gives the player nothing more than the chosen action does” → struck
- D-363, *Rejected*: „which matters little with a single target and shows with more” → struck
- D-367, binding words: „the effects of the wolf (D-316)” → „the effects of a creature (D-316)”
- D-379, *Rejected*: „no cost to the product known” → on maps whose step takes 8 minutes the third rank took a step from 4 to 2 minutes, and that is gone; two ranks of 3 minutes each would keep it and were not taken, because they change the step too
- D-397, *Rationale*: „whether the next map then seems too hard.” → add after it: „The mode `progression` of the balance instrument has compared them since (D-448).”
- D-398, *Rationale*: „the shares were measured in a copy of the engine, so the game may give others” → „the shares were first measured in a copy of the engine; the invariant `first-map-balance` holds them in the game”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 403-406 (Ready wordings):

- D-448, *Rejected*: „matecznik has one from the rule” → „matecznik once had one from the rule”
- D-454, *Rationale*: „slots stand empty with nothing to choose for them” → strike the whole sentence „Accepted with it: …”
- D-466, *Rejected*: „the lair, which no program solves until the change that sets its numbers (D-438)” → „the lair, which no program solved at the time”
- D-480, *Rationale*: „and the game has no action that throws a thing out of the backpack, so a player who writes no rule that uses the loot” → „so a player who writes no rule that uses the loot or throws it out (D-484)”

From `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md` lines 408-408 (Ready wordings):

- D-495, *Rejected*: „a fourth threshold kept for a future branch” → strike with its reason, and „a fourth threshold dropped”: the trees have up to nine thresholds today
