# Findings of the review of the return step

The blocking finding, in the words of the reviewer. Range reviewed: 42c24119..0a339fcc.

## Important

### 1. D-952 leaves one part of its closing-fill sentence neither tested nor named as unchecked

- **Place:** `foundations/decisions.md:15172`, *Verification* of D-952; the part is "at a density above 0" in
  "The closing fill of a fed attempt brings ... each own item of the candidate that the supplier's map lays
  at a density above 0, up to the count the list asks."
- **What is wrong:** the task's change wrote this sentence. No invariant and no test holds that condition for
  the closing fill, and *Verification*, which this step rewrote so that it lists the unchecked parts, does not
  name it. The author's report says so itself: "a density of exactly 0 is read from `lays`, not tested here".
  The break it gives for the row, `closing fill of every item`, concerns an item the map does not lay at all.
- **Evidence (by reading; no mutant was run, as the handoff forbids it):**
  - The one test with a line `decision:` for this sentence, "the closing fill brings back an item of the
    candidate's own that the supplier's map lays too" (`tests/balance/progression-feed.test.mjs:738`), uses
    Larder, which lays sticks and berries at density 1 and no stone at all.
  - The only map laid with a density of 0 in `tests/balance/` is Barren. It stands in one test (line 517),
    as the candidate and never as a supplier, and that test carries no line for D-952. It would probably catch
    the condition dropped inside the shared function `lays` (`balance/stock.mjs`), but not a closing fill
    that stops using it: replacing `lays(feed.mapId, entry.item)` in `fedAttempt` by a check that the
    resource is merely listed leaves every test I found unaffected.
- **Why it matters:** the entry reads as if this part were checked. D-464 makes a resource of density 0 a
  regular case of a map's rung. With the condition lost, a closing fill would ask such a supplier for an item
  it can never give and make its runs up to the bound of 100. WAY-419 grades a part of a sentence the
  change writes, with no invariant, no test and no mention, as Important whatever the form of the entry.
- **Repair, either one:** name the part in *Verification* (with a pair if its boundary is thought unclear), or
  add a case with a supplier whose map lays the candidate's own item at a density of 0, with its line
  `decision:` for D-952.

