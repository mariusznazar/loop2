# Findings of the review of the return step (the reviewer's words) — blocking

### Important

**1. No test holds that a pick made in the card leaves the pick of „Cała drużyna” alone, and nothing names it unchecked (blocking, within the task).**

- Place: `tests/view/maps-who.test.mjs:212-244` (the test "each opening of the page of a map picks in the card …"); D-1015 in `foundations/decisions.md`, *Verification*: `none`; the row "D-1015: a pick in the card lasts on the page and changes neither other pick" of `return-report.md`.
- What is wrong: D-1015 binds that a pick made in the card while a character is picked over the maps "changes neither the pick of the switch nor the pick the card holds with „Cała drużyna” picked". The test names this in its title but cannot see the second half broken. The only pick it makes in the card with a character picked over the maps is Kuba, at a moment when the pick of „Cała drużyna” is Kuba too. A pick that leaked would write the same value. In the second round the test makes no pick in the card while Kuba is picked over the maps.
- Why it matters: this is an answer of the task (question 12 and To do 6: the picks made while a character is picked over the maps do not change it). A later change can break it, so that the card sends another character than the player left in it, with every test green. `Verification: none` says there is no unchecked part. WAY-419 grades this Important. The product code itself is right today.
- Evidence: in the built `card-pick.js`, `setTeamPick(characterId)` was added to the branch of a pick made with a character over the maps. `maps-who.test.mjs` passed 13 of 13, and with `send-card`, `send-lines`, `maps-screen`, `map-page`, `maps-record`, `maps-scroll` and `page-screens-by-address` 141 of 141, exit 0.
- A way that works, tried: after the assertion that „Cała drużyna” gives Kuba and the pick of Ola there, pick a character over the maps, open the page, pick in the card somebody other than Ola, close, return to „Cała drużyna” and expect Ola. With that case the leak fails the test (exit 1), and the unbroken code passes 13 of 13. The edit stands in `reports/review-return-probe-card.mjs`.

