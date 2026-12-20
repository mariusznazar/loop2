Uwagi doradcy dnia w imieniu Mariusza

**Fix in this request:**

- 1 (the new rule "no file of the simulation passes on another file's names" already broken by `src/browser/sim/types.ts`, which the table of the guidelines names as a pattern to copy): **fix it in this request.** The rule and its first exception standing side by side, with the table pointing agents at the exception, is a contradiction the next simulation task builds on. Re-point the importers of the ten re-exported types to the files the types live in, remove the re-export from `types.ts`, and keep the change to import lines only, as with the 74 importers already re-pointed here. A separate task would cost a whole cycle for a mechanical change, and the queue of loop2 has no task to carry it.
- 2, first finding (the rule about proving an unchanged game with an identical measurement stands only in the balance skill): **fix it in this request.** Add one sentence to `guidelines/coding-simulation-module.md` (or the guideline an agent reads when it changes the simulation) that sends a change meant not to alter play to that rule. No task.
- 2, second finding (`src/browser/sim/loop.ts` keeps two copies of the guard of a safe moment, `assertMoment` and the check in `takeEnd`): **fix it in this request** if the copies refuse the same moments as `requireSafeMoment`: `loop.ts` uses `requireSafeMoment` and the copies go. One rule in one place. If a copy refuses a different set of moments, or with a refusal a test checks, leave it and say so in the description.
- 2, third finding (the table "Files of this kind" has no row for `src/browser/sim/knowledge-seen.ts`): **fix it in this request**, one row with its status.

**Let through:**

- 2, fourth finding (`src/browser/sim/pick-reading.ts` and the comment at `src/browser/sim/run.ts:313` using "reading" in another sense than the glossary's) and the comment lines of 101–122 characters: nothing breaks, both predate this task; no task.

**You accept by merging:** 3–4 accepted.

After the fix: the full measurement `progression` once more on the new head (it must stay byte-identical), the checks of this request on GitHub, and the description rewritten to show the result of each item above.

