# Handoff — reviewer of slice 23, task krajobrazy-map

## Delegation and stage

The person who requested this cycle has delegated intermediate choices to the cycle. Your method is `.the-way/task-cycle/review/SKILL.md` — read it whole. You review one slice, read-only; you made none of it. The slice has a review of its own because it adds files at a trust boundary.

- Worktree (your root): the task's worktree (branch task/krajobrazy-map)
- Range to review: 382fcf4e..49c60f12 (slice 23)
- Trust boundary: yes, `assets/sprites/**` — check crafted input at that boundary. Irreversible operation: no.
- Frozen task: `.runs/task-cycles/krajobrazy-map/task.md`; spec: `.runs/task-cycles/krajobrazy-map/spec.md`; plan: `.runs/task-cycles/krajobrazy-map/plan.md`
- The author's report: `.runs/task-cycles/krajobrazy-map/reports/executor-23-report.md`
- Your report: `.runs/task-cycles/krajobrazy-map/reports/review-slice-23-report.md` (input of the cycle's scripts; write it even if a note says subagents return findings as text)
- Your directory for working copies: `.runs/review-slice-23/`
- Other files of the record directory are not yours to read.

## Your slice (copied from the plan)

### Slice 23 — the ground is measured on every map, and what is lost is mended

- **Goal:** On the running scene with the clock held the maker measures, on every map, the ground at streak 0, at the full streak and completed, and states that the full streak shows on each and that no sunset or afternoon comes near gold. For every map that can have frost — all but those of Martwa strefa, at 37 °C — it measures ground, sky, trunks and walls under the frost's edge, with shadow, fog and the full campfire, in those three states and after a death of cold, and `tests/view/scene-frost-contrast.test.mjs` takes for each map the ground at which the better of the two contrasts is lowest, with the outline or the fill at 3:1 or more; a comment says that a change of light or ground needs a new measurement. A craftsman can light a fire in Martwa strefa too (D-560), so the light of a campfire is looked at on its ash-grey ground. The dust of a missed gathering and of a scuffle is looked at on every kind; where it is lost, `assets/sprites/dust.png` is recoloured once for all maps, pixels alone. Specks, night and warmth that do not stand out are mended in the tokens. The report gives the numbers and, for each effect, whether anything covers it; no threshold decides but that of the frost. One browser at a time across the sessions of this computer, only with at least 6 GB of physical memory free, on the graphics card, whose name read from the game's own canvas stands in the report, with the clock held by the browser tool; it is closed right after. Without a graphics card the slice returns with the look unchecked. Slice 19 saw the dust of a missed gathering nearly lost on Pustkowie and the den (brown on the olive brown of the berry bush, hardest at night in „Pustkowie — legowisko II”): this slice looks at it.
- **Change:** `src/browser/tokens.css` · `tests/view/scene-frost-contrast.test.mjs` · `assets/sprites/dust.png`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `src/browser/tokens.css:206-231` the frost and the common light · `src/browser/tokens.css:345-348` the cold layer and the specks · `.claude/skills/loop2-scene-art/SKILL.md:1-180` The order of steps, The three checks · `.claude/skills/loop2-scene-art/SKILL.md:385-419` Flashes, Who judges · `.claude/skills/loop2-play/SKILL.md:30-114` Start the game, Operate the game with Playwright CLI · `.claude/skills/loop2-play/SKILL.md:480-639` Check the look of the scene · `.claude/skills/loop2-play/SKILL.md:115-255` Check the phone layout · `src/browser/view/scene-look.ts` · `.runs/task-cycles/krajobrazy-map/spec.md:149-149` 7. Warmth and gold, the measurement · `.runs/task-cycles/krajobrazy-map/spec.md:167-172` 9. Frost, specks and dust · `.runs/task-cycles/krajobrazy-map/task.md:34-37` To do · `.runs/task-cycles/krajobrazy-map/task.md:39-39` To do · `.runs/task-cycles/krajobrazy-map/task.md:77-107` Questions to settle, question 1, the maps in the game · `.runs/task-cycles/krajobrazy-map/task.md:248-252` Context, the contrast of the frost · `foundations/decisions.md:14074-14107` D-372 · `foundations/decisions.md:14108-14128` D-415 · `foundations/invariants.md:497-506` design-token-contrast · `foundations/invariants.md:1237-1246` sprite-file-content · Foundation entries, rows 9, 11 and 15
- **Model:** strongest — judging colours on 29 maps and correcting them is a visual judgment
- **Risk:** trust boundary — `assets/sprites/**`
- **Checks:** `npm test -- tests/view/scene-frost-contrast.test.mjs` · `npm test -- tests/view/scene-look.test.mjs` · `npm test -- tests/view/icons.test.mjs` · `npm test -- tests/view/scene-picture.test.mjs` · `npm test -- tests/scene-stills.test.mjs` · `npm test -- tests/invariants/test_design_token_sources.py` · the measurements above, a table of maps in the report
- **Depends on:** Slices 15, 20 and 21 · Foundation entries, rows 9, 11 and 15

The Foundation entries rows it names stand in the plan's table *Foundation entries*.

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 9 — D-322 — D-322
- Foundation entries, row 11 — D-372 — D-372
- Foundation entries, row 15 — D-415 — D-415

## Rules of this session

- Never run the product's full gate (`npm test`) on this computer: CI on the request is the gate. Focused Node tests may run in the background, one run at a time.
- A browser: one at a time across the machine's sessions, only with at least 6 GB of physical memory free, closed right after use.
- Long runs go through run_in_background.
- The try-out at `the try-out outside the repository` may be read, never written.
- Memory is low on this computer: run Node tests with `--test-concurrency=3` and Stryker with `--concurrency 3` (the same tests, fewer side by side; `npm test -- <file>` runs one file and is fine); before a full test set, mutation tests or a browser check free physical memory and, below 6 GB, wait in the background and check every minute; a background command killed for lack of memory is no test failure: run it again later.

## Working copies

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository. In a product, a worktree or checkout made to run checks gets its `.the-way` populated, and the dependencies those checks need installed as the product's own rules give, before they run; otherwise they fail for that reason. The screenshot that a screenshot tool, such as the Playwright server, saves by itself under its session's directory is moved into the agent's directory and the original removed, except a screenshot that is shown to the human: that one goes where `task-cycle/change/ui_check.md` says, to the place the product's foundation settles for screenshots, and into the agent's directory only where no such place is settled. The files that a product's own tools and tests make by themselves are no working copy of the agent and stay outside this rule. Before the agent returns, each time it returns, it removes its copy — a worktree with `git worktree remove --force`, then `git worktree prune` — keeps in `reports/` beside its report what the report needs, the input and command of a probe that shows a finding among them, and states in the report where each copy stood and that it was removed. Where a removal fails, the agent finishes all the same and names in the report the remainder, with its full path and the reason it stayed. It removes a copy, as any directory, by its path written out in full in the command, never through a shell variable: an empty variable turns the removal on the directory the shell stands in.

The line ranges of `foundations/decisions.md` may point at other entries: read decisions by identifier.
