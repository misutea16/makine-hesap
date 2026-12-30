/* Her sayfada çalışan ortak kod: menü, arama, ders dizini, soru listesi, sözel test, pencereler, çerez tercihi, tema.
   Araç ve soru sayfalarındaki hesap kodu cekirdek.js'tedir. Derleyici ARA ve DEMO yerlerine lib.js'in arama bölümünü ve demo.js'i koyar. */
(()=>{
const $=s=>document.querySelector(s),$$=(s,k)=>[...(k||document).querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/*@ARA*/
/*@DEMO*/
const oku=k=>{try{return localStorage.getItem(k)}catch(e){return null}},yaz=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const dar=()=>innerWidth<=760,darM=()=>innerWidth<=960;

/* ---- menü ---- */
{const yol=location.pathname.replace(/index\.html$/,'');let ilk=1;
$$('#tabs a').forEach(a=>{if(a.dataset.fb||!(a.pathname===yol||(/\/ornekler\/$/.test(a.pathname)&&yol.startsWith(a.pathname))))return;a.setAttribute('aria-current','page');const d=a.closest('details');if(d&&ilk){ilk=0;d.querySelector('summary').setAttribute('aria-current','page')}});
const mb=$('#mnu'),ds=$$('#tabs details');
if(mb)mb.addEventListener('click',()=>{const t=mb.closest('.top'),o=t.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Menüyü kapat':'Menü');mb.lastChild.textContent=o?'Kapat':'Menü';const cd=o&&$('#tabs .dd>summary[aria-current]');if(cd)cd.parentElement.open=true});
/* telefonda ders adları da açılır kapanır */
$$('#tabs .ddh').forEach(h=>{const g=h.parentElement;if(g.querySelector('a[aria-current]'))g.classList.add('op');const tg=e=>{if(!darM())return;e.preventDefault();e.stopPropagation();h.setAttribute('aria-expanded',g.classList.toggle('op'))};if(darM()){h.setAttribute('role','button');h.tabIndex=0;h.setAttribute('aria-expanded',g.classList.contains('op'))}h.addEventListener('click',tg);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')tg(e)})});
ds.forEach(d=>d.addEventListener('toggle',()=>{if(!d.open)return;ds.forEach(o=>{if(o!==d)o.open=false});const m=d.querySelector('.ddm'),r=d.getBoundingClientRect();m.style.left='';if(darM())return;const w=m.offsetWidth;if(r.left+w>innerWidth-8)m.style.left=Math.max(8,innerWidth-8-w)-r.left+'px'}));
const kapat=()=>ds.forEach(d=>{d.open=false});
document.addEventListener('click',e=>{if(!e.target.closest('#tabs details,#mnu'))kapat()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ds.some(d=>d.open)){const s=ds.find(d=>d.open).querySelector('summary');kapat();if($('#tabs').contains(document.activeElement))s.focus()}})}

/* ---- telefonda ders başlıkları: dokununca içerik açılır ---- */
const AK='.ders,.cgrp,.sztoc';
const akAc=(g,o)=>{g.classList.toggle('ac',o);const b=g.querySelector('[data-ak] button');if(b)b.setAttribute('aria-expanded',o)};
/* başlık yalnız dar ekranda düğmedir; telefon yan çevrilince düz başlığa döner */
{const kur=()=>{const d=dar();$$('[data-ak]').forEach(h=>{const v=h.querySelector('button');if(d&&!v){const b=document.createElement('button');b.type='button';b.setAttribute('aria-expanded',h.closest(AK).classList.contains('ac'));while(h.firstChild)b.appendChild(h.firstChild);h.appendChild(b)}else if(!d&&v){while(v.firstChild)h.insertBefore(v.firstChild,v);v.remove()}})};kur();addEventListener('resize',kur);
document.addEventListener('click',e=>{const h=e.target.closest('[data-ak]');if(h&&dar()){const g=h.closest(AK);akAc(g,!g.classList.contains('ac'))}else if(e.target.closest('.sztoc a')&&dar())akAc($('.sztoc'),false)});
/* …/#d3 bağlantısı: ders açık gelsin */
const hd=()=>{const g=/^#d\d+$/.test(location.hash)&&$(location.hash);if(g&&g.matches(AK)&&dar()){akAc(g,true);g.scrollIntoView()}};hd();addEventListener('hashchange',hd)}

/* ---- sitede ara: dizin (arama.js) yalnız ilk aramada indirilir ---- */
let araDiz=null,araBek=null;
function araYukle(f){if(araDiz)return f();if(araBek){araBek.push(f);return}araBek=[f];const s=document.createElement('script'),bit=()=>{const B=araBek;araBek=null;B.forEach(g=>g())};s.src=BASE+ARAJS;s.onload=()=>{const D=window.MH_ARA;araDiz=D.v.map(([t,ad,u,d,a])=>({t,ad,u,d:D.d[d]||'',n:araNorm(ad),a}));bit()};s.onerror=()=>{araDiz=[];bit();araDiz=null};document.head.appendChild(s)}
/* türler: a araç, k konu özeti, b özetin bölümü, t tablo, o örnek soru, s sınav sorusu */
const ARAG=[['Hesap araçları','a',8],['Konu özetleri','kb',6],['Tablolar ve diyagramlar','t',4],['Örnek ve sınav soruları','os',8]];
const araTur=x=>x.t==='k'?'Konu özeti, formüller ve test':x.t==='b'?x.d+' konu özeti':x.t==='t'?'Tablolar':x.t==='s'?x.d+', sınav sorusu':x.d;
function araListe(q){const r=araBul(araDiz||[],q);return ARAG.map(([ad,T,n])=>{const l=r.filter(x=>T.includes(x.t));if(!l.length)return '';return `<h3>${ad} <span>${l.length}</span></h3><ul>${l.slice(0,n).map(x=>`<li><a href="${BASE}${x.u}"><b>${esc(x.ad)}</b><span>${esc(araTur(x))}</span></a></li>`).join('')}</ul>${T==='os'&&l.length>n?`<p><a href="${BASE}ornekler/?q=${encodeURIComponent(q)}">Bu aramaya uyan ${l.length} sorunun hepsini göster</a></p>`:''}`}).join('')}
/* i: arama kutusu, k: sonuç yeri, bos: kutu boşken gösterilecek içerik */
function araCiz(i,k,bos){const q=i.value.trim();if(!q){k.innerHTML=bos||'';k.hidden=!bos;return}araYukle(()=>{if(i.value.trim()!==q)return;k.hidden=false;k.innerHTML=(araDiz.length?araListe(q):'<p class="mut">Arama dizini indirilemedi. İnternet bağlantını denetle.</p>')||'<p class="mut">Buna uyan bir şey yok. Daha kısa ya da başka bir sözcük dene. Aradığın araç sitede yoksa <a href="#" data-fb="Yeni araç / soru isteği">bize yaz</a>.</p>'})}
const araOk=(e,i,k)=>{if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;const L=[i,...$$('li a',k)],n=L.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);if(L[n]){e.preventDefault();L[n].focus()}};
const araGit=(i,k)=>araYukle(()=>{const a=k.querySelector('li a');if(a)a.click();else i.focus()});
const ARABOS='<p class="mut">Örnek: <button type="button" data-araq="kiriş sehimi">kiriş sehimi</button> <button type="button" data-araq="buhar tablosu">buhar tablosu</button> <button type="button" data-araq="yorulma">yorulma</button> <button type="button" data-araq="pompa npsh">pompa npsh</button></p>';
function araAc(){const hq=$('#q');if(hq){hq.focus();hq.select();hq.scrollIntoView({block:'center'});return}let d=$('#ara');if(!d){d=document.createElement('dialog');d.id='ara';d.className='tdlg arad';d.setAttribute('aria-label','Sitede ara');d.innerHTML='<form class="arab" role="search"><input id="araq" type="search" placeholder="Araç, konu, tablo ya da soru" aria-label="Sitede ara" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button type="button" class="btn" data-close>Kapat</button></form><div class="arar" id="arar" aria-live="polite"></div>';document.body.appendChild(d);
const i=$('#araq'),k=$('#arar');d.ciz=()=>araCiz(i,k,ARABOS);
i.addEventListener('input',d.ciz);d.querySelector('form').addEventListener('submit',e=>{e.preventDefault();araGit(i,k)});
d.addEventListener('click',e=>{const b=e.target.closest('[data-araq]');if(b){i.value=b.dataset.araq;i.focus();d.ciz()}else if(e.target===d||e.target.closest('[data-close]')||e.target.closest('a'))d.close()});
d.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();d.close();return}araOk(e,i,k)})}
if(!d.open){if(d.showModal)d.showModal();else d.setAttribute('open','')}const i=$('#araq');i.focus();i.select();d.ciz()}
document.addEventListener('click',e=>{if(e.target.closest('[data-ara]')){e.preventDefault();araAc()}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)&&!e.target.isContentEditable){e.preventDefault();araAc()}});

/* ---- ana sayfa ---- */
if($('#cards')){const q=$('#q'),k=$('#araek'),f=q.form,ciz=()=>araCiz(q,k,'');
q.addEventListener('focus',()=>{araYukle(()=>{});if(q.value.trim())ciz()});q.addEventListener('input',ciz);
f.addEventListener('submit',e=>{e.preventDefault();if(q.value.trim()){ciz();araGit(q,k)}else q.focus()});
f.addEventListener('keydown',e=>{if(e.key==='Escape'){k.hidden=true;q.focus();e.preventDefault()}else araOk(e,q,k)});
document.addEventListener('click',e=>{if(!e.target.closest('.hara'))k.hidden=true});
/* sınıf süzgeci (seçim hatırlanır) */
const B=$$('.fchips [data-yr]'),yil=v=>{B.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.yr===v)));$$('.yil').forEach(y=>{y.hidden=v!==''&&y.dataset.y!==v})};
B.forEach(b=>b.addEventListener('click',()=>{yil(b.dataset.yr);yaz('mh_yr',b.dataset.yr)}));const y0=oku('mh_yr');if(y0&&!location.hash&&B.some(b=>b.dataset.yr===y0))yil(y0);
/* son açılan araçlar */
let son=[];try{son=JSON.parse(oku('mh_son')||'[]')}catch(e){}const L=son.map(i=>$(`.al a[data-id="${i}"]`)).filter(Boolean).slice(0,5);if(L.length>1)$('#hiz').innerHTML='<b>Son açtıkların:</b>'+L.map(a=>` <a href="${esc(a.getAttribute('href'))}">${esc(a.querySelector('b').textContent)}</a>`).join('');
/* kiriş örneği */
const r=$('#dma'),kay=()=>{const d=demoCiz(+r.value);$('#dms').innerHTML=d.svg;$('#dmo').innerHTML=d.ol;r.setAttribute('aria-valuetext',r.value.replace('.',',')+' metre')};r.addEventListener('input',kay);if(+r.value!==DEMO.a)kay();
const P=new URLSearchParams(location.search),p=P.get('q');if(p){q.value=p.slice(0,80);q.focus();ciz()}else if(P.has('ara'))q.focus()}
/* açılan araç "son açtıkların" listesine yazılır (yalnız bu tarayıcıda) */
if($('#frm')&&typeof START==='string'){let s=[];try{s=JSON.parse(oku('mh_son')||'[]')}catch(e){}yaz('mh_son',JSON.stringify([START,...s.filter(i=>i!==START)].slice(0,6)))}

