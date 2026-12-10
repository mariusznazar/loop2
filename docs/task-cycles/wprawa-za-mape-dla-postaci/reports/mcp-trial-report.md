# Report — the trial of the Playwright MCP way (correction 1, remark 2)

Status: done with concerns

Model: Claude Opus 5.5 (`claude-opus-5-5`), one session started in the task's worktree, no further agent or session.

Head of the worktree during the trial: `336fbc25`, branch `task/wprawa-za-mape-dla-postaci`. No tracked file changed, nothing committed; `git status --short` was empty at the end.

## What was tried

A real start of the game (`npm run local`), opened in Playwright MCP, a made-up account at `example.test` made through the login card, a character „Agent”, a manual map run on „Skraj lasu”, a reload in the middle of it, then the save of the console and the chronicle as `.claude/skills/loop2-play/SKILL.md` gives it for Playwright MCP, the copy of the console files with and without a file, and their deletion. The skill's text was followed word for word; where the skill names no MCP call (the reload), the call used is named in the step.

## Steps

| # | Step of the skill | Call | What it returned | Verdict |
|---|---|---|---|---|
| 1 | "Where the CLI fails": certificate and first navigation, once for the tab | `browser_run_code_unsafe` with the skill's function (`Security.setIgnoreCertificateErrors`, `page.goto` of the start's address) | Page `Loop` at the start's address; one console error, the `401 (Unauthorized)` of `/api/account` before sign-in, which the skill calls ordinary | pass |
| 2 | "After that `browser_navigate`, `browser_snapshot`, `browser_click` and the other tools work" | `browser_snapshot`, `browser_click`, `browser_fill_form`, `browser_type`, `browser_find`, `browser_navigate` | All worked on the game: account made („Nie udało się wysłać wiadomości…” path, mail `ESOCKET` in the start's output as the skill expects), character made, map run entered; `browser_navigate` to the start's address loaded the page with no certificate error | pass |
| 3 | Where the console files of this way lie | none (observation) | Each MCP answer names `.playwright-mcp\console-<time>.log#L<n>`; the files stand in `.playwright-mcp/` of the worktree's root, the directory the session started in. Git ignores it (`.gitignore:7`). They hold lines of level `info` and above, no `debug` line | pass |
| 4 | The mark of a reload | `browser_evaluate` with `() => console.log('--- reload ---')` | `undefined`; the line went to the console file as `[LOG] --- reload ---` | pass |
| 5 | The reload itself | `browser_run_code_unsafe` with `async (page) => { await page.reload(); return page.url(); }` — the skill names no call for it (finding F3) | The same address; the map run came back as „Minuta 18 (pauza)”; the next console line went on in the **same** console file (L3) | pass, gap in the text (F3) |
| 6 | A goto starts a new file, a reload does not | `browser_navigate` to the start's address, then a `console.log` | The next line opened a **new** file `console-<time>.log#L1`; the reload of step 5 had not | pass — the skill's sentence holds on MCP too |
| 7 | The console | `browser_console_messages` with `level` `debug`, `all` true, `filename` `.runs/checks/mcp-trial-console.txt` | File written: `Total messages: 5`, the 401, `[DEBUG]` line before the reload, `[LOG] --- reload ---`, `[DEBUG]` line after the reload, a `[LOG]` line after it. After the goto of step 6 the same call (`mcp-trial-final-console.txt`) held 6, the lines from before the goto included | pass |
| 7a | Control: what the skill says the other arguments drop | `browser_console_messages` `level` `debug` without `all`; `level` `info` with `all` true | Without `all`: 2 messages, only those after the reload. With `info`: `Returning 3 messages for level "info"`, both `[DEBUG]` lines dropped | pass — both claims of the skill confirmed |
| 8 | Copy of the console files, with a file | the skill's loop with `dir=.playwright-mcp`, output to `.runs/checks/mcp-trial-console-files.txt` | exit 0; `== .playwright-mcp/console-<time>.log` then its lines: the 401, `--- reload ---` and the line after the reload — lines from both sides of the reload, the mark between them. With two files (after the goto, `mcp-trial-final-console-files.txt`) each file's name stands before its lines | pass |
| 9 | Copy with no file | the same loop after the deletion of step 11 | `Nothing to copy: no console file in .playwright-mcp/.`, exit 0, no output file written | pass |
| 10 | The chronicle | `browser_evaluate` with the inner function of the skill's `chronicle.js` and `filename` `.runs/checks/<name>-chronicle.txt` | With an idle character: `"Nic tu jeszcze nie ma."` (the `.chronicle-empty` branch). After a discovery at 16×: three entries — **but written as one JSON string on one line, in quotes, with `\n` between the entries**, not as lines (finding F1) | fail — the file is not what the CLI way gives |
| 11 | Deletion of `.playwright-mcp/console-*.log` after the save | `rm .playwright-mcp/console-*.log` | exit 0, no file left. With the browser still open, the next console line **re-created** the deleted file under its old name, holding only that line (finding F2). After `browser_close` and a second `rm`, no file came back | pass with a concern (F2) |
| 12 | End | `browser_close`; `npm run local:stop` | `No open tabs…`; `Local starts stopped: 1`, exit 0 | pass |

The saved files under `.runs/checks/` hold lines from before and after a reload and a `debug` line, as the remark's trial asked: `mcp-trial-console.txt`, `mcp-trial-end-console.txt`, `mcp-trial-final-console.txt` (the console), `mcp-trial-console-files.txt`, `mcp-trial-final-console-files.txt` (the console files), `mcp-trial-chronicle.txt`, `mcp-trial-end-chronicle.txt` (the chronicle, in the JSON form of F1). They stay until the end of the task's cycle.

## Findings

**F1 — the chronicle saved through `browser_evaluate` is a JSON string, not lines (important).** `browser_evaluate` with `filename` writes its result serialized as JSON. The chronicle function returns a string, so the file holds one line: the entries in quotes with a literal `\n` between them. The CLI way of the same section pipes its answer through `JSON.parse` and writes lines; the MCP way, as written, does not. Evidence: `.runs/checks/mcp-trial-end-chronicle.txt`, 273 bytes, 0 line ends, begins `"84 Eksploruj\n84 Odkryto: …`. Probe that turns it into lines (exit 0, three lines out, the Polish letters intact):

```sh
node -e 'process.stdout.write(JSON.parse(require("node:fs").readFileSync(process.argv[1], "utf8")))' .runs/checks/mcp-trial-end-chronicle.txt > <copy>
```

Text to put in place of the last sentence of the MCP paragraph of "Save the console and the chronicle" (SKILL.md lines 376–378):

> For the chronicle, give `browser_evaluate` the inner function of the code above, the one `page.evaluate` takes, as its function, and `.runs/checks/<name>-chronicle.json` as its filename. The tool writes the answer as JSON, one line with `\n` between the entries, so make the lines of it, as the CLI way does, and delete the JSON file:
>
> ```sh
> node -e 'process.stdout.write(JSON.parse(require("node:fs").readFileSync(process.argv[1], "utf8")))' .runs/checks/<name>-chronicle.json > .runs/checks/<name>-chronicle.txt
> rm .runs/checks/<name>-chronicle.json
> ```

**F2 — a console file deleted while the browser is open comes back (concern).** The section says to save "right after you notice an error, before any reload, and at the end of a check … and only after that save delete the files `.playwright-mcp/console-*.log`". Deleting after a save made mid-check, with the browser open, is followed by Playwright MCP writing the next console line into a new file under the deleted name, holding only the lines from after the deletion; a later save of the files then lacks the earlier lines, and a file is left behind unless it is deleted again after the close. Evidence: step 11 — after `rm`, a `console.log` was reported at `console-<time>.log#L2` and the file held only that line. "End the check" already puts the deletion after `browser_close`; the "Save" section reads as if it came after each save. Text to put in place of "and only after that save delete the files `.playwright-mcp/console-*.log` that Playwright MCP left (D-347)" (SKILL.md lines 293–294):

> and delete the files `.playwright-mcp/console-*.log` that Playwright MCP left only after the last save, once `browser_close` has closed the browser (D-347): a file deleted while the browser is open comes back at the next line of the console, holding only the lines after the deletion.

**F3 — the skill names no MCP call for a reload (minor).** Playwright MCP has no reload tool; `browser_navigate` is a goto, which starts a new console file (step 6). `page.reload()` through `browser_run_code_unsafe` is the reload, and its file goes on (step 5). Sentence to add after "Write the mark of a reload with `browser_evaluate`, giving it the function of the `eval` above." (SKILL.md lines 375–376):

> Reload with `browser_run_code_unsafe` and `async (page) => { await page.reload(); }`; `browser_navigate` is a goto, and a goto starts a new console file.

**F4 — the snapshots Playwright MCP leaves are named nowhere (nit).** Every MCP action that answers with a snapshot writes `.playwright-mcp/page-<time>.yml` (12 files in this short trial). They hold the page's text, the made-up address of the account among it. Git ignores them, but "End the check" names for deletion only `frames.json` and `console-*.log`. Text to put in place of "Delete `.playwright-cli/`, `.playwright-mcp/frames.json` and `.runs/screenshots/`" (SKILL.md lines 587–588):

> Delete `.playwright-cli/`, `.playwright-mcp/frames.json`, the snapshots `.playwright-mcp/page-*.yml` and `.runs/screenshots/`

## Left unchecked

- That the first navigation **without** the certificate step ends in `ERR_CERT_AUTHORITY_INVALID`: the step was run first, as the skill says, so the failure it prevents was not seen.
- The limit of about 200 messages of `browser_console_messages`: the trial made 6.
- A console line of the game's own (`uncaught …`): none occurred; the `debug` and `log` lines were written by the trial through `browser_evaluate`.
- The phone, frames and screenshot steps of MCP: outside the remark.

## Commands run, with exit codes

| Command | Exit |
|---|---|
| `git rev-parse --short HEAD`, `git status --short` | 0 |
| `git check-ignore -v .playwright-mcp/x.log .runs/checks/x.txt` | 0 (both ignored) |
| `npm run local` (background) | 0 after `local:stop` |
| wait loop for the line `Local game:` | 0 |
| copy loop, `dir=.playwright-mcp`, one file | 0 |
| copy loop, two files | 0 |
| `node -e '…JSON.parse…' .runs/checks/mcp-trial-end-chronicle.txt` (probe of F1) | 0 |
| `rm .playwright-mcp/console-*.log` (browser open) | 0 |
| copy loop, no file | 0 (the `ls` after it, checking no file was written, 2 as expected) |
| `npm run local:stop` | 0 |
| `rm .playwright-mcp/console-*.log` (after close) | 0 (the `ls` after it 2, as expected) |
| `rm -r` of the worktree's `.playwright-mcp` and of `.runs/mcp-trial` | 0 |

## Working copies

- `.runs/mcp-trial/` held the start's output (`local.log`) and the unwrapped chronicle of the F1 probe; removed. The probe's input stays in `.runs/checks/mcp-trial-end-chronicle.txt` and its command is above.
- `.playwright-mcp/` of the worktree, which this session's Playwright MCP made (it did not stand before the trial), held the console files and 12 snapshot files; the console files were deleted as the skill says, then the directory removed. No `.playwright-cli/` was made. No remainder.

## Unread material

- The decisions the skill cites (D-347, D-417, D-420) in `foundations/decisions.md`: not read; the trial checked the skill's steps, not the decisions behind them.

## Searches not found or unclear

none
