# Handoff — executor of Slice 3 (task cycle `sciany-drabiny`)

The person who requested this cycle has delegated the intermediate choices to the orchestrator; no
answer here is that person's approval.

- Worktree (work from its root): the task's worktree, branch task/sciany-drabiny, your slice's base 39f88cd3fe20fad990c655171a778dd6ff874bc1. The process root is `.the-way` of this worktree (pin 0e88493bb5d2ccc316b49d25033cb8b2d460988d).
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice"; read it whole, `slice.md` as its row gives, and a file it names only when its step comes.
- Boundary: this slice alone. Commit your work on the task branch, by path (never `git add -A`), with messages in English in the style of the repository's log. No push. Leave the worktree clean.
- No run of the product's full gate (`npm test` with no file). Focused runs (`npm test -- <file>`), type checks and balance runs your slice's *Checks* name are allowed.
- Answers of the two questions at start: trust boundary yes (`src/browser/sim/saved-game.ts`, `assets/icons/**`); irreversible operation none. Your slice's *Risk*: none
- Foundation: the entries of the plan are written (head 8d62b254 and before); a quotation of a reworded sentence that `foundation_check.py` reports and another slice owns stays for that slice.
- Your directory for working copies: `.runs/executor-3/`. Your report path: `.runs/task-cycles/sciany-drabiny/reports/executor-3-report.md`; the report file is the input of the cycle's scripts, so write it as a file. Do not read `cycle.md` or other files of the record directory that this handoff does not name.

## Notes of the orchestrator

- Put no file into the session's scratch directory or the system's temporary directory, logs of checks included.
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

### Slice 3 — Tests of „Wyrzuć — {rzecz}” in the simulation

- **Goal:** Tests written first, failing until Slice 4, of the action „Wyrzuć — {rzecz}” as row 12 of Foundation entries settles it, each naming the fault it catches and quoting the entries the foundation step wrote:
  - `tests/sim/drop.test.mjs` (new): a carried-out „Wyrzuć — {rzecz}” takes one piece of the thing out of the backpack in 1 game minute, outside combat, and the piece is on no tile and in no chest after it; of a kind kept piece by piece it takes the piece that came first to the backpack (row 13); it takes nothing from the gear — with the thing on the gear and none in the backpack the rule is refused „brakuje 1 × {rzecz}” (row 15) and the program picks the next rule; its targets are every item of the data, the item a program names checked by the program check, an identifier the data lack refused; its price, read with its target, is one piece of the target (row 17); it adds no practice; a rule of it is no action of combat;
  - `tests/sim/discovery.test.mjs`: the first game minute after which the backpack holds as many pieces as its height brings „Wyrzuć” into the Understanding, a minute below that brings nothing, and a second full backpack nothing new (row 14, Choice C7: „the full backpack is read in the reading of the revealing events of each game minute, from the map run after the minute, as the chill is read, and not in the minute of a death”);
  - `tests/sim/data.test.mjs`: the row of the action — group `gather` right after `patrol` (Choice C2: „„Wyrzuć” stands in the group Zbieranie, after „Obchód””), 1 game minute, revealed by the new kind of revealing event `backpackFull`, targets by the property `keeping` of the items' rows (Choice C6: „the targets of „Wyrzuć” are every item, through the property every item row carries, `keeping`”), its icon the one Slice 2 adds;
  - `stryker.config.json` lists `tests/sim/drop.test.mjs`.
  Identifiers as Choice C1 gives them: the action `drop`, the revealing event `backpackFull`.
- **Change:** `tests/sim/drop.test.mjs` · `tests/sim/discovery.test.mjs` · `tests/sim/data.test.mjs` · `stryker.config.json`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `.runs/task-cycles/sciany-drabiny/task.md:30-30` To do · `.runs/task-cycles/sciany-drabiny/task.md:88-93` Questions to settle · `.runs/task-cycles/sciany-drabiny/task.md:135-138` Questions to settle · Foundation entries, rows 12 to 17 · `foundations/decisions.md:8178-8277` D-121 · `foundations/decisions.md:8947-8969` D-380 · `foundations/decisions.md:10629-10669` D-290 · `foundations/decisions.md:10997-11015` D-363 · `foundations/decisions.md:13955-13969` D-474 · `foundations/decisions.md:8970-8996` D-443 · `foundations/decisions.md:5845-5861` D-71 · `foundations/decisions.md:8439-8494` D-128 · `foundations/decisions.md:8135-8177` D-120 · `foundations/invariants.md:364-374` program-closed-lists · `foundations/part_map.md:34-66` simulation · `foundations/part_map.md:91-127` build-tools · `src/browser/sim/data/actions.ts` · `src/browser/sim/data/revelations.ts`
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/sim/drop.test.mjs`, `npm test -- tests/sim/discovery.test.mjs` and `npm test -- tests/sim/data.test.mjs`, written first and failing for „Wyrzuć” alone · `npm test -- tests/quality/test_mutation_test_selection.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Foundation entries rows 12 to 17

Rows of the task's *Settlements to record* that the section above names:
- row 7 — „Wyrzuć — {rzecz}” wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia, w 1 minutę gry, a sztuka przepada — nie zostaje na polu i nie trafia do skrzyni. — entry: D-484


## Passages of the task (copied word for word from `.runs/task-cycles/sciany-drabiny/task.md`)

### Lines 30-30, To do

