import {readFileSync as r,writeFileSync as w} from "node:fs";import {spawnSync} from "node:child_process";
import {readPicture,writePicture} from "./wt/.claude/skills/loop2-scene-art/image.mjs";
const F="dist/browser/sim/data/figures.js",P="assets/sprites/craftsman-parts.png";
const run=()=>{const o=spawnSync(process.execPath,["--test","--test-concurrency=3","tests/mage-sprites.test.mjs","tests/craftsman-sprites.test.mjs","tests/view/scene-figure.test.mjs"],{encoding:"utf8"}).stdout;return o.match(/^. (pass|fail) \d+/gm).join(" ")+" | "+[...new Set(o.match(/^✖ .*/gm)??[])].slice(0,3).join(" ; ")};
console.log("unbroken",run());
const src=r(F,"utf8"),i=src.indexOf("CRAFTSMAN_PARTS =");
const text=(n,a,b)=>{const j=src.indexOf(a,i);if(j<0)throw n;w(F,src.slice(0,j)+b+src.slice(j+a.length));console.log(n,run());w(F,src)};
text("near shoulder","nearShoulder: { x: 18, y: 24 }","nearShoulder: { x: 18, y: 25 }");
text("leg box","bottom: 32","bottom: 31");
const c=src.indexOf("craftsman: {",i);{const t=src.slice(c).replace("cell: 4,","cell: 88,").replace("cell: 8,","cell: 4,").replace("cell: 88,","cell: 8,");w(F,src.slice(0,c)+t);console.log("legs exchanged",run());w(F,src)}
const b=r(P),p=readPicture(P);const k=p.data.findIndex((v,n)=>n%4===3&&v>0);p.data[k-1]^=8;writePicture(P,p);console.log("one pixel",run());w(P,b);
