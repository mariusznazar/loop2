# Findings - red CI on 604c4a68

1. **Blocking, gate.** `tests/invariants/test_browser_view_token_values.py` fails: `test_no_file_of_the_part_holds_a_value_in_place_of_a_token` lists twice `src/browser/view/stage-finish.ts: line 86: in a literal: the colour canvas`. The word stands in a comment inside the shader's template literal (commit 544423a5); `canvas` is also a CSS system colour.
