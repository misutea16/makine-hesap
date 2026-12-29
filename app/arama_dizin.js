// Site içi aramanın dizinini üretir (build_site.py çağırır): araçlar, konu özetleri ve bölümleri, tablolar, örnek ve sınav soruları.
// Çıktı: {d: ders adları, v: [[tür, ad, adres, ders no, anahtar sözcükler], …]}
const G=JSON.parse(require('fs').readFileSync(0,'utf8'));
const src=Object.keys(G.veri).map(a=>`const ${a}=${G.veri[a]};`).join('')+'\n'+[G.lib,G.neden,G.araclar,G.tablolar,G.ornekler,G.anahtar].join('\n')+`
;JSON.stringify((()=>{
const DUR=new Set('ve ile icin bir bu de da ki ya veya olan olarak gibi her en cok daha ise ne kadar olur eder edilir bulunur bulunuz hesapla hesaplayiniz verilen gore uzerinde arasinda sonra once hangi nasil neden iki uc tek ayni farkli az buyuk kucuk ilk son toplam kabul edilmektedir etmektedir degeri degerleri yaklasik ancak ayrica bunun olmasi oldugu yalniz sekildeki hattin sicaklikta basincta genis uzun cm mm kn mpa kpa kj/kg w/m2 kg/m3 kg/s m3/h l/s m2 cm2 kw nm rad'.split(' '));
/* adda zaten geçen sözcükler anahtara yazılmaz */
const soz=(ad,n,...m)=>{const v=new Set(araNorm(ad).split(' '));return [...new Set(araNorm(m.join(' ')).split(' '))].filter(w=>w.length>n&&!v.has(w)&&!DUR.has(w)&&!/^[\\d.%]+$/.test(w)).join(' ')};
const v=[];
for(const t of TOOLS)v.push(['a',t.name,t.slug+'/',t.course,soz(t.name,1,t.title,t.desc,KW[t.id]||'','formül',COURSES[t.course])]);
for(const s of SOZEL){v.push(['k',s.title,s.slug+'/',s.course,soz(s.title,1,s.desc,COURSES[s.course])]);
 s.sec.forEach(([b,h],i)=>{const kalin=[...h.matchAll(/<(b|th|h3|i)>(.*?)<\\/\\1>/g)].map(m=>m[2]).join(' ')+' '+[...h.matchAll(/<tr><td>(.*?)<\\/td>/g)].map(m=>m[1]).join(' ');v.push(['b',b.replace(/_/g,''),s.slug+'/#sz'+i,s.course,soz(b,1,COURSES[s.course],kalin).split(' ').slice(0,90).join(' ')])})}
for(const s of SOZEL)if(SZFORM[s.id])v.push(['b',COURSES[s.course]+' formülleri',s.slug+'/#szformul',s.course,soz(COURSES[s.course]+' formülleri',1,'formül listesi',SZFORM[s.id].map(g=>g[0]+' '+g[1].map(r=>r[0]).join(' ')).join(' '))]);
for(const t of TABLES)v.push(['t',t.t,'tablolar/#'+t.id,-1,soz(t.t,1,t.k,t.d)]);
for(const x of exAll())v.push([x.e.lv?'s':'o',x.e.t,'ornekler/'+x.slug+'/',x.t.course,soz(x.e.t,2,x.t.name,String(x.e.q).slice(0,170).replace(/\\S*$/,''))]);
return {d:COURSES,v}})())`;
process.stdout.write(require('vm').runInNewContext(src,{console,document:{},localStorage:{getItem(){return null},setItem(){}},window:{}}));
