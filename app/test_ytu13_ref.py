"""Bağımsız referans: ytu13.js sınav sorularının (Soğutma Tekniği, Enerji) cevaplarını
araç kodundan bağımsız olarak yeniden hesaplar. R-134a özellikleri CoolProp'tan alınır.
Soruları çözmek için node test_ytu5.js ytu13.js çalıştırılır; y5.json eski hâline döndürülür."""
import json, math, os, subprocess
import CoolProp.CoolProp as CP
D = os.path.dirname(os.path.abspath(__file__)); Y = os.path.join(D, 'y5.json')
eski = open(Y, 'rb').read() if os.path.exists(Y) else None
try:
    subprocess.run(['node', 'test_ytu5.js', 'ytu13.js'], cwd=D, check=True, capture_output=True)
    R = json.load(open(Y))
finally:
    if eski is not None: open(Y, 'wb').write(eski)
n = e = 0
def ok(l, a, b, t=1e-3):
    global n, e; n += 1
    if abs(a-b) > t*max(1e-9, abs(b)): e += 1; print('HATA', l, a, b)
F = 'R134a'
def ikikademe(Pe, Pc, ek):  # kPa
    Pi = math.sqrt(Pe*Pc)
    h1 = CP.PropsSI('H', 'P', Pe*1e3, 'Q', 1, F); s1 = CP.PropsSI('S', 'P', Pe*1e3, 'Q', 1, F)
    h2s = CP.PropsSI('H', 'P', Pi*1e3, 'S', s1, F); h2 = h1+(h2s-h1)/ek
    h3 = CP.PropsSI('H', 'P', Pc*1e3, 'Q', 0, F)
    hf = CP.PropsSI('H', 'P', Pi*1e3, 'Q', 0, F); hg = CP.PropsSI('H', 'P', Pi*1e3, 'Q', 1, F)
    x4 = (h3-hf)/(hg-hf); h9 = x4*hg+(1-x4)*h2
    s9 = CP.PropsSI('S', 'P', Pi*1e3, 'H', h9, F); h10s = CP.PropsSI('H', 'P', Pc*1e3, 'S', s9, F); h10 = h9+(h10s-h9)/ek
    qL = (1-x4)*(h1-hf)/1e3; w = ((1-x4)*(h2-h1)+(h10-h9))/1e3
    T10 = CP.PropsSI('T', 'P', Pc*1e3, 'H', h10, F)-273.15
    h2p = h1+(CP.PropsSI('H', 'P', Pc*1e3, 'S', s1, F)-h1)/ek; cop1 = (h1-h3)/(h2p-h1)
    return dict(Pi=Pi, x4=x4, qL=qL, w=w, cop=qL/w, T10=T10, cop1=cop1, wAB=(1-x4)*(h2-h1)/1e3, wYB=(h10-h9)/1e3)
