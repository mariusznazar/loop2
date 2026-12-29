# Fix report: findings of the review of the whole change

## Status

done with concerns (one Minor finding contested).

## Commit (from 6e92fb956)

- b5eb8bb19 docs: keep the local measurement for a day without GitHub in the balance skill

Files: `.claude/skills/loop2-balance/SKILL.md` +12 -12 and its byte copy `.agents/skills/loop2-balance/SKILL.md` +12 -12.

## Findings

- **Important 1 (15-minute rule with GitHub down): fixed.** The bullet now ends "and ordered on GitHub, where GitHub works." My first report listed those words under "Choices" as present; they were not in the skill then. Check: `grep` for "where GitHub works" now hits line 591, and `git show b5eb8bb19` holds the added line.
- **Minor 1 (full measurement with GitHub down): fixed** as the handoff gives it: "A full measurement always goes to GitHub, and where GitHub does not work it waits for it."
- **Minor 2 (an overlay lying only on the computer): contested.** `--overlay` is not a flag of `progression`: `COMMAND_FLAGS.progression` in `balance/cli.mjs` does not list it, and `parseArgs(["progression","--overlay","x.json"])` refuses with `--overlay is no flag of progression`. No other flag of `progression` that the workflow lets through names a file (`--out` and `--saved` are refused), so no order can depend on a file that lies only on the computer. A sentence about overlays on GitHub would tell of an order that cannot be made locally either.
- **Minor 3 (unwrapped lines): fixed.** The paragraph of `measurement.txt` and the paragraph of the rebuild section are rewrapped; no words changed there.

## Checks

| Command | Exit |
| --- | --- |
| `python -B -m unittest tests/agent_workflow/test_loop2_balance_skill.py tests/agent_workflow/test_tracked_file_private_paths.py` | 0 (4 tests) |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 (0 error, 0 warn) |
| `python -B .the-way/elements/common/foundation_check.py` (after the commit) | 0 (0 errors) |

Not run: the full gate (forbidden here); the workflow's tests (no file they read changed).

## Other places that state what changed

Searched `.claude`, `.agents`, `.github`, `foundations`, `guidelines` and `AGENTS.md` (Markdown and YAML) for "15 minutes", "15 minut" and "always goes to GitHub". The only statements of these rules are the two copies of the skill, both changed. The other hits of "15 minutes" are about logins and the mutation tool. No code was repeated.

## Defects left uncorrected

none

## Working copies

`.runs/author/` in the worktree (the edit script): removed.

## Unread material

none

## Searches not found or unclear

none
