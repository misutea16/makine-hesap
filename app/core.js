/* Araç ve soru sayfalarının kodu. Menü, arama, geri bildirim gibi her sayfada olan işler kabuk.js'tedir.
   MHS: sayfanın kendi hesap kodu (bol.js üretir, sayfanın içinde gelir). */
if(typeof MHS==='function')MHS();
/* ---------- durum ---------- */
let store={};try{store=JSON.parse(localStorage.getItem('mh-v2')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('mh-v2',JSON.stringify(store))}catch(e){}};
const state={};
const defaults=t=>{const o={};for(const [,fs] of t.groups)for(const f of fs)o[f.k]=f.d;return o};
const byId=id=>TOOLS.find(t=>t.id===id);
const allF=t=>t.groups.flatMap(g=>g[1]);
/* saklı değerlerde eski sürümden kalmış, artık olmayan seçenek ya da birim varsa varsayılana dönülür */
for(const t of TOOLS){const v=state[t.id]=Object.assign(defaults(t),store[t.id]||{});for(const f of allF(t)){if(Array.isArray(f.o)&&!f.o.includes(v[f.k]))v[f.k]=f.d;const u=v['_u_'+f.k];if(u&&!(FAM[f.u]&&FAM[f.u][u]))delete v['_u_'+f.k]}}
function toSI(t,v){const o={...v};for(const f of allF(t)){const u=v['_u_'+f.k];if(u&&FAM[f.u]&&FAM[f.u][u]&&v[f.k]!==''&&isFinite(v[f.k]))o[f.k]=toBase(f.u,u,v[f.k])}return o}
let cur=null,ro=null;
/* HAZIR: sayfa çizilmiş gelir; değerler örnek değerlerse ilk açılışta form ve sonuç yeniden yazılmaz, yalnız olaylar bağlanır (telefonda açılış hızlanır). */
let HAZIR=false;