Psat = lambda T: CP.PropsSI('P', 'T', T+273.15, 'Q', 0, F)/1e3
for o in R:
    V, k, t = o['V'], o['k'], o['t']
    if t.startswith('Donmuş gıda'):
        r = ikikademe(Psat(V['Te']), Psat(V['Tc']), 1)
        ok('Pi', k['Ara basınç, P_ara'], r['Pi'], 6e-3); ok('x4', k['Flaş oranı, x₄'], r['x4'], 1e-2)
        mY = V['QL']/r['qL']; ok('mY', k['ṁ_Y'], mY, 1e-2); ok('mA', k['ṁ_A'], (1-r['x4'])*mY, 1e-2)
        ok('Wab', k['Ẇ_AB'], mY*r['wAB'], 2e-2); ok('Wyb', k['Ẇ_YB'], mY*r['wYB'], 2e-2); ok('W', k['Ẇ_toplam'], mY*r['w'], 1.5e-2)
        ok('COP', k['COP'], r['cop'], 1.5e-2); ok('COP1', k['COP (tek kademe)'], r['cop1'], 1.5e-2)
        ok('tasarruf', k['Güç tasarrufu'], V['QL']/r['cop1']-V['QL']/r['cop'], 8e-2)
    elif t.startswith('İzentropik verimi'):
        r = ikikademe(V['Pe'], V['Pc'], V['ek'])
        ok('Pi', k['Ara basınç, P_ara'], r['Pi'], 1e-9); ok('x4', k['Flaş oranı, x₄'], r['x4'], 1e-2)
        ok('mA', k['ṁ_A'], (1-r['x4'])*V['md'], 1e-2); ok('QL', k['Soğutma yükü, Q̇_L'], V['md']*r['qL'], 1e-2)
        ok('W', k['Ẇ_toplam'], V['md']*r['w'], 1.5e-2); ok('COP', k['COP'], r['cop'], 1.5e-2)
        ok('QH', k['Q̇_H'], V['md']*(r['qL']+r['w']), 1e-2); n += 1
        if abs(k['T₁₀']-r['T10']) > 1.5: e += 1; print('HATA T10', k['T₁₀'], r['T10'])
    elif t.startswith('Hava çevrimiyle'):
        T1, T3, rp, cp = V['T1']+273.15, V['T3']+273.15, V['rp'], 1.005
        T2 = T1+(T1*rp**(0.4/1.4)-T1)/V['ec']; T4 = T3-0.85*(T3-T3/rp**(0.4/1.4))
        wn = cp*(T2-T1)-cp*(T3-T4); qL = cp*(T1-T4)
        ok('T2', k['T₂'], T2-273.15); ok('T4', k['T₄'], T4-273.15); ok('wn', k['w_net'], wn); ok('qL', k['q_L'], qL)
        ok('COP', k['COP'], qL/wn); ok('m', k['ṁ'], V['QL']/qL); ok('W', k['Ẇ_net'], V['QL']/qL*wn); ok('Carnot', k['COP_Carnot'], T1/(T3-T1))
    elif t.startswith('Et ürünleri'):
        L, W, H = V['L'], V['W'], 3; A = 2*(L*W+L*H+W*H); U = 1/(1/8+0.1/0.022+1/23); dT = 35-V['ti']
        Qw = U*A*dT*86400/1e6; Vr = L*W*H
        Qa = 8*Vr*1.2*(1.006*dT+2501*0.006)/1e3
        Qp = V['mu']*(3.6*(V['tg']+1)+250+1.9*(-1-V['ti']))/1e3; Qi = 800*86400/1e6
        Qt = (Qw+Qa+Qp+Qi)*1.1
        ok('U', k['Panel U değeri'], U); ok('Qw', k['İletim yükü'], Qw); ok('Qp', k['Ürün yükü'], Qp); ok('Qa', k['Hava değişimi yükü'], Qa)
        ok('Qt', k['Toplam günlük yük'], Qt); ok('Qe', k['Evaporatör kapasitesi'], Qt*1e3/(18*3600))
    elif t.startswith('Kömürlü termik'):
        Q = V['P']/(V['eta']/100); m = Q*1e3/V['HV']; my = m*7500*3600/1e3
        ok('Q', k['Isıl güç (yakıt girişi)'], Q); ok('m', k['Kömür debisi'], m); ok('my', k['Yıllık kömür'], my)
        co2 = my*V['C']/100*44/12; ok('CO2', k['CO₂ emisyonu'], co2); ok('SO2', k['SO₂ emisyonu'], my*V['S']/100*2)
        ok('kWh', k['Birim elektrik başına CO₂'], co2*1e3/(V['P']*7500*1e3)); ok('MJ', k['Isı başına CO₂'], V['C']/100*44/12/V['HV']*1e6)
    elif t.startswith('Fuel-oil'):
        my1 = V['P']/(V['eta']/100)*1e3/42500*V['h']*3600/1e3; c1 = my1*0.856*44/12
        my2 = V['P']/(V['eta2']/100)*1e3/55530*V['h']*3600/1e3; c2 = my2*(12/16)*44/12
        ok('my1', k['Yıllık yakıt tüketimi'], my1); ok('c1', k['CO₂ (fuel-oil)'], c1); ok('s1', k['SO₂ (fuel-oil)'], my1*0.023*2)
        ok('my2', k['Yıllık doğal gaz'], my2); ok('c2', k['CO₂ (doğal gaz)'], c2)
        ok('dc', k['CO₂ azalması'], c1-c2); ok('pc', k['Azalma oranı'], 100*(c1-c2)/c1)
    elif t.startswith('Basınçlı su'):
        E = V['P']*8760*V['kf']/100; Q = E*3600e3/(V['eta']/100)  # kJ
        mu = Q/6.73e10; mk = Q/32800/1e3
        ok('E', k['Yıllık elektrik üretimi'], E/1e6); ok('Qt', k['Isıl güç'], V['P']/(V['eta']/100)); ok('U235', k['U-235 (yıllık)'], mu)
        ok('zen', k['Zenginleştirilmiş uranyum'], mu/(V['zen']/100)/1e3); ok('kom', k['Eşdeğer kömür'], mk); ok('co2', k['Önlenen CO₂ (kömüre göre)'], mk*44/12)
    elif t.startswith('Hayvancılık'):
        go = {'Büyükbaş': 5.5, 'Koyun-keçi': 4.5, 'Tavuk': 3.5}[V['tur']]
        wet = V['N']*V['W']*go/100; dry = wet*V['okm']/100
        ok('wet', k['Günlük yaş gübre'], wet/1e3); ok('dry', k['Organik kuru madde'], dry)
        Vb = k['Günlük biyogaz']; Yg = Vb*1e3/dry
        n += 1
        if not 90 <= Yg <= 600: e += 1; print('HATA verim aralığı', V['tur'], Yg)
        ok('ch4', k['Günlük metan'], Vb*0.6); ok('el', k['Günlük elektrik eşdeğeri'], Vb*4.7)
        ok('P', k['Ortalama güç'], Vb*4.7/24); ok('yil', k['Yıllık elektrik'], Vb*4.7*365/1e3)
    elif t.startswith('Buswell'):
        c, h, o_, nn = V['c'], V['hh'], V['o'], V['n']
        x = (4*c+h-2*o_-3*nn)/8; y = (4*c-h-2*o_+3*nn)/4; M = 12.011*c+1.008*h+15.999*o_+14.007*nn
        ok('x', k['CH₄ katsayısı, x'], x); ok('co2', k['CO₂ katsayısı, c − x'], c-x); n += 1
        if abs(k['Gereken su, y']-y) > 1e-9: e += 1; print('HATA y', y)
        ok('oran', k['Biyogazda metan oranı'], 100*x/c); ok('ch4', k['Teorik metan verimi'], x*22.414/M*1e3); ok('bg', k['Toplam biyogaz verimi'], c*22.414/M*1e3)
        n += 1
        if abs(h+2*y-(4*x+3*nn)) > 1e-9: e += 1; print('HATA H dengesi')
print(f'YTU13 REF {n} kontrol, hata {e}')
raise SystemExit(1 if e else 0)
