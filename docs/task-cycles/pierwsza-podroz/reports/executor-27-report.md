# Report - executor 27, the colour of the drawn tile of Las (foundation entry)

**Status:** done with concerns

## Concerns

- The frozen task (To do 5, and the Context line on the contrast) and row 12 of *Settlements to record* still say `#3f6e54`, the same as on the scene. The foundation now says `#3f6f54` for the drawn tile. The request should put this departure before the human: Mariusz has not confirmed it.
- No test holds the value yet. The slice that adds the land roles has to set the Las role to `#3f6f54` and check 3:1 without rounding.

## What was written

D-41 (`foundations/decisions.md`), mark: the cycle's (`Foundation entries, row 12`, plus the advisor's value). No new decision D-1476: the sentence fits the limit of D-41.

- Added binding sentence: „The role of Las alone holds `#3f6f54` in place of the scene's `#3f6e54`, which falls short of 3:1 against `tile-hidden` (D-42), the ratio read with no rounding, while the scene keeps its colour.”
- *Rationale* gained the two ratios and the source: „The value is an answer of the agent that advises the author of the game, given in his name, which he has not confirmed.”
- *Rejected*: „for the colours of the lands and for the value of the role of Las, what was weighed is unknown”.
- In English: the drawn tile of Las on a journey is `#3f6f54`, not the scene's green, so that it keeps 3:1; the scene is unchanged.
- Po polsku: odkryty kafelek Lasu na rysunku podróży ma `#3f6f54` zamiast zieleni sceny, żeby trzymać próg 3:1; scena się nie zmienia.

*Verification* is unchanged: it already names the colour of a known tile of a journey as unchecked. D-42 and `design-token-contrast` need no change.

## Files and commit

Base 5772af3a2b009d5b5c69ca685955e2439bc66077. `foundations/decisions.md` 3 added / 3 removed lines. Commit c1f59deb1d799d41ba6c559a7ce880902bb499f1, not pushed.

## Checks

- `python -B .the-way/elements/common/foundation_check.py --skip-test-citations` - exit 0, 0 errors.
- `python -B .the-way/elements/common/foundation_check.py` - exit 0, 0 errors.
  - Both runs list `design-token-contrast` (sentence changed by this task, its test file not). The sentence was changed in slice 1, not by this commit.
- No test file run: no code changed.

## Own-work check

Requirement most likely missed: the new value does not keep 3:1 unrounded, or breaks the contrast against the character's outline. Computed by the WCAG 2.2 formula: `#3f6e54` against `#1c1814` 2.99946 (fails); `#3f6f54` 3.0359 against `#1c1814` and 4.0168 against `#ffd230` (both pass).

## Other places that state what changed

Searched the tracked files outside `.the-way` for `3f6e54`, `3f6f54` and „the colour the scene gives”: the only hits are in D-41, which this commit changes. No test quotes the row-12 sentence of D-41. Outside the repository's tracked files, the frozen task states the old value (named above, not changed).

## Reach beyond the dispatch

`src/browser/tokens.css`, the lines of `tile-hidden` and `tile-revealed`: to confirm the value of `tile-hidden`.

## Working copies

`.runs/slice-27/.runs/executor-27/` held one edit script; removed with the directory.

## Unread material

none

## Searches not found or unclear

none
