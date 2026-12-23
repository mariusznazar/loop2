# Handoff: executor-2.3, slice 2.3

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2.3-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-2.3/`.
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

- Phase 2. The human chose craftsman 3, bear 2 and fox 1 (`choice.md` in the record directory). A
  chosen drawing is not changed, flaws included.
- The plan's base ed618247 holds the chosen variants; `main` and the mage and wolf branch are joined
  since, so line numbers may have moved: find passages by their headings.
- A *Check* written `npm test -- <file>` is meant as a focused run: run the one file with
  `node --test --test-concurrency=3 <file>` (Python files from their directory, `python -B <file>`).
- Do not touch `figures.ts`, `movements.ts`, `figure-parts.ts`, `craftsman-bodies.png`,
  `craftsman-arms.png`, `mage-bodies.png`, `mage-arms.png`.
- A walk uses `.claude/skills/loop2-play/SKILL.md`, headless, one browser at a time, 6 GB free; end
  every process you start. No window on the human's screen. Another agent reviews read-only meanwhile.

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

### Slice 3 — the chosen bear and fox stand in the game

- **Goal:** The scene shows bear 2 and fox 1 in every motion. The four pictures of `assets/sprite-variants/creatures/bear/2/` and of `assets/sprite-variants/creatures/fox/1/` take, unchanged, the place of `assets/sprites/bear-idle.png`, `bear-run.png`, `bear-bite.png`, `bear-death.png` and of the fox's four files of the same names; both directories of variants, `bear/` and `fox/`, then go whole, and `assets/sprite-variants/README.md` stays. Frame size, frame counts (bear 1, 5, 3, 4; fox 1, 4, 4, 4) and the lines each stands lowered by (bear 4, fox 16) are those the data already hold, so neither data nor code of the scene changes here. The chosen drawings are not changed, flaws included (task, Q10). The styleguide, `guidelines/styleguide-browser-view.md`, gets Foundation entries, row 9, in its section on the style of the mage and of the wolf, with the craftsman, the bear and the fox of the game named beside the two patterns; in the section on the screen of a map run, the point on creatures no longer says that no pixel is drawn in, and the point on bending says what the first frame of each character's bending sheet is: a full bend for the mage and, since slice 2 brought craftsman 3, for the craftsman too. `README.md`, the credits and their tests stay for slice 4, the comments of `src/browser/sim/data/scene.ts` for slice 5. The slice walks through its change in the running game, at both sizes of the scene: *To do* 9, and of *To do* 10 and the acceptance criteria what concerns the animals, the wolf included. Where a map with night has reached this branch, it looks at every motion there at a page 360 px wide; an unreadable figure is reported, never redrawn.
- **Change:** `assets/sprites/bear-*.png` · `assets/sprites/fox-*.png` · `assets/sprite-variants/creatures/**` · `guidelines/styleguide-browser-view.md`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:77-78` To do 9 and 10 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:94-97` To do 14 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:104-105` Acceptance criteria, the game playable and night · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:148-152` Q6 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:171-172` Q10 · `src/browser/sim/data/scene.ts:135-202` SCENE_CREATURES and SCENE_FIGHT · `.claude/skills/loop2-play/SKILL.md` · `.the-way/product-guidelines/styleguide/SKILL.md` · `.the-way/product-guidelines/styleguide/orchestrated_mode.md` · `foundations/part_map.md:3-35` browser-view · `foundations/decisions.md:5787-5801` D-273 · `foundations/decisions.md:6103-6119` D-601 · `foundations/decisions.md:13594-13728` D-316 · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, rows 1, 3 and 4
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**` and `assets/sprite-variants/**`
- **Checks:** `for m in idle run bite death; do test "$(git hash-object assets/sprites/bear-$m.png)" = "$(git rev-parse ed618247:assets/sprite-variants/creatures/bear/2/$m.png)" && test "$(git hash-object assets/sprites/fox-$m.png)" = "$(git rev-parse ed618247:assets/sprite-variants/creatures/fox/1/$m.png)" && echo same $m; done` prints four lines · `git ls-files assets/sprite-variants` prints `assets/sprite-variants/README.md` alone · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-timeline-effects.test.mjs` · `npm test -- tests/view/drawings-list.test.mjs` · `npm test -- tests/invariants/test_sprite_file_content.py` · `node scripts/drawings.mjs --build-only` ends with 0 · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 1 · Slice 2

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Gdy wchodzą własny niedźwiedź i własny lis, paczka „[LPC] bears, deer, lions and more” znika z listy użytych paczek i z podziękowań.
- Settlements to record, row 3 — Postacie różnią się od siebie sylwetką, a nie samym kolorem, i tak samo zwierzęta, także na późniejszych rysunkach.
- Settlements to record, row 4 — Własny rzemieślnik jest złożony z części tak jak własny mag, a własny niedźwiedź i lis mają gotowe klatki tak jak własny wilk; zdanie wymienia tylko te figury, których własny rysunek wszedł do gry.
- Settlements to record, row 5 — Rysunku, który Mariusz wybrał, nie zmienia się bez niego, także gdy jest słabo widoczny nocą; dorysować mu nowy ruch wolno bez pytania.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-271: the paragraph on the craftsman goes, with what *Verification*, *Rationale* and *Rejected* say of the craftsman of a pack; „[LPC] bears, deer, lions and more” goes from the packs in use, and its licence and `cc-by-4-credit` from *Based on* — D-271
- Foundation entries, row 3 — 3. D-640: the own craftsman is composed of parts as the own mage, the own bear and fox have ready frames as the own wolf — D-640
- Foundation entries, row 4 — 4. D-415: a drawing the human chose is not changed without the human, also where it is hardly seen by night; its *Rationale* says whose words these are — D-415
- Foundation entries, row 9 — 9. Characters differ from each other in silhouette and not in colour alone, and so do animals, on later drawings too
