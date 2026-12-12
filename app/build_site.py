"""Makine Hesap derleyici.
python build_site.py  -> dist/artifact.html (tek dosya) + dist/site/ (çok sayfalı statik site)
"""
import json, os, re, shutil, subprocess, datetime, html
ROOT=os.path.dirname(os.path.abspath(__file__))
CFG=json.load(open(os.path.join(ROOT,'site.json')))
GC=(f'<script data-goatcounter="https://{CFG["goatcounter"]}.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>' if CFG.get('goatcounter') else '')
DOMAIN=CFG['domain'].rstrip('/')
css=open(os.path.join(ROOT,'core.css')).read()
lib=open(os.path.join(ROOT,'lib.js')).read(); tools=open(os.path.join(ROOT,'tools.js')).read()+'\n'+open(os.path.join(ROOT,'tools2.js')).read()+'\n'+(open(os.path.join(ROOT,'tools3.js')).read() if os.path.exists(os.path.join(ROOT,'tools3.js')) else '')+'\n'+open(os.path.join(ROOT,'tools4.js')).read()+'\n'+open(os.path.join(ROOT,'tools5.js')).read()+'\n'+open(os.path.join(ROOT,'tools6.js')).read()+'\n'+open(os.path.join(ROOT,'tools7.js')).read()+'\n'+open(os.path.join(ROOT,'examples.js')).read()+'\n'+open(os.path.join(ROOT,'tables.js')).read()+'\n'+open(os.path.join(ROOT,'ytu.js')).read()+'\n'+open(os.path.join(ROOT,'ytu2.js')).read()+'\n'+open(os.path.join(ROOT,'ytu3.js')).read()+'\n'+open(os.path.join(ROOT,'ytu4.js')).read()+'\n'+open(os.path.join(ROOT,'ytu5.js')).read()+'\n'+open(os.path.join(ROOT,'ytu6.js')).read()+'\n'+open(os.path.join(ROOT,'ytu7.js')).read()+'\n'+open(os.path.join(ROOT,'ytu8.js')).read()+'\n'+open(os.path.join(ROOT,'ytu9.js')).read()+'\n'+open(os.path.join(ROOT,'ytu10.js')).read()+'\n'+open(os.path.join(ROOT,'ytu11.js')).read()+'\n'+open(os.path.join(ROOT,'sozel.js')).read()+'\n'+open(os.path.join(ROOT,'theory.js')).read(); core=open(os.path.join(ROOT,'core.js')).read()
steam=open(os.path.join(ROOT,'steam.json')).read(); if97=open(os.path.join(ROOT,'if97.json')).read(); r134=open(os.path.join(ROOT,'r134a.json')).read()

# araç meta verilerini node ile çıkar (başlık, açıklama, teori html)
probe="const document={};const localStorage={getItem:()=>null,setItem(){}};const STEAM="+steam+",IF97="+if97+",R134="+r134+";\n"+lib+"\n"+tools+"\nconsole.log(JSON.stringify(TOOLS.map(t=>({id:t.id,slug:t.slug,name:t.name,title:t.title,desc:t.desc,intro:t.intro,theory:t.theory+toolExLinks(t,true,'../'),course:t.course})))+'\\n@@@'+JSON.stringify({tbl:tablesHTML(true,'../'),list:exListHTML(true,'../'),sv:sinavHTML(true,'../'),sz:SOZEL.map(s=>({id:s.id,slug:s.slug,name:s.name,title:s.title,desc:s.desc,course:s.course,html:szHTML(s.id,true,'../')})),ex:exAll().map(x=>({id:x.id,slug:x.slug,title:x.e.t,q:x.e.q,html:exDetailHTML(x.id,true,'../../')}))}))"
open('/tmp/probe.js','w').write(probe)
_out=subprocess.run(['node','/tmp/probe.js'],capture_output=True,text=True,check=True).stdout.split('\n@@@');META=json.loads(_out[0]);EXD=json.loads(_out[1])

