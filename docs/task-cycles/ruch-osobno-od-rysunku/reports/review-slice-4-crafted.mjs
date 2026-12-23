import { readFileSync } from "node:fs"; import { crc32 } from "node:zlib";
import { checkPng as check } from "../../scripts/png-check.mjs";
const chunk=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4,'latin1');d.copy(b,8);b.writeUInt32BE(crc32(b.subarray(4,8+d.length)),8+d.length);return b};
for(const f of ['craftsman-bodies.png','craftsman-arms.png']){const g=readFileSync('assets/sprites/'+f);const iend=g.length-12;
 const cases={untouched:g,text:Buffer.concat([g.subarray(0,33),chunk('tEXt',Buffer.from('a\0b')),g.subarray(33)]),trailing:Buffer.concat([g,Buffer.from('<script>')]),truncated:g.subarray(0,iend),svg:Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'),idatTail:(()=>{const n=g.readUInt32BE(33);const d=g.subarray(41,41+n);return Buffer.concat([g.subarray(0,33),chunk('IDAT',Buffer.concat([d,Buffer.from('hidden')])),g.subarray(iend)])})()};
 for(const [k,b] of Object.entries(cases)){let r='accepted';try{check(b,f)}catch(e){r='refused: '+e.message}console.log(f,k,r)}}
