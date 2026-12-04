# Handoff — executor of slice 25 of the task katalog-przedmiotow

## Delegation

The person who requested this task cycle has delegated its intermediate choices to the orchestrator of the cycle. Send your questions back to the orchestrator; never ask a human, and never label an answer as the person's approval.

## Worktree, method and stage

- Worktree: `the task's worktree` — work from its root. Task branch `task/katalog-przedmiotow`. Base of your slice: `efaf7dcb`; the head now: `efaf7dcbf0f116d58d4d975180baaee6f2347fa3`.
- Method: read `.the-way/task-cycle/change/SKILL.md` whole and follow it. Your variant, in the words of its table: "a slice, or the retry of a slice".
- Boundary: slice 25 alone, as its section below gives it. Commit on the task branch, files by path. Do not start another slice.
- `.runs/task-cycles/katalog-przedmiotow/cycle.md`, the whole plan, the whole task and the other handoffs, reports and findings of the record directory are not yours to read.
- Answers of the start of the cycle: trust boundary — yes for the task (none for this slice); irreversible operation — no.

## Your section of the plan, word for word (`.runs/task-cycles/katalog-przedmiotow/plan.md`)

### Slice 25 — The chronicle gives the loot an entry of its own

- **Goal:** The event `looted` of Slice 18 (naming the creature, the pieces taken and the pieces lost) gives one entry of the chronicle, with no name of an actor, at the game minute the turns of its encounter resolve, after the paragraph of the encounter and after the entries of its turns — refill and break (Choice C9, making true D-340 as Foundation entries row 14 changed it). Its words: all taken „Bierze łup: {lista}”; some lost „Bierze łup: {wzięte}; przepada, bo plecak pełny: {stracone}”; all lost „Łup przepada, bo plecak pełny: {lista}”; a {lista} is the names of the items from their data in lower case, joined by „, ”, with „{n} × ” before a name only where n is above 1 — such as „Bierze łup: skóra wilka, kieł wilka” and „Bierze łup: skóra wilka; przepada, bo plecak pełny: kieł wilka”. The paragraph of the encounter names no loot. A new test file, written first, holds the three forms, the place of the entry after the turns of the encounter, and a real encounter with a wolf.
- **Change:** `src/browser/view/chronicle-entries.ts` · `src/browser/view/chronicle.ts` · `tests/view/chronicle-loot.test.mjs`
- **Read:** `guidelines/styleguide-browser-view.md` · `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `.runs/task-cycles/katalog-przedmiotow/task.md:47-47` To do · `.runs/task-cycles/katalog-przedmiotow/task.md:248-248` Settlements to record · Foundation entries, row 13 · Foundation entries, row 14 · `foundations/decisions.md:12016-12074` D-340 · `foundations/invariants.md:236-247` content-identifiers · `foundations/invariants.md:1198-1207` document-test-memory-limit · `foundations/part_map.md:3-32` browser-view
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/chronicle-loot.test.mjs` (written first) · `npm test -- tests/view/chronicle-entries.test.mjs` · `npm test -- tests/view/chronicle.test.mjs` · `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 24

## The rows of the plan's *Foundation entries* your slice rests on, word for word

Rows 1 to 18 are written (commits `81bfa931..c8bbbed1`), with the decision lines of the tests that quote a sentence they change. In the plan's table below, `shirt` and `wool` may be read as the icons `poncho` (delapouite) and `paw` (lorc), which replaced them.

| 13. A beaten attack leaves loot from the creature's data — from each wolf 1 skin and 1 fang, from the bear 1 fur, always — counted in pieces, coming by itself at the beating with no action, into the backpack in the order of the creature's row; what the backpack cannot hold is lost; the chronicle gives the loot and what was lost in an entry of its own | decision (new) | Settlements row 1; Choice C8 | Slices 18, 25 |
  - written as: D-480 (new)
| 14. D-340 second paragraph — the entry of the loot, in the words of Choice C9, at the game minute the turns resolve, after the paragraph of the encounter and the entries of its turns | decision (changed) | *Decisions in play* (task 201); task point 8; Choice C9 | Slice 25 |
  - written as: D-340

## Passages of the task your *Read* names, word for word

### `.runs/task-cycles/katalog-przedmiotow/task.md:47-47` To do

8. Pobita napaść zostawia łup, który przychodzi sam, przy pobiciu, bez nowej czynności (pytanie Q1), i trafia do plecaka: z każdego pobitego wilka 1 skóra i 1 kieł, z pobitego niedźwiedzia 1 futro, zawsze; czego plecak nie zmieści (D-64), przepada, tak jak przepada to, czego nie zmieści skrzynka (D-460); kronika podaje łup i to, co przepadło, własnym wpisem, tak jak podaje uzupełnienie pustej ręki (D-340) (pytanie Q8). Słowa tego wpisu wybiera cykl wzorem wpisu uzupełnienia z D-340 — bez nazwy wykonawcy — a opis prośby o scalenie je cytuje. Programy wzorcowe łupu nie przerabiają, więc gdy pomiar z punktu 11 pokaże mapę, która przez łup przestaje się rozwiązywać, żadna liczba łupu tego nie naprawi: cykl zmienia wtedy wolne liczby mapy, najpierw watahy, a gdy to nie wystarcza, zatrzymuje się i pyta Mariusza (pytania Q8 i Q6).

### `.runs/task-cycles/katalog-przedmiotow/task.md:248-248` Settlements to record

| 1 | Pobita napaść zostawia łup z danych stworzenia — z każdego wilka 1 skórę i 1 kieł, z niedźwiedzia 1 futro, zawsze — liczony w sztukach, który przychodzi sam, przy pobiciu, bez nowej czynności, i trafia do plecaka; czego plecak nie zmieści, przepada, a kronika podaje łup i to, co przepadło, własnym wpisem. | decision | pytania Q1 i Q8 (ich *Not chosen*) — wybór Mariusza | czy łup zbiera czynność gracza, czy przychodzi sam, czy jest sztuką z liczbami, czy materiałem liczonym w sztukach, czy idzie do plecaka, czy poza nim, i co, gdy brak na niego miejsca |

## What else you read

Foundation entries, by identifier with their current ranges (read each whole):

- D-340: `foundations/decisions.md:12208-12279`
- content-identifiers: `foundations/invariants.md:236-246`
- document-test-memory-limit: `foundations/invariants.md:1198-1206`
- browser-view: `foundations/part_map.md:3-32`
- D-480 (written for row 13): `foundations/decisions.md:7417-7454`

Files:

- `guidelines/styleguide-browser-view.md` (whole)
- `guidelines/coding.md` (whole)
- `guidelines/testing.md` (whole)
- `guidelines/coding-browser-module.md` (whole)
- `src/browser/AGENTS.md` (whole)

## State at the dispatch

- Slice 18 made the loot: the minute returns an event `looted` (`src/browser/sim/loot.ts`) naming the creature, the pieces taken and the pieces lost.
- View tests that fail since earlier slices added items (`gear-editor`, `gear-rule-panel`, `program-editor`, `repair-pick`) belong to later slices; report any of them that fails for you with its result on your base.
- If the running game can be walked, walk your change: a beaten wolf with room in the backpack, with room for one piece and with a full backpack, read in „Kronika” (a composed state is fine; the skill `.claude/skills/loop2-play/SKILL.md`).

## Limits of this cycle

- Never run the product's full gate (`npm test` with no file): a full run waits for a start signal from outside this cycle, because it takes several gigabytes of memory. Run the focused checks of your section and what your method needs.
- Do not push, open a request or deploy.
- `.runs/base/` is the orchestrator's checkout of the base; do not touch it.
- Dependencies are installed in the worktree.

## Working copies

Your directory for working copies is `.runs/executor-25/` of the worktree. The rule, word for word:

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

## Report

Write your full report to `.runs/task-cycles/katalog-przedmiotow/reports/executor-25-report.md`, as your method gives it. That file is the input of the cycle's scripts (`.the-way/task-cycle/remarks_check.py` reads it), so write it as a file. Return your status, your commits, a one-line check result and the path of the report.
