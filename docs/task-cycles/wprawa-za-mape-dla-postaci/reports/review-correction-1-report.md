PASS fb67bd75f2b24cccc50e2e2d1908c6aae4fbadc9

# Review of correction 1

Range `c84643c8d56e4ee35c9422d8bf6534faf9155344..fb67bd75f2b24cccc50e2e2d1908c6aae4fbadc9`, branch
`task/wprawa-za-mape-dla-postaci`; `git rev-parse HEAD` is the head given. Four commits: `9fff8dc2`,
`d5f3868c` (remark 4), `336fbc25` (remark 3), `fb67bd75` (remark 2, the faults the trial found, and
D-347). The pinned `.the-way` stands on the gitlink's commit `c81d2fa3`.

Blocking findings: 0. Minor: 4. Out of scope: 0 findings (3 lines under Declined to judge).

## The remarks

1. **"Not seen in the running game … — let it through."** No change asked; none made. Made.
2. **"The way through the second browser tool in the new instruction for saving the console — try it
   in this request."** Made. The trial ran Playwright MCP through the section at `336fbc25`
   (`reports/mcp-trial-report.md`, 12 steps) and found F1 to F4. `fb67bd75` corrects F1 (the chronicle
   saved as JSON and turned into lines), F2 (console files deleted only after the last save, with the
   browser closed) and F3 (the call that reloads), in both copies of the skill, with the trial's texts
   adapted. The corrected steps have not yet run through Playwright MCP; the second trial that runs
   them is outside this review, as the handoff gives. F4 is left open for the request (Declined to
   judge).
3. **"The command that copies the browser tool's console files — fix it …"** Made. The loop at
   `.claude/skills/loop2-play/SKILL.md:319-327` (the same in `.agents/skills/loop2-play/SKILL.md`)
   prints "Nothing to copy: no console file in <dir>/." with exit 0 and writes no file where the tool
   wrote none, and writes `== <file>` before each file's lines; my probe confirmed both under `bash -e`.
   The author found that the file names alone do not separate the two sides of a reload (a reload
   writes on into the same file, a `goto` starts a new one) and added a mark written into the console
   just before each reload, `SKILL.md:307-314` and, for Playwright MCP, `SKILL.md:376-379`. The step
   serves the remark's stated aim; its reach is Minor finding M1.
4. **"The sentence in the window after a death … say that the use comes back at the first completion
   of a map no character of the account has finished yet … Keep the test of that window in step."**
   Made. `src/browser/view/end-window-lines.ts:120` ends „…a jedno od razu przy pierwszym rozwiązaniu
   mapy, której żadna postać drużyny jeszcze nie rozwiązała.” The sentence is true of the code: a use
   returns only where the map run did not start on a map the team had already solved
   (`src/browser/sim/game.ts:349`, `:780`), and `solvedMaps` gains a map only at a character's
   completion (`game.ts:1042-1045`); a character's `completedMaps` is never emptied, so "no character
   has solved it yet" and "the team has not solved it" are the same set. The three window test files
   assert the whole sentence by equality; D-216's binding sentence, rationale and *Rejected* carry the
   new words; the comment in `tests/sim/character-maps.test.mjs:89` follows. The search for the old
   words („nowej mapy”, „nowa mapa”, "new map" next to the resurrection) over the tracked files finds
   them only in D-216's *Rejected*.
5. **"The review that read eight decisions only by their binding sentences … — let it through."** No
   change asked; none made. Made.

## D-347: a precision or a change of the decision

