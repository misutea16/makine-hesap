"""Makine Hesap derleyici.
python build_site.py  -> dist/site/ (çok sayfalı statik site)
Önce bir kez: npm i   (acorn, jsdom, terser; bkz. package.json)
"""
import json, os, re, shutil, subprocess, datetime, html
from sayfa_tarih import imza
ROOT=os.path.dirname(os.path.abspath(__file__))
CFG=json.load(open(os.path.join(ROOT,'site.json')))
GC=(f'<script data-goatcounter="https://{CFG["goatcounter"]}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>' if CFG.get('goatcounter') else '')
DOMAIN=CFG['domain'].rstrip('/')
css=open(os.path.join(ROOT,'core.css')).read()
# koyu tema renkleri core.css'te bir kez yazılır; burada hem düğmeyle seçilen tema hem de cihaz tercihi için çoğaltılır
_k=re.search(r'/\*@koyu\*/:root\[data-tema=dark\](\{.*?\})/\*@\*/',css,re.S)
css=css.replace(_k[0],':root[data-tema=dark]'+_k[1]+'\n@media (prefers-color-scheme:dark){:root:not([data-tema=light])'+_k[1]+'}')
css=re.sub(r'/\*.*?\*/','',css,flags=re.S); css=re.sub(r'\n{2,}','\n',css).strip()
libN=open(os.path.join(ROOT,'lib.js')).read(); neden=open(os.path.join(ROOT,'neden.js')).read(); lib=libN+'\n'+neden; tools=open(os.path.join(ROOT,'tools.js')).read()+'\n'+open(os.path.join(ROOT,'tools2.js')).read()+'\n'+(open(os.path.join(ROOT,'tools3.js')).read() if os.path.exists(os.path.join(ROOT,'tools3.js')) else '')+'\n'+open(os.path.join(ROOT,'tools4.js')).read()+'\n'+open(os.path.join(ROOT,'tools5.js')).read()+'\n'+open(os.path.join(ROOT,'tools6.js')).read()+'\n'+open(os.path.join(ROOT,'tools7.js')).read()+'\n'+open(os.path.join(ROOT,'tools8.js')).read()+'\n'+open(os.path.join(ROOT,'tools9.js')).read()+'\n'+open(os.path.join(ROOT,'tools10.js')).read()+'\n'+open(os.path.join(ROOT,'examples.js')).read()+'\n'+open(os.path.join(ROOT,'tables.js')).read()+'\n'+open(os.path.join(ROOT,'ytu.js')).read()+'\n'+open(os.path.join(ROOT,'ytu2.js')).read()+'\n'+open(os.path.join(ROOT,'ytu3.js')).read()+'\n'+open(os.path.join(ROOT,'ytu4.js')).read()+'\n'+open(os.path.join(ROOT,'ytu5.js')).read()+'\n'+open(os.path.join(ROOT,'ytu6.js')).read()+'\n'+open(os.path.join(ROOT,'ytu7.js')).read()+'\n'+open(os.path.join(ROOT,'ytu8.js')).read()+'\n'+open(os.path.join(ROOT,'ytu9.js')).read()+'\n'+open(os.path.join(ROOT,'ytu10.js')).read()+'\n'+open(os.path.join(ROOT,'ytu11.js')).read()+'\n'+open(os.path.join(ROOT,'ytu12.js')).read()+'\n'+open(os.path.join(ROOT,'ytu13.js')).read()+'\n'+open(os.path.join(ROOT,'ytu14.js')).read()+'\n'+open(os.path.join(ROOT,'ytu15.js')).read()+'\n'+open(os.path.join(ROOT,'sekil2.js')).read()+'\n'+open(os.path.join(ROOT,'ornek2.js')).read()+'\n'+open(os.path.join(ROOT,'ornek3.js')).read()+'\n'+open(os.path.join(ROOT,'ornek4.js')).read()+'\n'+open(os.path.join(ROOT,'ornek5.js')).read()+'\n'+open(os.path.join(ROOT,'ornek6.js')).read()+'\n'+open(os.path.join(ROOT,'sozel.js')).read()+'\n'+open(os.path.join(ROOT,'formul.js')).read()+'\n'+open(os.path.join(ROOT,'szfig.js')).read()+'\n'+open(os.path.join(ROOT,'kisa.js')).read()+'\n'+open(os.path.join(ROOT,'demo.js')).read()+'\n'+open(os.path.join(ROOT,'anasayfa.js')).read()+'\n'+open(os.path.join(ROOT,'theory.js')).read(); core=open(os.path.join(ROOT,'core.js')).read()
steam=open(os.path.join(ROOT,'steam.json')).read(); if97=open(os.path.join(ROOT,'if97.json')).read(); r134=open(os.path.join(ROOT,'r134a.json')).read()

