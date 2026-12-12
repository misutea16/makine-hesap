"""tools9.js: tek terim yaklaşımı (scipy özdeğerleri) ve boru demeti (Zukauskas) bağımsız referans testi."""
import json, math, random, subprocess, os, tempfile
from scipy.optimize import brentq
from scipy.special import j0, j1
D = os.path.dirname(os.path.abspath(__file__))
random.seed(9)
cases, refs = [], {}
def add(tool, v, ref, tol):
    i = len(cases); cases.append({"id": i, "tool": tool, "v": v}); refs[i] = (ref, tol, tool, v)

def ot(geo, Bi):
    e = 1e-12
    if geo == 'w':
        l = brentq(lambda x: x*math.tan(x)-Bi, e, math.pi/2-1e-9); A = 4*math.sin(l)/(2*l+math.sin(2*l)); s = math.cos(l); q = math.sin(l)/l
    elif geo == 'c':
        l = brentq(lambda x: x*j1(x)/j0(x)-Bi, e, 2.404825557695773-1e-9); A = 2*j1(l)/(l*(j0(l)**2+j1(l)**2)); s = j0(l); q = 2*j1(l)/l
    else:
        l = brentq(lambda x: 1-x/math.tan(x)-Bi, e, math.pi-1e-9); A = 4*(math.sin(l)-l*math.cos(l))/(2*l-math.sin(2*l)); s = math.sin(l)/l; q = 3*(math.sin(l)-l*math.cos(l))/l**3
    return l, A, s, q

# Çengel Tablo 4-2 kontrol değerleri (Bi = 1): duvar 0.8603/1.1191, silindir 1.2558/1.2071, küre 1.5708/1.2732
for g, (l0, a0) in {'w': (.8603, 1.1191), 'c': (1.2558, 1.2071), 's': (1.5708, 1.2732)}.items():
    l, A, _, _ = ot(g, 1.0); assert abs(l-l0) < 1e-4 and abs(A-a0) < 1e-4, (g, l, A)

G = {'w': 'Düzlem duvar (2L kalınlık)', 'c': 'Uzun silindir', 's': 'Küre'}
for _ in range(30):
    g = random.choice('wcs'); dim = random.uniform(10, 300); k = random.uniform(.3, 60); al = random.uniform(1e-7, 2e-5); h = random.uniform(5, 500)
    Ti = random.uniform(50, 400); Tinf = random.uniform(-20, 40); Lc = dim/2000; Bi = h*Lc/k
    tau = random.uniform(.25, 2); t = tau*Lc*Lc/al
    l, A, s, q = ot(g, Bi); th0 = A*math.exp(-l*l*tau)
    v = dict(geo=G[g], L=dim, D=dim, k=k, al=al, Ti=Ti, Tinf=Tinf, h=h, md='Süre verili → sıcaklık', t=t/60)
    add('tekterim', v, {'main': Tinf+(Ti-Tinf)*th0, 'Yüzey sıcaklığı, T_s': Tinf+(Ti-Tinf)*th0*s, 'Aktarılan ısı oranı, Q/Q_max': (1-th0*q)*100, 'λ₁': l}, 1e-6)
    T0 = Tinf+(Ti-Tinf)*th0  # ters problem: aynı merkez sıcaklığından süreyi geri bul
    add('tekterim', dict(v, md='Merkez sıcaklığı verili → süre', T0=T0), {'main': t/60}, 1e-6)

# Uygulama 3 (portakal): r0 = 4 cm, k = 0,571, α = 0,136e-6, h = 15, Ti = 15, T∞ = −6, 4 saat → yüzey ≈ −5,2 °C (donar)
add('tekterim', dict(geo='Küre', D=80, k=.571, al=.136e-6, Ti=15, Tinf=-6, h=15, md='Süre verili → sıcaklık', t=240), {'Yüzey sıcaklığı, T_s': -5.2}, .02)

