# Executor report — Slice 13: the five actions have their own icons and credits

**Status:** done with concerns

**Concerns in one line:** three tests in `tests/sim/spells-data.test.mjs` fail, and they fail on the base `7a0608a7` too; they are not this slice's fault and were not touched. The look of the icons on the screens is not walked (left to Slice 16, as the plan says).

## Commit and files

Commit `8d357980` on `task/galezie-nie-liczbowe`, base `7a0608a7`. Not pushed.

| File | Added | Removed | Note |
|---|---|---|---|
| `assets/icons/crowbar.svg` | 1 | 0 | new; Delapouite; from `https://game-icons.net/1x1/delapouite/crowbar.html` |
| `assets/icons/foot-trip.svg` | 1 | 0 | new; Lorc |
| `assets/icons/anvil-impact.svg` | 1 | 0 | new; Lorc |
| `assets/icons/thrown-knife.svg` | 1 | 0 | new; Lorc |
| `assets/icons/magnet.svg` | 1 | 0 | new; Lorc |
| `src/browser/sim/data/actions.ts` | 14 | 17 | five actions point at their own icon and title; the "Its icon is borrowed from …" comments of those five removed |
| `src/browser/view/credits.ts` | 27 | 2 | five `ICON_CREDITS` entries; the two header comments list the five files as taken from their pages |
| `tests/view/icon-credits.test.mjs` | 10 | 0 | five lines in `AUTHORS`, five in `TITLES` |
| `tests/view/icons.test.mjs` | 10 | 0 | five lines in `TITLES`; `ACTION_ICONS` brought to the data's order (see Choices) |
| `tests/sim/spells-data.test.mjs` | 19 | 0 | one new test: the five actions' icon file and title |

Icon preparation: each file was downloaded from the page's `ffffff/transparent` variant into its own directory under `.runs/executor-13/`, checked (one `<path>`, one `<svg>`, no script, foreignObject, href, style, url, or any outside reference except the SVG namespace), then `fill="#fff"` changed to `fill="#f4f4f5"` and written to `assets/icons/`. No trailing newline, as `hatchet.svg`.

Foundation rows 28 and 29 were already present when I started: the five `game-icons-*-title` facts are in `foundations/environment_facts.md` (lines 480-505 and the magnet entry), and the five names are in `icon-credits` *Rests on* (`foundations/invariants.md:337`). I did not change any foundation file.

## Checks

| Check | Command | Result |
|---|---|---|
| Build | `npm run build` | exit 0 (about 7 s) |
| Focused tests | `node --test --test-concurrency=2 tests/view/icon-credits.test.mjs tests/view/icons.test.mjs tests/sim/spells-data.test.mjs` | exit 1; 67 pass; 3 fail (below) |
| Icon invariant | `python -B tests/invariants/test_icon_file_content.py` | exit 0, 2 tests OK |
| Foundation | `python -B .the-way/elements/common/foundation_check.py` | exit 0, "0 errors" |
| Formatting | `node_modules/.bin/prettier --check` on the five TS/JS files changed | exit 0 (one line fixed in the new spells test first) |

Free memory before each run: 8.39 GB before the build, 8.81 GB before the tests.

Failing tests in the focused run, all in `tests/sim/spells-data.test.mjs`:
- "the group Czary is the sixth, after Wytwarzanie, and holds the three ordinary spells"
- "the combat spells stand in Żywność i walka after Odskocz and before Ucisk, Załóż still last"
- "the seven spell trees after „Płomyk” stand last in the skills, with their thresholds and pairs"

They are about skill-tree previews (numbers such as 500 and 710 in "Rzucanie czaru" lines), not icons. Measured on the base: I compiled a copy of `7a0608a7` with `node ../../../node_modules/typescript-compiler/bin/tsc -p tsconfig.browser.json` and ran the same file with `node --test tests/sim/spells-data.test.mjs`: exit 1, the same three tests fail. So they are on the base and not this slice's fault. Not fixed here; the orchestrator decides who takes them.

