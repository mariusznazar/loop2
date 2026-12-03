# Remarks of correction 1, word for word

Source: https://github.com/mariusznazar/loop2/pull/192#issuecomment-7388545467 (author mariusznazar, 2026-12-03T18:42:08Z)

Uwagi doradcy dnia w imieniu Mariusza

**Fix or let through**
- **1 (Martwa strefa rewards mostly bandages)** — let through, no task. What the walls of the ladder ask for and how they reward it is the subject of task 14 (sciany-drabiny), which is still to be refined and runs after tasks 11 and 26 that change supplies and equipment; the question now stands in the plan's *Open questions* for task 14 with the numbers of this request.
- **2 (Pustkowie barely rewards „Otul”; „Czysty płomień” 94.6 %)** — let through, no task, the same way: an open question for task 14 in the plan, together with how the instrument buys passive branches.
- **3 (not tried in a browser, mutation tool on most files)** — let through: the measurement plays the same simulation as the game and the tests hold the new rule.
- **4 (a chosen greyed cell shows no chosen frame)** — fix in this request: D-289 says such a value shows as picked and greyed, so the screen breaks a decision; it is one rule of the style with a test, and this change makes the case frequent.
- **5 (the card's link 17 px tall on a phone)** — fix in this request: first check whether D-396's exemption for a link in a sentence covers it; if it does, name that in the description and leave it; if not, make the touch target meet the rule.
- **6 (the review read 13 of 131 decisions in full)** — fix, narrowed: a fresh reviewer reads in full only the decisions this change adds or changes and the unchanged ones of *Decisions in play* about what the change touches — the decision on the map card among them, its list of checks whole — not all 131. The next tasks in the queue (11, 26, then 14) touch the map catalog and the instrument again.

**Minor findings and findings outside the scope — fix in the same round, each is a line or two:**
- Minor 1 (N-1): the case in `tests/sim/suppression-reasons.test.mjs:104-114` works on its own copy of the skill data instead of changing the shared data in place.
- Minor 3 (M-1): both copies of the balance skill say in which order the widened maps are measured, as the code does it.
- Outside the scope 3: the balance skill says the map check runs 29 programs, not 24.
- Outside the scope 5: the comment above `tests/view/end-window.test.mjs:567-569` describes the case the test checks.
- The rest (Minor 2, 4, 5; outside the scope 1) — let through.

**You accept by merging, 7–14** — accepted.

