"""tools8.js (Soğutma Tekniği + Enerji Sürdürülebilirliği) araçlarını bağımsız referanslarla karşılaştırır.
İki kademeli R-134a çevrimi CoolProp ile, diğerleri doğrudan formüllerle hesaplanır."""
import json, math, random, subprocess, os, tempfile
import CoolProp.CoolProp as CP
D = os.path.dirname(os.path.abspath(__file__))
random.seed(8)
cases, refs = [], {}
def add(tool, v, ref, tol):
    i = len(cases); cases.append({"id": i, "tool": tool, "v": v}); refs[i] = (ref, tol, tool, v)

# ---- iki kademeli (flaş odalı), R-134a. Tablo enterpolasyonu nedeniyle %1 tolerans.
R = 'R134a'
def H(P, Q): return CP.PropsSI('H', 'P', P*1e3, 'Q', Q, R)/1e3
def S(P, Q): return CP.PropsSI('S', 'P', P*1e3, 'Q', Q, R)/1e3
def Hps(P, s): return CP.PropsSI('H', 'P', P*1e3, 'S', s*1e3, R)/1e3
def Sph(P, h): return CP.PropsSI('S', 'P', P*1e3, 'H', h*1e3, R)/1e3
for _ in range(12):
    Pe = random.uniform(80, 250); Pc = random.uniform(700, 1400); Pi = math.sqrt(Pe*Pc)*random.uniform(.85, 1.15); ek = random.choice([1, .85, .8]); QL = random.uniform(5, 50)
    h1, s1 = H(Pe, 1), S(Pe, 1); h2 = h1+(Hps(Pi, s1)-h1)/ek; h3 = H(Pc, 0); hfi, hgi = H(Pi, 0), H(Pi, 1); x4 = (h3-hfi)/(hgi-hfi)
    h6 = hfi; h9 = x4*hgi+(1-x4)*h2; s9 = Sph(Pi, h9); h10 = h9+(Hps(Pc, s9)-h9)/ek
    qL = (1-x4)*(h1-h6); w = (1-x4)*(h2-h1)+(h10-h9); h2t = h1+(Hps(Pc, s1)-h1)/ek
    add('ikikademe', dict(gir='Basınçlarla', Pe=Pe, Pc=Pc, Pi=Pi, ek=ek, dm='Soğutma yükü', QL=QL),
        {'main': qL/w, 'Flaş odasında buharlaşan oran, x₄': x4, 'Toplam kompresör gücü': QL/qL*w, 'Tek kademeli COP (aynı P_e, P_k)': (h1-h3)/(h2t-h1)}, 1e-2)

# ---- gazlı soğutma
for _ in range(15):
    T1 = random.uniform(-40, 0); T3 = random.uniform(15, 45); rp = random.uniform(3, 6); ec = random.uniform(.75, 1); et = random.uniform(.8, 1); QL = random.uniform(5, 30)
    k, cp = 1.4, 1.005; a = rp**((k-1)/k); t1, t3 = T1+273.15, T3+273.15
    t2 = t1+(t1*a-t1)/ec; t4 = t3-et*(t3-t3/a)
    if t4 >= t1 or t2 <= t3: continue
    qL = cp*(t1-t4); wn = cp*(t2-t1)-cp*(t3-t4)
    add('gazsogutma', dict(T1=T1, T3=T3, rp=rp, ec=ec, et=et, cp=cp, k=k, QL=QL), {'main': qL/wn, 'Türbin çıkışı, T₄': t4-273.15, 'Hava debisi, ṁ': QL/qL}, 1e-9)

# ---- yakıt ve emisyon (sunu değerleri)
fuels = {'Karbon (saf)': (1, 0, 0, 32800), 'Metan (CH₄)': (12/16, 4/16, 0, 55530), 'Kalıntı yağ / fuel-oil (%85,6 C · %9,7 H · %2,3 S)': (.856, .097, .023, 42500)}
for name, (C, Hh, Ss, HV) in fuels.items():
    for _ in range(3):
        P = random.uniform(50, 1000); eta = random.uniform(25, 60); h = random.uniform(3000, 8760)
        mf = P*1000/(eta/100)/HV; mF = mf*h*3600; CO2 = mF*C*44/12; Eel = P*1000*h
        add('yakitemisyon', dict(fu=name, md='Santral (güç → yakıt)', P=P, eta=eta, h=h), {'main': CO2/Eel, 'Yakıt debisi': mf, 'SO₂ emisyonu': mF*Ss*2/1000}, 1e-9)