Judged a precision. The binding sentence went from "only after that save deletes the files
`.playwright-mcp/console-*.log`" to "deletes the files … only after the last save, with the browser
closed" (`foundations/decisions.md:2113-2115`). Every act the new words allow, the old words allowed
too; they forbid only deleting the files mid-check with the browser open, which the trial showed
defeats the rule (the deleted file comes back holding only the later lines). The task already placed
the deletion at the end of the check — passage 9 of `task.md`: „kasowanie plików konsoli stoi po
zapisie, przy zdaniu sekcji „## End the check”” — and "End the check" puts it after the close, so the
new words state what the task asked rather than a new choice. The *complies* example follows the new
words, a *violates* example ("a console file of Playwright MCP deleted while its browser is open")
holds the new part, so no part of the binding sentence is left without examples (WAY-419). The tests
quote only D-347's first paragraph, which did not change. The skill says the same as the decision:
`SKILL.md:293-296` and `SKILL.md:598-601` (deletion after the `close` block, `browser_close` in its
place on Playwright MCP).

## Findings

### Critical

none

### Important

none

### Minor

**M1 — the mark of a reload stands only in the section on saving; the skill's routine reloads go without it.**
`.claude/skills/loop2-play/SKILL.md:74` (`playwright-cli reload` in the list of commands), `:93`,
`:437` (step 5 of "Compose a game state", `playwright-cli reload`) and `:444`, `:460` ("reload at
once") tell the agent to reload with no word of the mark, which `:309-310` asks for "just before each
reload". An agent following one of those steps word for word leaves a console file whose lines from
both sides of the reload stand together unmarked, which is what remark 3 wanted the agent to tell
apart. The reload after an error, the case that matters most, is covered: an agent saving before it
reloads is in that section. Same in `.agents/skills/loop2-play/SKILL.md`. Evidence: reading of the
named lines.

**M2 — the check of the changed window departs from the procedure of the styleguide.** The author's
report (`reports/author-correction-report.md`, "Check of the changed screen") checked the window at
1400 × 900 and at a page 360 px wide set on the open page, without the touch setting, measuring only
`scrollWidth`. `guidelines/styleguide-browser-view.md` ("A change is checked in both layouts",
"Nothing scrolls to the side in the phone layout, and no text crosses its frame") asks for 1280 × 720,
360 px with touch, and the measurement whose lists `contentWiderThanItsBox` and `outsideTheWindow`
are empty. No consequence follows for this change: it changes words in one wrapping paragraph of
`text-secondary` with no unbreakable long word, and the role and the element are unchanged. Minor
because no effect on a player can be named.

**M3 — D-216's text is reflowed unevenly.** `foundations/decisions.md:6640` is one line of about 150
characters among lines of about 100, and the rationale breaks „none. The line of a” /
„character with no practice yet tells … open a character” (`:6682-6683`) at odd places. Nothing reads
wrongly; it costs only the next diff of the entry.

**M4 — the reason added to D-347's rationale rests on a behaviour of the tool no environment fact
records.** `foundations/decisions.md:2131` (the sentence "The files of Playwright MCP are deleted only
once its browser is closed: while it is open, the tool appends the next line … to a new file under
the deleted name …") rests on step 11 of the trial alone; `playwright-console-log-files`
(`foundations/environment_facts.md:1279`) says only that the tool appends. The author says so. The
rule stays safe whichever way the tool behaves, so only the reason, not the rule, could turn out
wrong.

## Declined to judge

- F4 of the trial, the snapshots `.playwright-mcp/page-*.yml` that "End the check" does not name for
  deletion: a behaviour of Playwright MCP from before this range, outside the console and the
  chronicle that remark 2 concerns; the handoff leaves it open for the request.
- The run of the corrected Playwright MCP steps (the `.json` file, the reload call, the deletion
  after `browser_close`): the second trial runs it, which the handoff puts outside this review.
- The empty `<name>-chronicle.txt` left when the JSON of the chronicle does not parse (the redirect
  makes the file before `node` fails; the JSON file stays and the exit code is 1): it misleads no
  one who reads the exit code, and it is below the weight of a finding.

## Checks

| Check | Result |
|---|---|
| `git diff c84643c8..fb67bd75`, `git log c84643c8..fb67bd75`, `git rev-parse HEAD` | read; head matches |
| `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | exit 0, identical |
| `dist/browser/view/end-window-lines.js` holds the new sentence and not „nowej mapy” (built 10:59, after the head commit) | yes; the tests below ran on it |
| `node --test tests/view/end-window-lines.test.mjs tests/view/end-window.test.mjs tests/view/end-window-game.test.mjs tests/sim/character-maps.test.mjs` | exit 0, 59 pass, 0 fail |
| Node script: each `// decision: D-216 "…"` quote of the three window test files is a substring of `foundations/decisions.md` with white space normalized | 11 quotes, 0 missing |
| `python -B .the-way/elements/common/foundation_check.py` | exit 0, 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | exit 0, 0 errors, 0 warnings, 126 info |
| `npm test -- tests/quality/test_quality_invariants.py` | exit 0, 8 tests OK |
| `python -B -m unittest discover -s tests/agent_workflow` | 89 tests OK |
| Probe: the copy loop of `SKILL.md:319-327`, under `bash -e`, with no console file and with two files | no file: the sentence, exit 0, no output file; two files: `== <file>` before each file's lines, exit 0. A file with no final line end would put the next `==` on its last line; the trial's saved copy `.runs/checks/mcp-trial-final-console-files.txt` has both headers at the start of a line, so the tool's files end with a line end |
| Probe: the chronicle command of `SKILL.md:385-389` on a JSON string with `\n` and Polish letters, and on input that is no JSON | valid: two lines, letters intact, JSON file removed, exit 0; invalid: exit 1, JSON file kept, an empty `.txt` left |
| Search over the tracked files (`.the-way` apart) for the old words of D-216 and for "after that save" / `console-*.log` | old words only in D-216 *Rejected*; the deletion rule stated only at `SKILL.md:293-296`, `:598-601` and D-347 |

Not run: `npm test` as a whole (the handoff excludes it); the window in a real browser (the
author's screenshots are on an outside host I did not open); StrykerJS (no file of `simulation`
changed); Playwright MCP (the second trial's).

No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `src/browser/sim/game.ts:349`, `:780`, `:1000-1066` and a search for `completedMaps` in `src/`:
  to judge whether the new sentence of remark 4 is true of the code.
- D-190's binding sentence (`foundations/decisions.md`, the paragraph found by searching for "first
  completion" near the resurrection): to compare "a map the account has not solved yet" with the new
  words.
- `foundations/environment_facts.md:1279-1283`, `playwright-console-log-files`: the fact D-347 is
  based on, for M4.
- `.claude/skills/loop2-play/SKILL.md:62-97`, `:267-391`, `:425-462`, `:529-602`: the sections the
  range touches and the other places that reload, for M1.
- `tests/sim/character-maps.test.mjs:60-108`: the context of the changed comment.
- `.runs/checks/mcp-trial-final-console-files.txt`, the header lines only: whether the tool's files
  end with a line end.

## Working copies

`.runs/review-correction/probe/` in the worktree held the copy loop as `copy.sh`, two made-up console
files and the outputs of both probes: removed, with `.runs/review-correction/` itself. No worktree
was made; no screenshot was taken. The reviewed worktree is clean (`git status --short` empty).

## Unread material

- `guidelines/styleguide-browser-view.md`: not read whole; read lines 1-92 (roles, "Each role in its
  meaning", "Every background with its text"), 618-797 (the two layouts, side scrolling, touch, "A
  change is checked in both layouts") and 2304-2415 ("The end-of-run window"). The rest holds rules
  of other screens and of tokens, which a change of words in one line does not reach.
- `guidelines/testing.md`: lines 230-250 (rows of the table of trust boundaries of the account
  server) skimmed to 300 characters a line; the rest read.
- `guidelines/coding.md`, `guidelines/coding-browser-module.md`: read whole.
- D-216, D-347, D-420: read whole.

## Searches not found or unclear

- Whether the author changed D-216 and D-347 through the project skill `the-way-record-decision`, as
  `AGENTS.md` asks of every foundation entry: the report does not say; `foundation_check.py` finds no
  error in either entry.
