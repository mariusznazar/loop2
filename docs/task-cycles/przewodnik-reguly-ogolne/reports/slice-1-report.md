# Slice 1 report — the body row's sentences leave D-39, D-40 and D-44

**Status:** done with concerns (concerns listed under "Choices" and "Problems")

**Commit:** `ef4be9f1` on `task/przewodnik-reguly-ogolne` (base `87f0cb48`).

**Files changed:** `foundations/decisions.md` (+30 / -13 approx.: D-39, D-40, D-44 edited, D-509 added at the end of the section "Screen of a map run and the end-of-run window", after D-450), `foundations/invariants.md` (+1 / -1: `design-token-contrast`, *Derives from* gains D-509). No file outside `foundations/`.

## Entries (marked `the cycle's`, one sentence each in English and Polish)

- **D-509** — marked `the cycle's` (no row carries it whole; it is the new decision of the body row that the plan's Goal names). Written by following `.the-way/elements/decisions/skill/SKILL.md` as a file.
  - EN: the body row of a map run gives the scale of temperature its zones and marker in `chill-zone`, `safe-zone` and `scale-marker`, the number below a threshold and the zone of overheating `danger`, the frame of the temperature cell `warming-frame` or `chill-zone`, and its bars the fills health `positive`, satiety `satiety-fill`, nature energy `text-strong`.
  - PL: wiersz ciała ekranu wyprawy daje skali temperatury strefy i znacznik w `chill-zone`, `safe-zone` i `scale-marker`, liczbie poniżej progu i strefie przegrzania `danger`, ramce komórki temperatury `warming-frame` albo `chill-zone`, a paskom wypełnienia: zdrowie `positive`, sytość `satiety-fill`, energia natury `text-strong`.
  - *Relations:* derives from D-337 · derives from D-44 · narrows D-39 · narrows D-40. (The link `derives from D-44` is mine: D-509 names the kind of the button, D-44. A link does not make the entry more `the cycle's`.)
  - Heading: „How does the body row of a map run apply the roles of the browser view?”
  - Binding sentences: three paragraphs (scale + `danger`; frame; kind of the cells + assignment of fills), about 330 words in all.
  - *Rejected:* `unknown` (no ways moved with the sentences: the *Rejected* of D-39 and D-40 hold none about the frame, the scale or the assignment, so nothing moved).
  - **Pair of examples added by me, word for word, for the description to quote under the entry** (kept for now, because the tests that will hold D-509's sentences are repaired by Slice 15 and Slice 13; the return step removes the part a test holds). The *Verification* reads `invariants: design-token-contrast. An agent compares a change with the part no invariant holds:` and no `tests:` clause yet, since no line `decision:` names D-509 yet:
    - complies: „the frame of the temperature cell in `warming-frame` by a fire and in `chill-zone` away from it on a map that cools the body, whatever the colour of the text inside it; the number of satiety below 30 in `danger`; the scale with its chill zone in `chill-zone`, its safe zone in `safe-zone`, its zone of overheating in `danger` and its marker with dark sides in `scale-marker` and a light core in `text-strong`; the bar of health filled in `positive`, that of satiety in `satiety-fill` and that of nature energy in `text-strong`, each on a track in `highlight`; the health cell made with the shared button of a cell of the body row;”
    - violates: „the frame of the temperature cell taking the colour of the text inside it; the number of a value below its threshold in `warning`; the zone of overheating in `warning`; the marker of the scale dark through, with no light core; the fill of the bar of satiety in `warning` or that of health in `satiety-fill`; the health cell made as a frame or a button of the screen's own.”
    The last item of each is the pair taken over from D-44 (health cell); the rest I derived from the moved sentences.
- **D-39, D-40, D-44, `design-token-contrast`** — changed in place (not `the cycle's`; the change is the plan's, the moved sentences keep their meaning).
  - EN: D-39 keeps the fill roles of the bar of the button of a cell of the body row (`positive`, `satiety-fill`, no `warning`), D-40 keeps its track and white `text-strong` fill, D-44 keeps the kind of the button of a cell of the body row with its look; the invariant derives from D-509 too.
  - PL: D-39 zostawia role wypełnienia paska przycisku komórki wiersza ciała, D-40 jego tor i białe wypełnienie w `text-strong`, D-44 rodzaj przycisku komórki z jego wyglądem; niezmiennik wywodzi się także z D-509.

## What moved and what stayed

- D-39: the paragraph of the fill of health, `warning`, `danger` number and overheating zone, was rewritten to the plan's example sentence (names no value, no place „in the body row (D-337)”); the `danger` sentence and the frame paragraph left whole to D-509 (the reference „`chill-zone` (D-40)” dropped there, as the role's meaning now stands in the same decision). *Verification* `tests:` lost the clauses on the frame, the number and the zone, and says „the fill of the bar of the button of a cell of the body row in `positive` and in `satiety-fill`, each on a track in `highlight`”. *Rationale*: the paragraph on the bars of the body row, the overheating zone, the number and the frame moved to D-509; what stays is one sentence on why `satiety-fill` exists. *Rejected* unchanged (its two items on the bars of the body row weigh the shared track, which stays).
- D-40: the paragraph now reads „The bar of the button of a cell of the body row (D-44) has its track in `highlight`, and its fill in `text-strong` stands white, though it is no text.” followed by the kept sentence on the button under the pointer; the scale sentence left. *Verification*: the bar clause rewritten, the zones/marker clause left to D-509. *Rationale*: the sentence on the track of the bars stays (renamed to the bar of the button of a cell), with „Accepted with it: a role of the kind text stands in a part of a drawing, as it does in the fill of that bar.”; „the white of the energy takes the lightest role”, the reasons for the zones and the marker, and „the marker is a little wider than a bare line” moved to D-509. *Rejected* unchanged.
- D-44: removed „of which the cells of temperature, satiety and nature energy are built (D-337)” and „The health cell is of that kind too (D-337)”; D-509 says the cells of temperature, satiety, health and nature energy are buttons of that kind. The health-cell test clause, its `complies` and `violates` examples and its *Rationale* sentence moved to D-509; the test clause of the kind now also says „framed in `control-border` as the plain button is, through the real stylesheet”, so the sentence „Its frame stands in `control-border`…” stays held. The `complies` item „the cell of satiety made with the shared button of a cell of the body row” and the `violates` item on the cells made as a `<button>` of the screen stay: they are about the kind.
- `design-token-contrast`: *Derives from* now `D-39 · D-40 · D-41 · D-42 · D-499 · D-325 · D-509` (D-39 and D-40 stay: they still hold the 3:1 of the fills against the track and other conditions). Written by following `record-invariant` as a file; its sentence is unchanged, so no test of it changes. D-509's *Verification* names it after `invariants:`.

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 1, `30 errors`, every one a line `decision:` of a test quoting a sentence that moved or changed. No error on the limits of a decision, on D-509, on the invariant or on any other entry.
  - The nine of this slice's Goal: `tests/view/body-row-cells.test.mjs:174`, `:276`, `:277`, `:319`, `:320`, `:381`, `:382`, `:410`, `:468` (Slice 15).
  - The six of this slice's Goal: `tests/view/shared-controls.test.mjs:507`, `:561`, `:599`, `:852`, `:913`, `:1000` (Slice 13).
  - The fifteen the Foundation entries stage left: `account-screen.test.mjs:2915`, `character-screen.test.mjs:1408`, `end-question.test.mjs:259`, `end-window.test.mjs:611`, `headquarters-screen.test.mjs:1584` and `:2209`, `program-list.test.mjs:112` and `:580`, `program-panel.test.mjs:1431`, `rule-editor.test.mjs:483`, `run-header.test.mjs:208` and `:209`, `trip-plan.test.mjs:505`, `condition-window.test.mjs:757`, `rule-window.test.mjs:540`.
  - 9 + 6 + 15 = 30; each error is one of these. Run after `git add` of both files and again after the commit (same result).
- Search `git ls-files -z -- ':!.the-way' | xargs -0 rg -U -n …` for the three phrases (xargs exit 123, read the matches): see "Other places" below. In `foundations/decisions.md` the first and third phrase stand only in D-509 (first) and nowhere (third, the sentence left D-44); the second stands in D-509 and in D-337 (D-337's own sentence „The frame of the button of the temperature cell says what acts on the character…”, not a moved one).
- No test run: the slice changes no code, and the full gate is held back by the handoff.

## Own-work check (requirement most likely not met)

Requirement: item 6 of the task — „zdania, które mówią o każdym miejscu jednego rodzaju zostają” and „Żaden sens zdań wiążących nie ginie”; D-39/D-40 keep the shared-button sentences about roles of fill, not about values. Check: grep of the remaining D-39 and D-40 for the words „satiety”, „health”, „nature energy”, „temperature” in binding sentences. Result: D-39 still names satiety in „which means how much satiety the character has” (the role's meaning, which the task says stays) and the `warning` sentence; D-40 binding sentences name no value of the body row. D-39's remaining *Verification* clause and *Rationale* sentence name no value. The other check: that the moved sentences lost no word — compared by reading the diff: the frame paragraph, the `danger` sentence and the scale sentence stand word for word in D-509 (but for dropping „(D-40)” after `chill-zone`).

## Walk

The slice alters no behaviour a user sees: it edits the decision log and one invariant's *Derives from* only.

## Choices

- **Number D-509**, the next free one (D-507 and D-508 stand; no withdrawn number is higher). Not placing it elsewhere: the plan names the end of the section „Screen of a map run and the end-of-run window”, after D-450.
- **No `tests:` clause in D-509 yet**, a pair of examples instead, as the skill gives for a sentence that a later slice's test will hold; the pair was written by me and is `the cycle's` (shown above). Way rejected: a `tests:` clause naming tests whose lines `decision:` do not stand yet — it would describe checks no line finds.
- **Order of D-509's paragraphs**: scale first (it defines `chill-zone`), the frame second, so that the `chill-zone` of the frame needs no reference to D-40. Way rejected: the plan's order of the old text, which would have needed „(D-40)” in a sentence of D-509 pointing at a sentence D-509 now holds itself.
- **`derives from D-44`** added to D-509's *Relations* besides the plan's `derives from D-337`: it names D-44 for the kind of the button. If wrong: one link to drop.
- **D-39 `Rejected` not touched** though two items say „the bars of the body row” — they weigh the shared track and stay with it; cost if wrong: two words to rename in a later pass.
- **The sentence about `danger` moved whole**, including the numbers (35, „health below 35 included”) the task's example does not shorten.

## Other places that state what changed

Searched: the three phrases named in *Checks* with `\s+`, and by words alone (`warming-frame`, `chill-zone`, `satiety-fill`, `scale-marker`, `safe-zone`) in `foundations/` and `guidelines/`.
- Changed: none outside the three decisions and the invariant (in `foundations/decisions.md` the places that stated the moved sentences are the three decisions themselves; D-337 holds its own sentence on the frame and was not changed; D-42's body-row paragraph (`In the body row (D-337) each fill of a bar…`) states the thresholds and stays, as *Out of scope* gives; D-178's „(D-40)” for the white bar stays, as the task gives).
- Named, outside my *Change*:
  - `src/browser/run-screen.css:808` — a comment stating the frame of the button of the temperature cell.
  - `tests/view/body-row-cells.test.mjs:381`, `:410` (scale sentence; lines `decision:` of D-40, Slice 15), `:467`, `:468` (frame; `:468` is a line `decision:` of D-39, Slice 15), `:277` (the D-44 sentence, Slice 15), `:589`.
  - `tests/view/body-row.test.mjs:424`, `:456`, `:471`; `tests/view/body-row-otulina.test.mjs:43`, `:58`, `:73`, `:88`, `:106`, `:120`, `:137`; `tests/view/body-row-motion.test.mjs:260` — the phrase „The frame of the button of the temperature cell” in test text; not listed by the check as errors, so they are descriptions or quote D-337's sentence; not checked one by one (the plan's slices for tests decide).
  - `tests/view/shared-controls.test.mjs:507`, `:561`, `:599`, `:1000` — the phrase „cells of temperature, satiety and nature energy are built” (lines `decision:` of D-44, Slice 13).
  - `guidelines/styleguide-browser-view.md:2420` — mentions `satiety-fill`, `scale-marker` and `warming-frame` in the section of the screen of a map run; it names roles, not the moved sentences; left to the slice for the guide.
  - `foundations/invariants.md:500` (the sentence of `design-token-contrast`) says „the fills of the bars of the body row”, „the zones of the scale of temperature” — unchanged on purpose (an invariant's sentence is not part of this slice's change; the conditions still hold).
- Code taken over from code: none.

## Reach beyond the dispatch

- `.the-way/elements/common/foundation_check.py` run only; no other file read beyond the handoff's list, but I opened `.the-way/task-cycle/change/slice.md` (named by `make-change` §1 for a slice) and read task lines 54 and 53 (item 8 and the rest of item 9, outside my *Read*) to see whether the references of D-178 and the guide table touch this slice: they do not (D-178 stays; the guide's `## Roles` table is another slice's).
- Searched `guidelines/` for the role names (see above).

## Unread material

- `.the-way/elements/decisions/examples.md` and the examples it names — read the list's head only; I took the form from D-39, D-40, D-44, D-337 and D-507/D-508 of the log.
- `.the-way/elements/invariants/skill/draft.md` — not read (the entry's sentence did not change).
- The rest of `foundations/decisions.md:5127-5155`, `5156-5178`, `5194-5214`, `5230-5252`, `12384-12512`, `12734-12810`, `7778-7806` as the plan gave them: read whole by heading (D-39, D-40, D-42, D-44, D-337, D-450, D-178, D-507, D-508).
- Task *Read* ranges: lines 35-51, 52, 56, 86-112, 214-228 read whole.

## Searches not found or unclear

- none found missing. Unclear: the handoff's range for D-337 (`12384-12512`) and others differed from the file (D-337 stands at `12414-12541`); I used the headings, as the handoff allows.
- Unclear: task item 6 says D-44's health-cell *Rationale* sentence goes with the sentence; it does not say where D-44's health-cell test clause and examples go — I moved them to D-509 with the sentence (`complies`/`violates` into the pair, the test clause kept in D-44 only as the frame of the kind).

## Problems as observed

- None failing. The 30 errors of the foundation check are the announced ones.

## Working copies

None made (no worktree, clone or prepared input). Scratch scripts were written under `.runs/` of the worktree and deleted before commit; `git status` clean after the commit.
