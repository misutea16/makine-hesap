# İkinci sınıf çözümlü örnekleri (ornek2.js) için bağımsız referans testi.
# Her örneğin cevabı, sitedeki hesap motorundan bağımsız olarak burada yeniden hesaplanır.
# Çalıştır: python3 test_ornek2_ref.py
import json, math, os, subprocess, tempfile
import numpy as np
from scipy import stats, integrate, optimize

D = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs');const D=process.argv[2]+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\nconst EX={};\n'+fs.readFileSync(D+'ornek2.js','utf8')+`
const out=[];for(const id in EX)for(const e of EX[id]){const t=TOOLS.find(x=>x.id===id);const v=Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));Object.assign(v,e.v);const r=t.calc(v);
out.push({id,t:e.t,v,main:r.main,k:Object.fromEntries((r.kpis||[]).map(k=>[k[0],k.length>3?k.slice(1):k[1]]))})}
console.log(JSON.stringify(out));`);
"""
with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False) as f:
    f.write(JS); jsf = f.name
R = json.loads(subprocess.run(['node', jsf, D], capture_output=True, text=True, check=True).stdout)
os.unlink(jsf)

n = h = 0
def ok(c, m):
    global n, h
    n += 1
    if not c:
        h += 1; print('HATA:', m)
def near(a, b, rel=1e-3, ab=1e-9, m=''):
    ok(abs(a - b) <= max(ab, rel * abs(b)), f'{m}: site {a} ≠ ref {b}')
def num(s):  # "4,000 – 5,000" gibi metinlerden sayıları çıkar
    import re
    return [float(x.replace('.', '').replace(',', '.')) if ',' in x else float(x) for x in re.findall(r'-?\d+(?:[.,]\d+)?', str(s))]

def K(r, lab):
    x = r['k'][lab]
    return x[0] if isinstance(x, list) else x

g = 9.81
for r in R:
    v, tag, M = r['v'], r['id'] + ' / ' + r['t'], r['main'][1]
    i = r['id']
    if i == 'ode2':
        wn = math.sqrt(v['c'] / v['a']); z = v['b'] / (2 * math.sqrt(v['a'] * v['c']))
        near(K(r, 'Doğal frekans, ωₙ = √(c/a)'), wn, m=tag); near(K(r, 'Sönüm oranı, ζ = b/(2√(ac))'), z, m=tag)
        ok(('Eksik' in M) == (z < 1) and ('Aşırı' in M) == (z > 1), tag + ': çözüm türü ' + M)
    elif i == 'ode1':
        if v['md'].startswith('Newton'):
            p = v['h'] * v['A'] / (v['m'] * v['cc']); yinf = v['Ti']
        else:
            p = v['p']; yinf = v['q'] / v['p']
        t = -math.log((v['yh'] - yinf) / (v['y0'] - yinf)) / p
        near(M, t, m=tag); near(K(r, 'Zaman sabiti, τ = 1/p'), 1 / p, m=tag); near(K(r, 'Kararlı değer, y_∞ = q/p'), yinf, m=tag)
        # sayısal integrasyonla da doğrula
        s = integrate.solve_ivp(lambda tt, y: [-p * (y[0] - yinf)], [0, t], [v['y0']], rtol=1e-10, atol=1e-10)
        near(s.y[0, -1], v['yh'], 1e-5, m=tag + ' ivp')
    elif i == 'laplace':
        a, b, c, Kk = v['a'], v['b'], v['c'], v['K']
        if v['ft'].startswith('Basamak'):
            f, y0, y1, fin = (lambda tt: Kk), v['y0'], v['y1'], Kk / c
        else:  # impuls: y′(0+) = y′(0) + K/a
            f, y0, y1, fin = (lambda tt: 0.0), v['y0'], v['y1'] + Kk / a, 0.0
        s = integrate.solve_ivp(lambda tt, y: [y[1], (f(tt) - b * y[1] - c * y[0]) / a], [0, v['t']], [y0, y1], rtol=1e-11, atol=1e-12)
        near(M, s.y[0, -1], 1e-6, m=tag); near(K(r, 'Son değer, y(∞)'), fin, ab=1e-9, m=tag)
        ok('Kararlı' in K(r, 'Sistem') if isinstance(r['k']['Sistem'], str) else True, tag + ' kararlılık')
    elif i == 'kok':
        fx = {'pi*x^2*(3-x)/3 - 2': lambda x: math.pi * x * x * (3 - x) / 3 - 2, 'x*exp(x) - 2': lambda x: x * math.exp(x) - 2}[v['fx']]
        root = optimize.brentq(fx, 0, 2, xtol=1e-14)
        near(M, root, 1e-5, m=tag); ok(abs(K(r, 'f(kök)')) < 1e-4, tag + ' f(kök)')
    elif i == 'integral':
        fx = {'sqrt(1+4*x^2)': lambda x: math.sqrt(1 + 4 * x * x), 'ln(x)': math.log}[v['fx']]
        a, b, N = v['a'], v['b'], v['n']; hh = (b - a) / N; xs = [a + j * hh for j in range(N + 1)]; ys = [fx(x) for x in xs]
        trap = hh * (ys[0] / 2 + sum(ys[1:-1]) + ys[-1] / 2)
        simp = hh / 3 * (ys[0] + ys[-1] + 4 * sum(ys[1:-1:2]) + 2 * sum(ys[2:-1:2]))
        m_, d_ = (a + b) / 2, (b - a) / 2
        g2 = d_ * sum(fx(m_ + d_ * t) for t in (-1 / math.sqrt(3), 1 / math.sqrt(3)))
        g3 = d_ * (5 / 9 * fx(m_ - d_ * math.sqrt(.6)) + 8 / 9 * fx(m_) + 5 / 9 * fx(m_ + d_ * math.sqrt(.6)))
        exact = integrate.quad(fx, a, b, epsabs=1e-13)[0]
        near(K(r, 'Yamuk kuralı'), trap, 1e-9, m=tag); near(K(r, 'Simpson 1/3'), simp, 1e-9, m=tag)
        near(K(r, 'Gauss 2 nokta'), g2, 1e-9, m=tag); near(K(r, 'Gauss 3 nokta'), g3, 1e-9, m=tag)
        near(K(r, 'Referans (n = 2000 Simpson)'), exact, 1e-8, m=tag)
        if v['fx'] == 'ln(x)': near(exact, 3 * math.log(3) - 2, 1e-10, m=tag + ' metindeki kesin değer')
    elif i == 'regresyon':
        x = np.array(num(v['xs'])); y = np.array(num(v['ys'])); lab = f"x = {int(v['xp'])} için tahmin"
        if v['md'] == 'Doğrusal':
            b1, b0 = np.polyfit(x, y, 1); yh = b0 + b1 * x
            r2 = 1 - ((y - yh) ** 2).sum() / ((y - y.mean()) ** 2).sum(); pred = b0 + b1 * v['xp']
            near(K(r, 'Belirlilik katsayısı, R²'), r2, 1e-8, m=tag)
        else:
            bb, la = np.polyfit(x, np.log(y), 1); pred = math.exp(la + bb * v['xp'])
            ok(0.999 < K(r, 'Belirlilik katsayısı, R²') <= 1, tag + ' R²')
        near(K(r, lab), pred, 1e-6, m=tag)
    elif i == 'odesay':
        f = lambda x, y: -2 * x * y; x, y, hh = v['x0'], v['y0'], v['h']
        ye = yh_ = yr = y
        for _ in range(int(v['n'])):
            ye = ye + hh * f(x, ye)
            k1 = f(x, yh_); k2 = f(x + hh, yh_ + hh * k1); yh_ = yh_ + hh / 2 * (k1 + k2)
            q1 = f(x, yr); q2 = f(x + hh / 2, yr + hh / 2 * q1); q3 = f(x + hh / 2, yr + hh / 2 * q2); q4 = f(x + hh, yr + hh * q3)
            yr = yr + hh / 6 * (q1 + 2 * q2 + 2 * q3 + q4); x += hh
        near(K(r, 'Euler'), ye, 1e-9, m=tag); near(K(r, 'Heun'), yh_, 1e-9, m=tag); near(M, yr, 1e-9, m=tag)
        near(K(r, 'Kesin değer'), math.exp(-1), 1e-12, m=tag)
    elif i == 'interp':
        X = num(v['X']); Y = num(v['Y']); P = np.polyfit(X, Y, len(X) - 1)
        near(M, np.polyval(P, v['xp']), 1e-8, m=tag); ok(K(r, 'Polinom derecesi') == 3, tag + ' derece')
    elif i == 'sayturev':
        exact = 2 / math.e  # d/dx[x³e^(−x)] = x²e^(−x)(3 − x), x = 1
        f = lambda x: x ** 3 * math.exp(-x); hh = v['h']
        cd = (f(1 + hh) - f(1 - hh)) / (2 * hh)
        near(M, cd, 1e-9, m=tag); near(K(r, 'Gerçek f′(x₀) (referans)'), exact, 1e-7, m=tag)
        near(K(r, 'Richardson sonucu'), exact, 1e-5, m=tag)
    elif i == 'yuvarlanma':
        kr = {'Dolu küre': .4, 'İnce cidarlı halka / boru': 1.0}[v['sk']]; th = math.radians(v['th'])
        a = g * math.sin(th) / (1 + kr); mreq = math.tan(th) * kr / (1 + kr); ok(mreq < v['mu'], tag + ' kaymamalı')
        T = math.sqrt(2 * v['L'] / a)
        near(M, a, m=tag); near(K(r, 'Düzlem sonunda hız'), a * T, m=tag); near(K(r, 'Süre'), T, m=tag)
        near(K(r, 'Kaymama için gereken μ'), mreq, m=tag); near(K(r, 'Sürtünme kuvveti'), v['m'] * a * kr, m=tag)
        near(K(r, 'Dönme enerjisi payı'), 100 * kr / (1 + kr), m=tag)
    elif i == 'darbe2d':
        m1, m2, e = v['m1'], v['m2'], v['e']; a1, a2 = math.radians(v['a1']), math.radians(v['a2'])
        u1n, u1t = v['v1'] * math.cos(a1), v['v1'] * math.sin(a1); u2n, u2t = v['v2'] * math.cos(a2), v['v2'] * math.sin(a2)
        w1 = (m1 * u1n + m2 * u2n - m2 * e * (u1n - u2n)) / (m1 + m2); w2 = (m1 * u1n + m2 * u2n + m1 * e * (u1n - u2n)) / (m1 + m2)
        V1, V2 = math.hypot(w1, u1t), math.hypot(w2, u2t)
        s = str(r['main'][1]) + ' ' + str(r['main'][2] if len(r['main']) > 2 else '')
        vals = num(s); near(vals[0], V1, 2e-3, m=tag + ' v1′'); near(vals[1], V2, 2e-3, m=tag + ' v2′')
        def ang(a, b):
            return abs((a - b + 180) % 360 - 180)
        ok(ang(K(r, 'v₁′ yönü (n’den)'), math.degrees(math.atan2(u1t, w1))) < .01, tag + ' v1′ yönü')
        if V2 > 1e-9: ok(ang(K(r, 'v₂′ yönü (n’den)'), math.degrees(math.atan2(u2t, w2))) < .01, tag + ' v2′ yönü')
        E0 = .5 * m1 * v['v1'] ** 2 + .5 * m2 * v['v2'] ** 2; E1 = .5 * m1 * V1 ** 2 + .5 * m2 * V2 ** 2
        near(K(r, 'Enerji kaybı'), E0 - E1, 1e-6, m=tag)
    elif i == 'isenerji':
        th = math.radians(v['th']); m = v['m']; G = v['g']
        v1 = math.sqrt(v['v0'] ** 2 + 2 * G * v['d'] * (math.sin(th) - v['mu'] * math.cos(th)))
        net = m * G * (math.sin(th) - v['mu'] * math.cos(th))
        x = optimize.brentq(lambda x: .5 * v['k'] * x * x - net * x - .5 * m * v1 * v1, 1e-9, 10)
        near(K(r, 'Yaya çarpma hızı, v₁'), v1, m=tag); near(M, 1000 * x, m=tag)
        near(K(r, 'Yaydaki en büyük kuvvet'), v['k'] * x, m=tag)
        near(K(r, 'Sürtünmeyle kaybedilen enerji'), v['mu'] * m * G * math.cos(th) * (v['d'] + x), m=tag)
    elif i == 'cekme':
        A0 = math.pi * v['d0'] ** 2 / 4; Re = 1000 * v['Fe'] / A0; Rm = 1000 * v['Fm'] / A0
        near(M, Rm, m=tag); near(K(r, 'Akma dayanımı, R_e'), Re, m=tag); near(K(r, 'Akma oranı, R_e/R_m'), Re / Rm, m=tag)
        near(K(r, 'Kopma uzaması, A'), 100 * (v['Lu'] - v['L0']) / v['L0'], m=tag)
        near(K(r, 'Kesit daralması, Z'), 100 * (1 - (v['du'] / v['d0']) ** 2), m=tag)
        E = (1000 * v['Fel'] / A0) / (v['dLel'] / v['L0']) / 1000
        near(K(r, 'Elastisite modülü, E'), E, m=tag)
        ok((60 < E < 80) if v['d0'] == 8 else (195 < E < 215), tag + ' E gerçekçi aralıkta')
    elif i == 'fec':
        C = v['C']; CM = 6.7  # Fe₃C karbon oranı (Callister: %6,70)
        ok(('altı' in M) == (C < .76), tag + ' yapı')
        near(K(r, 'Ferrit (α) oranı (faz)'), 100 * (CM - C) / (CM - .022), m=tag)
        near(K(r, 'Sementit (Fe₃C) oranı (faz)'), 100 * (C - .022) / (CM - .022), m=tag)
        P = (C - .022) / (.76 - .022) if C < .76 else (CM - C) / (CM - .76)
        near(K(r, 'Perlit oranı'), 100 * P, 1e-6, m=tag)
    elif i == 'olcumseri':
        x = np.array([float(t) for t in v['xs'].split()])
        s = x.std(ddof=1); uA = s / math.sqrt(len(x)); uB = v['res'] / (2 * math.sqrt(3)); uc = math.sqrt(uA ** 2 + uB ** 2 + v['uc'] ** 2)
        near(K(r, 'Ortalama'), x.mean(), 1e-12, m=tag); near(K(r, 'Standart sapma, s'), s, 1e-9, m=tag)
        near(K(r, 'Birleşik standart belirsizlik, u_c'), uc, 1e-9, m=tag)
        near(K(r, 'Genişletilmiş belirsizlik (%95)'), 1.96 * uc, 5e-3, m=tag)
    elif i == 'belirsizlik':
        P = {a: (float(b), float(c)) for a, b, c in (z.split() for z in v['vs'].split(';'))}
        if 'pi' in v['fx']:
            m_, d_, h_ = P['m'][0], P['d'][0], P['h'][0]; y = 4 * m_ / (math.pi * d_ ** 2 * h_)
            parts = [y / m_ * P['m'][1], 2 * y / d_ * P['d'][1], y / h_ * P['h'][1]]
            ok(7.7 < y < 8.1, tag + ' çelik yoğunluğu')
        else:
            m_, vv = P['m'][0], P['v'][0]; y = .5 * m_ * vv * vv
            parts = [.5 * vv * vv * P['m'][1], m_ * vv * P['v'][1]]
            ok(parts[1] > parts[0], tag + ' hız katkısı baskın')
        uc = math.sqrt(sum(p * p for p in parts))
        near(K(r, 'Sonuç, y'), y, 1e-9, m=tag); near(K(r, 'Birleşik standart belirsizlik, u_c'), uc, 1e-4, m=tag)
        near(K(r, 'Bağıl belirsizlik'), 100 * uc / y, 1e-4, m=tag); near(K(r, 'En kötü durum (doğrusal toplam)'), sum(parts), 1e-4, m=tag)
        near(K(r, 'Genişletilmiş (k = 2)'), 2 * uc, 1e-4, m=tag)
    elif i == 'kopru':
        k, Vx, nu = v['GF'], v['Vx'], v['nu']
        if v['tp'].startswith('Tam'):
            eps = v['Vo'] * 1e-3 / (Vx * k)
            near(M, eps * 1e6, m=tag); near(K(r, 'Gerilme, σ = E·ε'), v['E'] * 1e3 * eps, m=tag)
        else:
            Vo = Vx * k / 4 * (1 + nu) * v['eps'] * 1e-6
            near(M, Vo * 1e3, m=tag); near(K(r, 'Duyarlılık'), Vx * k * (1 + nu) / 4 * 1e-3, m=tag)
    elif i == 'dokum':
        V = v['a'] * v['b'] * v['c']; A = 2 * (v['a'] * v['b'] + v['b'] * v['c'] + v['a'] * v['c']); Mo = V / A
        near(M, v['C'] * Mo ** v['n'], m=tag); near(K(r, 'Döküm modülü, V/A'), Mo, m=tag)
        Mb = Mo * v['kr'] ** (1 / v['n']); Db = Mb * (4 * v['rLD'] + 2) / v['rLD']   # silindir: V/A = D·H/(4H + 2D)
        near(K(r, 'Besleyici çapı, D_b'), Db, m=tag); near(K(r, 'Besleyici yüksekliği, H_b'), v['rLD'] * Db, m=tag)
    elif i == 'talasli':
        nn = 1000 * v['Vc'] / (math.pi * v['D']); st = [float(z) for z in v['rpm'].split(',')]
        sel = max([z for z in st if z <= nn] or [min(st)]); L = v['L'] + v['lg'] + v['lc']
        near(K(r, 'Hesaplanan devir, n'), nn, m=tag); ok(K(r, 'Seçilen standart devir') == sel, tag + ' devir seçimi')
        near(K(r, 'Gerçek kesme hızı'), math.pi * v['D'] * sel / 1000, m=tag); near(M, L * v['i'] / (v['f'] * sel), m=tag)
    elif i == 'arkkaynak':
        lo, hi = num(K(r, 'Kaynak akımı aralığı'))[:2]; d = num(K(r, 'Elektrot çapı aralığı'))[:2]
        near(lo, v['K'] * d[0], m=tag); near(hi, v['K'] * d[1], m=tag); ok(d == [4, 5], tag + ' 8 mm sac için 4–5 mm elektrot')
        near(K(r, 'Isı girdisi, Q'), v['U'] * M * v['eta'] * 60 / v['vk'], m=tag); near(M, (lo + hi) / 2, m=tag)
    elif i == 'yigma':
        V = math.pi * v['Dh'] ** 2 * v['h'] / 4; h0 = V / (math.pi * v['d0'] ** 2 / 4); e = math.log(h0 / v['h'])
        Yf = v['K'] * e ** v['n']; Kf = 1 + .4 * v['mu'] * v['Dh'] / v['h']
        near(K(r, 'Kalıptan çıkması gereken boy, h₀'), h0, m=tag); near(K(r, 'Gerçek birim şekil değişimi, ε'), e, m=tag)
        near(K(r, 'Akma gerilmesi, Y_f'), Yf, m=tag); near(M, Kf * Yf * math.pi * v['Dh'] ** 2 / 4 / 1000, m=tag)
    elif i == 'normal':
        N = stats.norm(v['mu'], v['s']); P = N.cdf(v['b']) - N.cdf(v['a'])
        near(M, 100 * P, 1e-6, m=tag); near(K(r, 'Aralık dışı (ppm)'), 1e6 * (1 - P), 1e-5, m=tag)
        near(K(r, '%99 yüzdelik değeri'), N.ppf(.99), 1e-6, m=tag)
    elif i == 'binom':
        Dd = stats.binom(int(v['n']), v['p']) if v['tp'] == 'Binom' else stats.poisson(v['lam']); k = int(v['k'])
        near(M, 100 * Dd.pmf(k), 1e-8, m=tag); near(K(r, f'P(X ≤ {k})'), 100 * Dd.cdf(k), 1e-8, m=tag)
        if f'P(X > {k})' in r['k']: near(K(r, f'P(X > {k})'), 100 * Dd.sf(k), 1e-8, m=tag)
        near(K(r, 'Standart sapma'), Dd.std(), 1e-8, m=tag)
    elif i == 'ttest':
        x = [float(z) for z in v['xs'].split()]; t, p = stats.ttest_1samp(x, v['mu0'])
        near(K(r, 'Test istatistiği, t'), t, 1e-8, m=tag); near(K(r, 'p değeri'), p, 1e-6, m=tag)
        near(K(r, 'Kritik t'), stats.t.ppf(1 - v['al'] / 2, len(x) - 1), 1e-6, m=tag); ok(('reddedilir' in M) == (p < v['al']), tag + ' karar')
    elif i == 'ikiorneklem':
        t, p = stats.ttest_ind_from_stats(v['m1'], v['s1'], v['n1'], v['m2'], v['s2'], v['n2'], equal_var=False)
        a, b = v['s1'] ** 2 / v['n1'], v['s2'] ** 2 / v['n2']; nu = (a + b) ** 2 / (a * a / (v['n1'] - 1) + b * b / (v['n2'] - 1))
        near(M, t, 1e-8, m=tag); near(K(r, 'p-değeri'), p, 1e-5, m=tag); near(K(r, 'Serbestlik derecesi, ν'), nu, 1e-8, m=tag)
    elif i == 'orantesti':
        p1, p2 = v['x1'] / v['n1'], v['x2'] / v['n2']; pp = (v['x1'] + v['x2']) / (v['n1'] + v['n2'])
        se = math.sqrt(pp * (1 - pp) * (1 / v['n1'] + 1 / v['n2'])); z = (p1 - p2) / se
        near(M, z, 1e-8, m=tag); near(K(r, 'Standart hata'), se, 1e-8, m=tag); near(K(r, 'p-değeri'), stats.norm.sf(z), 1e-6, m=tag)
    elif i == 'rlc':
        w = 2 * math.pi * v['f']; ZL = 1j * w * v['L'] * 1e-3; ZC = 1 / (1j * w * v['C'] * 1e-6)
        Z = v['R'] + ZL + ZC if v['bg'] == 'Seri' else 1 / (1 / v['R'] + 1 / ZL + 1 / ZC)
        I = v['V'] / abs(Z); S = v['V'] * I * np.exp(1j * np.angle(Z))
        near(M, I, 1e-9, m=tag); near(K(r, 'Empedans, |Z|'), abs(Z), 1e-9, m=tag); near(K(r, 'Faz açısı, φ'), math.degrees(np.angle(Z)), 1e-6, m=tag)
        near(K(r, 'Aktif güç, P'), S.real, 1e-6, m=tag); near(K(r, 'Reaktif güç, Q'), S.imag, 1e-6, m=tag)
        near(K(r, 'Rezonans frekansı'), 1 / (2 * math.pi * math.sqrt(v['L'] * 1e-3 * v['C'] * 1e-6)), 1e-9, m=tag)
    elif i == 'ucfaz':
        t1, t2 = math.tan(math.acos(v['pf1'])), math.tan(math.acos(v['pf2'])); Qc = v['P'] * (t1 - t2)
        I1 = v['P'] * 1e3 / (math.sqrt(3) * v['V'] * v['pf1']); I2 = v['P'] * 1e3 / (math.sqrt(3) * v['V'] * v['pf2'])
        near(M, Qc, 1e-9, m=tag); near(K(r, 'Mevcut hat akımı'), I1, 1e-9, m=tag); near(K(r, 'Kompanzasyon sonrası akım'), I2, 1e-9, m=tag)
        near(K(r, 'Faz başına C (üçgen)'), Qc * 1e3 / (3 * 2 * math.pi * v['f'] * v['V'] ** 2) * 1e6, 1e-9, m=tag)
        near(K(r, 'Hat kayıplarındaki azalma'), 100 * (1 - (I2 / I1) ** 2), 1e-9, m=tag)
    elif i == 'asenkron':
        ns = 120 * v['f'] / v['p']; s = (ns - v['n']) / ns; Pin = v['P'] / (v['eta'] / 100); Pag = v['P'] / (1 - s)
        near(K(r, 'Senkron devir, n_s'), ns, m=tag); near(K(r, 'Kayma, s'), 100 * s, m=tag)
        near(M, v['P'] * 1e3 / (2 * math.pi * v['n'] / 60), m=tag); near(K(r, 'Şebekeden çekilen güç'), Pin, m=tag)
        near(K(r, 'Hat akımı'), Pin * 1e3 / (math.sqrt(3) * v['V'] * v['pf']), m=tag); near(K(r, 'Toplam kayıp'), Pin - v['P'], m=tag)
        near(K(r, 'Rotor bakır kaybı (yaklaşık)'), s * Pag, m=tag)
    elif i == 'kanaltasinim':
        # Ayrıntılı bağımsız kontrol test_isi2_ref.py dosyasında (CoolProp ile); burada geometri ve enerji dengesi
        near(K(r, 'Hidrolik çap, D_h'), 2 * v['a'] * v['b'] / (v['a'] + v['b']), m=tag)
        ok(abs(K(r, 'Hidrolik çap, D_h') - 4 * v['a'] * v['b'] / (2 * (v['a'] + v['b']))) < 1e-9, tag + ' D_h = 4A/p')
    elif i == 'ampul':
        # Ayrıntılı bağımsız kontrol test_isi2_ref.py dosyasında; burada ışınım terimi ve enerji dengesi
        Ts = M if v['md'].startswith('Güçten') else K(r, 'Cam yüzey sıcaklığı, T_s'); A = math.pi * (v['D'] / 1000) ** 2
        near(K(r, 'Işınımla atılan, Q̇_ış'), v['eps'] * 5.67e-8 * A * ((Ts + 273.15) ** 4 - (v['Tsur'] + 273.15) ** 4), m=tag)
        tot = K(r, 'Taşınımla atılan, Q̇_taş') + K(r, 'Işınımla atılan, Q̇_ış')
        near(tot, v['P'] * v['fh'] / 100 if v['md'].startswith('Güçten') else M, m=tag)
    else:
        ok(False, 'referans hesabı yazılmamış araç: ' + i)

ok(len(R) >= 40, f'örnek sayısı {len(R)}')
print(f'ORNEK2 REF {n} kontrol, hata {h}')
raise SystemExit(1 if h else 0)
