# Report — foundation entries

**Status:** done with concerns

## Entry written

### D-931 — Foundation entries, row 1 — mark: `the cycle's`

- Place: `foundations/decisions.md`, end of the section "Look of the browser view", after D-601.
- Carries Settlements to record, row 1.
- Meaning (English): The whole styleguide of the browser view holds at most 170 000 characters, and the limit is raised only by changing this decision, with a reason, when nothing repeated is left to remove, never by moving rules out of the repository.
- Meaning (Polish): Cały przewodnik wyglądu ma najwyżej 170 000 znaków, a limit podnosi tylko zmiana tej decyzji, z powodem, gdy nie ma już powtórzeń do usunięcia; reguł nie wynosi się poza repozytorium, żeby się w nim zmieścić.
- Why `the cycle's` and not `row 1`: the pair of examples is mine. The test of slice 11 will hold the first sentence only, so the part of the pair about the other sentences is not a pair "kept only until a test holds the sentence".

Added pair, word for word:

  - complies: a change that adds a requirement to the styleguide and removes text the styleguide repeats, so that the file stays within 170 000 characters
  - violates: a change that takes the file above 170 000 characters with this decision unchanged; rules of the styleguide moved into a note outside the repository to make room

Fields: Scope `browser-view · agent-workflow` (as D-38); Based on, Relations, Origin `none`. Rejected holds the two ways the source of row 1 keeps.

## Files and commit

- `foundations/decisions.md`: +16, -0.
- Commit `8967570412cd331eca5628c0cc1bf1a79f9480fa` "docs: :memo: record D-931, the limit on the length of the styleguide". Not pushed.

## Checks

- `git -C .the-way rev-parse HEAD` and `git ls-files --stage -- .the-way`: both `41f4444b9a8248a4437b48307309dd4c0c208073`.
- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` (after the edit, before the commit): "0 errors", exit 0.
- Length of `guidelines/styleguide-browser-view.md` on this commit, LF counted as one (python one-liner): 234 344 characters, exit 0.
- Tests: none run (handoff limit).

## Concerns

1. D-931 is not true on the branch yet: the file has 234 344 characters now (with table padding). It becomes true only after slices 1 to 9.
2. The binding sentence says 170 000 only. The fallback of row 1 (finished length plus 7000 where less than 7000 is left) is a one-time rule for setting the number, so it is not in the entry. Slice 11 has to apply it to the number in D-931, as the plan says. The Rationale does not mention the 7000 either.
3. Slice 11 has to change *Verification*: the first sentence becomes held by the test; the second and third stay unchecked. The `decision:` quotation can be: "The styleguide of the browser view, `guidelines/styleguide-browser-view.md`, holds at most 170 000 characters" (the quotation must hold no straight double quote; it holds none).

## Own-work check

- Requirement most likely missed: row 1's meaning (limit on the whole file, raised only by a change with a reason when no repetition is left, no rule moved out of the repository).
- Check: compared the three binding sentences with row 1 and task item 6 clause by clause. All are present; the 7000 fallback is left out on purpose (concern 2).

## Behaviour

The change alters no behaviour a user sees: it adds one entry of the decision log.

## Reach beyond the dispatch

- Read the whole task document and plan, not only the lines named.
- Read the skill's own files: `elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `examples.md`, `elements/decisions/template.md`, `elements/common/way_of_working.md`, `rules.md`, and WAY-03 of `.the-way/foundations/decisions.md`.
- Searched `foundations/` for "styleguide", "guidelines/" and length limits, to find collisions; none found.
- Read D-600 and D-601 (end of the section), and the whole part map.
- Searched the headings and the numbers D-931 to D-949 of the log; the heading search went to the main checkout's `foundations/decisions.md` (read only). The number search in the worktree found none taken.

## Working copies

none

## Other places that state what changed

Searched `foundations/` for a stated limit on the length of the styleguide or of guidelines (case-insensitive "styleguide", "guidelines/", "characters of/long/at most"): no place states one. Changed only the new entry.

## Unread material

- The decision index of `decision_index.py` (step 1 of "Reading the foundation") was not generated; related decisions were found by search (D-38, D-45, D-425).

## Searches not found or unclear

none
