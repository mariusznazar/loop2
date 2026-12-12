# Handoff — slice 20 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `a571a81b`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-20/`. Report path: `.runs/task-cycles/mapy/reports/executor-20-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-20-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `a571a81b`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back; your slice changes what a user sees, so its walk runs the product as `task-cycle/change/walkthrough.md` gives, with the browser, at both sizes the *Goal* names.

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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `a571a81b`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-329: `foundations/decisions.md:11578-11602`
- D-243: `foundations/decisions.md:10082-10145`
- D-245: `foundations/decisions.md:10168-10205`
- D-490: `foundations/decisions.md:10472-10492`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 20 — the card „Wyślij na wyprawę”: the earning loop, the focus and hint 1

- **Goal:** In the card, beside „Oceń na 12 ziarnach”, „Puść w pętlę” stands only while the picked
  character has completed the map itself (D-490), the action of a section, with „Pętla nic nie zarobi
  do skrzynki” in `warning` beside it where the list „Wynieś” is empty (D-326); its click judges anew,
  starts the earning loop at once where all twelve seeds are solved, and otherwise shows the result,
  „Na {k} z 12 ziaren program mapy nie rozwiązuje.” in `warning` above it and „Puść mimo to”, whose
  second click starts the loop (D-243; Foundation entries, rows 3, 20, 22, 30 and 38). Once the loop
  starts, the tile of that character dims and the pick passes on (Slice 17's rule), and the focus
  follows Choices, „focus after the loop”: „After „Puść w pętlę”, or „Puść mimo to”, starts the
  earning loop, the focus stands on the tile of the character the pick passed to, and, where no
  character takes a pick, on the heading „Wyślij na wyprawę” of the card, which takes the focus then
  and stands in no order of the keyboard otherwise.” The screen asks the page no more for „Zatrzymaj”,
  which the card has not, and `src/browser/view/maps-entry.ts` drops it. Hint 1 (`whoGoes`) stands at
  the list „Program” of the card, at the moment of the page of an open map, until task 6 replaces it
  (task To do 15; D-482), its identifiers kept (Choices, „hint identifiers”), the comments of
  `src/browser/sim/data/hints.ts` saying where it stands. Written first: these cases in
  `tests/view/send-card.test.mjs` and `tests/view/hints-maps-screen.test.mjs`, the loop's and the
  focus's cases of `tests/view/maps-screen.test.mjs` moved, each change naming the entry that forces
  it. The walk covers „Puść w pętlę” with all seeds solved and with one unsolved, „Puść mimo to”, the
  pick passing on and the card with no pick after it, the focus after each, and hint 1 in both layouts.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/maps-screen.tsx` ·
  `src/browser/view/maps-entry.ts` · `src/browser/sim/data/hints.ts` · `tests/view/send-card.test.mjs` ·
  `tests/view/maps-screen.test.mjs` · `tests/view/hints-maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:46-46` To do · `.runs/task-cycles/mapy/task.md:57-58` To do ·
  `.runs/task-cycles/mapy/task.md:64-64` To do · `.runs/task-cycles/mapy/task.md:251-251` Questions carried to cycle ·
  Foundation entries, rows 3, 20, 22, 30 and 38 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/coding-content-data.md` ·
  `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1195-1212` Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `guidelines/styleguide-browser-view.md:2173-2254` Hints of the tutorial ·
  `src/browser/view/hint-reading.ts` · `src/browser/view/controls/react-hint.tsx:1-80` the frame of a hint at its element ·
  `tests/view/maps-screen.test.mjs:1-232` the head of the file ·
  `tests/view/maps-screen.test.mjs:1033-1080` · `tests/view/maps-screen.test.mjs:1383-1423` ·
  `tests/view/maps-screen.test.mjs:2418-3008` the cases of the earning loop and of the focus ·
  `.the-way/task-cycle/change/walkthrough.md`
- **Model:** same — raised from `cheaper` by the orchestrator in the review of the plan: the focus after the loop is a rule of the styleguide that the document imitation does not prove, and hint 1 moves
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/view/hints-maps-screen.test.mjs` · `npm test -- tests/view/hint-tracker.test.mjs` ·
  `npm test -- tests/sim/hints.test.mjs` · `npm run typecheck` · `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  the walk of the loop, the focus and hint 1 in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 19 · Foundation entries, rows 3, 20, 22, 30 and 38

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Gdy postać wybrana w karcie „Wyślij na wyprawę” przestaje dawać się wybrać, jak po „Puść w pętlę”, wybór przechodzi na pierwszą postać w kolejności D-54, którą da się wybrać, jak przy otwarciu karty, a karta pokazuje jej program i jej linie. [entry: D-329]
- row 5 — Gdy żadnej postaci nie da się wybrać, bo każda jest w pętli zarobkowej albo w ręcznym przejściu, albo gdy drużyna jest pusta, karta stoi bez wyboru: kafelki stoją przygaszone, każdy z tym, gdzie jest postać, lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją, a główny przycisk stoi na swoim miejscu nieaktywny jako „Wejdź →” bez imienia; pusta drużyna ma w karcie swoje zdanie; pasek przypięty do dołu ekranu telefonu stoi wtedy z nieaktywnym „Wejdź →”, bez imienia i bez programu. [entry: D-329]
- row 7 — W układzie komputera karta „Wyślij na wyprawę” jest przytrzymana w oknie zawsze, bez względu na wysokość lewej kolumny, i nigdy nie jest wyższa od okna: jej górna część — kafelki, „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — stoi w oknie w całości, a wynik oceny pod przyciskami dostaje resztę wysokości okna i przewija się we własnym obszarze, gdy jest dłuższy; gdy sama górna część nie mieści się w oknie, cała karta przewija się w sobie. [entry: D-504]
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 16 — Linia kafelka postaci w karcie „Wyślij na wyprawę”, której nie da się wybrać, ma przed „ · wskrzeszenia {u} z {c}” (D-217) słowa stanu z D-447 i D-244, skrócone do mapy, bez minuty i liczb pętli: „Przejście: {mapa}”, dopóki ręczne przejście tej postaci trwa albo czeka w pauzie, „Przejście: {mapa} · postać zginęła” albo „Przejście: {mapa} · mapa rozwiązana”, gdy się skończyło i czeka na „Restart” albo „Zakończ”, i „Pętla: {mapa}”, gdy postać jest w pętli zarobkowej. [entry: D-505]
- row 18 — Linia kafelka postaci w karcie „Wyślij na wyprawę” (D-329), także gdy bierze słowa „Przejście:” i „Pętla:” albo zakończenie „ · postać zginęła” lub „ · mapa rozwiązana” z linii D-447 (wiersz 16), nie jest linią tego, co postać robi (D-447), więc nie stoi przed nią kropka „●” (D-39). [entry: D-329]

## From the orchestrator, after slices 18 and 19

- Reports yours to read: slice 18 `.runs/task-cycles/mapy/reports/executor-18-report.md`, slice 19 `reports/executor-19-report.md` and its fix `reports/fix-19-report.md`, and the review of the fix `reports/review-19-fix-report.md`. The card's code is `src/browser/view/send-card.tsx` and `src/browser/view/maps-screen.tsx` (the hook `useJudging` of slice 19 stands there).
- Slice 18 removed about 1500 lines of cases of the judging, the earning loop and the focus from `tests/view/maps-screen.test.mjs`: the old file stands at `git show bd4dffed:tests/view/maps-screen.test.mjs` and the removed cases are in `reports/executor-18-maps-screen-test-removals.diff`; the cases of the loop and of the focus are yours to write anew in `tests/view/send-card.test.mjs`, each with its `decision:` line.
- The line of the practice and „Oceń na 12 ziarnach” stand beside each other since the fix of slice 19 (the line has `flex: 1 1 0` and shrinks). The review of that fix noted: when „Puść w pętlę” joins the row, the line may shrink to a very narrow strip before the buttons wrap. Measure the row with both buttons at 1280 × 720 and 360 × 740 in your walk, say what you measured, and change the row's rule if the line becomes unreadable (the buttons wrap under one another before the line gets narrower than about 120 px).
- Hint 1: the rule „Hints of the tutorial” (slice 2, `guidelines/styleguide-browser-view.md`) puts the frame at the list „Program” inside the card's column; at the base of this slice the frame lies over the tiles and the heading of the card (slice 18's report). Move the hint as the rule says, measure in a real browser that the frame covers no tile and no button the pick needs, and where the rule's place cannot hold in the column, return it as a question with what you measured.
