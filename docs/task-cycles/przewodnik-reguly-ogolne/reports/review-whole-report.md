FAIL f33157f7f746dd5d9300d8b3a21d63af2ca0ea5b

# Review of the whole change — przewodnik-reguly-ogolne

Range `27e72a9ea4331e85530c3e609c7380b2562de215..f33157f7f746dd5d9300d8b3a21d63af2ca0ea5b` (40 files,
+673 / −1929), branch `task/przewodnik-reguly-ogolne`, `.the-way` at `389d57f1…` (gitlink and checkout
agree). `git rev-parse HEAD` is the head given. Method: `.the-way/task-cycle/review/SKILL.md` with
`whole_change.md`. No slice had a review of its own, so every slice is judged here.

Counts: 4 blocking (Important, within the task), 8 Minor (all within the task), 0 out of scope.

## Important (blocking)

### I1 — The *Verification* of the receiving decisions does not name the tests that hold their sentences, and one moved sentence lost its test line

Places:
- `foundations/decisions.md` D-509 (heading at line 12921): *Verification* reads
  „invariants: design-token-contrast. An agent compares a change with the part no invariant holds”, with
  no `tests:` at all, while `tests/view/body-row-cells.test.mjs:174`, `:276`, `:321`, `:382`, `:383`, `:411`,
  `:469` and `tests/view/shared-controls.test.mjs:913` hold its sentences by lines `decision: D-509`. At the
  base, the same tests were named in the *Verification* of D-39 („the number of a value of the body row
  below its threshold … in `danger`; the frame of the temperature cell in `warming-frame` …”), D-40 („the
  zones of the scale of temperature … and its marker …”) and D-44 („the health cell drawn as a button of
  the kind of a cell of the body row …”); after the move no *Verification* names them.
- D-512 („Which role do the icons of the drawing of the game map take?”): *Verification* is examples only,
  while `tests/view/world-area.test.mjs:750` holds its sentence; at the base D-40 named that test („the icons
  of the drawing of the map and the icon flying to the mage in `text-strong`, through the real
  stylesheet”).
- D-133 (`foundations/decisions.md:6183-6188`): „For the track and the fill of the bars, an agent compares a
  change with the part no invariant and no test holds” — but `tests/view/run-header.test.mjs:626` and `:678`
  quote exactly that new sentence; at the base D-40 named the test („the bar of a requirement … with its
  track in `highlight` and, while the requirement is not met, its fill in `text`”).
- D-365: its new sentence „The icon on its plaque stands in `text-strong` …” is held by no test line, and its
  *Verification* names no test of it, while `tests/view/scene.test.mjs:1010-1014` asserts exactly that
  colour. Slice 23 removed the line `decision: D-40 "The badge over the mage's head … so does the icon flying
  to the mage"` from that test (`scene.test.mjs:987` at the base) and put nothing in its place (its report:
  „Nothing new was added there”); the D-365 quote it tried did not begin a sentence, but the moved sentence
  does („The icon on its plaque stands in `text-strong`, …”).

What is wrong: task item 7 requires both that the lines `decision:` quoting a moved sentence quote it in its
new place and that „*Verification* każdej zmienionej decyzji nazywa testy jej zdań”. Item 6 also sends the
tests of *Verification* with each moved sentence. Here the tests exist and run, but the foundation entries
no longer say which test holds which sentence, and D-133's text now states the opposite of the truth (that
no test holds the part). A later change to the body row, the drawing of the map or the flying icon is
reviewed against examples only, and its author does not learn from the decision which test to keep.

Evidence: the D-509, D-512, D-133 and D-365 entries as quoted above; `git show 27e72a9e:foundations/decisions.md`
D-39/D-40/D-44 *Verification*; `tests/view/scene.test.mjs:984-1014` at head.

