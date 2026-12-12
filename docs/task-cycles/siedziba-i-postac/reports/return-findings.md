# Findings of the review of the return step — task `siedziba-i-postac`

Source: `reports/review-return-report.md` (first line `FAIL a0fdcdfedc3e078ab4a41ba3bf6b20abe15ed5cc`), range `617c22d9e5745832908453b66a4b7b347d26c00d..a0fdcdfedc3e078ab4a41ba3bf6b20abe15ed5cc`. The blocking finding in the reviewer's words follows; the Minor findings of a return-step review are not fixed and go to the request's list.

## Findings

### Important

**I1. D-282 now carries a pair item the cycle wrote, and the report marks D-282 `projected`, so the request will not
put that item before the human.** `foundations/decisions.md:4687` (D-282, *Verification*, line `- violates:`).

The step took the projected violation „the chest of Siedziba set under the team on one page with no tab of its own”
out of the pair, which is right: `tests/view/headquarters-screen.test.mjs:344` holds it (it carries
`decision: D-282`). But it put a new item in its place: „a further section of Siedziba standing under the content of
its tabs”. That item is in no projected entry (the project definition's D-282, *Verification*, holds only „the chest
of Siedziba set under the team …”), and it was not in the log at the base `c5ae2f43` or at the start `617c22d9`:

```
c5ae2f43: (neither text)
617c22d9:4687  layout cannot set apart; the chest of Siedziba set under the team on one page with no tab of its
a0fdcdfe:4687  layout cannot set apart; a further section of Siedziba standing under the content of its tabs;
```

By `foundation_step.md`, a part the writer adds that its row or projected entry does not give, such as a pair of
examples, makes the entry `the cycle's`. The request then puts it before the human, and the report quotes the added
pair word for word (WAY-114). The return report marks D-282 `projected` in its table of meanings ("the pair keeps a
further section as a third tab", which leaves out the new violation). It also leaves D-282 out of "Entries marked
`the cycle's`". So the human never sees a foundation example the cycle wrote. Each of the other ten pair items I
found added in this range is marked and quoted (D-27, D-40, D-44, D-275, D-330, D-445, D-446, D-461, D-467, D-503).
D-282 is the only one missed. The item itself agrees with D-282's binding sentence („beside which a further section
of Siedziba takes a tab of its own”). The fault is the missing mark, not the content.

Fix, either way: (a) mark D-282 `the cycle's` in the return report, quote „a further section of Siedziba standing
under the content of its tabs”, and add a line to the table of meanings; or (b) drop the item. The pair keeps a
`- violates:` line without it, so no part of D-282 is left with neither a test nor a pair.

Contradiction: no