# araç meta verilerini node ile çıkar (başlık, açıklama, teori html)
# ek_anlatim.html: araç sayfalarındaki anlatımın devamı. Yalnız statik HTML'ye girer, indirilen JS paketlerine girmez.
_ek=dict(re.findall(r'<!--@ (\S+) -->\n(.*?)(?=\n*<!--@ |\Z)',open(os.path.join(ROOT,'ek_anlatim.html'),encoding='utf-8').read(),re.S))
_th=open(os.path.join(ROOT,'theory.js')).read(); assert tools.count(_th)==1
ptools=tools.replace(_th,'const EKT='+json.dumps({k:v.strip() for k,v in _ek.items()},ensure_ascii=False)+';for(const t of TOOLS)if(EKT[t.id])t.theory=(t.theory||"")+EKT[t.id];\n'+_th)
probe="const document={};const localStorage={getItem:()=>null,setItem(){}};const STEAM="+steam+",IF97="+if97+",R134="+r134+";\n"+lib+"\n"+ptools+"\nconsole.log(JSON.stringify(TOOLS.map(t=>({id:t.id,slug:t.slug,name:t.name,title:t.title,desc:t.desc,intro:t.intro,theory:t.theory+toolExLinks(t,true,'../'),course:t.course})))+'\\n@@@'+JSON.stringify({ana:homeHTML(true,'./'),tbl:tablesHTML(true,'../'),list:exListHTML(true,'../'),sv:sinavHTML(true,'../'),sz:SOZEL.map(s=>({id:s.id,slug:s.slug,name:s.name,title:s.title,desc:s.desc,course:s.course,nq:s.quiz.length,no:s.open.length,nf:s.nf||0,html:szHTML(s.id,true,'../')})),ex:exAll().map(x=>({id:x.id,slug:x.slug,title:x.e.t,tn:x.t.name,q:x.e.q,html:exDetailHTML(x.id,true,'../../')}))})+'\\n@@@'+JSON.stringify({nEx:exAll().length,nSv:exAll().filter(x=>x.e.lv).length}))"
open('/tmp/probe.js','w').write(probe)
_out=subprocess.run(['node','/tmp/probe.js'],capture_output=True,text=True,check=True).stdout.split('\n@@@');META=json.loads(_out[0]);EXD=json.loads(_out[1]);HOME=json.loads(_out[2])

_em=CFG.get('email','');CONTACT=(f'<a href="mailto:{html.escape(_em)}">{html.escape(_em)}</a>' if _em and 'ornek.com' not in _em else '<a href="https://github.com/misutea16/makine-hesap/issues">GitHub sayfamız</a> (yeni bir “issue” açarak)')
def navhtml(base,yol=''):
    """Solda sınıflara göre hesap araçları, sağda öteki bölümler. yol: bulunulan sayfa ('ornekler/', 'boru-…/'); JS'siz de işaretli gelir."""
    src=open(os.path.join(ROOT,'tools.js')).read()
    CN=json.loads(re.search(r'const COURSES=(\[.*?\]);',src).group(1));YR=json.loads(re.search(r'const YEARS=(\[.*?\]);',src).group(1))
    dd='';bul=False;ac=' aria-current="page"'
    for yn,cs in YR:
        gs=[(ci,[(t['slug'],t['name'],'') for t in META if t['course']==ci]+[(s['slug'],s['name'],' class="ozt"') for s in EXD['sz'] if s['course']==ci]) for ci in cs];gs=[g for g in gs if g[1]]
        if not gs: continue
        n=sum(len(g[1]) for g in gs); on=not bul and any(u+'/'==yol for _,ts in gs for u,_,_ in ts); bul=bul or on
        dd+=f'<details class="dd"><summary{ac if on else ""}>{yn}</summary><div class="ddm{" wide" if n>12 else ""}">'+''.join(f'<div class="ddg"><b class="ddh">{html.escape(CN[ci])}</b>'+''.join(f'<a{k} href="{base}{u}/"{ac if u+"/"==yol else ""}>{html.escape(ad)}</a>' for u,ad,k in ts)+'</div>' for ci,ts in gs)+'</div></details>'
    ust=lambda u,ad,k='':f'<a{k} href="{base}{u}"{ac if yol==u or (u=="ornekler/" and yol.startswith(u)) else ""}>{ad}</a>'
    return dd+ust('konu-ozetleri/','Konu özetleri',' class="sag"')+ust('ornekler/','Örnek sorular')+ust('sinavlar/','Sınavlar')+ust('tablolar/','Tablolar')+'<a class="tlf" href="#" data-fb="Öneri">Geri bildirim</a>'
# Site yazı tiplerini kendisi sunar (fonts/make_fonts.py); tek dosyalık sürüm Google Fonts kullanır.
FONTCSS=open(os.path.join(ROOT,'fonts','fonts.css')).read()
FONTPRE=lambda base: f'<link rel="preload" href="{base}fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="{base}fonts/barlow-600.woff2" as="font" type="font/woff2" crossorigin>'
_TRS=str.maketrans('çğıöşüâîÇĞİÖŞÜ','cgiosuaicgiosu')
def icindekiler(th):
    """Anlatımdaki h2/h3 başlıklarına kimlik verir; geniş ekranda sağda duran "Bu sayfada" listesini üretir."""
    gor={};liste=[]
    def f(m):
        ad=re.sub(r'<[^>]+>','',m[2]);k=re.sub(r'[^a-z0-9]+','-',html.unescape(ad).translate(_TRS).lower()).strip('-')[:48].strip('-') or 'bolum'
        gor[k]=gor.get(k,0)+1
        if gor[k]>1:k=f'{k}-{gor[k]}'
        liste.append((m[1],k,m[2]));return f'<h{m[1]} id="b-{k}">{m[2]}</h{m[1]}>'
    th=re.sub(r'<h([23])>(.*?)</h\1>',f,th,flags=re.S)
    if len(liste)<4:return th,''
    return th,'<nav class="btoc" aria-label="Bu sayfadaki başlıklar"><b>Bu sayfada</b><ul>'+''.join(f'<li class="t{n}"><a href="#b-{k}">{ad}</a></li>' for n,k,ad in liste)+'</ul></nav>'