Slice: Slices 1 (`ef4be9f1`, D-509) and 3 (`b1d7af23`, D-133, D-365, D-512), following the plan's
instruction „where a test of a later slice will hold a sentence, its *Verification* carries a pair of
examples for now” — no later slice was given the step of naming the tests once Slices 12–25 moved the
lines, so it is also a gap of the plan; the removed line is Slice 23 (`115cbb2a`).
Contradiction: no

### I2 — Nine login-card tests now claim to hold D-402's reset of „Zacznij od zera”

Place: `tests/view/account-screen.test.mjs:657`, `:705`, `:896`, `:1318`, `:1671`, `:6539`, `:6610`,
`:6741`, `:6863` — each a new line
`// decision: D-402 "After the confirmation the page sends no save of its own and sends POST /api/saved-game-reset, … with the control disabled and „Wyloguj” not pressable"`.

What is wrong: the tests are those of the login, registration, password-request, „Ustaw nowe hasło” and
„Wyślij ponownie” forms; none of them confirms a reset, sends `POST /api/saved-game-reset` or touches
„Zacznij od zera”. The old D-44 quotation had to run through the clause „„Zacznij od zera” while its reset
waits … among them” only because a quotation must start a sentence and the test needed the clause on the
form's fields further on; the new D-44 sentence no longer carries that clause, so nothing forced a D-402
line. The executor added the lines on purpose (slice 12 report, „D-402 lines added (not named in the
plan)”). A line `decision:` is the record of which sentence a test protects: these lines tell every later
reader that the login card's tests protect D-402's reset, and a later change of that D-402 sentence will
flag nine login tests that assert nothing about it — for D-402 these are tests that assert nothing.

Evidence: the lines above and the bodies of the tests under them (e.g. `account-screen.test.mjs:653-700`,
„a sent login waits with the whole card locked …”); `previous-save.test.mjs:1040` already holds D-402 for the
test that does exercise the reset.

Slice: 12 (`cd394caa`).
Contradiction: no

### I3 — The table `## Roles` misses receiving decisions in rows the split touches

Place: `guidelines/styleguide-browser-view.md:18` (`highlight`: „D-40 · D-500 · D-320 · D-133 · D-513 ·
D-509”), `:29` (`text-secondary`: „D-40 · D-42 · D-276 · D-277”), `:17` (`panel`: „D-40 · D-320 · D-365 · D-322 ·
D-513”).

What is wrong: task item 8 requires that in a row the split touches, *Decision* names after the carrying
decision „decyzje miejsc, do których przeszły zdania o tej roli, tak żeby autor decyzji miejsca znalazł
wiersz po jej identyfikatorze”. The sentences moved by the split name these roles in decisions the rows do
not list:
- D-331 now says „… the fill of the bar of the solved maps of a region, on a track in `highlight`” — the
  `highlight` row lacks D-331 (the base row named that track in its Meaning);
- D-447 now says „… the dot in `text-secondary` at the camp” — the `text-secondary` row lacks D-447 (and was
  not touched at all, though the moved sentence names the role);
- D-509 now says the zones and the frame keep „at least 3:1 against `panel`” — the `panel` row lacks D-509.
The author of a later change to D-331, D-447 or D-509, looking for the rows by identifier as the rule „Each
role in its meaning” tells them to, does not find these rows, and the table drifts from the decisions.
Slice 6's report says its executor did not read the receiving decisions („The mapping of moved sentences to
receiving decisions … rests on the orchestrator's notes and the commit messages … This is the main gap”).

Evidence: the rows above; D-331 (`foundations/decisions.md`, its new sentence after the paragraph on the
strip), D-447 (`:5027` area, the moved sentence), D-509 first paragraph.

Slice: 6 (`3fd31ba2`).
Contradiction: no

### I4 — The styleguide's general rules still attribute moved sentences to D-39, D-40 and D-44, and their *Decision* fields lack the receiving decisions

