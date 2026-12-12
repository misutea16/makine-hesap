const fs=require('fs');const D='/home/claude/paket/app/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','examples.js','tables.js','ytu.js','ytu2.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
const out=[];const all=exAll().filter(x=>x.e.ytu);const T2=['Ara soğutmalı','Kojenerasyon','Flaş odalı','Otto çevrimi: verim','Termal gerilme','Rijit çubuğu','İki ucu ankastre','Pratt','Kasnak','Döner silindirli','Yüzen blok','Düz levhada','Toplu kütle','Adyabatik buhar','Su buharıyla','Konsol kirişte','Boyut analizi','Zıt yönde','Yakınsak','Laminer rüzgâr','Su jetiyle','Kendi ekseni'];const news=all.filter(x=>T2.some(s=>x.e.t.startsWith(s)));
for(const x of news){for(let d=0;d<10;d++){const {V,R}=ytuSolve(x.e,d);const o={t:x.e.t,d,V,k:{}};R.forEach((r,i)=>(r.kpis||[]).forEach(k=>o.k[k[0]]=k[1]));const bad=JSON.stringify(R).match(/NaN|Infinity/);if(bad)o.bad=1;out.push(o)}}
console.log(JSON.stringify(out));`);