_em=CFG.get('email','');CONTACT=(f'<a href="mailto:{html.escape(_em)}">{html.escape(_em)}</a>' if _em and 'ornek.com' not in _em else '<a href="https://github.com/misutea16/makine-hesap/issues">GitHub sayfamız</a> (yeni bir “issue” açarak)')
def navhtml(site,base):
    if not site: return ''
    src=open(os.path.join(ROOT,'tools.js')).read()
    CN=json.loads(re.search(r'const COURSES=(\[.*?\]);',src).group(1));YR=json.loads(re.search(r'const YEARS=(\[.*?\]);',src).group(1))
    dd=''
    for yn,cs in YR:
        gs=[(ci,[t for t in META if t['course']==ci]+[{'slug':s['slug'],'name':s['name']} for s in EXD['sz'] if s['course']==ci]) for ci in cs];gs=[g for g in gs if g[1]]
        if not gs: continue
        n=sum(len(g[1]) for g in gs)
        dd+=f'<details class="dd"><summary>{yn}</summary><div class="ddm{" wide" if n>12 else ""}">'+''.join(f'<div class="ddg"><b class="ddh">{html.escape(CN[ci])}</b>'+''.join(f'<a href="{base}{t["slug"]}/">{html.escape(t["name"])}</a>' for t in ts)+'</div>' for ci,ts in gs)+'</div></details>'
    return f'<a href="{base}">Ana sayfa</a>{dd}<a href="{base}ornekler/">Örnek sorular</a><a href="{base}sinavlar/">Sınavlar</a><a href="{base}tablolar/">Tablolar</a>'
FONTS='<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">'

def page(title, desc, body_main, *, site, base, start, canonical=None, theory='', search_meta=False, extra_head='', js_on=False):
    cfg=f"const SITE={'true' if site else 'false'},BASE={json.dumps(base)},START={json.dumps(start)},ADSLOT='';"
    if site and (body_main is None or js_on): js_tag=f'<script>{cfg}</script><script src="{base}app.js?v={APPV}"></script>'
    elif body_main is None or js_on: js_tag='<script>'+f"{{\n{cfg}\nconst STEAM={steam},IF97={if97},R134={r134};\n{lib}\n{tools}\n{core}\n}}"+'</script>'
    else: js_tag=''
    head=[f'<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)}</title>']
    if search_meta: head.append('<meta name="claude:search" content="Makine mühendisliği öğrencileri için Türkçe hesap uygulaması. Boru akışı, ısı değiştirici, ısıl direnç, buhar tablosu, gaz çevrimleri, kesit özellikleri, kiriş analizi, mil ve cıvata seçimi ile birim dönüştürücü araçları adım adım çözüm ve grafikle sonuç verir. Mavi başlık şeritli, teknik veri sayfası görünümünde bir mühendislik hesap sitesi.">')
    head.append(f'<meta name="description" content="{html.escape(desc)}">')
    if canonical:
        head.append(f'<link rel="canonical" href="{canonical}"><meta property="og:title" content="{html.escape(title)}"><meta property="og:description" content="{html.escape(desc)}"><meta property="og:type" content="website"><meta property="og:url" content="{canonical}"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="Makine Hesap">')
    head.append(FONTS); head.append(extra_head)
    if CFG.get('adsense'): head.append(f'<meta name="google-adsense-account" content="{CFG["adsense"]}"><script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client={CFG["adsense"]}" crossorigin="anonymous"></script>')
    head.append(f'<style>{css}</style>')
    nav_home = base if site else '#'
    foot_links = f'<a href="{base}hakkinda/">Hakkında</a> · <a href="{base}gizlilik/">Gizlilik politikası</a> · <a href="#" data-fb="Öneri">Geri bildirim</a>' if site else 'Girdiler yalnızca bu tarayıcıda saklanır.'
    main = body_main if body_main is not None else '<main id="app"></main>'
    th = f'<section class="mainx" aria-label="Konu anlatımı"><article class="theory" id="theory">{theory}</article></section>' if (site and theory) or (not site and body_main is None) else ''
    return f'''<!DOCTYPE html>
<html lang="tr">
<head>
{''.join(head)}{GC if site else ''}
</head>
<body>
<header class="top"><div class="brandrow"><a class="brand" href="{nav_home}">Makine Hesap</a><span>Makine mühendisliği hesapları, adım adım çözümle</span><button class="mnu" id="mnu" type="button" aria-expanded="false" aria-controls="tabs">☰ Menü</button></div><nav class="tabs" id="tabs" aria-label="Araçlar">{navhtml(site,base)}</nav></header>
{main}
{th}
<footer class="foot"><div><span>Eğitim amaçlıdır; tasarım kararlarında sonuçları bağımsız doğrulayın. Su ve buhar özellikleri IAPWS-IF97 ile hesaplanır.</span><span>{foot_links}</span></div></footer>
{js_tag}
</body>
</html>
'''