# arama sonucu ve yapısal veri düz metindir: "T_s" gibi alt indisler "Ts" yazılır
duzm=lambda s: re.sub(r'(?<=[^\W\d_]|[\u0300-\u036f])_(?:\{([^}]*)\}|(?=[^\W_]|∞))',lambda m:m.group(1) or '',s)
LOGO='<svg class="logo" viewBox="0 0 192 192" aria-hidden="true" focusable="false"><rect width="192" height="192" rx="40" fill="#fff" fill-opacity=".14"/><path d="M42 138V54h18l36 44 36-44h18v84h-20V88l-34 40-34-40v50z" fill="#fff"/><rect x="42" y="150" width="108" height="10" rx="5" fill="#ff6a2b"/></svg>'
BUYUTEC='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M15.4 15.4L21 21" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'
def page(title, desc, body_main, *, base, start=None, yol='', canonical=None, theory='', extra_head='', kod=None, ads=True, cls=''):
    """kod: bol.js'in bu sayfa için ayırdığı hesap kodu (araç ve soru sayfaları); yoksa sayfa yalnız kabuk.js yükler."""
    cfg=f"const BASE={json.dumps(base)},START={json.dumps(start)};"
    ic='\nfunction MHS(){\n'+kod['js'].replace('</script','<\\/script').replace('<!--','<\\!--')+'\n}' if kod else ''
    js_tag=f'<script>{cfg}{ic}</script>'+''.join(f'<script defer src="{base}{n}?v={JSV[n]}"></script>' for n in ([VERIJS[v] for v in kod['veri']]+['ortak.js','kabuk.js','cekirdek.js'] if kod else ['kabuk.js']))
    title,desc=duzm(title),duzm(desc or '')
    head=[f'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title><meta name="description" content="{html.escape(desc)}">']
    if canonical:
        head.append(f'<link rel="canonical" href="{canonical}"><meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="{canonical}"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Makine Hesap">')
    head.append(FONTPRE(base)); head.append(extra_head)
    # js: telefonda ders başlıkları kapalı başlar; betik yoksa her şey açık durur
    head.append('<script>(function(k){k.className="js";try{var t=localStorage.getItem("mh_tema");if(t)k.setAttribute("data-tema",t)}catch(e){}})(document.documentElement)</script>'
        f'<meta name="theme-color" content="#1240e0"><link rel="manifest" href="{base}manifest.webmanifest"><link rel="icon" href="{base}favicon.ico" sizes="48x48"><link rel="icon" href="{base}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{base}ikon-180.png">')
    if CFG.get('adsense'): head.append(f'<meta name="google-adsense-account" content="{CFG["adsense"]}">'+(
        '<script>window.MH_ADS=function(){if(window._mhads)return;window._mhads=1;var s=document.createElement("script");s.async=true;s.crossOrigin="anonymous";'
        f's.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={CFG["adsense"]}";document.head.appendChild(s)}};'
        'try{if(localStorage.getItem("mh_cerez")==="1")MH_ADS()}catch(e){}</script>' if ads else ''))
    head.append('<style>@@STIL@@</style>')
    toc=''
    if theory: theory,toc=icindekiler(theory)
    th = f'<section class="mainx{" ikili" if toc else ""}" aria-label="Konu anlatımı"><article class="theory" id="theory">{theory}</article>{toc}</section>' if theory else ''
    s=f'''<!DOCTYPE html>
<html lang="tr">
<head>
{''.join(head)}{GC}
</head>
<body{f' class="{cls}"' if cls else ''}>
<a class="atla" href="#app">İçeriğe geç</a>
<header class="top"><div class="brandrow"><a class="brand" href="{base}" aria-label="Makine Hesap, ana sayfa">{LOGO}Makine Hesap</a><a class="araac" href="{base}?ara" data-ara aria-label="Sitede ara">{BUYUTEC}<b>Araç, konu ya da soru ara</b><kbd aria-hidden="true">/</kbd></a><a class="fbl" href="#" data-fb="Öneri">Geri bildirim</a><button class="tema" id="tema" type="button" aria-label="Açık/koyu tema" title="Açık/koyu tema"><svg class="tl" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg><svg class="td" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3L7 7M17 17l1.7 1.7M5.3 18.7L7 17M17 7l1.7-1.7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><button class="mnu" id="mnu" type="button" aria-expanded="false" aria-controls="tabs" aria-label="Menü"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path class="ma" d="M4 6.5h16M4 12h16M4 17.5h16"/><path class="mk" d="M6 6l12 12M18 6L6 18"/></svg><b>Menü</b></button></div><nav class="tabs" id="tabs" aria-label="Araçlar">{navhtml(base,yol)}</nav></header>
{body_main}
{th}
<footer class="foot"><div><div><b>Makine Hesap</b><p>Eğitim amaçlıdır. Tasarım kararı vereceksen sonucu bağımsız olarak doğrula. Su ve buhar özellikleri IAPWS-IF97 ile hesaplanır.</p></div><nav class="fnav" aria-label="Site bölümleri"><b>Bölümler</b><ul><li><a href="{base}">Hesap araçları</a></li><li><a href="{base}konu-ozetleri/">Konu özetleri</a></li><li><a href="{base}ornekler/">Örnek sorular</a></li><li><a href="{base}sinavlar/">Sınavlar</a></li><li><a href="{base}tablolar/">Tablolar</a></li></ul></nav><div><b>Site</b><ul><li><a href="{base}hakkinda/">Hakkında</a></li><li><a href="{base}gizlilik/">Gizlilik politikası</a></li><li><a href="#" data-cerez>Çerez tercihleri</a></li><li><a href="#" data-fb="Öneri">Geri bildirim</a></li><li id="ykl" hidden><a href="#" id="yklbtn">Uygulamayı yükle</a></li></ul></div></div></footer>
{js_tag}
</body>
</html>
'''
    # yalnız bu sayfada kullanılan stiller satır içine girer; araç ve soru sayfalarında betiklerin üreteceği sınıflar da sayılır
    v=kelimeler(s)|STIL_KABUK
    if kod: v|=STIL_HESAP
    return s.replace('@@STIL@@',FONTCSS+ayikla(STIL,v))

