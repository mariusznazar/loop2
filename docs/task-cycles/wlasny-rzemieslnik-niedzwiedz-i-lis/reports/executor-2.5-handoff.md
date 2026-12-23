# Handoff: executor-2.5, slice 2.5

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2.5-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-2.5/`.
- Record directory: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/`. `cycle.md` and the other files there are not yours to read unless
  named here or in the slice's *Read*.
- Paths of the plan that start with `.runs/` stand under ``.
- Do not run the product's gate (`npm test` with no file). Run Node tests only as the slice's *Checks*
  name them, one run at a time, at most 3 processes. Commit by naming paths, never `git add -A`; commit
  messages in English in the style of `git log`. Do not push.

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

## Notes (they hold over the slice's section where they differ)

- Phase 2. The human chose craftsman 3, bear 2 and fox 1 (`choice.md` in the record directory).
  Slices 2 to 4 are made and `main` is joined again, the resource props of another task included
  (their mushrooms, herbs, stones and grass in the scene), so find passages of `scene.ts` and the tests
  by their names, and measure the figures against what stands there now.
- A *Check* written `npm test -- <file>` is meant as a focused run: run the one file with
  `node --test --test-concurrency=3 <file>`.
- Besides the slice: walk the running game once and look at bear 2 and fox 1 in a fight beside the new
  things on the map (the resource props) — the task that brought them did not look at this; see too the
  bear running off to the right edge if you can compose it (no walk has seen it yet). Report what you
  see; change no drawing.
- Do not touch `figures.ts`, `movements.ts`, `figure-parts.ts`, `craftsman-bodies.png`,
  `craftsman-arms.png`, `mage-bodies.png`, `mage-arms.png`.
- A walk uses `.claude/skills/loop2-play/SKILL.md`, headless, one browser at a time, 6 GB free; end
  every process you start. No window on the human's screen. `reports/executor-2.3-compose.mjs` composes
  game states. Another agent reviews read-only meanwhile.

## Foundation entries

| Entry | Kind | From | What depends on it |
|---|---|---|---|
| 1. D-271: the paragraph on the craftsman goes, with what *Verification*, *Rationale* and *Rejected* say of the craftsman of a pack; „[LPC] bears, deer, lions and more” goes from the packs in use, and its licence and `cc-by-4-credit` from *Based on* | changed decision | *Settlements to record*, row 2; *Decisions in play*, D-271 | Slices 2, 3, 4 |
| 2. D-539: what stays is where the materials of the own drawings made of parts lie, the kaftans included, and that a script run by hand joins the parts into finished files; the outfit, the strips of the body and their script go, and so does `pixel-crawler-terms` from *Based on* | changed decision | *Settlements to record*, row 1 | Slices 2, 4 |
| 3. D-640: the own craftsman is composed of parts as the own mage, the own bear and fox have ready frames as the own wolf | changed decision | *Settlements to record*, row 4 | Slices 2, 3 |
| 4. D-415: a drawing the human chose is not changed without the human, also where it is hardly seen by night; its *Rationale* says whose words these are | changed decision | *Settlements to record*, row 5 | Slices 2, 3 |
| 5. `lpc-bears-deer-lions-licence` and `cc-by-4-credit`, which nothing else rests on | withdrawn environment facts | *To do* 12 | Slice 4 |
| 6. `sprite-credits`: the two facts go from *Rests on*; its check is the tests of `tests/view/icons.test.mjs` that carry its name | changed invariant | *To do* 12 | Slice 4 |
| 7. Part map, External context: the line of the pack „[LPC] bears, deer, lions and more” goes | changed part map | *To do* 12 | none |
| 8. Part map, `build-tools`: the join of body and outfit goes from the responsibility, the craftsman of parts is joined into the files the game takes, and `tests/craftsman-variants.test.mjs` leaves the files | changed part map | *To do* 11, 14 | Slice 2, which writes it |
| 9. Characters differ from each other in silhouette and not in colour alone, and so do animals, on later drawings too | styleguide | *Settlements to record*, row 3 | Slice 3, which writes it |
| 10. D-539: a part drawing of the craftsman that a described movement moves stands in `assets/sprites/`, joined by the same script | changed decision | the movement branch, D-711 | Slice 6, which writes it, only if it is made |



## The slice's section of the plan, word for word

### Slice 5 — the scene's data fit the new figures

- **Goal:** The numbers and the comments of `src/browser/sim/data/scene.ts` are those of the drawings that slices 2 and 3 brought. The boxes of the glow of Otulina round the craftsman follow his new figure, reaching beyond it as far as the old boxes reached beyond the old one: standing `right` 8, `left` 6, `under` 12, `width` 50, `height` 55; lying `right` -3, `left` 0, `under` 12, `width` 67, `height` 36. The mage's boxes and every other number stay: where a figure stands, the gap to an animal, the lines an animal is lowered by and the height of the badge fit the new figures as they are (measured in the frames: the craftsman stands in columns 26 to 39 and lines 35 to 63, inside the envelope; bear 2 starts two columns into its frame and fox 1 seven; both stand on the lines the data give). The comments no longer call the craftsman, the bear or the fox pictures of a pack, nor the fox's bite and death turned frames of its walk, and say what is true of craftsman 3: joined from parts by `scripts/craftsman-sprites.mjs`, his bending sheet starting with a full bend. In `tests/view/scene-timeline-moments.test.mjs` the expected boxes of the craftsman follow, their reason being the new drawing. In `tests/view/scene-picture.test.mjs` only comments that name the pack's pixels for the bear, the fox and the wolf change. No player sees the change: only a mage casts Otulina.
- **Change:** `src/browser/sim/data/scene.ts` · `tests/view/scene-timeline-moments.test.mjs` · `tests/view/scene-picture.test.mjs`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:78-78` To do 10 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:94-97` To do 14 · `guidelines/coding.md` · `guidelines/coding-content-data.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-54` browser-view and simulation · `foundations/decisions.md:14164-14178` D-540 · Foundation entries, rows 1 and 3
- **Model:** cheaper
- **Risk:** none
- **Checks:** first, the expected boxes in `tests/view/scene-timeline-moments.test.mjs`, seen to fail · `npm test -- tests/view/scene-timeline-moments.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/scene-archetype.test.mjs` · `node .claude/skills/loop2-scene-art/sheet-frames.mjs measure assets/sprites/craftsman-idle.png#64 assets/sprites/craftsman-death.png#64`, compared by hand with the boxes · `npx eslint src/browser/sim/data/scene.ts tests/view/scene-timeline-moments.test.mjs tests/view/scene-picture.test.mjs` · `npx prettier --check src/browser/sim/data/scene.ts tests/view/scene-timeline-moments.test.mjs tests/view/scene-picture.test.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Gdy wchodzą własny niedźwiedź i własny lis, paczka „[LPC] bears, deer, lions and more” znika z listy użytych paczek i z podziękowań.
- Settlements to record, row 4 — Własny rzemieślnik jest złożony z części tak jak własny mag, a własny niedźwiedź i lis mają gotowe klatki tak jak własny wilk; zdanie wymienia tylko te figury, których własny rysunek wszedł do gry.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-271: the paragraph on the craftsman goes, with what *Verification*, *Rationale* and *Rejected* say of the craftsman of a pack; „[LPC] bears, deer, lions and more” goes from the packs in use, and its licence and `cc-by-4-credit` from *Based on* — D-271
- Foundation entries, row 3 — 3. D-640: the own craftsman is composed of parts as the own mage, the own bear and fox have ready frames as the own wolf — D-640
