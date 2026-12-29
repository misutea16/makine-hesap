// test_app.py için: /tmp/cases.json içindeki durumları araçların calc() fonksiyonuyla çözer.
const fs=require('fs');const D=__dirname+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tools10.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
const cases=JSON.parse(fs.readFileSync(process.argv[2]||'/tmp/cases.json'));const out=[];
for(const c of cases){const t=TOOLS.find(x=>x.id===c.tool);const o={id:c.id,err:null,main:null,kpis:{}};
 try{if(!t)throw new Error('araç yok: '+c.tool);const v={};t.groups.forEach(([n,fs])=>fs.forEach(f=>v[f.k]=f.d));Object.assign(v,c.v);
  const r=t.calc(v);if(r.err)o.err=r.err;else{o.main=r.main[1];(r.kpis||[]).forEach(k=>o.kpis[k[0]]=k[1])}}catch(e){o.err=String(e)}
 out.push(o)}
console.log(JSON.stringify(out));`)
