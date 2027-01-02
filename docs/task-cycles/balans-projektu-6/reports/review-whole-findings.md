# Findings of the review of the whole change (bc6e438cc) — Minor findings within the task, in the reviewer's words

## Minor

1. **`src/browser/sim/data/map-rows-furnace.ts:81` — a comment the change made false.** Within the task; slice 3,
   commit b2799b715. The comment of „Zbocze — kuźnia pod granią” says „The wolves come as often as on Las — wilczy trop”.
   Both stood at 0.05 a minute and 40 minutes of quiet. The change put Las — wilczy trop at 0.172
   (`map-rows-orders.ts:197`) and left the forge at 0.05 (`map-rows-furnace.ts:102`), which is right, since the forge is
   not one of the four maps. The sentence is now untrue, and a reader who trusts it may set the forge to 0.172 to
   restore the equality. The executor searched by the old numbers together with the names of the four maps and did not
   name this place. Fix: say what is true of the forge alone, that wolves come often there because the breastplate
   takes their hides.
2. **Comments left unwrapped or hard to read.** Within the task; slice 2, commit b1f23b1d5, and slice 1, commit
   0c71a964d. `balance/cli.mjs:777` holds one comment line of over 170 characters, and `balance/progression.mjs:20` one
   of over 120, where the blocks around them wrap at about 105; Prettier does not wrap comments, so no check says so.
   `balance/progression.mjs:382-384` reads „on every map it is opened for … : every map of a full measurement, or of one
   narrowed to maps those alone”, which a reader has to take apart to learn that a narrowed measurement opens this
   counting for the named maps only.

