# Handoff - executor of slice 1

The user who requested this cycle delegated intermediate choices to the orchestrator. Do not ask the human and do not seek approval.

- Worktree (work from its root): `the worktree`, branch `task/walka-cios-po-ciosie`.
- Your method: `.the-way/task-cycle/change/SKILL.md`, the variant "a slice, or the retry of a slice". Commit by path, message in English. Boundary: your slice; no review, no next slice.
- Report path: `docs/task-cycles/walka-cios-po-ciosie/reports/executor-1-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); write it as a file, with the sections "Unread material" and "Searches not found or unclear" and each check with its command and exit code.
- Your directory for working copies: `.runs/executor-1/`.
- `cycle.md` and the other files of the record directory are not yours to read, save what this handoff names.
- The frozen task is `docs/task-cycles/walka-cios-po-ciosie/task.md` and the reviewed spec `spec.md` beside it; your section names the passages, copied below. The ranges of code in your section were taken before later commits: find the place by its heading or identifier where a range has moved.
- Memory of this computer is nearly full. Before any test or build at least 5 GB must be free; tests at most 2 processes at once (`--test-concurrency=2`); `tests/quality`, typecheck, build and `npm ci` always in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; never the full gate `npm test` without a file. A browser: one at a time, headless, only with at least 6 GB free. Other worktrees are read-only.

## Your section of the plan, word for word

### Slice 1 — the tests quote the changed sentences

- **Goal:** The entries of the fight stand in new words before any code changes (Foundation entries, row 8 and Foundation entries, row 18), so eleven lines of the tests quote words that are gone and five quote the sentence of the scuffle. Once this is made, the foundation check passes and no test checks anything else than before. The ten lines `decision: D-316 "What attacks the character stands beside the mage …"` quote the first words of the sentence of D-316 that now says where the attacker runs in from and stands. The line of D-711 about an animal in `tests/view/scene-figure.test.mjs` quotes the sentence that took its place. The five lines `decision: D-316 "The two scuffle, …"` go without a successor; the assertions under them stay, because the scuffle leaves the code only in Slice 25 and Slice 26, which remove them. Take every quotation from the entry itself, never from this section. Any further quotation the foundation check names as gone because of the entries of this change is repaired here the same way, and named in the report.
- **Change:** `tests/view/scene-host.test.mjs` · `tests/view/scene-picture.test.mjs` · `tests/view/scene-timeline-effects.test.mjs` · `tests/view/scene-marks.test.mjs` · `tests/view/scene-figure.test.mjs`
- **Read:** `guidelines/coding.md` · `guidelines/testing.md` · `guidelines/coding-browser-module.md` · `src/browser/AGENTS.md` · `tests/view/scene-picture.test.mjs:1664-1800` the tests of the creature and of the cloud · `foundations/decisions.md:13778-13867` D-316 · `foundations/decisions.md:14453-14470` D-711
- **Model:** same — the orchestrator of this cycle works on Sonnet, so a class below it would be Haiku, too weak for these slices and their reading
- **Risk:** none
- **Checks:** start from the foundation check, which names each quotation that no longer stands; `python the shared queue script of the main checkout -- npm run typecheck`; `python the shared queue script of the main checkout -- npm run build`; `node --test --test-concurrency=2 tests/view/scene-picture.test.mjs tests/view/scene-timeline-effects.test.mjs tests/view/scene-marks.test.mjs`; `python -B .the-way/elements/common/foundation_check.py`. **Limits, for every command here:** before any test or build at least 5 GB of memory is free; tests run at most 2 processes at once; `tests/quality`, typecheck, build and `npm ci` always run in the background through the shared queue `python the shared queue script of the main checkout -- <command>`; the full gate, `npm test` with no file, is not run, since CI on the request is the gate; a browser runs one at a time, headless, only with at least 6 GB free, and a check left out for memory is reported as left out.
- **Depends on:** Foundation entries, rows 8 and 18

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 8 — 8. D-316 — What does the scene show, and from what does it draw? — D-316
- Foundation entries, row 18 — 18. D-711 — an animal moves by a description of its own — D-711

## Current ranges of the foundation entries (these hold over the plan's)

- D-316: `foundations/decisions.md:13792-13856`
- D-711: `foundations/decisions.md:14436-14454`

## Entries written for the plan's Foundation entries rows

- Foundation entries, row 8: D-316 in `foundations/decisions.md`, read whole by its heading
- Foundation entries, row 18: D-711 in `foundations/decisions.md`, read whole by its heading


## Working copies (copied from the cycle's rules)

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