import hashlib
APPJS=f"const STEAM={steam},IF97={if97},R134={r134};\nwindow.MH_FB={json.dumps(CFG.get('feedback',''))};\n{lib}\n{tools}\n{core}\n"
APPV=hashlib.md5(APPJS.encode()).hexdigest()[:10]
out=os.path.join(ROOT,'dist'); shutil.rmtree(out,ignore_errors=True); os.makedirs(out)
# 1) tek dosya (artifact)
open(os.path.join(out,'artifact.html'),'w').write(page('Makine Hesap','Makine mühendisliği hesap araçları',None,site=False,base='',start=None,search_meta=True))
# 2) statik site
S=os.path.join(out,'site'); os.makedirs(S)
open(os.path.join(S,'app.js'),'w').write(APPJS)
def w(path,content):
    p=os.path.join(S,path); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w').write(content)
KW=re.compile(r'hesap|hesab|tablo|dönüştür|diyagram',re.I)
def seo_title(t):
    """Arama başlığı: anahtar kelime 'Hesaplama' yoksa ilk bölüme eklenir; marka yalnızca sığarsa."""
    if not KW.search(t):
        head,sep,rest=t.partition(': ')
        t=head+' Hesaplama'+(': '+rest if sep else '')
    return t+' | Makine Hesap' if len(t)<=50 else t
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
    rs=[r for r in META if r['course']==t['course'] and r['slug']!=t['slug']][:8]
    if not rs: return ''
    return '<h2>İlgili hesap araçları</h2><ul class="exlinks">'+''.join(f'<li><a href="../{r["slug"]}/">{html.escape(r["title"])}</a></li>' for r in rs)+'</ul>'
ld=lambda d: '<script type="application/ld+json">'+json.dumps(d,ensure_ascii=False)+'</script>'
w('index.html',page('Makine Hesap: Makine Mühendisliği Hesap Araçları','Boru akışı, ısı değiştirici, buhar tablosu, kiriş, kesit, mil ve cıvata hesapları. Türkçe, adım adım çözümlü ve ücretsiz.','<main id="app"><section class="home"><h1>Makine mühendisliği hesapları, adım adım</h1><p class="lead">Ders kitabındaki formüllerle çalışan, sonucu ve çözüm adımlarını Türkçe gösteren ücretsiz hesap araçları.</p><ul>'+''.join(f'<li><a href="./{t["slug"]}/">{html.escape(t["title"])}</a></li>' for t in META)+'</ul></section></main>',site=True,base='./',start=None,canonical=DOMAIN+'/',js_on=True,extra_head=ld({"@context":"https://schema.org","@type":"WebSite","name":"Makine Hesap","alternateName":["makinehesap.com","Makinehesap"],"url":DOMAIN+'/',"inLanguage":"tr"})))
for t in META:
    url=f"{DOMAIN}/{t['slug']}/"
    w(f"{t['slug']}/index.html",page(seo_title(t['title']),tool_desc(t),f'<main id="app"><div class="ttl"><h1>{html.escape(t["title"])}</h1><p>{html.escape(t["intro"])}</p></div></main>',site=True,base='../',start=t['id'],canonical=url,theory=t['theory']+related(t),js_on=True,
      extra_head=ld({"@context":"https://schema.org","@type":"WebApplication","name":t['title'],"url":url,"applicationCategory":"EducationalApplication","operatingSystem":"Web","inLanguage":"tr","isAccessibleForFree":True,"offers":{"@type":"Offer","price":"0","priceCurrency":"TRY"},"description":t['intro']})+ld({"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Makine Hesap","item":DOMAIN+'/'},{"@type":"ListItem","position":2,"name":t['name'],"item":url}]})))