import hashlib
# Site paketleri: ortak.js + cekirdek.js her araç ve örnek sayfasında aynıdır; sayfanın kendi hesabı HTML'nin içinde gelir (bol.js).
# Buhar ve soğutkan tabloları yalnız kullanan sayfalarda, tablo pencerelerinin içeriği (tablo.js) yalnız tıklanınca iner.
rd=lambda f: open(os.path.join(ROOT,f)).read()
# lib.js'in sonundaki arama bölümü yalnız kabuk.js'e girer
LIB0,LIBARA=libN.split('/* ---------- arama ---------- */')
KABUK=rd('kabuk.js'); assert KABUK.count('/*@ARA*/')==1==KABUK.count('/*@DEMO*/')
def strip_theory(js):
    # Araçların konu anlatımı sayfada statik HTML olarak var; indirilen kodda boşaltılır (acorn gerekir: npm i acorn).
    try: return subprocess.run(['node',os.path.join(ROOT,'strip_theory.js')],input=js,capture_output=True,text=True,check=True).stdout
    except Exception as e: print('UYARI: theory boşaltılamadı, tam paket kullanılıyor:',e); return js
TOOLF=['tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tools10.js','tables.js']
ICF=['examples.js']+[f'ytu{n}.js' for n in ['',2,3,4,5,6,7,8,9,10,11,12,13,14,15]]+['sekil2.js','ornek2.js','ornek3.js','ornek4.js','ornek5.js','ornek6.js','sozel.js','formul.js']
_ic='\n'.join(rd(f) for f in ICF)+'\n'
_bg=dict(lib=LIB0,neden=neden,araclar=strip_theory('\n'.join(rd(f) for f in TOOLF if f!='tables.js')),tablolar=strip_theory(rd('tables.js')),ornekler=_ic,veri=dict(STEAM=steam.strip(),IF97=if97.strip(),R134=r134.strip()))
_br=subprocess.run(['node',os.path.join(ROOT,'bol.js')],input=json.dumps(_bg),capture_output=True,text=True)
if _br.returncode: raise SystemExit('bol.js: '+_br.stderr[-1500:])
BOL=json.loads(_br.stdout)
# Site içi arama dizini: yalnız arama açılınca inen arama.js
_ar=subprocess.run(['node',os.path.join(ROOT,'arama_dizin.js')],input=json.dumps(dict(_bg,lib=libN,anahtar=rd('anahtar.js'))),capture_output=True,text=True)
if _ar.returncode: raise SystemExit('arama_dizin.js: '+_ar.stderr[-1500:])
ARAMA='window.MH_ARA='+_ar.stdout+';\n'
VERIJS={'STEAM':'buhar.js','R134':'sogutkan.js'}
_mhfb=f"window.MH_FB={json.dumps(CFG.get('feedback',''))};\n"; _oz=lambda c:hashlib.md5(c.encode()).hexdigest()[:10]
PARTS={
 'tablo.js':BOL['tablo'],'arama.js':ARAMA,
 'buhar.js':f'const STEAM={steam.strip()};\n','sogutkan.js':f'const R134={r134.strip()};\n',
 'ortak.js':f"const IF97={if97.strip()},TBLJS='tablo.js?v={_oz(BOL['tablo'])}';\n{BOL['ortak']}",
 'kabuk.js':f"const ARAJS='arama.js?v={_oz(ARAMA)}';\n{_mhfb}"+KABUK.replace('/*@ARA*/',LIBARA).replace('/*@DEMO*/',rd('demo.js')),
 'cekirdek.js':core+'\n'}
_kc=subprocess.run(['node',os.path.join(ROOT,'kucult.js')],input=json.dumps({n:PARTS[n] for n in ('ortak.js','kabuk.js','cekirdek.js')}),capture_output=True,text=True)
if _kc.returncode: raise SystemExit('kucult.js: '+_kc.stderr[-1500:])
if _kc.stderr: print('UYARI:',_kc.stderr.strip(),'- betikler küçültülmeden kullanılıyor')
from css_ayikla import hazirla,ayikla,kelimeler,uretilen
STIL=hazirla(css); STIL_KABUK=uretilen(PARTS['kabuk.js'])|{'js','dark','open','yb'}; STIL_HESAP=kelimeler(PARTS['ortak.js'],PARTS['cekirdek.js'],PARTS['tablo.js'])
PARTS.update(json.loads(_kc.stdout))
JSV={n:_oz(c) for n,c in PARTS.items()}
out=os.path.join(ROOT,'dist'); shutil.rmtree(out,ignore_errors=True); os.makedirs(out)
# 2) statik site
S=os.path.join(out,'site'); os.makedirs(S)
open(os.path.join(out,'tam.js'),'w').write(f"const STEAM={steam},IF97={if97},R134={r134};\n{_mhfb}{lib}\n{_bg['araclar']}\n{_bg['tablolar']}\n{_ic}")  # yalnız testler için: bölünmemiş kaynak (sayfa kodu bununla karşılaştırılır)
open(os.path.join(out,'tam.css'),'w').write(FONTCSS+css)  # yalnız testler için: ayıklanmamış stil
for n,c in PARTS.items(): open(os.path.join(S,n),'w').write(c)
# Anlatım şekillerinin görüş alanı: çevredeki boşluk atılır, telefonda yazılar büyütülür (gorus.json'u yardimci/gorus.py ölçer)
_GOR=json.load(open(os.path.join(ROOT,'gorus.json'))) if os.path.exists(os.path.join(ROOT,'gorus.json')) else {}
_goryok=set()
def gorus(h):
    def f(m):
        k=hashlib.md5(m[3].encode()).hexdigest()[:12]; v=_GOR.get(k)
        if not v: _goryok.add(k); return m[0]
        x,y,g,yu,*b=v.split(); return f'{m[1]}{"class=" + chr(34) + "yb" + chr(34) + " " if b else ""}style="max-width:{round(1.2*int(g))}px" viewBox="{x} {y} {g} {yu}"{m[2]}{m[3]}</svg>'
    return re.sub(r'(<figure class="thfig">\s*<svg )viewBox="[^"]*"([^>]*>)(.*?)</svg>',f,h,flags=re.S)
def w(path,content):
    if path.endswith('.html'): content=gorus(content)
    p=os.path.join(S,path); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(content)
