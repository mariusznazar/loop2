# Handoff: planner, repair of the plan, task pierwsze-narzedzie

You are resumed in your planner stage. Your first handoff (`reports/planner-handoff.md`) holds, apart from what follows. Change `plan.md`, run the size script again, and write your report of this turn to `docs/task-cycles/pierwsze-narzedzie/reports/planner-report-2.md`; the report file is the input of the cycle's scripts, so write it as a file. Your directory for working copies stays `.runs/planner/`; the rule on working copies of the first handoff holds.

## The orchestrator's review of the plan: what to repair

1. **A gap: the time the program editor shows.** D-293: „Beside a program rule's action, in its row and in the rule panel, stands the time one carrying out of the action takes”. `actionTime` in `src/browser/view/program-editor.ts` (about lines 867-889) computes it during a map run from the character's skills alone, so during a map run with a toporek in a pocket „Zbierz — Patyk” would read „10 min” where a carrying out takes 6. No slice changes that. Cover it, in a slice that the size script accepts, with its test and its walk through the running product. How the view gets the minutes is yours to cut; the simulation must give one computation of an action's minutes to the run and to the view, and the view must not repeat the tool's rule.
2. **The foundation entries are written before slice 1.** Where your plan lists *Foundation entries*, the cycle dispatches a fresh agent with `make-change` for those entries before slice 1 (`task-cycle/skill/SKILL.md`, step 9). Check that no slice's *Goal* or *Change* leaves the writing of a listed entry to a slice in a way that contradicts that; a slice's *Goal* states the behaviour, the code and the tests that make the entry true, and names the entry as standing. Where a slice must still change a foundation file or a test that quotes a sentence, keep it in its *Change*. The icon of the toporek and its environment fact: state who chooses the icon, given that the entry of the environment fact is written first.

## The orchestrator's answers to your concerns

1. D-469 and D-471: accepted as you judged them, entries the code makes true with no way to choose.
2. The styleguide: slice 9 reads its ranges; slices 3, 5 and 7 may omit it, as you gave. The slice that covers item 1 above reads the styleguide's rules it touches, where it changes what the screen shows.