# çarpım çözümü: kısa silindir ve blok
for _ in range(12):
    k = random.uniform(1, 50); al = random.uniform(5e-7, 1e-5); h = random.uniform(10, 200); Ti = 20; Tinf = random.uniform(200, 600)
    Dd = random.uniform(30, 150); H = random.uniform(30, 150); t = random.uniform(.3, 1.5)*max(Dd/2000, H/2000)**2/al
    a = oneC = ot('c', h*Dd/2000/k); b = ot('w', h*H/2000/k)
    thc = a[1]*math.exp(-a[0]**2*al*t/(Dd/2000)**2); thw = b[1]*math.exp(-b[0]**2*al*t/(H/2000)**2)
    q1, q2 = 1-thc*a[3], 1-thw*b[3]
    add('tekterim', dict(geo='Kısa silindir (çarpım)', D=Dd, H=H, k=k, al=al, Ti=Ti, Tinf=Tinf, h=h, t=t/60), {'main': Tinf+(Ti-Tinf)*thc*thw, 'Aktarılan ısı oranı, Q/Q_max': (q1+q2*(1-q1))*100}, 1e-6)
    s3 = [random.uniform(30, 120) for _ in range(3)]; th = 1; Q = 0
    for L in s3:
        r = ot('w', h*L/2000/k); x = r[1]*math.exp(-r[0]**2*al*t/(L/2000)**2); th *= x; Q = Q+(1-x*r[3])*(1-Q)
    add('tekterim', dict(geo='Dikdörtgen blok (çarpım)', a=s3[0], b=s3[1], c=s3[2], k=k, al=al, Ti=Ti, Tinf=Tinf, h=h, t=t/60), {'main': Tinf+(Ti-Tinf)*th, 'Aktarılan ısı oranı, Q/Q_max': Q*100}, 1e-6)

# ---- boru demeti: uygulama 2'deki çözülmüş örnek (sıralı, 16 sıra × 8 boru) → V_max 6,102 ; Re 3132 ; Nu 37,46 ; h 73,2 ; T_e 237,0 ; Q 115,43 kW ; ΔP 36,2 Pa
ex = dict(dz='Sıralı', D=21, ST=80, SL=80, NL=16, NT=8, Lb=1, V=4.5, Ti=300, Ts=80, rho=.6746, mu=2.76e-5, kf=.04104, cp=1033, Pr=.6946, Prs=.7154, rhoi=.6158, f=.18, chi=1)
add('borudemeti', ex, {'En büyük hız, V_max': 6.102, 'Reynolds sayısı, Re_D': 3132, 'Ortalama Nusselt sayısı, Nu_D': 37.46, 'Isı taşınım katsayısı, h': 73.2, 'Akışkan çıkış sıcaklığı, T_e': 237.0, 'main': 115.43, 'Basınç düşüşü, ΔP': 36.2}, 2e-3)
ZK = {'Sıralı': [(0, 100, .9, .4, .36), (100, 1000, .52, .5, .36), (1000, 2e5, .27, .63, .36), (2e5, 2e6, .033, .8, .4)],
      'Şaşırtmalı': [(0, 500, 1.04, .4, .36), (500, 1000, .71, .5, .36), (1000, 2e5, .35, .6, .36), (2e5, 2e6, .031, .8, .36)]}
for _ in range(16):
    dz = random.choice(['Sıralı', 'Şaşırtmalı']); Dm = random.uniform(10, 50); ST = Dm*random.uniform(1.3, 3); SL = Dm*random.uniform(1.2, 3); NL = random.choice([16, 20, 30]); NT = random.randint(4, 20)
    V = random.uniform(1, 15); rho = random.uniform(.5, 1.2); mu = random.uniform(1.6e-5, 3e-5); kf = random.uniform(.024, .045); cp = 1007; Pr = random.uniform(.69, .73); Prs = random.uniform(.69, .73); Ti = random.uniform(150, 400); Ts = random.uniform(20, 100)
    d, st, sl = Dm/1000, ST/1000, SL/1000
    if dz == 'Sıralı': Vm = st/(st-d)*V
    else:
        sd = math.hypot(sl, st/2); Vm = st/(2*(sd-d))*V if sd < (st+d)/2 else st/(st-d)*V
    Re = rho*Vm*d/mu; C, m, n = next((c, mm, nn) for lo, hi, c, mm, nn in ZK[dz] if lo <= Re < hi)
    Nu = C*Re**m*Pr**n*(Pr/Prs)**.25*((st/sl)**.2 if dz == 'Şaşırtmalı' and Re >= 1000 else 1)
    hh = Nu*kf/d; As = NL*NT*math.pi*d; md = rho*V*NT*st; Te = Ts-(Ts-Ti)*math.exp(-As*hh/(md*cp)); lm = ((Ts-Ti)-(Ts-Te))/math.log((Ts-Ti)/(Ts-Te))
    add('borudemeti', dict(dz=dz, D=Dm, ST=ST, SL=SL, NL=NL, NT=NT, Lb=1, V=V, Ti=Ti, Ts=Ts, rho=rho, mu=mu, kf=kf, cp=cp, Pr=Pr, Prs=Prs, rhoi=rho, f='', chi=''), {'main': abs(hh*As*lm)/1000, 'Akışkan çıkış sıcaklığı, T_e': Te}, 1e-9)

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
print({k: f'{p}/{n}' for k, (n, p) in by.items()}); print('TOOLS9 REF HATA', fails, '/', len(res))
