# Handoff

The person who requested this cycle has delegated intermediate choices to the orchestrator; never label an answer as that person's approval. You ask questions of the orchestrator only through your report (status `questions`); you do not ask the human.

- Worktree (work only here): ``, branch `task/przewodnik-reguly-ogolne`, `.the-way` at `389d57f135b5a412c9eb4088675ea51271316711`. Run the-way's scripts from that root as `.the-way/<path>`.
- Method: read `.the-way/task-cycle/change/SKILL.md` (`make-change`) whole, in the variant named below, and a file it names only when the step or variant that names the file comes. The product's `AGENTS.md` (loaded in your context) rules apply: read `guidelines/coding.md` before changing product code, `guidelines/testing.md` before changing a test, `guidelines/styleguide-browser-view.md` before changing a file of `browser-view` (a slice's *Read* says in which ranges), `src/browser/AGENTS.md` for `src/browser/`.
- Frozen task: `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md` (Polish; sha256 86445e30426f). Plan: `.runs/task-cycles/przewodnik-reguly-ogolne/plan.md`. No spec. Read of the task and plan: only what your *Read* names.
- Answers of step 4: trust boundary: no; irreversible operation: no. No screen changes look or behaviour; no walk through the running product is needed.
- **Held back by the human's launch message: the full gate.** Run no `npm test` without a file and no other full gate until the orchestrator tells you the start signal has come. Focused checks named in your *Checks* are yours to run. A check that needs `npm ci` — run it once in the worktree, as the product's rules give, only where your *Checks* name it.
- Commit your work in the worktree, by path (`git add <path> …`, never `git add -A`, `.` or `commit -a`), messages in English in the style of the repository's history (`git log --oneline -10`). Never force-push; do not push.
- `cycle.md` and the other files of `.runs/task-cycles/przewodnik-reguly-ogolne/` — other agents' handoffs, reports and findings — are not yours to read unless this handoff names them.

An agent of the cycle that makes a working copy to check something — a worktree of a commit, a clone, a script, a screenshot, a prepared input of a test — makes it in a directory of its own directly under the ignored `.runs/` of the task's worktree, the directory its handoff names; never in the system's temporary directory, in the scratch directory of a session or in the main checkout of the repository.

Remove each copy before you return (`git worktree remove --force`, then `git worktree prune`, for a worktree; a directory by its full path written out, never through a shell variable), keep in `reports/` beside your report what it needs, and state in the report where each copy stood and that it was removed; name any remainder with its full path and reason.

The report file is the input of the cycle's scripts (`task-cycle/remarks_check.py` reads it): write it in full to the path below. Its sections include **Unread material** (what this handoff names that stayed unread or was read in part, or `none`) and **Searches not found or unclear** (each thing looked for and not found or unclear, or `none`), and, under `make-change`, your own-work check, **Other places that state what changed** and, for a fix, **Defects left uncorrected**. Return: status, commits, a one-line check result naming what failed or did not run, and the report's path.

## This dispatch

Stage: the executor of slice 11 of the plan, variant of `make-change`: "a slice, or the retry of a slice". Directory for working copies: `.runs/executor-11r/`. Report: `.runs/task-cycles/przewodnik-reguly-ogolne/reports/slice-11-retry-report.md`. Base of the slice: `8a38c9fc`.

Your slice's section of the plan, copied word for word from `plan.md`:

### Slice 11 — the screen of a map run, the skill of the scene's pictures and the limit of 120 000 tokens

