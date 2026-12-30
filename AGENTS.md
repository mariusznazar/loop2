## Backlog

- Projects: the key `projects` under `loop2` in the locations file `~/.the-way/locations.json`, which lies on the author's disk outside every repository. The folder the key names is in the author's private notes. Where the file or the key is missing, or an agent cannot open it, it asks the human and offers to add the key to the file.
- Tasks: the key `tasks` under `loop2` in the same file. The list of tasks the key names is in the author's private notes. Where the file or the key is missing, or an agent cannot open it, it asks the human and offers to add the key to the file.
- Task rules: the key `task-rules` under `loop2` in the same locations file. It names the author's rules for a task's line: its status when new, its move to ready, its dependencies. A missing key or file is handled as for the tasks.

Before changing product code, including scripts and tests, read `guidelines/coding.md`.

Before writing, changing or reviewing tests, read `guidelines/testing.md`.

Before changing a file of the part `browser-view`, read `guidelines/styleguide-browser-view.md`; the part's files are listed in `foundations/part_map.md`.

When working in `src/browser/`, read `src/browser/AGENTS.md`.

To run the game on this computer or operate it in a real browser, read `.claude/skills/loop2-play/SKILL.md`.

To measure the game's balance, check a map before a package is defined, or run the balance instrument, read `.claude/skills/loop2-balance/SKILL.md`.

No change of how the game plays waits before its merge for a measurement of every map: not a new map, not the curves of practice, the branches or their prices, healing or the reference programs, and such a change that adds or changes no map makes no measurement before its merge. A rebuild of the simulation that is not to change how the game plays gives its own proof before its merge, as the section "A rebuild of the simulation" of the skill named below says. A change that adds or changes a map, that is its row in the game maps' data, makes before its merge one short check of those maps. Every map is measured at the end of a project that changed how the game plays, in one task of its plan that also corrects the numbers, and such a project is not closed without it. `.claude/skills/loop2-balance/SKILL.md`, sections "The short check of a new or changed map" and "The measurement at the end of a project", gives how.

Before adding or changing a picture or an effect of the scene, a movement of a figure, or an icon of the game, read `.claude/skills/loop2-scene-art/SKILL.md`.

Every test of this repository runs with `npm test`. A fresh directory gets the environment of Ruff, ShellCheck and shfmt, `.runs/quality-venv`, at the first run of the tests, from `requirements-quality.txt`; that needs Python 3.9 or newer and network access to the Python Package Index, and where it cannot be made the quality test fails with one message that says so.

Claude Code sessions started in the repository root get a warning at start, from the hook in `.claude/settings.json`, when `.the-way` stands on another commit than the pinned one or is not initialized; the rule to stop work on a mismatch stays in force.

<!-- the-way:begin -->
# Pinned the-way process

This repository uses the-way, the process for its foundation, at the commit the gitlink of the Git submodule `.the-way` records. After a fresh clone run `git submodule update --init -- .the-way`; it needs read access to the Git URL in `.gitmodules`. Before use, `git -C .the-way rev-parse HEAD` must show the commit `git ls-files --stage -- .the-way` records. If initialization fails or the commits differ, stop; never use another copy or version of the-way.

Write foundation entries only through the project skills `the-way-record-decision`, `the-way-record-invariant`, `the-way-record-glossary-term`, `the-way-update-part-map`, `the-way-record-environment-fact`. Use the project skills `the-way-find-foundation-entries`, `the-way-define-project`, `the-way-plan-project`, `the-way-lead-project`, `the-way-settle-technology`, `the-way-refine-task`, `the-way-implement-task`, `the-way-plan-task`, `the-way-write-spec`, `the-way-make-change`, `the-way-review-change`, `the-way-critique`, `the-way-review-foundation`, `the-way-maintain-styleguide`, `the-way-maintain-coding-guidelines`, `the-way-maintain-testing-guidelines` for their named work. Where a skill or a file it reads names one without the `the-way-` prefix, use the prefixed project skill, never a personal skill of that name. In a task cycle the methods of the-way apply — `the-way-write-spec`, `the-way-plan-task`, `the-way-make-change` and `the-way-review-change` — even where an installed plugin offers methods of its own.

Run the-way's scripts from this repository's root as `.the-way/<path>`. There `python -B .the-way/elements/common/foundation_check.py` checks this repository's foundation, its guidelines and the part each file git tracks belongs to. The skills of the-way keep their working files under `.runs/`, which `.gitignore` must keep ignored.

Until the part map has its first parts, `.the-way/elements/common/foundation_check.py` reports every file git tracks as claimed by no part; that is expected, and it is not a pass. The first map is written with `the-way-update-part-map`.

Before a merge, every test of this repository runs with its one command, which runs `python -B .the-way/elements/common/foundation_check.py` too: in CI where CI runs on the merge request, and by you where it does not. Report what failed and what stayed unchecked. The one command runs `python -B .the-way/instruction-files/check_instructions.py` too; an error that script reports stops the tests, and a warning does not. While the one command does not run one of these two checks, run it on its own and report the check as left unchecked by the one command. A check that did not run is never a pass. Where this repository has a CI file, CI runs the one command on every merge request, with `.the-way` at the commit this repository pins, and its result is a check this repository requires before a merge, which the repository's owner may bypass. That run, on the last commit pushed to the request, is the full run before the merge: wait for its result and report it. Then no full run is required on the machine where the change is made. Where that CI run gives no result within 30 minutes of the push, because it did not start, waits in a queue, has not ended or the host does not answer, run the command yourself and report that CI gave no result in that time. While this repository has no CI file, nothing but you runs the tests before a merge, and you say so when you report. `.the-way/installation/README.md`, section "Run the one command in CI", says what the CI file of this repository holds.
<!-- the-way:end -->