KW=re.compile(r'hesap|hesab|tablo|dönüştür|diyagram',re.I)
MARKA=' | Makine Hesap'
from kisa_baslik import KISA
from yakin import YAKIN
def seo_title(t,tid=None):
    """Arama başlığı: varsa kısa hâli; anahtar kelime 'Hesaplama' yoksa ilk bölüme eklenir; marka yalnızca sığarsa."""
    if tid in KISA: t=KISA[tid]
    elif not KW.search(t):
        head,sep,rest=t.partition(': ')
        t=head+' Hesaplama'+(': '+rest if sep else '')
    return t+MARKA if len(t)+len(MARKA)<=65 else t
def ornek_title(t):
    """Örnek sayfası başlığı: soru adı + kısa ek; 65 karakteri aşmayacak biçimde."""
    if len(t)>62: t=re.sub(r'\s*\([^()]*\)','',t)
    for ek in (' (Çözümlü Örnek)'+MARKA,' (Çözümlü Örnek)',' (Çözüm)'):
        if len(t)+len(ek)<=65: return t+ek
    return t
def clip(txt,n=155):
    txt=' '.join(txt.split())
    if len(txt)<=n: return txt
    cut=txt[:n].rsplit(' ',1)[0].rstrip(',;:–-')
    return cut+'…'
def tool_desc(t):
    d=t['intro']
    tail=' Ücretsiz, adım adım çözümlü.'
    return clip(d+tail) if len(d)+len(tail)<=155 else clip(d)
def related(t):
    sz=[z for z in EXD['sz'] if z['course']==t['course']]
    out=''.join(f'<p class="szlink"><a href="../{z["slug"]}/">{html.escape(z["title"])}</a>: dersin kısa konu özeti, '+(f'<a href="../{z["slug"]}/#szformul">formül listesi</a>, ' if z['nf'] else '')+'çoktan seçmeli test ve açık uçlu sınav soruları.</p>' for z in sz)
    # aynı dersin araçlarından sıradaki 8 tanesi (sona gelince başa döner): her araca eşit sayıda iç bağlantı gelir
    L=[r for r in META if r['course']==t['course']]; k=[r['slug'] for r in L].index(t['slug']); rs=(L[k+1:]+L[:k])[:8]
    ya=[r for i in YAKIN.get(t['id'],[]) for r in META if r['id']==i and r['slug']!=t['slug']]; rs=(ya+[r for r in rs if r not in ya])[:10]
    if rs: out+='<h2>İlgili hesap araçları</h2><ul class="exlinks">'+''.join(f'<li><a href="../{r["slug"]}/">{html.escape(r["title"])}</a></li>' for r in rs)+'</ul>'
    return out
def ld(d):
    t=lambda x: {k:t(v) for k,v in x.items()} if isinstance(x,dict) else [t(v) for v in x] if isinstance(x,list) else duzm(x) if isinstance(x,str) and not x.startswith('http') else x
    return '<script type="application/ld+json">'+json.dumps(t(d),ensure_ascii=False)+'</script>'
def crumbs(*items):
    return ld({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":n,"item":u} for i,(n,u) in enumerate(items)]})
w('index.html',page('Makine Hesap: Makine Mühendisliği Hesap Araçları','Boru akışı, ısı değiştirici, buhar tablosu, kiriş, kesit, mil ve cıvata hesapları. Türkçe, adım adım çözümlü ve ücretsiz.','<main id="app">'+EXD['ana']+'</main>',base='./',canonical=DOMAIN+'/',cls='anas',extra_head=ld({"@context":"https://schema.org","@type":"WebSite","name":"Makine Hesap","alternateName":["makinehesap.com","Makinehesap"],"url":DOMAIN+'/',"inLanguage":"tr"})))
for t in META:
    url=f"{DOMAIN}/{t['slug']}/"
    w(f"{t['slug']}/index.html",page(seo_title(t['title'],t['id']),tool_desc(t),'<main id="app"></main>',base='../',start=t['id'],yol=t['slug']+'/',canonical=url,theory=t['theory']+related(t),kod=BOL['arac'][t['id']],
      extra_head=ld({"@context":"https://schema.org","@type":"WebApplication","name":t['title'],"url":url,"applicationCategory":"EducationalApplication","operatingSystem":"Web","inLanguage":"tr","isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"TRY"},"description":t['intro']})+ld({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Makine Hesap","item":DOMAIN+'/'},{"@type":"ListItem","position":2,"name":t['name'],"item":url}]})))
