# Report — the return step, task trzy-bledy-ekranow

**Status:** done

The step started on the accepted head `0ce8230e` and made two commits on `task/trzy-bledy-ekranow`:

- `47a62463` test: the built page names one icon at a data address, so the browser asks the server for no `/favicon.ico`.
- `83898ff8` docs: D-327's *Verification* names the tests of the bar, and its pair of examples keeps only what a real browser alone shows. The skill `loop2-play` no longer counts a 404 for the favicon as ordinary.

| File | + | − |
|---|---|---|
| `foundations/decisions.md` | 11 | 10 |
| `tests/view/page-icon.test.mjs` (new) | 27 | 0 |
| `.claude/skills/loop2-play/SKILL.md` | 5 | 4 |
| `.agents/skills/loop2-play/SKILL.md` | 5 | 4 |

## Return step

- **Foundation compared with code:**
  - Each decision the change writes or changes was set against the code at `0ce8230e`, sentence by sentence: D-327, D-167, D-169, D-442, D-363, D-311, D-368, D-369, D-325, D-416, D-338. The decisions the task names unchanged were set against it too: D-288, D-295, D-165.
  - Every binding sentence matches the code. In D-327, D-167, D-169 and D-442 the tests named under *Verification* stand, and each holds its sentence by a `decision:` line.
  - One fix: D-327's pair of examples held parts a test now holds. That covers "„Wejdź — wybierz postać” in the heading of the card", "in the bar while the heading of „Kto idzie” or one of its characters is in the window", and "the content standing where it stood" / "the content of the screen moving". I took them out of the pair and named their tests in the clause `tests:`. That clause also gains the focus going to the heading when the bar leaves while holding it, and the bar fixed to the window in a place that stands either way.
  - Also out of the pair: "the end of the screen lying under the bar". No binding sentence of D-327 says it; it stays in the styleguide's rule "The screen Mapy".
  - "the window's watch tells" now reads "the browser reports", so the clause coins no term.
  - What stays in the pair is what only a real browser's report of the window decides: the bar at 360 px with the card at its top and „Kto idzie” below, its tap, and no bar at 1280 × 720 px with „Kto idzie” in sight.
  - The search by the names the code adds was run over `foundations`, `guidelines`, `AGENTS.md`, `src/browser/AGENTS.md`, `.claude` and `.agents`. The names: `copyProgram`, `ChooseBar`, `maps-choose`, `overLine`, `dropOnLine`, `addAndOpen`, `IntersectionObserver`, `favicon`, `rel="icon"`, `Kopiuj`, `drop-line`, `rule-drag`.
  - It found one place that states, as holding today, what the change altered: `.claude/skills/loop2-play/SKILL.md:282` and its twin `.agents/skills/loop2-play/SKILL.md:282`. Both said "a 404 for the favicon, are ordinary". Corrected in both, and the two copies stay byte-equal.
  - The other hits already match: D-167, D-169, D-442 and the styleguide's point on the bar.
  - Part map: the touched parts are `browser-view`, `simulation`, `product-foundation` and `agent-workflow`. The new files `src/browser/view/maps-choose-bar.tsx` and `tests/view/page-icon.test.mjs` fall under `src/browser/view/**` and `tests/view/**` of `browser-view`, and no part's description changes. No change.