Failing first (the invariant test and the new test seen failing on the base copy, with the base's source):
- `icon-credits.test.mjs` (new lines) with the five SVGs copied into the base copy: exit 1, the first failure reported as `anvil-impact.svg: the section shows no credit with its page on game-icons.net`. I read only that line from the log, not the other four, which the same check should report.
- The new spells test on the base copy: exit 1, "the five actions name their own icon file …" fails.
- Honest gap: I wrote the `icons.test.mjs` `ACTION_ICONS` change and the new spells test after the data edit, not before; they were run against the base copy only as described above.

Not run:
- `npm test` and the whole gate: not run, as the handoff forbids it.
- `tests/quality` checks: not run (queue).
- Mutation check of the new tests: not run.
- Browser run: not run; the look of the five icons is for Slice 16.

Base copy and downloads removed (see Working copies).

## Own-work check

Requirement: the five actions (Rozbierz — ognisko, Kopnij w łapę, Wielka odnowa, Rzuć, Przywołaj) show their own icon and the title its page gives; each icon has its credit; each icon is a light shape with no background.
Check: `node` read of the built data (`dist/browser/sim/data/actions.js`) listed the action icons in the order of the data: "Rozbierz — ognisko" → `crowbar` after "Zasil"; "Rzuć" → `thrown-knife` after "Uderz"; "Kopnij w łapę" → `foot-trip` after "Kopnij"; "Przywołaj" → `magnet` after "Wyczuj"; "Wielka odnowa" → `anvil-impact` after "Odnów". The icon tests (credits, titles, icons without background, credit lines in data order) pass.

## Walkthrough

The change alters what a user sees: the five actions' icons on the screens, and five lines of the credits section. Judged as the plan says: the look is walked by Slice 16, so no browser walk here. Cases I could check by reading the data and the rendered credits: the five action icons and titles, the five credit lines (name, title, author, licence, changes). No screenshot taken; `ui_check.md` not applied to a screen in this slice.

## Choices

- `ACTION_ICONS` in `tests/view/icons.test.mjs` now follows the data's order and names each icon's actions, as `credit-lines.ts` merges them. Reading the code (not run on the base): the list there was already stale before this slice — "Kopnij" alone while "Kopnij w łapę" shares `boot-kick`; "Odnów" alone while "Wielka odnowa" shared `glowing-hands`; "Wyczuj" alone while "Przywołaj" shared `radar-sweep`. My change fixes those names along with the new ones. Cost if wrong: none found on the built data.
- The five comments "Its icon is borrowed from …" in `actions.ts` removed, since they are false now. Rejected: keeping them as history — the comment rule says history stays out of code.
- `credits.ts` comments listing the icons taken from their pages: extended with the five, since they were taken from their pages, not from the repository commit.
- Commit message cites D-27, D-68, D-771, D-773, D-774, D-775; no new decision.

## Other places that state what changed

Search: `git ls-files` (without `.the-way`) searched with `rg` for "borrowed", "pożycz", "Its icon is", and each old icon title (Logging, Deadly strike, Boot kick, Radar sweep, Glowing hands icon). Found: only the five comments already removed; the remaining old titles are still in use by other actions (Zasil, Uderz, Kopnij, Wyczuj, Odnów), so they are correct. No foundation text says "borrowed". Nothing outside the *Change* needed changing.

## Reaches beyond the dispatch

- Read `.the-way/task-cycle/change/walkthrough.md` and `ui_check.md` (method requirements) and `.the-way/task-cycle/change/slice.md`.
- `foundations/environment_facts.md` and `foundations/invariants.md` read by grep for the five facts and the *Rests on* line, not whole.
- `tests/view/icons.test.mjs` lines 1-165 and 232-362 read; the rest by grep.
- `src/browser/view/credit-lines.ts` read whole (how names merge by icon).

## Unread material

- `guidelines/styleguide-browser-view.md:1-104`: not read whole; only grep of its icon lines (lines 135-155 region). The rule it gives for icons is covered by the icon tests, which pass.
- `guidelines/testing.md:284-592`: not read whole; a long table output was not opened past its first part.
- `guidelines/testing.md:197-198`: seen only as a grep line, cut to its first columns.
- `foundations/decisions.md:5320-5395` (D-27): read.
- `foundations/invariants.md:318-341`: read.
- `foundations/environment_facts.md` five facts: read by grep, the entry lines only.

## Searches not found or unclear

- Nothing I looked for was absent. Unclear: whether the handoff's Foundation rows 28 and 29 are meant to be written by this slice. They were already in place, so I changed nothing there.

## Working copies

- `.runs/executor-13/base`: git worktree of `7a0608a7`, compiled dist, used for the base checks. Removed with `git worktree remove --force .runs/executor-13/base`, then `git worktree prune`. Not in `git worktree list` now.
- `.runs/executor-13/dl-*` (five SVG download directories) and `.runs/executor-13/page-*` (five HTML page directories): removed.
- Logs in `.runs/executor-13/`: removed (their content is in this report).
- `.runs/executor-13/` is empty now.

## Defects left uncorrected

- Three spells-data tests (named above) fail on the base `7a0608a7` as well. File: `tests/sim/spells-data.test.mjs`, lines 205-ish and the skill previews they check; the cause is not verified by me.
