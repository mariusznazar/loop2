# Handoff: executor-2.2, slice 2.2

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2.2-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-2.2/`.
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
- A *Check* written `npm test -- <file>` is meant as a focused run: `npm test` runs `scripts/test.py`,
  so run the one file with `node --test --test-concurrency=3 <file>` (Python files with unittest from
  their directory, `python -B <file>`), and say which you ran.
- Slice 1 is made (7e9c75d6); its report `reports/executor-2.1-report.md` names places that still state
  the old drawings and its concern 2: once your craftsman test stands, add it to the `tests:` clause of
  D-539's *Verification*.
- Do not touch `figures.ts`, `movements.ts`, `figure-parts.ts`, `craftsman-bodies.png`, `craftsman-arms.png`.
- A walk through the running game uses `.claude/skills/loop2-play/SKILL.md`, headless, one browser at a
  time, with 6 GB of memory free; end what you start and close your processes (an `esbuild` or server
  left running blocks `npm ci`). No window on the human's screen.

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

### Slice 2 — the chosen craftsman stands in the game

- **Goal:** The game shows craftsman 3 everywhere it showed the old one, from `assets/sprites/craftsman-idle.png`, `craftsman-run.png`, `craftsman-bend.png` and `craftsman-death.png`, whose names, frame size 64 × 64 and frame counts (4, 6, 6, 8) stay, so no code of the view changes. His materials move unchanged from `assets/sprite-sources/craftsman-3/` to `assets/sprite-sources/craftsman/`, his kaftan, `kaftan.png`, among them for a later task; the eight old files of that directory go, and so do `craftsman-1/`, `craftsman-2/` and every variant under `assets/sprite-variants/characters/craftsman/`. `scripts/craftsman-sprites.mjs` is written anew under its name: with no argument it joins the craftsman in his starting clothes from `assets/sprite-sources/craftsman/` into the four files, as `scripts/mage-sprites.mjs` does for the mage, whose joining and whose reader `scripts/mage-materials.mjs` it imports; it writes nothing unless all four join, and an argument ends it with code 2 and a usage line. `scripts/craftsman-variants.mjs` and its test go. The four files come from running `node scripts/craftsman-sprites.mjs`: after changing an input, run it, handle any obsolete output, commit all of its output and edit none of it by hand. The chosen drawing is not changed, flaws included (task, Q10). `tests/craftsman-sprites.test.mjs` is written anew: the command writes the four files on small made-up materials without the kaftan showing, refuses an argument and materials that do not join with nothing written; the committed files are what the script makes of the committed materials; the kaftan joins him in every frame; the standing figure lies in columns 16 to 47 and lines 30 to 63 of each frame, where the cards of a character cut it; and his lowest pixel lies on the last line of every frame, the mage's line of feet. The old tests of the outfit, its colours and the strips go with what they tested. The part map gets Foundation entries, row 8, and `guidelines/coding-node-script.md` and `guidelines/testing.md` name the files that now stand. `README.md`, the table of `tests/view/icons.test.mjs` and the opening comment of `scripts/mage-materials.mjs` stay for slice 4, and the comments of `src/browser/sim/data/scene.ts` and the box of the glow of Otulina, which no craftsman in the game has, for slice 5. The slice walks through its change in the running game, at both sizes of the scene and in the phone layout: *To do* 8, and of *To do* 10 and the acceptance criteria what concerns the craftsman and the mage. Where a map with night has reached this branch, it looks at every motion there at a page 360 px wide; an unreadable figure is reported, never redrawn.
- **Change:** `assets/sprite-sources/craftsman*/*` · `assets/sprite-variants/characters/craftsman/**` · `assets/sprites/craftsman-*.png` · `scripts/craftsman-sprites.mjs` · `scripts/craftsman-variants.mjs` · `tests/craftsman-sprites.test.mjs` · `tests/craftsman-variants.test.mjs` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `foundations/part_map.md`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:68-83` To do 8 to 11 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:104-105` Acceptance criteria, the game playable and night · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:171-172` Q10 · `scripts/mage-sprites.mjs` · `scripts/mage-materials.mjs` · `tests/mage-sprites.test.mjs` · `tests/node-script-support.mjs` · `guidelines/coding.md` · `.claude/skills/loop2-play/SKILL.md` · `.the-way/elements/part-map/skill/SKILL.md` · `foundations/part_map.md:3-35` browser-view · `foundations/part_map.md:79-131` build-tools · `foundations/decisions.md:993-1007` D-537 · `foundations/decisions.md:5787-5801` D-273 · `foundations/decisions.md:6103-6119` D-601 · `foundations/decisions.md:14164-14178` D-540 · `foundations/invariants.md:1237-1246` sprite-file-content · `foundations/invariants.md:1547-1556` node-script-rules · Foundation entries, rows 1 to 4
- **Model:** cheaper
- **Risk:** trust boundary — `assets/sprites/**` and `assets/sprite-variants/**`
- **Checks:** first, before the new files are made, the case of the committed files in `tests/craftsman-sprites.test.mjs`, seen to fail · `npm test -- tests/craftsman-sprites.test.mjs` · `for m in idle run bend death; do test "$(git hash-object assets/sprites/craftsman-$m.png)" = "$(git rev-parse ed618247:assets/sprite-variants/characters/craftsman/3/$m.png)" && echo same $m; done` prints four lines · `node scripts/craftsman-sprites.mjs`, then `git status --short -- assets` shows no further change · `node scripts/craftsman-sprites.mjs surplus` ends with code 2 and a line starting with `usage:` · `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/view/scene-timeline.test.mjs` · `npm test -- tests/view/camp-picture.test.mjs` · `npm test -- tests/view/character-screen.test.mjs` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/invariants/test_sprite_file_content.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint scripts/craftsman-sprites.mjs tests/craftsman-sprites.test.mjs` · `npx prettier --check scripts/craftsman-sprites.mjs tests/craftsman-sprites.test.mjs guidelines/coding-node-script.md` · `python -B .the-way/elements/common/foundation_check.py` · `node scripts/drawings.mjs --build-only` ends with 0
- **Depends on:** Slice 1

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Gdy wchodzą własny niedźwiedź i własny lis, paczka „[LPC] bears, deer, lions and more” znika z listy użytych paczek i z podziękowań.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-271: the paragraph on the craftsman goes, with what *Verification*, *Rationale* and *Rejected* say of the craftsman of a pack; „[LPC] bears, deer, lions and more” goes from the packs in use, and its licence and `cc-by-4-credit` from *Based on* — D-271
- Foundation entries, row 8 — 8. Part map, `build-tools`: the join of body and outfit goes from the responsibility, the craftsman of parts is joined into the files the game takes, and `tests/craftsman-variants.test.mjs` leaves the files
