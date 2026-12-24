// Two processes sharing one records directory: one writes and renames as writeSaved, the other reads or writes.
import {writeFileSync,renameSync,readFileSync} from "node:fs";
import path from "node:path";
const [,,role,dir,ms]=process.argv; const f=path.join(dir,"a.record"); const end=Date.now()+Number(ms);
let n=0,errs={}; const text="x".repeat(16000);
while(Date.now()<end){n++;try{ if(role==="read")readFileSync(f,"utf8"); else {const b=`${f}.${process.pid}.tmp`;writeFileSync(b,text);renameSync(b,f);} }catch(e){errs[e.code+" "+e.syscall]=(errs[e.code+" "+e.syscall]??0)+1;}}
console.log(role,n,JSON.stringify(errs));