/* ---------- araç sayfası ---------- */
function field(t,f){const v=state[t.id][f.k];let o=f.o==='units'?Object.keys(UNITS[state[t.id].cat]):f.o;const id=`${t.id}-${f.k}`;
const isT=(t.txt||[]).includes(f.k);const ctl=isT?`<input id="${id}" data-k="${f.k}" data-t="1" class="tx" value="${esc(v==null?'':String(v))}" autocomplete="off" spellcheck="false">`:o?`<select id="${id}" data-k="${f.k}">${o.map(x=>{const y=trn(x).replace(/_/g,'').replace('e^(bx)','eᵇˣ').replace('x^b','xᵇ').replace('e^(−kt)','e⁻ᵏᵗ');return `<option${y!==String(x)?` value="${esc(x)}"`:''}${x==v?' selected':''}>${esc(y)}</option>`}).join('')}</select>`:`<input id="${id}" data-k="${f.k}" inputmode="decimal" value="${esc(v===''||v==null?'':String(v).replace('.',','))}" autocomplete="off">`;
let uh='';if(f.u&&FAM[f.u]&&!o){const cu=state[t.id]['_u_'+f.k]||f.u;uh=`<select class="us" data-u="${f.k}" aria-label="${esc(f.l).replace(/[_{}]+/g,' ')} birimi">${Object.keys(FAM[f.u]).map(u=>`<option${u===cu?' selected':''}>${esc(u)}</option>`).join('')}</select>`}else if(f.u)uh=`<span>${esc(f.u)}</span>`;
const wide=o&&!isT&&o.some(x=>String(x).length>20);return `<div class="f${wide?' wide':''}"><label for="${id}">${sb(f.l)}</label><div class="box">${ctl}${uh}</div></div>`}
const formHTML=t=>{const vis=f=>!t.show||t.show(state[t.id],f.k);return simge(t.id,t.groups.map(([g,fs])=>{const vf=fs.filter(vis);return vf.length?`<div class="grp"><h2>${esc(g)}</h2>${vf.map(f=>field(t,f)).join('')}</div>`:''}).join(''))};
/* "Dairesel Millerde Burulma: Kayma Gerilmesi…" → kısa ad büyük, ayrıntı altında küçük */
const baslik=s=>{const i=s.indexOf(': ');return i<0?esc(s):`${esc(s.slice(0,i))}<span class="vh">: </span><small>${esc(s.slice(i+2))}</small>`};
function show(t,odak){cur=t;
if(!$('#frm')){$('#app').innerHTML=`<div class="ttl"><p class="crumb"><a href="${BASE}">Hesap araçları</a> › <a href="${BASE}#d${t.course}">${esc(COURSES[t.course])}</a></p><h1>${baslik(t.title)}</h1><p>${simge(t.id,sbx(esc(t.intro)))}</p></div><section class="tool"><div class="sola" id="sola"><form class="inp" id="frm" novalidate><div id="gr">${formHTML(t)}</div><p class="acts"><button type="button" class="btn" id="reset">Örnek değerlere dön</button></p></form></div><div class="sagk"><div class="res" id="res"></div><div id="sek"></div><div class="res" id="coz"></div></div></section><button type="button" class="mini off" id="mini" tabindex="-1" aria-hidden="true"><span id="minil"></span><b id="miniv"></b></button>`}
else if(!HAZIR)$('#gr').innerHTML=formHTML(t);
render();if(odak){const el=document.getElementById(`${t.id}-${odak}`);if(el)el.focus()}}
function bagla(t){const frm=$('#frm');
frm.addEventListener('input',e=>{const el=e.target;if(el.dataset.u){const k=el.dataset.u,f=allF(t).find(x=>x.k===k),old=state[t.id]['_u_'+k]||f.u,x=state[t.id][k];if(x!==''&&isFinite(x))state[t.id][k]=tidy(fromBase(f.u,el.value,toBase(f.u,old,x)));if(el.value===f.u)delete state[t.id]['_u_'+k];else state[t.id]['_u_'+k]=el.value;store[t.id]=state[t.id];save();show(t);const y=document.querySelector(`[data-u="${k}"]`);if(y)y.focus();return}
const k=el.dataset.k;if(!k)return;const sel=el.tagName==='SELECT';state[t.id][k]=sel||el.dataset.t?el.value:(el.value.trim()===''?'':num(el.value));
if(t.id==='birim'&&k==='cat'){const ks=Object.keys(UNITS[el.value]);state.birim.fr=ks[0];state.birim.to=ks[1]}
store[t.id]=state[t.id];save();if(sel)show(t,k);else render()});
frm.addEventListener('submit',e=>e.preventDefault());
$('#reset').addEventListener('click',()=>{state[t.id]=defaults(t);delete store[t.id];save();show(t)});
/* telefonda değer yazarken sonuç görünsün: sonuç kutusu (klavyenin bıraktığı alanda) görünmüyorsa üstte ince bir şerit çıkar */
const m=$('#mini'),vv=window.visualViewport;let raf=0;const bak=()=>{raf=0;const h=$('#hero'),s=$('#sola'),o=document.activeElement;let a=false;if(h&&innerWidth<=960&&!(vv&&vv.scale>1.05)){const H=vv?vv.height:innerHeight,T=vv?vv.offsetTop:0,r=h.getBoundingClientRect(),f=frm.getBoundingClientRect();a=(r.top-T>H-40||r.bottom-T<0)&&f.bottom-T>120&&(f.top-T<60||o.tagName==='INPUT'&&frm.contains(o));m.style.top=T+'px'}m.classList.toggle('off',!a);
s.classList.toggle('yap',innerWidth>960&&s.offsetHeight<innerHeight-32)};const sira=()=>{if(!raf)raf=requestAnimationFrame(bak)};
addEventListener('scroll',sira,{passive:true});addEventListener('resize',sira);frm.addEventListener('focusin',sira);frm.addEventListener('focusout',sira);if(vv){vv.addEventListener('resize',sira);vv.addEventListener('scroll',sira)}sira();
m.addEventListener('click',()=>{const h=$('#hero');if(h)scrollTo({top:h.getBoundingClientRect().top+scrollY-16,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}

function kpi([lab,val,unit,d,sub]){const txt=typeof val==='string'?esc(val):(d<0?sig(val,5):fmt(val,d));return `<div class="kpi"><div class="lab">${sb((lab+(sub?` (${sub})`:'')).replace(/\([^()]{1,24}\)/g,m=>m.replace(/ /g,'\u00a0')))}</div><div class="num${typeof val==='string'&&val.length>14?' txt':''}">${yzd(txt,unit)}</div></div>`}

function render(){const t=cur,v=state[t.id],vis=k=>!t.show||t.show(v,k);let r,bad=[];
for(const [,fs] of t.groups)for(const f of fs){if(!vis(f.k)||f.o||(t.txt||[]).includes(f.k))continue;const x=v[f.k];if(x===''&&(f.k==='ek'||(t.blank||[]).includes(f.k)))continue;if(x===''||!isFinite(x))bad.push(f.k);else if((t.pos||[]).includes(f.k)&&x<=0)bad.push(f.k)}
document.querySelectorAll('#frm .box').forEach(b=>b.classList.remove('bad'));bad.forEach(k=>{const el=document.getElementById(`${t.id}-${k}`);if(el)el.parentNode.classList.add('bad')});
if(bad.length)r={err:'İşaretli alanlara geçerli (pozitif) bir sayı gir.'};else{try{r=t.calc(toSI(t,v))}catch(e){r={err:'Hesaplanamadı. Girdileri kontrol et.'}}}
if(r.main&&typeof r.main[1]==='number'&&!isFinite(r.main[1]))r={err:'Bu girdilerle sonuç hesaplanamıyor. Sıfır, eksi ya da birbiriyle çelişen değer olup olmadığını kontrol et.'};
if(r.err){$('#res').innerHTML=`<div class="hero" id="hero"><div class="lab">Sonuç</div><div class="num">—</div></div><div class="warn">${esc(r.err)}</div>`;$('#coz').innerHTML='';$('#minil').textContent='Sonuç';$('#miniv').textContent='—';if(ro){ro.disconnect();ro=null}return}
const [ml,mv,mu,dd]=r.main,big=typeof mv==="string"?`<span class="txtv">${esc(mv)}</span>`:dd<0?sig(mv,6):fmt(mv,dd);const md=r.modes?(r.modes.includes(v._dg)?v._dg:r.modes[0]):null,cap=(r.caps&&md?r.caps[md]:r.cap)||t.title;
/* yazı sütunları sola, sayı sütunları sağa yaslanır */
const yz=r.table?r.table.head.map((_,i)=>i>0&&r.table.rows.every(z=>/^[A-Za-zÇĞİÖŞÜçğıöşü][^=]*$/.test(String(z[i])))?' class="s"':''):[],tbl=r.table?`<div class="scroll"><table class="dtab"><thead><tr>${r.table.head.map((h,i)=>`<th${yz[i]}>${sb(h)}</th>`).join('')}</tr></thead><tbody>${r.table.rows.map(row=>`<tr>${row.map((c,i)=>`<td${yz[i]||''}>${sb(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'';
const pin=allF(t).filter(f=>vis(f.k)&&v[f.k]!=='').map(f=>`${sb(f.l.split(', ')[0])}${f.l.includes(', ')?' ('+sb(f.l.split(', ').slice(1).join(', '))+')':''}: <b>${f.o?sbx(esc(trn(v[f.k]))):esc((t.txt||[]).includes(f.k)?trn(v[f.k]):srf(sig(+v[f.k],6)))}${!f.o&&(v['_u_'+f.k]||f.u)?' '+esc(v['_u_'+f.k]||f.u):''}</b>`);
if(!HAZIR)$('#res').innerHTML=simge(t.id,trHTML(`<div class="ponly"><h3>Girdiler</h3><p>${pin.join('; ')}</p></div><div class="hero" id="hero"><div class="lab">${sb(ml)}</div><div class="num">${yzd(big,mu)}</div>${r.tag?`<div class="tag">${sb(r.tag)}</div>`:''}</div>${r.warn?`<div class="warn">${sb(r.warn)}</div>`:''}${r.kpis.length?`<div class="kpis">${r.kpis.map(kpi).join('')}</div>`:''}${r.extraBtn?`<div><button class="btn pri" id="xbtn" type="button">${esc(r.extraBtn[0])}</button></div>`:''}${tbl}${cmpHTML(r.cmp)}${r.draw?`${r.modes?`<div class="dtabs" role="tablist" aria-label="Diyagram">${r.modes.map(m=>`<button type="button" role="tab" class="dt" aria-selected="${m===md}" data-dg="${esc(m)}">${esc(m)}</button>`).join('')}</div>`:''}<div class="fig${r.tall?' tall':''}" id="fig"><svg id="svg" role="img" aria-label="${esc(cap)}"></svg></div><p class="figcap">${sb(cap)}</p>`:r.html?`<div>${r.html()}</div><p class="figcap">${sb(r.cap||"")}</p>`:''}`));
/* çizimi olmayan araçlarda araya (#sek) konunun şekli girer; onu derleyici yerleştirir (prerender.js) */
if(!HAZIR)$('#coz').innerHTML=simge(t.id,trHTML(r.steps.length?`<section class="steps"><h2>Adım adım çözüm</h2>${tblChips(t.id)}${stepsHTML(r.steps,t.id)}<div class="cozk"><button class="btn" id="copy" type="button">Çözümü kopyala</button><button class="btn" id="share" type="button">Bağlantıyı kopyala</button><button class="btn" id="prn" type="button">Yazdır / PDF</button><button class="btn" data-fb="Hata bildirimi" type="button">Hata bildir</button></div></section>`:''));
$('#minil').innerHTML=simge(t.id,sb(ml));$('#miniv').textContent=dzl((typeof mv==='string'?mv:big)+(mu?' '+mu:''));
if(ro){ro.disconnect();ro=null}
if(r.draw){const svg=$('#svg'),fig=$('#fig');const draw=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W)return;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);try{svg.innerHTML=cizim(t.id,r.draw(W,H,md))}catch(e){svg.innerHTML=''}};ro=new ResizeObserver(draw);ro.observe(fig)}
document.querySelectorAll('.dt').forEach(b=>b.addEventListener('click',()=>{state[t.id]._dg=b.dataset.dg;store[t.id]=state[t.id];save();render();const nb=document.querySelector(`.dt[data-dg="${b.dataset.dg}"]`);if(nb)nb.focus()}));
const x=$('#xbtn');if(x)x.addEventListener('click',r.extraBtn[1]);
const pano=async(b,met,ad)=>{try{await navigator.clipboard.writeText(met);b.textContent='Kopyalandı'}catch(e){prompt('Kopyalamak için seç:',met)}setTimeout(()=>{b.textContent=ad},1600)};
const sh=$('#share');if(sh)sh.addEventListener('click',()=>{const d=defaults(t),p=new URLSearchParams();for(const [k,x] of Object.entries(state[t.id]))if(k!=='_dg'&&x!==d[k]&&x!=null)p.set(k,x);pano(sh,location.origin+location.pathname+(p.toString()?'?'+p:''),'Bağlantıyı kopyala')});
const pr=$('#prn');if(pr)pr.addEventListener('click',()=>window.print());
const cp=$('#copy');if(cp)cp.addEventListener('click',()=>pano(cp,t.title+'\n'+r.steps.map((s,i)=>`${i+1}) ${dzl(trn(s)).replace(/_\{([^}]*)\}/g,'_$1')}`).join('\n'),'Çözümü kopyala'))}

/* ---------- soru sayfası ---------- */
/* öğrenci numarasının hanesi değişince soru ve çözüm yeni değerlerle yazılır */
document.addEventListener('change',e=>{const s=e.target.closest('[data-dig]');if(!s)return;EXDIG[s.dataset.dig]=+s.value;const x=exAll().find(z=>z.id===s.dataset.dig),k=$('#ytui'),ac=k.querySelector('details.sol').open;k.innerHTML=simge(x.h,exMetin(ytuIc(x)));if(ac)k.querySelector('details.sol').open=true;const y=k.querySelector('[data-dig]');if(y)y.focus({preventScroll:true})});
/* "Bu değerlerle araçta aç" */
const aracaGit=(t,v)=>{store[t.id]=Object.assign(defaults(t),v);save();location.href=BASE+t.slug+'/'};
document.addEventListener('click',e=>{const j=e.target.closest('[data-exj]');if(j){const o=JSON.parse(j.dataset.exj);aracaGit(byId(o.t),o.v);return}const b=e.target.closest('[data-ex]');if(b){const [tid,i]=b.dataset.ex.split(':');aracaGit(byId(tid),EX[tid][+i].v)}});
function soru(id){const x=exAll().find(z=>z.id===id);if(!x||x.e.ytu)return;const r=exSolve(x),fig=$('#exfig');if(!r.draw||!fig)return;let md=r.modes?r.modes[0]:undefined;const svg=$('#exsvg'),draw=()=>{const W=fig.clientWidth,H=fig.clientHeight;if(!W)return;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);try{svg.innerHTML=cizim(x.t.id,r.draw(W,H,md))}catch(e){svg.innerHTML=''}};new ResizeObserver(draw).observe(fig);
document.querySelectorAll('[data-exdg]').forEach(b=>b.addEventListener('click',()=>{md=b.dataset.exdg;document.querySelectorAll('[data-exdg]').forEach(z=>z.setAttribute('aria-selected',String(z===b)));$('#excap').textContent=r.caps[md];svg.setAttribute('aria-label',r.caps[md]);draw()}))}

/* ---------- tablo pencereleri: içerik (tablo.js) yalnız bir tablo açılınca indirilir ---------- */
function tblYukle(id){const s=document.createElement('script');s.src=BASE+TBLJS;s.onload=()=>{TABLES.forEach(t=>{const y=MH_TBL[t.id];if(y){t.h=y.h;t.d=y.d}});tblOpen(id)};s.onerror=()=>{location.href=BASE+'tablolar/#'+id};document.head.appendChild(s)}
function tblOpen(id){const t=TABLES.find(z=>z.id===id);if(!t)return;if(!t.h){tblYukle(id);return}let d=$('#tdlg');if(!d){d=document.createElement('dialog');d.id='tdlg';d.className='tdlg';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})}d.innerHTML=`<header><h2><span class="tno">${t.k} ${t.no}</span>${esc(t.t)}</h2><button type="button" class="btn" data-close>Kapat</button></header><div class="tbody"><p class="tdesc">${t.d}</p>${t.h()}<p class="tused"><a href="${BASE}tablolar/#${t.id}">Bütün tablolar ve diyagramlar</a></p></div>`;if(d.showModal)d.showModal();else d.setAttribute('open','')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-tbl]');if(b){e.preventDefault();tblOpen(b.dataset.tbl)}});

/* ---------- açılış ---------- */
{const t=byId(START);
if(t){const pf=$('#frm'),ps=new URLSearchParams(location.search),fs=allF(t),v=state[t.id];
/* betik gelmeden hazır formda değiştirilen değerleri koru */
if(pf){let ch=0;pf.querySelectorAll('[data-k]').forEach(el=>{const k=el.dataset.k;if(!fs.some(z=>z.k===k))return;if(el.tagName==='SELECT'){const o=el.options[el.selectedIndex];if(o&&!o.defaultSelected){v[k]=el.value;ch=1}}else if(el.value!==el.defaultValue){v[k]=el.dataset.t?el.value:(el.value.trim()===''?'':num(el.value));ch=1}});if(ch){store[t.id]=v;save()}}
/* paylaşılan bağlantıdaki değerler */
for(const [k,x] of ps){const f=fs.find(z=>z.k===k);if(f){if(f.o){if(f.o==='units'||f.o.includes(x))v[k]=x}else if((t.txt||[]).includes(k))v[k]=x.slice(0,2000);else if(x==='')v[k]='';else{const n=num(x);if(isFinite(n))v[k]=n}}else if(k.startsWith('_u_')&&fs.some(z=>'_u_'+z.k===k))v[k]=x}
HAZIR=!!pf&&!!$('#hero')&&JSON.stringify(v)===JSON.stringify(defaults(t));show(t);HAZIR=false;bagla(t);
/* geri bildirim penceresine sayfadaki değerler eklenir */
window.MH_CTX=()=>({arac:t.name,girdiler:Object.entries(state[t.id]).filter(([k])=>!k.startsWith('_')).map(([k,x])=>k+'='+x).join(', ')})}
else if(String(START).startsWith('ornek-'))soru(START.slice(6))}
