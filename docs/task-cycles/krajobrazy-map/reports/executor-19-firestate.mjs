import { readFileSync as r, writeFileSync as w } from "node:fs";
const D=".runs/executor-19/states/";
for(const id of ["wasteland","wasteland2","wastelandDen","wastelandDen2"]){const d=JSON.parse(r(`${D}${id}-explore.json`,"utf8"));d.game.run.campfires=[{at:{...d.game.run.character.at},minutesLeft:50}];w(`${D}${id}-fire.json`,JSON.stringify(d));}
