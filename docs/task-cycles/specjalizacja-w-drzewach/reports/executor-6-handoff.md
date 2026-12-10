# Handoff: executor of slice 6

You are a stage agent of one task cycle of the-way. The person who requested the cycle has delegated intermediate choices to the orchestrator; no go-ahead you get is that person's approval.

## Where you work

- Worktree (work from its root): `the task's worktree`
- Branch `task/specjalizacja-w-drzewach`; your slice starts at its present head. Dependencies are installed (`npm ci`).
- Your directory for working copies: `.runs/executor-6/`
- Your report: `.runs/task-cycles/specjalizacja-w-drzewach/reports/executor-6-report.md`. This file is an input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it. If the write is refused, return the whole report as your answer.

## Your stage

Make slice 6 of the plan. Method: `.the-way/task-cycle/change/SKILL.md`, read whole, in the variant "a slice, or the retry of a slice"; a file it names, only when the step that names it comes. Boundary: this slice and nothing more; commit your work by path in this repository's commit style and leave the worktree clean. Questions go to the orchestrator, never to the human.

`cycle.md` and the other files of the cycle's record directory — other agents' handoffs, reports and findings — are not yours to read, beyond those this handoff names.

## Rules of the cycle for your run

- Every path you edit lies under the worktree above; the main checkout `the repository's main checkout` outside `.runs/worktrees/` is another session's. Every scratch file stands in your directory for working copies.
- Write your report file yourself at the path above: the cycle's scripts read it, which is the case a general note against report files leaves open.
- Read what your *Read* names before you change code. `foundation_check.py` reads only files git tracks: run it after staging a new file.

- Do not run the product's full gate (`npm test` with no file): the orchestrator holds it back until a start signal. This holds back the full gate alone — not the focused tests (`npm test -- <file>`), not your walk through the running game.
- Your report holds each check with its command and exit code, for each failing test its result on your slice's base, your own-work check, **Other places that state what changed**, **Unread material** and **Searches not found or unclear** (each `none` where nothing), as your method gives them. Return your status, your commits, a one-line check result and the report's path.

## Notes of the orchestrator for this slice

- Done before you: the foundation step and slices 1-5 (head `aafe7184`): „Kontra” (branch id `counter`) deals its damage at „Odskocz” without a shield; „Parowanie” and „Podcięcie” weaken the creature's next blow.
- `tests/sim/spells-data.test.mjs` is in your Change for the one number your section names.
- Your walk shows: the paragraph of a fight with „Odskocz” and „Kontra”, with no shield and with a shield, in both layouts; and, since an earlier slice could not reach it, one fight in which a creature's blow is weaker after „Uderz” with „Parowanie” or „Kopnij” with „Podcięcie” (a bite of the wolf lower than 7). Run the product as `.the-way/task-cycle/change/walkthrough.md` gives. A composed state that reached a wolf fight: a warm character on „Las — głębiej”, saved in minute 220 of the map run (`reports/executor-5-report.md` is not yours to read; compose with the play skill's „Compose a game state”).

## Your section of the plan (word for word)

### Slice 6 — the paragraph of an encounter shows the damage of „Kontra”

- **Goal:** A turn of „Odskocz” whose recorded damage is above 0, which „Kontra” alone gives, reads the
  creature's health after it as a strike does („Mag odskakuje: wilk 20/24”); with no damage it stays „Mag
  odskakuje”; where the damage ends the fight, the words of the result follow it as after a blow
  („Mag odskakuje: wilk 0/24 · Wilk pokonany.”). The comment of the field `damage` in
  `src/browser/sim/types.ts` says that „Odskocz” with „Kontra” deals damage. Written first: the cases in
  `tests/view/combat-line.test.mjs`. Walk in the running game: the paragraph of an encounter with „Kontra”
  with no shield and with a shield, in both layouts.
  `tests/sim/spells-data.test.mjs` fails on this slice's base: it expects 7 preview units with three forms and the data hold 10 since „Parowanie”, „Podcięcie” and „Kontra”. Set the expected number to the data's 10.
- **Change:** `src/browser/view/combat-line.ts` · `src/browser/sim/types.ts` · `tests/view/combat-line.test.mjs` ·
  `tests/sim/spells-data.test.mjs`
