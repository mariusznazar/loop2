# Handoff — slice 18 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `bd4dffed`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-18/`. Report path: `.runs/task-cycles/mapy/reports/executor-18-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-18-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `bd4dffed`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `bd4dffed`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-329: `foundations/decisions.md:11578-11602`
- D-217: `foundations/decisions.md:6793-6823`
- D-287: `foundations/decisions.md:11937-12018`
- D-170: `foundations/decisions.md:9454-9471`
- D-179: `foundations/decisions.md:9657-9678`
- D-180: `foundations/decisions.md:9679-9704`
- D-188: `foundations/decisions.md:9853-9874`
- D-489: `foundations/decisions.md:8209-8246`
- D-04: `foundations/decisions.md:59-231`
- D-499: `foundations/decisions.md:5702-5720`
- D-274: `foundations/decisions.md:5544-5574`
- D-272: `foundations/decisions.md:5450-5510`
- D-504: `foundations/decisions.md:11805-11819`
- D-505: `foundations/decisions.md:11820-11834`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 18 — the card „Wyślij na wyprawę”: the tiles, the pick, the program and sending

- **Goal:** In the right column of the page of a map, in place of „Kto idzie”, stands the card
  „Wyślij na wyprawę” framed in `accent`, drawn by a new `src/browser/view/send-card.tsx` (task To do
  10-13; Foundation entries, rows 3, 16, 19, 24-27, 29, 32, 35, 38, 40 and 43): its heading, then a
  tile for each character in the order of D-54 — the shared pick cell in the look of a tile (Slice 10)
  with the picture of the character (`character-portrait.tsx` with a size of the tile, as Choices,
  „picture on the tile” gives: „The picture on the tile is the still first frame of the idle sheet, in
  a field of 40 px, the sheet drawn at 240 × 60 px and shifted by −10 px and −20 px, as the mockup
  draws it.”), the name breaking in its line, the line and the dimmed look that `send-lines.ts` (Slice
  17) gives; a click or tap on a tile that takes a pick picks it, the pick living while the screen
  stands; then for the picked character the list „Program” (D-170) with the remembered mark beside it
  (D-440), „Wejdzie: …” in `text-secondary`, the warning of a clipped plan (D-188), the main button
  „Wejdź jako {imię} →” in the size of the main button that stands alone in a card (52 px, 17 px, the
  variant `large`), which sends the picked character into the screen of its map run, and under it the
  line of the practice of the map (D-489); with no pick, no list and no lines of a character, the
  button standing inactive as „Wejdź →”; under the inactive button the sentence of D-287 with its link
  to the map run's screen; a team with no character has the sentence of D-329 and the inactive „Wejdź
  →”. „Oceń na 12 ziarnach” and „Puść w pętlę” with what goes with them are Slices 19 and 20's, so the
  card lacks them until those slices. „Kto idzie”, its rows and the code only it used leave
  `src/browser/view/maps-screen.tsx`. Written first: these cases in a new `tests/view/send-card.test.mjs`
  — the tiles in each state of a character, the pick and its passing on, the card with no pick, the
  empty team, the button and the sentence of D-287 — the cases of „Kto idzie” in
  `tests/view/maps-screen.test.mjs` that these cases replace removed, each removal naming the entry
  that forces it. The walk covers the card in both layouts with one character, with two of which one
  is in an earning loop, with the character of a waiting manual map run, with the team empty, and a
  send through „Wejdź jako {imię} →”.
- **Announced failing tests:** from this slice on `tests/view/judging-cache-gear.test.mjs` fails where
  it reads the mark through „Kto idzie”, Slice 19 rewriting it and holding it in its *Checks*; and
  `tests/view/uncaught-failure.test.mjs`, `tests/view/chronicle-game.test.mjs` and
  `tests/view/judging-cache-page.test.mjs`, which send or read through „Kto idzie”, fail until Slice 23
  rewrites them and holds them in its *Checks*.
- **Change:** `src/browser/view/send-card.tsx` · `src/browser/view/maps-screen.tsx` ·
  `src/browser/view/character-portrait.tsx` · `src/browser/character-portrait.css` ·
  `src/browser/maps-screen.css` · `tests/view/send-card.test.mjs` · `tests/view/maps-screen.test.mjs`
- **Read:** `.runs/task-cycles/mapy/task.md:46-60` To do · `.runs/task-cycles/mapy/task.md:88-89` Acceptance criteria ·
  Foundation entries, rows 3, 16, 19, 24, 26, 27, 29, 35, 38 and 40 ·
  `guidelines/coding.md` · `guidelines/coding-browser-module.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:1174-1212` A name typed by the player breaks in its row; Focus does not fall to the page ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  the module Slice 17 made, src/browser/view/send-lines.ts · `src/browser/view/controls/react-pick-cell.tsx` ·
  `tests/view/maps-screen.test.mjs:1-232` the head of the file ·
  `tests/view/maps-screen.test.mjs:1017-1639` the cases of „Kto idzie” ·
  `.the-way/task-cycle/change/walkthrough.md` · mockup M:112-126 the card · mockup M:321-331 its markup