/* ---- soru listeleri: ders seçimi, arama, yalnız sınav soruları ---- */
if($('#exlist')){const qx=$('#qx'),dr=$('#fders'),oe=$('#onlyex'),G=$$('#exlist .cgrp');let U=null;
const suz=()=>{const ox=oe&&oe.getAttribute('aria-pressed')==='true',ac=!!U||dr.value!==''||ox;let n=0;G.forEach(g=>{const c=dr.value===''||g.dataset.c===dr.value;let m=0;$$('.sl',g).forEach(u=>{let t=0;[...u.children].forEach(li=>{const ok=c&&(!ox||li.dataset.lv==='1')&&(!U||U.has(li.firstElementChild.pathname));li.hidden=!ok;if(ok)t++});const z=u.closest('.dz');if(z)z.hidden=!t;m+=t});g.hidden=!m;n+=m;const y=g.querySelector('[data-ak] span');if(m)y.textContent=m+' soru';if(dar())akAc(g,ac&&m>0&&(dr.value!==''||!!U))});$('#exnone').hidden=n>0;$('#excnt').textContent=n+' soru'};
const ara=()=>{const q=qx.value.trim();if(!q){U=null;suz();return}araYukle(()=>{if(qx.value.trim()!==q)return;const k=new URL(BASE,location.href).pathname;U=new Set(araBul(araDiz||[],q).filter(x=>x.t==='o'||x.t==='s').map(x=>k+x.u));suz()})};
qx.addEventListener('focus',()=>araYukle(()=>{}));qx.addEventListener('input',ara);dr.addEventListener('change',suz);if(oe)oe.addEventListener('click',()=>{oe.setAttribute('aria-pressed',String(oe.getAttribute('aria-pressed')!=='true'));suz()});
const p=new URLSearchParams(location.search).get('q');if(p)qx.value=p.slice(0,80);if(qx.value.trim())ara();else if(dr.value)suz()}

