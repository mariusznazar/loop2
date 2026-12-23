# Report of executor-38: the walk of the craftsman's work through the running game

**Status:** done. No defect against the task was found. One point is open to reading (below).
The walk changed no file of the repository, so there is no commit; HEAD stays at
`e7940623cb1f6ddac471e9b28e9167bb0dc4e347`.

## Where it was checked

Windows 11, the Chromium of Playwright CLI 0.1.22 (headless), `npm run local` of this worktree at
`https://127.0.0.1:51927`. Computer layout 1280 x 720, and phone layout 360 x 740 with touch. Free
memory was 10 to 11.6 GB at each browser start; one browser at a time. Accounts were made up
(`*@example.test`). The game states were composed with the simulation's own functions and sent by the
ordinary save request (`reports/executor-38-compose.mjs`, variants `craft`, `craft2`, `mage`,
`unmet`, `v26`). So whether these states can be reached by playing was not checked.

Pictures: `reports/executor-38-shots/` (`d-` computer, `p-` phone). Console dumps:
`.runs/checks/executor-38-{desktop,phone,strike}-console.txt`.

## Plan of cases and verdicts

| Case | By what | Verdict |
|---|---|---|
| Chest: each flint its own tile with its uses; details (base line without "0 min szybciej") | Siedziba, Skrzynka | as the task says: "Krzesiwo — 2/20 użyć", "20/20 użyć", "18/25 użyć, 1 min szybciej"; base "wytrzymuje 20 użyć · wytwarzanie 10 min" (`d-chest`, `d-chest-flint`, `p-chest`, `p-chest-flint`) |
| Postać: the craftsman's four trees in order, branches, previews | Postać | Broń, Narzędzia, Ubrania, Krzesanie ognia, after the eight shared trees; tiers and previews shown (`d-trees`, `d-postac`, `p-postac`, `p-trees`) |
| A rank bought and taken back | Postać, "Kup"/"Cofnij" | Ostrzenie bought (9 to 6 pkt) and taken back (to 9), in both layouts (`d-trees-bought`) |
| Make a flint; light a campfire and a stick with it until it breaks; chronicle | map run as Rzemek | "Wytwórz — Krzesiwo" made one; "Skrzesaj — ognisko" lit the campfire; "Skrzesaj — Patyk" repeated; "Krzesiwo pękło" stands in the minute the last lighting ended; then "brakuje 1 × krzesiwo" (`d-chronicle-broke`, `d-run2-fire`) |
| "Naostrz", "Załataj": bought, picked, refused in words, carried out | rule editing, map run | before buying "gałąź niewykupiona"; targets "Toporek (1 kamień)" and five clothes "(2 włókna)"; refusals "za małe zużycie: 5 z 10 użyć", "brakuje 2 × włókno"; both carried out, toporek 15/30 to 25/30 (`d-sharpen-targets`, `d-patch-targets`, `d-rules-refused`, `d-run-sharpen`, `d-run3-start`, `p-sharpen-targets`, `p-patch-targets`) |
| Prices and targets of "Skrzesaj" in the rule editing | rule editing | "Skrzesaj — ognisko (2 patyki, 1 użycie krzesiwa)"; "Patyk (1 patyk, 1 użycie krzesiwa)" with "8 w plecaku"; "Pochodnia ..." with "brak w plecaku — reguła poczeka"; group "Ogień" holds them after "Zapal" (`d-edit`, `d-craft-pick-*`, `d-strike-targets`, `p-rule-edit`, `p-pick-*`) |
| Wiedza: new cards, "Zużywa" of both lightings, "Płomyk" at the head of the spell trees | Wiedza | cards for both "Skrzesaj", "Naostrz", "Załataj", krzesiwo and the tree "Krzesanie ognia" (3 gałęzie); "Zapal — ognisko" uses "2 patyki, 10 energii natury", "Skrzesaj — ognisko" uses "2 patyki, 1 użycie krzesiwa"; "Płomyk" is the first spell tree (`d-wiedza*`, `p-wiedza*`). See the open point |
| Mage in a map run: "robi to rzemieślnik" at craftsman's things and whole cells; "Wytwórz" writes a makeable thing | map run as Agent | rows 1.1 to 1.7 give the reason; cells Napraw, Naostrz, Załataj, both Skrzesaj greyed; craftsman's targets greyed; "Wytwórz" wrote "Wytwórz — Opatrunek" (`d-mage-*`, `p-mage-*`) |
| The same in a game that has not met the craftsman | map run, state `unmet` | craftsman's targets (flint and hatchet included) and Napraw, Naostrz, Załataj give "robi to rzemieślnik"; "Wytwórz" wrote "Opatrunek" (`d-unmet-craft`). The two "Skrzesaj" cells are absent there: a crafted flint reveals them and none exists yet, as task point 5 says |
| Outside a run the editor gives no reason | Programy | no reason on the eight rules (`d-programs-outside`) |
| Version 26 save: notice with lost skill and programs, once | document sent, page loaded and reloaded | "Przepadło: umiejętność Wytwarzanie prostych narzędzi (Ala)", the list of programs, "Broń, narzędzia i ubrania robi i naprawia teraz rzemieślnik. Mag pominie te reguły w programach: Tłuk i sznur, Naprawa."; the game saved version 27; after the reload no notice (`d-v26-notice`, `p-v26-notice`) |
| Restored tutorial stands at "Skrzesaj — ognisko" | menu Konto, rule editing | the step "Ognisko" stands after the action is picked in the editing (`d-tutorial-fire`). Opening the editing of a rule that already holds it shows no step; the step begins at a pick (`picks` in `src/browser/view/tutorial-tracker.ts`) |
| Phone measure (`phone-measure.js`) | chest, trees, map run, rule pick, mage pick, Wiedza, notice | nothing scrolls to the side but the tab bar of Wiedza (allowed), no text over a frame; the only small or covered touch areas were three controls under an open tutorial hint |
| Side observation: the scene during the new actions (slice 39 draws them) | screenshots of the map run | no crash, no "scene-not-drawn", console empty. The badge reads "Skrzesaj · patyk", "Naostrz · toporek", "Załataj · czapka z włókna" with its icon and bar; the figure stands in its still pose (`d-run-strike`, `d-run-sharpen`, `d-run3-start`) |

