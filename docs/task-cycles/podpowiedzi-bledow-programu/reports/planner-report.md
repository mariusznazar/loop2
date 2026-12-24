# Report of the planner — podpowiedzi-bledow-programu

Status: done with concerns.

- Plan: .runs/task-cycles/podpowiedzi-bledow-programu/plan.md — 7 foundation entries (one new, D-810) and 13 slices.
- Final size report: .runs/task-cycles/podpowiedzi-bledow-programu/plan-size.md — exit 0, every slice fits; Slice 4 fits by ranges of `tests/sim/saved-game.test.mjs`.
- No open design choice and no reserved choice found. No code, test or foundation entry written.

## Checks

- `slice_size.py` on the final plan: exit 0.
- The test files and scripts the slices' *Checks* name were looked up on disk: the only ones missing are the 12 test files the plan's slices create.
- Not run: any test, the build, the foundation check, `handoff_rows_check.py` (it needs a handoff). The worktree has no `node_modules` and no `dist`.

## Concerns

1. The worktree needs `npm ci` before Slice 1, or every slice's checks fail for that reason.
2. Settlement 6 says "sentence of D-482". Its binding sentences count 600 words by my count, the limit of an entry, so the plan writes the advice as the new decision D-810 and gives D-482 only a relation and its verification. D-288 stands at 588 by the same count, so its addition has about 12 words.
3. Slice 6 holds one full `progression` before and one after, because `guidelines/coding-simulation-module.md` asks it of a change of the simulation that is not to change the game. The plan asks for `--jobs 3` to stay near the limit of three processes; how long it takes was not measured. If the orchestrator wants it shorter, the way is a narrower list of maps, which departs from the guideline.
4. The files that an earlier slice creates (rule-conditions.ts, rule-faults.ts, fault-marks.ts, the words modules, a test) stand in *Read* without backticks, since the size script leaves a slice unchecked on a missing path. Their size is not in the report; the slices that read them have at least 18 000 estimated tokens to spare.
5. A branch bought during a map run takes the mark off only at the end of that run, since the character of the run gathers by the skills it started with. The task says "od razu … po kupnie gałęzi"; I read it as "when the cause is gone". It stands under *Choices*.
6. The task gives no wording for actions that mend („Łatanie”, „Naprawa”) and for the words of a reader of the screen. The plan sets them and lists them under *Choices*.
7. The plan's words in Slice 7 for the reader of the screen and the look in Slice 8 („!” in the square button, an outline in `warning` around both rules) are my choices within "znak w roli `warning`"; the human has not seen them.

## Guidelines missing or uncertain

- `guidelines/testing.md` and `guidelines/styleguide-browser-view.md` together are about 169 000 estimated tokens, over the limit of one slice, so "each guideline file whole" cannot hold for a slice of the user interface. Slice 1 reads testing.md whole; the others read the sections they need, without the table of trust boundaries (about 56 000 tokens) save the lines of the save.
- `guidelines/coding-saved-game.md` does not say in which file the full document of a former version stands; the plan uses a new file for version 29.
- No guideline says when a mark inside a row needs a kind of its own of the shared button; the plan uses the existing variant `square`.

## Order against the styleguide's example

The example "Plan of a user-interface change" goes: environment and library, values in their source, one screen, its states. No library, font or token is new here, so its first two steps are empty. The plan then follows it: the look is settled in the styleguide (Slice 8), one place on the screen (Slice 9), its further states (Slice 10). The simulation and the save come before, because the view only reads them.

## Reaches beyond the dispatch

- `foundations/decisions.md`, D-425 and D-96, and `foundations/invariants.md`, function-and-file-size: the rule of size and the notices of a loss.
- Ranges only of D-39, D-40, D-44, D-45, D-120, D-140, D-164 and of the glossary entries, to name them in *Read*.
- `.claude/skills/loop2-balance/SKILL.md`, "Changes that need a full measurement before the merge" and some option lines; `.claude/skills/loop2-play/SKILL.md`, headings; `.the-way/task-cycle/change/ui_check.md`: for the slices' checks.
- `.the-way/task-cycle/slice_size.py` and `handoff_rows_check.py`, heads: how paths and named lines are read. `.the-way/product-guidelines/reading.md`: how guidelines are chosen.
- Plans of earlier cycles in the main checkout (`skutki-w-walce-i-czary` read; `krajobrazy-map`, `wytwarzanie-rzemieslnika`, `mechanizm-zamowien` searched): the form and the handling of long guidelines.
- `.runs/task-cycles/podpowiedzi-bledow-programu/reports/common.md`, first 40 lines: opened though the handoff does not name it. It repeated the limits; nothing in the plan rests on it.

## Working copies

- .runs/planner/ in the worktree held my helper scripts, the source text of the plan and extracts of decisions. Removed before returning.

**Unread material:**

- Read only in their binding sentences, without verification, rationale and rejected options: D-04, D-23, D-92, D-126, D-127, D-212, D-289, D-294, D-298, D-309, D-350, D-376, D-380, D-386, D-491, D-518, D-526, D-527, D-528, D-529, D-536, D-547, D-548. Of D-288, D-306 and D-499 the end of some long paragraphs was cut in my reading; of D-525 the end.
- `guidelines/testing.md`: the table of trust boundaries only searched for the files of the save. `guidelines/styleguide-browser-view.md`: opening rules, program editor, hints, screens of programs and of the map run and examples read or measured by section, the rest by headings only.
- Read whole otherwise: the handoff, the task, the plan skill.

**Searches not found or unclear:**

- No measure of how long a full `progression` takes with three threads was found.
- Whether `carried-save.ts` needs any change was judged from its building on a new game, not tried; Slice 4 says to report it if it does.

## Open questions

None that stops the work. Proposed answers to the concerns stand in the plan's *Choices*.
