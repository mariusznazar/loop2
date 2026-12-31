# Findings for the fix — review of the whole change (PASS 68c9f7d20)

Minor findings within the task, in the reviewer's words. No blocking finding.

### Minor

1. **A test still hands the name of a map where the function now takes the list of suppressed skills.** Within the task.
   - Place: `tests/sim/carried-decisions.test.mjs:289-295`, `programOf(started, way.program(started), ALA, ready.character.skills, MAP)` with `MAP = "forestDeep"` (line 27).
   - What is wrong: the fifth argument of `programOf` is now `readonly SkillId[]`. The test passes only because `"forestDeep".includes(skill)` is false for every skill, so nothing is suppressed, which happens to be right for that map. The author's second commit corrected two such callers and missed this one.
   - Why it matters: with a map that suppresses skills the test would silently judge an unsuppressed program. Nothing is wrong today. The fix is `suppressedOn(MAP)` or no argument.
   - Evidence: a scan of every call in `tests/` and `balance/` of the functions whose parameter changed; this is the only stale argument it found. Callers that leave the argument out get "nothing suppressed", as before.

2. **Three comments about a going run still say that the map suppresses the skill.** Within the task.
   - Places: `src/browser/sim/understanding.ts:576` (`SUPPRESSED_ON_MAP`), `src/browser/sim/understanding.ts:605-606` (`CAUSES`), `src/browser/view/rule-picks.ts:236-237` (`actionCells`).
   - What is wrong: they speak of "the map of the map run", while the code under them now asks for the place where the character stands. The change reworded the same sentence elsewhere. The author's report leaves the comments of `understanding.ts` as "a map before a run", which is true of `couldEver*` and not of these two.
   - Why it matters: plan task 2 will read them as the rule. No behaviour depends on them.

3. **The *Verification* of D-791 still says that no test checks the turns that „szron” takes.** Within the task.
   - Place: `foundations/decisions.md`, D-791, *Verification*.
   - What is wrong: the new test in `tests/sim/suppression-effects.test.mjs` ("a craftsman's club with „szron” takes no turn of the wolf on Martwa strefa and one on Las …") asserts the lost turn on Las, so the first item of that list is now at least partly held. The author's report says the entry was left as it is. The other two items stay true.
   - Why it matters: a later reviewer checks by hand what a test already holds. The entry's binding sentences agree with the code.
