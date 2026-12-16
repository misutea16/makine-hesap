"""Bağımsız referans: ytu15.js sınav sorularının (geçme toleransları, pompa benzerlik yasaları, Sch 40 boru seçimi,
döküm ve besleyici, tornalama, yığma, polimer borudan yayınım, dekarbürizasyon, tavanda nem geçişi, buharlaşma,
yüzey pürüzlülüğü, 1B ve 2B sonlu elemanlar, motor deneyleri) cevaplarını araç kodundan bağımsız olarak yeniden hesaplar.
ISO 286 sapmaları, ASME B36.10 Sch 40 boru ölçüleri ve ISO 1302 N sınıfları elle yazılmıştır; doyma basıncı ve
hava özellikleri CoolProp'tan, erfc tersi scipy'den alınır. Sonlu eleman çözümleri numpy ile ayrıca kurulur.
Soruları çözmek için node test_ytu5.js ytu15.js çalıştırılır; y5.json eski hâline döndürülür."""
import json, math, os, subprocess
import numpy as np
import CoolProp.CoolProp as CP
from scipy import special
D = os.path.dirname(os.path.abspath(__file__)); Y = os.path.join(D, 'y5.json')
eski = open(Y, 'rb').read() if os.path.exists(Y) else None
try:
    subprocess.run(['node', 'test_ytu5.js', 'ytu15.js'], cwd=D, check=True, capture_output=True)
    R = json.load(open(Y))
finally:
    if eski is not None: open(Y, 'wb').write(eski)
n = e = 0
def ok(l, a, b, t=1e-3, ab=0):
    global n, e; n += 1
    if not abs(a-b) <= max(ab, t*abs(b)): e += 1; print('HATA', l, a, b)
def yes(l, c):
    global n, e; n += 1
    if not c: e += 1; print('HATA', l)
def psat(T): return CP.PropsSI('P', 'T', T + 273.15, 'Q', 0, 'Water')

# ISO 286: (üst sınır mm, IT6, IT7, g6 es, k6 ei, s6 ei) µm
ISO = [(30, 13, 21, -7, 2, 35), (40, 16, 25, -9, 2, 43), (50, 16, 25, -9, 2, 43), (65, 19, 30, -10, 2, 53), (80, 19, 30, -10, 2, 59)]
def iso(d):
    for r in ISO:
        if d <= r[0]: return r
SCH40 = [('DN 15', 21.3, 2.77), ('DN 20', 26.7, 2.87), ('DN 25', 33.4, 3.38), ('DN 32', 42.2, 3.56), ('DN 40', 48.3, 3.68),
         ('DN 50', 60.3, 3.91), ('DN 65', 73.0, 5.16), ('DN 80', 88.9, 5.49), ('DN 100', 114.3, 6.02), ('DN 125', 141.3, 6.55),
         ('DN 150', 168.3, 7.11), ('DN 200', 219.1, 8.18), ('DN 250', 273.0, 9.27)]
NCL = [(0.025, 'N1'), (0.05, 'N2'), (0.1, 'N3'), (0.2, 'N4'), (0.4, 'N5'), (0.8, 'N6'), (1.6, 'N7'), (3.2, 'N8'), (6.3, 'N9'), (12.5, 'N10')]

