FAIL 1aedc10441f641d503e97db7006fe689aabe6000

# Review of the human's decision on B2 written into D-504 and the styleguide (`review-change`, `fix.md`: the fix of a review's findings), task `mapy`

Range `104363e1..1aedc104` (one commit, `foundations/decisions.md` +6 −6, `guidelines/styleguide-browser-view.md` +1 −1); `git rev-parse HEAD` = `1aedc10441f641d503e97db7006fe689aabe6000`, as given; the tree is clean. The finding under review is B2 of the review of the whole change. The human's decision (the day advisor on behalf of Mariusz, with his authorization, 2026-12-12): „start a — układ zostaje, D-504 dostaje zdanie, że karta trzyma się okna po przewinięciu do niej”. The author's report: `reports/decision-b2-report.md`.

## B2 — fixed in D-504 and the styleguide; one place that states the old promise remains (finding 1 below)

- **D-504 says what the human decided.** Its new third binding sentence (`foundations/decisions.md:11808`): „The hold and the upper part whole in the window begin at the moment the page has scrolled the card to the top of the window: at the opening of the page the card stands in the flow of the page under the picture of the region (D-327), its upper part reaching below the lower edge of the window where it is taller than the room the window leaves under the picture, and on a page whose scroll ends before the card reaches the top of the window the card is never held, moves with the page and stands whole in the window at the end of the scroll.” That is way a: the layout stays, the card holds to the window after the page has scrolled to it.
- **D-504 says what the code does.** The stylesheet (`src/browser/maps-screen.css:539-544`: `position: sticky; top: var(--space-m); max-height: calc(100vh - 2 * var(--space-m))`, the column stretched to its row at `:306-308`) does exactly that, and the fixer's measurement (`reports/fix-whole-b2-measure.txt`: card top 298 px, „Wejdź jako Ala →” 667–719 px, foot 731–786 px at the opening; scroll at most 87 px against 286 px needed; whole card at 211–720 px at the end) agrees with each clause, including „never held … stands whole in the window at the end of the scroll”.
- **The weak point is named** in the *Rationale*'s „Accepted with it” („with a larger team in a window of 1280 × 720 px „Wejdź jako {imię} →” stands below the lower edge of the window until the page scrolls”) and way b stands in *Rejected* as „open as a later change”, as the human asked for the request's description.
- ***Verification*:** the `tests:` clause names what the two cases of `tests/view/send-card.test.mjs:2877` and `:2904` hold (the hold, the bound by the window's height, the card scrolling in itself, the column as tall as its row, the area of the result, its last place and its absence with no result); the new pair of examples describes the opening of Skraj lasu as it is. The quotations of D-504 in that file still stand in its binding sentences (the foundation check reports 0 errors).
- **The styleguide** (`guidelines/styleguide-browser-view.md:1458`) says the same in Polish, the weak point included; its *Bad* line and line 1000 stay true.

## Findings

### 1 — Important: D-329 still promises the card „held in the window while the page scrolls”, with no bound and no pointer to D-504

- **Where:** `foundations/decisions.md:11580` (D-329, binding): „… stands in the computer layout in the right column of the page of a map, held in the window while the page scrolls, …”, and `:11596` (its *Verification*, complies): „in a window of 1280 × 720 px the card framed in `accent` beside „Cel”, staying in the window while the page scrolls”.
- **What is wrong:** after the human's decision the card on a page whose scroll ends early — Skraj lasu and Las with a short left column, the first maps a player opens — is never held (D-504's new sentence, and the measurement above). D-329, which this change writes, still states the hold unconditionally, and its complies example describes the very state of 1280 × 720 px in which the card now moves with the page. D-504 *derives from* D-329 and records no precedence over it (contrast D-506, which says „here this decision prevails over D-439”). A reader of D-329 alone — a later review that checks a change against its complies example — meets the promise B2 was about and judges the screen against it. The author named this as its concern 1 and left it, the handoff bounding it to D-504 and the styleguide; under `fix.md` (WAY-420) a place that still states what the fix altered is a finding of the fix, graded as any other. By WAY-263 a change's entry that restates a rule without its qualification is Important.
- **Fix:** small, text alone. Either D-329's clause reads „held in the window while the page scrolls (D-504)” (D-329's binding sentences stood at 599 of 600 words; one token, so check it against the foundation check) and its complies example ends „…, staying in the window while the page scrolls, from the moment the page has scrolled it to the top of the window (D-504)”; or D-504's *Relations* gets `narrows D-329` with a clause in its new sentence that it prevails over D-329's „held in the window while the page scrolls”, as D-506 does for D-439, and D-329's example loses or bounds the clause. Either way, the human's decision then stands in every entry that states the hold.
- **Slice:** the decision's commit `1aedc104` (it left the place unchanged); the place itself comes from the plan's *Foundation entries* (D-329, agent A, `5f9e7ac0`).

