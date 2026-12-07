# Report of the executor of Slice 17 (D-448, D-438, D-466 and the skill of the instrument)

**Status:** done

**Commit:** `36fb460f` on `task/stopnie-drabiny` (base `24adb893`).

**Files changed** (62 added, 48 removed lines in all):
- `foundations/decisions.md` — 14 lines changed (D-438, D-448, D-466).
- `.claude/skills/loop2-balance/SKILL.md` — 48 lines changed.
- `.agents/skills/loop2-balance/SKILL.md` — the same 48, byte for byte equal to the first.

## What changed

- **D-448**: the fourth paragraph ("Pustkowie is let through ...") is gone. From *Verification* the three
  places that spoke of Pustkowie are gone (two in `complies`, two in `violates`); "a second map that
  measures not harder ..." now reads "a map that measures not harder ...", since "second" meant the
  second one after Pustkowie. From *Rationale* the passage from "Pustkowie asks for „Otul” ..." to "...the
  check says nothing of Pustkowie until the exception ends." is gone; the first clause of the sentence on
  "the exception for Las that *Rejected* turns down" stays and now ends the *Rationale*. *Rejected* held no
  place of the exception. Binding sentences left: paragraphs 1 to 3, unchanged.
- **D-438**: the clause "; the one map let through by name, Pustkowie (D-448), is the cycle's answer ..."
  is gone from *Rationale*; the sentence now ends at "...would silence the check on the early maps." Binding
  sentences and *Rejected* untouched.
- **D-466**: the example in the first paragraph now reads: "so the maps of Las stand as Skraj lasu, Las,
  Las — głębiej, Las — wataha, Las — głębiej II, III, IV, Las — wyręb, Las — wyręb II, Las — matecznik, Las — jar,
  Las — jar II, Las — jar III, Las — wataha II and Las — wataha III, and Zbocze, of the region „Zbocze”,
  which Las — głębiej opens, stands in the data after Pustkowie III and before Las — matecznik." The
  *Verification* list now holds the 29 maps in the order of the data, with the names the game composes.
  The sentences that tests quote are untouched (the foundation check validates the quotations).
- **Skill (both copies)**: the sentence "Pustkowie reads `no` there and is let through ..." is replaced by
  "Every `no` there is a failure."; the list under `--map` names all 29 maps in the data's order, by identifier
  and name, with one sentence on how a rung is opened and named (D-465); "40 programs" is "42 programs"
  (the number `programs` prints: 42 lines `**P<n> ...`); the timing lines are described under the choices.

Written by following `elements/decisions/skill/SKILL.md` of the pinned the-way by hand (the stage has no skill tool): read
`read.md`, `decide_entry.md`, `template.md`, `way_of_working.md`, `rules.md`, `reaching_another_skill.md`.
All three edits are removals or edits in place of entries that exist; no entry is new, so no question for the
human arose and nothing is marked `row`, `projected` or `the cycle's` beyond the text above (the removals of
the exception are task To do 4; the new list of D-466 is the data's own order, derived from `maps.ts`
and the order test).

## Checks (command, exit code)

| Check | Result |
|---|---|
| `python -B .the-way/elements/common/foundation_check.py` (after `git add`, without `--skip-test-citations`) | exit 0, "0 errors" |
| `npm test -- tests/agent_workflow/test_loop2_balance_skill.py` | exit 0, 3 tests OK |
| search `Pustkowie\s+is\s+let\s+through` over tracked files (Grep tool, multiline; `rg` is not installed; `.runs`, `node_modules`, `dist`, `.the-way` left out) | no match |
| search `let\s+through,\s+the\s+one\s+map\s+D-448\s+names` (same) | no match |
| search `one\s+map\s+let\s+through\s+by\s+name` (same) | no match |
| `npm run --silent balance -- programs` | exit 0, 42 programs (`**P1` to `**P42`) |
| `npm run --silent balance -- check-map --overlay balance/overlays/example.json --out ...` (for the timing) | exit 0, 01:58:41 to 02:00:01 = 80 s, 19 threads |
| `cmp` of the two copies of the skill | equal |

Not run: `npm test` with no file (held back by the handoff); a full `progression` run (no check of the
slice asks for it; see the timing choice below).

## Own-work check

- Requirement most likely unmet: D-466's list "holds the order the data hold" and the skill names the rungs "by
  identifier and by the name the game composes". Check: a Node script loaded the built `MAPS` from
  `dist/browser/sim/data/maps.js`, took the 29 `name` values in order, took the list out of D-466's
  *Verification* and compared them as lists: **equal** (29 against 29). The same script checked that every one
  of the 29 identifiers stands in the skill in backticks (none missing), and that the maps of the example
  of D-466 stand in ascending index in the data (0-8, 20, 21, 25-28, with Zbocze between 13 and 20).
- Second requirement: "tests that quote a sentence still quote it": the foundation check with citations on
  passed (exit 0); the quoted sentences of D-466, D-448 and D-438 are all inside paragraphs I did not
  touch.

## Walk of the running product

The slice changes no behaviour a user sees in the running product: it edits entries of the foundation and a
skill an agent reads.

## Choices (with the way rejected and the cost if wrong)

