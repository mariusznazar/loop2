// Enlarged side by side: old and new picture of each changed thing, and the new variants, from git blobs.
import { execFileSync } from "node:child_process";
import { inflateSync, deflateSync, crc32 } from "node:zlib";
import { writeFileSync } from "node:fs";
const S=6;
function dec(b){let o=8,d=[],w,h,ct,types=[];while(o<b.length){const l=b.readUInt32BE(o),t=b.toString("latin1",o+4,o+8),c=b.subarray(o+8,o+8+l);types.push(t);if(t==="IHDR"){w=c.readUInt32BE(0);h=c.readUInt32BE(4);ct=[c[8],c[9],c[12]]}if(t==="IDAT")d.push(c);o+=12+l}
 if(ct[0]!==8||ct[1]!==6)throw Error("ct "+ct);const r=inflateSync(Buffer.concat(d));const n=w*4,p=Buffer.alloc(n*h);let i=0;for(let y=0;y<h;y++){const f=r[i++];for(let x=0;x<n;x++){const a=x>3?p[y*n+x-4]:0,u=y?p[(y-1)*n+x]:0,q=x>3&&y?p[(y-1)*n+x-4]:0;let v=r[i++];if(f===1)v+=a;if(f===2)v+=u;if(f===3)v+=(a+u)>>1;if(f===4){const e=a+u-q,A=Math.abs(e-a),B=Math.abs(e-u),C=Math.abs(e-q);v+=A<=B&&A<=C?a:B<=C?u:q}p[y*n+x]=v&255}}return{w,h,p,types,extra:r.length-i}}
const blob=(r)=>execFileSync("git",["show",r],{maxBuffer:1e8});
const rows=[];
const P="assets/sprites/",V="assets/sprite-variants/things/";
for(const f of ["sticks","berry-bush","moss"])rows.push(["0232e292:"+P+f+".png","d82299d2:"+P+f+".png"]);
for(const f of ["dust","fire","fire-small"]){rows.push(["0232e292:"+P+f+".png"]);rows.push(["d82299d2:"+P+f+".png"])}
for(const [k,f] of [["fiber","dry-grass"],["herb","herb"]])rows.push(["d82299d2:"+P+f+".png",...[1,2,3].map(n=>`d82299d2:${V}${k}/${n}/picture.png`)]);
const im=rows.map(r=>r.map(x=>{const d=dec(blob(x));const c=new Set();let semi=0;for(let i=0;i<d.p.length;i+=4){if(d.p[i+3]&&d.p[i+3]<255)semi++;if(d.p[i+3])c.add(d.p.readUInt32BE(i))}console.log(x,d.w+"x"+d.h,d.types.join(),"colours",c.size,"semi",semi,"extra",d.extra);return d}));
const W=Math.max(...im.map(r=>r.reduce((s,d)=>s+d.w+4,4)))*S,H=im.reduce((s,r)=>s+Math.max(...r.map(d=>d.h))+4,4)*S;
const out=Buffer.alloc((W*4+1)*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)out.set([170,180,190,255],y*(W*4+1)+1+x*4);
let y0=4;for(const r of im){let x0=4;for(const d of r){for(let y=0;y<d.h*S;y++)for(let x=0;x<d.w*S;x++){const i=((y/S|0)*d.w+(x/S|0))*4;if(d.p[i+3])out.set([...d.p.subarray(i,i+3),255],(y0*S+y)*(W*4+1)+1+(x0*S+x)*4)}x0+=d.w+4}y0+=Math.max(...r.map(d=>d.h))+4}
const ch=(t,c)=>{const b=Buffer.alloc(12+c.length);b.writeUInt32BE(c.length);b.write(t,4,"latin1");c.copy(b,8);b.writeUInt32BE(crc32(b.subarray(4,8+c.length)),8+c.length);return b};
const ih=Buffer.alloc(13);ih.writeUInt32BE(W);ih.writeUInt32BE(H,4);ih.set([8,6,0,0,0],8);
writeFileSync(process.argv[2],Buffer.concat([Buffer.from("89504e470d0a1a0a","hex"),ch("IHDR",ih),ch("IDAT",deflateSync(out)),ch("IEND",Buffer.alloc(0))]));
