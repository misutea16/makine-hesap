const fs=require('fs');const D='/home/claude/paket/app/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','examples.js','tables.js','ytu.js','ytu2.js','ytu3.js','ytu4.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
const out=[];const news=exAll().filter(x=>x.e.ytu&&x.t.course>=8);
for(const x of news){for(let d=0;d<10;d++){const {V,R}=ytuSolve(x.e,d);const o={t:x.e.t,d,V,k:{}};R.forEach(r=>(r.kpis||[]).forEach(k=>o.k[k[0]]=k[1]));if(JSON.stringify(R).match(/NaN|Infinity|undefined/))o.bad=1;const T=(a,b,c,d)=>'<text>'+c+'</text>';const svg=x.e.fig(V,T);if(/NaN|undefined/.test(svg))o.badfig=1;out.push(o)}}
console.log(JSON.stringify(out));`);
