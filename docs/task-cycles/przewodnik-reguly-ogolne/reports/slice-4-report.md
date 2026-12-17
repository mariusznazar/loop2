# Slice 4 report

**Status:** done with concerns (the concern is one open item outside the Goal, below: the sentences of D-44 about forms)

**Commit:** `75020707` on `task/przewodnik-reguly-ogolne` (base `b1d7af23`). Files: `foundations/decisions.md` (+58 −38 in that commit's total with the invariants file; whole diff 59 insertions, 39 deletions), `foundations/invariants.md` (1 line changed). Nothing pushed.

## Entries written

Each entry: one sentence of its meaning in English, one in the task's language, mark.

- **D-513 (new, `the cycle's`)** — How does the bar of the practice of a tree on the screen Postać apply the roles of the browser view? Section "Character skills and nature energy", at its end after D-498. *Relations:* derives from D-199 · narrows D-40. *Verification:* `invariants: design-token-contrast` and the test of the bar. *Rejected:* `unknown` (no way moved with the sentence: the old *Rejected* of D-40 held none about this bar).
  EN: the bar of the practice of a tree has its track in `text-disabled` (2:1 against page, panel, highlight) and its fill in `text`, though neither is text, and the points to spend stand beside it in `text-strong`.
  PL: pasek wprawy drzewa na ekranie Postać ma tor w `text-disabled` (2:1 wobec page, panel, highlight) i wypełnienie w `text`, choć żadne nie jest tekstem, a punkty do wydania stoją przy nim w `text-strong`.
  Reason: D-199 has 529 words, cannot hold it. Moved with it: the three *Rationale* sentences of D-40 about this bar and the *Verification* test of D-40 about it.
- **D-331 (row-less move, narrows D-39)** — the frame of the circle of a solved map and the fill of the bar of the solved maps of a region in `positive`, on a track in `highlight`, 3:1. New third paragraph, `narrows D-39`, `invariants: design-token-contrast` added, the *Rationale* sentence "The circle of a solved map and the bar of the solved maps of a region take the green…(D-133)" moved from D-39. D-39's complies example "the frame of the circle of a solved map in `positive`" dropped (D-331 has its own).
  EN/PL: the solved circle's frame and the solved-maps bar stand in `positive` with 3:1 / ramka kółka rozwiązanej mapy i wypełnienie paska rozwiązanych map stoją w `positive` z progiem 3:1.
- **D-447 (narrows D-39)** — the frame of a character's card on Siedziba and the dot „●” before the line of what it does, moved whole as a third paragraph; *Rationale* (card and dot sentences, "Accepted with it"), *Rejected* (both ways) and the three test descriptions (frame and dot on Siedziba; same dot in the header card of Postać) moved from D-39.
  EN/PL: the card frame and the dot stand in `positive` while the character is not at the camp / ramka karty postaci i kropka stoją w `positive`, gdy postać nie jest w obozie.
- **D-329** — only the number: "so no dot „●” stands before it (D-39)" and its counterpart in *Rationale* now read D-447. No word added (599 words unchanged).
- **D-39** — sentences dropped: "`positive` also stands as the text of the button „Odbierz”…", the solved-map circle and bar, the card frame and dot. `warning` stands in no progress bar stays (own paragraph). *Verification* lost the „Odbierz” test, the card/dot tests and the two complies examples (the „Odbierz” one and the solved-circle one). *Rejected* reference "one sentence of D-40" → "D-513".
- **D-40** — the bar of the practice of a tree dropped (paragraph, test, three *Rationale* sentences); *Rejected* reference "a sentence of this decision" → "a sentence of D-513".
- **D-44** — „Odbierz” leaves: "the button in `positive` has its text in `positive` at rest and under the pointer (D-39)"; paragraph on the tile of a slot and kinds of their own now names only kinds (dashed button, item tile, explanation button); the tile of a slot of the gear keeps its name. *Verification* `tests:` and `violates` lose the names of places and „Odbierz”. *Rejected* about „Odbierz” moved to D-246.
- **D-246** — *Verification* `tests:` takes "drawn as the button of the kind `positive`" (the test moved from D-39); *Rejected* takes the two ways about „Odbierz” moved from D-44 (the last words "which D-246 gives" → "which this decision gives").
- **D-502** — "with the closed „+ nowa postać”, the dashed button (D-44), after them"; test words "drawn as the dashed button" added. D-502 did not say the kind.
- **D-503** — new last paragraph "Each tile is the item tile (D-44)." (a separate paragraph, since paragraph 1 already has 3 sentences); test words "each drawn as the shared item tile" added.
- **D-217** — new last sentence of paragraph 2 "The plaque is the explanation button (D-44)."; test words "drawn as the shared explanation button" added. Both D-503 and D-217 get the kind as an added sentence and not as an edit of a quoted sentence, so no line `decision:` outside the plan's list went red.
- **D-320, D-133, D-322 (carried from slice 3)** — each *Verification* now begins `invariants: design-token-contrast.` (they hold thresholds "3:1 against what it stands on" / "3:1 against `panel`").
- **`design-token-contrast`** (`foundations/invariants.md`) — *Derives from:* added D-331 · D-320 · D-133 · D-322 · D-513 (D-509 was there already). Invariant sentence unchanged, so its test is unchanged and no failing run applies. Each entry's *Verification* names it (the foundation check reports no mismatch). D-512, D-365, D-510 and D-511 hold no threshold sentence in their binding sentences (searched for `contrast ratio` and `:1`), so they were not added.

Method: the skills `the-way-record-decision` and `the-way-record-invariant` read as files (`elements/decisions/skill/SKILL.md`, `read.md`, `decide_entry.md`, `template.md`; `elements/invariants/skill/SKILL.md`, `decide_entry.md`, `write.md`) and `task-cycle/skill/foundation_step.md`; entries edited in place with the Edit tool.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` → exit 1, 53 errors, all lines `decision:` of tests ("the quotation stands in no binding sentence"); none on the limits of a decision, none on invariants or relations. Base (`b1d7af23`, run with my change stashed): exit 1, 37 errors, all the same kind. Difference: 16 new lines, exactly the Goal's list — `character-screen.test.mjs:1362`, `:1564`; `headquarters-screen.test.mjs:726`, `:1747`, `:2210`, `:2364`, `:2366`; `send-card.test.mjs:301`, `:424`; `shared-controls.test.mjs:148`, `:1254`, `:4051`, `:4107`, `:4203`, `:4252`, `:4328`; and `headquarters-screen.test.mjs:2209` was already red at the base (it belongs to the Goal's list too). No line went green. The remaining 37 base lines belong to the lists of the earlier reports (`foundation-entries-report.md`, `slice-1-report.md`…`slice-3-report.md`; I matched each file:line against them by search, not by reading each report whole).
- The three searches of *Checks* (`git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n`): `text\s+of\s+the\s+button\s+„Odbierz”` → only `tests/view/headquarters-screen.test.mjs:2210` (a quotation, Slice 14); `bar\s+of\s+the\s+practice\s+of\s+a\s+tree` → `foundations/decisions.md` (D-39 *Rejected* reference, D-513) and `tests/view/character-screen.test.mjs:1564`; `the\s+closed\s+„\+\s+nowa\s+postać”\s+after\s+the\s+cards` → D-502's own *Verification* and test quotations of D-44 (Slices 13, 14). None in a binding sentence of D-39, D-40 or D-44.
- Not run: the full gate and `npm test` (held back). `check_instructions.py` not run (not in the slice's *Checks*).

## Own-work check

Requirement most likely unmet: "no meaning of a binding sentence is lost, and what moves takes its reasons, rejected ways and tests". Check: searched each moved sentence's distinctive words in `foundations/decisions.md` after the edit (`dot „●”`, `solved maps of a region`, `bar of the practice`, `Odbierz` framed/plain grey). Each stands once in its new decision (D-447, D-331, D-513, D-246) and is gone from D-39/D-40/D-44 — apart from the references named above. The run of the foundation check shows no error on limits and none on the derives-from / invariants pairing. What I did not verify: that the lines `decision:` of the tests are right in the new wording (later slices).

## Other places that state what changed

Searched: the moved sentences and each of D-39/D-40/D-44's changed sentences by key words, repo-wide (`git ls-files … rg -U`) and `(D-39)`, `(D-40)` in `src/` and `guidelines/`.
- Changed (in my Change): the references inside D-39, D-40, D-246, D-329 named above.
- Named, outside my Change (comments in `src/browser/`, task item 9): `src/browser/maps-screen.css:948` ("bar of the solved share of the region … (D-39)" → D-331); `src/browser/headquarters.css:330` (card frame/dot "(D-39)" → D-447); `src/browser/view/character-screen.tsx:101` (dot "(D-39)" → D-447); `src/browser/view/send-lines.ts:64` ("no dot before it … (D-39)" → D-447).
- Named: decisions that cite a moved sentence by meaning but not by number need no change (D-133 line about green "in order (D-39)", D-189 "(D-39)") — they state the meaning of `positive`, which stays in D-39.
- Named: D-44 *Rationale* still names the places (the closed „+ nowa postać”, the tile of the chest, the plaque) as reasons for the kinds; left as it is, since the task moves only names from binding sentences and the reasons belong to the kinds that stay.
- Not changed: the `## Roles` table of the styleguide (task item 8, later slice).
- WAY-33 search of the receivers: D-331 (no other decision states the bar of the solved maps — only D-39 did; the circle's frame D-331 stated already), D-447 (no other decision states the card frame or the dot; D-329 only refers), D-246 (already said „Odbierz” in `positive`; took the test and the two rejected ways), D-502 (named the place only; took the kind), D-503 and D-217 (did not name the kind; took it), D-199 (cannot hold, 529 words) — so D-513.

## Concerns and open items

1. **Not done, outside this slice's Goal:** task item 6 also moves from D-44 the waiting texts of forms („Logowanie…”, „Zakładanie konta…”, „Wysyłanie…”, „Ustawianie…”, „Wciąganie…”), the answer to a request for a password-reset link (D-222) and the sentence on the kitchen-sink page. They still stand in D-44's second paragraph. My Goal does not name them; I did not read the plan beyond my section. If no other slice owns them, they are open.
2. D-513's *Rejected* is `unknown` and its relation `derives from D-199` is my choice (D-199 is the decision of the screen's rows with the bar).
3. Mark for the request: D-513 is `the cycle's`; the added sentences "Each tile is the item tile (D-44)." (D-503), "The plaque is the explanation button (D-44)." (D-217) and D-502's "the dashed button (D-44)" are the writer's wording of the row 2 criterion; the test descriptions added to D-502/D-503/D-217/D-246 are also mine.
4. D-44 *Verification* now says "the button of the kind `positive` drawn as that kind" — I cannot tell from the foundation which test holds it; the wording may be adjusted by Slice 14.

## Reaches beyond the dispatch

None beyond the *Read* list, apart from: `foundations/decisions.md` headings searched for D-320, D-133, D-322, D-365, D-509–D-512 (threshold words only, bodies not read whole) to apply item 11; and a grep of the foundation for `design-token-contrast`.

## Working copies

None made. A temporary stash (`exec4-base`) of my own edits was used to run the foundation check on the base and was applied back and dropped; its checking files in `.runs/` were deleted.

## Unread material

- `.the-way/elements/decisions/template.md`, the decision skill files, the invariant skill files read whole except `elements/invariants/template.md`, `elements/common/way_of_working.md` and `elements/common/rules.md` (not opened; the template's rules I used come from the decision template).
- `foundations/decisions.md` D-42, D-461, D-199 and D-498 read in part (D-199 binding and verification, D-498 only its end, D-461 not opened, D-42 read whole earlier).
- `reports/*` of earlier slices matched by search only.

## Searches not found or unclear

- The plan's range numbers are stale, as the handoff said; every decision found by its heading.
- No decision states the "bar of the solved maps of a region" apart from D-39 (moved to D-331); D-331 had no sentence about the bar before.
- The Goal's list of the 16 red lines and the run agree.