- **Decisions:** D-327 changed (its *Verification* only, binding sentences untouched; it stays marked `the cycle's` for the pair of examples). No new decision.
  - D-327 (EN): the tests now hold the bar's standing, leaving, click, focus and place; the pair keeps only what a real browser's report of the window decides.
  - D-327 (PL): testy trzymają teraz stanie, znikanie, kliknięcie, fokus i miejsce paska; para przykładów zostaje tylko dla tego, co rozstrzyga meldunek prawdziwej przeglądarki o oknie.
  - The pair of examples as it now stands, word for word, for the description to quote:
    - complies (the bar's part): „at a page area 360 px wide with the card of Las scrolled to its top, „Wejdź — wybierz postać” in a bar at the bottom of the window, and a tap on it bringing „Kto idzie” to the top of the window; in a window of 1280 × 720 px with a part of „Kto idzie” in sight, no bar”
    - violates (the bar's part): „at a page area 360 px wide a bar standing over a character of „Kto idzie” in the window, or no bar with the card of Las scrolled to its top and „Kto idzie” below the window”
- **Invariants:** none. No rule set by the task, a decision or the human asks for one; the behaviours are held by tests that cite their decisions.
- **Environment facts:** none. The change cites no source outside the product. The bar rests on the browser's `IntersectionObserver`, whose readings were measured in Chromium in the first turn (3 px in sight: no bar; at the edge and out: the bar). The tests replace it with a stand-in, and no decision cites it.
- **Glossary terms:** none. The one term the change met against its entry was *copy* (`foundations/glossary.md`, the program a map run carries out). Its uses for the program „Kopiuj” makes were corrected in the fix, so no entry.
- **Part-map changes:** none.
- **Rows of *Settlements to record*:** all five were written by the foundation step; none was missing.
  - Row 1 → D-327, binding sentences.
  - Row 2 → D-167, binding sentences.
  - Row 3 → D-169, binding sentences.
  - Row 4 → D-327, D-363, D-311, D-368, D-369. The cycle's search added D-325, D-416 and D-338 (*Rationale* or *Rejected*).
  - Row 5 → D-442, binding sentences.
- **Choices of the cycle that bind after the merge:**
  - *The bar follows the whole section „Kto idzie”.* Already in D-327's binding sentences.
  - *The drop line takes the drag where it lies under the pointer and keeps its landing.* No entry. By question 2 of "Where it goes", it is a rule of how the code is written. A test holds the behaviour and cites D-288, and its comment says why ("the line blinking between two places with the pointer still"), so whoever restores `pointer-events: none` is stopped and told why.
  - *The page names an empty icon at a data address.* By question 3, a single text in the product's code: "with the test that holds it and, where the reason is not obvious, a comment at the value". The comment stood in `src/browser/index.html`; the test did not. This step adds `tests/view/page-icon.test.mjs`. It fails with the `<link rel="icon">` taken out (exit 1) and passes with it (exit 0).
  - *A place for the bar always at the end of the screen*, and *the heading scrolled to the top with a step of space.* Already stated in D-327's *Rationale* ("the screen ends with an empty strip as tall as the bar") and the styleguide's point on the bar. No further entry.
  - *The program „Kopiuj” makes shares its content record with the original.* Internal to the code; held by "the operations change nothing passed to them" and the invariant `simulation-inputs`. No entry.
  - *The 401 of `/api/account` left as it is.* It changes nothing; it is a finding for the request, not a choice that binds. No entry.

## Checks run

| Command | Exit | Result |
|---|---|---|
| `npm test -- tests/view/page-icon.test.mjs`, the icon link taken out of `src/browser/index.html` | 1 | 0 pass, 1 fail |
| same, restored | 0 | 1 pass |
| `npm test -- tests/view/maps-screen.test.mjs` | 0 | 56 pass |
| `npm test -- tests/quality/test_node_test_selection.py` | 0 | OK (the new test file is selected) |
| `npm test -- tests/agent_workflow/test_loop2_play_skill.py` | 0 | OK, 8 |
| `npx eslint tests/view/page-icon.test.mjs` | 0 | clean |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |

Not run: the full gate `npm test`, which the handoff forbids.

## Working copies

`.runs/author/` held the backup of `index.html` during the failing run and the logs. It is removed.

## Unread material

none — `.the-way/task-cycle/skill/return_step.md` and `.the-way/task-cycle/skill/foundation_step.md` were read whole, and D-327, D-167, D-169, D-442, D-288, D-295 and D-165 whole in this cycle.

## Searches not found or unclear

none
