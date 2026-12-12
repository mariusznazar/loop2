# Handoff — slice 8 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `1726af89`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-8/`. Report path: `.runs/task-cycles/mapy/reports/executor-8-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-8-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `1726af89`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `1726af89`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-499: `foundations/decisions.md:5702-5720`
- D-40: `foundations/decisions.md:5155-5177`
- D-42: `foundations/decisions.md:5193-5213`
- invariant design-token-contrast: `foundations/invariants.md:498-507`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 8 — the values of the screen Mapy in the token file, and the contrast of the dimmed circle

- **Goal:** `src/browser/tokens.css` holds the values the new screen Mapy needs that it does not hold
  yet, each with its `Source:` as the rule „Every value with its source” gives, read from mockup M by
  its line where the mockup draws it („Mariusz's choice from the review of the mockups of 2026-12-11”,
  the file and the line), and the values no mockup draws as the agent's choice that task mapy leaves
  to it: the heights of the strip (200 px and 180 px) and of the top of the page (180 px and 120 px),
  the circle (48 px and 40 px, its frame 3 px), the label under a circle (120 px and 84 px wide,
  12 px and 11 px), the path (its colour, 2 px, the dash 6 and 5), the fade at an edge (56 px), the
  counter „jeszcze {n} →” on its dark pill, the bar of a region (140 px × 6 px), the dark layer over
  the picture of a strip (the mockup's brightness 0.5) and the darker layer of a strip of padlocks
  (the agent's choice, Settlements to record, row 12), the dark gradient under the labels at the top
  of the page, the width of the right column of the page (380 px), the bar of a requirement
  (6 px high, its label 120 px wide), the tile of a character (the gap 8 px, its padding 8 px and
  12 px, the radius 8 px, the round mark 18 px with its frame 2 px), the picture on the tile (Choices,
  „picture on the tile”) and its darkening on a tile that takes no pick (the agent's choice,
  Settlements to record, row 11), the bar of the phone (its padding 10 px, 12 px and 14 px), and the
  share of the dimmed circle, 80 % (Choices, „dimmed circle”: „The circle the search does not find
  draws its frame and its icon in its colour of D-331 mixed with `panel` at the share the token file
  gives, 80 %, and its label at the same share.”), its source being the human's choice Q6.1 c1
  accepted with the task mapy on 2026-12-11; a value an existing token already holds is read from it
  and not written again. `tests/invariants/test_design_token_contrast.py` holds the pair of the
  dimmed circle: `accent` and `positive`, each mixed with `panel` at the share the token file gives,
  in sRGB, with no rounding of the channels, have at least 4.5:1 against `panel` (Foundation entries,
  row 47; task To do 6), and a case shows the check failing at a share that leaves `positive` under
  4.5:1. No walk: no screen reads the new values before Slice 11.
- **Change:** `src/browser/tokens.css` · `tests/invariants/test_design_token_contrast.py`
- **Read:** `.runs/task-cycles/mapy/task.md:29-63` To do · `.runs/task-cycles/mapy/task.md:245-248` Questions carried to cycle ·
  `.runs/task-cycles/mapy/task.md:614-625` Settlements to record ·
  Foundation entries, rows 35-37 and 47-49 · `foundations/invariants.md:478-517` browser-view-token-values; browser-view-focus-outline; design-token-contrast; design-token-sources ·
  `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` ·
  `guidelines/styleguide-browser-view.md:12-168` Roles to No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:198-290` Contrast of every pair ·
  `guidelines/styleguide-browser-view.md:673-757` Every value with its source ·
  `guidelines/styleguide-browser-view.md:1359-1558` The screen Mapy ·
  mockup M:9-13 the values · mockup M:95-130 the page and the card · mockup M:151-209 the strips · mockup M:267-299 the drawing of a strip
- **Model:** cheaper
- **Risk:** none
- **Checks:** the failing case of the pair first · `npm test -- tests/invariants/test_design_token_contrast.py` ·
  `npm test -- tests/invariants/test_design_token_sources.py` · `npm test -- tests/invariants/test_browser_view_token_values.py` ·
  `node node_modules/prettier/bin/prettier.cjs --check src/browser/tokens.css` ·
  `python -B .the-way/elements/common/foundation_check.py` (no report about `design-token-contrast`)
- **Depends on:** Slice 7 · Foundation entries, rows 47-49

Rows of the task's *Settlements to record* that the section above names:
- row 3 — Obraz krainy stoi na pasie i na górze strony mapy w dwukrotnym powiększeniu pikseli, w obu układach, nigdy przeskalowany ułamkowo, pod ciemną warstwą, a pas dłuższy od obrazu powtarza obraz w bok. [entry: styleguide text (Slice 1)]
- row 11 — Kafelek postaci, której nie da się wybrać, stoi przygaszony przez role, nie przez przezroczystość: jego napisy i ramka stoją w `text-disabled`, a obraz postaci jest przyciemniony. [entry: D-505]
- row 12 — Pas krainy, której każda mapa stoi jako kłódka, stoi przygaszony mocniej przyciemnionym samym obrazem krainy, ciemniejszą warstwą, a kółka kłódek i ich warunki stoją w pełnym kolorze, bez przezroczystości pasa. [entry: D-149]
- row 13 — Na ekranie Mapy kafelek postaci, której nie da się wybrać, i pas krainy samych kłódek stoją przygaszone przez role i przyciemnienie obrazu, nie przez przezroczystość, która spycha tekst i ramki poniżej progów D-42: kafelek — napisy i ramka w `text-disabled`, obraz postaci przyciemniony; pas — ciemniejsza warstwa na samym obrazie krainy, kółka kłódek i ich warunki w pełnym kolorze. Reguła mówi tylko o tych dwóch rzeczach ekranu Mapy; kółko, którego wyszukiwarka nie znajduje, gaśnie tak, jak daje wiersz 9. [entry: styleguide text (Slice 1)]
- row 14 — Kafelek postaci w karcie „Wyślij na wyprawę” strony mapy stoi stale na tle `highlight`, jaśniejszy od karty, jak na makiecie, z ramką w `control-border`, bo się go klika, a pod kursorem tło i ramka zostają. [entry: D-40 (the sentence of task 2, kept)]
