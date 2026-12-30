"""Yazı tiplerini siteden sunmak için küçültülmüş woff2 dosyaları üretir.

Kaynak: @fontsource-variable/inter, inter-ui ve @expo-google-fonts/barlow (npm, OFL lisanslı).
Barlow yalnız başlık ve sonuç sayılarında kullanılır; tek kalınlık (600), Latin ve Türkçe harfler tek dosyada.
Her aralık dosyası (latin, latin-ext, greek) sitede kullanılan karakterlere göre küçültülür;
Temel Latin, Latin-1 ve temel Yunan alfabesi her zaman tam tutulur.
fontsource dosyalarında alt/üst simge rakamları (₂ ⁴), oklar, √ ≈ ≤ ∂ ∞ ve birleşen üst işaretler (θ̇ k̂) yoktur; bunlar Inter'in tam
sürümünden (inter-ui, aynı 4.001 sürümü, opsz = 14) gelir: işaretler "math" dosyasına, birleşen işaretler her Inter dosyasına eklenir.
Kullanım: python3 make_fonts.py <node_modules> <site-klasörü>
Çıktı: bu klasöre *.woff2 ve fonts.css (core.css'in başına eklenir).
Gerekenler: pip install fonttools brotli
"""
import os, sys, glob
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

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

# Inter'in tam sürümü; yalnız kalınlık ekseni bırakılır (fontsource dosyalarıyla aynı kesit), o da sitede kullanılan 400–700 aralığına indirilir
TAM = os.path.join(HERE, '_inter_tam.ttf')
_f = TTFont(os.path.join(NM, 'inter-ui', 'variable', 'InterVariable.woff2')); _f = instancer.instantiateVariableFont(_f, {'opsz': 14, 'wght': (400, 700)}); _f.flavor = None; _f.save(TAM)
TAMK = set(TTFont(TAM).getBestCmap()); BIRLESEN = {0x302, 0x304, 0x307, 0x308}
TURKCE = {ord(c) for c in 'ĞğİıŞş'}  # her sayfada geçer: ayrı dosya beklenmesin diye latin dosyasına girer
GENIS = {'latin': BIRLESEN | TURKCE, 'latin-ext': BIRLESEN | {0x232}, 'greek': BIRLESEN}

def baglanti(f):
    """Inter'de θ, φ, σ gibi harflerin üst işaret bağlantı noktası yok; nokta harfin sağına kayıyor. Harfin ortasına, tepesine göre nokta eklenir."""
    from fontTools.ttLib.tables import otTables as ot
    from fontTools.pens.boundsPen import BoundsPen
    cm = f.getBestCmap(); gs = f.getGlyphSet(); sira = f.getReverseGlyphMap()
    # Inter'de Yunan yazısı için 'mark' özelliği tanımlı değil; genel yazıdaki tanım kopyalanır
    S = {r.ScriptTag: r.Script.DefaultLangSys for r in f['GPOS'].table.ScriptList.ScriptRecord}; F = f['GPOS'].table.FeatureList.FeatureRecord
    ek = [i for i in S['DFLT'].FeatureIndex if F[i].FeatureTag in ('mark', 'mkmk')]
    if 'grek' in S: S['grek'].FeatureIndex = sorted(set(S['grek'].FeatureIndex) | set(ek)); S['grek'].FeatureCount = len(S['grek'].FeatureIndex)
    def tepe(g): b = BoundsPen(gs); gs[g].draw(b); return b.bounds
    for l in f['GPOS'].table.LookupList.Lookup:
        for t in l.SubTable:
            t = getattr(t, 'ExtSubTable', t)
            if type(t).__name__ != 'MarkBasePos': continue
            G = list(t.BaseCoverage.glyphs); R = list(t.BaseArray.BaseRecord); o = cm[0x3BF]; oa = R[G.index(o)].BaseAnchor[0]; oy = tepe(o)[3]
            for c in range(0x3B1, 0x3CA):
                g = cm.get(c)
                if not g or g in G: continue
                b = tepe(g); a = ot.Anchor(); a.Format = 1; a.XCoordinate = round((b[0] + b[2]) / 2); a.YCoordinate = round(oa.YCoordinate + b[3] - oy)
                r = ot.BaseRecord(); r.BaseAnchor = [a] + [None] * (t.ClassCount - 1); G.append(g); R.append(r)
            z = sorted(zip(G, R), key=lambda x: sira[x[0]]); t.BaseCoverage.glyphs = [x[0] for x in z]; t.BaseArray.BaseRecord = [x[1] for x in z]; t.BaseArray.BaseCount = len(z)

