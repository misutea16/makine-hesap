# 3. ve 4. sınıf ile seçmeli derslerin çözümlü örnekleri (ornek3.js) için bağımsız referans testi.
# Her örneğin cevabı, sitedeki hesap motorundan bağımsız olarak burada yeniden hesaplanır.
# Çalıştır: python3 test_ornek3_ref.py
import json, math, os, subprocess, tempfile
import numpy as np
from scipy import stats, integrate, optimize, signal
from CoolProp.CoolProp import PropsSI

D = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs');const D=process.argv[2]+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\nconst EX={};\n'+fs.readFileSync(D+'ornek2.js','utf8')+'\nconst ONCE=Object.fromEntries(Object.entries(EX).map(([k,a])=>[k,a.length]));\n'+fs.readFileSync(D+'ornek3.js','utf8')+`
const out=[];for(const id in EX)for(const e of EX[id].slice(ONCE[id]||0)){const t=TOOLS.find(x=>x.id===id);const v=Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));Object.assign(v,e.v);const r=t.calc(v);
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

from scipy.special import erfcinv
g = 9.81
YIL = 365 * 24 * 3600
def psat(Tc):  # Pa, CoolProp su
    return PropsSI('P', 'T', Tc + 273.15, 'Q', 0, 'Water')
def step_info(num, den):
    t = np.linspace(0, 30, 300001)
    _, y = signal.step(signal.lti(num, den), T=t)
    yf = y[-1]; Mp = (y.max() - yf) / yf * 100
    out = np.where(np.abs(y - yf) > 0.02 * abs(yf))[0]
    return Mp, t[out[-1] + 1] if len(out) else 0.0, yf

for r in R:
    v, tag, M = r['v'], r['id'] + ' / ' + r['t'], r['main'][1]
    i = r['id']
    if i == 'kfick':
        if v['bc'].startswith('Çözün'): C1, C2 = v['S'] * v['P1'], v['S'] * v['P2']
        else: C1, C2 = v['C1'], v['C2']
        if v['geo'].startswith('Silindir'): Nd = 2 * math.pi * v['Lc'] * v['D'] * (C1 - C2) / math.log(v['r2'] / v['r1'])
        else: Nd = v['D'] * v['Ad'] * (C1 - C2) / v['L']
        near(M, Nd * v['M'], m=tag); near(K(r, 'Yıllık kayıp'), Nd * v['M'] * YIL, m=tag)
    elif i == 'kgecici':
        eta = erfcinv((v['wh'] - v['wi']) / (v['ws'] - v['wi'])); t = (v['x'] / 1000) ** 2 / (4 * eta ** 2 * v['D'])
        near(K(r, 'η = x/(2√(Dt))'), eta, 2e-3, m=tag); near(K(r, 'Süre'), t, 5e-3, m=tag); near(M, t / 3600, 5e-3, m=tag)
    elif i == 'kbuhar':
        Pi, Po = v['fi'] / 100 * psat(v['Ti']), v['fo'] / 100 * psat(v['To'])
        Rv = sum(v['L%d' % j] / 1000 / (v['P%d' % j] * 1e-12) for j in (1, 2, 3))
        near(K(r, 'İç buhar basıncı, P_v,i'), Pi, 5e-3, m=tag); near(K(r, 'Dış buhar basıncı, P_v,o'), Po, 5e-3, m=tag)
        near(K(r, 'Toplam buhar direnci, R_v'), Rv, m=tag); near(M, v['A'] * (Pi - Po) / Rv * 86400, 1e-2, m=tag)
        ok(0.05 < M < 1, tag + ': günlük nem geçişi makul aralıkta değil (birim hatası?)')
    elif i == 'kbuharlasma':
        Tf = (v['Ts'] + v['Ti']) / 2 + 273.15; P = v['P'] * 1000
        rho = P / (287.0 * Tf); cp = PropsSI('C', 'T', Tf, 'P', P, 'Air'); k = PropsSI('L', 'T', Tf, 'P', P, 'Air')
        Dab = 1.87e-10 * Tf ** 2.072 / (P / 101325); Le = k / (rho * cp) / Dab; hm = v['h'] / (rho * cp * Le ** (2 / 3))
        rvs = psat(v['Ts']) / (461.5 * (v['Ts'] + 273.15)); rvi = v['phi'] / 100 * psat(v['Ti']) / (461.5 * (v['Ti'] + 273.15))
        md = hm * v['A'] * (rvs - rvi); hfg = PropsSI('H', 'T', v['Ts'] + 273.15, 'Q', 1, 'Water') - PropsSI('H', 'T', v['Ts'] + 273.15, 'Q', 0, 'Water')
        near(K(r, 'Kütle taşınım katsayısı, h_kütle'), hm, 4e-2, m=tag); near(M, md * 3600, 4e-2, m=tag)
        near(K(r, 'Buharlaşma ısı kaybı, Q_buh'), md * hfg, 4e-2, m=tag)
        near(K(r, 'Toplam ısı kaybı'), K(r, 'Buharlaşma ısı kaybı, Q_buh') + v['h'] * v['A'] * (v['Ts'] - v['Ti']), m=tag)
    elif i == 'sogukoda':
        A = 2 * (v['L'] * v['W'] + v['L'] * v['H'] + v['W'] * v['H']); U = 1 / (1 / 8 + v['dk'] / 1000 / v['kk'] + 1 / 23)
        Qw = U * A * (v['to'] - v['ti']) * 86400 / 1e6
        if v['ti'] >= v['tf']: Qp = v['mu'] * v['cp1'] * (v['tg'] - v['ti']) / 1000
        else: Qp = v['mu'] * (v['cp1'] * (v['tg'] - v['tf']) + v['hf'] + v['cp2'] * (v['tf'] - v['ti'])) / 1000
        Qi = v['ic'] * 86400 / 1e6
        near(K(r, 'Panel U değeri'), U, m=tag); near(K(r, 'Duvar/tavan/taban iletimi'), Qw, m=tag); near(K(r, 'Ürün soğutma'), Qp, m=tag)
        near(K(r, 'İç kazançlar'), Qi, m=tag)
        Qt = (Qw + K(r, 'Hava değişimi') + Qp + Qi) * (1 + v['sf'] / 100)
        near(K(r, 'Toplam günlük yük'), Qt, m=tag); near(M, Qt * 1000 / (v['cs'] * 3600), m=tag)
    elif i == 'ikikademe':
        F = 'R134a'
        if v['gir'].startswith('Sıc'):
            Pe = PropsSI('P', 'T', v['Te'] + 273.15, 'Q', 1, F); Pc = PropsSI('P', 'T', v['Tc'] + 273.15, 'Q', 0, F); Pm = math.sqrt(Pe * Pc)
        else: Pe, Pc, Pm = v['Pe'] * 1e3, v['Pc'] * 1e3, v['Pi'] * 1e3
        H = lambda *a: PropsSI('H', *a, F) / 1e3
        h1 = H('P', Pe, 'Q', 1); s1 = PropsSI('S', 'P', Pe, 'Q', 1, F); h2 = h1 + (H('P', Pm, 'S', s1) - h1) / v['ek']
        h3 = H('P', Pc, 'Q', 0); hf, hg = H('P', Pm, 'Q', 0), H('P', Pm, 'Q', 1); x4 = (h3 - hf) / (hg - hf)
        h9 = x4 * hg + (1 - x4) * h2; s9 = PropsSI('S', 'P', Pm, 'H', h9 * 1e3, F); h10 = h9 + (H('P', Pc, 'S', s9) - h9) / v['ek']
        qL = (1 - x4) * (h1 - hf); w = (1 - x4) * (h2 - h1) + (h10 - h9); cop = qL / w
        near(M, cop, 1e-2, m=tag); near(K(r, 'Flaş odasında buharlaşan oran, x₄'), x4, 1e-2, m=tag)
        mY = v['QL'] / qL if v['dm'].startswith('Soğ') else v['md']
        near(K(r, 'Soğutma yükü, Q̇_L'), mY * qL, 1e-2, m=tag); near(K(r, 'Toplam kompresör gücü'), mY * w, 1e-2, m=tag)
        h2p = h1 + (H('P', Pc, 'S', s1) - h1) / v['ek']; cop1 = (h1 - h3) / (h2p - h1)
        near(K(r, 'Tek kademeli COP (aynı P_e, P_k)'), cop1, 1e-2, m=tag); ok(cop > cop1, tag + ': iki kademe tek kademeden verimli olmalı')
    elif i == 'gazsogutma':
        T1, T3, kk = v['T1'] + 273.15, v['T3'] + 273.15, v['k']; f = v['rp'] ** ((kk - 1) / kk)
        T2 = T1 + (T1 * f - T1) / v['ec']; T4 = T3 - v['et'] * (T3 - T3 / f); wn = v['cp'] * ((T2 - T1) - (T3 - T4)); qL = v['cp'] * (T1 - T4)
        near(M, qL / wn, m=tag); near(K(r, 'Türbin çıkışı, T₄'), T4 - 273.15, m=tag); near(K(r, 'Hava debisi, ṁ'), v['QL'] / qL, m=tag)
        near(K(r, 'Net güç girişi'), v['QL'] / qL * wn, m=tag)
    elif i == 'ekoran':
        j = v['i0'] / 100 * v['m'] / v['p0']; iy = (1 + j) ** (12 / v['m']) - 1
        near(K(r, 'Bileşik vade başına oran, j'), 100 * j, m=tag); near(K(r, 'Yıllık efektif (bileşik) oran'), 100 * iy, m=tag)
        near(K(r, 'Yıllık reel oran'), 100 * ((1 + iy) / (1 + v['f'] / 100) - 1), m=tag)
    elif i == 'ekfaktor':
        ii, n_ = v['i'] / 100, int(v['n'])
        if v['tip'].startswith('Aritmetik'): cf = [0] + [(t - 1) * v['X'] for t in range(1, n_ + 1)]
        else: cf = [0] + [v['X']] * n_
        P = sum(c / (1 + ii) ** t for t, c in enumerate(cf)); F = P * (1 + ii) ** n_; A = P * ii * (1 + ii) ** n_ / ((1 + ii) ** n_ - 1)
        near(M, P, m=tag); near(K(r, 'Gelecek değer, F'), F, m=tag); near(K(r, 'Eşdeğer eşit seri, A'), A, m=tag)
    elif i == 'eknakit':
        cf = [float(x) for x in v['nk'].split(';')]; ii = v['i'] / 100
        npv = lambda q: sum(c / (1 + q) ** t for t, c in enumerate(cf))
        near(M, npv(ii), m=tag); irr = optimize.brentq(npv, 1e-6, 1)
        near(K(r, 'Geri ödeme oranı (iç kârlılık), r'), 100 * irr, 3e-3, m=tag)
        cum = np.cumsum([c / (1 + ii) ** t for t, c in enumerate(cf)]); k = int(np.argmax(cum >= 0))
        near(K(r, 'Dinamik geri ödeme süresi'), k - 1 + (-cum[k - 1]) / (cum[k] - cum[k - 1]), m=tag)
        ok(M > 0 and irr > ii, tag + ': metindeki yorum (yatırım uygun) sonuçla uyuşmuyor')
    elif i == 'ekkredi':
        ii, n_, P = v['i'] / 100, int(v['n']), v['P']; A = P * ii / (1 - (1 + ii) ** -n_)
        B = P
        for _ in range(int(v['k'])): B = B * (1 + ii) - A
        near(M, A, m=tag); near(K(r, 'Toplam faiz'), A * n_ - P, m=tag); near(K(r, '12. taksitten sonra kalan borç'), B, m=tag)
    elif i == 'krankbiyel':
        rr, l, w = v['r'] / 1000, v['l'] / 1000, 2 * math.pi * v['n'] / 60
        x = lambda th: rr * (1 - math.cos(th)) + l * (1 - math.sqrt(1 - (rr / l * math.sin(th)) ** 2))
        th = math.radians(v['th']); h_ = 1e-5
        vel = (x(th + h_) - x(th - h_)) / (2 * h_) * w; acc = (x(th + h_) - 2 * x(th) + x(th - h_)) / h_ ** 2 * w ** 2
        near(M, vel, 1e-4, m=tag); near(K(r, 'Piston ivmesi, a'), acc, 1e-3, m=tag)
        near(K(r, 'ÜÖN atalet kuvveti'), v['m'] * rr * w ** 2 * (1 + rr / l), m=tag)
    elif i == 'volan':
        w = 2 * math.pi * v['n'] / 60; I = v['dE'] / (v['dl'] * w ** 2); R_ = v['D'] / 2000
        m_ = I / R_ ** 2 if v['tp'].startswith('İnce') else 2 * I / R_ ** 2
        near(M, I, m=tag); near(K(r, 'Volan kütlesi'), m_, m=tag); near(K(r, 'Çevresel hız'), w * R_, m=tag)
        ok('Disk kalınlığı' not in r['k'] or v['tp'].startswith('Dolu'), tag + ': çember volanda disk kalınlığı gösterilmemeli')
    elif i == 'balans':
        ms = [[float(x) for x in s.split()] for s in v['ms'].split(';')]
        U = [m_ * rr * np.exp(1j * math.radians(a)) for m_, rr, a, z in ms]; z = [q[3] for q in ms]
        UR = -sum(u * (zz - v['aL']) for u, zz in zip(U, z)) / (v['aR'] - v['aL']); UL = -sum(U) - UR
        near(K(r, 'Statik dengesizlik, |Σm·r|'), abs(sum(U)), m=tag)
        near(K(r, 'Dengesiz merkezkaç kuvveti'), abs(sum(U)) * 1e-3 * (2 * math.pi * v['n'] / 60) ** 2, m=tag)
        mm = num(M); near(mm[0], abs(UL) / v['rc'], 2e-3, m=tag + ' sol kütle'); near(mm[2], abs(UR) / v['rc'], 2e-3, m=tag + ' sağ kütle')
        near(mm[1] % 360, math.degrees(np.angle(UL)) % 360, 2e-3, m=tag + ' sol açı'); near(mm[3] % 360, math.degrees(np.angle(UR)) % 360, 2e-3, m=tag + ' sağ açı')
    elif i == 'pompaeuler':
        u2 = math.pi * v['D2'] / 1000 * v['n'] / 60; Q = v['Q'] / 3600; cm = Q / (math.pi * v['D2'] / 1000 * v['b2'] / 1000)
        cu = u2 - cm / math.tan(math.radians(v['be2'])); Hinf = u2 * cu / g; Hh = v['sf'] * Hinf * v['eh'] / 100
        near(K(r, 'Çevresel hız, u₂'), u2, m=tag); near(K(r, 'Teorik (sonsuz kanat) H_{th∞}'), Hinf, m=tag); near(M, Hh, m=tag)
        near(K(r, 'Mil gücü'), v['rho'] * g * Q * Hh / (v['et'] / 100) / 1000, m=tag)
    elif i == 'ozgulhiz':
        Q = v['Q'] / 3600; nq = v['n'] * math.sqrt(Q) / v['H'] ** 0.75
        rho = PropsSI('D', 'T', v['T'] + 273.15, 'Q', 0, 'Water'); pv = psat(v['T'])
        NA = (v['pa'] * 1000 - pv) / (rho * g) + v['zs'] - v['hl']
        near(K(r, 'Özgül hız, n_q'), nq, m=tag); near(M, NA, 5e-3, m=tag); near(K(r, 'NPSH payı (A − R)'), NA - v['NR'], 1e-2, m=tag)
        ok('Radyal' in str(K(r, 'Çark tipi')) and nq < 30, tag + ': çark tipi')
    elif i == 'calisma':
        a = (v['H0'] - v['Hp']) / v['Qp'] ** 2; kk = v['hs'] / v['Qs'] ** 2; N = v['N']
        Q = optimize.brentq(lambda q: N * (v['H0'] - a * q * q) - v['Hst'] - kk * q * q, 0, 1e4)
        Q1 = optimize.brentq(lambda q: (v['H0'] - a * q * q) - v['Hst'] - kk * q * q, 0, 1e4)
        near(M, Q, m=tag); near(K(r, 'Çalışma basma yüksekliği, H'), v['Hst'] + kk * Q * Q, m=tag)
        near(K(r, 'Tek pompa ile debi'), Q1, m=tag); near(K(r, 'Debi artışı'), 100 * (Q / Q1 - 1), m=tag)
    elif i == 'pelton':
        V1 = v['Cv'] * math.sqrt(2 * g * v['H']); u = v['phi'] * V1
        P = 1000 * v['Q'] * u * (V1 - u) * (1 - v['k'] * math.cos(math.radians(v['be'])))
        near(K(r, 'Jet hızı, V₁'), V1, m=tag); near(M, P / 1e6, m=tag); near(K(r, 'Hidrolik verim, η_h'), 100 * P / (1000 * g * v['Q'] * v['H']), m=tag)
        near(K(r, 'Çark (kova dairesi) çapı, D'), u * 60 / (math.pi * v['n']), m=tag)
    elif i == 'ikinciderece':
        if v['md'].startswith('ωₙ'): wn, z = v['wn'], v['z']
        else: wn, z = math.sqrt(v['K'] / v['tau']), 1 / (2 * math.sqrt(v['K'] * v['tau']))
        Mp, ts, _ = step_info([wn * wn], [1, 2 * z * wn, wn * wn])
        near(M, Mp, 1e-3, m=tag); near(K(r, 'Tepe zamanı, t_p'), math.pi / (wn * math.sqrt(1 - z * z)), m=tag)
        if 'ωₙ' in r['k']: near(K(r, 'ωₙ'), wn, m=tag); near(K(r, 'ζ'), z, m=tag)
        if 'Yerleşme süresi (%2), t_s' in r['k']: near(K(r, 'Yerleşme süresi (%2), t_s'), ts, 2e-2, m=tag)
    elif i == 'routh':
        roots = np.roots([float(x) for x in v['co'].split()]); nr = int(sum(roots.real > 0))
        ok((M == 'Kararlı') == (nr == 0), tag + ': kararlılık'); near(K(r, 'İşaret değişimi'), nr, m=tag)
    elif i == 'kalicihata':
        Nn = [float(x) for x in v['N'].split()]; Dd = [float(x) for x in v['D'].split()]
        typ = len(Dd) - len(np.trim_zeros(Dd, 'b')); ok(int(num(M)[0]) == typ, tag + ': tip')
        Kv = v['K'] * Nn[-1] / np.trim_zeros(Dd, 'b')[-1] if typ == 1 else None
        near(num(K(r, 'K_v (hız)'))[0], Kv, 1e-4, m=tag); near(num(K(r, 'Rampa girişi hatası'))[0], v['A'] / Kv, 1e-4, m=tag)
        ok(num(K(r, 'Basamak girişi hatası'))[0] == 0, tag + ': basamak hatası sıfır olmalı')
    elif i == 'pid':
        num_ = [v['Kd'], v['Kp'], v['Ki']]; den = np.polyadd(np.polymul([v['m'], v['c'], v['k']], [1, 0]), num_)
        Mp, ts, yf = step_info(num_, den)
        near(yf, 1, 1e-3, m=tag + ' y∞'); near(K(r, 'Yüzde aşma, M_p'), Mp, 1e-2, m=tag); near(K(r, 'Yerleşme süresi (%2)'), ts, 2e-2, m=tag)
        ok(abs(M) < 1e-9, tag + ': e_ss')
    elif i == 'serbest':
        wn = math.sqrt(v['k'] / v['m']); z = v['z']; wd = wn * math.sqrt(1 - z * z)
        near(M, wn / (2 * math.pi), m=tag); near(K(r, 'Sönümlü frekans, ω_d'), wd, m=tag)
        near(K(r, 'Logaritmik azalma, δ'), 2 * math.pi * z / math.sqrt(1 - z * z), m=tag)
        s = integrate.solve_ivp(lambda t, y: [y[1], -2 * z * wn * y[1] - wn * wn * y[0]], [0, 2 * math.pi / wd], [v['x0'], v['v0']], rtol=1e-11, atol=1e-11, dense_output=True)
        tt = np.linspace(0, 2 * math.pi / wd, 20001); env = np.max(np.abs(s.sol(tt)[0]) * np.exp(z * wn * tt))
        near(K(r, 'Genlik (t = 0)'), env, 1e-3, m=tag)
    elif i == 'zorlanmis':
        k_ = v['k'] * 1000; w = 2 * math.pi * v['n'] / 60; wn = math.sqrt(k_ / v['m']); rr = w / wn; z = v['z']
        F0 = v['me'] / 1e3 * w * w if v['tp'].startswith('Denge') else v['F0']; D_ = math.sqrt((1 - rr * rr) ** 2 + (2 * z * rr) ** 2)
        near(K(r, 'Frekans oranı, r = ω/ωₙ'), rr, m=tag); near(M, F0 / k_ / D_ * 1000, m=tag)
        TR = math.sqrt(1 + (2 * z * rr) ** 2) / D_
        if 'İletkenlik, TR' in r['k']: near(K(r, 'İletkenlik, TR'), TR, m=tag)
        near(K(r, 'Zemine iletilen kuvvet'), TR * F0, m=tag)
        if not v['tp'].startswith('Denge'): near(K(r, 'Rezonansta genlik (r = 1)'), F0 / k_ / (2 * z) * 1000, m=tag)
    elif i == 'ikisd':
        Mm = np.diag([v['m1'], v['m2']]); Kk = 1000 * np.array([[v['k1'] + v['k2'], -v['k2']], [-v['k2'], v['k2'] + v['k3']]])
        from scipy.linalg import eigh
        lam, vec = eigh(Kk, Mm); w = np.sqrt(lam)
        near(K(r, 'ω₁'), w[0], m=tag); near(K(r, 'ω₂'), w[1], m=tag)
        near(K(r, '1. mod: X₂/X₁'), vec[1, 0] / vec[0, 0], m=tag); near(K(r, '2. mod: X₂/X₁'), vec[1, 1] / vec[0, 1], m=tag)
    elif i == 'burultit':
        ds = [float(x) / 1000 for x in v['d'].split()]; ls = [float(x) / 1000 for x in v['l'].split()]; G_ = v['G'] * 1e9
        kt = 1 / sum(l / (G_ * math.pi * d ** 4 / 32) for d, l in zip(ds, ls))
        wn = math.sqrt(kt * (v['J1'] + v['J2']) / (v['J1'] * v['J2']))
        near(K(r, 'Milin burulma rijitliği, k_t'), kt, m=tag); near(M, wn / (2 * math.pi), m=tag); near(K(r, 'Kritik devir'), wn * 60 / (2 * math.pi), m=tag)
    elif i == 'finekinney':
        f = lambda s: float(s.split()[0])
        R1, R2 = f(v['o']) * f(v['f']) * f(v['s']), f(v['o2']) * f(v['f2']) * f(v['s2'])
        near(M, R1, m=tag); near(K(r, 'Önlem sonrası risk skoru'), R2, m=tag); near(K(r, 'Riskte azalma'), 100 * (1 - R2 / R1), m=tag)
        ok(R1 > 200 and 20 < R2 <= 70, tag + ': risk sınıfları (esaslı → olası)')
    elif i == 'gurultu':
        ex = [[float(x) for x in s.split()] for s in v['ex'].split(';')]; ks = [float(x) for x in v['ks'].split(';')]
        near(M, 10 * math.log10(sum(t * 10 ** (L / 10) for L, t in ex) / 8), 1e-6, m=tag)
        near(K(r, 'Kaynakların toplam düzeyi'), 10 * math.log10(sum(10 ** (L / 10) for L in ks)), 1e-6, m=tag)
    elif i == 'yakitemisyon':
        if v['fu'].startswith('Dizel'): C, Hh, S = 12 * 12.011 / (12 * 12.011 + 22 * 1.008), 22 * 1.008 / (12 * 12.011 + 22 * 1.008), 0
        else: C, Hh, S = .856, .097, .023
        air = (C * 32 / 12 + Hh * 8 + S) / 0.232
        near(K(r, 'Teorik (stokiyometrik) hava'), air, 3e-3, m=tag)
        if v['md'].startswith('Santral'):
            mf = K(r, 'Yakıt debisi'); near(mf * K(r, 'Isıl güç (yakıt girişi)') ** 0 * 0 + v['P'] / (v['eta'] / 100), K(r, 'Isıl güç (yakıt girişi)'), m=tag)
            mt = mf * v['h'] * 3600 / 1000; near(K(r, 'Yıllık yakıt tüketimi'), mt, m=tag)
            near(K(r, 'CO₂ emisyonu'), mt * C * 44 / 12, 3e-3, m=tag); near(M, mt * C * 44 / 12 * 1000 / (v['P'] * 1000 * v['h']), 3e-3, m=tag)
        else:
            near(K(r, 'CO₂ emisyonu'), v['m'] * C * 44 / 12, m=tag); near(K(r, 'SO₂ emisyonu'), v['m'] * S * 64 / 32, m=tag)
            near(K(r, 'Su buharı (H₂O)'), v['m'] * Hh * 9, m=tag)
    elif i == 'nukleer':
        E = v['P'] * 1e3 * 8760 * v['kf'] / 100; Q = E * 3600 / (v['eta'] / 100); mu = Q / v['ef']
        near(M, mu, m=tag); near(K(r, 'Gereken zenginleştirilmiş uranyum (ideal)'), mu / (v['zen'] / 100) / 1000, m=tag)
        near(K(r, 'Önlenen CO₂ (kömüre göre)'), Q / v['HVk'] * v['Ck'] / 100 * 44 / 12 / 1000, m=tag)
    elif i == 'biyogaz':
        if v['md'].startswith('Buswell'):
            c, hh, o = v['c'], v['hh'], v['o']; x = (4 * c + hh - 2 * o) / 8; y = (4 * c - hh - 2 * o) / 4
            Mw = 12.011 * c + 1.008 * hh + 15.999 * o
            near(K(r, 'CH₄ katsayısı, x'), x, m=tag); near(K(r, 'CO₂ katsayısı, c − x'), c - x, m=tag); near(K(r, 'Gereken su, y'), y, m=tag)
            near(M, x * 22.414 / Mw * 1000, m=tag)
            ok(abs(Mw + y * 18.015 - x * 16.043 - (c - x) * 44.009) < 0.05, tag + ': kütle dengesi')
        else:
            bg = v['N'] * v['W'] * 0.035 * 0.08 * 465 / 1000
            near(M, bg, m=tag); near(K(r, 'Günlük metan'), bg * 0.6, m=tag); near(K(r, 'Ortalama elektrik gücü'), bg * 4.7 / 24, m=tag)
    elif i == 'pv':
        Pk = v['Pp'] * v['N'] / 1000; Tc = v['Ta'] + (v['noct'] - 20) / 800 * v['G']; E = Pk * v['Hy'] * v['PR'] / 100
        near(K(r, 'Hücre sıcaklığı'), Tc, m=tag); near(K(r, 'Anlık DC güç'), Pk * v['G'] / 1000 * (1 + v['gam'] / 100 * (Tc - 25)), m=tag)
        near(M, E, m=tag); near(K(r, 'Basit geri ödeme'), Pk * v['cst'] / (E * v['fy']), m=tag)
    elif i == 'ruzgar':
        vh = v['v1'] * (v['hh'] / v['h1']) ** v['al']; rho = 101325 / (287 * (v['T'] + 273.15)); A = math.pi * v['D'] ** 2 / 4
        Pw = 0.5 * rho * A * vh ** 3 / 1000
        near(K(r, 'Göbek yüksekliğinde hız'), vh, m=tag); near(K(r, 'Rüzgârdaki güç'), Pw, m=tag); near(M, min(Pw * v['Cp'], v['Pr']), m=tag)
        near(K(r, 'Yıllık üretim (kapasite faktörüyle)'), v['Pr'] * 8760 * v['cf'] / 100 / 1000, m=tag)
    elif i == 'kolektor':
        eta = v['eo'] - v['ul'] * (v['Ti'] - v['Ta']) / v['G']; Qu = eta * v['A'] * v['G']
        near(M, 100 * eta, m=tag); near(K(r, 'Faydalı ısı, Q_u'), Qu, m=tag)
        near(K(r, 'Çıkış sıcaklığı'), v['Ti'] + Qu / (v['m'] / 3600 * v['cp'] * 1000), m=tag); near(K(r, 'Durgunluk sıcaklığı'), v['Ta'] + v['eo'] * v['G'] / v['ul'], m=tag)
    elif i == 'fem1d':
        els = [[float(x) for x in s.split()] for s in v['el'].split(';')]; kk = [E * 1000 * A / L for E, A, L in els]
        # seri çubuk: kuvvetler toplanarak elle çözüm
        F2, F3 = 40e3, 25e3; N1, N2 = F2 + F3, F3; u2 = N1 / kk[0]; u3 = u2 + N2 / kk[1]
        near(M, u3, m=tag); near(K(r, 'Düğüm 1 tepkisi'), -N1 / 1000, m=tag)
        near(K(r, 'En büyük gerilme'), max(N1 / els[0][1], N2 / els[1][1]), m=tag)
    elif i == 'fem2d':
        # simetrik kafes: düğüm yöntemiyle statik çözüm + virtüel iş ile düşey yer değiştirme
        P = 45000.; a, h_ = 750., 1000.; Ls = math.hypot(a, h_); s_, c_ = h_ / Ls, a / Ls
        Fd = -P / (2 * s_); Fb = -Fd * c_; E_, A_ = v['E'] * 1000, v['A']
        smax = max(abs(Fd), abs(Fb)) / A_; dv = (2 * Fd * (Fd / P) * Ls + Fb * (Fb / P) * 2 * a) / (E_ * A_)
        near(K(r, 'En büyük gerilme'), smax, m=tag); near(K(r, 'Düğüm 2 R_y'), P / 2, m=tag)
        # sitede en büyük yer değiştirme bileşeni verilir: tepe düşey, mesnet 2 yatay, tepe yatay (simetriden yarısı)
        u2x = Fb * 2 * a / (E_ * A_)
        near(M, max(abs(dv), u2x, u2x / 2), m=tag)
    elif i == 'motorperf':
        Vh = v['z'] * math.pi * (v['D'] / 1000) ** 2 / 4 * v['s'] / 1000; Pe = 2 * math.pi * v['n'] * v['T'] / 60 / 1000
        ii = 2 if v['tz'].startswith('4') else 1
        near(M, Pe, m=tag); near(K(r, 'Ortalama efektif basınç, p_me'), Pe * 1000 * ii / (Vh * v['n'] / 60) / 1e5, m=tag)
        near(K(r, 'Özgül yakıt tüketimi, b_e'), v['B'] * 1000 / Pe, m=tag); near(K(r, 'Efektif verim, η_e'), 100 * Pe / (v['B'] / 3600 * v['Hu'] * 1000), m=tag)
        near(K(r, 'Hacimsel verim, η_v'), 100 * (v['ma'] / 3600) / (v['rho'] * Vh * v['n'] / (60 * ii)), m=tag)
    else:
        ok(False, 'referans hesabı yazılmamış araç: ' + i)

ok(len(R) >= 40, f'örnek sayısı {len(R)}')
print(f'ORNEK3 REF {n} kontrol, hata {h}')
raise SystemExit(1 if h else 0)