Places in `guidelines/styleguide-browser-view.md` at head:
- `:306` „States of shared controls”, *Decision*: no D-507, D-509 or D-514, while its text states the
  destructive list (`:384-389`: „Są nim „Zakończ”, „Usuń”, … „Zacznij od zera” (D-44, D-402) … „Odrzuć” …
  (D-173, D-44). „Restart” nim nie jest: to zwykły przycisk (D-44, D-311)”) and the waiting texts (`:344`:
  „zmienia napis na „Wciąganie…” (D-44, D-401)”). The list is D-507's and the texts D-514's now; D-44 says
  neither.
- `:1190` „A line at a text takes the colour of that text”, *Decision* „D-279 · D-39 · D-40 · D-274 · D-499 ·
  D-149”, and its text: `:1207-1209` the state bar of a rule „(D-39)” — now D-510; `:1209-1212` the lines of a
  bracket „(D-40)” — now D-511; `:1215-1218` the frame of the circle of a map in `positive` „(D-499, D-39,
  D-149)” — now D-331.
- `:97` „Every background with its text”: the track of the bar of practice of a tree „(D-40, D-199)” — now
  D-513.
- „Contrast of every pair”: `:240-241` the green frame of the card on Siedziba „(D-39, D-42)” — now D-447;
  `:248` the 2:1 track „(D-42, D-40)” — now D-513; `:281-284` the zones of the scale and the frame of the
  temperature cell „(D-39, D-40, D-42)” — now D-509; `:285-286` `scale-marker` „(D-40, D-42)” — now D-509.
- `:763` „The kitchen-sink page”: the form „Nie pamiętam hasła” with the answer „(D-44)” — now D-45 and D-222.

What is wrong: the change moved these sentences out of D-39, D-40 and D-44 but left the one file every slice
of `browser-view` reads saying that those decisions hold them, and left the *Decision* fields of the rules
that restate them without the decisions that now hold them. The change method (`task-cycle/change/SKILL.md`,
section 1) requires the other places that state what changed to follow it, and task item 9 sets the same
goal for references („wskazują nowe miejsce”). Consequence: an author adding a destructive button changes
D-507 and, searching the styleguide by „D-507”, never finds the list at `:384-389`, which then drifts; a
reader following „(D-44)” for „Wciąganie…” or the destructive list finds nothing in D-44. This is no trim of
the general part (task *Out of scope*): only references and *Decision* fields change.

Evidence: the lines quoted; the receiving decisions D-507, D-509, D-510, D-511, D-513, D-514, D-331, D-447,
D-45, D-222 at head.

