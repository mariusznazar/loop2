# Handoff — first commit: the split of a character into parts

You are dispatched by the task cycle of the-way; the user delegated intermediate choices to the orchestrator.

- Worktree (work only here): . — branch task/ruch-osobno-od-rysunku, base fe5dce56. The commits up to the base are another task's and are not your change.
- Method: .the-way/task-cycle/change/SKILL.md, read whole; your variant: "the whole change as the one author", where the whole change of this dispatch is ONLY the first commit described below. No foundation decision entries in this commit; the part map line only if foundation_check asks for one.
- Frozen task: .runs/task-cycles/ruch-osobno-od-rysunku/task.md — read whole. Do not read cycle.md or other files of the record directory.
- Your directory for working copies: .runs/parts-author/
- Report path: .runs/task-cycles/ruch-osobno-od-rysunku/reports/parts-report.md (input of the cycle's scripts; write it there).

## What this commit holds

The task, *To do* 1, word for word:
> - Pierwszy krok cyklu, w osobnym commicie, zapisuje podział postaci na części: głowę, tułów, dwie ręce i dwie nogi, z punktem dłoni i punktem obrotu. Numer tego commita cykl od razu podaje sesji `loop2-mag-i-wilk-wdrozenie`, która prowadzi zadanie 4, żeby warianty maga od początku pasowały do opisu.

A new data file in src/browser/sim/data/ (with its row in guidelines/coding-content-data.md) that records the split, so that (a) task 4 draws its mage of parts by it, (b) today's mage and craftsman of the packs can get parts cut from their own drawings, and (c) one description of a movement, written later, moves all of them. It is types and constants only: no movement, no pictures, nothing in the view.

The cycle of task 4 has a spec that already proposes a split, and you adopt it. Read decisions 2 and 3 of .runs/worktrees/wlasny-mag-i-wilk/.runs/task-cycles/wlasny-mag-i-wilk/spec.md (read only; that worktree is not yours). In short: six parts (head, torso, near arm, far arm, near leg, far leg; near is the side turned to the viewer when the figure faces right), the points neck, near/far shoulder, near/far hip and the torso's base, a pivot for each arm and leg, a hand point for each arm; the frame places only the torso and the rest hangs on its points; a usual order of parts back to front.

One thing their spec leaves to its maker and this commit must fix: a movement names a drawing of a part, so the drawings of each part need COMMON NAMES shared by all characters. Choose that set of names. Their limit: at most 4 drawings for an arm and a leg, 3 for the torso and the head, plus a quarter turn (pixels are never turned through a free angle, D-349); exceed it only where a movement cannot be made otherwise, and say which and why. Test your set against every action found in src/browser/sim/data/ (actions.ts and whatever else gives the character something to do: walking, bending/gathering each resource, campfire, eating, dressing wounds, crafting, repair, putting on, throwing away, spells, every act of a fight) and against hit, dodge and death; put in the report a table: action -> which drawings of which parts compose its movement. Say in the data's comment, for each name, what the drawing shows, concretely enough for a person drawing it. Note also how a held thing relates to the hand point (the thing is a separate picture; its grip point belongs to the thing, not the part).

## Reading
- foundations/decisions.md: D-18, D-271, D-316, D-349, D-364, D-540, D-600.
- guidelines/coding.md, guidelines/coding-content-data.md, guidelines/testing.md, each whole.
- src/browser/sim/data/scene.ts.

## Tests
Run focused Node tests only, one run at a time, never the full gate (`npm test`); CI runs it. No browser.

## Working copies (word for word from the cycle's rules)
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
