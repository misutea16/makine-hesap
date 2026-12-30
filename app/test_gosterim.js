// Gösterim testleri: alt/üst indisler, yüzde ve eksi işareti, "neden" satırları, metin girdilerinde ondalık virgül,
// sınır durumları (pH, Fe-C) ve SEKIL2 çizimleri (her rakam çeşidinde NaN yok, etiketler çerçevede).
const fs=require('fs');const D=__dirname+'/';const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
const J=f=>JSON.parse(fs.readFileSync(D+f));const STEAM=J('steam.json'),IF97=J('if97.json'),R134=J('r134a.json');
const F=['lib.js','neden.js',...['',2,3,4,5,6,7,8,9,10].map(n=>'tools'+n+'.js'),'tables.js','examples.js',...['',2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(n=>'ytu'+n+'.js'),'sekil2.js','ornek2.js','ornek3.js','ornek4.js','ornek5.js','ornek6.js','sozel.js'];
eval(F.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+`
let n=0,h=0;const chk=(ok,...a)=>{n++;if(!ok){h++;console.log('HATA',...a)}};const es=(a,b,ad)=>chk(a===b,ad,'beklenen',JSON.stringify(b),'gelen',JSON.stringify(a));
const T=id=>TOOLS.find(t=>t.id===id),def=t=>Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d])),calc=(id,o)=>{const t=T(id);return t.calc(Object.assign(def(t),o))};
/* 1) alt ve üst indis */
es(sb('w_net = 5'),'w<sub>net</sub> = 5','altindis');
es(usx('e^(−t/τ)'),'e<sup>−t/τ</sup>','üs parantez');
es(usx('d^2'),'d<sup>2</sup>','üs sayı');
es(simge('yorulma','<b>Rm</b> = 5'),'<b>R<sub>m</sub></b> = 5','araca özel simge');
chk(simge('yorulma','<svg><text x="1">σmax = 5</text></svg>').includes('<tspan'),'SVG içinde simge');
es(simge('yorulma','<select><option>Rm</option></select>'),'<select><option>Rm</option></select>','option korunur');
es(kfs('CO2'),'CO₂','kimyasal formül');
/* 2) yüzde, eksi, sondaki sıfır */
es(dzl('a + -3b'),'a − 3b','artı eksi');
chk(!/\\d %/.test(dzl(trn('Verim = 85 %'))),'yüzde önde',dzl(trn('Verim = 85 %')));
/* 3) başlıklı her çözüm adımının bir nedeni var */
{const eks=new Set();const bak=(id,st)=>{for(const s of st||[]){const {title}=stepParts(s);if(title&&!title.includes('=')){n++;if(!stepWhy(title,id))eks.add(id+': '+title)}}};
for(const t of TOOLS){let r;try{r=t.calc(def(t))}catch(e){r=null}chk(r&&!r.err,'varsayılan değerle hesaplanmıyor',t.id,r&&r.err);if(r)bak(t.id,r.steps)}
for(const x of exAll())if(!x.e.ytu){let r;try{r=exSolve(x)}catch(e){}if(r)bak(x.t.id,r.steps)}
chk(!eks.size,'nedeni yazılmamış adım',[...eks].slice(0,5))}
es(stepWhy('Diş dolgunluğu','kilavuz'),'Açılan dişin, temel profildeki en büyük derinliğe oranıdır.','en uzun başlık eşleşmesi');
chk(stepWhy('Metan oranı','biyogaz')!==stepWhy('Metan','biyogaz'),'metan oranı nedeni');
es(simge('yorulma','<b>3Rm</b> 2σm Δσa'),'<b>3R<sub>m</sub></b> 2σ<sub>m</sub> Δσ<sub>a</sub>','rakam ve Δ sonrasında simge');
es(szSim('termo','Σṁgiriş = Σṁçıkış, TH’de c’yf'),'Σṁ_{giriş} = Σṁ_{çıkış}, T_{H}’de c’yf','sözel soruda simge');
for(const t of TOOLS)chk(!/undefined|NaN/.test(t.theory),'anlatımda undefined',t.id);
for(const s of SOZEL)for(const q of [...s.quiz.flatMap(q=>[q[0],q[3],...q[1]]),...s.open.flat()])chk(!/undefined/.test(szSim(s.id,q)),'sözelde undefined',s.id);
/* 4) adımlarda ham alt çizgi veya ham üs kalmaz */
for(const t of TOOLS){const r=t.calc(def(t)),m=simge(t.id,trHTML(stepsHTML(r.steps,t.id))).replace(/<[^>]+>/g,'');chk(!/[A-Za-zα-ωΑ-Ω]_[A-Za-zα-ω0-9]/.test(m),'ham alt çizgi',t.id,(m.match(/.{12}_.{12}/)||[])[0]);chk(!/NaN|undefined|Infinity/.test(m),'NaN',t.id)}
/* 5) sınır durumları */
const kp=(r,ad)=>{const k=[r.main||[],...(r.kpis||[])].find(k=>String(k[0]).includes(ad));return k&&k[1]},yak=(a,b,t,ad)=>chk(typeof a==='number'&&Math.abs(a-b)<=t,ad,'beklenen',b,'gelen',a);
{const pH=c=>kp(calc('cozelti',{mod:'pH: kuvvetli asit',c}),'pH');yak(pH(1e-8),-Math.log10((1e-8+Math.sqrt(1e-16+4e-14))/2),1e-6,'çok seyreltik asidin pH’ı 7’yi geçmez');yak(pH(.01),2,1e-4,'pH 0,01 M')}
{const o=(C,ad)=>kp(calc('fec',{C}),ad);yak(o(.01,'Ferrit (α) oranı'),100,1e-9,'%0,022 altı tamamen ferrit');yak(o(.4,'Perlit oranı'),(.4-.022)/(.76-.022)*100,1e-6,'%0,4 C perlit');yak(o(3,'Ledeburit'),(3-2.14)/(4.3-2.14)*100,1e-6,'%3 C ledeburit');chk(calc('fec',{C:7}).err,'%6,70 üstü uyarı verir')}
/* metin girdilerinde ondalık virgül ile nokta aynı sonucu verir */
for(const [id,a,b] of [['fonk',{fx:'0,5*x^2'},{fx:'0.5*x^2'}],['kafes',{nd:'0 0; 3 0; 6 0; 1,5 2,5; 4,5 2,5'},{nd:'0 0; 3 0; 6 0; 1.5 2.5; 4.5 2.5'}],['integral',{},{}]]){const x=calc(id,a),y=calc(id,b);chk(!x.err&&!y.err&&JSON.stringify([x.main,x.kpis])===JSON.stringify([y.main,y.kpis]),'ondalık virgül',id)}
/* 6) SEKIL2: her rakam çeşidi */
let sk=0;for(const id in SEKIL2){const x=exAll().find(z=>z.id===id);chk(x,'SEKIL2 örneği yok',id);if(!x)continue;for(const d of x.e.dig?[0,1,2,3,4,5,6,7,8,9]:[null]){const {V}=ytuSolve(x.e,d),G=x.e.giv(V),s=SEKIL2[id],g=s[1](V,figT,G).replace(/<g transform[\\s\\S]*?<\\/g>/g,'');sk++;chk(!/NaN|undefined|Infinity|null/.test(g),'çizim',id,d,(g.match(/.{30}(NaN|undefined|Infinity|null).{10}/)||[])[0]);for(const m of g.matchAll(/<text x="([^"]*)" y="([^"]*)"/g))chk(+m[1]>=0&&+m[1]<=640&&+m[2]>=8&&+m[2]<=s[0]+2,'etiket çerçeve dışında',id,d,m[0])}}
/* 7) örnek metinlerinde "1x", "cos(1t)" gibi yazım kalmaz */
for(const x of exAll())if(x.e.ytu&&x.e.dig)for(const d of [0,3,7]){const {V}=ytuSolve(x.e,d),q=typeof x.e.qf==='function'?x.e.qf(V):'';chk(!/(^|[^\\d,.])1(x₁|x₂|x₃|y″|y′|s²)|\\(1t\\)/.test(q),'1 katsayısı',x.id,d,q.slice(0,90))}
console.log(sk+' çizim denetlendi');console.log(n+' kontrol, '+h+' hata');process.exitCode=h?1:0;
`);
