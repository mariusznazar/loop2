# Slice 6 report — the required rules, „Sections of screens” and the table of roles

**Status:** done

**Commits:** `3fd31ba2` (docs: the rule "Sections of screens", the stylesheet rule moved, the table of roles, D-38 "ten"), on branch `task/przewodnik-reguly-ogolne`, base `26e18f7d`.

**Files changed:**
- `guidelines/styleguide-browser-view.md`: +74 / −65. The new rule „Sections of screens” (Decision D-38, Invariant `none`, Good and Bad one line each, Polish text on what the section holds and when it changes) stands right after „The kitchen-sink page” (line 777). The rule „A stylesheet of its own for each screen and each shared part” moved from between „A fault of one screen is fixed in its component” and „Every value with its source” to line 786, right after „Sections of screens”. The table `## Roles`: 17 rows changed (see below). The *Decision* of „Each role in its meaning” and of „Contrast of every pair” now names every decision the table names.
- `foundations/decisions.md`: +1 / −1. D-38 *Verification*, example `complies`: "holding the nine required rules" becomes "holding the ten required rules". Binding sentence, *Rationale* and *Rejected* unchanged.

**Check results:**
- `python -B .the-way/elements/common/foundation_check.py` — exit 1, 70 errors, all of the form "the quotation stands in no binding sentence of `D-nn`" on `tests/view/*.test.mjs` `decision:` lines. None names `guidelines/styleguide-browser-view.md`, the table `## Roles`, the *Decision* of a rule, or D-38. These are the `decision:` lines earlier slices left, which the handoff allows. No new error came from this slice (the decision texts quoted by tests are unchanged; D-38's `complies` text is quoted by no test).
- `rg -n '^### ' guidelines/styleguide-browser-view.md` — the headings "The kitchen-sink page" (734), "Sections of screens" (777), "A stylesheet of its own for each screen and each shared part" (786), in this order.
- `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'holding\s+the\s+nine\s+required\s+rules'` — no match (xargs exit 123 from the no-match batch; the printed output is empty).
- Not run: `npm test`, the full gate (held back by the launch message); the `.the-way` checks are the foundation check above only.

**Own-work check (section 3):** the requirement is that the table's rows name the decision that carries each role and the receiving decisions, and that no changed row keeps a place in its Meaning. Check: read the table after the change and grep the decision identifiers in its *Decision* column against the union named by "Each role in its meaning" (23 decisions, D-39 … D-513 with D-272 and D-43 included). Result: the union matches; the foundation check reports nothing on the table.

**Rows changed in `## Roles`** (Decision column; Meaning rewritten to one sentence where the row changed):
- `page`: D-40 · D-513
- `panel`: D-40 · D-320 · D-365 · D-322 · D-513
- `highlight`: D-40 · D-500 · D-320 · D-133 · D-513 · D-509
- `text-strong`: D-40 · D-509 · D-320 · D-365 · D-512 · D-513 · D-43
- `text`: D-40 · D-133 · D-513
- `text-label`: D-40 · D-511 · D-276 · D-149
- `text-disabled`: D-40 · D-513
- `positive`: D-39 · D-510 · D-320 · D-133 · D-331 · D-447 · D-509 · D-246
- `warning`: D-39 · D-510
- `danger`: D-39 · D-509
- `discovery`: D-39 · D-322
- `satiety-fill`: D-39 · D-509
- `chill-zone`, `safe-zone`, `scale-marker`, `warming-frame`: D-509 (first and only; these sentences left D-39 and D-40 entirely)
- `tile-revealed`: D-41 · D-512

Rows that no moved sentence touches stay as they were, including `warning`'s neighbours and the nine rows with several decisions (`on-accent`, `text-secondary`, `divider`, `selected`, …).

**Unread material:**
- `guidelines/testing.md` and `guidelines/coding.md`: named by the handoff's *Read* with no range; not read. No code or test changed, so the product's rules on those files did not bind this slice's work.
- `foundations/decisions.md` D-320, D-365, D-133, D-322, D-331, D-447, D-509, D-510, D-511, D-512, D-513, D-246: named in the *Read* list only by line ranges; I read their headings and the base (`27e72a9e`) text of D-39, D-40 and D-44, but not the new decisions' texts. The mapping of moved sentences to receiving decisions (table above) rests on the orchestrator's notes and the commit messages `ef4be9f1`, `e0b3f980`, `b1d7af23`, `75020707`, not on a reading of each receiving decision. This is the main gap in this report.
- `.the-way/product-guidelines/styleguide/template.md`: read at lines 28–57 and 76–155 (the `## Roles` entry, the rules section, the „Sections of screens” item); lines 1–27 and 156–end not read.
- `foundations/decisions.md` D-42 and D-44 (current text): read at 5203–5242 in the current file, the Read list's base lines were not used.
- `task-frozen.md`: read at lines 20–134, which covers the named ranges 27, 53, 55, 124–125.
- `guidelines/styleguide-browser-view.md`: read at 1–67, 206–215, 634–822, as the Read names. The rest of the file (lines 823 on, the product's rules) was not read; the change touches it only by moving the rule block and inserting the new rule before it.

**Searches not found or unclear:**
- Whether the new decisions D-320, D-365, D-133, D-322, D-331, D-447, D-509–D-513 each carry the sentences attributed to them above, read in full: not checked; see Unread material.
- D-272 appears in the Meaning column of `accent` (`(D-272)`), not in a Decision column. I added it to the *Decision* lists of „Each role in its meaning” and „Contrast of every pair” because the rule names every decision the table names. Whether that reading of the rule is right: a choice, see below.

**Other places that state what changed:**
- Search for the phrase "holding the nine required rules" across the repository's tracked files (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U`): no match. The one place that stated "nine" was D-38's `complies` example; changed.
- Search for other places that state the rule order or the count of required rules: none found beyond D-38 and the template (`.the-way`, excluded from the search by design).
- Places that name the stylesheet rule by its heading ("A stylesheet of its own for each screen and each shared part"), searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n 'stylesheet of its own|Sections\s+of\s+screens'`: `guidelines/styleguide-browser-view.md:2458` (inside a product rule, names it), `src/browser/over-screen.css:3` (comment, names it). The rule's heading did not change, so both references stay valid; the move changes no line number they state. The search found no other place naming "Sections of screens".
- Places that quote a rule's text: `tests/` quote D-39, D-40, D-44 sentences, which this slice did not change; no test quotes the table `## Roles`.
- Changed outside my *Change*: none.

**Choices made:**
1. The Meaning column of changed rows is one sentence with no place and no threshold, as the handoff asks. I rewrote `panel`, `highlight`, `positive`, `warning`, `text-label`, `satiety-fill` and the body-row roles to that form. The places they named now stand in the receiving decisions. Way rejected: keeping the old multi-place Meaning text, which the handoff's rule does not allow.
2. For `chill-zone`, `safe-zone`, `scale-marker` and `warming-frame` I dropped D-39 and D-40 from the Decision column, since their only sentences moved to D-509. Way rejected: keeping them after D-509. Cost if wrong: a reviewer finds D-40 or D-39 still named for a role that no longer appears in them; the foundation check does not cover this.
3. The `Decision` columns of changed rows keep the existing decisions that still hold the role (for example D-276, D-149, D-43). Way rejected: replacing the whole column with carrier plus receivers. Cost if wrong: a row lists a decision that does not mention the role; low.
4. `tile-revealed` is changed although its Meaning is unchanged: the icons drawn on it moved to D-512. Way rejected: leaving it, since the role's own sentence did not move. Cost if wrong: one extra decision in one row.
5. D-272 added to the *Decision* lists of the two rules because the table's Meaning of `accent` names it. Way rejected: naming only the Decision column's decisions. Cost if wrong: one extra name in two rules; the foundation check reported no error.
6. The new rule's text is my own Polish; the template's item gives only the summary, and I did not add a decision-level claim beyond it (no mention of the short-section question, which the plan leaves to later slices).

**Adaptations of section 4:** none.

**Invariant tests changed:** none.

**Defects left uncorrected:** none found in this slice's files. The 70 `decision:` errors of the foundation check belong to earlier slices and to the later test-quotation slices, as the handoff's *Checks* allow.

**Reaches beyond the dispatch:** none beyond reading the styleguide and decision texts the *Read* names. The base decisions file was dumped to a working copy under `.runs/executor-6/` to read D-39, D-40, D-44 at `27e72a9e`; that copy is removed (below).

**Working copies:** `.runs\executor-6\` (base decisions dump, the applied table scratch copy, the assembled styleguide, the rule scratch, the foundation-check output). Removed with `rm -rf` by its full path before this report; nothing remains.