/* ---- "Bu sayfada" listesi: okunan bölüm işaretlenir ---- */
{const A=$$('.btoc a,.sztoc a');if(A.length){const H=A.map(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))));let raf=0,son=null;const bak=()=>{raf=0;if(innerWidth<1080)return;let k=-1;H.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<140)k=i});const a=A[k]||null;if(a===son)return;if(son){son.classList.remove('bur');son.removeAttribute('aria-current')}if(a){a.classList.add('bur');a.setAttribute('aria-current','true');const n=a.closest('nav');if(n.scrollHeight>n.clientHeight)n.scrollTop=a.offsetTop-n.clientHeight/2}son=a},s=()=>{if(!raf)raf=requestAnimationFrame(bak)};addEventListener('scroll',s,{passive:true});addEventListener('resize',s);s()}}

/* ---- sözel test. Üç kip var: t bütün sorular, d rastgele 20 soru, y daha önce yanlış cevaplananlar (tarayıcıda saklanır) ---- */
{const ol=$('.szq'),qs=ol?[...ol.children]:[];if(qs.length){
const sc=$('#szscore'),rs=$('#szreset'),ya=$('#szyan'),ts=$('#sztest'),md=$$('.szmod button'),no=ol.dataset.d;
/* soru, metninin özetiyle saklanır; soruların sırası değişse de doğru soru bulunur */
const oz=qs.map(li=>{const t=li.firstElementChild.textContent;let h=5381;for(let i=0;i<t.length;i++)h=(h*33^t.charCodeAt(i))>>>0;return h.toString(36)});
let D={};try{D=JSON.parse(oku('mh_yanlis')||'{}')||{}}catch(e){}
const Y=new Set((D[no]||[]).filter(x=>oz.includes(x)));
const sakla=()=>{if(Y.size)D[no]=[...Y];else delete D[no];yaz('mh_yanlis',JSON.stringify(D))};
const hep=qs.map((_,i)=>i),K={t:{l:hep,c:{}},d:{l:[],c:{}},y:{l:[],c:{}}};let m='t';
const upd=()=>{const {l,c}=K[m],n=l.filter(i=>i in c).length,ok=l.filter(i=>c[i]===+qs[i].dataset.a).length,bit=n>0&&n===l.length;
sc.innerHTML=n?`<b>${ok} / ${n}</b> doğru, <span>${bit?`test bitti, başarı %${Math.round(100*ok/n)}`:`${l.length-n} soru kaldı`}</span>`:'';
rs.hidden=!n;rs.textContent=m==='d'?'Yeni deneme':m==='t'?'Testi baştan çöz':Y.size?'Kalan yanlışlarımı çöz':'Bütün sorulara dön';
ya.hidden=!bit||!Y.size||m==='y';ya.textContent=`Yanlışlarımı tekrar çöz (${Y.size})`;
md.forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.m===m));if(b.dataset.m==='y'){b.hidden=!Y.size&&m!=='y';b.textContent=`Yanlışlarım (${Y.size})`}})};
const ciz=()=>{const {l,c}=K[m],L=new Set(l);qs.forEach((li,i)=>{li.hidden=!L.has(i);const a=+li.dataset.a,s=c[i],v=s!==undefined;$$('button[data-o]',li).forEach(x=>{const o=+x.dataset.o;x.disabled=v;x.classList.toggle('ok',v&&o===a);x.classList.toggle('no',v&&o===s&&s!==a)});li.querySelector('.szx').hidden=!v});upd()};
const kip=(k,yeni)=>{m=k;const q=K[k];if(k==='d'&&(yeni||!q.l.length)){const r=hep.slice();for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1)),t=r[i];r[i]=r[j];r[j]=t}q.l=r.slice(0,20).sort((a,b)=>a-b);q.c={}}if(k==='y'){q.l=hep.filter(i=>Y.has(oz[i]));q.c={}}if(k==='t'&&yeni)q.c={};ciz()};
const basa=()=>ts.scrollIntoView();
md.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.m!==m)kip(b.dataset.m)}));
rs.onclick=()=>{if(m==='y'&&!Y.size)kip('t');else kip(m,true);basa()};ya.onclick=()=>{kip('y');basa()};
qs.forEach((li,i)=>$$('button[data-o]',li).forEach(b=>b.addEventListener('click',()=>{const c=K[m].c;if(i in c)return;c[i]=+b.dataset.o;if(c[i]===+li.dataset.a)Y.delete(oz[i]);else Y.add(oz[i]);sakla();ciz()})));
upd()}}

