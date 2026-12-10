# Report of correction 1, the rest: what the trial of the Playwright MCP way found

**Status:** done. One commit, `fb67bd75`, on `336fbc25`; the head is
`fb67bd75f2b24cccc50e2e2d1908c6aae4fbadc9`.

**Remark 2, as made:** "The way through the second browser tool in the new instruction for saving
the console — try it in this request. The second tool is used exactly when something already went
wrong, so an untried step there fails at the worst moment; the trial is a short session." The trial
was run (`reports/mcp-trial-report.md`) and found three faults of the steps; each is corrected below,
in both copies of the skill `loop2-play`. F4, the page snapshots Playwright MCP leaves, is not mine
and stays as a finding for the request.

## The findings

- **F1, the saved chronicle was one JSON string, not lines.** The MCP way now saves it as
  `.runs/checks/<name>-chronicle.json`, makes the lines with the `node` command the CLI way uses,
  and removes the JSON file only where that succeeded.
- **F2, a console file deleted with the browser open comes back.** The skill now deletes the files
  `.playwright-mcp/console-*.log` only after the last save, once `browser_close` has closed the
  browser, and says why.
- **F3, no call was named for a reload.** The skill now names `browser_run_code_unsafe` with
  `async (page) => { await page.reload(); }`, after the mark, and says that `browser_navigate` is a
  `goto`, which starts a new console file.

## D-347 compared with the skill

I compared D-347's whole entry with the skill's section "Save the console and the chronicle" and
with "End the check".

- **Changed, a precision:** the binding sentence said the agent deletes the console files of
  Playwright MCP "only after that save", which read alone allows deleting them after a save made in
  the middle of a check, with the browser open; they then come back. It now says "only after the last
  save, with the browser closed". Both are after a save; the new words name which save and the state
  in which the deletion does its job. The same words in its *complies* example, one *violates*
  example (a console file deleted while the browser is open) and one sentence of the rationale with
  the reason.
- **Unchanged, still matching:** when the console and the chronicle are saved, where the files lie
  and how long, that a console file lives until it is deleted. The chronicle's JSON step and the
  reload call are steps of the skill that the decision does not hold. The tests quote another
  sentence of D-347, which did not change. The two environment facts it is based on still hold; the
  re-creation of a deleted file rests on the trial's step 11, and no fact states it beyond "append
  ... to a console log file".

## Checked without Playwright MCP

- The chronicle command, taken from the skill and run on a copy of the JSON file the trial saved
  (`.runs/checks/mcp-trial-end-chronicle.txt`): exit 0, three lines with the Polish letters intact,
  the JSON file removed. On an input that is no JSON it exited 1 and kept the file.
- `foundation_check.py`: 0 errors; `check_instructions.py`: 0 errors, 0 warnings
- `python -B -m unittest discover -s tests/agent_workflow`: 89 pass;
  `npm test -- tests/quality/test_quality_invariants.py`: 0
- the two copies of the skill: identical

**Not checked:** the corrected MCP steps have not run through Playwright MCP, which my session may
not use (D-420): the `.json` filename with the command after it as one flow, the reload call as
written (the trial ran the same call with `return page.url()` added), and the deletion after
`browser_close` (the trial ran it, step 11). `npm test` as a whole, a full `progression` measurement
and StrykerJS were not run; this commit changes no code.

Defects left uncorrected: none of F1 to F3. F4 stays open by the handoff.

## Working copies

`.runs/author/` directly in the worktree (the edit script, the command taken from the skill, a copy
of the trial's chronicle, a log): removed. `.runs/checks/` keeps the trial's files until the end of
the task's cycle.

## Own-work check

The requirement I judged most likely unmet: F1, that the MCP way leaves the chronicle as lines,
since the command is new in the skill. The check: the command taken from the skill, run on a copy of
the JSON file the trial saved, and on an input that is no JSON. It gave three lines and removed the
JSON file; on the bad input it exited 1 and kept the file. What `browser_evaluate` itself writes was
not run by me; the trial's step 10 shows it.

## Unread material

- The handoff and the trial's report: read whole. D-347: read whole.
- `task-cycle/change/SKILL.md` and `task-cycle/skill/return_step.md`: read at earlier stages of this
  session, not again for this part.
- The skill `loop2-play`: read at "Save the console and the chronicle", "Where the CLI fails:
  Playwright MCP" and "End the check", parts of the first not again, not whole.

## Searches not found or unclear

none
