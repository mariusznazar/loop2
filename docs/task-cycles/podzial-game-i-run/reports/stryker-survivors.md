# Stryker survivors on `0b061a54` (game.ts, run.ts; 69 min 8 s; 1036 killed, 7 timeout, 89 survived, 1 no coverage)

Lines are those of `0b061a54`. Function = nearest `function` above.

## src/browser/sim/run.ts

- landUse 409:6 ConditionalExpression NoCoverage: `efault:` -> `default:`
- startActivity 175:13 StringLiteral Survived: `drop":` -> `""`
- startActivity 181:13 StringLiteral Survived: `equip":` -> `""`
- dropped 235:8 ConditionalExpression Survived: `haracter.backpack[item] < 1)` -> `false`
- dropped 238:17 ConditionalExpression Survived: `iece.kind === item,` -> `true`
- landUse 321:12 ConditionalExpression Survived: `here || !fuel` -> `false`
- landUse 295:45 ConditionalExpression Survived: `ackpack[item] < count)` -> `false`
- landUse 321:12 LogicalOperator Survived: `here || !fuel` -> `!here && !fuel`
- landUse 377:15 ConditionalExpression Survived: `ept === null` -> `false`
- landUse 381:12 ConditionalExpression Survived: `ut === null)` -> `false`
- finishUse 427:28 ConditionalExpression Survived: `ost === 0)` -> `false`
- minuteBeforePick 579:59 BooleanLiteral Survived: `alse` -> `true`
- minuteBeforePick 623:15 BooleanLiteral Survived: `alse,` -> `true`
- minuteBeforePick 690:12 ConditionalExpression Survived: `ere && !here.revealed)` -> `true`
- minuteBeforePick 690:12 LogicalOperator Survived: `ere && !here.revealed)` -> `here || !here.revealed`
- minuteBeforePick 705:12 ConditionalExpression Survived: `atureEnergy >= cost)` -> `true`
- minuteBeforePick 705:12 EqualityOperator Survived: `atureEnergy >= cost)` -> `natureEnergy > cost`
- finishMinute 868:22 ObjectLiteral Survived: `attackCooldownStart: run.minute })` -> `{}`
- finishMinute 868:12 ConditionalExpression Survived: `ombat && { attackCooldownStart: run.minute })` -> `false`
- finishMinute 868:12 LogicalOperator Survived: `ombat && { attackCooldownStart: run.minute })` -> `combat || {
  attackCooldownStart: run.minute
}`
- finishMinute 868:12 ConditionalExpression Survived: `ombat && { attackCooldownStart: run.minute })` -> `true`
- finishMinute 880:12 EqualityOperator Survived: `raw.value < attacker.chancePerMinute)` -> `draw.value <= attacker.chancePerMinute`

## src/browser/sim/game.ts

