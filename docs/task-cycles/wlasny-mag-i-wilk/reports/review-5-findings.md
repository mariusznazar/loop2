# Findings of the review of slice 5 (the reviewer's words)

## Findings

### Critical

None.

### Important

**1. In two of the four standing frames the near leg shows 4 rows, not 5, and the trousers disappear.**

- Place: `assets/sprite-sources/mage-1/frames.json`, `idle`, frames 2 and 3 (`base` [32,57] with both legs shifted [0,-1]); so also `idle.png` of `1` and of `1-kaftan`.
- What is wrong: these frames breathe by lowering the torso by one row while the feet stay. The hem then covers the only row in which trouser colour shows. Spec decision 2 asks that while standing at least 5 rows of each leg stay visible below the starting clothes and below the kaftan, "so that leggings can be seen".

  | Idle frame | Near leg | Far leg |
  |---|---|---|
  | 1 and 4 | 5 rows, 5 trouser pixels | 6 rows, 5 trouser pixels |
  | 2 and 3 | 4 rows, 0 trouser pixels | 5 rows, 0 trouser pixels |

  The numbers are the same plain and in the kaftan. In frames 2 and 3 only outline and boot are left of either leg.
- Why it matters: the standing sheet is what Siedziba, Postać and the scene show most. The trousers blink out for half of its loop, and leggings, which take the trousers' place, would do the same. That is the case the rule exists for.
- The report's claim does not show it: "rows seen while standing" comes from `executor-5-probe.mjs`, which reads columns 0-63 of the sheet, that is frame 1 alone.
- Reading of the rule: the spec says "in the standing frame". I read it as every frame of standing, because decision 2 itself calls frame 1 "the first standing frame" and decision 6 measures "standing" over the sheet. On the narrower reading, frame 1 alone, the count passes at exactly 5; the blinking trousers remain.
- Evidence: `reports/reviewer-5-idle-legs-probe.mjs`, run as `node reviewer-5-idle-legs-probe.mjs <root of a tree of 2244c2fe>`. Its second half tries one repair that draws nothing: keep the base at [32,56] with unshifted legs in frames 2 and 3, and lower the arms (and in frame 3 the head) by a shift of 1. Every idle frame then has at least 5 rows and 4 trouser pixels on each leg. I counted rows only and did not judge how that motion looks.
- Contradiction: no

### Minor

**2. The two steps of the run differ in length.** `frames.json`, `run`, frames 1 and 3. In frame 1 the legs cross under the robe and the figure is 26 px wide; in frame 3 they spread and it is 29 px wide, with the back boot well behind the robe. The cause is that the near hip lies behind the far hip, and the shifts of 2 px do not make up for it. The four frames still read as a whole step with opposite arms and legs, so nothing is missed, but the gait may look like a slight limp. Judged from still frames.

**3. The full bend hardly lowers the figure.** `bend`, frame 1 against frames 2 and 3. The hat's top is on row 34 in the full bend and row 33 both in the half bend and standing, because the base is at row 56 in the full bend and 58 in the half bend: the hips drop, then rise again. The bend reads through the lean and the bowed head, which is enough to recognise it. A lower full bend would read better in the gathering loop.