1. **The timing lines of the skill.** Changing "40" to "42" in the line "A run of `progression` ... with the 40
   reference programs, took 8 min 44 s on 18 threads" would have left a time that belongs to another
   measurement. I replaced it with the one full run of the final data that stands in my cycle's reports: Slice
   11's report (`executor-11-report.md`, "Time of the full run"): 29 maps, 42 programs, seeds 1-500, 19
   threads, 26 min 1 s, with other tests running beside it for much of the time; the 4 min 50 s of seeds 1-100
   went with it (it was measured on a smaller game). Likewise `check-map` for the example overlay with 42
   programs: I measured it, 1 min 20 s, and the line in the check's step now says "about 1 minute 20 seconds"
   (the 56-second line stays as the earlier figure for 30 programs). Rejected: only "40" to "42" with the old
   time (false), and my own 25-minute full run (no check asks for it; the cost is a figure that is a second
   hand one). Cost if wrong: a timing sentence off by minutes; no test reads it. Both numbers are in the
   skill as measured once.
2. **The list of maps in D-466's example** keeps the form of the old sentence (Las-region maps, then Zbocze
   placed by words). Rejected: listing all 29 in the example (it is in *Verification* already) and dropping
   the Zbocze clause (it is the point of the example, a map of another region standing among the maps of
   Las). Cost if wrong: one clause to reword.
3. "a second map" became "a map" in D-448's `violates`, because the second one was the one after the exception.

## Reaches beyond the dispatch

- `.the-way/elements/decisions/template.md`, `way_of_working.md`, `rules.md`: named in the Read of the slice; read whole.
- Read for the check of the numbers: `src/browser/sim/data/maps.ts` (lines 190-310 whole, and the rows' ids
  and `opensAfter` by search) to see the names the game composes and each rung's opener; `tests/agent_workflow/test_loop2_balance_skill.py`
  whole; `.runs/task-cycles/stopnie-drabiny/reports/executor-11-report.md` by search for the time of the full run
  (the orchestrator's notes name the progression file of that slice; the time stands in the report).
- `a file of the author's private notes` and `git.md` (the user's rules for scripts and commits).

## Other places that state what changed

Searched the whole repository (the pinned `.the-way` left out) for: "let through", "exception" with Pustkowie,
"40 programs" and "40 reference programs", "30 reference", the `--map` identifiers, and the list of the maps
in order.
- Changed: the places above in `foundations/decisions.md` and in both copies of the skill (all in my *Change*).
- Found and not changed (outside my *Change* or not mine):
  - `foundations/decisions.md`, D-466 *Verification* `complies:` "a new map that Las — głębiej opens standing
    right after Zbocze, before Zbocze — grań": against the data it does not hold — Zbocze — grań is a
    map Zbocze opens, and the rungs Zbocze II and III stand after the line of Zbocze — grań, so a new map that
    Las — głębiej opens would stand after Zbocze III. The slice leaves "the rest of D-466" as it stands.
  - D-466 *Rationale*: "after a completion of the wolf pack „Dokąd” shows the rung in progress above the lair" and
    "a line of rungs that the wolf pack opened would stand after the maps the pack opens": the first is
    now untrue of the data (Las — wataha II and III stand after Las — jar's line and the lair stands before
    them); the second states what the data now do. The *Rationale* is a record that the plan leaves.
  - D-466 *Verification* of the view „Postęp” (the three rungs of Las — głębiej, then Las — matecznik and Las — jar):
    true as far as it goes, silent on Las — wyręb II and the later rungs.
  - `foundations/decisions.md` D-466 binding paragraph, sentence "The maps that one map opens stand in the order in
    which they were added, each followed at once by its line of rungs": the pack's rungs (Las — wataha II
    and III) stand at the end of the data, after the lines of Las — matecznik and Las — jar, not at once after
    Las — wataha; the sentence is true of "the last map that the map opening it already opens" reading but
    reads loosely against the data. Not changed.
  - `guidelines/testing.md` matched the search for map names only inside a sentence about saved games
    (line 176), not a list of maps.

## Unread material

none (each file named in the slice's *Read* read whole; `foundations/decisions.md` read at 6270-6399 around the
three entries, which covers D-438, D-448, D-449, D-464, D-465, D-466 and D-485 whole; `tests/sim/data.test.mjs`
read at lines 80-190 only, the order test and the region test; the rest of the file not read).

## Searches not found or unclear

- `rg` is not installed on this computer, as the handoff says: the regex checks ran with the Grep tool
  (ripgrep inside it, multiline) and `git grep`; the first gives no list of "tracked files only", so
  `.runs`, `node_modules`, `dist` and `.the-way` were left out by glob (all ignored or not the product's).
- The handoff's "lines 121 and 442" for the number of programs: the lines were 121 and 442 in the base;
  also line 440 ("all 30 reference programs") states a count; handled as choice 1.
- The first lines of Slice 11's progression file name the 29 maps; `executor-11-progression.md` itself I did not
  open, I used the report's time and the final list of names in it (line 1222 of that file, by search).

## Working copies

`.runs/executor-17/` (scripts, the output of `programs`, the table of `check-map`, logs) was removed before the end.
