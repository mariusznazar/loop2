// edges and shades of wolf 3, then crafted input at the reader of variants
import {readPicture} from "../../.claude/skills/loop2-scene-art/image.mjs";
import {readDrawingVariants} from "../../scripts/drawing-variants.mjs";
import {readFileSync,writeFileSync,mkdirSync,cpSync,rmSync} from "node:fs";
import {crc32} from "node:zlib";
const M={fur:["#443e42","#5a5254","#726864","#968a80","#b9ad9d"],mane:["#332f38","#443e47","#5b535a","#7b7274","#a79c94"],pale:["#83735f","#ab9a81","#cdbea3","#e6dbc5","#f7f1e2"],far:["#2c2930","#37333a","#443f45","#524b4f"]};
const D=new Set(Object.values(M).map(m=>m[0]));
const cnt={},edge={},inner={};let e=0;
for(const m of ["idle","run","bite","death"]){const p=readPicture(`.runs/reviewer-2/v/3/${m}.png`);const n=p.width/64;
 for(let f=0;f<n;f++){const at=(x,y)=>{if(x<0||y<0||x>63||y>31)return null;const i=(y*p.width+f*64+x)*4;return p.data[i+3]?"#"+[...p.data.slice(i,i+3)].map(v=>v.toString(16).padStart(2,"0")).join(""):null};
 for(let y=0;y<32;y++)for(let x=0;x<64;x++){const c=at(x,y);if(!c)continue;cnt[c]=(cnt[c]??0)+1;
  if(!at(x-1,y)||!at(x+1,y)||!at(x,y-1)||!at(x,y+1)){e++;if(!D.has(c))edge[c]=(edge[c]??0)+1}}}}
for(const[k,v]of Object.entries(M))console.log(k,v.map(c=>cnt[c]??0).join(" "));
console.log("edge",e,"not darkest of the four",JSON.stringify(edge));
const known={characters:{elementalMage:["idle"]},creatures:{wolf:["idle","run","bite","death"]},things:{},props:[],landscapes:{}};
const chunk=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]);const o=Buffer.alloc(b.length+8);o.writeUInt32BE(d.length,0);b.copy(o,4);o.writeUInt32BE(crc32(b),b.length+4);return o};
const T=".runs/reviewer-2/crafted";
const cases={clean:()=>{},text:w=>{const b=readFileSync(w+"/idle.png");writeFileSync(w+"/idle.png",Buffer.concat([b.subarray(0,33),chunk("tEXt",Buffer.from("a\0b")),b.subarray(33)]))},
 trailing:w=>writeFileSync(w+"/run.png",Buffer.concat([readFileSync(w+"/run.png"),Buffer.from("<script>")])),
 extra:w=>writeFileSync(w+"/notes.txt","x"),html:w=>writeFileSync(w+"/bite.png","<html>"),
 frames:w=>writeFileSync(w+"/variant.json",'{"frames":{"idle":1,"run":7,"bite":5,"death":4}}')};
for(const[k,go]of Object.entries(cases)){rmSync(".runs/reviewer-2/crafted",{recursive:true,force:true});const w=`${T}/creatures/wolf/3`;mkdirSync(w,{recursive:true});cpSync("assets/sprite-variants/creatures/wolf/3",w,{recursive:true});go(w);
 try{readDrawingVariants(T,known);console.log(k,"accepted")}catch(x){console.log(k,"refused:",x.message.slice(-90))}}