about=f'''<main><article class="page"><h1>Hakkında</h1><p>Makine Hesap, makine mühendisliği öğrencilerinin derslerde en sık yaptığı hesapları hızlı ve anlaşılır şekilde yapabilmesi için hazırlanmış ücretsiz bir araç setidir. Her araç sonucu, ilgili grafiği ve sayıların yerine konduğu adım adım çözümü gösterir.</p><h2>Hazırlayan</h2><p>{html.escape(CFG['author'])}</p><h2>Doğruluk</h2><p>Hesaplar ders kitaplarındaki standart bağıntılarla yapılır ve bağımsız referans çözümlerle test edilmiştir. Su ve buhar özellikleri uluslararası IAPWS-IF97 formülasyonundan hesaplanır. Yine de araçlar eğitim amaçlıdır; tasarım ve üretim kararlarında sonuçları bağımsız olarak doğrulayın.</p><h2>İletişim</h2><p>Hata bildirimi ve öneriler için: {CONTACT}</p></article></main>'''
w('hakkinda/index.html',page('Hakkında | Makine Hesap','Makine Hesap hakkında.',about,site=True,base='../',start=None,canonical=DOMAIN+'/hakkinda/'))
today=datetime.date.today().strftime('%d.%m.%Y')
privacy=f'''<main><article class="page"><h1>Gizlilik politikası</h1><p>Son güncelleme: {today}</p><h2>Girdiğiniz değerler</h2><p>Hesap araçlarına girdiğiniz değerler yalnızca kendi tarayıcınızda (localStorage) saklanır ve sunucumuza gönderilmez. Tarayıcı verilerinizi temizleyerek bunları silebilirsiniz.</p><h2>Çerezler ve reklamlar</h2><p>Bu site, Google AdSense dahil üçüncü taraf reklam hizmetleri kullanabilir. Google gibi üçüncü taraf sağlayıcılar, bu siteye ve diğer sitelere yaptığınız ziyaretlere dayalı reklam sunmak için çerez kullanabilir. Google'ın reklam çerezlerini kullanması, Google ve iş ortaklarının bu siteye ve/veya internetteki diğer sitelere yaptığınız ziyaretlere göre size reklam göstermesine olanak tanır.</p><p>Kişiselleştirilmiş reklamları <a href="https://www.google.com/settings/ads">Google Reklam Ayarları</a> sayfasından devre dışı bırakabilirsiniz. Üçüncü taraf sağlayıcıların kişiselleştirilmiş reklam çerezlerini <a href="https://www.aboutads.info/choices/">aboutads.info</a> adresinden de devre dışı bırakabilirsiniz.</p><h2>Ziyaret istatistikleri</h2><p>Siteyi geliştirmek için GoatCounter (goatcounter.com) ile anonim ziyaret istatistikleri toplanabilir: hangi sayfanın kaç kez görüntülendiği, tarayıcı türü, ekran boyutu ve kabaca ülke bilgisi. GoatCounter çerez kullanmaz, IP adresinizi saklamaz ve sizi kişisel olarak tanımlayacak bilgi toplamaz.</p><h2>Geri bildirim formu</h2><p>Geri bildirim formuyla gönderdiğin mesaj, isteğe bağlı e-posta adresin, bulunduğun sayfanın adresi ve o sayfadaki hesap girdileri, FormSubmit (formsubmit.co) hizmeti aracılığıyla site yöneticisine e-posta olarak iletilir. Bu bilgiler yalnızca siteyi geliştirmek ve sana cevap vermek için kullanılır, üçüncü kişilerle paylaşılmaz.</p><h2>KVKK</h2><p>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamındaki haklarınız için bizimle iletişime geçebilirsiniz: {CONTACT}</p></article></main>'''
w('gizlilik/index.html',page('Gizlilik Politikası | Makine Hesap','Makine Hesap gizlilik politikası.',privacy,site=True,base='../',start=None,canonical=DOMAIN+'/gizlilik/'))
w('404.html',page('Sayfa bulunamadı | Makine Hesap','Sayfa bulunamadı.',f'<main><article class="page"><h1>Sayfa bulunamadı</h1><p><a href="{DOMAIN}/">Tüm araçlara dönün.</a></p></article></main>',site=True,base=DOMAIN+'/',start=None))
w('ornekler/index.html',page('Çözümlü Örnek Sorular | Makine Hesap','Makine mühendisliği için adım adım çözümlü örnek sorular: akışkanlar, ısı transferi, termodinamik, mukavemet ve makine elemanları.','<main id="app">'+EXD['list']+'</main>',site=True,base='../',start='ornekler',canonical=DOMAIN+'/ornekler/',js_on=True))
w('sinavlar/index.html',page('Sınav Soruları: YTÜ Makine Tarzı Çözümlü Sorular | Makine Hesap','YTÜ makine mühendisliği vize ve final tarzında, öğrenci numarasına göre değişen çok şıklı, adım adım çözümlü sınav soruları.','<main id="app">'+EXD['sv']+'</main>',site=True,base='../',start='sinavlar',canonical=DOMAIN+'/sinavlar/',js_on=True))
w('tablolar/index.html',page('Tablolar ve Diyagramlar: Buhar Tablosu, Moody, IPE | Makine Hesap','Doymuş ve kızgın su buharı tabloları, Moody diyagramı, T-s ve h-s diyagramları, ideal gaz özellikleri, IPE profilleri, cıvata ve malzeme tabloları.','<main id="app">'+EXD['tbl']+'</main>',site=True,base='../',start='tablolar',canonical=DOMAIN+'/tablolar/',js_on=True))
for x in EXD['ex']:
    w(f"ornekler/{x['slug']}/index.html",page(x['title']+' (Çözümlü Örnek) | Makine Hesap',clip(x['q']),'<main id="app">'+x['html']+'</main>',site=True,base='../../',start='ornek-'+x['id'],canonical=f"{DOMAIN}/ornekler/{x['slug']}/",js_on=True))
