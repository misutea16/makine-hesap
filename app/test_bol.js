// Sayfaların içindeki bölünmüş kod (bol.js) ile bölünmemiş kaynağı (dist/tam.js) karşılaştırır.
// Araçlar: örnek değerler, her seçenek ve rastgele değerlerle; örnekler: çözüm ve çizimle; sınav soruları: 10 hanenin hepsiyle soru ve çözüm HTML'si.
// Önce: python3 build_site.py   Çalıştır: node test_bol.js
const fs=require('fs'),path=require('path'),vm=require('vm');const S=path.join(__dirname,'dist','site');let n=0,h=0;
const hata=m=>{if(++h<=15)console.log('HATA:',m)};
const ctx=()=>{const c={console,window:{},document:{querySelectorAll:()=>[]},localStorage:{getItem:()=>null,setItem(){}},navigator:{},URL};vm.createContext(c);return c};
// iki tarafta da aynı biçimde metne çevrilir
const YARDIM=`;globalThis.cek=(t,r)=>{const o={};for(const k of ['err','main','kpis','steps','table','cap','caps','modes','tag','warn','tall','cmp'])if(r[k]!==undefined)o[k]=r[k];
 o.adim=stepsHTML(r.steps||[],t.id);o.kars=cmpHTML(r.cmp);o.btn=r.extraBtn?r.extraBtn[0]:'';if(r.html)o.html=r.html();
 if(r.draw&&!r.err)o.ciz=(r.modes||[undefined]).map(m=>cizim(t.id,r.draw(620,340,m)));return JSON.stringify(o,(k,v)=>typeof v==='number'&&!isFinite(v)?String(v):v)};
globalThis.cagir=(id,v)=>{const t=TOOLS.find(z=>z.id===id);try{return cek(t,t.calc(Object.assign({},v)))}catch(e){return 'İSTİSNA '+e.name+': '+e.message}};
globalThis.alanlar=id=>{const t=TOOLS.find(z=>z.id===id);return JSON.stringify({g:t.groups,txt:t.txt||[],pos:t.pos||[],ad:[t.id,t.slug,t.name,t.title,t.intro,t.desc,t.course,t.icon],chip:tblChips(id)})};
globalThis.orn=id=>{const x=exAll().find(z=>z.id===id);try{return cek(x.t,exSolve(x))}catch(e){return 'İSTİSNA '+e.name+': '+e.message}};
globalThis.det=(id,d)=>{EXDIG[id]=d;try{const x=exAll().find(z=>z.id===id);return simge(x.h,exMetin(ytuIc(x)))}catch(e){return 'İSTİSNA '+e.name+': '+e.message}};`;
const F=ctx();vm.runInContext(fs.readFileSync(path.join(__dirname,'dist','tam.js'),'utf8')+YARDIM+`
globalThis.ARAC=TOOLS.map(t=>[t.id,t.slug]);globalThis.ORN=exAll().map(x=>[x.id,x.slug,!!x.e.ytu,x.t.id,x.i,x.e.dig?1:0]);globalThis.VV=id=>JSON.stringify(exAll().find(z=>z.id===id).e.v)`,F);
const dosya={};const rd=f=>dosya[f]||(dosya[f]=new vm.Script(fs.readFileSync(path.join(S,f),'utf8'),{filename:f}));const yard=new vm.Script(YARDIM);
const sayfa=yol=>{const s=fs.readFileSync(path.join(S,yol,'index.html'),'utf8'),b=s.slice(s.search(/<body[ >]/));const c=ctx();
 const ic=[...b.matchAll(/<script>(const BASE=[\s\S]*?)<\/script>/g)].map(m=>m[1]);if(ic.length!==1)hata(yol+': sayfa kodu '+ic.length+' parça');
 const src=[...b.matchAll(/<script defer src="[./]*([a-z]+\.js)\?v=/g)].map(m=>m[1]);if(src.slice(-3).join()!=='ortak.js,kabuk.js,cekirdek.js')hata(yol+': betikler '+src);
 vm.runInContext(ic[0],c);src.filter(f=>f!=='cekirdek.js'&&f!=='kabuk.js').forEach(f=>rd(f).runInContext(c));vm.runInContext('MHS()',c);yard.runInContext(c);return c};
const es=(a,b,m)=>{n++;if(a!==b||/ReferenceError/.test(a)){let i=0;while(i<a.length&&a[i]===b[i])i++;hata(m+' … '+a.slice(Math.max(0,i-60),i+90)+'  ≠  '+b.slice(Math.max(0,i-60),i+90))}};
let tohum=20261229;const rs=()=>{tohum=(tohum*1103515245+12345)&0x7fffffff;return tohum/0x7fffffff};
for(const [id,slug] of F.ARAC){const P=sayfa(slug);const A=F.alanlar(id);es(P.alanlar(id),A,id+' alanlar');const a=JSON.parse(A),fs_=a.g.flatMap(g=>g[1]),d=Object.fromEntries(fs_.map(f=>[f.k,f.d]));
 const dene=[d];for(const f of fs_)if(Array.isArray(f.o))for(const o of f.o)dene.push(Object.assign({},d,{[f.k]:o}));
 for(let k=0;k<30;k++){const v=Object.assign({},d);for(const f of fs_){if(Array.isArray(f.o)){if(rs()<.5)v[f.k]=f.o[Math.floor(rs()*f.o.length)]}else if(typeof f.d==='number'&&rs()<.6){const c=.3+rs()*2.2;v[f.k]=Number.isInteger(f.d)&&f.d<50?Math.round(f.d*c):+(f.d*c).toPrecision(4)}}dene.push(v)}
 for(const v of dene)es(P.cagir(id,v),F.cagir(id,v),id+' '+JSON.stringify(v).slice(0,160))}
const na=n;let dgs=0;
for(const [id,slug,ytu,tid,i,dig] of F.ORN){const P=sayfa('ornekler/'+slug);
 if(!ytu){es(P.orn(id),F.orn(id),id+' çözüm');es(vm.runInContext(`JSON.stringify(EX.${tid}[${i}].v)`,P),F.VV(id),id+' değerler');continue}
 for(const k of dig?[0,1,2,3,4,5,6,7,8,9]:[null]){dgs++;es(P.det(id,k),F.det(id,k),id+' hane '+k)}
 /* sorudaki "araçta aç" düğmelerinin araçları sayfada tam bulunmalı */
 for(const m of F.det(id,dig?0:null).matchAll(/data-exj='([^']*)'|data-exj="([^"]*)"/g)){const o=JSON.parse((m[1]||m[2]).replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>'));es(P.alanlar(o.t),F.alanlar(o.t),id+' araç '+o.t)}}