- requireSafeMoment 94:40 StringLiteral Survived: `"` -> `"Stryker was here!"`
- requireSafeMoment 94:19 ConditionalExpression Survived: `ame === undefined` -> `true`
- requireSafeMoment 94:19 ConditionalExpression Survived: `ame === undefined` -> `false`
- requireSafeMoment 94:19 EqualityOperator Survived: `ame === undefined` -> `name !== undefined`
- requireSafeMoment 94:45 StringLiteral Survived: `${name}: `;` -> ````
- requireSafeMoment 96:6 StringLiteral Survived: `${prefix}${String(moment)} is not a safe integer moment`,` -> ````
- usesAt 115:8 ConditionalExpression Survived: `ext === null` -> `false`
- requireRun 163:36 StringLiteral Survived: `${name}: there is no map run`)` -> ````
- requireRun 163:8 ConditionalExpression Survived: `state.run)` -> `false`
- countStarts 172:8 ConditionalExpression Survived: `ounts === null)` -> `false`
- countStarts 178:48 ConditionalExpression Survived: `vent.activity.kind === "rule"` -> `true`
- countStarts 181:10 ConditionalExpression Survived: `d === undefined)` -> `false`
- countStarts 182:10 ConditionalExpression Survived: `Object.hasOwn(next, id))` -> `false`
- programOf 203:6 ArrowFunction Survived: `listed) => listed.id === characterId,` -> `() => undefined`
- programOf 203:18 ConditionalExpression Survived: `isted.id === characterId,` -> `true`
- programOf 203:18 ConditionalExpression Survived: `isted.id === characterId,` -> `false`
- ruleSigns 255:7 ConditionalExpression Survived: `un.death !== null` -> `false`
- programOf 203:18 EqualityOperator Survived: `isted.id === characterId,` -> `listed.id !== characterId`
- nowAndNext 285:17 LogicalOperator Survived: `un && signs` -> `run || signs`
- nowAndNext 286:18 LogicalOperator Survived: `un && next` -> `run || next`
- nextLine 305:8 ConditionalExpression Survived: `apRunEnded(run) || run.activeCombat)` -> `false`
- nextLine 305:8 LogicalOperator Survived: `apRunEnded(run) || run.activeCombat)` -> `mapRunEnded(run) && run.activeCombat`
- nextLine 309:6 ConditionalExpression Survived: `urrent?.startMinute === run.minute` -> `true`
- nextLine 309:6 OptionalChaining Survived: `urrent?.startMinute` -> `current.startMinute`
- programOf 205:33 LogicalOperator Survived: `haracter?.archetypeId ?? CREATED_ARCHETYPE]` -> `character?.archetypeId && CREATED_ARCHETYPE`
- nextLine 313:8 LogicalOperator Survived: `current || minutes < 1)` -> `!current && minutes < 1`
- nextLine 313:8 ConditionalExpression Survived: `current || minutes < 1)` -> `false`
- nextLine 313:20 ConditionalExpression Survived: `inutes < 1)` -> `false`
- programOf 205:33 OptionalChaining Survived: `haracter?.archetypeId` -> `character.archetypeId`
- nextLine 317:6 ConditionalExpression Survived: `after ||` -> `false`
- nextLine 317:6 LogicalOperator Survived: `after ||` -> `!after && mapRunEnded(after)`
- nextLine 320:19 ConditionalExpression Survived: `vent.kind === "attacked"` -> `false`
- nextLine 320:34 StringLiteral Survived: `attacked"` -> `""`
- nextLine 322:6 ConditionalExpression Survived: `fter.current?.startMinute !== current.endMinute` -> `false`
- nextLine 322:6 OptionalChaining Survived: `fter.current?.startMinute` -> `after.current.startMinute`
- pickedLine 330:11 OptionalChaining Survived: `urrent?.activity.` -> `current.activity`
- newGame 419:32 StringLiteral Survived: `newGame")` -> `""`
- setProgram 489:14 ArrayDeclaration Survived: `],` -> `["Stryker was here"]`
- createCharacter 509:42 StringLiteral Survived: `createCharacter: the name is empty")` -> `""`
- createCharacter 508:20 ConditionalExpression Survived: `ypeof name === "string"` -> `true`
- createCharacter 533:14 ArrayDeclaration Survived: `],` -> `["Stryker was here"]`
- send 552:8 ConditionalExpression Survived: `ypeof mapId !== "string"` -> `false`
- send 563:8 StringLiteral Survived: `send: character ${String(characterId)} is in an earning loop`,` -> ````
- send 570:22 StringLiteral Survived: `send: no program ${String(programId)} on the list`)` -> ````
- send 569:8 ConditionalExpression Survived: `chosen)` -> `false`
- restart 606:34 StringLiteral Survived: `restart")` -> `""`
- end 632:34 StringLiteral Survived: `end")` -> `""`
- setPace 672:22 StringLiteral Survived: `setPace: ${String(pace)} is not a pace of the data`)` -> ````
- settleCompletion 767:29 StringLiteral Survived: `settleCompletion")` -> `""`
- settleDeath 751:14 ArrayDeclaration Survived: `],` -> `["Stryker was here"]`
- settleDeath 740:29 StringLiteral Survived: `settleDeath")` -> `""`
- settleCompletion 787:14 ArrayDeclaration Survived: `],` -> `["Stryker was here"]`
- withSaveTime 803:29 StringLiteral Survived: `withSaveTime")` -> `""`
- withSaveTime 806:6 ConditionalExpression Survived: `pent === state.team.resurrectionUsesSpent` -> `false`
- passRealTime 824:6 ConditionalExpression Survived: `state.run ||` -> `false`
- passRealTime 827:6 ConditionalExpression Survived: `ypeof realMs !== "number"` -> `false`
- passRealTime 829:6 EqualityOperator Survived: `ealMs <= 0` -> `realMs < 0`
- passRealTime 834:26 ArithmeticOperator Survived: `ealMs * BALANCE.gameMinutesPerRealSecond` -> `realMs / BALANCE.gameMinutesPerRealSecond`
- passRealTime 840:6 OptionalChaining Survived: `esult.state.run?.completion` -> `result.state.run.completion`
- passRealTime 839:6 OptionalChaining Survived: `esult.state.run?.death` -> `result.state.run.death`
- advanceMinutes 868:8 StringLiteral Survived: `advanceMinutes: ${String(minutes)} is not a whole number of minutes from 0 up`,` -> ````
- advanceMinutes 863:6 ConditionalExpression Survived: `ypeof minutes !== "number"` -> `false`
- advanceMinutes 871:48 ConditionalExpression Survived: `inutes === 0)` -> `false`
- advanceMinutes 887:20 BooleanLiteral Survived: `alse;` -> `true`
- advanceMinutes 918:10 ConditionalExpression Survived: `vent.kind === "attacked" ||` -> `true`
- advanceMinutes 919:43 ConditionalExpression Survived: `vent.outcome === "creatureDefeated")` -> `true`
- advanceMinutes 919:11 LogicalOperator Survived: `vent.kind === "combatEnded" && event.outcome === "creatureDefeated")` -> `event.kind === "combatEnded" || event.outcome === "creatureDefeated"`
- advanceMinutes 919:11 ConditionalExpression Survived: `vent.kind === "combatEnded"` -> `true`