for s in EXD['sz']:
    w(f"{s['slug']}/index.html",page(s['title']+' | Makine Hesap',clip(s['desc']),'<main id="app">'+s['html']+'</main>',site=True,base='../',start='sz-'+s['id'],canonical=f"{DOMAIN}/{s['slug']}/",js_on=True))
urls=[DOMAIN+'/',DOMAIN+'/ornekler/',DOMAIN+'/sinavlar/',DOMAIN+'/tablolar/']+[f"{DOMAIN}/{t['slug']}/" for t in META]+[f"{DOMAIN}/{s['slug']}/" for s in EXD['sz']]+[f"{DOMAIN}/ornekler/{x['slug']}/" for x in EXD['ex']]+[DOMAIN+'/hakkinda/',DOMAIN+'/gizlilik/']
d=datetime.date.today().isoformat()
w('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc><lastmod>{d}</lastmod></url>\n' for u in urls)+'</urlset>\n')
w('robots.txt',f'User-agent: *\nAllow: /\nSitemap: {DOMAIN}/sitemap.xml\n')
w('ads.txt','google.com, '+CFG['adsense'].replace('ca-','')+', DIRECT, f08c47fec0942fa0\n') if CFG.get('adsense') else None
if CFG.get('cname'): w('CNAME',CFG['cname']+'\n')
w('.nojekyll','')
print('ok', len(META),'araç;', sum(len(f) for _,_,f in os.walk(S)),'dosya')