Slice: spans Slices 1–5 (`ef4be9f1` … `26e18f7d`, which moved the sentences) and 6 (`3fd31ba2`, the
styleguide's general part); a gap of the plan, which gave no slice the decision references of the general
rules.
Contradiction: no

## Minor (all within the task)

- M1 — `foundations/decisions.md`, D-39 *Rejected* („as the bar of the practice of a tree — one sentence of
  D-513”; „as the bar of a requirement in the header — one sentence of D-133”) and D-40 *Rejected* („as the
  track of the bar of practice of a tree — a sentence of D-513”): at the base these read „one sentence of
  D-40” and „a sentence of this decision”. After „—” the decisions give the cost of the rejected way; read so,
  the cost is still a sentence of D-40, which keeps the track of the bar of the button of a cell, not of
  D-513 or D-133, and the renumbering changes what the rejected way would have cost. The other reading (the
  number names where the compared bar is described) is possible, so this stays Minor; whoever fixes I1–I4
  should settle it. Slices 3 (`b1d7af23`) and 4 (`75020707`).
- M2 — D-40 *Rationale* (`foundations/decisions.md`, D-40): „Accepted with it: a role of the kind text stands
  in a part of a drawing, as it does in the fill of that bar.” is circular — at the base the acceptance was
  for the light core of the marker of the scale („as it does in the bar of nature energy”), which moved to
  D-509, whose *Rationale* now keeps only „the marker is a little wider than a bare line” and no longer
  accepts a text role in the marker's core though D-509 narrows D-40 for it. The same D-40 paragraph still
  speaks of „the blue and the red” falling below 3:1, colours of the scale (D-509), not of the fills of the
  bar it describes. Slice 1 (`ef4be9f1`).
- M3 — Lines `decision:` that quote more than their test holds: `tests/view/menu-bar.test.mjs:472` quotes
  D-514's sentence of the four forms in a test of „Wyślij ponownie” alone; `tests/view/account-screen.test.mjs:1315`
  the same in the „Wyślij ponownie” test; `tests/view/previous-save.test.mjs:1041` and
  `tests/view/program-list.test.mjs:217` quote D-44's „and the fields of the form whose button waits are
  disabled” in tests of the reset and of the pull, which have no form. The base lines over-quoted too (the
  quotation had to start the sentence); now each could stop earlier. Slices 12, 20, 25.
- M4 — D-514 *Verification*: „An agent compares a change with the part no test holds yet”, while its `tests:`
  names the tests and `tests/view/account-screen.test.mjs` holds its sentences. Slice 5 (`26e18f7d`).
- M5 — Stale references in comments: `tests/view/scene.test.mjs:1013` (assertion message „no text stands
  beside it: text-strong (D-40, D-43)”) and `tests/view/world-area.test.mjs:746` („(D-40, D-43)”) cite D-40
  for what D-365 and D-512 now say; `src/browser/knowledge-screen.css:62` and `:86` cite „styleguide rule "The
  screen Wiedza"” for the 12em column and the breaking of lines, rules Slice 11 removed for length (slice 16
  named them as questions and left them). Slices 16, 23.
- M6 — Reasons the sources do not give, written into the binding list of the finished screen Siedziba
  (Slice 7, `19b48dca`; its report lists them): e.g. `guidelines/styleguide-browser-view.md:1488` („Powód:
  gracz czyta aktualny czas.” for a 300 px block), `:1489`, `:1494` („liczba w rogu jest obrazkiem”), `:1495`,
  `:1496`, `:1499`. The template lets the cycle write such a rule only for the human to accept at the merge
  („Writing the file”, WAY-172); unless the request names them for acceptance, they read as sourced reasons.
  Slices 9 and 11 derived theirs from cited decisions (their reports), which I found sound in the sample I
  compared.
- M7 — `guidelines/styleguide-browser-view.md:1596-1603` „The screen Wiedza” has no list and no sentence that
  it has none, while „The screen Programy” (`:1594`) says so; a reader cannot tell a section with no rules
  from one whose list was lost. Slice 11 (`039d2650`).
- M8 — `tests/view/headquarters-screen.test.mjs:2211`: the new line `decision: D-246 "After being away … with
  „Odbierz” in `positive` where practice waits"` repeats the start of the existing line `:2212`, which quotes
  the same sentence further. Slice 14.

## Questions of the handoff, judged

1. To do items 1–11, rows 1–2 of *Settlements to record*, *Questions carried to cycle*, acceptance, *Out of
   scope*: met except as I1–I4 say. Row 1: D-507 holds the whole list of ten buttons, with D-44's reasons and
   rejected ways on them, and the rejected criterion in *Rejected*. Row 2: D-508 states the criterion with its
   second sentence (assignment of values is an application); way c of the row is left out of *Rejected*
   with the reason that it is a way of the process (foundation-entries report), which I accept. Source
   fidelity: no moved reason or rejected way was lost (every one I traced stands in its receiving decision or
   already stood there — e.g. D-320 already held „the bar in `text-strong` — it does not tell from the
   icon”, D-133 „the fill always green”, D-222 „the form gone after sending”); for invented reasons see M6.
