# Handoff: executor-2.1, slice 2.1

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-2.1-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-2.1/`.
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

- Phase 2. The human chose craftsman 3, bear 2 and fox 1 (`choice.md` in the record directory). The
  head of your branch is b5696dd8; the plan's base ed618247 has since taken one merge of the mage and
  wolf task's review fixes, so read the ranges of `foundations/` anew where a line number is off.
- A *Check* written `npm test -- <file>` is meant as a focused run. Read `package.json` first: where
  that command would run the whole gate, run the one file with `node --test --test-concurrency=3`
  (or Python's unittest for a `.py` file) instead and say which you ran.
- The plan's *Foundation entries* table is part of your section: it stands below.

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

### Slice 1 — the foundation says what the chosen drawings make true

- **Goal:** The foundation speaks of the own craftsman, bear and fox. Written through the project's skills: Foundation entries, rows 1 to 7. The human chose all three figures on 2026-12-23, so no sentence keeps a case for a figure that stayed. D-271 no longer names the pack „[LPC] bears, deer, lions and more” among the pictures in use, nor the craftsman of a pack anywhere; Pixel Crawler and Smoke & Fire Animated Particle [16x16] stay. D-640 keeps its number and takes a question that covers all own characters and animals; its sentences name only figures whose drawing is in the game: mage, craftsman, wolf, bear, fox. D-415 gains one sentence and does not repeat the one it has on a movement drawn after the choice; its *Rationale* says that the human confirmed on 2026-12-23 only that he always chooses the drawings, and that the rest is the answer of the day's adviser for him. D-539 keeps the picture code of the skill as what the scripts use, and its new words forbid no part drawing of the craftsman in `assets/sprites/`, since another task may bring movements that need one. Three lines `decision:` of `tests/craftsman-sprites.test.mjs` quote sentences that go (two of D-271, one of D-539): they are removed and the tests under them stay as they are, because slice 2 replaces that file. No other file changes, and until slices 2 to 4 are made the code still shows the old drawings.
- **Change:** `foundations/decisions.md` · `foundations/environment_facts.md` · `foundations/invariants.md` · `foundations/part_map.md` · `tests/craftsman-sprites.test.mjs`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/choice.md` · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:84-93` To do 12 and 13 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:138-142` Q4 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:171-175` Q10 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:194-198` Q14 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:234-308` Decisions in play · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:310-322` Settlements to record · `.the-way/elements/common/way_of_working.md` · `.the-way/elements/common/rules.md` · `.the-way/elements/decisions/skill/SKILL.md` · `.the-way/elements/decisions/skill/decide_entry.md` · `.the-way/elements/decisions/template.md` · `.the-way/elements/environment-facts/skill/SKILL.md` · `.the-way/elements/environment-facts/skill/decide_entry.md` · `.the-way/elements/environment-facts/skill/write.md` · `.the-way/elements/environment-facts/template.md` · `.the-way/elements/invariants/skill/SKILL.md` · `.the-way/elements/invariants/skill/write.md` · `.the-way/elements/invariants/template.md` · `.the-way/elements/part-map/skill/SKILL.md` · `.the-way/elements/part-map/skill/write.md` · `.the-way/elements/part-map/template.md` · `foundations/decisions.md:5558-5694` D-271 · `foundations/decisions.md:6065-6083` D-539 · `foundations/decisions.md:6103-6119` D-601 · `foundations/decisions.md:14145-14163` D-415 · `foundations/decisions.md:14164-14178` D-540 · `foundations/decisions.md:14241-14257` D-640 · `foundations/environment_facts.md:78-108` cc-by-3-adaptation-credit to cc-by-4-credit · `foundations/environment_facts.md:948-953` pixel-crawler-terms · `foundations/environment_facts.md:1092-1097` lpc-bears-deer-lions-licence · `foundations/invariants.md:1337-1346` sprite-credits · `foundations/part_map.md:3-35` browser-view · `foundations/part_map.md:79-131` build-tools · `foundations/part_map.md:221-252` External context to the end · `guidelines/testing.md`
- **Model:** same — the slice words six entries that bind each other and later tasks.
- **Risk:** none
- **Checks:** `python -B .the-way/elements/common/foundation_check.py` · `npm test -- tests/craftsman-sprites.test.mjs` · `git grep -n -E "lpc-bears|cc-by-4-credit|bears, deer" -- foundations` prints at most the lines of withdrawn identifiers · `git diff --stat` lists only the files of *Change*
- **Depends on:** none

Rows of the task's *Settlements to record* that the section above names:
- Settlements to record, row 2 — Gdy wchodzą własny niedźwiedź i własny lis, paczka „[LPC] bears, deer, lions and more” znika z listy użytych paczek i z podziękowań.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. D-271: the paragraph on the craftsman goes, with what *Verification*, *Rationale* and *Rejected* say of the craftsman of a pack; „[LPC] bears, deer, lions and more” goes from the packs in use, and its licence and `cc-by-4-credit` from *Based on* — D-271
