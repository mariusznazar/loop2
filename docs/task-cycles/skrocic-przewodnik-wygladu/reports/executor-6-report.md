# Report — executor of slice 6

**Status:** done

## Files and commit

- `guidelines/styleguide-browser-view.md`: +58 / -133.
- Commit `61261b2b45cdd531774a51793e8c54cd9ac6174a` (base `fa53b438`), no push.
- `reports/removed-sentences.md` (outside git): section „Slice 6” appended, 54 entries.

Length in Unicode characters, line end counted as one:

| | before | after |
|---|---|---|
| whole file | 156 602 | 150 094 |
| general rules | 106 977 | 100 469 |

## Checks

- `python -B .the-way/elements/common/foundation_check.py` — exit 0 (0 errors).
- `python -B .the-way/instruction-files/check_instructions.py` — exit 0 (0 error, 0 warn, 157 info).
- `python .runs/heavy/heavy.py -- npm test -- tests/quality/test_guideline_tables.py` — background, about 19 GB free, exit 0, 2 tests OK.
- `git diff -U0 HEAD -- guidelines/styleguide-browser-view.md` read before the commit; `git diff -U0 fa53b438 HEAD` shows no `### ` line added, removed or changed. All hunks lie in this slice's rules.
- The checks ran on the content that was committed.
- Not run: the full gate (handoff forbids it).

## Own-work check

Requirement most likely unmet: a removed sentence's place covers at least the same cases. Check: each place read as text — the binding paragraphs of the decisions, the other rules, and the bodies of the drawings tests named (map and streak, maps list, outfit and weapon choices, outfit list, background rows and hours, the five failure cases, two variants, licence link). `tests/view/run-controls-look.test.mjs` (item badge) and `tests/browser/screen-layout.test.mjs` were read by the test name, and the latter also in part. It remains a judgement; no test holds it.

## Walk

The slice alters no behaviour a user sees: it changes guideline prose only; the handoff says to walk nothing.

## Choices (way rejected, cost if wrong)

- *Good* and *Bad* lines left unchanged. Rejected: setting covered ones to `none`, which the template reads as „the rule gives no such use”. Cost: a few hundred characters.
- „Sections of screens” unchanged: its sentences stand in no place the criteria accept (the template is none; D-38 only adopts it).
- „The kitchen-sink page”: the list of kinds, variants and samples the page shows kept, since D-45 („every shared control in each of its states”) does not name them. Only what D-45, D-269, D-514, D-40, D-44, the heading rule or a test states went.
- „Everything is done by touch”: the bullet on a link inside a sentence and a link standing by itself, and the bullet on controls whose rule stands in a screen's stylesheet, kept whole although D-396 covers most of them: comments in `src/browser/maps-screen.css` (about line 817), `src/browser/run-screen.css` (about line 279) and `src/browser/headquarters.css` (about line 465) lean on the rule for them. Cost: some 600 characters that could go.
- Drawings page: „dwa wybory obu postaci, za którymi idą ich wiersze” kept (the test checks one character only); the values of the choices went to the tests. „a ikon na stronie nie ma” rewritten as „ani żadnych ikon” in the paragraph on what the page does not show, and „pozostałe rysunki sceny” as „rysunki sceny poza tłami”, since the bullet „pozostałe” referred to is gone.
- „Two layouts”: the first paragraph became one sentence that keeps `innerWidth` and `clientWidth`, pointing at D-396.
- „Nothing scrolls”: the third exception now reads „Poza wyjątkami z D-396 jest jeden”.

## Reaches beyond the dispatch

- `foundations/decisions.md`, binding paragraphs of D-40 (step and window on `panel` framed in `accent`), D-514 (label while waiting), D-281 and D-323 (read, used for nothing).
- Tests, for places: `tests/view/drawings-page.test.mjs`, `drawings-list.test.mjs`, `drawings-unit.test.mjs`, `run-controls-look.test.mjs` (name), `tests/browser/screen-layout.test.mjs`, test names in `tests/view/` and `tests/invariants/`.
- Comments in `src/browser/*.css` naming these rules, to see which sentences they lean on.
- `.claude/skills/loop2-play/SKILL.md`, section „Check the phone layout”, to see what the measure rules point at.

## Working copies

`.runs/executor-6/` in the worktree held two edit scripts, the script that wrote the list and the outputs of the checks; removed. No worktree or clone made.

## Other places that state what changed

Searched: the names of the eight rules and distinctive phrases of removed sentences (`jedno zdanie po polsku`, `Usterkę układu telefonu`, `Żadna czynność nie ma za jedyną`, `Źródła strony stoją`, `trzeciego układu`, `nie wąskim komputerem`, `Żaden napis nie wychodzi`, `przesuwanie i usuwanie stoją`, `zielony test nie zastępuje`, `1074`) over `src/`, `tests/`, `scripts/`, `foundations/`, `.claude/skills/`, `.agents/skills/`. Found: comments in stylesheets and tests that name the rules by heading (kept headings, and the sentences they lean on stay); no source that quotes a removed sentence. Changed: none. No code taken over.

## Unread material

The decisions of the *Read* list were read in their binding paragraphs (before the first field), D-04 whole; their fields and *Rationale* were not read. Everything else of the list was read.

## Searches not found or unclear

none

## Observation

The guideline's third exception to side scrolling (the drawings page, D-600) stands in neither D-396 nor D-600 as a binding sentence, while D-396 says nothing in the phone layout scrolls to the side save two cases. Not changed by this slice; no judgement whether D-396 reaches the drawings page.