2. Moved sentences: binding sense kept; `narrows` named in D-509, D-510, D-511, D-512, D-513, D-133, D-320,
   D-322, D-331, D-365, D-447 and not named in D-222, D-45, D-514, D-502, D-503, D-217 (nothing collides),
   as item 6 gives; D-513 and D-509, D-511, D-514 carry *Rejected* `unknown`, and the base gave no rejected way
   for their places. The invariant's *Derives from* adds D-509, D-331, D-320, D-133, D-322, D-513, and each
   names `design-token-contrast` in `invariants:`.
3. „Odbierz” (`tests/view/headquarters-screen.test.mjs:2209-2212`): the test keeps D-44's sentence of the
   kind (the look of the button in `positive`) and gains D-246 („with „Odbierz” in `positive`”); D-246's
   *Verification* takes the test. That is what item 6 and the plan ask (the test goes where its sentence is;
   the look of the kind stays in D-44). Only the duplicate line is a defect (M8).
4. `## Roles`: see I3.
5. „Sections of screens”, screen sections, kept headings, D-466's rule (`:1565`), shared rules moved, three
   shared parts as general rules: met. The 64 rules removed for length are all of the parts item 3 allows;
   all 64 stand with reasons in `a file of the project's notes outside the repository`
   (64 entries, 64 „Powód:”) and are referred to, by number and name, by four „DO TURY 1 ZADANIA N” points in
   `a file of the project's notes outside the repository` (lines 291–294), which
   defer the sorting to the refiner — a superset of what item 3 asks, so nothing is lost. I sampled the
   finished screens' lists against `8a38c9fc` (Siedziba, Postać, Mapy) and found no rule dropped, only
   wording shortened.
6. D-38: „ten required rules”; binding sentence, *Rationale* and *Rejected* unchanged.
7. No product code changed: every `src/browser/` file is code-identical with comments stripped (12 of 12);
   every changed line of `tests/` is a `//` comment (191 of 191); both copies of `loop2-scene-art` are
   byte-identical.
8. Checks: below.

## Declined to judge

- The request description's list of every removed rule by name (task item 3): the request is not among the
  commits of the range; the orchestrator writes it.
- The margin of 140 tokens under the limit of 120 000: it binds tasks 4–7, not this change; the request
  should say it (slice 11 retry report, „Concerns”).

## Checks run

- `python -B .the-way/elements/common/foundation_check.py` (worktree root) — exit 0, „0 errors”.
- `python -B .the-way/instruction-files/check_instructions.py` (worktree root, as `installation/README.md`
  gives it) — exit 0, „0 error, 0 warn, 136 info”. No warning, so no finding.
