PASS d230a9a1fcff4d19ebfc2c57c9ccc39b0b24bf6d

The change `089ac980d..d230a9a1f` judged against D-425, D-516 and D-931, each read whole (binding text, Verification, rationale and rejected ways) in `foundations/decisions.md`. No finding of any grade.

## D-425 — How large may a function and a file of the code be?

Kept. The size run on this commit, `node tests/quality/eslint-size-rules.mjs`, gives 0 functions and files over a threshold in 1331 files. The files that stand over 800 lines when every line is counted (`react-tutorial-step.tsx`, `tutorial-layer.tsx`, `tutorial-tracker.ts`) are under it without comments and blank lines, which is how the decision counts. The change touches neither the configuration of that run nor `eslint.config.mjs`, so it adds no exception, no limit of its own and no size rule to the linter's run.

## D-516 — Which controls does a list of a condition hold in the editing of a rule, and of which shared controls are they made?

Not touched. No file of the editing of a condition, of the joined switch or of the menu „⋯” is in the change, and no changed line under `src/` names „W nawias”, „Usuń nawias” or the switch „wszystkie / którykolwiek”. The phone rules the change adds reach the header of a group in the list and the end of the page, not the top line of a bracket, so the part no test holds, its two lines at 360 px, stands as before.

## D-931 — How long may the styleguide of the browser view be?

Kept. `guidelines/styleguide-browser-view.md` holds 147 748 Unicode characters at this commit, under the limit of 170 000. The change adds two rules and widens three lines; it removes no rule, moves none out of the repository and leaves the limit as it is.

## Declined to judge

None.

**Parts neither checked nor named:** none

## Checks

- `node tests/quality/eslint-size-rules.mjs`, through the shared queue: exit 0.
- The characters of the styleguide at d230a9a1f, counted as Unicode: 147 748.
- The list of changed files and the changed lines under `src/`, searched for the controls of D-516: no hit.

Not run: the tests. No CI run is listed for d230a9a1f. The two commits after eff25be47 (`b417cdf28`, `d230a9a1f`) were read here only as far as these three decisions reach; this report is no review of them otherwise.

Working copies: none. The tracked tree is unchanged.

**Unread material:** none of the three decisions asked for.

**Searches not found or unclear:** none
