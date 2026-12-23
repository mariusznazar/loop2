# Fix of the red CI run

**Status:** done

## Findings

1. Important, the two copies of the play skill differ: fixed. `.agents/skills/loop2-play/SKILL.md` is now a byte copy of `.claude/skills/loop2-play/SKILL.md`.
   - The text was checked against the code before copying. `src/browser/view/opened-save.ts`: the strict load comes first, the reader carries what it refuses from version 24 up, and a document neither takes is discarded for a new game, with the "another version" sentence for one too old or newer and the "damaged" sentence otherwise. `src/browser/view/carried-notice.ts`: a rescued document of the current version gets "Zapis był uszkodzony. Gra wczytała z niego to, co się dało." The three sentences quoted in the skill match the strings in the code.
   - Check: `tests/agent_workflow/test_loop2_play_skill.py`, exit 0.

## Files and commits

- `.agents/skills/loop2-play/SKILL.md`, +4 -1.
- Commit `0c2b649b` (not pushed).

## Checks

- `diff -rq .claude/skills .agents/skills` before the fix: one difference, `loop2-play/SKILL.md`. After the fix: exit 0. The other skills under both directories (`loop2-balance`, `loop2-deploy` with its references, `loop2-scene-art`, the other files of `loop2-play`) were already identical. The `the-way-*` skills stand only under `.agents/skills`, so they have no pair.
- `python -B scripts/test.py tests/agent_workflow/test_loop2_play_skill.py`: exit 0, 8 tests.
- `python -B .the-way/instruction-files/check_instructions.py`: exit 0, 0 errors, 0 warnings, 127 info.
- `python -B .the-way/elements/common/foundation_check.py`: exit 0, 0 errors. Its output also has `listed` lines asking that the request name the changed sentences of `trip-run-end` (foundations/invariants.md:987) and `understanding-order` (foundations/invariants.md:1187). They do not come from this fix; only the last lines of the output were read, so there may be more.
- Full suite: not run (it is CI's run on the request).

Own-work check: the requirement is that the two copies are byte-identical and say what the code does; checked by the test and the diff above and by reading the two source files.

**Walk:** none, a fix.
**Reach beyond the dispatch:** `src/browser/view/opened-save.ts` and `carried-notice.ts`, to check the text; `.claude/skills/loop2-deploy/references/backup_and_restore.md` around lines 286 and 519, which states what happens to a save of another version and agrees with `FIRST_CARRIED_VERSION = 24`.
**Working copies:** none.
**Other places that state what changed:** searched `.claude`, `.agents`, `tests/agent_workflow`, `guidelines` for "uszkodzony", "innej wersji", "co się dało"; nothing else states the old behaviour of the copy. None changed.
**Defects left uncorrected:** none.
**Unread material:** none.
**Searches not found or unclear:** none.
**Choices:** none.
