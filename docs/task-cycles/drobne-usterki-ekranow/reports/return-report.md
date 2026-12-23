# Return report: drobne-usterki-ekranow

## Status

`done`. One entry written that no row asked for: an environment fact.

## Commit (not pushed)

`aa93e981` docs: :card_file_box: record how StrykerJS reads a mutation range — `foundations/environment_facts.md` 6/0, `foundations/decisions.md` 1/1.

## Where each settlement went

The step writes no settlement: rows 1 to 12 of *Settlements to record* stand in the decision log as the author's report gives them (D-340, D-444, D-334, D-102, D-199, D-460, D-432, D-94, D-75, D-88, with D-461 projected), and row 13 in the skill `loop2-play`. None was found missing.

## Entry written

| Entry | Mark | Meaning (EN) | Meaning (PL) |
| --- | --- | --- | --- |
| `stryker-mutation-range` (environment fact) | the cycle's | StrykerJS 10.0.0 reads a mutation range only with both a start and an end line, and mutates only code wholly inside it. | StrykerJS 10.0.0 czyta zakres mutacji tylko z linią początku i końca, a psuje tylko kod, który w całości się w nim mieści. |

Why: D-94 and `guidelines/testing.md`, as changed, rest on this behaviour of the tool, and the foundation did not hold it. Its source is the code of StrykerJS at the commit the fact `stryker-simulation-execution` already cites, read on 2026-12-23; both passages were compared with the fetched files. D-94 names it in *Based on*; its binding sentences did not change.

## Comparison of the entries with the code

Compared: D-75, D-88, D-94, D-102, D-199, D-334, D-340, D-432, D-444, D-460, D-461; the decisions that speak of a full chest, the order of loot and gear, „Załóż”, previews and the account limit (searched by those words, among them D-121, D-179, D-186, D-246); the names the code adds. Nothing else no longer matches. The part map needs no change (`foundation_check.py`: 0 errors). No new glossary term.

Choices that bind after the merge, not written as an entry: the menu „Konto” standing over the bar of tabs. `guidelines/styleguide-browser-view.md` already lists that menu as a block that lies over the screen, so the fix restores a written rule, and `tests/view/knowledge-view.test.mjs` holds the two layers.

## Checks

- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors
- `npm test -- tests/quality/test_quality_invariants.py`: exit 0
- `python -B .the-way/instruction-files/check_instructions.py`: 0 errors, 0 warnings

Not run: Node tests (no code or test changed), the full `npm test`, `progression`.

## Walk

No change of behaviour: two files of the foundation only.

## Working copies

`.runs/author/` (two files of StrykerJS source and its configuration page, fetched to quote them): removed.

**Other places that state what changed:** searched `foundations` for the identifier of the new fact and for the entries on StrykerJS; `guidelines/testing.md` (section "Mutation testing") already states the behaviour in the same sense. Changed: D-94 *Based on*. Named only: none.

**Unread material:** of the-way's own environment facts, which serve as the element's examples, I read the first six entries, not the whole file. `elements/common/decision_index.py` was not run: the decisions were selected by the task's numbers and by text search. `elements/common/rules.md` and the decisions examples file, unread before, are read.

**Searches not found or unclear:** none.
