# Findings of the review of the return step (FAIL da4175483): the blocking one

In the reviewer's words, from review-return-report.md.

### Important

1. **D-388, *Rationale*, `foundations/decisions.md`: a measured share stands under a condition it was not measured under.** The new text says that with the sticks of Las the measurement gave "95.6% of solved map runs at −6 °C and 94.2% at −9 °C", and names the third beaten attack as a separate trial afterwards. The 94.2 % comes from a run that had three beaten attacks.
   - Evidence, `reports/progression-runs.md`: run a1 sets `forestDeep.s=540 forestDeep.a=3`; `set.py` writes into the files, so the setting stays; a2 sets only −7 °C, a3 only −9 °C and gives 94.2 % with a median of 827 minutes, the median of a1; a4 is the first to set `forestDeep.a=2` again.
   - The −9 °C run with the map's two beaten attacks is o1: 95 %, median 651.
   - Why it matters: this step wrote the paragraph to record a measurement, and the decisions template lets one stand only "with what was measured and under which conditions". The record is not open to a reader of the repository, so nobody can correct it later. It makes three degrees of frost look worth 1.4 points where they are worth 0.6. The conclusion, that frost alone leaves the map easier than Las at 93.6 %, holds and is stronger with the right number.
   - Mending: "95% at −9 °C". The other numbers agree with the record: 95.6 % at −6 (r1), 92.2 % with fewer sticks (a4), 93.6 % on Las, 95.6 % at a streak of 600 (o2), 95.2 % with a third beaten attack (a1).
   - Within the task.

