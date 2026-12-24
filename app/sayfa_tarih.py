# Site haritasındaki <lastmod> için: sayfanın ana içeriği gerçekten değişmedikçe tarih değişmez.
import re,html,hashlib
def imza(src):
    """Ana içerik + konu anlatımının yalnız harf ve rakamlarından özet. Menü, alt bilgi, biçim ve noktalama sayılmaz."""
    m=re.search(r'<main.*?</main>',src,re.S); t=m.group(0) if m else ''
    for a in re.findall(r'<article class="theory".*?</article>',src,re.S):
        if a not in t: t+=a
    t=re.sub(r'<p class="szgeri">.*?</p>','',t,flags=re.S)  # bütün örneklerde ortak dönüş bağlantısı
    t=re.sub(r'<(script|style).*?</\1>','',t,flags=re.S)
    t=html.unescape(re.sub(r'<[^>]+>','',t))
    return hashlib.sha1(re.sub(r'[\W_]+','',t.lower()).encode()).hexdigest()[:16]