- **Goal:** „The scene of a map run”, „The body row of a map run”, „The chronicle of a map run” and
  „The end-of-run window” become one section „The screen of a map run”, between „The screen Wiedza”
  and „The list of accounts”, in the form of a screen the code holds whole: *Decision* names every
  decision the screen carries out, the decisions of places Slices 1–5 moved sentences to among them
  (D-320, D-365, D-133, D-322, the new decision of the body row and the others they wrote for this
  screen) and the general ones (D-39, D-40, D-44); *Invariant* `none`; one line with the screen's
  files and what to look for in them, the files of the program editor, of the window of a rule and
  of the hint of the tutorial among them; a short list of the rules no decision and no general rule
  states, each with a short reason, the order of the layers of the scene among them, which the skill
  `loop2-scene-art` uses; *Good* and *Bad*, each in one line; in Polish. The description leaves; a
  rule stated elsewhere does not stay; a rule another section holds as well moves to the general
  rules. Both copies of the skill, `.claude/skills/loop2-scene-art/SKILL.md` and
  `.agents/skills/loop2-scene-art/SKILL.md`, point, byte for byte alike, to the place where the order
  of the layers now stands instead of „the section "The scene of a map run"”. Then the slice counts
  the five guideline files with the command of *Checks*. Where they hold more than 120 000 tokens it
  shortens, in this order: first the wording of the rules; then it removes the rules it judges least
  needed, only of the screen of a map run, of „The screen Programy” with „Program editor” and „The
  window of a rule and of a rule group”, of „Hints of the tutorial” and of „The screen Wiedza”, never of
  Siedziba, Postać, Mapy or the list of accounts; where that does not suffice, it stops and returns
  `blocked`. Its report names each rule removed for length; for each removed rule about a thing the
  rebuild does not change it gives the rule with its reason and the task N whose goal names that
  thing — the editing of a rule, the column of a program and the window of a rule, also on the screen
  of a map run: 5; the tutorial, its windows and moments and the pause of the first map run: 6;
  Wiedza: 7; the rest of the screen of a map run (layout, header, scene, body row, chronicle,
  backpack and gear, end-of-run window): 4 — for the orchestrator to write into the notes of the
  project, which the slice does not touch. The report also names each rule dropped as stated
  elsewhere, with where it is stated.
- **Change:** `guidelines/styleguide-browser-view.md` · `.claude/skills/loop2-scene-art/SKILL.md` ·
  `.agents/skills/loop2-scene-art/SKILL.md`
- **Read:** `guidelines/styleguide-browser-view.md:1-1401` Roles and Rules up to the screens ·
  `guidelines/styleguide-browser-view.md:2183-2609` The scene of a map run, The body row of a map run ·
  `guidelines/styleguide-browser-view.md:2890-3037` The chronicle of a map run, The end-of-run window ·
  `guidelines/testing.md` · `guidelines/coding.md` ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:28-33` To do, items 2–4 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:54-54` To do, item 9 ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:60-61` Acceptance criteria ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:100-106` Questions to settle ·
  `.runs/task-cycles/przewodnik-reguly-ogolne/task-frozen.md:120-125` Context ·
  `.the-way/product-guidelines/styleguide/template.md:151-177` Sections of screens ·
  `foundations/decisions.md:13613-13659` D-320 · `foundations/decisions.md:12384-12512` D-337
- **Model:** same — it judges which rules of the largest screen no other place states and, where the
  limit asks, which rules of the screens in rebuild are least needed.
- **Risk:** none
- **Checks:** `python -B -c "from pathlib import Path; n = sum(len(Path(p).read_text(encoding='utf-8')) for p in ('guidelines/styleguide-browser-view.md', 'guidelines/testing.md', 'guidelines/coding.md', 'guidelines/coding-browser-module.md', 'guidelines/coding-browser-api-client.md')); print(-(-2 * n // 5))"`
  — prints at most 120000 · `python -B scripts/test.py tests/agent_workflow/test_loop2_scene_art_skill.py` ·
  `python -B .the-way/instruction-files/check_instructions.py` — no error ·
  `python -B .the-way/elements/common/foundation_check.py` — reading its report: no error at
  `guidelines/styleguide-browser-view.md` · `rg -n '^### ' guidelines/styleguide-browser-view.md` —
  under `## Rules` the screens' sections „The screen Siedziba”, „The screen Postać”, „The screen
  Mapy”, „The screen Programy”, „The screen Wiedza”, „The screen of a map run”, „The list of accounts”
  in this order, last ·
  `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'section\s+"The\s+scene\s+of\s+a\s+map\s+run"'`
  — no match
- **Depends on:** Slice 10


## Orchestrator's notes for this slice