about=f'''<main id="app"><article class="page"><h1>Hakkında</h1><p>Makine Hesap, makine mühendisliği derslerindeki hesapları yapan ve çözümü sayılarıyla satır satır gösteren ücretsiz bir sitedir. Bir araç sayfasında formülün nereden geldiğini, değerlerin yerine nasıl konduğunu ve çıkan sonucun ne anlama geldiğini birlikte görürsün.</p>
<h2>Sitede neler var?</h2><ul><li><a href="../">{len(META)} hesap aracı</a>: akışkanlar mekaniği, ısı ve kütle transferi, termodinamik, soğutma, statik, mukavemet, makine elemanları, titreşim, kontrol, matematik, malzeme ve atölye hesapları. Her aracın altında konu anlatımı, sayılarla çözülmüş örnekler ve sık yapılan hatalar bölümü vardır.</li><li><a href="../ornekler/">{HOME['nEx']} çözümlü örnek soru</a>: önce soruyu görürsün, çözümü istediğinde açarsın.</li><li><a href="../sinavlar/">{HOME['nSv']} sınav sorusu</a>: vize ve final tarzında yazılmıştır. Çoğunda öğrenci numaranın son hanesi sorunun sayılarını belirler; haneyi değiştirip aynı soruyu başka değerlerle yeniden çözebilirsin.</li><li><a href="../konu-ozetleri/">{len(EXD['sz'])} dersin konu özeti</a>: kısa anlatım, temel formüller, çoktan seçmeli test ve örnek cevaplı açık uçlu sorular.</li><li><a href="../tablolar/">Tablolar ve diyagramlar</a>: doymuş ve kızgın buhar, R-134a, Moody ve Mollier diyagramları, malzeme, profil ve bağlantı elemanı ölçüleri.</li></ul>
<h2>Bir aracı nasıl kullanırsın?</h2><ol><li>Kutulara sorundaki değerleri yaz. Ondalık ayırıcı olarak virgül de nokta da olur.</li><li>Sonuç kutusunun altındaki çözümü kendi çözümünle satır satır karşılaştır. Her adımın altında o adımın neden yapıldığı yazar.</li><li>Çözümün altındaki “Bağlantıyı kopyala” düğmesi girdiğin değerleri de taşır; arkadaşına gönderdiğinde aynı hesap açılır. “Yazdır / PDF” ile çözümü saklayabilirsin.</li></ol>
<h2>Sonuçlar nasıl denetleniyor?</h2><p>Site her güncellemeden önce otomatik testlerden geçer. Araçların sonuçları bağımsız yazılmış referans çözümlerle karşılaştırılır, konu anlatımındaki örnek sayılar araçlarla yeniden hesaplanır ve bütün sayfalar tarayıcıda açılıp hata aranır. Bir kontrol geçmezse yeni sürüm yayına alınmaz.</p><p>Bağıntılar ders kitaplarındaki standart bağıntılardır. Su ve buhar özellikleri IAPWS-IF97 formülasyonundan hesaplanır. Ölçü ve sınır değerlerinde geçme toleransları için ISO 286, kamalar için DIN 6885, flanşlar için EN 1092-1 esas alınmıştır; başka bir standart kullanıldığında adı ilgili sayfada yazar.</p>
<h2>Sınırları</h2><p>Araçlar eğitim amaçlıdır ve her bağıntının geçerli olduğu bir aralık vardır; aralığın dışına çıktığında sayfa seni uyarır. Üretilecek ya da insan güvenliğini ilgilendiren bir parçanın kararını yalnız bu siteye dayandırma: yürürlükteki standardı kullan ve hesabı yetkili bir mühendise doğrulat.</p>
<h2>Ücret ve gizlilik</h2><p>Bütün araçlar ücretsizdir ve üyelik istemez. Girdiğin değerler, son açtığın araçlar ve testlerdeki yanlışların yalnız kendi tarayıcında saklanır. Ayrıntılar <a href="../gizlilik/">gizlilik politikası</a> sayfasında.</p>
<h2>Hata bulursan</h2><p>Yanlış görünen bir sonuç, eksik bir birim ya da anlaşılmayan bir adım gördüğünde çözümün altındaki “Hata bildir” düğmesinden yaz. Hangi sayfada, hangi değerlerle karşılaştığını eklersen daha çabuk düzelir. İletişim: {CONTACT}</p>
<h2>Hazırlayan</h2><p>{html.escape(CFG['author'])}</p></article></main>'''
w('hakkinda/index.html',page('Hakkında | Makine Hesap','Makine Hesap nedir, sitede hangi hesap araçları, örnek sorular ve konu özetleri var, sonuçlar nasıl denetleniyor ve hata nasıl bildirilir?',about,base='../',canonical=DOMAIN+'/hakkinda/'))
PRIVACY_DATE='30.12.2026'  # yalnız politika metni değişince elle güncelle
privacy=f'''<main id="app"><article class="page"><h1>Gizlilik politikası</h1><p>Son güncelleme: {PRIVACY_DATE}</p><h2>Girdiğin değerler</h2><p>Hesap araçlarına girdiğin değerler, son açtığın araçların listesi ve sözel testlerde yanlış yaptığın sorular yalnızca kendi tarayıcında (localStorage) saklanır ve sunucumuza gönderilmez. Tarayıcı verilerini temizleyerek bunları silebilirsin.</p><h2>Çerezler ve reklamlar</h2><p>Bu site, Google AdSense dahil üçüncü taraf reklam hizmetleri kullanabilir. Google gibi üçüncü taraf sağlayıcılar, bu siteye ve diğer sitelere yaptığın ziyaretlere dayalı reklam sunmak için çerez kullanabilir. Google’ın reklam çerezlerini kullanması, Google ve iş ortaklarının bu siteye ve/veya internetteki diğer sitelere yaptığın ziyaretlere göre sana reklam göstermesine olanak tanır.</p><p>Reklam çerezleri yalnızca sitedeki çerez bandından onay verirsen yüklenir. Onay vermezsen reklam betiği hiç yüklenmez; hesap araçları her durumda aynı şekilde çalışır. Tercihini sayfanın altındaki “Çerez tercihleri” bağlantısından istediğin zaman değiştirebilirsin.</p><p>Kişiselleştirilmiş reklamları <a href="https://www.google.com/settings/ads">Google Reklam Ayarları</a> sayfasından devre dışı bırakabilirsin. Üçüncü taraf sağlayıcıların kişiselleştirilmiş reklam çerezlerini <a href="https://www.aboutads.info/choices/">aboutads.info</a> adresinden de devre dışı bırakabilirsin.</p><h2>Ziyaret istatistikleri</h2><p>Siteyi geliştirmek için GoatCounter (goatcounter.com) ile anonim ziyaret istatistikleri toplanabilir: hangi sayfanın kaç kez görüntülendiği, tarayıcı türü, ekran boyutu ve kabaca ülke bilgisi. GoatCounter çerez kullanmaz, IP adresini saklamaz ve seni kişisel olarak tanımlayacak bilgi toplamaz.</p><h2>Barındırma</h2><p>Site GitHub Pages üzerinde barındırılır. Bir sayfayı açtığında GitHub, güvenlik amacıyla IP adresini kaydeder; bu kayıtlara biz erişemeyiz. Ayrıntılar için <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">GitHub gizlilik bildirimi</a>.</p><h2>Geri bildirim formu</h2><p>Geri bildirim formuyla gönderdiğin mesaj, isteğe bağlı e-posta adresin, bulunduğun sayfanın adresi ve o sayfadaki hesap girdileri, FormSubmit (formsubmit.co) hizmeti aracılığıyla site yöneticisine e-posta olarak iletilir. Bu bilgiler yalnızca siteyi geliştirmek ve sana cevap vermek için kullanılır, üçüncü kişilerle paylaşılmaz.</p><h2>KVKK</h2><p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki hakların için bizimle iletişime geçebilirsin: {CONTACT}</p></article></main>'''
w('gizlilik/index.html',page('Gizlilik Politikası | Makine Hesap','Makine Hesap gizlilik politikası.',privacy,base='../',canonical=DOMAIN+'/gizlilik/'))
w('404.html',page('Sayfa bulunamadı | Makine Hesap','Sayfa bulunamadı.',f'<main id="app"><article class="page"><h1>Sayfa bulunamadı</h1><p>Aradığın sayfa taşınmış ya da hiç olmamış olabilir.</p><ul><li><a href="{DOMAIN}/">Tüm hesap araçlarına dön</a></li><li><a href="{DOMAIN}/konu-ozetleri/">Konu özetleri ve sözel testler</a></li><li><a href="{DOMAIN}/ornekler/">Çözümlü örnek sorular</a></li><li><a href="{DOMAIN}/sinavlar/">Sınav soruları</a></li></ul></article></main>',base=DOMAIN+'/',ads=False))  # hata sayfasında reklam olmaz (Google yayıncı politikası)
assert 'adsbygoogle' not in open(os.path.join(S,'404.html'),encoding='utf8').read(), '404 sayfasında reklam kodu var'
w('ornekler/index.html',page('Çözümlü Örnek Sorular | Makine Hesap','Makine mühendisliği için adım adım çözümlü örnek sorular: akışkanlar, ısı transferi, termodinamik, mukavemet ve makine elemanları.','<main id="app">'+EXD['list']+'</main>',base='../',yol='ornekler/',canonical=DOMAIN+'/ornekler/'))
w('sinavlar/index.html',page('Makine Mühendisliği Vize ve Final Soruları (Çözümlü)','Makine mühendisliği vize ve final tarzında, öğrenci numarasına göre değişen çok şıklı, adım adım çözümlü sınav soruları.','<main id="app">'+EXD['sv']+'</main>',base='../',yol='sinavlar/',canonical=DOMAIN+'/sinavlar/'))
w('tablolar/index.html',page('Tablolar ve Diyagramlar: Buhar Tablosu, Moody, IPE | Makine Hesap','Doymuş ve kızgın su buharı tabloları, Moody diyagramı, T-s ve h-s diyagramları, ideal gaz özellikleri, IPE profilleri, cıvata ve malzeme tabloları.','<main id="app">'+EXD['tbl']+'</main>',base='../',yol='tablolar/',canonical=DOMAIN+'/tablolar/'))
_tc={}
for x in EXD['ex']: _tc[x['title']]=_tc.get(x['title'],0)+1
for x in EXD['ex']:
    w(f"ornekler/{x['slug']}/index.html",page(ornek_title(x['title']+(f", {x['tn']}" if _tc[x['title']]>1 else '')),(lambda d: d if len(d)>=95 else d.rstrip()+(' ' if d.rstrip()[-1:] in '.?!…' else '. ')+'Çözüm adım adım, kullanılan bağıntılar ve şekliyle.')(clip(x['q'])),'<main id="app">'+x['html']+'</main>',base='../../',start='ornek-'+x['id'],yol=f"ornekler/{x['slug']}/",canonical=f"{DOMAIN}/ornekler/{x['slug']}/",kod=BOL['ornek'][x['id']],
      extra_head=crumbs(('Makine Hesap',DOMAIN+'/'),('Örnek sorular',DOMAIN+'/ornekler/'),(x['title'],f"{DOMAIN}/ornekler/{x['slug']}/"))))
