# Report — fix of the review finding on the test of the tables

**Status:** done

## The finding

Important 1 (the requirement of `tests/quality/test_guideline_tables.py` stands in no entry of the foundation): **fixed**, by the way the orchestrator chose.

- D-932 "How are the tables of the guidelines laid out?" stands in `foundations/decisions.md`, at the end of the section "Code rules, exemplars and static checks". Scope `agent-workflow · build-tools`.
- The first case of the test carries `# decision: D-932 "The tables of the files `guidelines/*.md`, outside fenced code, carry no spaces that align their columns"`; the docstring names D-932.
- *Verification* names the part no test holds, "Prettier does not format those files", with a pair of examples.
- D-82 is unchanged.

Commit `ab79e3a7cb392628decff81828daa2ed6585aee5`: `foundations/decisions.md` 16/0, `tests/quality/test_guideline_tables.py` 5/4 (the docstring rewrapped).

## The entry (mark: the cycle's)

- English: the tables of the guidelines carry no spaces that align their columns, and Prettier does not format those files.
- Polish: Tabele wytycznych nie mają spacji wyrównujących kolumny, a Prettier tych plików nie formatuje.

Row 3 of *Settlements to record* sends its settlement to "data or code", so the entry is marked `the cycle's` and the request puts it before the human. The pair of examples, word for word:

- complies: a change that adds a file to `guidelines/`, with the folder still left out of Prettier's formatting
- violates: the line that leaves `guidelines/` out of Prettier removed or narrowed, so that Prettier formats a file of guidelines

## Checks

| Command | Exit |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` | 0, 0 errors |
| `python -B .the-way/elements/common/foundation_check.py`, after `git add` | 0, 0 errors |
| `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` (background) | 0 (2 tests) |
| `... -- npm test -- tests/quality/test_quality_invariants.py` (background) | 0 (8 tests) |

18.9 GB of memory were free before the runs, which ran one at a time. The full suite was not run.

## Own-work check

Requirement: the test must be tied to the entry, so that a change of one without the other shows. Check: one word of the quotation on the line `decision:` changed for a moment; the foundation check gave exit 1 ("the quotation stands in no binding sentence of `D-932`"), and exit 0 after the file was restored.

## Choices

- The words of the task "doubled what an agent reads" do not hold for the figures of `task.md:88-89`: the five files go from 197.3 to 131.2 thousand tokens, 1.5 times, and only `testing.md` alone goes from 77.2 to 28.8, over twice. The *Rationale* gives both pairs of figures and does not say "doubled". The figures are the plan's base measurement; I did not measure again.
- *Rejected* holds the way not chosen under the question on where the padding goes (the styleguide alone), which row 3's settlement answers, in place of `unknown`. That answer is the advisor's and, as the task records, not confirmed by the human. Cost if wrong: one line.
- *Based on* is `none`: that Prettier aligns Markdown tables stands in *Rationale* as the reason of the second sentence, with no environment fact and no citation. Cost if wrong: a fact recorded and named there.

## Reaches beyond the dispatch

- `task-cycle/change/fix.md`; of the decisions element, `SKILL.md`, `read.md`, `decide_entry.md`, `template.md`; `elements/common/way_of_working.md` lines 66-214 and `rules.md`. `examples.md` of the element and the entries of the-way it names were not read; its `projected.md` does not apply.
- The search of the foundation: Markdown, Prettier, column alignment, the padding of tables, reading limit and tokens in `foundations/`. No decision answers the question; D-32 and D-433 leave Markdown out of their formatters and collide with nothing.
- The index of decisions of "Reading the foundation" was not built; I used the search above, D-32, D-433, D-931 and the section headings of the log.
- `tests/quality/test_styleguide_length.py`, read for the form of the line `decision:`.

## Working copies

Two throwaway edit scripts and two test logs stood directly under `.runs/` of the worktree; all four were removed.

## Other places that state what changed

Searched as above. `.prettierignore`, `foundations/part_map.md:95` and the docstring of the test state the rule; the docstring now names D-932. Nothing else changed.

## Defects left uncorrected

none

## Unread material

The findings file was read whole; of `task.md`, lines 88-89 (the rest had been read for slice 1). Of the foundation, the entries named above.

## Searches not found or unclear

none
