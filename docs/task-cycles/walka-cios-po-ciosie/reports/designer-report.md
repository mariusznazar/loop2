# Report — designer of the spec

**Status:** done

**Spec:** `docs/task-cycles/walka-cios-po-ciosie/spec.md`

**Questions sent and answers:** none sent. All seven choices are of the kind the handoff leaves to the cycle. No reserved choice was met: the change needs no new language, library, store or service.

## Ways weighed

| Choice | Taken | Rejected, and why it lost |
|---|---|---|
| Form of the animals' movements | a description of their own, frames of their own sheets, the timing shared with the character's | one type with frames in place of parts: every reader of parts asks which kind it holds; animals cut into parts: opens gaps in one drawing, D-415 |
| Division of a turn | each side's action has its own length; a longer turn starts with the threat, a shorter one goes faster by one share | half a turn a side: empty halves and a third rule for the fall; the game's minutes also at the attack: a late reading eats the first turns; no kept plan: cannot do Q1 or a change of pace |
| Shortest turn shown | 160 ms real, starting value; way of judging in the spec | not judged in a browser, see below |
| Camera | a part of the frame enlarged through the same camera, 400 ms a move, starting value | a camera that comes nearer: shows edges no rule of D-622 checked, on twelve landscapes; enlarging the finished picture: moves the frost |
| Gap | 14 px; at the berry bush the creature stands on the left | a small gap at the bush on the right: the hat still overlaps; a frame out of the scene: cropped on the phone |
| Icon and badge | the icon's place goes through the view; the badge waits until the view is back | the badge following the head: the task excludes it; the badge at its usual place: covers the face or stands about 33 px beside the head |
| Bound of the count | in `encounterTurns`, answer *not yet*; remembered for the state object | in the reader of saves: a save would stop loading or change (D-386); a hand-made list of what the turns depend on: goes stale unseen |
| Split of files | seven new units, three of them data; the timeline gets shorter | more code in the timeline or the host: 552 and 604 lines of a limit of 800 |

## The four checks

1. Placeholders: none. Three numbers are starting values, each with its way of judging: 160 ms a turn, 400 ms a camera move, about 400 and 350 ms a step.
2. Contradictions: three found and settled. The count of turns shown at each pace first ignored a late reading, and is now a range. A blow begun before a change to a slower pace could have gone slower than its own length, and now does not. The held things stood both as a unit and as left to the maker, and are now a unit.
3. Scope: one change. The camera could be built and merged apart from the turns, but the task binds them and they share the memory and the host.
4. Two readings: settled in the spec for the time after the last turn, for reduced motion where no turn is shown, and for a discovery in the middle of a fight, at which the camera goes back and comes again.

## What the reviewer and the orchestrator should know

- **Two entries reach past the task's list.** D-320 gets a sentence (no badge while the camera returns), and one sentence of D-711 changes, which the task lists as kept. The reasons stand in the spec.
- **A fight that uses all 40 turns shows only the threat, at 1× too,** since a turn then lasts about 117 ms. An animal that leaves by itself does so only at that limit, so its departure is seen but its fight is not. The longest measured fight has 15 turns.
- **At 16× a fight of two or more turns shows no blow.** This is Q8, accepted for now but not confirmed by the human.
- **The gap was reckoned from the sheets' columns, not seen.** The test over all places is in the spec.

**Browser:** none was opened. 7.4 GB of memory was free at the check, enough by the handoff's limit, but judging the times needs movements that do not exist yet. No test and no build was run.

**Reaches beyond the dispatch:**

- `.claude/skills/loop2-scene-art/SKILL.md`, whole — it says how drawings and movements are added and where the trial movement stands.
- The scene's code, its data and their tests in the worktree, and `foundations/part_map.md` in part — the design rebuilds them.
- The branch of the gathering task, by `git show`: its last commit, `movements-gathering.ts` in part, `movements.ts` in part, `scene-round.ts` — the form to match and the second places.
- `git log` and `git show` in the worktree — for the reasons of the scuffle and of the gap.
- The free memory of the computer, read once.

**Unread material:** `guidelines/styleguide-browser-view.md` was asked for whole and read in part: the roles, *The drawings page*, *The style of the mage and of the wolf* and *The screen of a map run* whole; the rest only through its headings and a search for the scene, the camera, flashes, frames and motion. The trial `proba-threejs` was read only in its camera lines. The unsaved work of the other worktrees was not read.

**Searches not found or unclear:**

- The reason for the gap of 2 px between the character and the creature: commit `2f144fdb`, which brought it, gives none in its description.
- The reason for `CREATURE_FIGURES` with the wolf alone: commit `18390592`, which brought it, has no description.

**Working copies:** none stands. `.runs/designer/` was not made. An empty file `.runs/x.py` in the worktree was made and removed in the same command.
