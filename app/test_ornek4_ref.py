# 1. sınıf derslerinin çözümlü örnekleri (ornek4.js) için bağımsız referans testi.
# Her örneğin cevabı, sitedeki hesap motorundan bağımsız olarak burada yeniden hesaplanır.
# Çalıştır: python3 test_ornek4_ref.py
import json, math, os, subprocess, tempfile
import numpy as np
from scipy import stats, integrate, optimize, signal
from CoolProp.CoolProp import PropsSI

D = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs');const D=process.argv[2]+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\nconst EX={};\n'+fs.readFileSync(D+'ornek2.js','utf8')+'\n'+fs.readFileSync(D+'ornek3.js','utf8')+'\nconst ONCE=Object.fromEntries(Object.entries(EX).map(([k,a])=>[k,a.length]));\n'+fs.readFileSync(D+'ornek4.js','utf8')+`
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

g0 = 9.81
NA = 6.02214076e23; Rg = 8.314462618; ke = 8.9875517923e9
def arr(s):
    return np.array([[float(x.replace(',', '.')) for x in row.split()] for row in s.split(';') if row.strip()])
def Kn(r, lab):
    x = K(r, lab)
    return x if isinstance(x, (int, float)) else num(x)[0]

# örneklerde kullanılan fonksiyonların elle yazılmış türev ve integralleri (sitedeki ifade ayrıştırıcısından bağımsız)
FX = {
    '2*x^3 - 9*x^2 + 12*x - 1': (lambda x: 2*x**3 - 9*x**2 + 12*x - 1, lambda x: 6*x**2 - 18*x + 12, lambda x: 12*x - 18),
}
for r in R:
    v, tag, M = r['v'], r['id'] + ' / ' + r['t'], r['main'][1]
    i = r['id']
    if i == 'linsis':
        A, b = arr(v['A']), arr(v['b']).ravel(); x = np.linalg.solve(A, b)
        near(K(r, 'Determinant'), np.linalg.det(A), m=tag); ok(K(r, 'rank(A)') == np.linalg.matrix_rank(A), tag + ' rank')
        for j in range(3): near(K(r, 'x%d' % (j + 1)), x[j], 1e-9, m=tag)
        ok(np.allclose(A @ x, b), tag + ': çözüm denklemleri sağlamıyor')
    elif i == 'ozdeger':
        A = arr(v['A']); lam = sorted(np.linalg.eigvalsh(A), reverse=True)
        mm = sorted(num(M), reverse=True); ok(len(mm) == len(lam) and all(abs(a - b_) < 1e-3 for a, b_ in zip(mm, lam)), tag + f': özdeğerler {mm} ≠ {lam}')
        near(K(r, 'İz (Σλ)'), sum(lam), m=tag); near(K(r, 'Determinant (Πλ)'), np.prod(lam), m=tag)
    elif i == 'fonk':
        f, d1, d2 = FX[v['fx']]; x0 = v['x0']
        near(M, d1(x0), 1e-6, m=tag); near(K(r, 'f(x₀)'), f(x0), m=tag); near(K(r, 'f″(x₀)'), d2(x0), 1e-6, m=tag)
        cand = [v['a'], v['b']] + [x for x in np.roots([6, -18, 12]).real if v['a'] <= x <= v['b']]
        near(K(r, 'Mutlak maksimum (aralıkta)'), max(map(f, cand)), m=tag); near(K(r, 'Mutlak minimum (aralıkta)'), min(map(f, cand)), m=tag)
    elif i == 'intuyg':
        f, gg = (lambda x: 2 * x), (lambda x: x * x)
        near(K(r, 'Eğriler arası alan, A'), integrate.quad(lambda x: f(x) - gg(x), v['a'], v['b'])[0], m=tag)
        near(M, math.pi * integrate.quad(lambda x: f(x) ** 2 - gg(x) ** 2, v['a'], v['b'])[0], m=tag)
        near(K(r, 'Hacim (diğer eksen)'), 2 * math.pi * integrate.quad(lambda x: x * (f(x) - gg(x)), v['a'], v['b'])[0], m=tag)
    elif i == 'cokdeg':
        x, y = 2, 1; fx_ = 2 * x * y - 2 * y * y; fy_ = x * x - 4 * x * y + 3; u = np.array([1, 1]) / math.sqrt(2)
        near(K(r, 'f(P)'), x * x * y - 2 * x * y * y + 3 * y, m=tag); near(K(r, '∂f/∂x'), fx_, 1e-6, m=tag); near(K(r, '∂f/∂y'), fy_, 1e-6, m=tag)
        near(M, fx_ * u[0] + fy_ * u[1], 1e-6, m=tag); near(K(r, '|∇f| (en büyük yönlü türev)'), math.hypot(fx_, fy_), 1e-6, m=tag)
        fxx, fyy, fxy = 2 * y, -4 * x, 2 * x - 4 * y; near(K(r, 'Hessian determinantı, D'), fxx * fyy - fxy ** 2, 1e-5, m=tag)
    elif i == 'vkume':
        Vm, w = arr(v['V']), arr(v['w']).ravel(); rk = np.linalg.matrix_rank(Vm)
        ok(M == rk, tag + ' rank'); ok(K(r, 'Sıfır uzayının boyutu') == Vm.shape[0] - rk, tag + ' sıfır uzayı')
        ins = np.linalg.matrix_rank(np.vstack([Vm, w])) == rk; ok((K(r, 'w kümenin germesinde mi?') == 'Evet') == ins, tag + ' germe')
    elif i == 'taylor':
        x = v['x1']; P = sum((-1) ** (k + 1) * x ** k / k for k in range(1, int(v['n']) + 1)); f = math.log1p(x)
        near(M, P, 1e-7, m=tag); near(K(r, 'f(0,2) (gerçek)'), f, 1e-9, m=tag); near(K(r, 'Gerçek hata |f − Pₙ|'), abs(f - P), 1e-4, m=tag)
        near(K(r, 'Sonraki terim (kalan tahmini)'), x ** (v['n'] + 1) / (v['n'] + 1), 1e-6, m=tag)
    elif i == 'egikatis':
        th = math.radians(v['th']); vx, vy = v['v0'] * math.cos(th), v['v0'] * math.sin(th); gg = v['g']
        T = (vy + math.sqrt(vy * vy + 2 * gg * v['h0'])) / gg
        near(K(r, 'Uçuş süresi, T'), T, m=tag); near(M, vx * T, m=tag); near(K(r, 'Maksimum yükseklik'), v['h0'] + vy * vy / (2 * gg), m=tag)
        near(K(r, 'Çarpma hızı'), math.hypot(vx, vy - gg * T), m=tag)
        ok(abs(math.hypot(vx, vy - gg * T) - math.sqrt(v['v0'] ** 2 + 2 * gg * v['h0'])) < 1e-9, tag + ': enerji korunumu')
    elif i == 'carpisma':
        m1, m2, u1, u2, e = v['m1'], v['m2'], v['v1'], v['v2'], v['e']
        w1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2); w2 = w1 + e * (u1 - u2)
        near(K(r, 'v₁′'), w1, m=tag); near(K(r, 'v₂′'), w2, m=tag)
        near(K(r, 'Kinetik enerji kaybı'), .5 * m1 * u1 ** 2 + .5 * m2 * u2 ** 2 - .5 * m1 * w1 ** 2 - .5 * m2 * w2 ** 2, m=tag)
        near(K(r, '1. cisme etkiyen impuls'), m1 * (w1 - u1), m=tag)
    elif i == 'rcdevre':
        tau = v['R'] * 1e3 * v['C'] * 1e-6
        Vc = v['V'] * math.exp(-v['t'] / tau) if v['mod'] == 'Deşarj' else v['V'] * (1 - math.exp(-v['t'] / tau))
        near(K(r, 'Zaman sabiti, τ = RC'), tau, m=tag); near(M, Vc, m=tag)
        near(K(r, 'Akım, i'), (Vc if v['mod'] == 'Deşarj' else v['V'] - Vc) / (v['R'] * 1e3) * 1e3, m=tag)
        near(K(r, 'Depolanan enerji'), .5 * v['C'] * 1e-6 * Vc ** 2 * 1e3, m=tag)
    elif i == 'vektor':
        A, B = arr(v['A']).ravel(), arr(v['B']).ravel(); c = np.cross(A, B)
        near(M, math.degrees(math.acos(A @ B / np.linalg.norm(A) / np.linalg.norm(B))), m=tag); near(K(r, 'A·B'), A @ B, m=tag)
        near(K(r, '|A×B| (paralelkenar alanı)'), np.linalg.norm(c), m=tag); near(K(r, 'A’nın B üzerindeki izdüşümü'), A @ B / np.linalg.norm(B), m=tag)
    elif i == 'bhh':
        if v['tip'] == 'Yay-kütle':
            w = math.sqrt(v['k'] / v['m']); A_ = v['A']
            near(K(r, 'En büyük hız'), w * A_, m=tag); near(K(r, 'En büyük ivme'), w * w * A_, m=tag); near(K(r, 'Toplam mekanik enerji'), .5 * v['k'] * A_ ** 2, m=tag)
        else:
            w = math.sqrt(v['g'] / v['L']); th0 = math.radians(v['A'])
            near(K(r, 'En büyük hız'), w * th0 * v['L'], m=tag)
            near(K(r, 'Toplam mekanik enerji'), v['m'] * v['g'] * v['L'] * (1 - math.cos(th0)), 3e-3, m=tag)
        near(M, 2 * math.pi / w, m=tag)
        if 'Frekans, f' in r['k']: near(K(r, 'Frekans, f'), w / (2 * math.pi), m=tag)
    elif i == 'makara':
        I = v['M'] * v['R'] ** 2 / 2; gg = v['g']
        a = (v['m1'] - v['mu'] * v['m2']) * gg / (v['m1'] + v['m2'] + I / v['R'] ** 2)
        near(M, a, m=tag); near(K(r, 'Asılı taraftaki ip gerilmesi, T₁'), v['m1'] * (gg - a), m=tag)
        near(K(r, 'Masa tarafındaki ip gerilmesi, T₂'), v['m2'] * a + v['mu'] * v['m2'] * gg, m=tag)
        near(K(r, 'h kadar düşüş sonrası hız'), math.sqrt(2 * a * v['h']), m=tag)
        # enerji yöntemiyle aynı hız
        vv = math.sqrt(2 * (v['m1'] * gg * v['h'] - v['mu'] * v['m2'] * gg * v['h']) / (v['m1'] + v['m2'] + I / v['R'] ** 2)); near(vv, math.sqrt(2 * a * v['h']), m=tag + ' enerji')
    elif i == 'coulomb':
        Q = arr(v['Q']); P = np.array([v['px'], v['py']]); E = np.zeros(2); V = 0
        for q, x, y in Q:
            d = P - np.array([x, y]); rr = np.linalg.norm(d); E += ke * q * 1e-6 * d / rr ** 3; V += ke * q * 1e-6 / rr
        near(M, np.linalg.norm(E), m=tag); near(K(r, 'E’nin yönü (+x’ten)'), math.degrees(math.atan2(E[1], E[0])), m=tag)
        near(K(r, 'P’deki potansiyel, V'), V, m=tag); near(K(r, 'q₀’a etkiyen kuvvet'), np.linalg.norm(E) * v['q0'] * 1e-6, m=tag)
    elif i == 'kondansator':
        if v['mod'] == 'Paralel bağlı':
            C = sum(float(x) for x in v['C'].split()); near(M, C, m=tag); near(K(r, 'Toplam yük, Q'), C * v['V'], m=tag); near(K(r, 'Toplam enerji'), .5 * C * v['V'] ** 2, m=tag)
        else:
            C = 8.854e-12 * v['ka'] * v['A'] * 1e-4 / (v['dd'] * 1e-3)
            near(M, C * 1e12, 1e-3, m=tag); near(K(r, 'Yük, Q'), C * v['V'] * 1e9, 1e-3, m=tag); near(K(r, 'Depolanan enerji'), .5 * C * v['V'] ** 2 * 1e9, 1e-3, m=tag)
            near(K(r, 'Dielektriksiz kapasite'), C / v['ka'] * 1e12, 1e-3, m=tag)
    elif i == 'manyetik':
        F = v['q'] * 1e-6 * np.cross(arr(v['vv']).ravel(), arr(v['B']).ravel()); near(M, np.linalg.norm(F), m=tag)
    elif i == 'idealgaz':
        T = v['T'] + 273.15
        if v['bil'].startswith('Basınç'): near(M, v['n'] * Rg * T / (v['V'] / 1000) / 1000, 1e-4, m=tag); near(K(r, 'Yoğunluk'), v['n'] * v['M'] / v['V'], m=tag)
        else:
            Vl = v['n'] * Rg * T / (v['P'] * 1000) * 1000; near(M, Vl, 1e-4, m=tag); near(K(r, 'Kütle'), v['n'] * v['M'], m=tag)
            near(K(r, 'Yoğunluk'), v['n'] * v['M'] / Vl, 1e-4, m=tag)
    elif i == 'yanma':
        x, y, z = v['x'], v['y'], v['z']; a = x + y / 4 - z / 2; lam = 1 + v['ex'] / 100; Mf = 12.011 * x + 1.008 * y + 15.999 * z
        AFs = a * 4.76 * 28.97 / Mf; near(K(r, 'Stokiyometrik hava-yakıt oranı'), AFs, 2e-3, m=tag); near(M, lam * AFs, 2e-3, m=tag)
        dry = x + (lam - 1) * a + 3.76 * lam * a; wet = dry + y / 2
        near(K(r, 'Egzozda CO₂ (kuru bazda)'), 100 * x / dry, 2e-3, m=tag); near(K(r, 'Egzozda O₂ (kuru bazda)'), 100 * (lam - 1) * a / dry, 2e-3, m=tag)
        pv = y / 2 / wet * v['P'] * 1000; Td = PropsSI('T', 'P', pv, 'Q', 0, 'Water') - 273.15
        near(K(r, 'Çiğ noktası sıcaklığı'), Td, 5e-3, m=tag)
    elif i == 'molkutle':
        Mw = 12.011 + 4 * 1.008; n_ = v['m'] / Mw
        near(M, Mw, 1e-4, m=tag); near(K(r, 'Mol sayısı, n'), n_, 1e-4, m=tag); near(K(r, 'Tanecik (molekül) sayısı'), n_ * NA, 1e-4, m=tag)
        near(K(r, 'Gaz hacmi (bu T, P’de)'), n_ * Rg * (v['T'] + 273.15) / (v['P'] * 101325) * 1000, 1e-3, m=tag)
    elif i == 'cozelti':
        if v['mod'] == 'Seyreltme':
            near(M, v['M1'] * v['V1'] / v['V2'], m=tag); near(K(r, 'Eklenecek su'), v['V2'] - v['V1'], m=tag)
        else:
            c, Ka = v['c'], v['Ka']; h_ = (-Ka + math.sqrt(Ka * Ka + 4 * Ka * c)) / 2
            near(M, -math.log10(h_), 1e-6, m=tag); near(K(r, '[H₃O⁺]'), h_, 1e-6, m=tag); near(K(r, 'İyonlaşma yüzdesi'), 100 * h_ / c, 1e-6, m=tag)
    elif i == 'kafes':
        nd = arr(v['nd']); el = [tuple(int(q) - 1 for q in s.split('-')) for s in v['el'].split(';')]
        sup = {1 - 1: 'xy', 4 - 1: 'y'}; loads = {4: (0, -12), 5: (0, -12)}
        unk = len(el) + 3; Aeq = np.zeros((2 * len(nd), unk)); bb = np.zeros(2 * len(nd))
        for k_, (p, q) in enumerate(el):
            d = nd[q] - nd[p]; u = d / np.linalg.norm(d)
            Aeq[2 * p:2 * p + 2, k_] += u; Aeq[2 * q:2 * q + 2, k_] -= u   # çekme pozitif
        Aeq[0, len(el)] = 1; Aeq[1, len(el) + 1] = 1; Aeq[2 * 3 + 1, len(el) + 2] = 1
        for nn, (fx, fy) in loads.items(): bb[2 * nn] -= fx; bb[2 * nn + 1] -= fy
        sol = np.linalg.solve(Aeq, bb)
        near(M, max(abs(sol[:len(el)])), m=tag); near(K(r, 'Düğüm 1 tepkisi R_y'), sol[len(el) + 1], m=tag); near(K(r, 'Düğüm 4 tepkisi R_y'), sol[len(el) + 2], m=tag)
    elif i == 'bileske':
        fs = arr(v['fs']); Rx = sum(F * math.cos(math.radians(a)) for F, a, x, y in fs); Ry = sum(F * math.sin(math.radians(a)) for F, a, x, y in fs)
        Mo = sum(x * F * math.sin(math.radians(a)) - y * F * math.cos(math.radians(a)) for F, a, x, y in fs) + v['M0']
        near(M, math.hypot(Rx, Ry), m=tag); near(K(r, 'R_x'), Rx, m=tag); near(K(r, 'R_y'), Ry, m=tag)
        near(K(r, 'Yön (+x’ten)'), math.degrees(math.atan2(Ry, Rx)), m=tag); near(K(r, 'Noktaya göre moment, M_O'), Mo, m=tag)
    elif i == 'surtunme':
        W = v['m'] * 9.81; th, al = math.radians(v['th']), math.radians(v['al'])
        N = W * math.cos(th) - v['P'] * math.sin(al); drive = v['P'] * math.cos(al) - W * math.sin(th)
        ok(drive > v['ms'] * N and 'yukarı' in M, tag + ': durum')
        a = (drive - v['mk'] * N) / v['m']
        near(K(r, 'İvme (yukarı +)'), a, m=tag); near(K(r, 'Normal kuvvet, N'), N, m=tag); near(K(r, 'Sürtünme kuvveti (yukarı +)'), -v['mk'] * N, m=tag)
        near(K(r, 'Yukarı itmek için gereken P'), W * (math.sin(th) + v['ms'] * math.cos(th)) / (math.cos(al) + v['ms'] * math.sin(al)), m=tag)
    elif i == 'kuvvet3b':
        Fs = arr(v['Fs']); Rv = Fs[:, :3].sum(0); Mv = sum(np.cross(row[3:], row[:3]) for row in Fs)
        near(M, np.linalg.norm(Rv), m=tag); near(K(r, 'Bileşke moment, |M_O|'), np.linalg.norm(Mv), m=tag)
        near(K(r, 'R ile M_O arasındaki açı, θ'), math.degrees(math.acos(Rv @ Mv / np.linalg.norm(Rv) / np.linalg.norm(Mv))), m=tag)
        near(K(r, 'M’nin R doğrultusundaki bileşeni (burgu momenti)'), Rv @ Mv / np.linalg.norm(Rv), m=tag)
    elif i == 'halat':
        ratio = math.exp(v['mu'] * math.radians(v['be'])); near(K(r, 'Oran T₂/T₁ = e^(μβ)'), ratio, m=tag); near(M, v['T'] / ratio, m=tag)
    elif i == 'kablo3b':
        A = arr(v['A']).ravel(); U = np.array([(arr(v[k]).ravel() - A) / np.linalg.norm(arr(v[k]).ravel() - A) for k in 'BCD']).T
        T = np.linalg.solve(U, np.array([0, 0, v['W']]))
        near(K(r, 'T_AB'), T[0], m=tag); near(K(r, 'T_AC'), T[1], m=tag); near(K(r, 'T_AD'), T[2], m=tag); ok(all(T > 0), tag + ': kablolar çekmede olmalı')
    elif i == 'olcek':
        near(K(r, 'Resim ölçüsü (1:5)'), v['Lg'] / 5, m=tag)
        ok(num(K(r, 'Görünüşlerin kapladığı alan (1:1)')) == [v['L'] + v['B'], v['B'] + v['Hh']], tag + ': görünüş alanı')
        w_, h_ = (v['L'] + v['B']) / 10, (v['B'] + v['Hh']) / 10; ok('1:10' in M and 'A4' in M and w_ < 297 and h_ < 210, tag + ': 1:10 ölçekte A4’e sığmalı')
    elif i == 'puruz':
        near(K(r, 'Tornalamada teorik Ra'), v['f'] ** 2 / (32 * v['r']) * 1000, m=tag); near(K(r, 'Tornalamada teorik R_max'), v['f'] ** 2 / (8 * v['r']) * 1000, m=tag)
        near(K(r, 'Bu Ra için önerilen f (r sabit)'), math.sqrt(32 * v['r'] * v['Ra'] / 1000), m=tag)
        ok(M.startswith('N%d' % round(1 + math.log2(v['Ra'] / 0.025))), tag + ': N sınıfı')
    else:
        ok(False, 'referans hesabı yazılmamış araç: ' + i)

ok(len(R) >= 28, f'örnek sayısı {len(R)}')
print(f'ORNEK4 REF {n} kontrol, hata {h}')
raise SystemExit(1 if h else 0)
