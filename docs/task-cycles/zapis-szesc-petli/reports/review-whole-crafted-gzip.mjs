// Crafted gzip bodies, with no session, against the guards of the built server.
import { createServer } from "node:http";
import http from "node:http";
import { gzipSync } from "node:zlib";
import { performance } from "node:perf_hooks";
import express from "express";
import { mutationGuards } from "../../../../dist/server/transport.js";
const O="https://game.example";
const app=express();
app.put("/s",...mutationGuards(O,512*1024,{gzip:true}),(q,r)=>r.json({n:JSON.stringify(q.body).length}));
app.use((e,q,r,n)=>r.status(e.status??500).json({type:e.type,code:e.code,status:e.status}));
const s=createServer(app);await new Promise(r=>s.listen(0,"127.0.0.1",r));
const port=s.address().port;
function send(chunks,enc="gzip"){return new Promise((res,rej)=>{
 const t=performance.now(),c=process.cpuUsage();
 const q=http.request({port,host:"127.0.0.1",path:"/s",method:"PUT",headers:{Origin:O,"Content-Type":"application/json","Content-Encoding":enc}},a=>{let b="";a.on("data",d=>b+=d).on("end",()=>{const u=process.cpuUsage(c);res({status:a.statusCode,b:b.slice(0,120),ms:Math.round(performance.now()-t),cpu:Math.round((u.user+u.system)/1000),rss:Math.round(process.memoryUsage().rss/1e6)})})});
 q.on("error",rej);
 (async()=>{for(const x of chunks){if(!q.write(x))await new Promise(r=>q.once("drain",r));}q.end();})();
});}
const MB=1<<20;
const body=Buffer.from('{"a":1}');
const good=gzipSync(body);
const hdr=good.subarray(0,10);
function* rep(pre,unit,total,post){if(pre)yield pre;const n=Math.floor(MB/unit.length);const b=Buffer.concat(Array(n).fill(unit));for(let i=0;i<total;i++)yield b;if(post)yield post;}
const empty=gzipSync(Buffer.alloc(0));
const stored=Buffer.from([0,0,0,0xff,0xff]);
const cases={
 "plain good":()=>[good],
 "100 MB identity":["identity",()=>rep(null,Buffer.alloc(1024,32),100)],
 "100 MB empty members":()=>rep(null,empty,100,good),
 "100 MB empty stored blocks":()=>rep(hdr,stored,100,good.subarray(10)),
 "100 MB header name":()=>rep(Buffer.from([31,139,8,8,0,0,0,0,0,3]),Buffer.alloc(1024,65),100,Buffer.concat([Buffer.from([0]),good.subarray(10)])),
 "100 MB trailing zeros":()=>rep(good,Buffer.alloc(1024),100),
 "200 MB bomb":()=>[gzipSync(Buffer.alloc(200*MB,32))],
 "nested arrays 512K":()=>[gzipSync("[".repeat(262000)+"]".repeat(262000))],
 "garbage after":()=>[Buffer.concat([good,Buffer.from("garbage")])],
 "magic after":()=>[Buffer.concat([good,Buffer.from([31,139,1,2,3])])],
 "empty body":()=>[],
 "empty gzip":()=>[empty],
 "reserved method":()=>[Buffer.from([31,139,9,0,0,0,0,0,0,3,1,2,3])],
};
for(const[k,v]of Object.entries(cases)){const[enc,f]=Array.isArray(v)?v:["gzip",v];try{console.log(k,JSON.stringify(await send(f(),enc)));}catch(e){console.log(k,"client error",e.code)}}
s.close();
