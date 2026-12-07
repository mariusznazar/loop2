# Margins of the check "harder than the map that opens it", baseline (seeds 1-500, base e322afab)

Computed by the orchestrator from the second table of `baseline-progression.md`:
margin in runs = (opener's best share − best share of the map with the opener's character) × 500.
A negative or zero margin fails the check (D-448).

| Map | Opener | Opener's best share | Map's best share with the opener's character | Margin (runs of 500) |
|---|---|---|---|---|
| Las | Skraj lasu | 97 % | 71.8 % | 126 |
| Las — głębiej | Las | 94 % | 92.8 % | 6 |
| Las — wataha | Las — głębiej | 92.8 % | 46.6 % | 231 |
| Las — głębiej II | Las — głębiej | 92.8 % | 90 % | 14 |
| Las — głębiej III | Las — głębiej II | 90 % | 81.8 % | 41 |
| Las — głębiej IV | Las — głębiej III | 81.8 % | 68.2 % | 68 |
| Las — wyręb | Las — głębiej IV | 68.2 % | 53.2 % | 75 |
| Pustkowie | Las | 94 % | 100 % | −30 (reads `no`, the exception D-448 names today) |
| Pustkowie — legowisko | Pustkowie | 100 % | 98 % | 10 |
| Zbocze | Las — głębiej | 92.8 % | 81.8 % | 55 |
| Zbocze — grań | Zbocze | 97.4 % | 53.6 % | 219 |
| Las — matecznik | Las — wataha | 46.6 % | 0 % | 233 |
| Las — jar | Las — wataha | 46.6 % | 23 % | 118 |
| Martwa strefa | Las — jar | 99.8 % | 45.4 % | 272 |

The margins equal those the task lists from the description of PR #199 (Las — głębiej 6, Pustkowie —
legowisko 10, Las — głębiej II 14, Pustkowie −30, ...): the base reproduces the earlier measurement.
Only Pustkowie reads `no`. Skraj lasu has no opener. 15 maps stand in the data.
