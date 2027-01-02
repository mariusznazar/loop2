# Handoff — executor of slice 18

You are one agent of a task cycle of the-way. The orchestrator holds the delegation of the person
who requested the cycle; no answer you get is that person's approval.

## Worktree and method

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md`, variant "a slice, or the retry of a slice".
- Base of your slice: `ad9ec9d08f675b5b5afdaf197f9d61dec09d74da`, branch `task/nieaktualne-opisy-fundamentu`.
- The frozen task is `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md`, the plan `docs/task-cycles/nieaktualne-opisy-fundamentu/plan.md`; you open neither whole —
  what you need of them stands below. `cycle.md` and other files of the record are not yours.
- Git: English commit message with an emoji as in `git log`, `git add` by path.
- Report: `docs/task-cycles/nieaktualne-opisy-fundamentu/reports/slice-18-report.md`. It is the input of the cycle's scripts,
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

Your directory: `.runs/slice-18/`.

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

### Slice 18 — the tabs D-276 leaves to each screen, the browser test of the tabs and the refusals of pictures

- **Goal:** The ready words stand in the rows of the task named in *Read*; they are taken word for word, and only what joins them to the sentence is the executor's. D-276 no longer lists the tabs of each screen: its first sentence ends after „in the phone layout alike” with the statement that the decision of a screen names its tabs. Before the list goes, each pair is found in the decision of its screen — Siedziba in D-502, Postać in D-446, Mapy in D-325, Wiedza in D-416, the map run in D-311 and its phone layout in D-515 — by a search for the names in those entries, and a tab that none names stays named in D-276. No test quotes the list any more, since earlier slices shortened those lines; a search for „Drużyna and Skrzynka of Siedziba” in `tests/` shows it. The browser test of the tabs in `tests/browser/screen-acts.test.mjs` promises by its name that the bar stays on top and each tab within a tap, not that each tab is in sight, and it scrolls the page as the player's finger or wheel does, so that it fails where the page is locked against scrolling; the failing case, a page with `overflow: hidden`, is shown first. What the test checks changes, so D-75 and D-88 are among the decisions of the clause. Each refusal in `tests/png-check.test.mjs` asserts its reason and not the name of the file alone; the refusal of a directory named `*.png` by `checkSpriteFiles` and `checkPictureFiles` of `scripts/static-files.mjs` has a test; the file moves in `guidelines/testing.md` from *Files* of the recipe of integration tests to *Files* of the recipe of unit tests. In each decision this slice touches in its binding words, in *Verification* or in a test that holds it, the clause `tests:` leaves *Verification* (*To do* 2): first each part the clause names is matched with a test that carries a `decision:` line for it; a part whose test lacks the line gets one only where this slice changes that test file, and any other part with no such line goes to the unchecked parts, with what an agent compares. Nothing left gives `none`. Here that is D-75 and D-88. Every changed decision holds at most 600 binding words.
- **Change:** `foundations/decisions.md` · `tests/browser/screen-acts.test.mjs` · `tests/png-check.test.mjs` · `guidelines/testing.md`
- **Read:** see below
- **Model:** same — a test in a real browser that must fail for a locked page, beside a decision six screens rest on
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/browser/screen-acts.test.mjs` · `npm test -- tests/png-check.test.mjs` · `git ls-files -z -- ':!.the-way' | xargs -0 rg -U 'Drużyna\s+and\s+Skrzynka\s+of\s+Siedziba'` with no match in any file · `npm test -- tests/quality/test_quality_invariants.py`
- **Depends on:** Slice 5 · Slice 17

## What to read (ranges as the files stand now)

A file is read whole before you change it, save where it is too large for that: then by these
ranges and by search.

- `guidelines/coding.md`
- `.the-way/elements/decisions/template.md`
- `.the-way/elements/decisions/skill/SKILL.md`
- `foundations/decisions.md:5971-5990` D-276
- `foundations/decisions.md:1083-1096` D-75
- `foundations/decisions.md:1254-1267` D-88
- `foundations/decisions.md:13555-13571` D-502
- `foundations/decisions.md:5253-5272` D-446
- `foundations/decisions.md:13295-13317` D-325
- `foundations/decisions.md:5189-5214` D-416
- `foundations/decisions.md:14658-14681` D-515
- `scripts/static-files.mjs`
- `scripts/png-check.mjs`
- `tests/browser/local-game.mjs`
- `tests/browser/screens.mjs`

## Passages of the task and the plan

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 140-140 (Decisions in play):

- D-276 (F-55): „Drużyna and Skrzynka of Siedziba, Wyposażenie and Umiejętności of Postać, Krainy, Co daje and Postęp of Mapy, Czynności, Przedmioty, Stworzenia and Umiejętności of Wiedza, Kronika and Teren under the world of a map run and, in the phone layout, Program, Kronika, Plecak and Teren of a map run” → znika; zdanie mówi, że zakładki ekranu nazywa decyzja tego ekranu. Zanim zniknie, autor sprawdza, że każdy z tych ekranów ma taką decyzję; zakładki, których nie nazywa żadna, zostają w D-276. Testy, które cytują wyliczenie, cytują decyzję ekranu.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 68-68 (To do):

    - (loop2#242) Test zakładek w `tests/browser/screen-acts.test.mjs` obiecuje w nazwie pasek na górze i zakładki w zasięgu dotknięcia, a nie każdą zakładkę na widoku. Nie przechodzi, gdy strony nie da się przewinąć palcem, bo jest zablokowana.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 69-69 (To do):

    - (loop2#243, N2, N4 i N5) Przypadki odmowy w `tests/png-check.test.mjs` sprawdzają powód, a nie samą nazwę pliku; dziś plik stoi w przepisie testów integracyjnych w `guidelines/testing.md`, choć jest testem jednostkowym, więc przechodzi do pola *Files* przepisu testu jednostkowego; odmowa katalogu o nazwie z końcówką `.png` ma test.

From `docs/task-cycles/nieaktualne-opisy-fundamentu/task.md` lines 32-33 (To do):

1. Decyzje z „Decisions in play” dostają zmiany, które tam przy nich stoją. Linie `decision:` w testach, które cytują zmienione zdania, idą za nimi.
2. Człon `tests:` z pola *Verification* znika w decyzji, której zadanie zmienia zdania wiążące, samo *Verification* albo test, który trzyma jej zdanie, razem z jego linią `decision:`. Tak mówi szablon decyzji the way. Gdy zmienia się tylko uzasadnienie, *Rejected*, *Based on* albo *Relations*, człon zostaje. Zanim zniknie, autor sprawdza, czy każdą nazwaną w nim część trzyma test z linią `decision:`; część bez niej dostaje linię, a gdy testu nie ma, przechodzi do niesprawdzonych. Gdy nie zostaje niezmiennik ani niesprawdzona część, *Verification* to `none`.
