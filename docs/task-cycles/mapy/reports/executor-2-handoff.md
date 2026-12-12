# Handoff — slice 2 (executor, `make-change`), task `mapy`

The person who requested this cycle has delegated intermediate choices to the orchestrator; any answer the orchestrator gives is the orchestrator's, never the human's approval.

## Where and how

- Worktree: `the worktree of the task`, branch `task/mapy`. Work from its root. The slice's base is `fa81c729`; no other agent writes in this worktree while you work.
- Method, read whole: `.the-way/task-cycle/change/SKILL.md`; your variant is „a slice, or the retry of a slice”; then `.the-way/task-cycle/change/slice.md` and the files the method names when the step that names them comes (`ui_check.md`, `walkthrough.md` where your slice changes what a user sees).
- Frozen task: `.runs/task-cycles/mapy/task.md`; the plan: `.runs/task-cycles/mapy/plan.md` (your slice, copied below, and the passages its *Read* names; the rest of the plan and of the task you read only where the slice names it). `cycle.md` and the other files of `.runs/task-cycles/mapy/` — handoffs, reports, findings — are not yours to read.
- Answers of step 4 of the cycle: trust boundary: **yes** (the part map names `assets/sprites/**`, `assets/icons/**`, `src/browser/view/screen-address.ts` and `src/browser/view/judging-cache.ts`); this slice's *Risk*: none; irreversible operation: no.
- Your directory for working copies: `.runs/executor-2/`. Report path: `.runs/task-cycles/mapy/reports/executor-2-report.md` (the input of the cycle's scripts, `task-cycle/remarks_check.py` reads it; name it exactly so). A red run you keep goes beside it as `reports/executor-2-red-run.txt`.
- Commits: your commits go to the branch `task/mapy` after `fa81c729`; `git add <path> …` by path, never `-A`, `.` or `commit -a`; messages in English in the style of the log (`git log --oneline -8`); tests first in their own commit where the method asks; commit before you return (a dirty tree returns to you).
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

## The foundation as it stands now (after the foundation step; ranges in the worktree at `fa81c729`)

Agents A–D wrote the entries of the plan's *Foundation entries* before slice 1. Note what differs from the plan's words: D-329's card held in the window is **D-504** and its dimmed tile and the words of its line are **D-505** (D-329 keeps rows 4, 5 and 18); D-40's binding sentences are unchanged (D-40 stood at its 600 words), so the colours of the padlock are quoted from D-149, and the frame and the dot of the picked tile from D-329 and D-499; where your *Goal* says a sentence of D-329 about the card held in the window, the dimmed tile or its words, quote D-504 or D-505 in a `decision:` line. Open whole each entry your slice changes or quotes:

- D-53: `foundations/decisions.md:11472-11499`
- D-330: `foundations/decisions.md:11603-11621`
- D-280: `foundations/decisions.md:4527-4624`
- D-39: `foundations/decisions.md:5126-5154`
- D-279: `foundations/decisions.md:5665-5680`
- D-243: `foundations/decisions.md:10082-10145`
- D-282: `foundations/decisions.md:4671-4710`

## The slice, word for word (`.runs/task-cycles/mapy/plan.md`)

### Slice 2 — the styleguide: the sentences of other rules that name the old screen Mapy

- **Goal:** In `guidelines/styleguide-browser-view.md` the sentences of the rules outside „The screen
  Mapy”, which today describe that screen in its old shape, speak of the new one, through the method
  of `maintain-styleguide` named in *Read*, as task To do 16 lists them in its sub-items (the passages
  quoted at a2d43a64; where task 1 or task 2 already rewrote a sentence, the point concerns what of it
  remains about the old screen): the exception of the strip of a region in „Nothing scrolls to the
  side in the phone layout, and no text crosses its frame” and in „A change is checked in both
  layouts”; the place and the width of hint 1 in „Hints of the tutorial”, at the list „Program” of
  the card „Wyślij na wyprawę” of the page of an open map (task To do 15), and the control that takes
  the focus after „Puść w pętlę” as Slice 1 wrote it; „States of shared controls”; „Main button,
  secondary action and tab” („Wejdź jako {imię} →” and „Wejdź →” main buttons, „Oceń na 12
  ziarnach” and „Puść w pętlę” actions of a section, the tabs „Krainy”, „Co daje” and „Postęp” among
  the game's tabs); the sentence of the title of the card of a map in „Every value with its source”;
  the table „Roles” (the rows of `positive`, `accent`, `selected`, `highlight`, `control-border`,
  `divider` and `text-label` name their uses on the new screen, the belt of the picked row of the
  catalog gone); „No value in place of a design token” (the geometry of the picture of a region on
  the strip and at the top of the page, the positions of the zigzag and the picture on the tile, as
  Slice 1 gives them); „A stylesheet of its own for each screen and each shared part” (what of the
  layout of Mapy stays in `src/browser/styles.css`: no columns of Mapy, the page's columns standing
  in `src/browser/maps-screen.css`); „A line at a text takes the colour of that text” (the exception
  of the belt gone); „The menu bar stays in sight when the screen of a map run opens”; „Menu bar, the
  menu „Konto” and the list of programs” (D-330 as Foundation entries, row 14 wrote it, and no
  quotation of D-331 about a picked row); „Section headings, group headings and cards” (the headings
  of the regions, the cards „Cel”, „Teren”, „Co tu jest” and „Odbiera”, the card „Wyślij na
  wyprawę”); the comparisons in „The screen Wiedza”, „The screen Postać”, „The chronicle of a map
  run” and „The list of accounts” said of what the new screen shows, their look unchanged. Rules cite
  decisions by the identifiers the foundation step gave. No walk: no screen changes.
- **Change:** `guidelines/styleguide-browser-view.md`
- **Read:** `.the-way/product-guidelines/styleguide/SKILL.md` ·
  `.the-way/product-guidelines/styleguide/orchestrated_mode.md` ·
  `.runs/task-cycles/mapy/task.md:64-80` To do ·
  Foundation entries, rows 13-15, 17, 18, 20, 23 and 35-41 ·
  `guidelines/styleguide-browser-view.md:12-168` Roles to No value in place of a design token ·
  `guidelines/styleguide-browser-view.md:320-400` States of shared controls, the buttons of a section and the inactive main button ·
  `guidelines/styleguide-browser-view.md:633-757` A stylesheet of its own; Every value with its source ·
  `guidelines/styleguide-browser-view.md:878-1308` Nothing scrolls to the side to Menu bar, the menu „Konto” and the list of programs ·
  `guidelines/styleguide-browser-view.md:1309-1358` Section headings, group headings and cards ·
  `guidelines/styleguide-browser-view.md:1559-1639` The screen Wiedza ·
  `guidelines/styleguide-browser-view.md:1800-1830` The screen Postać, the empty lists ·
  `guidelines/styleguide-browser-view.md:2173-2254` Hints of the tutorial ·
  `guidelines/styleguide-browser-view.md:2962-2991` The chronicle of a map run ·
  `guidelines/styleguide-browser-view.md:3110-3161` The list of accounts
- **Model:** same — it reconciles sentences across many rules of one document with the rule Slice 1 wrote
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` (no report about a file of
  `guidelines/`) · `python -B .the-way/instruction-files/check_instructions.py` · in Git Bash from the
  root, `git ls-files -z -- guidelines | xargs -0 rg -U -n 'Kto\s+idzie'` and
  `git ls-files -z -- guidelines | xargs -0 rg -U -n 'wybranego\s+wiersza\s+katalogu'` (no match,
  read from the printed matches)
- **Depends on:** Slice 1 · Foundation entries, rows 13-15, 17, 18, 20, 23 and 35-41

Rows of the task's *Settlements to record* that the section above names:
- row 14 — Kafelek postaci w karcie „Wyślij na wyprawę” strony mapy stoi stale na tle `highlight`, jaśniejszy od karty, jak na makiecie, z ramką w `control-border`, bo się go klika, a pod kursorem tło i ramka zostają. [entry: D-40 (the sentence of task 2, kept)]

## From the orchestrator, after slice 1

- The rule „The screen Mapy” was rewritten by slice 1 (commit `fa81c729`; its lines are in the file at your base). Read it as your *Read* names it; the report of slice 1 is `.runs/task-cycles/mapy/reports/executor-1-report.md` and is yours to read.
- Place of hint 1 (the rule „Hints of the tutorial”): the rule of slice 1 says only „przy liście „Program” karty”. Settle the place in your rule so that the frame stands at the list „Program” inside the card's column and covers no tile the pick needs (D-482: the frame lies over the screen at the element it speaks of and moves nothing), and say what the frame covers. The slice of the hint (Slice 20) moves the hint to the place your rule names.
- Settlements to record rows 3 and 13 are written by slice 1; do not write them again, and keep the sentences you find in the rule.