- Done so far: the decisions stage (new D-507 to D-514, commits up to `26e18f7d`); slice 6 (`3fd31ba2`) and its repair (`0fe9a41b`: the rule "Sections of screens" now states the short form of a built screen's section); slices 7, 8 and 9 (`19b48dca`, `3f509d9d`, `341087e2`: the sections "The screen Siedziba", "The screen Postać" and "The screen Mapy" in the short form — read them as your examples — and the general rules they added). Slice 11 starts from base `8a38c9fc`. Find decisions by heading (`### D-<n>`) and the styleguide's sections by heading (line numbers moved).
- Read the styleguide only in the ranges your *Read* names. A rule you drop because a decision or a general rule states it: name that decision or rule in your report. A rule that two screens now have goes to the general rules. Report every rule you remove outright, by name, for the request; rules that concern a thing the rebuild of tasks 4-7 does not change and that you remove go in a section **Rules for the project's notes** of your report (name, text, reason).
- Where the old text gave a rule no reason and you write one, say so in the report (list them): do not invent a reason the sources do not support; where none is found, write what the rule's own layout dimension or the decision's sentence gives and say that no other reason was found.
- The rules of the three shared parts ("Program editor", "The window of a rule and of a rule group", "Hints of the tutorial") go to the general rules, one rule per part under the present heading, with the fields of a rule, as the task's item 5 gives; a rule that another general rule or a decision already states does not move. Each screen's line of files names the file of a part it has (item 5). Where your slice also turns the sections Programy, Wiedza and the list of accounts, the plan says how.
- Slice 10 (`8a38c9fc`) turned "The screen Programy", "The screen Wiedza" and "The list of accounts" and made the three shared parts general rules; its report says the line of files of the screen of a map run must name the editor, window and hint files too.
- Measure the five files with `python -B .the-way/task-cycle/slice_size.py` as your *Checks* give; if they exceed 120 000 tokens, shorten in the order the task's item 3 gives and name every removed rule in your report. Shorten only the screens that tasks 4-7 rebuild; the finished screens' rules (Mapy, Postać, Siedziba, list of accounts) stay whole. Where a removed rule concerns a thing the rebuild does not change, write it into the section **Rules for the project's notes** of your report (name, text, reason, and the task number N from the task's item 3); the orchestrator writes it to the notes file outside the worktree. If the limit cannot be met by the measures of the item, stop and return `blocked` with the numbers.
- You also change the skill `loop2-scene-art` in both copies (`.claude/skills/loop2-scene-art/SKILL.md`, `.agents/skills/loop2-scene-art/SKILL.md`): the same edit in both, and the test `tests/agent_workflow/test_loop2_scene_art_skill.py` checks the copies (run it by its focused command if your *Checks* name it).

## This is the retry of slice 11, one class higher (strongest)

The first executor (`reports/slice-11-first-report.md`; its handoff `reports/slice-11-first-handoff.md`; its last commit `03ce543a`, kept reachable as the reference `refs/cycle-backup/slice-11-failed`; the branch is reset to the slice's base `8a38c9fc`) returned `blocked`: the five guideline files measured 146 012 tokens against the limit of 120 000, and it held that removing every rule it was allowed to remove would still leave 126 931. Read its report first. You may read its work with `git show 03ce543a -- <path>` and reuse its merged section "The screen of a map run" and its edit of the two copies of the skill, but check each against your own reading; do not cherry-pick the commit blindly.

What the first executor did not do, and the task requires first (task item 3, the first bullet: "najpierw krótsze brzmienie reguł"): shorten the wording of the rules of every screen's list — the finished screens' lists (Siedziba, Postać, Mapy, the list of accounts) included, without removing a rule — and the *Good* and *Bad* lines and the file lines, before removing any rule. Only then (second bullet) remove the rules you judge least needed, and only of the parts the rebuild of tasks 4-7 changes: the screen of a map run, "Program editor", "The window of a rule and of a rule group", "The screen Programy", "Hints of the tutorial" and "The screen Wiedza"; the rules of Mapy, Postać, Siedziba and the list of accounts all stay. The general rules and the other four guideline files are out of scope (task *Out of scope*).

The orchestrator's measure of the gap (characters ÷ 2.5, as `slice_size.py`): the styleguide is now ≈ 84 200 tokens, the other four files ≈ 61 800, so the styleguide must come down to ≈ 58 200 — about 26 000 tokens less than at the base of this slice (after the merge of the four map-run sections, which your merge shrinks by a few thousand). The sections: "The screen of a map run" ≈ 7 600, Postać ≈ 6 900, Mapy ≈ 5 600, Siedziba ≈ 4 300, "The window of a rule and of a rule group" ≈ 4 000, "Hints of the tutorial" ≈ 2 500, "Program editor" ≈ 2 100, Wiedza ≈ 1 800, the list of accounts ≈ 1 100.

If, after both measures taken as the task orders them, the five files are still over 120 000, return `blocked` with the numbers of each measure you took and the exact gap left; do not touch the general rules and do not stop before you have shortened the wording of every list. Report each removed rule by its name, and write into the section **Rules for the project's notes** of your report each removed rule whose subject the rebuild does not change (name, full text, reason, and N: the task its subject belongs to by the task's item 3).
