PASS f74856a262a10b9d4a67a83a27f9df22abf5540a

# Review of slice 21 — files whose names hold #, ? or %

Range `6d7f9a52e..f74856a26`, one commit. `git rev-parse HEAD` is the head of the range.

## Findings

### Critical

none

### Important

none

### Minor

1. **The refusal of a picture with `?` in its name has no test, though it can have one on every system.**
   Place: `tests/invariants/test_application_build_drawings.py:217-225`, held against
   `scripts/drawings.mjs`, `checkPicturesOfData`, `/[#?%]/`.
   The existing test lists `#` and `%41` and says "`?` needs no case of its own: Windows gives no file
   such a name". The check reads the address in the list before it looks for a file, so a case with `?`
   needs no file, only `name_in_list`. Dropping `?` from the expression fails no test: on Linux, where
   the tests also run, such a picture would then be listed and the page would ask for a cut address.
   The task asks that a picture of any of the three names not pass; the code meets it, so this is
   coverage only. To hold the `?` branch and not the later "holds no ..." refusal, the case has to look
   for the words "the page cannot ask for". Evidence: reading of the test and of the order of the
   checks; the mutation was not run.
   The author's report is right that the plan's premise (no test names this refusal) was wrong for `#`
   and `%`, and not adding a second test for those two is right.

2. **The two new tests have no name with a valid code, such as `%41`.**
   Place: `tests/invariants/test_application_build_output.py`, `tests/invariants/test_application_build_kitchen_sink.py`,
   `invariant{mark}probe-41`. `%pr` is no code, so the case fails on the base by `URIError` and not by
   the decoding that the comment in `scripts/static-files.mjs` names. The tests still catch a return to
   addresses, and the probe below shows `%41` copied whole by the code, so nothing is wrong today.
   The comment in both tests speaks only of `#` and `?`, and not of why `%` is there.

## Against the task

- Stylesheets, fonts and icons with `#`, `?` or `%` copied whole (To do, loop2#246): met in
  `copyStaticFiles`, which both the game's build and `scripts/kitchen-sink.mjs` call. Leaving
  `scripts/kitchen-sink.mjs` unchanged is right: its own copies have two fixed names.
- A picture of such a name refused by `scripts/drawings.mjs`: met by the code before the slice; see
  Minor 1 for its test.
- The long line of the description in `test_application_build_output.py`: broken, the words unchanged.
- D-600 on the bad description of a variant: removed. D-600 does not speak of a description, and neither
  does D-601, so leaving the test without a `decision:` line is right. The finding M2 of loop2#243 names
  this place and one of `drawings-list.ts`, which is slice 22.
- No behaviour a user sees changes; no reserved choice; no operation that cannot be undone.

## Trust boundary

Crafted names were copied with the base and the head version of `copyStaticFiles`, in a root whose own
name holds `#` and `%41`. Head: each of ten names (`a#b`, `a%b`, `a%41b`, `..%2f..%2fescape`,
`..%5c..%5cescape`, `%2e%2e`, `a b`, a name with Polish letters, `a%00b`, `a%23b#%3f`) is copied whole
in all three folders, and the output holds nothing else, so an encoded path does not lead out of the
output. Base: eight of the ten fail, by ENOENT, URIError, ERR_INVALID_FILE_URL_PATH or
ERR_INVALID_ARG_VALUE. `readdir` gives names with no separator, so a joined name stays in its folder.
In `scripts/drawings.mjs`, `copyPage` still resolves the address of a variant, but
`scripts/drawing-variants.mjs` lets through only labels of letters, digits and hyphens and the kinds,
keys and parts the data know; read and confirmed.

## Invariant tests changed

`application-build-output` (one test added, docstring), `application-build-kitchen-sink` (one test added,
docstring), `application-build-drawings` (one `decision:` line removed). No assertion was weakened.

## Declined to judge

none

## Checks

- `npm test -- tests/invariants/test_application_build_output.py`: exit 0, 10 tests, 144 s.
- `npm test -- tests/invariants/test_application_build_kitchen_sink.py`: exit 0, 4 tests, 36 s.
- `npm test -- tests/invariants/test_application_build_drawings.py`: exit 0, 16 tests, 172 s.
- `npm test -- tests/png-check.test.mjs`: exit 0.
- `npm test -- tests/quality/test_quality_invariants.py` through the heavy queue: OK, 8 tests, 68 s.
- `python -B .the-way/elements/common/foundation_check.py`: 0 errors.
- `git diff --check 6d7f9a52e..HEAD`: exit 0.
- Probe of crafted names: `reports/review-slice-21-probe.mjs`, exit 0, result above. It is run from a
  directory directly under `.runs/` that also holds `old/static-files.mjs` (the base version) and
  `old/png-check.mjs`: `node .runs/<directory>/probe.mjs`.
- Not run: the two new tests against the base script; the probe shows the base failing on the same kind
  of names, which agrees with the author's red runs.
- Not checked: a file with `?` in its name really placed. Windows forbids it and no Linux with Node.js was
  at hand (Docker is not running). `join` treats it as any other character; the run of CI on Linux places
  those names.
- No check ran longer than 15 minutes.

## Reaches beyond the dispatch

- `scripts/build.mjs`, `scripts/drawing-variants.mjs`: the callers, and which addresses reach `copyPage`.
- `foundations/decisions.md` D-601: whether the description of a variant belongs to it.
- `plan.md`, lines that name D-600, and the body of loop2#243: which citations of D-600 are meant.

## Working copies

- `.runs/review-slice-21/` of the worktree (base version of the script, probe, log): removed.
- The output of each test run went for a moment to `.runs/o.txt` of the worktree, outside my directory;
  removed.

## Unread material

none

## Searches not found or unclear

none