Contradiction: yes — D-329 (against D-504 as the human's decision now gives it)

### 2 — Minor: two comments of the stylesheet state the hold without its bound

- `src/browser/maps-screen.css:300-305`: „a row as high as the card, where the left column is lower, leaves nothing to move in, which is where the card, never taller than the window, stands whole in it already (D-504)” — true at the end of the scroll, not at the opening, where the foot of the card lies below the window.
- `src/browser/maps-screen.css:530-533`: „The computer layout holds the card in the window while the page scrolls (D-504): it sticks a step of space under the top edge of the window … whatever the height of the left column” — no bound in time.
- A comment that cites D-504 for what D-504 now bounds sends a maintainer to the old reading. Within the task; outside this range's files (the author's concern 2, the handoff forbidding code changes), so a note for the return step or a later fix.

### 3 — Minor: the first sentence of D-504 still reads unconditionally, and one test quotes that sentence alone

`foundations/decisions.md:11808`: the first binding sentence keeps „stays held in the window while the page scrolls, whatever the height of the left column”, and only the third bounds it in time; `tests/view/send-card.test.mjs:2906` quotes the first sentence alone. Read in order the paragraph is coherent, so this is wording: a bound such as „from the moment the page has scrolled it to the top of the window” in the first sentence would let a quotation of it carry its meaning whole. Polish, within the task.

### 4 — Minor: *Rejected* of D-504 leaves out way c

The question the human answered offered three ways (`reports/fix-whole-report.md`, B2): a, b and c (a lower picture or more compact tiles). *Rejected* holds b alone; c, with its weakness („it holds for three characters and not for four”), was weighed too. The author named it as concern 3. One clause; within the task.

## Declined to judge

- The description of the request (the weak point and way b, which the human asked to name): not in this range; it is the request's.
- Whether hint 1 of the tutorial takes height in the card at the measurement (the author's concern 4): it lies over the card and takes no height by the rule „Hints of the tutorial”; not measured by me.

## Checks

| Check | Exit | Result |
|---|---|---|
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn, 128 info |
| `git diff --name-only 104363e1..HEAD` | 0 | the two files of the foundation and the styleguide alone; no code or test changed, so no test was run |
| reading the stylesheet against the new sentence, and `reports/fix-whole-b2-measure.txt` against each clause | — | they agree (above) |
| `grep` for „held in the window”, „przytrzyman” over `src/`, `guidelines/`, `foundations/decisions.md`, `.claude/skills/loop2-play/SKILL.md` | — | D-329 (finding 1), D-504, `maps-screen.css:301`, `:561`, styleguide 1000, 1407, 1458 |

Not run: the full gate, held back; a browser walk of my own (the measurement is the fixer's, made at `104363e1`, whose code this range does not change). No command ran longer than 15 minutes. I made no working copy.

## Unread material

- `foundations/decisions.md`: D-504 whole; D-329's first paragraph and its *Verification* complies line, read in this and the earlier reviews; no index written for this narrow range.
- `guidelines/styleguide-browser-view.md`: the changed paragraph (1458), lines 996–1003 and 1407; not the rest.
- `reports/decision-b2-report.md` whole; `reports/fix-whole-b2-measure.txt` whole. The screenshots: not opened.
- `.the-way/task-cycle/skill/foundation_step.md` and the decisions element's template: not read; D-504 judged against the fields other entries of the log carry and the foundation check.

## Searches not found or unclear

- Whether D-329's binding sentences take one more token under the 600-word limit: not counted by me (the fix report of the whole change gave 599 before D-506).
- How the log marks an entry `the cycle's`: D-504 carries `- **Origin:** none`; the mark lives in the reports and the request.
