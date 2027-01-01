# Findings of the review of the fix (reviewer's words) — one extra round, allowed once by the day advisor on the human's behalf, unconfirmed by the human

## Blocking findings: 1 (new, in the fix)

### 1. Important. D-1352 says all of it is checked, but one part of its new sentence is not (commit `34b069924`)

- **Where:** `foundations/decisions.md:16385` (D-1352, second paragraph and *Verification*), `tests/balance/meat-stock.test.mjs` (the two cases on the supplier).
- **The entry:** the supplier of a fed attempt brings carcasses out "by the same rule", that is, only where it is measured with the cook and its map has a creature that leaves such a carcass. *Verification* now reads `none`, which by the template means no unchecked part.
- **What is missing:** both cases use the cook on „Las — wataha” as the supplier, so neither has a supplier to which the rule gives nothing. The case of a candidate without wolves, or played by the mage, has no feed.
- **Shown by:** I made `triedFor` treat every supplier as the cook on a map with wolves. All 10 tests of `meat-stock.test.mjs` still passed. The probe beside this report shows the difference: for a mage on the map with wolves the right code names no carcass, and the changed code names two.
- **Why it matters:** the code is right today. But a mage's map can supply a cook's map, so a later change could put meat into the cook's stock that only the cook can win, with no test failing and an entry that says nothing is unchecked. A part of a binding sentence with no test and no mention in *Verification* is Important by the review method (WAY-419).
- **Smallest fix:** in "the supplier of a fed attempt brings out the carcasses of the dish its candidate takes", add two suppliers: the same one with `archetype: MAGE`, and `DEEP`. Each is to get no carcass. *Verification* can then stay `none`.

