import fs from "node:fs"; import {spawnSync} from "node:child_process";
const D="dist/browser/sim/";
const M=[
["saved-game.js",/archetypes: uniqueOf\(read\.archetypes, ARCHETYPES\)/,"archetypes: list(read.archetypes)"],
["saved-game.js",/archetypes: uniqueOf\(read\.archetypes, ARCHETYPES\)/,"archetypes: uniqueOf(read.archetypes, ARCHETYPES).sort().reverse()"],
["saved-game.js",/hasNatureEnergy: flag\(read\.hasNatureEnergy\)/,"hasNatureEnergy: true"],
["saved-game.js",/hasNatureEnergy: flag\(read\.hasNatureEnergy\)/,"hasNatureEnergy: read.hasNatureEnergy"],
["saved-game.js",/figure: archetypeFigure\(read\.figure, onMap\)/,"figure: null"],
["saved-game.js",/at: onMap\(read\.at\),?\s*\};\s*\}\s*\/\*\*/,"at: hex(read.at) };}\n/**"],
["saved-game.js",/archetype: oneOf\(read\.archetype, ARCHETYPES\)/,"archetype: read.archetype"],
["run.js",/hasNatureEnergy = true/,"hasNatureEnergy = false"],
["run.js",/figure: figure && \{[^\n]*\}/,"figure"],
["run.js",/figure: figure && \{[^\n]*\}/,"figure: null"],
["understanding.js",/archetypes: Object\.keys\(ARCHETYPES\)\.filter\([^\n]*\)/,"archetypes: Object.keys(ARCHETYPES)"],
["understanding.js",/archetypes: \[\.\.\.understanding\.archetypes, \.\.\.revealed\.archetypes\]/,"archetypes: revealed.archetypes"],
["understanding.js",/archetypes: \[\.\.\.understanding\.archetypes\]/,"archetypes: []"],
["understanding.js",/revealed\.creatures\.length \+\s*revealed\.archetypes\.length/,"revealed.creatures.length"],
["understanding.js",/\("archetype" in a \?[^\n]*\n?[^\n]*&&/,""],
];
const T=["saved-game","discovery","understanding-order","repertoire","knowledge-seen","actions"].map(f=>`tests/sim/${f}.test.mjs`);
M.forEach(([f,r,s],i)=>{const o=fs.readFileSync(D+f,"utf8");const n=o.replace(r,s);
 if(n===o){console.log(i+1,"NOT APPLIED",r.source);return}
 fs.writeFileSync(D+f,n);const x=spawnSync("node",["--test",...T],{encoding:"utf8"});fs.writeFileSync(D+f,o);
 console.log(i+1,x.status?"killed":"SURVIVED",f,s.slice(0,70).replace(/\n/g," "),(x.stdout.match(/fail (\d+)/)||[])[1]);});
