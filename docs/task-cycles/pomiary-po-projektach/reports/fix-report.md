# Report of the fix: pomiary-po-projektach

**Status:** `done with concerns`. All five findings are fixed. The fix went beyond finding 2, and D-247 says something else than at the review: see "Beyond the findings".

Commit: `dbb3fed6e` on `task/pomiary-po-projektach`, from `476b622a2`; `foundations/decisions.md` alone. Not pushed.

## The findings

1. **Half and half on „Las — głębiej” does not use the same loops.** Fixed. D-247 says that the chest which supplies the work never runs out for the loops either, so they always set off with their whole list „Zabierz” and end fewer map runs. The request says the same, with 74 and 158 map runs a loop. Check: `away.txt`, 443 map runs of 6 loops and 1895 of 12.
2. **One layout over 5 s has no account of where its time goes.** Fixed: Las, half and half, is profiled and stands at the end of `scripts/profile.txt`. The request gives the shares in a table, one column for each of the five layouts.
3. **The request does not say which full measurement the best programs come from.** Fixed: it names `4836552c`, the four files and why they hold for `060e67a25`.
4. **The saves with the journey do not load.** Fixed: `save-size.mjs` makes the fields agree and loads every save it counts, the ones with the journey too. Each of those grew by 34 bytes; no number of loops changed. D-208 and the request hold 72 760, 98 758, 82 245 and 136 773 bytes. The new check failed first, on the list of the player's functions that the account lacked.
5. **„the largest of all maps”.** Fixed: „the largest of the 51 maps on which a map run was going on at that minute”.

## Beyond the findings

The profile of finding 2 gave 3.4 s for a layout that D-247 gave 5.2 s for. So I ran the whole set of timings again, with the script of PR #280 on its own commit before and after it (`scripts/away-2.txt`, `scripts/second-set.sh`).

- At PR #280 that control took 3.5 s on Las and 4.8 s on „Las — głębiej”. Beside the first set it took 4.9–5.6 s and 7.0–8.1 s; around the second, 2.9–3.5 s and 3.8–6.0 s. So the first set met the computer in a slow state.
- In the second set only two layouts exceed 5 s, both on „Las — głębiej” with all 12 characters in loops: those that never stop (6.8 s) and those that can die (5.4 s). The first set had three more.
- D-247 and D-239 now give both measurements. The way rejected: to keep the first set alone, which would leave in D-247 a sentence on the limit that did not hold an hour later; or to put the second in its place, which would hide that the result depends on the state of the computer.
- The question whether to speed the catch-up up stands, with other figures.

This is more than the findings ask for, so these sentences need the eye of a reviewer.

## The request's text

Changed in `author-report.md`, "Ready text for the request's description (Polish)": the whole of section 3; in section 2 the column „6 pętli i podróż” and the paragraphs of the conditions and the commands; question 2. The whole new text stands there.

## Checks

| Command | Exit code | Result |
|---|---|---|
| `node save-size.mjs . characters.json`, with the load checked before the account had its list of functions | 1 | "the save of 0 loops and the journey on forest does not load: shape" |
| the same, corrected | 0 | `save-size.txt`; only the lines with the journey changed, each by 34 bytes |
| `node --cpu-prof measure-away.mjs . forest forestBest half` and `node profile-parts.mjs <profile>`, through the queue | 0 | added to `profile.txt` |
| the second set with its control, through the queue | not recorded | ran over 10 minutes and went to the background; `away-2.txt` is complete, each of its steps with its result |
| `python -B run-away.py . <directory of the running heavy commands> one`, through the queue | 0 | added to `away-2.txt` |
| `bash -n second-set.sh` | 0 | the kept form of the second set takes its paths as arguments; in that form it was not run |
| `python -B .the-way/elements/common/foundation_check.py` | 0 | 0 errors |
| `python -B .the-way/instruction-files/check_instructions.py` | 0 | 0 error, 0 warn |
| `git diff --check` | 0 | clean |

Not run: the changed test, since the fix touches neither it nor the code; the whole suite, by the rules of the computer; CI, since nothing is pushed.

Own-work check: the diff of the fix read whole; each number of D-208, D-239 and D-247 compared with `save-size.txt`, `away.txt` and `away-2.txt`.

**Parts and their checks:** none. The fix altered rationale only, no binding sentence of a decision.

**Other places that state what changed:** the request's text in `author-report.md`, changed. The figures changed stand nowhere else among the tracked files but in D-208, D-239 and D-247.

**Defects left uncorrected:** none.

**Unread material:** none.

**Searches not found or unclear:** none beyond the two items of `author-report.md`.

Reaches beyond the handoff: none beyond those of `author-report.md`.

Working copies: `.runs/author/old`, a worktree at `8a481df6` for the control, and `.runs/author/`; both removed, `git worktree prune` run.

Concern: the control runs did not wait for a quiet computer, and other sessions ran heavy commands during that time; the one slow result of the control in the second set, 6.0 s, may come from that (a guess). The runs of the layouts did wait, and were repeated where a heavy command stood beside at their end.
