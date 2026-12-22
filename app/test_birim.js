// Birim dönüştürücü: her türdeki her birim çifti için sonuç, bağımsız çarpanlarla ve çözüm adımlarındaki sayılarla karşılaştırılır.
// Çalıştır: node test_birim.js
const fs=require('fs');const D=__dirname+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
let n=0,h=0;const ok=(c,m)=>{n++;if(!c){h++;if(h<12)console.log('HATA:',m)}};
const T=TOOLS.find(t=>t.id==='birim');
// '1.234,5' ve '9,40×10⁻⁴' yazımını sayıya çevir
const US='⁰¹²³⁴⁵⁶⁷⁸⁹';const say=s=>{s=s.trim().replace(/−/g,'-');const m=s.match(/^(-?[\\d.,]+)×10([⁻]?)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/);const f=x=>parseFloat(x.replace(/\\./g,'').replace(',','.'));
 if(m)return f(m[1])*10**((m[2]?-1:1)*+[...m[3]].map(c=>US.indexOf(c)).join(''));return f((s.match(/^-?[\\d.,]+/)||['NaN'])[0])};
const hesap=e=>Function('return '+e.replace(/\\./g,'').replace(/,/g,'.').replace(/−/g,'-').replace(/×/g,'*'))();
const yakin=(a,b,t=2e-4)=>Math.abs(a-b)<=t*Math.max(Math.abs(a),Math.abs(b),1e-300);
// NIST SP 811 karşılıkları (UNITS tablosundan ayrı yazıldı)
const REF=[['Basınç','psi','kPa',6.894757],['Basınç','atm','bar',1.01325],['Basınç','mmHg','Pa',133.3224],['Güç','hp (mekanik)','W',745.6999],['Güç','PS (metrik)','W',735.4988],['Enerji','Btu','kJ',1.055056],['Enerji','kWh','MJ',null],['Kuvvet','lbf','N',4.448222],['Kuvvet','kgf','N',9.80665],['Tork','lbf·ft','N·m',1.355818],['Uzunluk','mi','km',1.609344],['Hız','knot','km/h',1.852],['Hacim','gal (ABD)','L',3.785412],['Kütle','lbm','g',453.59237],['Isı taşınım katsayısı','Btu/h·ft²·°F','W/m²·K',5.678263],['Özgül ısı','Btu/lbm·°F','kJ/kg·K',4.1868],['Dinamik viskozite','cP','Pa·s',.001]];
for(const [c,a,b,k] of REF){if(k==null)continue;const r=T.calc({cat:c,val:1,fr:a,to:b}).main[1];ok(yakin(r,k,2e-6),c+' 1 '+a+' = '+r+' '+b+' (beklenen '+k+')')}
for(const [a,b,x,y] of [['°F','°C',350,176.6667],['°C','°F',-40,-40],['°C','K',25,298.15],['K','°F',300,80.33],['°R','K',540,300],['°F','°R',0,459.67],['°C','°R',0,491.67]]){const r=T.calc({cat:'Sıcaklık',val:x,fr:a,to:b}).main[1];ok(Math.abs(r-y)<1e-3,x+' '+a+' → '+r+' '+b)}
for(const [cat,U] of Object.entries(UNITS)){const ks=Object.keys(U);ok(cat==='Sıcaklık'||BSYM[cat],cat+' simgesi yok');
 for(const fr of ks)for(const to of ks)for(const x of cat==='Sıcaklık'?[350,-10,0,25.5]:[1,7.5,12000,.032]){const o=T.calc({cat,val:x,fr,to}),r=o.main[1],S=o.steps,et=cat+' '+x+' '+fr+'→'+to;
  ok(S.length>0&&!S.some(s=>/NaN|undefined|Infinity|—/.test(s)),et+' adım bozuk: '+S.join(' | '));if(fr===to){ok(yakin(r,x)||Math.abs(r-x)<1e-9,et+' aynı birim');continue}
  if(cat==='Sıcaklık'){const p=S[0].split(' = ');ok(Math.abs(hesap(p[p.length-2])-r)<.011,et+' formül '+p[p.length-2]+' ≠ '+r);ok(Math.abs(say(p[p.length-1])-r)<.0051,et+' yazılan sonuç');
   const q=S[1].split(' = ');ok(Math.abs(hesap(q[q.length-2])-x)<.02&&Math.abs(say(q[q.length-1])-x)<.0051,et+' ters kontrol '+q.join(' = '))}
  else for(const s of S){const son=s.split(' → ').pop().split(' = '),y=say(son[son.length-1]),e=son[son.length-2];const [a,op,b]=e.split(/ ([×/]) /);const d=op==='×'?say(a)*say(b):say(a)/say(b);ok(yakin(d,y),et+' adımdaki işlem: '+e+' = '+d+', yazılan '+y);
   if(/^Hedef|^Tek/.test(s))ok(yakin(y,r,6e-5),et+' '+s+' ≠ '+r);if(/^Ters/.test(s))ok(yakin(y,x,6e-5),et+' '+s)}}}
const nt=Object.keys(UNITS).length,nb=Object.values(UNITS).reduce((a,u)=>a+Object.keys(u).length,0);ok(T.desc.includes(nt+' türde '+nb+' birim'),'tanıtım sayısı: '+T.desc);
console.log('birim: '+n+' kontrol, hata '+h+' ('+nt+' tür, '+nb+' birim)');process.exitCode=h?1:0;`);
