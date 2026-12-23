# Handoff — executor of slice 33

You are the executor of one slice of a planned change. The person who requested this cycle has delegated intermediate choices to the orchestrator; send questions to the orchestrator, never to the human.

- Worktree (work from its root): `the worktree of the task`, branch `task/zapisy-miedzy-wersjami`.
- Method: read whole `.the-way/task-cycle/change/SKILL.md`; your variant is "a slice, or the retry of a slice".
- Frozen task: `.runs/task-cycles/zapisy-miedzy-wersjami/task.md` (the passages your slice needs are copied below; you do not open the plan).
- Report path: `.runs/task-cycles/zapisy-miedzy-wersjami/reports/executor-33-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it).
- Your directory for working copies: `.runs/executor-33/`
- Commit by path on the branch, messages in English in the manner of `git log`. Do not push.
- Node tests run one run at a time: never start two test commands at once, and run your focused checks only, never the whole gate (`npm test` with no file) and no full `progression` measurement.
- Before you commit, run `npx prettier --check` and `npx eslint` on the files you changed; the whole gate fails on either.
- Trust boundary: yes for the load of a saved game state, the reader and `src/server/**`. No operation that cannot be undone.
- The other files of the record directory are not yours to read.

## Your slice, copied from the plan

### Slice 33 — the styleguide, the deploy skill and the last mentions of the old controls

- **Goal:** Nothing the repository keeps for its readers speaks of the pull or of „Zacznij od zera” any more.
  `guidelines/styleguide-browser-view.md` says of „Zacznij od nowa”, its window with fields and
  „Przywróć poprzedni zapis” what it said of the two old buttons, in *States of shared controls*, *The
  screen Programy* and *The list of accounts*, and says how an element that does not work in this
  version looks in a line of a rule, a field and the trip plan, as Slices 7, 9 and 10 made it; the
  block of the notice after carrying is described where the page's sentences are, if a rule names
  them. The comments of the list of accounts that take the old control for their pattern name the new
  one. The user sees nothing change. Slice 36 takes the deploy skill and the checks of the whole repository. From slice 22: the loop2-play skill (about line 458) says a refused document shows the discard sentence and a new game; a current-version one is now rescued. From slice 27: guidelines/styleguide-browser-view.md (about lines 316 and 1665) cites D-401, which is withdrawn; it cites the decision that stands in its place (cycle plan, Foundation entries, row 7).
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/view/accounts-screen.tsx` · `src/browser/accounts-screen.css` · `.claude/skills/loop2-play/SKILL.md`
- **Read:** `src/browser/AGENTS.md` · `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md`· `.claude/skills/loop2-deploy/SKILL.md:571-640` The previous-save privilege· `.the-way/product-guidelines/styleguide/SKILL.md` · `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md:344-345` Foundation entries, styleguide and deploy skill · `.runs/task-cycles/zapisy-miedzy-wersjami/task.md:59-59` To do, item 12 · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/accounts-screen.test.mjs` · `python -B .the-way/elements/common/foundation_check.py`, read for reports that name a file of this slice's *Change*: none may stand
- **Depends on:** Slices 27, 31 and 32 · Foundation entries, rows 2, 18, 19, 26, 27, 29 and 32

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 5 — Element programu, którego gra już nie ma, zostaje na swoim miejscu ze starą nazwą i powodem „nie działa w tej wersji: {nazwa}”, a jego reguła jest pomijana. — entry: D-547
- Settlements to record, row 7 — „Przywróć poprzedni zapis” zamienia obecną grę z poprzednią miejscami, a każdy reset odkłada najpierw obecną grę. — entry: D-544
- Settlements to record, row 8 — „Zacznij od nowa” kasuje wybrany zakres: Postacie, Skrzynka, Mapy, Odkrycia, Programy albo wszystko; „Odkrycia” wymuszają „Postacie”, a okno to pokazuje. — entry: D-402
- Settlements to record, row 9 — Przenoszenie działa dla każdego gracza, a „Zacznij od nowa” i przywracanie dla kont z uprawnieniem. — entry: D-400

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 2 — D-44 — the names of the two controls and their waiting, and a shared checkbox in its list of the shared controls, for the fields of the window „Zacznij od nowa” — D-44
- Foundation entries, row 7 — D-173 — an outing closed by carrying or a reset asks nothing — D-173
- Foundation entries, row 18 — D-400 — the privilege covers the restore and „Zacznij od nowa”; one place decides on each side — D-400
- Foundation entries, row 19 — D-402 — „Zacznij od nowa” with its scope, the save before every reset, the marked save of a partial one — D-402
- Foundation entries, row 26 — D-507 — the names of the destructive buttons — D-507
- Foundation entries, row 27 — D-514 — the waiting of the two controls — D-514
- Foundation entries, row 29 — „Przywróć poprzedni zapis” swaps the present game and the previous save, and every reset first puts the present game away; D-401 withdrawn — entry: D-544
- Foundation entries, row 32 — Gone elements — an element the game lacks stays in its place under its old name, is passed over, cannot be added, is not revived — entry: D-547

## Current ranges of the foundation entries

These hold where they differ from the ranges in the copied section. Read each whole.

- `foundations/decisions.md:9853-9888` D-173
- `foundations/decisions.md:5366-5386` D-44
- `foundations/decisions.md:4394-4412` D-400
- `foundations/decisions.md:4413-4435` D-402
- `foundations/decisions.md:5920-5936` D-507
- `foundations/decisions.md:5952-5966` D-514
- `foundations/decisions.md:4436-4454` D-544
- `foundations/decisions.md:9632-9650` D-547

## Passages the slice's Read names

### From `spec.md`, lines 344-345

- `styleguide-browser-view.md` — the two-button sentences and the window with fields.
- `.claude/skills/loop2-deploy/SKILL.md` — the description of the privilege.

### From `task.md`, lines 59-59

12. Reguła „Co robi autor zmiany kształtu zapisu” z *Context* wchodzi do `guidelines/coding-saved-game.md` (nagłówek „Wersja podnoszona razem z kształtem”), a pilnują jej testy z *Acceptance criteria*. Opis uprawnienia w `.claude/skills/loop2-deploy/SKILL.md` i zdania o dwóch przyciskach w `guidelines/styleguide-browser-view.md` i `guidelines/testing.md` mówią to, co gra robi po zmianie. Zmienia się też zdanie `guidelines/testing.md` (ok. wiersza 174) o tym, że dokument każdej poprzedniej wersji jest odrzucany: wersje od pierwszej przenoszonej są teraz przenoszone.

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
