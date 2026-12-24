# Screenshots for the request — report

**Status:** done. Five screenshots published; the scene gets none, since it shows nothing of the two spells.

Checked at 93374e0a in the local game (`npm run local`), Windows 11, Chromium through Playwright CLI: computer layout 1280 x 720, phone layout 360 x 740 with touch. State composed with the built simulation and sent by the ordinary save request: a made-up account at `example.test` (not visible in any picture), the mage „Agent” before a fight with the bear on „Pustkowie — legowisko”, program „Szron; Żar; Iskra; Eksploruj”, three points spent in each of the trees of Iskra, Żar and Szron.

## Links

1. The chronicle paragraph of the fight with both effects (burning, both kinds of slowed turn, the bear beaten by the fire), 1280 x 720.
   ![the paragraph of a fight with both effects](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-fight.png?raw=true)
2. The pick of a rule's action, group „Żywność i walka”, with „Żar” and „Szron”, their icons, prices and descriptions after „Zawierucha”, 1280 x 720.
   ![the pick of a rule's action with the two new spells](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-rule-pick.png?raw=true)
3. The two new trees on the character's screen with their six branches, width 1280 (a clip of the full page, taller than 720, so that both trees stand in one picture).
   ![the two new trees on the character's screen](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-trees.png?raw=true)
4. The same two trees on Wiedza in the phone layout with touch, width 360 (a clip of the full page).
   ![the two new trees on Wiedza, phone](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-wiedza-phone.png?raw=true)
5. The credits window scrolled to the credits of „Burning embers icon” and „Frozen orb icon”, 1280 x 720.
   ![the two new credits](https://github.com/mariusznazar/screenshots/blob/c5d04748ab5a0ad99e7066a78fbbf52879ca91a9/loop2/skutki-w-walce-i-czary/pr-credits.png?raw=true)

## Cases

| Case | Verdict |
|---|---|
| Paragraph of a fight with both effects | ok: casts, „płonie”, „brnie przez szron”, „grzęźnie w szronie”, „Niedźwiedź pokonany.”; health 100 to 64 |
| Sentences of the end of an effect („gaśnie”, „otrząsa się ze szronu”) | not in this fight: the bear fell before either effect ran out |
| Pick of the action | ok |
| Trees on the character's screen | ok |
| Trees on Wiedza, phone | ok; the measure finds no side scroll of the page, no text over its frame, no touch area under 48 px (only the tab bar scrolls inside its frame, which the skill allows) |
| Credits | ok for the two lines; see below |
| Scene during the fight (frames, drawn by the card: NVIDIA GeForce RTX 3070 Ti, D3D11) | shows the mage, the bear and the fight animation; nothing of burning or slowing, as the task's Q7 says (scene unchanged), so no screenshot |

## Looks wrong or worth a look

- Credits window: once scrolled, the „✕” stands over the scrolled text and covers the end of a licence line (visible at the top of picture 5). The window is shared and the two new lines did not cause it as far as seen; not compared with `main`.
- After the fight the run paused at a discovery with „Teraz: Walczy z niedźwiedziem” while the scene already showed the character exploring. It is the minute of the fight, the state was composed, and it was not compared with `main`.

## Errors

No `uncaught`, `saved-game-load` or `scene-not-drawn` line in the console. The only error is the ordinary 401 of the account request before signing in.

## Not checked

The two trees on the character's screen in the phone layout; the pick and the paragraph in the phone layout; a fight with „Podsycenie” or „Kruchy lód” bought; „Martwa strefa”; comparison with `main`.

Consoles and the chronicle: `.runs/checks/shots-*.txt`. The local start is stopped and the browser closed.