3. Nowa czynność „Wyrzuć — {rzecz}” (3.5 a): wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia — przy rzeczy trzymanej sztuka po sztuce tę, która pierwsza trafiła do plecaka (D-474), trwa 1 minutę gry, poza walką; sztuka przepada — nie zostaje na polu i nie trafia do skrzyni; czynności bez sztuki rzeczy w plecaku program nie wykonuje i przechodzi do następnej reguły. Gracz poznaje ją przy pierwszym pełnym plecaku — nowe zdarzenie odkrycia z testem (9.4 a).

### Lines 88-93, Questions to settle

  - 3.5 Jak działa „Wyrzuć — {rzecz}”?
    - Answer: a — czynność „Wyrzuć — {rzecz}” wyrzuca jedną sztukę rzeczy z plecaka, nigdy z wyposażenia, i trwa 1 minutę gry; sztuka przepada — nie zostaje na polu i nie trafia do skrzyni. Program pozbywa się kilku sztuk, powtarzając regułę; nowego warunku „plecak pełny” zadanie nie dodaje (wystarcza np. „Zawsze → Wyrzuć — skóra wilka”, pomijana, gdy nie ma czego wyrzucić).
    - Not chosen:
      - b, wszystkie sztuki danej rzeczy naraz.
      - c, sztuka zostaje na polu i można ją znów zebrać — nowy mechanizm stanu pola i zapisu gry.
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „4 a — program i tak powtarza regułę, więc pojedyncza sztuka wystarcza, a 1 minuta ma koszt widoczny w grze”. Słaby punkt pokazany przy pytaniu: wyrzucenie dużo łupu kosztuje kilka minut.

### Lines 135-138, Questions to settle

  - 9.4 Kiedy gracz poznaje czynność „Wyrzuć — {rzecz}”?
    - Answer: a — przy pierwszym pełnym plecaku: nowe zdarzenie odkrycia, z testem; „Wyrzuć” wchodzi do Zrozumienia w pierwszej minucie gry, w której plecak postaci jest pełny.
    - Not chosen: b, od początku gry, bez odkrycia — nowy gracz na Skraju lasu widzi czynność, której długo nie potrzebuje, wbrew temu, jak gra uczy (zadanie 22).
    - Source: doradca dnia w imieniu Mariusza, 2026-12-05: „9.4 a — „Wyrzuć” odkrywa pierwszy pełny plecak, nowe zdarzenie odkrycia z testem”. Słaby punkt pokazany przy pytaniu: gracz, który na Zboczu nie zapełni plecaka przed śmiercią, pozna „Wyrzuć” dopiero na mapie, na której plecak się zapełni.

## Rows of *Foundation entries* your *Read* names (copied word for word from `.runs/task-cycles/sciany-drabiny/plan.md`)

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 12. (new) What does „Wyrzuć — {rzecz}” do? — one piece of the thing out of the backpack, never out of the gear, in 1 game minute, outside combat; the piece is lost, left on no tile and put into no chest; a program passes over the rule where the backpack holds no piece of the thing | decision | Settlements row 7; To do 3 | Slices 3, 4 |
| 13. D-474 — „Wyrzuć — {rzecz}” is among the places where the game picks the first piece of a kind kept piece by piece | decision (change) | To do 3; *Decisions in play* D-474 | Slices 3, 4 |
| 14. D-121 — the first game minute in which the character's backpack is full brings „Wyrzuć”, and the first beaten attack of a wolf brings the item of „Plecy” too | decision (change) | Settlements row 11; To do 2; *Decisions in play* D-121 | Slices 3, 4, 5, 6 |
| 15. D-380 — „Wyrzuć — {rzecz}” with no piece of the thing in the backpack reads „brakuje 1 × {rzecz}” (Choice C3) | decision (change) — the cycle's | *Questions carried to cycle*; Choice C3 | Slices 3, 4 |
| 16. D-290 — „Wyrzuć” stands in the group Zbieranie, after „Obchód” (Choice C2) | decision (change) — the cycle's | *Questions carried to cycle*; Choice C2 | Slices 3, 4, 22, 23 |
| 17. D-363 — „Wyrzuć” with an item as the target is an action whose price its target gives, one piece of it, as „Zjedz” (Choice C5) | decision (change) — the cycle's | Choice C5 | Slices 3, 4, 22 |

Where each row's entry stands:

- Foundation entries row 12 — D-484
- Foundation entries row 13 — D-474
- Foundation entries row 14 — D-121
- Foundation entries row 15 — D-380
- Foundation entries row 16 — D-290
- Foundation entries row 17 — D-363

## Current ranges of the foundation entries (these hold where the *Read* above differs)

- `foundations/decisions.md:8178-8277 D-121`
- `foundations/decisions.md:8947-8969 D-380`
- `foundations/decisions.md:10629-10669 D-290`
- `foundations/decisions.md:10997-11015 D-363`
- `foundations/decisions.md:13955-13969 D-474`
- `foundations/decisions.md:8970-8996 D-443`
- `foundations/decisions.md:5845-5861 D-71`
- `foundations/decisions.md:8439-8494 D-128`
- `foundations/decisions.md:8135-8177 D-120`
- `foundations/invariants.md:364-374 program-closed-lists`
- `foundations/part_map.md:34-66 simulation`
- `foundations/part_map.md:91-127 build-tools`
- `foundations/decisions.md:7094-7108 D-484`

## What to return

As the method gives: your status, a one-line note, the commits, a one-line check result naming what failed or did not run, and the report's path.
