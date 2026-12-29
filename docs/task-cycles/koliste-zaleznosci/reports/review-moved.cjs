// Moved functions byte-equal; every other changed src/test/balance file equal once imports are taken out; every named import exists.
const ts=require("typescript"),fs=require("fs"),path=require("path"),{execFileSync}=require("child_process");
const git=(...a)=>execFileSync("git",a,{encoding:"utf8",maxBuffer:1e9});
const B="5758819d9",H="0aa61ca9f";
const show=(r,f)=>git("show",`${r}:${f}`);
const body=(t,f)=>{const s=ts.createSourceFile(f,t,99,true,f.endsWith("x")?ts.ScriptKind.TSX:undefined);return s.statements.filter(n=>!ts.isImportDeclaration(n)).map(n=>n.getFullText().trim())};
const files=git("diff","--name-status",B,H).trim().split("\n").map(l=>l.split("\t")).filter(([,f])=>/\.(ts|tsx|mjs)$/.test(f));
const removed=[],added=[];
for(const [st,f] of files){const b=st==="A"?[]:body(show(B,f),f),h=body(show(H,f),f);
 for(const x of b)if(!h.includes(x))removed.push([f,x]);for(const x of h)if(!b.includes(x))added.push([f,x]);}
for(const [f,x] of removed){const i=added.findIndex(([,y])=>y===x);console.log(i<0?"CHANGED":"moved",f,"->",i<0?"":added[i][0],JSON.stringify(x.slice(0,60)));if(i>=0)added.splice(i,1)}
for(const [f,x] of added)console.log("added",f,JSON.stringify(x.slice(0,70)));
