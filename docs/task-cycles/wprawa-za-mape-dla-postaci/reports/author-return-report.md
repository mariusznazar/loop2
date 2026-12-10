# Report of the return step

**Status:** done. One commit, `1c1f63d0`, on `b824c7d1`; the head is `1c1f63d0403b81f268ef44585955ada686203199`.

## Entries compared with the code

- Written or changed by the change: D-189, D-194, D-201, D-214, D-215, D-239, D-243, D-329, D-347,
  D-439, D-489, D-490, `solved-map-manual-run`.
- Named by the task or found by the foundation search: D-134, D-149, D-190, D-206, D-216, D-382,
  `instrument-game-agreement`, `loop-practice-payment`, `resurrection-renewal`, `save-version`, the
  glossary's „solved map” and „generation number”.
- My own search over `foundations/` for the words the change adds (`completedMaps`,
  `characterCompletedMap`, „completed itself”, „has completed”, „its character completed”): hits only
  in entries listed above, and one unrelated „has completed” in D-116.
- Part map: no entry states a fact about solved maps or practice, and the change adds no module that
  a part does not claim (`foundation_check.py`, 0 errors).

**What no longer matched:** two things, both about the console part of D-347.

1. The skill `loop2-play` said that `playwright-cli console debug` „keeps every message”. It does
   not. In a probe on a blank page with 300 `console.log` lines and one `debug` line, the command
   returned 181 messages, from line 120 on. It also returns only the messages since the page was
   last loaded. The tool's file `.playwright-cli/console-*.log` held all 300 lines, kept them across
   a reload, and held no `debug` line. Corrected in both copies of the skill: the agent now saves the
   command's answer **and** the tool's console files, on Playwright MCP too, before it deletes them.
   D-347's sentence „saves the browser's whole console” is unchanged.
2. D-347's *Based on* carried the projected `TODO`, which said that the tools write „every console
   line” to their log files. The code writes only the messages at the tool's console level or above,
   `info` where none is set. The `TODO` is replaced by a fact with that source.

What the saving still does not keep: a message of level `debug` older than about the last 200 of the
page, or from before a reload. The game itself writes no `console.debug` line.

## Written

| What | Where |
|---|---|
| decisions | none new; D-347 *Based on* changed |
| invariants | none |
| environment facts | `playwright-console-log-files`, new, at the end of the entries |
| glossary terms | none |
| part-map changes | none |
| projected entries | none missed |
| rows of *Settlements to record* | none missed; rows 1 and 2 stand in D-329 and D-215 |
| choices that bind after the merge | none besides the entries the foundation step wrote |

| Entry | Mark | Meaning (en) | Znaczenie (pl) |
|---|---|---|---|
| `playwright-console-log-files` (new) | the cycle's | Playwright CLI and Playwright MCP write the console messages of their level and above, `info` by default, to a log file. | Playwright CLI i Playwright MCP zapisują do pliku komunikaty konsoli od swojego poziomu wzwyż, domyślnie od `info`. |
| D-347 | **now the cycle's** (was `projected`): its projected `TODO` field is filled | Unchanged: the agent saves the whole console and chronicle under `.runs/checks/` right after an error, before a reload, and at the end of a check, and only then deletes the console files. | Bez zmiany: agent zapisuje całą konsolę i kronikę do `.runs/checks/` zaraz po błędzie, przed odświeżeniem, i na końcu sprawdzenia, a dopiero potem kasuje pliki konsoli. |

For the request: D-347 *Based on* now reads `playwright-cli-console-messages ·
playwright-console-log-files`, so the item of the author's report „D-347 carries the projected
`TODO`” no longer applies. The fact cites the code of `microsoft/playwright` at commit `e8149b82`,
the `gitHead` of the `playwright-core` that Playwright CLI 0.1.22 installs here; each passage was
checked word for word against the file at that commit, read 2026-12-10. The limit of about 200
messages stands in the skill alone: D-347 would hold without it, so no entry names it as a fact.

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (0 errors) | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` (0 errors, 0 warnings) | 0 |
| `python -B -m unittest discover -s tests/agent_workflow -p test_loop2_play_skill.py` | 0 |
| the two copies of `loop2-play` compared | 0 |

Not run: any code test, since no code changed; the corrected `cat` line of the skill as written (the
two behaviours it rests on were checked in the probe above).

## Reach beyond the dispatch

The element `record-environment-fact` with its template and step files (the step names it); the
installed `playwright-core` bundle and three files of its source, to settle D-347's `TODO`.

## Working copies

`.runs/author/` held a probe directory (a blank page, a local HTTP server on port 8765 and a browser
session `wprawaprobe`) and three downloaded source files. The session was closed. The server was
still running after the probe and held the directory; I checked its command line, stopped that
process and removed `.runs/author/`.

## Unread material

The handoff, `return_step.md` and `foundation_step.md` were read whole. The downloaded source files
were read at the quoted places only.

## Searches not found or unclear

- No documentation of the tools states what their console files hold or that the console command is
  limited; the code is the only source found.
