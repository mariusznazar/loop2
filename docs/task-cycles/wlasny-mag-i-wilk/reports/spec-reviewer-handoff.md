# Handoff — reviewer of the spec (write-spec, review)

The person who requested this cycle delegated intermediate choices to the orchestrator. Never label an answer as that person's approval.

- Worktree (work only here, from its root): , branch task/wlasny-mag-i-wilk, base and head fe5dce56.
- Method: `.the-way/task-cycle/spec/SKILL.md` — you review the spec; you did not write it. Read-only: change no file of the repository.
- Frozen task: `docs/task-cycles/wlasny-mag-i-wilk/task.md` (read whole). Spec under review: `docs/task-cycles/wlasny-mag-i-wilk/spec.md`.
- Report: `docs/task-cycles/wlasny-mag-i-wilk/reports/spec-reviewer-report.md`. The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it); writing it is required.
- Your directory for working copies: `.runs/spec-reviewer/`.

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

`cycle.md` and the other files of the record directory (other agents' handoffs, reports, findings) are not yours to read unless this handoff names them.

## Added after the designer's dispatch (part of the spec's requirements)

The day advisor, answering for the human (2026-12-23): the mage's parts are shared with a second task, "ruch osobno od rysunku" (you may read a private note of the author). Its cycle will start soon, describes the movements in the game's data and is to move this mage. So every mage variant is drawn from head, torso, two arms, two legs, with a recorded hand point and a recorded pivot of each arm and leg; arms never painted onto the torso. That description of movements is not designed here. The form of the part files is to be agreed with that task's session before it is written.

## Gap of the designer's reading

The designer read `guidelines/styleguide-browser-view.md` and `guidelines/testing.md` only in part. Read both whole and judge the spec against them too.

## Answers of the start of the cycle

- Trust boundary: yes — browser-view names `assets/sprites/**` and `assets/sprite-variants/**` (files from outside).
- Irreversible operation: no.
- Open design choice: how the mage built of parts becomes what is seen (the game composes it, or a script makes frames beforehand); where the materials of the variants, of the chosen mage and wolf and the chosen mage's kaftan lie; whether the chosen mage needs another crop on the small pictures. No reserved choice: no new language, framework, library, store, login or hosting.
- The request targets `main`; task 2 (the drawings page, branch task/strona-przegladu-rysunkow) merges first. Its commits are not this task's change.

## What matters to the design

- The human wants speed ("byle było szybciej"): settle completely what phase 1 needs (variants drawn, placed and visible on the drawings page; the cycle then stops for the choice), and for what follows the choice settle only what binds phase 1 (the form of the materials and of the files, so a chosen variant moves into the game without redrawing). Prefer the smallest design that satisfies the task.
- The drawings page itself is not yet in the branch (task 2 is making it); its variant reader `scripts/drawing-variants.mjs` is at fe5dce56. `variant.json` is required for a character and a creature; a bad file stops `npm run drawings`, not the build of the game. `assets/sprite-variants/README.md` says otherwise in these two points; follow the reader. The reader may still change.
- The drawings are made by an agent writing pixels by code (no drawing program, no new pack). Say in the spec what form the source of a drawing takes.
- Memory on this computer is short: nine sessions work. Run no full test gate and no browser.

## What to read

- Decisions of `foundations/decisions.md`: D-18, D-271, D-272, D-273, D-315, D-316, D-317, D-319, D-320, D-322, D-349, D-364, D-389, D-415, D-445, D-539, D-540, D-550, D-554, D-600, D-601. New wording the task carries is in the task's *Decisions in play*. New decision numbers of this task run from D-640 to D-659.
- Invariants of `foundations/invariants.md`: sprite-file-content, sprite-credits, application-build-drawings, application-build-output, content-identifiers, node-script-rules.
- `foundations/part_map.md`: parts browser-view, simulation, build-tools, agent-workflow. `foundations/glossary.md`.
- Guidelines, each whole: `guidelines/coding.md`, `guidelines/coding-content-data.md`, `guidelines/coding-browser-module.md`, `guidelines/coding-node-script.md`, `guidelines/testing.md`, `guidelines/styleguide-browser-view.md`.
- `.claude/skills/loop2-scene-art/SKILL.md` (how pictures of the scene are made and checked).
