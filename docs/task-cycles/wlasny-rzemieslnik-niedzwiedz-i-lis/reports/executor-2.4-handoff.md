# Handoff: executor-2.4, slice 2.4

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2.4-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-2.4/`.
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
  Slices 2 (1cf351f5) and 3 (1716f864) are made; `main` with the mage and wolf task is joined since the
  plan's base, so find passages by their headings.
- Reports `reports/executor-2.2-report.md` and `executor-2.3-report.md` name places for this slice.
- A *Check* written `npm test -- <file>` is meant as a focused run: run the one file with
  `node --test --test-concurrency=3 <file>` (Python files from their directory, `python -B <file>`).
- Do not touch `figures.ts`, `movements.ts`, `figure-parts.ts`, `craftsman-bodies.png`,
  `craftsman-arms.png`, `mage-bodies.png`, `mage-arms.png`, nor their lines in `README.md` and the tests.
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

### Slice 4 — the credits and the texts name the own drawings

- **Goal:** Every text says where the craftsman, the bear and the fox come from: they are the game's own drawings, brought in by slices 2 and 3. In `src/browser/view/credits.ts` the credit „Niedźwiedź i lis” of the pack „[LPC] bears, deer, lions and more” goes, with what its comments say of the bear and the fox; the credit of the dust stays, and so do the icons `anvil`, `bear-head` and `fox-head` with theirs. In `tests/view/icons.test.mjs` the pack, its line, its page and its licence go, the twelve files of the three figures are assigned to the game's own drawings, and the comments and names count two packs. In `README.md` the list of the pictures names two packs, says of the craftsman, the bear and the fox that they are the game's own, and the section on the mage made of parts covers the craftsman: his materials in `assets/sprite-sources/craftsman/`, the kaftan the game's pictures do not show, and `node scripts/craftsman-sprites.mjs`, which joins them; the strips of the pack and the variants no longer stand there. The opening comment of `scripts/mage-materials.mjs` names the two directories and the two scripts that use it. The skill `loop2-scene-art` says in both of its copies, word for word the same, that a frame of the craftsman too is changed in its materials and joined by its script. Nothing the player sees changes but the list of authors, which the slice looks at in the running game.
- **Change:** `src/browser/view/credits.ts` · `tests/view/icons.test.mjs` · `README.md` · `scripts/mage-materials.mjs` · `.claude/skills/loop2-scene-art/SKILL.md` · `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:84-97` To do 12 to 14 · `scripts/craftsman-sprites.mjs` · `guidelines/coding.md` · `guidelines/testing.md` · `src/browser/AGENTS.md` · `foundations/part_map.md:3-35` browser-view · `foundations/invariants.md:1337-1346` sprite-credits · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game and Operate the game with Playwright CLI · Foundation entries, rows 1, 2, 5 and 6
- **Model:** cheaper
- **Risk:** none
- **Checks:** first, the two tables of `tests/view/icons.test.mjs` changed and its tests seen to fail · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/icon-credits.test.mjs` · `npm test -- tests/agent_workflow/test_loop2_scene_art_skill.py` · `diff .claude/skills/loop2-scene-art/SKILL.md .agents/skills/loop2-scene-art/SKILL.md` prints nothing · `git ls-files -z -- ':!.the-way' ':!foundations' | xargs -0 rg -n -U "bears,\s+deer|craftsman-variants|craftsman-<label>|sprite-sources/craftsman-|body-idle|outfit-idle"` prints no line · `npx eslint src/browser/view/credits.ts tests/view/icons.test.mjs scripts/mage-materials.mjs` · `npx prettier --check src/browser/view/credits.ts tests/view/icons.test.mjs scripts/mage-materials.mjs` · `npm run typecheck` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** Slice 2 · Slice 3

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 1 — Gdy wchodzi własny rzemieślnik, z repozytorium znikają materiały, z których złożono obecnego, a z D-539 zostaje najwyżej zdanie o miejscu takich materiałów.
- Settlements to record, row 2 — Gdy wchodzą własny niedźwiedź i własny lis, paczka „[LPC] bears, deer, lions and more” znika z listy użytych paczek i z podziękowań.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-271: the paragraph on the craftsman goes, with what *Verification*, *Rationale* and *Rejected* say of the craftsman of a pack; „[LPC] bears, deer, lions and more” goes from the packs in use, and its licence and `cc-by-4-credit` from *Based on* — D-271
- Foundation entries, row 2 — 2. D-539: what stays is where the materials of the own drawings made of parts lie, the kaftans included, and that a script run by hand joins the parts into finished files; the outfit, the strips of the body and their script go, and so does `pixel-crawler-terms` from *Based on* — D-539
- Foundation entries, row 5 — 5. `lpc-bears-deer-lions-licence` and `cc-by-4-credit`, which nothing else rests on
- Foundation entries, row 6 — 6. `sprite-credits`: the two facts go from *Rests on*; its check is the tests of `tests/view/icons.test.mjs` that carry its name
