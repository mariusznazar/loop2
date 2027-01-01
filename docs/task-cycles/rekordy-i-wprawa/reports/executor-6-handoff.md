# Handoff: executor of slice 6

The user of this cycle has delegated intermediate choices to the orchestrator; no answer of the orchestrator is the user's approval.

- Worktree (work from its root, never from another checkout): `.runs/wt-slice-6`
- Method: `.the-way/task-cycle/change/SKILL.md` (`make-change`), your variant: "a slice, or the retry of a slice". Read it whole.
- Stage and boundary: slice 6 of the plan alone. Commit your work on the branch your worktree stands on; do not push, do not merge, do not start another slice.
- Base of the slice: `0c5b56a1c`
- Frozen task: `.runs/task-cycles/rekordy-i-wprawa/task.md` (the passages you need are copied below). Plan: `.runs/task-cycles/rekordy-i-wprawa/plan.md` (your section is copied below). No spec.
- Two questions at start: trust boundary — yes (the saved game readers of `src/browser/sim/`); irreversible operation — no.
- Directory for working copies: `.runs/executor-6/`
- Report path: `.runs/task-cycles/rekordy-i-wprawa/reports/executor-6-report.md`. This file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it), so write it as a file.
- `cycle.md` and the other files of the record directory are not yours to read, except the ones named here.
- The repository is public: no path and no title of a private note in any committed file or commit message. Do not write such a path into your report either.
- Commit messages in English, in the style of `git log`; `git add` by path, never `git add -A`.

## Limits of the user on this computer

- No run of the full set of tests, no run of the whole directories `tests/sim` or `tests/view`, no full gate. GitHub Actions runs them.
- Before any test or build, check that at least 5 GB of memory is free. Tests run in 2 processes (`--test-concurrency=2`).
- `tests/quality`, `npm ci` and larger batches of tests always run in the background through the shared queue: `python <the shared queue script> -- <command>`. Wait for a result with a loop that checks it, never with a fixed sleep.
- Code broken on purpose to try a test runs only with the test that has to catch it.

## The walk

Where your change alters what a user sees, walk through it in the running product as `.the-way/task-cycle/change/walkthrough.md` gives; no limit on checks below holds your walk back. The user's limits on the browser: headless only, never a window; one browser at a time on this computer, and only with at least 6 GB of memory free. Other agents and sessions work beside you: before you start a browser, take the lock by `mkdir .runs/browser.lock` in a loop that waits while it exists, and remove that directory by its full path as soon as your browser is closed.

## Your worktree

It is a side worktree of the task on the branch `slice/rekordy-6`, made for your slice beside other executors. It has no dependencies yet: first run `npm ci` in it through the shared queue. Commit on that branch; the orchestrator moves your commits to the task branch. Do not touch the task worktree or another side worktree.

## Your section of the plan

### Slice 6 — the records on the strip „Podróż” and on the page of a journey

- **Goal:** The strip „Podróż” on the screen Mapy shows „{imię} · najdalej 31 kafelków · najdalej z powrotem 18”,
  the name emphasised, in place of „Las · Pustkowie · Martwa strefa”; while the shown character's „Najdalej” is 0 the
  names of the lands stay. The numbers are the `farthest` and `farthestReturn` of a character, which Slice 2 put in the
  game state. The character whose records the strip shows is the one picked in the switch; with „Cała drużyna” picked, or with no switch, the one with the largest „Najdalej”, and of equal ones the first in the order of the team. A pure function of `src/browser/view/journey-strip.tsx` finds it from the team and the picked character, and `src/browser/view/maps-screen.tsx` hands it both. The search does not change the strip, and its button works as before. On a computer the
  records stand to the left of the button, on a phone above it. The page of a journey has, above the section
  „Krainy”, the section „{imię} w podróży” of the character picked in the card „Wyślij w podróż”: two lines, „najdalej” and „najdalej z
  powrotem”, each with its number as „18 kafelków od obozu”, 0 included; under them „Wprawę daje tylko to, co {imię}
  zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, where the number is „Najdalej z powrotem”, and at 0 „Wprawę daje wszystko, co
  {imię} zrobi poza obozem, jeśli wróci.”; no section where the card has no picked character; on a phone it
  stands under the card and above „Krainy”. It looks as a card of the page of a map does, a label and its value in
  each line, and the sentence in `text-secondary`. The slice walks through its visible change itself, in the real game on a computer (1280 × 720 px) and in the phone layout (360 × 740 px, touch), on a composed game state, with the measures of the skill `loop2-play`: nothing scrolls to the side and no text leaves its place. The slice may be made beside Slices 3, 4, 5, 7, 8 and 9.