for q in R:
    t, V, k = q['t'], q['V'], q['k']
    if t.startswith('Dişli, burç'):
        d = V['D']; _, i6, i7, g, kk, s = iso(d)
        ok('delik üst', k['Delik üst ölçü'], d + i7 / 1000); ok('delik alt', k['Delik alt ölçü'], d)
        ok('s6 üst', k['Dişli mili üst ölçü'], d + (s + i6) / 1000); ok('s6 alt', k['Dişli mili alt ölçü'], d + s / 1000)
        ok('sık max', k['En büyük sıkılık'], s + i6); ok('sık min', k['En küçük sıkılık'], s - i7)
        ok('g6 üst', k['Burç mili üst ölçü'], d + g / 1000); ok('g6 alt', k['Burç mili alt ölçü'], d + (g - i6) / 1000)
        ok('g Bmax', k['Burçta en büyük boşluk'], i7 - (g - i6)); ok('g Bmin', k['Burçta en küçük boşluk'], -g)
        ok('k Bmax', k['Kaplinde en büyük boşluk'], i7 - kk); ok('k sık', k['Kaplinde en büyük sıkılık'], kk + i6)
        ok('k Tg', k['Kaplin geçme toleransı'], i6 + i7)
        yes('s sıkı', s - i7 > 0); yes('k ara', i7 - kk > 0 and kk + i6 > 0)
    elif t.startswith('Sirkülasyon pompasında'):
        r = V['D2'] / V['D1']; ok('oran', k['Çap oranı, D₂/D₁'], r)
        ok('Q tor', k['Tornalamada debi, Q₂'], V['Q1'] * r**3); ok('H tor', k['Tornalamada basma yüksekliği, H₂'], V['H1'] * r**2)
        Pt = V['P1'] * r**5; ok('P tor', k['Tornalamada mil gücü, P₂'], Pt)
        n2 = math.floor(V['n1'] * (1 - V['dq'] / 100) + 0.5); ok('n2', k['Gerekli devir, n₂'], n2); x = n2 / V['n1']
        ok('Q dev', k['Devir ayarında debi, Q₂'], V['Q1'] * x); ok('H dev', k['Devir ayarında basma yüksekliği, H₂'], V['H1'] * x**2)
        Pd = V['P1'] * x**3; ok('P dev', k['Devir ayarında mil gücü, P₂'], Pd)
        ok('tas t', k['Tornalamada güç tasarrufu'], 100 * (1 - Pt / V['P1'])); ok('tas d', k['Devir düşürmede güç tasarrufu'], 100 * (1 - Pd / V['P1']))
    elif t.startswith('Soğutma suyu hattı'):
        Q = V['Q'] / 3600
        for dn, Do, s in SCH40:
            di = Do - 2 * s; A = math.pi * di**2 / 4 * 1e-6
            if Q / A <= V['vm']: break
        yes('DN ' + dn, k['Seçilen anma çapı'] == dn); ok('D', k['Dış çap, D'], Do); ok('t', k['Et kalınlığı, t'], s)
        ok('di', k['İç çap, d_i'], di); ok('V', k['Ortalama hız (Q için)'], Q / A)
        # bir küçük çap sınırı aşmalı
        j = [x[0] for x in SCH40].index(dn)
        if j: Do2, s2 = SCH40[j - 1][1:]; yes('küçük çap aşar', Q / (math.pi * (Do2 - 2 * s2)**2 / 4e6) > V['vm'])
        q_ = 7850 * math.pi * (Do**2 - di**2) / 4e6; ok('q', k['Metre ağırlığı (çelik)'], q_, 3e-3); ok('mb', k['Toplam boru kütlesi'], q_ * V['L'], 3e-3)
        ok('A', k['Akış kesiti, A'], A * 1e6); mw = A * V['L'] * 1000; ok('mw', k['Su kütlesi'], mw)
        ok('G', k['Dolu hattın ağırlığı'], (mw + q_ * V['L']) * 9.81 / 1000, 3e-3)
    elif t.startswith('Dikdörtgen prizma döküm'):
        a, b, c = V['a'], V['b'], V['c']; Vol = a * b * c; A = 2 * (a * b + b * c + a * c); M = Vol / A
        ok('V', k['Hacim, V'], Vol); ok('A', k['Yüzey alanı, A'], A); ok('M', k['Döküm modülü, V/A'], M); ok('TST', k['Toplam katılaşma süresi, TST'], 3 * M**2)
        Mb = M * math.sqrt(1.3); Db = Mb * (2 + 4 * 1.5) / 1.5
        ok('Db', k['Besleyici çapı, D_b'], Db); ok('Hb', k['Besleyici yüksekliği, H_b'], 1.5 * Db); ok('Vb', k['Besleyici hacmi'], math.pi * Db**2 / 4 * 1.5 * Db)
        ok('Mb kontrol', 3 * (math.pi * Db**2 / 4 * 1.5 * Db / (math.pi * Db * 1.5 * Db + math.pi * Db**2 / 2))**2, 1.3 * 3 * M**2)
    elif t.startswith('Mil tornalamada'):
        nn = 1000 * V['Vc'] / (math.pi * V['D']); ns = max(x for x in [200, 315, 500, 800, 1250, 2000] if x <= nn)
        ok('n', k['Hesaplanan devir, n'], nn); ok('ns', k['Seçilen standart devir'], ns)
        Vg = math.pi * V['D'] * ns / 1000; ok('Vg', k['Gerçek kesme hızı'], Vg); L = V['L'] + 3
        ok('L', k['Toplam kesme boyu, L'], L); ok('Th', k['Esas işleme süresi, T_h'], L * V['i'] / (V['f'] * ns))
        ok('Q', k['Talaş kaldırma hızı'], Vg * V['f'] * V['ap'])
    elif t.startswith('Alüminyum perçin'):
        Vol = math.pi * V['Dh']**2 / 4 * V['h']; h0 = Vol / (math.pi * V['d0']**2 / 4); eps = math.log(h0 / V['h']); Yf = 180 * eps**0.2
        Kf = 1 + 0.4 * V['mu'] * V['Dh'] / V['h']
        ok('V', k['Başın hacmi, V'], Vol); ok('h0', k['Kalıptan çıkması gereken boy, h₀'], h0); ok('eps', k['Gerçek birim şekil değişimi, ε'], eps)
        ok('Yf', k['Akma gerilmesi, Y_f'], Yf); ok('Kf', k['Sürtünme düzeltme katsayısı, K_f'], Kf)
        ok('F', k['Maksimum yığma kuvveti, F'], Kf * Yf * math.pi * V['Dh']**2 / 4 / 1000)
    elif t.startswith('Polietilen hidrojen'):
        C1 = 0.0011 * V['P1']; r1 = V['Di'] / 2000; r2 = r1 + V['t'] / 1000
        Nd = 2 * math.pi * V['Lc'] * 1000 * V['D'] * 1e-10 * C1 / math.log(r2 / r1)
        ok('C1', k['İç yüzey derişimi, C₁'], C1); ok('C2', k['Dış yüzey derişimi, C₂'], 0, ab=1e-12)
        ok('N', k['Molar yayınım hızı, Ṅ'], Nd); ok('m', k['Kütlesel yayınım hızı, ṁ'], 2 * Nd); ok('yıl', k['Yıllık kayıp'], 2 * Nd * 365 * 24 * 3600)
    elif t.startswith('Isıl işlemde çelik'):
        th = (V['wh'] - V['wi']) / (V['ws'] - V['wi']); eta = special.erfcinv(th); Dd = V['D'] * 1e-11
        tt = (V['x'] / 1000 / (2 * eta))**2 / Dd
        ok('oran', k['Derişim oranı, (w − w_i)/(w_s − w_i)'], th); ok('eta', k['η = x/(2√(Dt))'], eta, 3e-3)
        ok('t s', k['Süre'], tt, 6e-3); ok('t h', k['Gerekli süre, t'], tt / 3600, 6e-3); ok('delta', k['Nüfuz derinliği, δ'], math.sqrt(math.pi * Dd * tt) * 1000, 4e-3)
    elif t.startswith('Kapalı yüzme havuzu'):
        pi_ = V['fi'] / 100 * psat(V['Ti']); po = V['fo'] / 100 * psat(V['To'])
        Rv = 0.0125 / 40e-12 + V['L2'] / 1000 / (V['P2'] * 1e-12) + 0.018 / 12e-12; Rk = Rv + 1 / (V['Mk'] * 1e-12)
        m0 = (pi_ - po) * V['A'] / Rv * 86400; m1 = (pi_ - po) * V['A'] / Rk * 86400
        ok('Pvi', k['İç buhar basıncı, P_v,i'], pi_, 3e-3); ok('Pvo', k['Dış buhar basıncı, P_v,o'], po, 3e-3)
        ok('Rv', k['Toplam buhar direnci, R_v'], Rv); ok('m0', k['Nem geçişi, ṁ'], m0, 4e-3)
        ok('Rk', k['Buhar kesicili toplam direnç, R_v'], Rk); ok('m1', k['Buhar kesicili nem geçişi'], m1, 4e-3)
        ok('azalma', k['Nem geçişindeki azalma'], 100 * (1 - Rv / Rk), 1e-3)
    elif t.startswith('Kurutma tünelinde'):
        Ts, Ti = V['Ts'] + 273.15, V['Ti'] + 273.15; Tf = (Ts + Ti) / 2; P = 101325
        rho = CP.PropsSI('D', 'T', Tf, 'P', P, 'Air'); cp = CP.PropsSI('C', 'T', Tf, 'P', P, 'Air'); kk = CP.PropsSI('L', 'T', Tf, 'P', P, 'Air')
        Dab = 1.87e-10 * Tf**2.072; Le = kk / (rho * cp) / Dab; hm = V['h'] / (rho * cp * Le**(2 / 3))
        rs = psat(V['Ts']) / (461.5 * Ts); ri = V['phi'] / 100 * psat(V['Ti']) / (461.5 * Ti); m = hm * V['A'] * (rs - ri)
        hfg = CP.PropsSI('H', 'T', Ts, 'Q', 1, 'Water') - CP.PropsSI('H', 'T', Ts, 'Q', 0, 'Water')
        ok('Le', k['Lewis sayısı, Le = α/D_AB'], Le, 0.05); ok('hm', k['Kütle taşınım katsayısı, h_kütle'], hm, 0.05)
        ok('m', k['Buharlaşma hızı, ṁ'], m * 3600, 0.05); ok('Qb', k['Buharlaşma ısı kaybı, Q_buh'], m * hfg, 0.05)
        Qh = V['h'] * V['A'] * (V['Ti'] - V['Ts']); ok('Qh', k['Havadan gelen duyulur ısı'], Qh)
        ok('denge', k['Gerekli ısıtıcı gücü'], k['Buharlaşma ısı kaybı, Q_buh'] - Qh); ok('Qe', k['Gerekli ısıtıcı gücü'], m * hfg - Qh, 0.07)
        yes('ısıtıcı > 0', k['Gerekli ısıtıcı gücü'] > 0)
    elif t.startswith('Hidrolik silindir'):
        cl = min(NCL, key=lambda x: abs(math.log(x[0] / V['Ra'])))[1]
        yes('N ' + cl, k['N sınıfı'].split()[0] == cl)
        ok('Ra', k['Tornalamada teorik Ra'], V['f']**2 / (32 * V['r']) * 1000); ok('Rmax', k['Tornalamada teorik R_max'], V['f']**2 / (8 * V['r']) * 1000)
        ok('f', k['Bu Ra için önerilen f (r sabit)'], math.sqrt(32 * V['r'] * V['Ra'] / 1000))
    elif t.startswith('İki ucu ankastre'):
        k1 = 200000 * V['A1'] / V['L1']; k3 = 70000 * V['A2'] / V['L2']
        K = np.array([[2 * k1, -k1], [-k1, k1 + k3]]); u = np.linalg.solve(K, [V['P1'] * 1000, -V['P2'] * 1000])
        ok('k1', k['k₁'], k1); ok('k2', k['k₂'], k1); ok('k3', k['k₃'], k3)
        ok('uB', k['u_B (düğüm 2)'], u[0], 2e-4); ok('uC', k['u_C (düğüm 3)'], u[1], 2e-4)
        yes('uC sıfır değil', abs(u[1]) > 1e-3)
        ok('sAB', k['σ_AB'], 200000 * u[0] / V['L1'], 2e-4); ok('sBC', k['σ_BC'], 200000 * (u[1] - u[0]) / V['L1'], 2e-4)
        ok('sCD', k['σ_CD'], -70000 * u[1] / V['L2'], 2e-4)
        RA = -k1 * u[0] / 1000; RD = k3 * u[1] / 1000 * -1
        ok('RA', k['A tepkisi'], RA, 1e-4); ok('RD', k['D tepkisi'], RD, 1e-4); ok('denge', RA + RD + V['P1'] - V['P2'], 0, ab=1e-6)
    elif t.startswith('İki çubuklu duvar'):
        X = np.array([[0, 0], [0, V['h']], [V['a'], 0]], float); E = 200000; A = V['A']; els = [(0, 2), (1, 2)]
        Kg = np.zeros((6, 6)); info = []
        for i, j in els:
            d = X[j] - X[i]; L = np.hypot(*d); c, s = d / L; kk = E * A / L
            T = np.array([c, s]); B = np.concatenate([-T, T]); idx = [2 * i, 2 * i + 1, 2 * j, 2 * j + 1]
            Kg[np.ix_(idx, idx)] += kk * np.outer(B, B); info.append((idx, B, L, kk))
        F = np.zeros(6); F[5] = -V['P'] * 1000; U = np.zeros(6); U[4:] = np.linalg.solve(Kg[4:, 4:], F[4:]); Rr = Kg @ U - F
        L23 = math.hypot(V['a'], V['h']); ok('L23', k['L₂₋₃'], L23); ok('k13', k['EA/L (1–3)'], E * A / V['a']); ok('k23', k['EA/L (2–3)'], E * A / L23)
        ok('u3x', k['u₃ₓ'], U[4], 6e-4); ok('u3y', k['u₃ᵧ'], U[5], 6e-4)
        sg = [E * (B @ U[idx]) / L for idx, B, L, kk in info]
        ok('s13', k['σ₁₋₃'], sg[0], 2e-4); ok('s23', k['σ₂₋₃'], sg[1], 2e-4)
        ok('R1x', k['Düğüm 1 R_x'], Rr[0], 1e-6, 1e-6); ok('R2x', k['Düğüm 2 R_x'], Rr[2], 1e-6, 1e-6); ok('R2y', k['Düğüm 2 R_y'], Rr[3], 1e-6, 1e-6)
        ok('statik', sg[1] * A * V['h'] / L23, V['P'] * 1000, 1e-3); yes('1-3 bası', sg[0] < 0); yes('2-3 çeki', sg[1] > 0)
    elif t.startswith('Altı silindirli dizel') or t.startswith('İki zamanlı dıştan'):
        z = V.get('z', 6); i = 2 if V['tz'] == '4 zamanlı' else 1
        Vh = z * math.pi / 4 * (V['D'] / 1000)**2 * V['s'] / 1000; P = 2 * math.pi * V['n'] / 60 * V['T'] / 1000
        pme = P * 1000 * i / (Vh * V['n'] / 60) / 1e5; be = V['B'] / P * 1000; ee = P * 3600 / (V['B'] * V['Hu'] * 1000) * 100
        lam = V['ma'] / (V['B'] * V['AF'])
        ok('Vh', k['Strok hacmi (toplam)'], Vh * 1e6); ok('Pe', k['Efektif güç, P_e'], P); ok('pme', k['Ortalama efektif basınç, p_me'], pme)
        ok('be', k['Özgül yakıt tüketimi, b_e'], be); ok('ee', k['Efektif verim, η_e'], ee); ok('lam', k['Hava fazlalık katsayısı, λ'], lam)
        if i == 2:
            ev = V['ma'] / (V['rho'] * Vh * V['n'] / 2 * 60) * 100; ok('ev', k['Hacimsel verim, η_v'], ev)
            ok('cm', k['Ortalama piston hızı'], 2 * V['s'] / 1000 * V['n'] / 60)
            yes('gerçekçi', 75 < ev < 95 and 1.15 < lam < 1.6 and 7 < pme < 11 and 190 < be < 240)
        else:
            ok('litre', k['Litre gücü'], P / (Vh * 1000)); eo = 100 * (1 - V['eps']**-0.4)
            ok('otto', k['İdeal Otto verimi (karşılaştırma)'], eo); ok('oran', k['Efektif verim / ideal verim'], ee / eo)
            yes('gerçekçi', 0.7 < lam < 1.05 and 3 < pme < 9 and 350 < be < 560)
    else:
        e += 1; print('TANINMAYAN', t)
print(f'YTU15 REF {n} kontrol, hata {e}')
raise SystemExit(1 if e else 0)
