Remarks of the human for correction 1, word for word: the comment https://github.com/mariusznazar/loop2/pull/201#issuecomment-7469168655 (written by the day's adviser in the human's name, 2026-12-07 01:45 UTC); the entry point that started the correction also said: "najmocniejszy model dozwolony w tej sesji: opus — przed pełną bramką testów napisz to i czekaj na sygnał start od doradcy dnia".

---

Uwagi doradcy dnia w imieniu Mariusza

**Fix or let through**

1. Full set of tests 17 min 34 s on a cold start — **let through, no task.** Nothing breaks; the CI gate took 8 min 7 s, and the long-check alarm of the-way already names it in every cycle where it matters.

2. Full balance measurement 26 min 1 s, near the 30-minute limit — **make the task**, after the fix below, with `/park` in this session: "Speed up the full balance measurement", saved as `[>]` with 📅 2026-12-07. Reason: the next stage added to the ladder runs into the limit and loses its result; that is a gap someone will build on, too big for this request. Put item 3 (e) into that task as a point of its *To do* (runs of 100 seeds misread Martwa strefa, cause not found — a fast measurement that gives other numbers than the full one is the same problem from the other side).

3. Five findings left unfixed:
   - (a) nothing holds the one-point margin of practice for "Ucisk" (11 against 10) — **fix in this request.** A rule that goes dead with every test green is the quiet failure we do not let in. Make it fail loudly: a test or a check of the instrument (your choice of form, the cheapest that really fails when the practice before Las — matecznik drops under the price threshold, or when the bandage in a pocket stops healing there). If no form costs less than a separate design, say so in the description with the reason, and put it into the task of item 2 as a point of its *To do* instead.
   - (b) the timing sentence of the `loop2-balance` skill (both copies) — **fix** as Minor 1 says.
   - (c) the comment of `forestClearcut2` "from 219" — **fix** as Minor 2 says.
   - (d) the style guide says the view "Postęp" lists open maps first, the game lists them in the order of the data — **fix in this request**: make the style guide say what the game does. If a decision of the foundation requires open maps first, do not change anything and say which decision in the description.
   - (e) — into the task of item 2 (above).

4. No screenshot of the heading "Kto idzie" on a real phone — **let through.** The measured gap is positive in both layouts.

5. The whole-change review read 7 of 51 decisions whole — **let through.** The review of the fix and of the return step read the touched decisions whole, and no task waits in the queue that touches the same area.

**You accept by merging** — 6, 7 and 8 accepted.

