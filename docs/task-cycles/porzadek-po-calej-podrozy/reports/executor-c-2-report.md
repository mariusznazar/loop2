# executor-c follow-up: the browser tests listed by the play skill

**Status:** done

- Commit e5fa732af on `task/porzadek-po-calej-podrozy` (not pushed): both copies of `loop2-play/SKILL.md` now name the card of the drawing of a journey keeping its height, and the table under it its place, in the computer layout (`tests/browser/map-card-room.test.mjs`). Copies byte-equal.
- `npm test -- tests/agent_workflow/test_loop2_play_skill.py`: exit 0, 8 tests. Run directly, not through the heavy queue: a Python test builds nothing and needs no `node_modules` (the task worktree has none).
- `check_instructions.py`: 0 errors, 0 warnings.

**D-75:** not edited. Its *Verification* lists what the tests hold in the older `tests:` form and what an agent compares for the part no test holds; it claims nowhere that no other browser test exists, so it stays true. The new scenario is what the last binding sentence provides for ("A new scenario comes with the fix of a defect that only a browser shows"). The second sentence's "Every other player journey is checked manually" and the enumeration before it already stood beside tests outside that enumeration (the login card, the window „Autorzy grafiki”), so this change does not alter that. The test carries no `decision:` line, so it touches no `tests:` clause.

**Working copies:** none made.

## Unread material

The two `SKILL.md` files were read in their first 30 lines here (other passages in the earlier run), not whole.

## Searches not found or unclear

none