- **Read:** `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93-93` To do ·
  Foundation entries, row 6 · `foundations/decisions.md:7416-7449` D-147 ·
  `foundations/invariants.md:236-246` content-identifiers · `foundations/part_map.md:3-33` browser-view ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` ·
  `src/browser/AGENTS.md` · `guidelines/styleguide-browser-view.md:12-67` Roles; Each role in its meaning ·
  `guidelines/styleguide-browser-view.md:689-711` Nothing scrolls to the side in the phone layout ·
  `guidelines/styleguide-browser-view.md:766-793` A change is checked in both layouts ·
  `.claude/skills/loop2-play/SKILL.md`
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing cases of `tests/view/combat-line.test.mjs` first ·
  `npm test -- tests/view/combat-line.test.mjs` · `npm test -- tests/view/combat-line-spells.test.mjs` ·
  `npm test -- tests/invariants/test_content_identifiers.py` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 5

Rows of the task's *Settlements to record* that the section above names:
- row 14 — „Uderz” z kupionym „Parowaniem” i „Kopnij” z kupionym „Podcięciem” ustawiają osłabienie następnego ciosu stworzenia, które nie daje wprawy Uniku, a „Odskocz” z kupioną „Kontrą” zadaje też stworzeniu obrażenia. — entry: D-144
- row 16 — „Kontra” działa tylko u postaci bez tarczy w drugiej ręce: z tarczą „Odskocz” nie zadaje obrażeń, a gracz wybiera między tarczą a „Kontrą”. — entry: D-144

## Foundation entries as they stand now

The ranges of the plan's *Read* were taken before the foundation step; these current ranges hold. Read each entry whole.

- D-147: `foundations/decisions.md:7426-7459`
- D-144: `foundations/decisions.md:7272-7331`

The rows of the plan's *Foundation entries* your section names:

- Foundation entries, row 6: D-144 (changed)

The other entries of your *Read* (invariants, part map, glossary entries not listed here) stand where the plan says.

## Passages of the task and the spec your *Read* names (word for word)

### `.runs/task-cycles/specjalizacja-w-drzewach/task.md:93-93`

     - „obrażenia przy odskoku”: „Odskocz” z kupioną „Kontrą” zadaje też stworzeniu liczbę gałęzi obrażeń za każdy kupiony stopień (11.3 a), w chwili odskoku; te obrażenia mogą skończyć walkę jak cios (D-146), nie zużywają broni (D-145: „with each strike it deals”), nie dają wprawy poza tą, którą „Odskocz” daje dziś, i liczą się w obrażeniach zadanych stworzeniu, które zapamiętuje ocena. Akapit walki (D-147: „each action and its outcome in order”) pisze po „Odskocz” z „Kontrą” zdrowie stworzenia, jak po ciosie — „Mag odskakuje: wilk 20/24” — a bez „Kontry” zostaje „Mag odskakuje” (`characterTurnWords` w `src/browser/view/combat-line.ts`, z testem w `tests/view/combat-line.test.mjs`); gdy obrażenia „Kontry” kończą walkę, po nich stoi wynik walki, jak po ciosie, który ją kończy: „Mag odskakuje: wilk 0/24 · Wilk pokonany.”. Komentarz pola `damage` w `src/browser/sim/types.ts` („0 for one that deals none, „Odskocz”, „Ucisk” and „Załóż””) mówi, że „Odskocz” z kupioną „Kontrą” zadaje obrażenia. „Kontra” rani tylko wtedy, gdy postać nie ma tarczy w drugiej ręce w chwili odskoku (Q13 b) — tarczę czyta się tak, jak czyta ją dziś `shieldReduction` w `src/browser/sim/worn.ts`: tarcza w plecaku się nie liczy, a tarcza, która pękła wcześniej w tej walce, nie stoi już w drugiej ręce; z tarczą „Odskocz” działa jak dziś, bez obrażeń, a akapit walki pisze „Mag odskakuje”. Warunek stoi w opisie gałęzi, którą gracz czyta na ekranach Postać i Wiedza.

## Working copies (word for word from the cycle)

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
