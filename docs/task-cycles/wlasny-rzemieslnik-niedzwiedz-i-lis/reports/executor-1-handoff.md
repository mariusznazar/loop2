# Handoff: executor-1, slice 1

The user delegated the intermediate choices of this task cycle to the orchestrator; no go-ahead here
is the human's approval. Stage: a slice of the plan. Variant of the method: "a slice, or the retry of
a slice".

- Worktree (work from its root): `the task's worktree`
- Method: `.the-way/task-cycle/change/SKILL.md` if present there, else
  `.the-way/task-cycle/change/SKILL.md`. Read it whole.
- Report: `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/executor-1-report.md`. The report file is the input of the cycle's scripts
  (`task-cycle/remarks_check.py` reads it).
- Directory for working copies: `.runs/executor-1/`.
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

## Notes

- The slice writes Foundation entries row 1 itself, as its *Goal* gives. Read
  `.the-way/task-cycle/skill/foundation_step.md` for how the-way writes an entry.
- Two other agents work at the same time in worktrees of their own under `.runs/` (bears, foxes); they
  touch only `assets/sprite-variants/creatures/`.


## The slice's section of the plan, word for word

### Slice 1 — the script joins a craftsman of parts too

- **Goal:** `node scripts/mage-sprites.mjs` makes, beside every mage, from every directory `assets/sprite-sources/craftsman-<label>/` the four sheets of the plain craftsman and of the craftsman in the kaftan with their `variant.json`, in `assets/sprite-variants/characters/craftsman/<label>/` and `<label>-kaftan/`. Which figures there are stands in one table of the script: the beginning of the materials' directory and the key of the character in the game's data, `mage` with `elementalMage` and `craftsman` with `craftsman`. Joining, the form of the files, every refusal and the rule that nothing is written unless all of them join stay as they are and hold for both figures; the refusal of a label that would take another's kaftan directory is judged within one figure, so mage `1` and craftsman `1` stand together. The directory `assets/sprite-sources/craftsman/`, with no hyphen and label, belongs to today's craftsman and is passed over. A figure with no materials is passed over; only where no figure has any does the script refuse. The files keep their names, `scripts/mage-sprites.mjs` and `scripts/mage-materials.mjs`; their opening comments and messages speak of both figures where they speak of the mage alone. The case of the committed variants goes over both figures and holds for each that the committed directories are exactly those the script makes; with no craftsman committed yet it passes, and it fails for a craftsman's variant with no materials. The sheets of the three mages stay as they are, pixel by pixel. The slice writes Foundation entries, row 1, through the project skill `the-way-update-part-map`, whose method is the file named in *Read*, as one sentence changed, and widens the section "The mage made of parts" of `README.md` by the craftsman. Both edits stay small, since a parallel branch changes these two files. No guideline names anything that changes.
- **Change:** `scripts/mage-sprites.mjs` · `scripts/mage-materials.mjs` · `tests/mage-sprites.test.mjs` · `README.md` · `foundations/part_map.md`
- **Read:** `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/task.md:41-46` To do 3 · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:78-94` 3. The form of the materials' files — provisional · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:96-109` 4. Where everything lies · `.runs/task-cycles/wlasny-rzemieslnik-niedzwiedz-i-lis/reports/task-4-spec.md:111-126` 5. The script and its units · `guidelines/coding.md` · `guidelines/coding-node-script.md` · `guidelines/testing.md` · `foundations/part_map.md:79-128` build-tools · `.the-way/elements/part-map/skill/SKILL.md` · `.the-way/elements/part-map/skill/write.md` · `tests/node-script-support.mjs` · `foundations/decisions.md:1147-1160` D-82 · `foundations/decisions.md:914-931` D-425 · `foundations/decisions.md:993-1006` D-537 · `foundations/decisions.md:6032-6047` D-539 · `foundations/decisions.md:6068-6083` D-601 · `foundations/invariants.md:1547-1555` node-script-rules
- **Model:** cheaper
- **Risk:** none
- **Checks:** first, before the script changes, a case of `tests/mage-sprites.test.mjs` in which a craftsman's directory beside a mage's is written under `characters/craftsman/`, seen to fail · `npm test -- tests/mage-sprites.test.mjs` · `npm test -- tests/craftsman-sprites.test.mjs` · `node scripts/mage-sprites.mjs`, then `git status --short -- assets` prints nothing · `node scripts/mage-sprites.mjs surplus` ends with code 2 and a line starting with `usage:` · `npm test -- tests/invariants/test_node_script_rules.py` · `npm test -- tests/quality/test_function_and_file_size.py` · `npx eslint scripts/mage-sprites.mjs scripts/mage-materials.mjs tests/mage-sprites.test.mjs` · `npx prettier --check scripts/mage-sprites.mjs scripts/mage-materials.mjs tests/mage-sprites.test.mjs README.md` · `python -B .the-way/elements/common/foundation_check.py`
- **Depends on:** none

Rows of the plan's *Foundation entries* that the section above names:
- Foundation entries, row 1 — 1. Part map, `build-tools`: the part joins the parts of the craftsman, as those of the mage, into the finished frames of its variants — build-tools