- **Change:** `src/browser/view/maps-screen.tsx` · `src/browser/view/journey-strip.tsx` · `src/browser/view/journey-page.tsx` · `src/browser/journey-strip.css` · `src/browser/journey-page.css` · `tests/view/journey-strip.test.mjs` · `tests/view/journey-page.test.mjs`
- **Read:** `.runs/task-cycles/rekordy-i-wprawa/task.md:42-52` To do, items 7-8 · `.runs/task-cycles/rekordy-i-wprawa/task.md:71-75` Acceptance criteria · `.runs/task-cycles/rekordy-i-wprawa/task.md:84-89` Questions to settle, 2 · `.runs/task-cycles/rekordy-i-wprawa/task.md:179-179` Settlements to record, 2 · `.runs/task-cycles/rekordy-i-wprawa/task.md:184-184` Settlements to record, 7 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `guidelines/styleguide-browser-view.md` · `src/browser/AGENTS.md` ·
  `src/browser/view/maps-screen.tsx:305-466` MapsView · `src/browser/view/card-pick.ts` · `src/browser/view/journey-words.ts` ·
  `.claude/skills/loop2-play/SKILL.md:31-115` sections Start the game and Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:186-362` section Check the phone layout · `.claude/skills/loop2-play/SKILL.md:498-572` section Compose a game state · `.claude/skills/loop2-play/SKILL.md:755-807` section Show a screenshot to the human · `.claude/skills/loop2-play/SKILL.md:865-881` section End the check ·
  Foundation entries, rows 15 and 16
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing tests come first, in `tests/view/journey-strip.test.mjs` (the picked character; the whole team with the largest
  and with equal records; one character and no switch; a shown character at 0; the search; the test that holds the switch to change nothing is
  changed on the ground of Foundation entries, rows 15 and 16) and in `tests/view/journey-page.test.mjs`
  (both records, both sentences, no picked character, another pick). Then `npm run build` and
  `node --test --test-concurrency=2 tests/view/journey-strip.test.mjs tests/view/journey-page.test.mjs tests/view/maps-who.test.mjs tests/view/maps-screen.test.mjs`;
  `npm run typecheck`; `npx eslint <changed files>` and `npx prettier --check <changed files>`; `python -B .the-way/elements/common/foundation_check.py`, whose only errors may be those Slice 1 left; the walk. The limits of the user on checks: no full run of the tests and no run of the whole directories `tests/sim` or `tests/view` on this computer (GitHub Actions runs them); only the files named here; `tests/quality`, `npm ci` and a batch of more than about five test files go through the computer's shared queue of heavy commands, `heavy.py -- <command>` at the path the handoff gives, in the background, with two test processes, and only with at least 5 GB of memory free; wait for a result with a loop that checks it, never with a fixed sleep; code broken on purpose is run only with the test that has to catch it.
- **Depends on:** Slice 2 · Foundation entries, rows 15 and 16

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 15 — D-1013 — the switch also picks whose records the strip shows — D-1013
- Foundation entries, row 16 — D-1470 — the records on the strip and the section of the character on the page — D-1470

## Entries the foundation step wrote for the rows of the plan

- row 15: D-1013

## Current ranges of the foundation entries it names

Where these differ from the ranges in the plan, these hold.

- `foundations/decisions.md:13666-13684` D-1013

## Passages of the task it names

#### task.md:42-52

7. **Pas „Podróż” na ekranie Mapy** pokazuje „{imię} · najdalej 31 kafelków · najdalej z powrotem 18” w miejscu napisu „Las · Pustkowie · Martwa strefa”:
   - postaci wybranej w przełączniku nad zakładkami;
   - przy „Cała drużyna”, a także gdy przełącznika nie ma, postaci z największym „Najdalej”, a przy równych pierwszej w kolejności drużyny;
   - gdy „Najdalej” pokazywanej postaci to 0, zostaje napis z nazwami krain.

   To zmienia ustalenie zadania pierwsza-podroz, że przełącznik postaci nie zmienia pasa. Wyszukiwarka dalej go nie zmienia, a przycisk pasa działa jak dotąd.
8. **Strona podróży** ma nad sekcją „Krainy” sekcję „{imię} w podróży” o postaci wybranej w karcie „Wyślij w podróż”:
   - dwa wiersze, „najdalej” i „najdalej z powrotem”, każdy z liczbą w postaci „18 kafelków od obozu”, także gdy jest to 0;
   - pod nimi zdanie „Wprawę daje tylko to, co {imię} zrobi dalej niż 18 kafelków od obozu, jeśli wróci.”, a przy progu 0 „Wprawę daje wszystko, co {imię} zrobi poza obozem, jeśli wróci.”;
   - gdy w karcie nie ma wybranej postaci, sekcji nie ma;
   - na telefonie sekcja stoi pod kartą wysyłania, nad „Krainy”.
#### task.md:71-75

### Acceptance criteria

- W prawdziwej grze, na komputerze i na telefonie 360 × 740: pierwszy powrót daje wprawę i rekord, powrót z bliższej podróży nie daje wprawy, a śmierć dalej niż „Najdalej” podnosi tylko „Najdalej”. Żaden z ekranów z punktów 6–10 nie przewija się w bok, a żaden napis nie wychodzi poza swoje miejsce.
- W prawdziwej grze postać z wolnym punktem kupuje stopień, gdy jej podróż idzie, a test pokazuje, że działa on w tej samej podróży. „Cofnij” jest wtedy nieaktywne, a ekran mówi dlaczego.
- Wprawa z przejścia mapy i z pętli oraz ich ekrany działają jak przed zmianą.
#### task.md:84-89

- 2. Czyje rekordy pokazuje pas „Podróż” na ekranie Mapy?
  - Answer: Postaci z przełącznika, a przy „Cała drużyna” tej, która zaszła najdalej; dopóki pokazywana postać nigdzie nie była, zostają nazwy krain. Przyjęty koszt: przy całej drużynie nie widać pozostałych postaci.
  - Not chosen:
    - przy „Cała drużyna” linia dla każdej postaci — pas rośnie, a na telefonie spycha mapy w dół
    - przy „Cała drużyna” bez rekordów — w domyślnym widoku gracz ich nie widzi
  - Source: doradca dnia w imieniu Mariusza, niepotwierdzone przez Mariusza, 2027-01-01: „2 a” i „zapisz w opisie jawnie, że zmienia ustalenie zadania 4 o przełączniku i pasie”.
#### task.md:179-179

| 2 | Pas „Podróż” pokazuje rekordy postaci z przełącznika, a przy „Cała drużyna” tej, która zaszła najdalej, i nazwy krain, gdy ta postać nigdzie jeszcze nie była. | sentence of D-1470 i D-1013 | pytanie 2 | pas niezależny od przełącznika, jak po zadaniu 4 |
#### task.md:184-184

| 7 | Strona podróży mówi o wybranej postaci oba rekordy i to, za co dostanie wprawę. | sentence of D-1470 | pytanie 6 | zdanie o wprawie w karcie wysyłania |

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
