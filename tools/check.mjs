import {SOURCES as S} from '../js/sources.js'; import * as a from '../js/data1.js'; import * as b from '../js/data2.js';
let q=0,f=0,us=0,used=new Set,bad=[],ids=new Set,len=0,lt=0;
for(const [n,T] of Object.entries({...a,...b})) for(const t of T){ const [id,,Q,F]=t; if(ids.has(id))bad.push('dup '+id); ids.add(id);
 for(let l=1;l<=5;l++) if(!Q.some(x=>x[0]===l)) bad.push(id+' keine Stufe '+l);
 for(const c of Q){q++; const [,qq,o,e,s,u]=c; if(!S[s])bad.push(qq); used.add(s); if(u){us++;const k=u[1]; if(!S[k])bad.push('US '+qq); used.add(k)} if(o.length<2||o.length>4||new Set(o).size!==o.length||!e)bad.push('opt '+qq); len++; if(o[0].length>1.3*Math.max(...o.slice(1).map(x=>x.length)))lt++;}
 for(const c of F){f++; if(!S[c[2]])bad.push(c[0]); used.add(c[2]); if(c[3]){us++; if(!S[c[3][1]])bad.push(c[0]); used.add(c[3][1])}}
}
console.log({q,f,us,topics:ids.size,bad,unused:Object.keys(S).filter(k=>!used.has(k)),correctMuchLonger:lt});
