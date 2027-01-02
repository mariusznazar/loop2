# Handoff — executor of slice 23

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `7a95e22f04735f6e08879ae042ddaa4c623ab7eb`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-23-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-23/`.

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

The line *Read* is given under "What to read" with the current ranges; The order of the slices was changed: slices 6, 14 and 18 are made last, so a slice
named in "Depends on" may not be made yet; it shares files with yours, not content.

### Slice 23 — the styleguide, with the code and the comments its sentences speak of

- **Goal:** The comment of `focusContainer` in `src/browser/view/screen-registry.ts` and the name of the test „leaves the ring to the browser” in `tests/view/screen-focus.test.mjs` say that the code asks for the ring when the control that held the focus before showed it, and that a screen opened by a key shows none when the pressed button went with the screen before, as „Wejdź” on Mapy. The styleguide says the same where it names „Spróbuj ponownie” as the only exception, at the rules Visible focus and Focus does not fall to the page, and the *Good* of Visible focus no longer says that the container holds the focus after a mere reload: it takes it at the next change of the address. The rest of *To do* 8 stands there too: the role `page` covers the bar under the ring of the switch of the pace; a window taller than the screen scrolls inside, at the point that begins „Gdy długie zdanie o stracie zostawia oknu mniej miejsca”; „w telefonie każda ich część” does not cover the bar of tabs, as the comment in `src/browser/view/run-screen.tsx` then says too; the *Good* of the drawings page says that the rows follow the choice of the map, and the sentences on its layout do not cite D-396 as a rule of that page; and the rule of Foundation entries, row 1, written before slice 1, is read beside these and stays. The comment of `--text-label` in `src/browser/tokens.css` names a number or measure beside the content too, as D-40 and the row of the table of roles do now. The comment at `--scene-sky` in `src/browser/tokens.css` names the true source of the colour, the designer's picture, as the review of pull request #237 found (its words „read from no place” are wrong), in the form the other values read from a picture have; the value stays.
- **Change:** `guidelines/styleguide-browser-view.md` · `src/browser/view/screen-registry.ts` · `src/browser/view/run-screen.tsx` · `tests/view/screen-focus.test.mjs` · `src/browser/tokens.css`
- **Read:** see below
- **Model:** same — the sentences on the ring have to agree in the code, a test and two rules of the styleguide
- **Risk:** none
- **Checks:** `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/view/screen-focus.test.mjs` · `npm test -- tests/view/run-screen.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 9

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca. — the rule "A number stays with its unit or noun" of guidelines/styleguide-browser-view.md

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — A number is joined to its unit or noun by a no-break space, in the whole browser view — the rule "A number stays with its unit or noun" of guidelines/styleguide-browser-view.md

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `guidelines/testing.md`
- `guidelines/styleguide-browser-view.md`
- `guidelines/coding-browser-module.md`
- `src/browser/AGENTS.md`
- Foundation entries, row 1 — the rule "A number stays with its unit or noun" of guidelines/styleguide-browser-view.md
- `src/browser/tokens.css:215-250` token --scene-sky
- `src/browser/view/knowledge-card-facts.ts:20-40` the joining of a number and its unit

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 51-57 (To do):

8. Przewodnik wyglądu, `guidelines/styleguide-browser-view.md`:
   - (loop2#236, punkt 2) Rola `page` w tabeli ról obejmuje też pasek pod obwódką fokusu przełącznika tempa.
   - (loop2#236, punkt 3) Punkt, który zaczyna się od „Gdy długie zdanie o stracie zostawia oknu mniej miejsca”, mówi, że okno wyższe od ekranu przewija się w środku.
   - (loop2#219-13) „w telefonie każda ich część” nie obejmuje paska zakładek; to samo poprawia komentarz w `src/browser/view/run-screen.tsx`.
   - (loop2#213-8) Wiersz *Good* reguły o fokusie nie mówi, że kontener ma fokus po samym przeładowaniu; bierze go przy następnej zmianie adresu.
   - (loop2#207-2) Dochodzi reguła, że liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca. Kod tak robi (`src/browser/view/knowledge-card-facts.ts`), a dziś nie mówi tego żaden zapis.
   - (loop2#243, N1 i M5) Wiersz *Good* strony rysunków mówi, że wiersze idą za wyborem mapy, a zdania o jej układzie nie powołują się na D-396 jak na regułę tej strony.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 60-60 (To do):

   - (loop2#237) Komentarz przy `--scene-sky` w `src/browser/tokens.css` nazywa prawdziwe źródło koloru, a długi wiersz opisu w `tests/invariants/test_application_build_output.py` jest złamany.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 63-63 (To do):

   - (loop2#213-7) Komentarz `focusContainer` w `src/browser/view/screen-registry.ts` i nazwa testu „leaves the ring to the browser” w `tests/view/screen-focus.test.mjs` mówią, że kod prosi o obwódkę, gdy pokazywała ją poprzednia kontrolka.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 77-77 (To do):

14. (loop2#213-6) Gra zostaje. Przewodnik wyglądu, tam gdzie mówi o „Spróbuj ponownie” jako o jedynym wyjątku, mówi, że ekran otwarty klawiszem nie pokazuje obwódki, gdy naciśnięty przycisk zniknął razem z poprzednim ekranem, na przykład „Wejdź” na ekranie Mapy. Tak samo mówi komentarz `focusContainer` z punktu 9.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 219-219 (Settlements to record):

| 1 | Liczbę łączy z jednostką albo rzeczownikiem spacja nierozdzielająca. | guidelines: styleguide | „To do” 8, loop2#207-2; przyjął doradca dnia za autora 2027-01-01: „oba ustalenia tak”, niepotwierdzone przez autora | czy reguła obejmuje cały widok, czy tylko karty Wiedzy, których kod dziś jej używa |