## Open point for the orchestrator

The goal names "the campfire's „Zużywa” with both ways of lighting". I read it as the "Zużywa" of the
two action cards, which is right. The item card "Ognisko" (Wiedza, Przedmioty) has no "Zużywa"; its
base line says only "zapalenie zużywa 2 patyki" (`d-wiedza-item-ognisko`), which is true of both ways
but names neither nature energy nor a use of the flint. If the goal meant that card, this is a gap;
the task passages I was given ask only for the action card.

## What I did not check

- The figure's animation for the new actions (left to slice 39); motion from frames was not read.
- A lighting interrupted by an attack; "Sucha hubka" price "(1 użycie krzesiwa)"; "Oszczędne
  krzesanie"; "nie znasz jeszcze celu" on "Naostrz"; "Skrzesaj" walking to the campfire.
- Earning loops and the report of a return; "Zabierz"/"Wynieś" of a mage with rope or club carried out.
- The restored tutorial in the phone layout.
- A browser with a graphics card (the check of the scene's look is not part of this slice).
- The pictures are not pushed to the public screenshots repository: the handoff put them in the record
  directory. They show only made-up names; no address or password stands on any I looked at, and I did
  not look at each of the 62.

## Checks

- `npm run local` exit 0, stopped with `npm run local:stop` ("Local starts stopped: 1").
- No tests run: the slice changes nothing.
- Own-work check: the case most likely to fail was the notice showing again after the next load; it did
  not.

## The rest

- Reaches beyond the dispatch: `walkthrough.md`, `slice.md`, `ui_check.md`, the skill `loop2-play`;
  `compose-state.mjs`; parts of `src/browser/sim/` (game, types, understanding, data) and of
  `tests/sim/` fixtures to compose states; `tutorial-tracker.ts` and `data/hints.ts` for the tutorial
  step; `knowledge-facts.ts` for the campfire card.
- Working copies: `.runs/executor-38/` (compose script, states, pictures) and `.playwright-cli/`, both
  removed; the script and the pictures are kept beside this report.
- Other places that state what changed: none.
- Unread material: none of what the handoff names; `task.md` itself I only searched for "Zużywa".
- Searches not found or unclear: the sentence on the campfire's "Zużywa" (open point above).