/* tablo pencereleri: sonradan inen içerik, tam kaynaktakiyle aynı olmalı */
{const P=ctx();rd('ortak.js').runInContext(P);rd('tablo.js').runInContext(P);const R=JSON.parse(vm.runInContext('JSON.stringify(TABLES.map(t=>[t.id,t.k,t.no,t.t,t.d,t.h()]))',F)),Q=vm.runInContext('window.MH_TBL',P);
 for(const [id,k,no,t,d,html] of R){const q=Q[id];es(q?JSON.stringify([q.k,q.no,q.t,q.d,q.h()]):'yok',JSON.stringify([k,no,t,d,html]),'tablo '+id)}}
/* boyut sınırı: bir sayfanın indirdiği kod */
const kb=f=>fs.statSync(path.join(S,f)).size/1024;const ort=kb('ortak.js')+kb('cekirdek.js')+kb('kabuk.js');if(ort>100)hata(`ortak.js + cekirdek.js + kabuk.js ${ort.toFixed(0)} KB, sınır 100 KB`);n++;
/* statik sayfadaki soru ve çözüm, tarayıcının yeniden yazacağıyla aynı olmalı (hane 0) */
for(const [id,slug,ytu,,,dig] of F.ORN)if(ytu){const h=fs.readFileSync(path.join(S,'ornekler/'+slug,'index.html'),'utf8');n++;if(!h.includes('<div id="ytui">'+F.det(id,dig?0:null)+'</div>'))hata(id+': statik soru, tarayıcıda yazılandan farklı')}
console.log(`BÖLÜNMÜŞ KOD ${F.ARAC.length} araç, ${F.ORN.length} örnek (${dgs} hane), ortak kod ${ort.toFixed(0)} KB, ${n} karşılaştırma, hata ${h}`);process.exit(h?1:0);
