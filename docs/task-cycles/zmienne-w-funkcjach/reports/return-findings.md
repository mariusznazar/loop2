# Findings of the review of the return step (86f05b280..e498ea6f0), blocking

## Critical

None.

## Important

1. **D-1208 and D-1147: the look of a variable lost its only check, and *Verification* no longer says it is unchecked** (`foundations/decisions.md`, *Verification* of D-1208 and D-1147). Blocking.
   - **D-1208** binds the name of a variable to `text-strong` on the background `variable-field`. At 86f05b280 its *Verification* named as unchecked "where a screen uses the two roles", with the pair "„Zbierz —” followed by the name „surowiec” on `variable-field`" against "the name of a variable on `plate-function`". The step removed both. It now names only that `variable-field` stands for nothing else, and `variable-place`.
   - The author's table gives `tests/view/function-variable-rows.test.mjs` as the check of "name on its field". That test reads the class `.rule-variable-name` and its text, never a colour. `design-token-contrast` compares the values of the tokens, not where they are used.
   - **Evidence:** in a copy of the head I set `.rule-variable-name` and `.variable-choice-place.chosen > .button` to `var(--plate-function)`, in `src` and in `dist/public`. That is the exact case the removed pair called a violation. All 315 tests of eight view files passed (function-variable-rows, variable-choice, variable-list, variable-picks, shared-controls, icons, gone-part-lines, over-screen), and so did `test_design_token_contrast.py` and `test_design_token_sources.py`. No file in `tests/` names `program-functions.css` or a background of these classes.
   - **D-1147**, "written in and underlined", has the same gap. The base named "the values … in the unfolded rules" as unchecked; the step dropped it. The test checks the class `.rule-variable-value`, not the underline.
   - **Why it matters:** the turquoise field is the human's own choice (M3, settlement row 16). With `none` in its place, no later review is told to look at it. WAY-419 grades both cases Important: a part that had a pair and has neither pair nor test, and a part neither checked nor named.
   - **Fix:** either name the parts again as unchecked and restore the pair (`variable-field` against `plate-function`; a value of a use underlined against one with no line), or add a check of the stylesheet, as `tests/view/icons.test.mjs:522` does for `plate-function`.

