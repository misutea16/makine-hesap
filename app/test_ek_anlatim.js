// ek_anlatim.html (araç sayfalarının devam metinleri): her aracın bölümü var mı, bağlantılar ve sayılar doğru biçimde mi, etiketler kapanıyor mu?
const fs=require('fs');const D=__dirname+'/';const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
const J=f=>JSON.parse(fs.readFileSync(D+f));const STEAM=J('steam.json'),IF97=J('if97.json'),R134=J('r134a.json');
const F=['lib.js',...['',2,3,4,5,6,7,8,9,10].map(n=>'tools'+n+'.js'),'tables.js','examples.js',...['',...Array(14).keys()].map(n=>n===''?'ytu.js':'ytu'+(n+2)+'.js'),'ornek2.js','ornek3.js','ornek4.js','ornek5.js','ornek6.js'];
const ek=fs.readFileSync(D+'ek_anlatim.html','utf8');
eval(F.map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\n'+`const EK={};for(const p of ek.split(/^<!--@ /m).slice(1)){const i=p.indexOf(' -->');const k=p.slice(0,i);if(EK[k])console.log('HATA iki kez:',k),process.exitCode=1;EK[k]=p.slice(i+4).trim()}
for(const t of TOOLS)if(EK[t.id])t.theory=(t.theory||'')+EK[t.id];
`+fs.readFileSync(D+'theory.js','utf8')+'\n'+fs.readFileSync(D+'sozel.js','utf8')+`
let n=0,h=0;const chk=(ok,...a)=>{n++;if(!ok){h++;console.log('HATA',...a)}};
const slug=new Set([...TOOLS.map(t=>t.slug),...SOZEL.map(s=>s.slug),'konu-ozetleri','ornekler','sinavlar','tablolar']);
const say=(s,e)=>[(s.match(new RegExp('<'+e+'[ >]','g'))||[]).length,(s.match(new RegExp('</'+e+'>','g'))||[]).length];
for(const id in EK)chk(byIdT(id),'araç yok:',id);
for(const t of TOOLS){const s=EK[t.id];chk(s,'ek anlatım yok:',t.id);if(!s)continue;
 const x=s.replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&');
 for(const e of ['p','h3','table','tr','td','th','ul','ol','li','b','a','sub','sup'])chk(say(s,e)[0]===say(s,e)[1],t.id,'kapanmayan',e);
 for(const m of s.matchAll(/<table>(.*?)<\\/table>/gs)){const w=[...m[1].matchAll(/<tr>(.*?)<\\/tr>/gs)].map(r=>(r[1].match(/<t[dh]>/g)||[]).length);chk(new Set(w).size===1,t.id,'tablo sütunları eşit değil',w.join())}
 for(const m of s.matchAll(/href="([^"]*)"/g)){const k=/^\\.\\.\\/([a-z0-9-]+)\\/$/.exec(m[1]);chk(k&&slug.has(k[1]),t.id,'bağlantı',m[1])}
 for(const m of x.matchAll(/(?<![\\d.])\\d+\\.\\d{1,2}(?![\\d.])/g))chk(x.slice(m.index-4,m.index)==='k_{c'||/^(3\\.6|4\\.[68]|5\\.[68]|6\\.8|8\\.8|9\\.8|10\\.9|12\\.9|4\\.5)$/.test(m[0]),t.id,'ondalık nokta',x.slice(m.index-15,m.index+20));
 for(const m of x.matchAll(/(?<![\\d.,\\/])\\d{5,}(?![\\d.]*\\d)/g))chk(m[0]==='60000'||/(EN|ISO|DIN|TS) $/.test(x.slice(0,m.index)),t.id,'binlik nokta yok',x.slice(m.index-15,m.index+20));
 chk(!/YTÜ|Yıldız Teknik/i.test(x),t.id,'okul adı');chk(!/(sınız|siniz|sunuz|sünüz|unuz|ünüz|ınız|iniz)(?![a-zçğıöşü])/.test(x),t.id,'siz dili',(x.match(/\\S*(?:sınız|siniz|sunuz|sünüz|unuz|ünüz|ınız|iniz)(?![a-zçğıöşü])/)||[])[0]);
 chk(x.split(/\\s+/).length>=80,t.id,'çok kısa');
 const ham=t.theory.split(/(<[^>]*>)/).filter(p=>p[0]!=='<'&&/_/.test(p));chk(!ham.length,t.id,'ham alt indis',(ham[0]||'').slice(0,60));chk(!/undefined|NaN/.test(t.theory),t.id,'NaN');
 /* kaçışsız < işareti: tarayıcı gösterir ama biçimleyici onu etiket sanıp ardındaki alt indisleri atlar */
 chk(!/<(?![a-zA-Z\\/!])/.test(t.theory),t.id,'kaçışsız <',(t.theory.match(/.{0,30}<(?![a-zA-Z\\/!]).{0,20}/)||[''])[0])}
console.log('ek anlatım: '+n+' kontrol, hata '+h);if(h)process.exitCode=1;
if(process.env.DOK){const u={};for(const t of TOOLS)for(const m of t.theory.slice(-9e9).matchAll(/(\\S{0,4})<sub>([^<]*)<\\/sub>(\\S{0,4})/g))(u[m[2]]=u[m[2]]||new Set()).add(t.id+':'+m[1]+'['+m[2]+']'+m[3]);for(const k in u)console.log(k,'|',[...u[k]].slice(0,3).join('  '))}
`);
