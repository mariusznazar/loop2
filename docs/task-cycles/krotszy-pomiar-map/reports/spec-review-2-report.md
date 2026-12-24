PASS

# Review of the revised spec — loop2: krótszy pomiar trudności map

All five earlier findings are resolved, and I found nothing the revision broke. Compared: `spec.md` with `spec-reviewed.md`, change by change. I checked by reading and reasoning and ran nothing.

## Earlier findings

1. **Saved seeds and the contest — resolved.** Decision 9, *Saved entries come first*, binds all three contests, and decision 13 carries it in the interface of the lines and the contest. The guarantee follows: with the entries of a finished measurement in, the best program holds every seed, and each other one is below the best (main contests) or cannot pass it (opener), whatever order its seeds were counted in. Decision 11 now writes a line again when a later asker added to it, which the guarantee needs. The limits it states, the same flags and nothing unsaved, are the right ones. The same rule in decision 12 holds too: a list given up after some runs was given up at a limit no lower than the final one, so its saved entry is usable in the rerun.
2. **Arguments a line does not use — resolved.** Decision 3, point 6 lists what each kind of chunk is given. I compared the list for one-map stock runs with `stockAttempts` and `stockState` in `balance/stock.mjs`: nothing they read is missing. The list for a fed attempt holds the feed, gear, enchantments and own items. Decision 14 tests it.
3. **A mark lost between steps — resolved.** Decision 5 ties the mark to the state and to every entry that ends in the marked step or later; decision 12 hands it on; decision 14 tests it. The sentence on values that enter another line's start is right, since that line's key holds the value.
4. **The file of the reference programs in the list — resolved.** Decisions 3 and 4 now say the same: hashed whole, lines keep keys. Decision 14 also requires that the finished change has the file out of the list.
5. **No fingerprint — resolved.** Decision 10 settles each line before the counting, prints words in its place, lets the measurement go on, and says that two such lines are no agreement.

## Reaches beyond the handoff

`reports/spec-findings.md`, `spec-reviewed.md` and `reports/designer-report.md` (its revision section and what stands before it), as the message of the orchestrator allows.

**Unread material:** none of what this review of the revision names. The gaps named in `spec-review-report.md` stand as they were, `guidelines/testing.md` among them.

**Searches not found or unclear:** none.

**Working copies:** none made.
