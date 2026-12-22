import {readFileSync,writeFileSync,mkdirSync,cpSync,readdirSync} from "node:fs";import {crc32} from "node:zlib";import {spawnSync,execSync} from "node:child_process";
const R=".runs/review-slice-3/",wt=R+"wt",src=".runs/craftsman-body";const ok=readFileSync(src+"/body-death.png");
const ch=(t,d)=>{const h=Buffer.alloc(8);h.writeUInt32BE(d.length,0);h.write(t,4,"latin1");const c=Buffer.alloc(4);c.writeUInt32BE(crc32(Buffer.concat([h.subarray(4),d])),0);return Buffer.concat([h,d,c])};
const text=Buffer.concat([ok.subarray(0,33),ch("tEXt",Buffer.from("x\0<script>alert(1)</script>")),ok.subarray(33)]);
const big=Buffer.from(ok);big.writeUInt32BE(100000,16);big.writeUInt32BE(100000,20);big.writeUInt32BE(crc32(big.subarray(12,29)),29);
const cases={"svg as png":Buffer.from("<svg onload=alert(1)/>"),"truncated":ok.subarray(0,ok.length-20),"trailing bytes":Buffer.concat([ok,Buffer.from("<script>")]),"text chunk":text,"huge header":big,"wrong size":readFileSync(src+"/body-idle.png"),"empty":Buffer.alloc(0)};
let i=0;for(const [n,b] of Object.entries(cases)){const d=R+"in"+i++;cpSync(src,d,{recursive:true});writeFileSync(d+"/body-death.png",b);
const r=spawnSync("node",[wt+"/scripts/craftsman-sprites.mjs",d],{encoding:"utf8"});console.log(n,"| exit",r.status,"|",r.stderr.trim().split("\n")[0].slice(0,170),"| changed:",JSON.stringify(execSync(`git -C ${wt} status --short`,{encoding:"utf8"})));}