- Size of the five guideline files, characters ÷ 2,5 (`python -B -c …`): styleguide 58 062,4; testing
  41 702,8; coding 6 948,0; coding-browser-module 11 658,8; coding-browser-api-client 1 488,0 — total
  **119 860** ≤ 120 000. Passes. (The handoff's „~84 000 tokens” for the styleguide does not match this count.)
- `python -B .the-way/task-cycle/change_file_sizes.py 27e72a9e f33157f7` — exit 0; the largest growth is
  `foundations/decisions.md` +154 lines and `tests/view/account-screen.test.mjs` +20 comment lines; the
  styleguide −1456.
- Comment-only check of `src/browser/`: a script in my working copies compared each changed file at base and
  head with `/* */` and `//` comments and whitespace stripped — exit 0, 12 files, 0 differing.
- Comment-only check of `tests/`: `git diff -U0 27e72a9e f33157f7 -- tests`, each changed line matched against
  `^[+-]\s*//` — 191 changed lines, 0 other.
- `Get-FileHash` of both `loop2-scene-art/SKILL.md` copies — equal.
- `decision_index.py --sections`, then `--section "Look of the browser view: …" --part browser-view --part
  agent-workflow --part product-foundation` and 39 `--decision` — exit 0, 54 listed in full, 305 by heading.
- Not run: the test of the size invariant in worktrees of base and head — the change adds no code (above),
  and the size rules skip comments (`tests/quality/eslint-size-rules.mjs:61`, `skipComments: true`), so it
  cannot move a function or file over a threshold; `npm test` and every full gate — held back by the launch
  message. No CI run is in this review; nothing but the cycle runs the tests before the merge.
- No command ran longer than a minute.

## Reach beyond the dispatch

- `a file of the project's notes outside the repository` lines 291–294 and a count
  of entries in `a file of the project's notes outside the repository` — to check
  task item 3's points (the handoff names both).
- `git show 8a38c9fc:guidelines/styleguide-browser-view.md` lines 1509–1652 — to compare the finished
  screens' lists before Slice 11's shortening.
- `tests/view/scene.test.mjs:980-1019` — whether the test whose line was removed asserts the colour.
- `tests/quality/eslint-size-rules.mjs` — the size rules' treatment of comments.

## Working copies

- `.runs\review-whole\` — outputs of the
  checks, the diffs, the base decision log and styleguide, the styleguide at `8a38c9fc`, the decision index,
  the comment-stripping script. Removed whole after this report was written; no worktree was made.

## Unread material

- Decisions of the index read whole: 13 of the 54 listed in full — D-39, D-40, D-44, D-507, D-508, D-509,
  D-510, D-511, D-512, D-513, D-514, D-133, D-320 (D-320 to the end of its *Rejected*). Read in the parts the
  diff changed, with their binding sentences: D-38, D-45, D-157, D-173, D-217, D-222 (from its *Rationale* to
  the end), D-246, D-271, D-279, D-311, D-322, D-329, D-331, D-365, D-447, D-502, D-503. Not read whole and
  bearing on the change: D-337, D-288, D-280, D-466, D-402 (only the sentence the tests quote), D-450,
  D-482, D-199.
- The index's part „Listed in full” (`index.md` lines 6–481): read only its first entries; the binding
  sentences of the changed decisions I read from the diff and the log. Its part „Listed by heading alone”:
  read whole.
- `guidelines/styleguide-browser-view.md`: read whole. `guidelines/testing.md`: lines 1–160 only (header,
  levels, the rules up to „Trust boundaries”, „Changing an existing test” among them). `guidelines/coding.md`,
  `guidelines/coding-browser-module.md`, `guidelines/coding-browser-api-client.md`: not read — the change
  holds no code (above), so their rules reach only comments.
- `foundations/part_map.md` and the glossaries: not read. The invariant `design-token-contrast`: read whole;
  no other invariant read.
- Executors' reports: read whole — slice 6, 7, 12, 23; in part — foundation entries (D-508 *Rejected*),
  slice 9 (to its checks), slice 11 retry (to „Rules for the project's notes” and its headings); found by
  search only — slices 16 and 19 (their kept citations). Not read: slices 1–5, 6b, 8, 10, 13–15, 17, 18,
  20–22, 24, 25, slice 11 first report, the plan's `plan-size.md`.
- `.the-way/product-guidelines/styleguide/template.md`: read whole. `.the-way/elements/decisions/template.md`
  and `.the-way/task-cycle/change/SKILL.md`: not read; I rely on the task's quotations of them.

## Searches not found or unclear

- Whether „— one sentence of D-40” in D-39's and D-40's *Rejected* at the base names the cost of the rejected
  way or where the compared bar is described: unclear (M1).
- Six items of the old text of the map run that the Slice 11 retry could not place (its report, „Rules
  dropped because …”): „„Koniec przejścia” … before „Restart”” (`foundations/decisions.md:12808`), „only the
  middle part of the window scrolls” (`:11926` area) and the run of the wolf („300 ms”) found in decisions;
  „the mage turns toward the wolf and stays turned” and „a change of target on the way turns the mage from
  where it is” not found by search. Both read as description of what is seen, which item 3 lets drop.
- The handoff's figure „~84 000 tokens” for the styleguide: not reproduced (58 062 by characters ÷ 2,5).
