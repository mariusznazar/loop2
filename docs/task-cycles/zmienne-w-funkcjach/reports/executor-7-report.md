# Report — slice 7, executor

## Status

done with concerns (the concerns are items 1 and 2 under "Problems").

## Commits and files

- 56f1558ad `feat: :sparkles: add the turquoise field and underline of variables as design token roles`

| File | Added | Removed |
| --- | --- | --- |
| foundations/decisions.md | 3 | 3 |
| foundations/invariants.md | 2 | 2 |
| guidelines/styleguide-browser-view.md | 10 | 6 |
| src/browser/kitchen-sink/role-samples.tsx | 16 | 6 |
| src/browser/tokens.css | 2 | 0 |
| tests/invariants/test_design_token_contrast.py | 30 | 2 |

Not pushed.

## Values

- `variable-field` `#1f5f66` (value of `plate-function`); `text-strong` `#fbf4ea` on it 6.66:1.
- `variable-place` `#3fa3ad`, read from the pixels of `m2b-poprawiona.png`; on `page` 6.38:1, `panel` 5.93:1, `highlight` 5.26:1. The read value keeps the threshold, so no lighter one was needed.

## Checks

- Failing run first (test changed, tokens not yet): `PYTHONPATH=tests/invariants python -B -m unittest tests/invariants/test_design_token_contrast.py` — exit 1, `test_token_file_keeps_every_pair`: `--variable-field` and `--variable-place` "declared 0 times".
- `PYTHONPATH=tests/invariants python -B -m unittest tests/invariants/test_design_token_contrast.py tests/invariants/test_design_token_sources.py tests/invariants/test_browser_view_token_values.py` — exit 0, 11 tests, run again after the commit.
- The same command without `PYTHONPATH` (first tried on the contrast test alone) — exit 1, `ModuleNotFoundError: No module named 'loop2_invariant_support'`. The plan's *Checks* command does not work as written.
- `npm run build` — exit 0.
- `node --test tests/view/icons.test.mjs` — exit 0, 46 pass.
- `npx prettier --check` and `npx eslint` on role-samples.tsx — exit 0.
- `node scripts/kitchen-sink.mjs --build-only` — exit 0; page served on 127.0.0.1 and opened in headless Chromium (playwright-core), 1280x720, no page errors. `variable-field` sample: background rgb(31,95,102), text rgb(251,244,234). `variable-place` sample: swatch rgb(63,163,173). Text roles are still sampled on the same six backgrounds, not on `variable-field`. A first script run failed (exit 1) because it imported `playwright` instead of `playwright-core`.
- `python -B .the-way/elements/common/foundation_check.py` — 0 errors, also after the commit.
- Not run: `npm test` (forbidden by the handoff; CI is the gate).

## Own-work check

Requirement most likely missed: the kitchen-sink sample of the field shows `text-strong` on it, and adding a background does not make every text role appear on it. Checked with computed styles in the browser (above): holds.

The second risk, that the test's new pairs would pass with a weaker threshold: the made-up cases use 3.949:1 for the name (above 3:1, below 4.5:1) and 2.817:1 for the underline on each of its three backgrounds (above 2:1, below 3:1); all flagged.

## Walk

None: no screen of the game uses the two roles yet, so no behaviour a player sees changes. Only the developer's kitchen-sink page gains two rows. No screenshot was shown to the human.

## Foundation entries written

- Row 22: invariant `design-token-contrast` gains the two pairs and D-1208 in *Derives from*; its test carries them (method `test`). Old sentence: no mention of either role; the added part reads "`text-strong`, the name of a variable of a function, has at least 4.5:1 against `variable-field`, `variable-place`, the underline of a place that can become a variable, has at least 3:1 against each of `page`, `panel` and `highlight`". No *Part*, *Method*, *Rests on* or *Violated* change. No test cites the changed clause other than the invariant's own.
- D-1208 *Verification*: now names `invariants: design-token-contrast` (the slice's *Goal*). D-1208 is not in the *Change* list's files; `decisions.md` was edited for this and the next point.
- D-42 *Verification*: removed "No invariant and no test checks the pairs of `variable-field` and `variable-place`.", which this slice made false; the line is back to its wording before the foundation commit 7f7b25073. Changed outside the *Change* list.

## Choices

- Source comments of both tokens say "the agent's choice", 2026-12-30, task zmienne-w-funkcjach, answer M3. Rejected: "Mariusz's choice" (M3 gives no value). Cost if wrong: one comment.
- Table of roles: `variable-field` as `background` with `text-strong` in "Text on it", after `bracket`; `variable-place` as `other`, after `bracket-border`. The meanings are short Polish renderings of D-1208.
- Styleguide: D-1208 added to the *Decision* lines of "Each role in its meaning", "Every background with its text", "Contrast of every pair" and "A line at a text"; the last gains the sentence that the underline is not such a line.
- Kitchen-sink: a map `OWN_TEXT` keeps `variable-field` out of the backgrounds every text role is sampled on. The sample of `variable-place` is a filled swatch like the other line roles. Rejected: a dashed underline sample, which needs a rule in `kitchen-sink.css`, outside the slice. Cost if wrong: the page does not show the dash.

## Problems

1. The styleguide rule "Every value with its source" lists, for an agent's choice, the places a value may be read from (loop, its code, a palette, or a pinned screenshot for scene effects) and says a value is never taken from a mockup. `#3fa3ad` is read from the task's mockup, as the plan and Choice 7 say. The mockup lies outside the repository (`.runs/refine/puste-miejsca/`). The request should name both values as the agent's choice. Not corrected.
2. The plan's *Checks* command for the three invariant tests fails without `PYTHONPATH=tests/invariants` (see Checks).

## Other places that state what changed

Searched: `variable-field`, `variable-place`, "43 roles"/"43 ról", "six roles", "sześć teł", "siedem teł", "No invariant and no test checks the pairs". Changed: the count "43" to 45 and the "six roles of the kind background" comment in role-samples.tsx, the docstring of the contrast test, D-42 *Verification* (above). D-40 already points to D-1208 and names the invariant; left. Nothing else found to change. No code was taken over, so no repeat.

## Reaches beyond the dispatch

- `tests/invariants/test_design_token_sources.py` (head), `src/browser/kitchen-sink/kitchen-sink.css` (sample rules), `scripts/kitchen-sink.mjs`: to know how sources are checked and how to build and view the page.
- `.the-way/elements/invariants/skill/` (SKILL.md, decide_entry.md, draft.md, write.md) and lines of `elements/decisions/template.md` on *Verification*: for the entries.
- `.the-way/task-cycle/change/ui_check.md`: the kitchen-sink page changes what a screen shows.

## Working copies

`.runs/executor-7/` (edit scripts, ratio and pixel scripts, screenshot script, three PNG rows, logs) — removed. `dist/` holds the product's own build output.

## Unread material

`.the-way/elements/invariants/skill/write.md` points to `record-decision` for the *Verification* line; I did not read that skill and edited the line by the decisions template. Everything else the handoff names was read; the long guideline files were read in consecutive parts.

## Searches not found or unclear

- Neither the plan nor the handoff says where `decisions.md` belongs: the *Goal* asks D-1208 to name the invariant, while the *Change* list omits the file.