for s in EXD['sz']:
    w(f"{s['slug']}/index.html",page(s['title']+(MARKA if len(s['title'])+len(MARKA)<=65 else ''),clip(s['desc']),'<main id="app">'+s['html']+'</main>',base='../',yol=s['slug']+'/',canonical=f"{DOMAIN}/{s['slug']}/",
      extra_head=crumbs(('Makine Hesap',DOMAIN+'/'),('Konu özetleri',DOMAIN+'/konu-ozetleri/'),(s['title'],f"{DOMAIN}/{s['slug']}/"))+ld({"@context":"https://schema.org","@type":"LearningResource","name":s['title'],"description":s['desc'],"url":f"{DOMAIN}/{s['slug']}/","inLanguage":"tr","isAccessibleForFree":True,"learningResourceType":["Konu özeti","Test"]+(["Formül listesi"] if s["nf"] else []),"educationalLevel":"Lisans"})))
# Konu özetleri dizini
_CN=json.loads(re.search(r'const COURSES=(\[.*?\]);',open(os.path.join(ROOT,'tools.js')).read()).group(1))
_YR=json.loads(re.search(r'const YEARS=(\[.*?\]);',open(os.path.join(ROOT,'tools.js')).read()).group(1))
def _topics(d):
    t=d.split(': ',1)[1] if ': ' in d else d
    t=t.split('. Çoktan')[0].rstrip('.')
    return clip({'i':'İ','ı':'I'}.get(t[0],t[0].upper())+t[1:],150)
_seen=set();_body=''
for _yn,_cs in _YR:
    _g=[(ci,[z for z in EXD['sz'] if z['course']==ci]) for ci in _cs if ci not in _seen]
    _seen.update(_cs);_g=[x for x in _g if x[1]]
    if not _g: continue
    _body+=f'<section class="yil"><h2>{html.escape(_yn)}</h2><ul class="ozl">'+''.join(f'<li id="d{ci}"><a href="../{z["slug"]}/">{html.escape(_CN[ci])}</a><p>{html.escape(_topics(z["desc"]))}</p><span>{str(z["nf"])+" formül, " if z["nf"] else ""}{z["nq"]} soruluk test, {z["no"]} açık uçlu soru</span></li>' for ci,zs in _g for z in zs)+'</ul></section>'
