# Designer report — zapisy-miedzy-wersjami

Status: done
Spec: `.runs/task-cycles/zapisy-miedzy-wersjami/spec.md`

## Questions sent and answers

None sent. Where no source answers, the smallest reversible reading was taken and written in the spec:

- An element once marked as gone is not revived by a later version.
- An element of a program with a text `kind` that the check refuses becomes a gone part, also where only its number or target is unreadable; an element with no text `kind` costs its program.
- A death not yet settled in a carried run is settled as a first completion is; the task names only the completion.
- The backpack of a run closed by carrying is not cut by the bring list or the exit cap of the map.
- "Follows directly from the discovered" means only events that are themselves the discovery of a held entry (a tree, a creature, an archetype, a thing on a tile), and trees grown by a held pair.
- „Wszystko” and all five fields ticked by hand are the same thing.
- Before every reset and restore the page saves the present game; if that save fails, nothing changes. This differs from D-402 of today, by which the page sends no save, and follows the task's "Każdy reset odkłada obecną grę".

## Ways weighed

1. Shape of a gone element: a record of its own holding only the name (chosen); a new kind inside `Action` and `Condition` (lost: every table keyed by kinds fails at run time, and a running activity could hold one); the old element kept and named when shown (lost: unchecked data in the state, rows needed for ever); a mark beside a stand-in element (lost: the program holds what the player never wrote).
2. Rows and their test: a data file of rows with a register of identifiers in the tests (chosen); identifiers taken from the held saves (lost: misses what no save held); comparison through git (lost: no git in the mutation sandbox, shallow clones); a flag on a removed entry (lost: every loop over a catalogue must skip it).
3. Reader: a separate lenient reader over the exported strict checks, with the strict load as last gate (chosen); one reader with a switch (lost: weakens D-213 in the file at the trust boundary); one schema for both readings (lost: rewrites the whole checked file); shared checks moved to a third file (lost: breaks the reason of the exception in D-425).
4. Server: the marked save for restore and partial reset, the reset route kept for „Wszystko” (chosen); a swap route (lost: the server would make an older version current, against D-210); no reset route (lost: privilege check and business event); the scope in the route's body (lost: the server would read the game).

## The four checks

1. Placeholders, empty sections: none found.
2. Contradictions with itself, the task and the foundation: three found and corrected — the shared checks were first to leave `saved-game.ts`, against D-425; the slots changed during an outing were first listed as skipped though the closing reads them; the window's words for „Mapy” with „Skrzynka” spoke only of what does not fit, while the task says the whole backpack is lost. The change of D-402 (a save before the reset) is named as a change of that decision.
3. Several independent changes: no. Restore and reset need the reader, and the reader needs the shape of a gone element. The parts can be ordered in slices: gone elements with version 26; rows, register, reader and notice; reset and restore. The version is raised with the first, so the branch is not to be merged after a part of them.
4. Requirements readable two ways: the readings above, each now written in one way in the spec.

No test, build or check was run; the role forbids it. The spec rests on reading the code.

## Reaches beyond the dispatch

All reading only; nothing outside the spec, this report and `.runs/designer/` was written.

- Source files under `src/browser/sim/`, `src/browser/view/`, `src/browser/account-api.ts`, `src/server/database.ts` and `src/server/account-routes.ts`, and tests under `tests/sim/` — to see which ways are open and what each breaks.
- `git log` and `git show` of the saved-game files, the reader of previous programs and the reset — for the reasons quoted in the spec, and to confirm that no identifier left the data since version 24.
- Decisions D-204, D-252, D-425 whole or in their first part, and a text search of `foundations/`, `guidelines/` and the deploy skill for the pull, the reset and the mark — to name every entry the change touches.

**Unread material:** none of what the handoff names. Of the entries added by the search (D-44, D-109, D-167, D-181, D-207, D-208, D-280, D-435, D-442, D-443, D-491, D-507, D-514, D-532) only the matching lines were read, not the whole entries.

**Searches not found or unclear:** none. The removed lines of `src/browser/sim/data/` since the commit of version 24 (`f5225cf9`) were read in full (27 lines) and hold no removed identifier.

## Working copies

One directory, `.runs/designer`, with three small helper scripts for reading and editing text. No worktree and no clone was made. The directory was removed before the return.
