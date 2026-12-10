PASS 138709a5daafdb864c2976ed57edb71a350ee41a

# Review of correction 2

Range `b48a740741cc4b2cd8bb56fd73bc43cbac6fd9c8..138709a5daafdb864c2976ed57edb71a350ee41a`, one
commit, `138709a5`, changing only `.claude/skills/loop2-play/SKILL.md` and its copy
`.agents/skills/loop2-play/SKILL.md`. `git rev-parse HEAD` is the head given. Between `fb67bd75` (the
head of correction 1) and `b48a7407` the skill did not change (`git diff --stat` is empty there).

Blocking findings: 0. Minor: 1. Out of scope: 0 findings (2 lines under Declined to judge).

## The remark

„Od doradcy dnia: start — uruchom pełną bramkę. Przed wypchnięciem dopisz znacznik odświeżenia także
w pozostałych miejscach instrukcji, które każą odświeżyć stronę — to ta sama poprawka, drobna, bez
osobnego zadania; potem wypchnij.”

- The mark of a reload in the other places that tell the agent to reload: **made**. The reload
  command of "Operate the game with Playwright CLI" is now the line
  `playwright-cli --raw eval "() => console.log('--- reload ---')" && playwright-cli reload`
  (`.claude/skills/loop2-play/SKILL.md:74`), and the sentence under it (`:78-80`) makes it the way to
  reload wherever the skill says to reload, pointing Playwright MCP to its own way (`:377-380`).
  Step 5 of "Compose a game state" (`:438`) points to the line. I read every line of the skill that
  holds „reload”, „odśwież” or "refresh" at the head: `:97` (step 4), `:125` (the phone, in the same
  default session), `:276` ("before you reload"), `:445` and `:461` ("reload at once") fall under the
  sentence at `:78`; `:82`, `:285`, `:293-295`, `:308`, `:313-315`, `:332` describe a reload and order
  none. This answers M1 of `reports/review-correction-1-report.md`, which named `:74`, `:93`, `:437`,
  `:444`, `:460` at the earlier head.
- The full gate and the push: the orchestrator's, as the handoff gives; not judged here.

## The diff

- The mark's block left "Save the console and the chronicle"; `:312-315` now names the mark and the
  line that writes it, so no place points at a removed block. The MCP paragraph gives the function
  itself (`:378`) in place of "the function of the `eval` above", which would have pointed at nothing.
  The rest of that paragraph is only rewrapped; its words did not change (compared word for word).
- `&&` runs the reload only if the mark was written. A page on which `eval` fails is one the agent
  must look at before reloading anyway, so the agent sees the failure rather than an unmarked reload.
- D-347 holds no word of the mark, so no foundation entry states what changed. The two copies are
  identical.

## Findings

### Critical

none

### Important

none

### Minor

**M1 — one line of step 5 is about 150 characters long.** `.claude/skills/loop2-play/SKILL.md:439`
(„click „Mapy”, the row „Skraj lasu” and „Wejdź” at „Agent”. The screen of the map run stands, with
the rule list; click „+ reguła” (or a rule's row) to”) was rewrapped only at its first line, so it
stands among lines of about 100. It reads correctly; it costs only the next diff. Same in
`.agents/skills/loop2-play/SKILL.md`.

## Declined to judge

- The reloads of `.claude/skills/loop2-deploy/references/backup_and_restore.md:137` and
  `.claude/skills/loop2-deploy/references/setup_and_secrets.md:359`, `:362`, `:370` (and their copies
  under `.agents/`): they are steps of the operator's check of the public game "in a browser", which
  name no browser tool and no console file; the mark serves the console file of the browser tool that
  D-347 is about, and the remark follows M1, which concerned the skill `loop2-play`. If the human's
  „pozostałych miejscach instrukcji” meant every instruction file, these four places are the rest.
- The reload the page makes by itself (`src/browser/view/email-confirmation.ts`): no instruction
  orders it, and the author names it as a limit, as in correction 1.

## Checks

| Check | Result |
|---|---|
| `git diff b48a7407..138709a5`, `git log`, `git rev-parse HEAD`; `git diff --stat fb67bd75 b48a7407` | read; head matches; no change of the skill between the heads |
| `cmp .claude/skills/loop2-play/SKILL.md .agents/skills/loop2-play/SKILL.md` | exit 0, identical |
| Search of the skill at the head for „reload”, „odśwież”, "refresh" | every order to reload holds the line, points to it or falls under `:78` |
| Search of the tracked files outside `src/`, `tests/`, `.the-way` and `decisions.md` for orders to reload | only the four places of `loop2-deploy` above |
| Probe on Playwright CLI 0.1.22, session `rc2`, a `data:` page: `eval` of `console.log('before')`, then the skill's line from `:74` with the session name added, then `eval` of `console.log('after')` | the line exited 0; the one console file held `[LOG] before`, `[LOG] --- reload ---`, `[LOG] after`, in that order |
| `python -B .the-way/elements/common/foundation_check.py` | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 errors, 0 warnings, 126 info |
| `python -B -m unittest discover -s tests/agent_workflow` | OK |

Not run: `npm test` as a whole (the handoff excludes it; the full gate is the orchestrator's);
Playwright MCP (D-420: the way of the MCP paragraph is unchanged in substance, only its function is
written out). No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `.claude/skills/loop2-play/SKILL.md:98-142` ("Check the phone layout"): whether the phone runs in
  another session, in which the line would mark the wrong page. It runs in the default session.
- `.claude/skills/loop2-deploy/references/backup_and_restore.md:125-140` and
  `.claude/skills/loop2-deploy/references/setup_and_secrets.md:340-372`: the other orders to reload
  in the repository's instructions, for the scope of the remark.

## Working copies

`.runs/review-correction/probe2/` in the worktree held the probe's logs and the `.playwright-cli/`
the CLI made there (one console file, two page snapshots); the session `rc2` was closed, the
directory removed with `.runs/review-correction/` itself. Nothing was written to the worktree's root
`.playwright-cli/`. `git status --short` is empty.

## Unread material

- `guidelines/coding.md`: read whole in the review of correction 1, unchanged since; the commit
  changes no code.
- D-347: read whole in the review of correction 1; not changed in this range.
- The skill `loop2-play`: read at every line holding „reload” and the sections around them, and in
  the review of correction 1 at the sections that range touched; not whole.

## Searches not found or unclear

- The reach of „pozostałych miejscach instrukcji” in the remark: the skill `loop2-play` alone, or
  every instruction file; judged as the first, with the rest named under Declined to judge.
