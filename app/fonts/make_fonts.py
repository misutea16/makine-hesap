"""Yazı tiplerini siteden sunmak için küçültülmüş woff2 dosyaları üretir.

Kaynak: @fontsource-variable/inter ve @fontsource-variable/space-grotesk (npm, OFL lisanslı).
Her aralık dosyası (latin, latin-ext, greek) sitede kullanılan karakterlere göre küçültülür;
Temel Latin, Latin-1 ve temel Yunan alfabesi her zaman tam tutulur.
Kullanım: python3 make_fonts.py <node_modules> <site-klasörü>
Çıktı: bu klasöre *.woff2 ve fonts.css (core.css'in başına eklenir).
Gerekenler: pip install fonttools brotli
"""
import os, sys, glob
from fontTools import subset
from fontTools.ttLib import TTFont

NM, SITE = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))

used = set()
for root, _, fs in os.walk(SITE):
    for f in fs:
        if f.endswith(('.html', '.js')):
            used.update(ord(c) for c in open(os.path.join(root, f), encoding='utf8', errors='ignore').read())
always = set(range(0x20, 0x7F)) | set(range(0xA0, 0x100)) | set(range(0x391, 0x3AA)) | set(range(0x3B1, 0x3CA)) \
    | {0x11E, 0x11F, 0x130, 0x131, 0x15E, 0x15F, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2032, 0x2033, 0x2212}
want = used | always

def ranges(cps):
    cps = sorted(cps); out = []; s = p = cps[0]
    for c in cps[1:]:
        if c == p + 1: p = c; continue
        out.append((s, p)); s = p = c
    out.append((s, p))
    return ','.join(f'U+{a:04X}' if a == b else f'U+{a:04X}-{b:04X}' for a, b in out)

css = []
JOBS = [('Inter', 'inter', ['latin', 'latin-ext', 'greek'], '100 900'),
        ('Space Grotesk', 'space-grotesk', ['latin', 'latin-ext'], '300 700')]
for fam, pkg, parts, wr in JOBS:
    for part in parts:
        src = os.path.join(NM, '@fontsource-variable', pkg, 'files', f'{pkg}-{part}-wght-normal.woff2')
        cmap = set(TTFont(src).getBestCmap())
        keep = cmap & want
        if not keep: continue
        out = os.path.join(HERE, f'{pkg}-{part}.woff2')
        opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['*']; opts.name_IDs = ['*']; opts.notdef_outline = True
        f = TTFont(src); s = subset.Subsetter(opts); s.populate(unicodes=keep); s.subset(f); f.flavor = 'woff2'; f.save(out)
        css.append(f"@font-face{{font-family:'{fam}';font-style:normal;font-display:swap;font-weight:{wr};src:url(/fonts/{pkg}-{part}.woff2) format('woff2');unicode-range:{ranges(keep)}}}")
        print(f'{pkg}-{part}: {len(keep)} karakter, {os.path.getsize(src)//1024} KB -> {os.path.getsize(out)//1024} KB')
open(os.path.join(HERE, 'fonts.css'), 'w').write('\n'.join(css) + '\n')
