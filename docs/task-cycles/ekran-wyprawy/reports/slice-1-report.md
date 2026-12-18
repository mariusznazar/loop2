Status: done with concerns

# Slice 1 report — tokens of the new parts and pairs of contrast (task ekran-wyprawy)

Base: `33778b83` (branch `task/ekran-wyprawy`). `.the-way` pinned at `389d57f1`, checked: `git -C .the-way rev-parse HEAD` = `389d57f1`, matches `git ls-files --stage -- .the-way`.

## Commits

- `0999fcd1` test: the pairs of the role `running` and of `on-accent` on `selected` in the contrast check, failing until the token file holds `running` (file: `tests/invariants/test_design_token_contrast.py`).
- `37b66995` feat: the role `running` and the 16 tokens of the map run's screen, each with its mock-up line, and the role in the kitchen-sink page (files: `src/browser/tokens.css`, `src/browser/kitchen-sink/role-samples.tsx`).

Tree clean after the commits. No push.

## Files changed

- `tests/invariants/test_design_token_contrast.py`: +18 / -5 lines. `running` added to `TEXT_ROLES` (so it is checked at 4.5:1 against `page`, `panel`, `highlight`, `rule-winning`, `rule-running`); pair `on-accent` vs `selected` at 4.5:1 added to `PAIRS`; `selected` added to `PASSING` (#808080, 5.317:1 under black); docstring updated to the sentence of `foundations/invariants.md` row 15; three new made-up cases in `FLAGGED` (`running` missing, `running` at 1:1 on `panel`, `on-accent` at 1:1 on `selected`).
- `src/browser/tokens.css`: +19 / 0 lines. `--running: #00a6f4` in the signal colours (after `--player-change`), plus a new block before the `@font-face` rules with 16 tokens (listed below).
- `src/browser/kitchen-sink/role-samples.tsx`: +1 / -1 line. Row `["running", "tekst"]` after `player-change`; comment count 33 → 34.

## Value check against the mock-up (`makiety_interfejsu/przejscie.html`, outside the repository)

Each value read from the line the plan gives; every one matches. No discrepancy found, so no value was replaced.

| Token | Value | Mock-up line and selector |
|---|---|---|
| `--running` | #00a6f4 | 13 (`--run`) |
| `--font-size-now-word` | 12px | 76 (`.nowbox .k`, font-size) |
| `--now-word-letter-spacing` | 0.08em | 76 (`.nowbox .k`, letter-spacing) |
| `--now-frame-row-gap` | 6px | 75 (`.nowbox`, gap 6px 12px) |
| `--font-size-rule-plaque` | 11px | 117 (`.tag`) |
| `--rule-plaque-padding-block` | 1px | 117 (`.tag`, padding 1px 7px) |
| `--rule-plaque-padding-inline` | 7px | 117 (`.tag`, padding 1px 7px) |
| `--radius-clock` | 6px | 55 (`.clock`) |
| `--clock-padding-inline` | 10px | 55 (`.clock`, padding 4px 10px) |
| `--joined-button-padding-inline` | 10px | 62 (`.seg button`, padding 0 10px) |
| `--body-card-padding-inline` | 10px | 84 (`.cell`, padding 8px 10px) |
| `--body-card-gap` | 5px | 84 (`.cell`, gap 5px) |
| `--radius-item-badge` | 6px | 91 (`.pslot`) |
| `--item-badge-gap` | 6px | 90–91 (`.pack`, `.pslot`, gap 6px) |
| `--item-badge-icon-size` | 16px | 92 (`.pslot img`) |
| `--font-size-scene-badge` | 12px | 72 (`.scene .bubble`) |

Each new declaration is on one line with its `Source:` comment after the `;`, in the form the styleguide rule "Every value with its source" gives (mock-up file and line, selector, meaning).

## The red run (test first)

Command: `npm test -- tests/invariants/test_design_token_contrast.py`, run after the test edit and before the token edit. Exit 1. The failing test is `test_token_file_keeps_every_pair`, with the assertion `['--running is declared 0 times, not once'] != []`. Ran 5 tests, 1 failure. The assertion is reached and fails for the expected reason.

Note: the `on-accent` vs `selected` pair already holds on the base (both tokens are declared and the ratio passes), so the red run shows only the missing `running`. The new made-up cases for `running` and `on-accent`/`selected` pass.

## Checks (each command, exit code, result)

Run from the worktree root.

- `npm test -- tests/invariants/test_design_token_contrast.py`: red exit 1 (above); after the token edit exit 0, Ran 5 tests, OK.
- `npm test -- tests/invariants/test_design_token_sources.py`: exit 0, Ran 2 tests, OK.
- `npm test -- tests/invariants/test_browser_view_token_values.py`: exit 0, Ran 4 tests, OK.
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py`: exit 0, Ran 3 tests, OK (34.2 s).
- `.runs/quality-venv/Scripts/ruff check --config ruff.toml tests/invariants/test_design_token_contrast.py`: exit 0, "All checks passed!".
- `.runs/quality-venv/Scripts/ruff format --check --config ruff.toml tests/invariants/test_design_token_contrast.py`: exit 0, "1 file already formatted".
- `npx eslint src/browser/kitchen-sink/role-samples.tsx`: exit 0, no output.
- `npx prettier --check src/browser/kitchen-sink/role-samples.tsx`: exit 0, "All matched files use Prettier code style!".
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, "0 errors".
- Extra, not in the checks list: `npm test -- tests/quality/test_quality_environment.py`: exit 0, Ran 8 tests, OK. Run only to see whether it creates the quality venv; it does not (its tests use stand-ins).

Nothing failed. Nothing was left unchecked among the listed checks. The full gate (`npm test` with no file) was not run, as the handoff asks.

## Own-work check (WAY-164)

Requirement: the tokens hold the mock-up's values, each with its source, and the contrast test holds the pairs `running` against the five backgrounds and `on-accent` against `selected` at 4.5:1.

Check: the mock-up lines were printed with `sed` and compared with each value (table above); the contrast test was seen failing first and then passing.

Gap: a wrong hex value that still passes 4.5:1 would pass both the contrast test and the sources test; the sources test checks that a `Source:` exists, not that it is true (as the styleguide rule says). I did not write a test for the mock-up value; I checked by reading the lines.

Mutations not run: removing `--running` was not run as a separate mutation; the red run above is the case with `running` absent.

## Walk and screenshot

Walk: none. The change alters no behaviour a player sees: no style reads the new tokens (Slices 5, 7, 11b, 20 and 23 read them), and the only page touched is the kitchen-sink page, which only the developer's `npm run kitchen-sink` builds.

Screenshot (`ui_check.md`): none taken. The kitchen-sink row is a developer page, so the state of the new sample row is checked only by the build test and by reading the code, not by a screenshot.

## Other places that state what changed

Searched with `git ls-files -z -- ':!.the-way' | xargs -0 rg -n` for `player-change`, `rule-running`, `33 roles`, `34 roles`, and read the hits.

- Changed by me: `tests/invariants/test_design_token_contrast.py` (docstring and pairs), `src/browser/kitchen-sink/role-samples.tsx` (row and count), `src/browser/tokens.css`.
- Already consistent, written by the foundation step, not changed by me: `foundations/invariants.md:500` (row 15, names `running` and `on-accent` on `selected`); `foundations/decisions.md:12329` (names `running` as a text role).
- Named, not changed (outside my *Change*):
  - `guidelines/styleguide-browser-view.md`, table "Roles" (lines 14–48): there is no row for `running`. The styleguide's own rule "Each role in its meaning" says a new role is a new decision accepted before the code that uses it. The kitchen-sink row and the tokens therefore use a role the styleguide does not yet define. Needs a decision by the orchestrator (see questions).
  - `tests/invariants/test_browser_view_token_values.py`, `ROLE_NAMES` (lines 300–322): a partial list of role names copied from the styleguide table; it lacks `running` and also other roles (`accent`, `on-accent`, `rule-winning`, …), so it is not exhaustive. Not changed; it is not in my *Change*.
- `Other places that state what changed` for a repeat of code: none (no code was taken over).

## Questions and concerns (for the orchestrator)

1. The role `running` has no row in the styleguide's table Roles, and the styleguide rule "Each role in its meaning" requires a decision for a new role before the code that uses it. My change uses `running` in the tokens, the contrast test and the kitchen-sink page without that row. Recommendation: a follow-up step adds the row (with its decision, which the foundation step should have recorded), or the orchestrator says the row is out of this slice. Cost if left: the kitchen-sink page and the tokens name a role no style reads yet; a reviewer of the styleguide finds the gap.
2. Placement: `running` is placed after `player-change` in the kitchen-sink role order and in the token file's signal colours. The table's order for `running` is not defined anywhere; this is my choice.
3. The quality venv: the handoff expects `.runs/quality-venv/Scripts/ruff`, but the focused test runs do not create the venv (`tests/quality/test_quality_environment.py` runs against stand-ins). I created it with the documented commands: `python -m venv --clear .runs/quality-venv` and `.runs/quality-venv/Scripts/python.exe -m pip install --require-hashes -r requirements-quality.txt`, log in `.runs/slice-1/venv.log`. Pip exit 0. The orchestrator may want the cycle to create it in the same way.

## Unread material

None of the passages named in the handoff were left unread. Read whole: `.the-way/task-cycle/change/SKILL.md`, `slice.md`, `walkthrough.md`, `ui_check.md`; `guidelines/styleguide-browser-view.md` (1659 lines, in two reads), `coding.md`, `coding-browser-module.md`, `testing.md`; `src/browser/AGENTS.md`; `src/browser/tokens.css` (whole); the test file (whole); `role-samples.tsx` (whole); `foundations/invariants.md:498-516`; `foundations/decisions.md` D-42, D-45, D-48 (5204–5224, 5263–5277, 5307–5322); the mock-up lines 10–14, 51–92, 117–118. Not read: the frozen task (the handoff's passages were used as given), `D-40` (cited by the tokens' comments, not in the handoff's list; I did not open it), and `.claude/skills/loop2-play/SKILL.md` (no walk).

## Searches not found or unclear

- The quality venv `.runs/quality-venv/Scripts/ruff` did not exist in the worktree; the focused quality test does not create it (see question 3).
- A `running` row in the styleguide's table Roles: not found (see question 1).

## Working copies

No working copy of a commit, clone or script was made. Files in `.runs/slice-1/` are the command logs (`contrast.log`, `sources.log`, `tokenvalues.log`, `kitchen.log`, `qualityenv.log`, `ruffcheck.log`, `ruffformat.log`, `eslint.log`, `prettier.log`, `foundation.log`, `venv.log`); they are evidence, not copies, and stay. The environment `.runs/quality-venv/` stays for the orchestrator's later checks. A scratch log `.runs/slice-1-red.log` was made during the red run and deleted before the other checks.