- **Model:** same — the card replaces the section that sends, with every state of the team, and stands against the reading limit
- **Risk:** none
- **Checks:** the failing cases first · `npm test -- tests/view/send-card.test.mjs` · `npm test -- tests/view/maps-screen.test.mjs` ·
  `npm test -- tests/view/send-lines.test.mjs` · `npm test -- tests/view/character-parts.test.mjs` ·
  `npm test -- tests/invariants/test_browser_view_token_values.py` · `npm run typecheck` ·
  `npm test -- tests/quality/test_function_and_file_size.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check` and `node node_modules/eslint/bin/eslint.js` on the changed files ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about the two test files) ·
  the walk of the card in both layouts, as `.claude/skills/loop2-play/SKILL.md` gives
- **Depends on:** Slice 17 · Foundation entries, rows 3, 16, 19, 24, 26, 27, 29, 35, 38 and 40

Rows of the task's *Settlements to record* that the section above names:
- row 4 — Gdy postać wybrana w karcie „Wyślij na wyprawę” przestaje dawać się wybrać, jak po „Puść w pętlę”, wybór przechodzi na pierwszą postać w kolejności D-54, którą da się wybrać, jak przy otwarciu karty, a karta pokazuje jej program i jej linie. [entry: D-329]
- row 5 — Gdy żadnej postaci nie da się wybrać, bo każda jest w pętli zarobkowej albo w ręcznym przejściu, albo gdy drużyna jest pusta, karta stoi bez wyboru: kafelki stoją przygaszone, każdy z tym, gdzie jest postać, lista „Program” i linie postaci („Wejdzie: …”, linia wprawy, „Oceń na 12 ziarnach”, „Puść w pętlę”) nie stoją, a główny przycisk stoi na swoim miejscu nieaktywny jako „Wejdź →” bez imienia; pusta drużyna ma w karcie swoje zdanie; pasek przypięty do dołu ekranu telefonu stoi wtedy z nieaktywnym „Wejdź →”, bez imienia i bez programu. [entry: D-329]
- row 6 — „{imię}” w „Wejdź jako {imię} →” to imię postaci wybranej w karcie; gdy w karcie nie ma wybranej postaci, a ręczne przejście czeka albo się skończyło, zdanie „Przejście na mapie {mapa} jest niezakończone. Wróć do niego i je zakończ, żeby wysłać postać.” stoi pod nieaktywnym „Wejdź →” karty. [entry: D-287]
- row 7 — W układzie komputera karta „Wyślij na wyprawę” jest przytrzymana w oknie zawsze, bez względu na wysokość lewej kolumny, i nigdy nie jest wyższa od okna: jej górna część — kafelki, „Program”, „Wejdzie: …”, „Wejdź jako {imię} →”, linia wprawy, „Oceń na 12 ziarnach” i „Puść w pętlę” — stoi w oknie w całości, a wynik oceny pod przyciskami dostaje resztę wysokości okna i przewija się we własnym obszarze, gdy jest dłuższy; gdy sama górna część nie mieści się w oknie, cała karta przewija się w sobie. [entry: D-504]
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 15 — Na kafelku postaci w karcie „Wyślij na wyprawę”, którego nie da się wybrać (D-329), cała linia, gdzie postać jest, także „wskrzeszenia {u} z {c}”, stoi w `text-disabled`, jak każdy napis tego kafelka, także przy zerze użyć; `text-secondary` i `danger` tej decyzji mówią o kafelku, który da się wybrać, i tak samo test jej *Verification* „„wskrzeszenia {u} z {c}” after the state of each character in the card „Wyślij na wyprawę”, in `danger` at zero uses alone” sprawdza kafelek, który da się wybrać, a kafelek, którego nie da się wybrać, ma test linii w `text-disabled`, także przy zerze użyć. [entry: D-217]
- row 16 — Linia kafelka postaci w karcie „Wyślij na wyprawę”, której nie da się wybrać, ma przed „ · wskrzeszenia {u} z {c}” (D-217) słowa stanu z D-447 i D-244, skrócone do mapy, bez minuty i liczb pętli: „Przejście: {mapa}”, dopóki ręczne przejście tej postaci trwa albo czeka w pauzie, „Przejście: {mapa} · postać zginęła” albo „Przejście: {mapa} · mapa rozwiązana”, gdy się skończyło i czeka na „Restart” albo „Zakończ”, i „Pętla: {mapa}”, gdy postać jest w pętli zarobkowej. [entry: D-505]
- row 18 — Linia kafelka postaci w karcie „Wyślij na wyprawę” (D-329), także gdy bierze słowa „Przejście:” i „Pętla:” albo zakończenie „ · postać zginęła” lub „ · mapa rozwiązana” z linii D-447 (wiersz 16), nie jest linią tego, co postać robi (D-447), więc nie stoi przed nią kropka „●” (D-39). [entry: D-329]

## From the orchestrator, after slice 17

- Slice 17's module is `src/browser/view/send-lines.ts` (report `.runs/task-cycles/mapy/reports/executor-17-report.md`, yours to read). `resurrectionLine` in `src/browser/view/team-lines.ts` is still drawn by the old section „Kto idzie” in `maps-screen.tsx`; remove it from `team-lines.ts` (and its cases from `tests/view/team-lines.test.mjs`) with that section, and add the two files to your *Change*.
- The page of a map is `src/browser/view/map-page.tsx` (slice 16, report `reports/executor-16-report.md`); the card stands in its right column. The hint 1 frame (`whoGoes`, in `src/browser/sim/data/hints.ts`) covers the heading in the 380 px column until Slice 20 re-places it; do not change the hint here.
- The walk: screenshots go to the public screenshots repository on the branch `loop2/mapy`; the record holds addresses only.
