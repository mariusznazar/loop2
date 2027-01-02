# Findings of the review of slice 19 (range 02200742d..9af1f6543), in the reviewer's words

## Blocking findings

### 1. Important — the new row says the test of D-273 stays deferred; that test exists and D-273 defers nothing

- **Place:** `guidelines/testing.md:247`, last sentence: „Skrypt sklejający nie jest nową drogą wejścia do `assets/sprites/`, więc test z D-273 zostaje odroczony."
- **What is wrong:** the sentence is false. D-273 (`foundations/decisions.md:5891`) now reads "a permanent test holds that refusal", and its *Verification* names `sprite-file-content`. That invariant (`foundations/invariants.md:1248`) has *Method: test*, and `tests/invariants/test_sprite_file_content.py:78-110` holds it for both builds, with lines `decision: D-273`. The deferral stood in the earlier wording of D-273 (commit `925dd619e`, "When do the files of `assets/sprites/` gain a refusal test?") and was replaced in `419f5f7af`.
- **Why it matters:** the row two lines above (`guidelines/testing.md:245`) says that the test of both builds refuses, citing the same D-273, so the table contradicts itself. A reader of the boundary is told a refusal test is missing. The task corrects out-of-date descriptions of the foundation, and this adds one.
- **Origin:** mandated by the task (`task.md:38`, "odroczenie testu z D-273 zostaje") and by the plan's *Goal* of slice 19, whose premise is out of date. It is a defect all the same. The executor had D-273 in its reading and repeated the premise without reporting the conflict.
- **Fix:** drop the clause on the deferral. What is true and may stand: the join script is no build that takes files of `assets/sprites/`, so D-273 asks no check of it, and what it writes is checked by `sprite-file-content` like every file there. The wrong premise in the task and plan is for the orchestrator to report.

