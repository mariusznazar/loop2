# Report of the fix — return step of spojne-ikony

**Status:** done. Commit `ae4a66fdf` on `task/spojne-ikony`, not pushed: `foundations/decisions.md`, +1 -1.

| # | Result | How, and the check |
|---|---|---|
| 1 | fixed | "or the role of its words" is out of *Verification* of D-320, which reads again "No invariant and no test checks the background of the badge." `tests/view/world-look.test.mjs` holds the role of the words, by its line `decision: D-320` and its assertion of `var(--text-strong)`; it passes. |

**Correction to the return report:** the row "D-320: the words in `text-strong`" of "Parts and their checks" reads: held by `tests/view/world-look.test.mjs`.

**The same mistake elsewhere:** I searched the tests for lines `decision:` of the other decisions in which the return step named something as unchecked. None quotes the sentence concerned: D-43 (a sign as a mask and its colour), D-543 (the icon after a load), D-291 (the plate handed on by every place, the plate filling the plaque), D-40 (each role in its meaning alone). Two tests assert the plate at one place each, the row of a rule in `rule-editor.test.mjs` and the badge in `scene-view.test.mjs`, under the quotation of another sentence of D-291; the other places stay unchecked, so the words stand.

## Checks

| Command | Exit |
|---|---|
| `node --test tests/view/world-look.test.mjs` | 0 |
| `python -B .the-way/elements/common/foundation_check.py` | 0 |
| `python -B .the-way/instruction-files/check_instructions.py` | 0, 0 error, 0 warn |

Not run: the full `npm test`, which CI on the request runs. No entry changes its meaning, so none takes a mark. No working copies were made.
