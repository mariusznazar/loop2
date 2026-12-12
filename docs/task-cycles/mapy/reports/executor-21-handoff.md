# Handoff — slice 21 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `a21be41e`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-21/`. Report path: `.runs/task-cycles/mapy/reports/executor-21-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-21-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `a21be41e`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `a21be41e`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-329: `foundations/decisions.md:11578-11602`
- D-499: `foundations/decisions.md:5702-5720`
- D-274: `foundations/decisions.md:5544-5574`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 21 — the card held in the window, and the bar of the phone

- **Goal:** In the computer layout the card „Wyślij na wyprawę” is held in the window always, whatever
  the height of the left column — also where the left column is lower than the card the holding does
  not end at its end — and is never higher than the window: its upper part, the tiles, „Program”,
  „Wejdzie: …”, „Wejdź jako {imię} →”, the line of the practice, „Oceń na 12 ziarnach” and „Puść w
  pętlę”, stands whole in the window, the result of a judging under the buttons takes the rest of the
  window's height and scrolls in its own area when longer, and where the upper part alone does not fit
  the whole card scrolls in itself (Settlements to record, row 7). In the phone layout the card stands
  last on the page, in its flow, and a bar pinned at the bottom of the screen stands on the page at
  all times — a new `src/browser/view/maps-phone-bar.tsx` on `panel` with a line in `accent` at its top
  (Foundation entries, row 35) — with the name and the program of the picked character, each breaking
  in its line, and „Wejdź →” in the main look at the height of a plain button, which does what „Wejdź
  jako {imię} →” does; with no picked character the bar stands with the inactive „Wejdź →” and no name
  and no program, and while a manual map run waits or has ended „Wejdź →” stands inactive (task To do
  12-13; Settlements to record, row 5); the end of the page scrolls out from under the bar. The bar
  „Wejdź — wybierz postać” leaves with `src/browser/view/maps-choose-bar.tsx`, which is removed.
  Written first: these cases in `tests/view/send-card.test.mjs` — the bar's text, names and states,
  the card's area of the result — the bar's cases of `tests/view/maps-screen.test.mjs` removed, each
  removal naming the entry that forces it; what only a real browser shows is walked. The walk in a real
  browser at 1280 × 720 covers the card held while the page scrolls with several characters and an
  unfolded result, on a map with a long left column and on one with a short left column, and a team
  large enough that the upper part does not fit; at 360 × 740 the card last on the page, the bar in
  each of its states, the end of the page out from under it, and the measure of the phone layout.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/maps-phone-bar.tsx` ·
  `src/browser/view/maps-choose-bar.tsx` · `src/browser/view/maps-screen.tsx` · `src/browser/maps-screen.css` ·
  `tests/view/send-card.test.mjs` · `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:46-47` To do · `.runs/task-cycles/mapy/task.md:58-60` To do ·
  `.runs/task-cycles/mapy/task.md:618-618` Settlements to record ·
  Foundation entries, rows 3, 35, 38 and 41 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:801-990` Two layouts to A change is checked in both layouts ·
  `guidelines/styleguide-browser-view.md:1174-1212` A name typed by the player breaks in its row; Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  `tests/view/maps-screen.test.mjs:1-232` the head of the file ·
  `tests/view/maps-screen.test.mjs:758-871` the cases of the bar ·
  `.the-way/task-cycle/change/walkthrough.md` · `.claude/skills/loop2-play/SKILL.md` ·
  mockup M:112-130 the card and the bar · mockup M:332-333 the bar's markup
- **Model:** same — the holding of the card and the scroll of its areas are measured in a real browser at both sizes, which the document imitation does not prove
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm run typecheck` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  the walk at 1280 × 720 and 360 × 740, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 20 · Foundation entries, rows 3, 35, 38 and 41

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Gdy postać wybrana w karcie „Wyślij na wyprawę” przestaje dawać się wybrać, jak po „Puść w pętlę”, wybór przechodzi na pierwszą postać w kolejności D-54, którą da się wybrać, jak przy otwarciu karty, a karta pokazuje jej program i jej linie. [entry: D-329]
- row 5 — Gdy żadnej postaci nie da się wybrać, bo każda jest w pętli zarobkowej albo w ręcznym przejściu, albo gdy drużyna jest pusta, karta stoi bez wyboru: kafelki stoją przygaszone, każdy z tym, gdzie jest postać, lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją, a główny przycisk stoi na swoim miejscu nieaktywny jako „Wejdź →” bez imienia; pusta drużyna ma w karcie swoje zdanie; pasek przypięty do dołu ekranu telefonu stoi wtedy z nieaktywnym „Wejdź →”, bez imienia i bez programu. [entry: D-329]
- row 7 — W układzie komputera karta „Wyślij na wyprawę” jest przytrzymana w oknie zawsze, bez względu na wysokość lewej kolumny, i nigdy nie jest wyższa od okna: jej górna część — kafelki, „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — stoi w oknie w całości, a wynik oceny pod przyciskami dostaje resztę wysokości okna i przewija się we własnym obszarze, gdy jest dłuższy; gdy sama górna część nie mieści się w oknie, cała karta przewija się w sobie. [entry: D-504]
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 16 — Linia kafelka postaci w karcie „Wyślij na wyprawę”, której nie da się wybrać, ma przed „ · wskrzeszenia {u} z {c}” (D-217) słowa stanu z D-447 i D-244, skrócone do mapy, bez minuty i liczb pętli: „Przejście: {mapa}”, dopóki ręczne przejście tej postaci trwa albo czeka w pauzie, „Przejście: {mapa} · postać zginęła” albo „Przejście: {mapa} · mapa rozwiązana”, gdy się skończyło i czeka na „Restart” albo „Zakończ”, i „Pętla: {mapa}”, gdy postać jest w pętli zarobkowej. [entry: D-505]
- row 18 — Linia kafelka postaci w karcie „Wyślij na wyprawę” (D-329), także gdy bierze słowa „Przejście:” i „Pętla:” albo zakończenie „ · postać zginęła” lub „ · mapa rozwiązana” z linii D-447 (wiersz 16), nie jest linią tego, co postać robi (D-447), więc nie stoi przed nią kropka „●” (D-39). [entry: D-329]

## From the orchestrator, after slice 20

- The card is complete in its content (slices 18–20; their reports `.runs/task-cycles/mapy/reports/executor-18-report.md`, `executor-19-report.md`, `executor-20-report.md` are yours to read). This slice holds it in the window (D-504) and makes the bar of the phone.
- The orchestrator widens your *Change* by `src/browser/styles.css`: lines 236, 253 and 265 (at the base of the earlier slices) still give `.screen.maps-screen` two columns and a comment about the old two areas; slice 12 overrode them in `maps-screen.css`. Remove them from `styles.css` with `maps-choose-bar.tsx`, and say which rules went.
- At 1280 × 720 the card with a result unfolded was seen running below the window (slice 19's review): the sticky card with its own scroll is measured in a real browser in this slice, with several characters, the result of a judging unfolded, and a map with a short left column and one with a long one; say what you measured.
- Hint 1 clears the main button by 4 px at 360 px (slice 20's report): the bar pinned to the bottom of the phone screen must not cover the hint's frame or the card's last controls; look at it in your walk.
- Screenshots go to the public screenshots repository on the branch `loop2/mapy`.