/* ---- yazdırma: açılır bölümler açık basılır; #fyaz yalnız formülleri yazdırır ---- */
addEventListener('beforeprint',()=>$$('main details').forEach(d=>{d.open=true}));
document.addEventListener('click',e=>{if(e.target.closest('#fyaz')){document.body.classList.add('fyaz');print()}});addEventListener('afterprint',()=>document.body.classList.remove('fyaz'));

/* ---- geri bildirim ---- */
function fbOpen(kind){let d=$('#fbdlg');if(!d){d=document.createElement('dialog');d.id='fbdlg';d.className='tdlg fbdlg';document.body.appendChild(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close]'))d.close()})}
const ctx=window.MH_CTX?window.MH_CTX():{arac:'',girdiler:''},kinds=['Hata bildirimi','Öneri','Yeni araç / soru isteği','Diğer'];ctx.sayfa=location.href;
d.innerHTML=`<header><h2>Geri bildirim</h2><button class="btn" data-close type="button">Kapat</button></header><form id="fbf" class="fbf"><p class="mut">Hata, eksik ya da istediğin bir araç varsa yaz. Siteyi geliştirmek için her mesajı okuyorum.</p><label>Konu<select name="tur">${kinds.map(k=>`<option${k===kind?' selected':''}>${k}</option>`).join('')}</select></label><label>Mesajın<textarea name="mesaj" rows="5" required minlength="5" placeholder="Örn: Rankine aracında pompa işi kitaptaki sonuçtan farklı çıkıyor…"></textarea></label><label>E-posta (isteğe bağlı, cevap istersen)<input name="eposta" type="email" autocomplete="email" placeholder="ornek@mail.com"></label><input name="_honey" type="text" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true"><p class="mut fbctx">${ctx.arac?`Bu sayfadaki araç (${esc(ctx.arac)}) ve girdiğin değerler mesaja eklenir.`:'Bulunduğun sayfanın adresi mesaja eklenir.'}</p><div class="fbbtns"><button class="btn pri" type="submit">Gönder</button></div><p class="fbmsg" role="status" aria-live="polite"></p></form>`;
const f=d.querySelector('#fbf'),msg=d.querySelector('.fbmsg');
f.addEventListener('submit',async e=>{e.preventDefault();const fd=Object.fromEntries(new FormData(f));if(fd._honey)return;const body={_subject:'Makine Hesap: '+fd.tur,konu:fd.tur,mesaj:fd.mesaj,eposta:fd.eposta||'-',sayfa:ctx.sayfa,arac:ctx.arac||'-',girdiler:ctx.girdiler||'-',_template:'table',_captcha:'false'};
const fall=()=>{const t=encodeURIComponent(`[${fd.tur}] ${fd.mesaj.slice(0,60)}`),b=encodeURIComponent(`${fd.mesaj}\n\nSayfa: ${ctx.sayfa}\nAraç: ${ctx.arac}\nGirdiler: ${ctx.girdiler}`);msg.innerHTML=`Mesaj şu an doğrudan gönderilemedi. <a href="https://github.com/misutea16/makine-hesap/issues/new?title=${t}&body=${b}" target="_blank" rel="noopener">GitHub üzerinden</a> iletebilirsin.`};
if(!window.MH_FB){fall();return}
const g=f.querySelector('[type=submit]');g.disabled=true;g.textContent='Gönderiliyor…';
try{const r=await fetch('https://formsubmit.co/ajax/'+window.MH_FB,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(/activat/i.test(j.message||'')){g.disabled=false;g.textContent='Gönder';msg.textContent='Form henüz etkinleştirilmemiş: site yöneticisinin e-postasına onay bağlantısı gönderildi. Onaylandıktan sonra mesajlar iletilecek.';return}if(r.ok&&String(j.success)!=='false'){f.innerHTML='<p class="fbok">Mesajın gönderildi, teşekkürler.</p><div class="fbbtns"><button class="btn" data-close type="button">Kapat</button></div>'}else{g.disabled=false;g.textContent='Gönder';fall();if(j.message)msg.insertAdjacentText('afterbegin','('+j.message+') ')}}catch(err){g.disabled=false;g.textContent='Gönder';fall()}});
d.showModal();setTimeout(()=>{const ta=d.querySelector('textarea');if(ta)ta.focus()},50)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fb]');if(b){e.preventDefault();fbOpen(b.dataset.fb||'Öneri')}});

/* ---- çerez bandı: reklam betiği yalnızca onayla yüklenir ---- */
function banner(){let b=$('#cerez');if(b){b.hidden=false;return}b=document.createElement('div');b.id='cerez';b.className='cerez';b.setAttribute('role','region');b.setAttribute('aria-label','Çerez tercihi');
b.innerHTML=`<p>Reklam göstermek için Google AdSense çerezlerini kullanmak istiyoruz. Onay vermezsen reklam çerezleri yüklenmez; hesap araçları her durumda çalışır. <a href="${BASE}gizlilik/">Ayrıntılar</a></p><div><button type="button" class="btn" data-c="0">Reddet</button><button type="button" class="btn pri" data-c="1">Kabul et</button></div>`;
b.addEventListener('click',e=>{const x=e.target.closest('[data-c]');if(!x)return;const v=x.dataset.c,eski=oku('mh_cerez');yaz('mh_cerez',v);b.hidden=true;if(v==='1'&&window.MH_ADS)MH_ADS();else if(v==='0'&&eski==='1')location.reload()});document.body.appendChild(b)}
if(window.MH_ADS&&oku('mh_cerez')===null)banner();
document.addEventListener('click',e=>{if(e.target.closest('[data-cerez]')){e.preventDefault();banner()}});

/* ---- tema ---- */
{const tb=$('#tema'),kok=document.documentElement;if(tb){const cur=()=>kok.dataset.tema||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const lab=()=>{const a=cur()==='dark'?'Açık temaya geç':'Koyu temaya geç';tb.setAttribute('aria-label',a);tb.title=a};lab();
tb.addEventListener('click',()=>{const n=cur()==='dark'?'light':'dark';kok.dataset.tema=n;yaz('mh_tema',n);lab()})}}

/* ---- uygulama olarak yükleme ve çevrimdışı kullanım ---- */
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('/sw.js').catch(()=>{});
let dp=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e;const y=$('#ykl');if(y)y.hidden=false});
document.addEventListener('click',e=>{if(e.target.id==='yklbtn'&&dp){e.preventDefault();dp.prompt();dp.userChoice.finally(()=>{dp=null;const y=$('#ykl');if(y)y.hidden=true})}});
})();