# özel bileşim, yakıt miktarı modu
for _ in range(5):
    C = random.uniform(30, 80); Hh = random.uniform(2, 10); Ss = random.uniform(0, 4); HV = random.uniform(10000, 35000); m = random.uniform(1, 5000); eta = random.uniform(20, 50)
    Q = m*HV; Eel = Q*eta/100/3600
    add('yakitemisyon', dict(fu='Özel bileşim', C=C, H=Hh, S=Ss, HV=HV, md='Yakıt miktarı → enerji', m=m, eta=eta), {'main': m*C/100*44/12/Eel, 'CO₂ emisyonu': m*C/100*44/12, 'Teorik (stokiyometrik) hava': (C/100*32/12+Hh/100*8+Ss/100)/0.232}, 1e-9)

# ---- nükleer
for _ in range(8):
    P = random.uniform(300, 5000); eta = random.uniform(28, 40); kf = random.uniform(60, 95); zen = random.uniform(2, 5)
    E = P*1000*8760*kf/100; Q = E*3600/(eta/100); mU = Q/6.73e10
    add('nukleer', dict(P=P, eta=eta, kf=kf, zen=zen, ef=6.73e10, HVk=32800, Ck=100), {'main': mU, 'Aynı ısı için kömür (karbon)': Q/32800/1000, 'Önlenen CO₂ (kömüre göre)': Q/32800*44/12/1000}, 1e-9)
# Akkuyu kontrolü: 4800 MW, ~35 TWh/yıl (sunu) → KF ≈ %83
add('nukleer', dict(P=4800, eta=33, kf=83.24, zen=4, ef=6.73e10, HVk=32800, Ck=100), {'Yıllık elektrik üretimi': 35.0}, 2e-3)

# ---- biyogaz: sunudaki çimen örneği (5 ton/gün, 185 m³/ton → 925 m³/gün → 4347,5 kWh/gün)
add('biyogaz', dict(md='Hammadde ve verim', Q=5, Y=185, mo=60, ke=4.7), {'main': 925, 'Günlük elektrik eşdeğeri': 4347.5}, 1e-12)
for _ in range(6):
    N = random.randint(10, 1000); W = random.uniform(300, 700); okm = random.uniform(5, 12)
    dry = N*W*5.5/100*okm/100; Vb = dry*200/1000
    add('biyogaz', dict(md='Hayvan gübresi', tur='Büyükbaş', N=N, W=W, go='', okm=okm, Yg='', mo=65, ke=4.7), {'main': Vb, 'Ortalama elektrik gücü': Vb*4.7/24}, 1e-9)
# Buswell: atom dengesi ve bilinen örnekler (glikoz → 3 CH4 + 3 CO2 ; metanol 4CH3OH → 3CH4 + CO2 + 2H2O)
for (c, h, o, n, s, xexp) in [(6, 12, 6, 0, 0, 3), (1, 4, 1, 0, 0, .75), (16, 32, 2, 0, 0, None), (5, 7, 2, 1, 0, None), (10, 18, 5, 1, 1, None)]:
    x = (4*c+h-2*o-3*n-2*s)/8; y = (4*c-h-2*o+3*n+2*s)/4
    assert abs(h+2*y-(4*x+3*n+2*s)) < 1e-12 and abs(o+y-2*(c-x)) < 1e-12  # H ve O dengesi
    if xexp is not None: assert abs(x-xexp) < 1e-12
    M = 12.011*c+1.008*h+15.999*o+14.007*n+32.06*s
    add('biyogaz', dict(md='Buswell eşitliği', c=c, hh=h, o=o, n=n, s=s), {'main': x*22.414/M*1000, 'CH₄ katsayısı, x': x, 'Gereken su, y': y}, 1e-9)

fd, path = tempfile.mkstemp(suffix='.json'); os.close(fd); json.dump(cases, open(path, 'w'))
res = json.loads(subprocess.run(['node', os.path.join(D, 'test_harness.js'), path], capture_output=True, text=True, check=True).stdout)
fails = 0; by = {}
for o in res:
    ref, tol, tool, v = refs[o['id']]; by.setdefault(tool, [0, 0]); by[tool][0] += 1
    if o['err']: print('ERR', tool, v, o['err']); fails += 1; continue
    for key, exp in ref.items():
        got = o['main'] if key == 'main' else o['kpis'].get(key)
        if got is None or abs(got-exp) > tol*max(1, abs(exp)):
            print('FAIL', tool, key, got, exp, v); fails += 1; break
    else: by[tool][1] += 1
print({k: f'{p}/{n}' for k, (n, p) in by.items()}); print('TOOLS8 REF HATA', fails, '/', len(res))