assert all(z['course'] in _seen for z in EXD['sz'])
w('konu-ozetleri/index.html',page('Makine Mühendisliği Konu Özetleri, Formüller ve Testler',f'Makine mühendisliği dersleri için {len(EXD["sz"])} konu özeti: kısa ders anlatımı, {sum(z["nf"] for z in EXD["sz"])} formül, çoktan seçmeli sözel test ve açık uçlu sınav soruları.',
  f'<main id="app"><div class="ttl"><h1>Konu özetleri, formüller ve testler</h1><p>{len(EXD["sz"])} dersin kısa özeti. Her sayfada konu anlatımı, temel formüller, çoktan seçmeli test ve örnek cevaplı açık uçlu sorular var. Sözel sorulara çalışırken ya da sınavdan önce hızlı tekrar için kullan.</p></div>{_body}</main>',
  base='../',yol='konu-ozetleri/',canonical=DOMAIN+'/konu-ozetleri/',
  extra_head=crumbs(('Makine Hesap',DOMAIN+'/'),('Konu özetleri',DOMAIN+'/konu-ozetleri/'))))
# Ön-render: araç sayfaları tarayıcıdaki kodla jsdom'da çizilir (npm i: acorn, jsdom)
_pr=subprocess.run(['node',os.path.join(ROOT,'prerender.js'),S,json.dumps([[t['id'],t['slug']] for t in META])],capture_output=True,text=True)
if _pr.returncode!=0: raise SystemExit('ön-render başarısız: '+_pr.stdout[-2000:]+_pr.stderr[-2000:])
print('ön-render', _pr.stdout.strip())
urls=[DOMAIN+'/',DOMAIN+'/konu-ozetleri/',DOMAIN+'/ornekler/',DOMAIN+'/sinavlar/',DOMAIN+'/tablolar/']+[f"{DOMAIN}/{t['slug']}/" for t in META]+[f"{DOMAIN}/{s['slug']}/" for s in EXD['sz']]+[f"{DOMAIN}/ornekler/{x['slug']}/" for x in EXD['ex']]+[DOMAIN+'/hakkinda/',DOMAIN+'/gizlilik/']
# lastmod: içerik son yayından beri değişmediyse eski tarih kalır (sayfa_tarihleri.json, yayınla birlikte kaynak dalına girer)
_tf=os.path.join(ROOT,'sayfa_tarihleri.json'); _g=subprocess.run(['git','-C',ROOT,'show','HEAD:app/sayfa_tarihleri.json'],capture_output=True,text=True)
_eski=json.loads(_g.stdout) if _g.returncode==0 else (json.load(open(_tf,encoding='utf8')) if os.path.exists(_tf) else {})
_bugun=datetime.date.today().isoformat(); _tarih={}
for u in urls:
    _p=u[len(DOMAIN):]; _h=imza(open(os.path.join(S,_p.strip('/'),'index.html'),encoding='utf8').read()); _o=_eski.get(_p)
    _tarih[_p]=_o if _o and _o['h']==_h else {'h':_h,'d':_bugun}
with open(_tf,'w',encoding='utf8') as _f: json.dump(_tarih,_f,ensure_ascii=False,indent=0,sort_keys=True)
_dg=[k for k,v in _tarih.items() if v!=_eski.get(k)]; print('site haritası:',len(urls),'adres, bu yayında içeriği değişen',len(_dg),_dg[:6])
w('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc><lastmod>{_tarih[u[len(DOMAIN):]]["d"]}</lastmod></url>\n' for u in urls)+'</urlset>\n')
w('robots.txt',f'User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n')
w('ads.txt','google.com, '+CFG['adsense'].replace('ca-','')+', DIRECT, f08c47fec0942fa0\n') if CFG.get('adsense') else None
if CFG.get('cname'): w('CNAME',CFG['cname']+'\n')
w('.nojekyll','')
w('manifest.webmanifest',json.dumps({"name":"Makine Hesap","short_name":"Makine Hesap","description":"Makine mühendisliği hesapları, adım adım çözümle","lang":"tr","start_url":"/","scope":"/","display":"standalone","background_color":"#ffffff","theme_color":"#1240e0",
  "icons":[{"src":"/ikon-192.png","sizes":"192x192","type":"image/png"},{"src":"/ikon-512.png","sizes":"512x512","type":"image/png"},{"src":"/ikon-maskable-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False))
for n in ('ikon-48.png','ikon-180.png','ikon-192.png','ikon-512.png','ikon-maskable-512.png','favicon.ico','favicon.svg'): shutil.copy(os.path.join(ROOT,n),os.path.join(S,n))
os.makedirs(os.path.join(S,'fonts'),exist_ok=True)
for n in os.listdir(os.path.join(ROOT,'fonts')):
    if n.endswith('.woff2'): shutil.copy(os.path.join(ROOT,'fonts',n),os.path.join(S,'fonts',n))
SWV=hashlib.md5(''.join(JSV.values()).encode()).hexdigest()[:8]
w('sw.js',open(os.path.join(ROOT,'sw.js')).read().replace('__SURUM__',SWV).replace('__ONBELLEK__',json.dumps(['/','/kabuk.js?v='+JSV['kabuk.js'],'/ortak.js?v='+JSV['ortak.js'],'/cekirdek.js?v='+JSV['cekirdek.js'],'/manifest.webmanifest','/ikon-192.png'])))
if _goryok: print('UYARI:',len(_goryok),'şeklin görüş alanı ölçülmemiş; yardimci/gorus.py çalıştırılıp yeniden derlenmeli')
print('ok', len(META),'araç;', sum(len(f) for _,_,f in os.walk(S)),'dosya')