css = []; verilen = set()
JOBS = [('Inter', 'inter', ['latin', 'latin-ext', 'greek', 'math'], '400 700'),
        ('Barlow', 'barlow', ['600'], '600')]
for fam, pkg, parts, wr in JOBS:
    for part in parts:
        if pkg == 'inter':
            src = TAM
            if part == 'math': keep = {c for c in TAMK & used if c > 0x2000 and c != 0x200B} - verilen
            else: keep = (set(TTFont(os.path.join(NM, '@fontsource-variable', pkg, 'files', f'{pkg}-{part}-wght-normal.woff2')).getBestCmap()) & want) | (GENIS[part] & TAMK)
            # boşluk yalnız latin'de kalır: başka bir aralıkta da olsa tarayıcı o dosyayı her sayfada indirir
            if part in ('latin-ext', 'greek'): keep -= {0x20, 0xA0} | TURKCE
            verilen |= keep
        else:
            src = os.path.join(NM, '@expo-google-fonts', 'barlow', '600SemiBold', 'Barlow_600SemiBold.ttf')
            keep = (set(TTFont(src).getBestCmap()) & (used | set(range(0x20, 0x7F)) | {ord(c) for c in 'çğıöşüâîûÇĞİÖŞÜÂÎÛ·²³⁴⁵⁶°µ×−–’“”…√≤≥≈∞Δπμ½'})) - BIRLESEN  # Q̇, x̄ gibi yazımlar Inter'den gelsin: bu yazı tipinde bağlantı noktaları eksik
        if not keep: continue
        out = os.path.join(HERE, f'{pkg}-{part}.woff2')
        opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['kern', 'mark', 'mkmk', 'ccmp', 'locl', 'liga', 'calt', 'tnum'] if pkg == 'inter' else ['kern', 'ccmp', 'locl', 'liga', 'tnum', 'mark']; opts.name_IDs = ['*']; opts.notdef_outline = True
        f = TTFont(src); s = subset.Subsetter(opts); s.populate(unicodes=keep); s.subset(f)
        if part == 'greek': baglanti(f)
        f.flavor = 'woff2'; f.save(out)
        css.append(f"@font-face{{font-family:'{fam}';font-style:normal;font-display:swap;font-weight:{wr};src:url(/fonts/{pkg}-{part}.woff2) format('woff2');unicode-range:{ranges(keep)}}}")
        print(f'{pkg}-{part}: {len(keep)} karakter, {os.path.getsize(src)//1024} KB -> {os.path.getsize(out)//1024} KB')
# Yazı tipi inene kadar kullanılan yedekler: Arial, asıl yazının genişlik ve yüksekliğine getirilir; böylece yazı değişince satırlar kaymaz
css += ["@font-face{font-family:'Inter yedek';src:local('Arial');size-adjust:107.12%;ascent-override:90.44%;descent-override:22.52%;line-gap-override:0%}",
        "@font-face{font-family:'Barlow yedek';src:local('Arial Bold'),local('Arial-BoldMT');size-adjust:90%;ascent-override:111%;descent-override:22.2%;line-gap-override:0%}"]
open(os.path.join(HERE, 'fonts.css'), 'w').write('\n'.join(css) + '\n')
os.remove(TAM)
