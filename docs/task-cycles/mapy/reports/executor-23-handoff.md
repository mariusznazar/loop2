# Handoff — slice 23 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `032544f2`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-23/`. Report path: `.runs/task-cycles/mapy/reports/executor-23-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-23-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `032544f2`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
- Tests that fail on the base and that no *Goal* names are not yours; you measure each failing test on the slice's base as `slice.md` gives; the handoff lists none.
- The outside sources: mockup M is `the file mapy.html in the author's private notes`, the notes of the agreed look `ustalenia_makiet_interfejsu_loop2.md` beside it, the sample pictures `a folder of the author's private notes`. Where your *Read* gives a range of mockup M, read exactly that range; where your slice changes a look, measure the game against the mockup's values and say what you measured.

## Limits on running checks

The product's full gate (`npm test` with no file argument, the CI run, `task-cycle/gate_times.py`) is held back until the day advisor's start signal; no agent of this cycle runs it, and your *Checks* name none. Focused checks, the invariant tests your *Checks* name and the walk through the running game are not held back.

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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `032544f2`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-329: `foundations/decisions.md:11578-11602`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 23 — the other tests of the page that send or read through Mapy

- **Goal:** `tests/view/uncaught-failure.test.mjs` (an error at the send opens no map run, at
  `#/mapy/forest`), `tests/view/chronicle-game.test.mjs` (a send from the page of Las) and
  `tests/view/judging-cache-page.test.mjs` (the mark beside the list „Program” after a page opens)
  reach the button, the list and the mark through the card „Wyślij na wyprawę” — „Wejdź jako {imię}
  →” in place of „Wejdź” and of its label „Wejdź: {imię}, mapa {mapa}”, the list and mark of the card
  in place of „.maps-who-program .maps-who-mark” — each case keeping what it checks, each change
  naming the entry that forces it. No walk: the screen does not change.
- **Change:** `tests/view/uncaught-failure.test.mjs` · `tests/view/chronicle-game.test.mjs` ·
  `tests/view/judging-cache-page.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:46-46` To do ·
  Foundation entries, rows 3 and 38 · `guidelines/coding.md` · `guidelines/testing.md` ·
  the part Slice 18 made, src/browser/view/send-card.tsx ·
  `tests/view/uncaught-failure.test.mjs:440-520` the case of an error at the send
- **Model:** cheaper
- **Risk:** none
- **Checks:** `npm test -- tests/view/uncaught-failure.test.mjs` · `npm test -- tests/view/chronicle-game.test.mjs` ·
  `npm test -- tests/view/judging-cache-page.test.mjs` ·
  `node node_modules/prettier/bin/prettier.cjs --check` on the three files
- **Depends on:** Slice 22 · Foundation entries, rows 3 and 38

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Gdy postać wybrana w karcie „Wyślij na wyprawę” przestaje dawać się wybrać, jak po „Puść w pętlę”, wybór przechodzi na pierwszą postać w kolejności D-54, którą da się wybrać, jak przy otwarciu karty, a karta pokazuje jej program i jej linie. [entry: D-329]
- row 5 — Gdy żadnej postaci nie da się wybrać, bo każda jest w pętli zarobkowej albo w ręcznym przejściu, albo gdy drużyna jest pusta, karta stoi bez wyboru: kafelki stoją przygaszone, każdy z tym, gdzie jest postać, lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją, a główny przycisk stoi na swoim miejscu nieaktywny jako „Wejdź →” bez imienia; pusta drużyna ma w karcie swoje zdanie; pasek przypięty do dołu ekranu telefonu stoi wtedy z nieaktywnym „Wejdź →”, bez imienia i bez programu. [entry: D-329]
- row 7 — W układzie komputera karta „Wyślij na wyprawę” jest przytrzymana w oknie zawsze, bez względu na wysokość lewej kolumny, i nigdy nie jest wyższa od okna: jej górna część — kafelki, „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — stoi w oknie w całości, a wynik oceny pod przyciskami dostaje resztę wysokości okna i przewija się we własnym obszarze, gdy jest dłuższy; gdy sama górna część nie mieści się w oknie, cała karta przewija się w sobie. [entry: D-504]
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 16 — Linia kafelka postaci w karcie „Wyślij na wyprawę”, której nie da się wybrać, ma przed „ · wskrzeszenia {u} z {c}” (D-217) słowa stanu z D-447 i D-244, skrócone do mapy, bez minuty i liczb pętli: „Przejście: {mapa}”, dopóki ręczne przejście tej postaci trwa albo czeka w pauzie, „Przejście: {mapa} · postać zginęła” albo „Przejście: {mapa} · mapa rozwiązana”, gdy się skończyło i czeka na „Restart” albo „Zakończ”, i „Pętla: {mapa}”, gdy postać jest w pętli zarobkowej. [entry: D-505]
- row 18 — Linia kafelka postaci w karcie „Wyślij na wyprawę” (D-329), także gdy bierze słowa „Przejście:” i „Pętla:” albo zakończenie „ · postać zginęła” lub „ · mapa rozwiązana” z linii D-447 (wiersz 16), nie jest linią tego, co postać robi (D-447), więc nie stoi przed nią kropka „●” (D-39). [entry: D-329]
