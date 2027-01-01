# Findings of the review of the whole change (reviewer's words)

## Blocking

### 1. Important. Two *Rejected* fields of the decision log are cut in the middle of a sentence
**Slice:** Foundation entries, commit `2b1479352` (confirmed with `git blame`).

A new clause was put at the end of a wrapped line, where the sentence goes on in the next line.

- `foundations/decisions.md:6603-6604`, D-133. Now: "the streak with no number of the condition beside it — the player would not read how; for the word of all those fed and the words of one map, the ways weighed stand in D-1093. / many game minutes the condition still asks for; the numbers alone…". Before: "the player would not read how / many game minutes the condition still asks for".
- `foundations/decisions.md:13736-13737`, D-19. Now: "the grid drawn without the list and its numbers — the player would write that condition; for an icon and a name that follow who is fed, what was weighed is unknown. / without seeing the number it compares; …". Before: "the player would write that condition / without seeing the number it compares".

**Why it matters:** in D-19 the reason for the rejection now reads "the player would write that condition", the opposite of what it said: the trouble was writing it *without seeing the number*. In D-133 the reason breaks off and an orphan half sentence starts the next line. A later reader who weighs one of these rejected ways again gets a wrong reason. The foundation check passes (0 errors), so only a reader catches it.

**Correction:** move each new clause to the end of its *Rejected* field and restore the cut sentence. I scanned every line added to the foundation that is followed by a continuation line; these two are the only ones cut so.

## Minor, within the task

1. `guidelines/testing.md:191` says that the versions up to 49 hold no journey ("bo wersje do 49 podróży nie mają"). Version 50 is now a carried version too, and the sentence says nothing of it. Slice 15/16; also named by the review of Slice 15.
2. No full document of the current saved-game version holds a stew in a backpack that the reader takes to the chest. Coverage only; the carrying rule is the same for every item.
3. Two colours are new to the icon files, `#f2c14e` (lynx) and `#6f9a3c` (stew), while the scene-art skill says the colours are those the icon files already hold. They come from grids the human chose, so I would keep them.
4. `.claude/skills/loop2-balance/SKILL.md:248-249` and its copy under `.agents` give 86 % for the cook's best program on Las — rozstaje. The measurement of this branch gives 84 %. Executor 14 named it; the measurement at the end of the project corrects it.
5. Comment lines left longer than their neighbours or wrapped unevenly after edits: the comment of `dishLine` in `src/browser/view/body-row.ts`, `fed` in `tile-list.ts`, `catalog-lines.ts`, the note comment in `rule-editing.tsx`, and `src/browser/sim/data/map-checks.ts:46-48`. Form only.
6. `src/browser/view/scene-timeline.ts:249` says "still pictures, the log first". The lynxes have no log. Slice 6 named it.

