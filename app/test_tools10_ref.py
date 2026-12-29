"""tools10.js (tork-güç, hidrolik/pnömatik silindir, kılavuz, sac büküm/kesme, derin çekme, haddeleme, ekstrüzyon, tel çekme, Kienzle, tank) bağımsız referans testi."""
import json, math, random, subprocess, os, tempfile
D = os.path.dirname(os.path.abspath(__file__)); random.seed(10); pi = math.pi
cases, refs = [], {}
def add(tool, v, ref, tol=1e-6):
    i = len(cases); cases.append({"id": i, "tool": tool, "v": v}); refs[i] = (ref, tol, tool, v)
def quad(f, a, b, n=4000):
    h = (b-a)/n; return h/3*(f(a)+f(b)+4*sum(f(a+(2*k-1)*h) for k in range(1, n//2+1))+2*sum(f(a+2*k*h) for k in range(1, n//2)))
U = random.uniform
for _ in range(20):
    P, n, i, et = U(.2, 200), U(20, 3000), U(1, 60), U(50, 100); T = P*1000/(n*2*pi/60)
    out = {'Çıkış devri, n₂': n/i, 'Çıkış torku, T₂': T*i*et/100, 'Çıkış gücü, P₂': P*et/100, 'Metrik beygir (BG, PS)': P*1000/(75*9.80665), 'Mekanik beygir (hp)': P*1000/(550*.3048*.45359237*9.80665)}
    add('torkguc', dict(ar='Tork', P=P, n=n, i=i, et=et), dict(out, main=T)); add('torkguc', dict(ar='Güç', T=T, n=n, i=i, et=et), dict(out, main=P)); add('torkguc', dict(ar='Devir', T=T, P=P, i=i, et=et), dict(out, main=n))
for _ in range(20):
    Dd, p, Q, s, em, ep = U(20, 250), U(20, 300), U(2, 200), U(50, 2000), U(70, 100), U(60, 95); d = Dd*U(.3, .75)
    A1 = pi*(Dd/1000)**2/4; A2 = A1-pi*(d/1000)**2/4; q = Q/60000; pp = p*1e5
    add('hidrolik', dict(D=Dd, d=d, s=s, p=p, Q=Q, em=em, ep=ep), {'main': pp*A1*em/100/1000, 'Çekme kuvveti, F_ç': pp*A2*em/100/1000, 'İlerleme hızı, v_i': q/A1, 'Geri dönüş hızı, v_ç': q/A2, 'İlerleme süresi': s/1000*A1/q, 'Geri dönüş süresi': s/1000*A2/q, 'Geri dönüşte tanka dönen debi': Q*A1/A2, 'Hidrolik güç, P_h': pp*q/1000, 'Pompa motor gücü, P_m': pp*q/1000/(ep/100)})
for _ in range(20):
    Dd, p, s, kay, z, Fg = U(12, 200), U(2, 10), U(10, 800), U(0, 25), U(1, 60), U(50, 3000); d = Dd*U(.2, .5); A1 = pi*Dd**2/4; A2 = A1-pi*d**2/4; k = 1-kay/100; o = (p+1.01325)/1.01325
    F = p*1e5*A1*1e-6*k; V = s*(A1+A2)*1e-6*o
    add('pnomatik', dict(tp='Çift etkili', D=Dd, d=d, s=s, p=p, kay=kay, z=z, Fg=Fg), {'main': F, 'Çekme kuvveti, F_ç': p*.1*A2*k, 'Yük oranı, F_g/F_i': Fg/F*100, 'Bir çevrimde serbest hava': V, 'Hava tüketimi, Q (serbest hava)': V*z, '%70 yük oranı için en küçük D': math.sqrt(Fg/.7/(p*.1*k)*4/pi)})
    Fy = U(5, .3*F); V1 = s*A1*1e-6*o
    add('pnomatik', dict(tp='Tek etkili (yay geri dönüşlü)', D=Dd, d=d, s=s, p=p, kay=kay, z=z, Fg=Fg, Fy=Fy), {'main': F-Fy, 'Yayın geri çekme kuvveti': Fy*k, 'Hava tüketimi, Q (serbest hava)': V1*z, '%70 yük oranı için en küçük D': math.sqrt((Fg/.7+Fy)/(p*.1*k)*4/pi)})
# ISO metrik profil: H = P·√3/2
STD = {'M6': (6, 1, 5.0), 'M8': (8, 1.25, 6.8), 'M10': (10, 1.5, 8.5), 'M12': (12, 1.75, 10.2), 'M16': (16, 2, 14.0), 'M20': (20, 2.5, 17.5), 'M24': (24, 3, 21.0), 'M10×1,25': (10, 1.25, 8.8), 'M30': (30, 3.5, 26.5)}
AS = {'M6': 20.1, 'M8': 36.6, 'M10': 58.0, 'M12': 84.3, 'M16': 157, 'M20': 245, 'M24': 353, 'M30': 561}  # ISO 898-1 gerilme alanları
for ad, (d, P, dm) in STD.items():
    H = P*math.sqrt(3)/2; d2 = d-3*H/4; d3 = d2-H/2-0*H; d3 = d-2*(17/24)*H; As = pi/4*((d2+d3)/2)**2; Ld, V = U(d, 3*d), U(5, 25); n = 1000*V/(pi*d)
    add('kilavuz', dict(dis=ad, Ld=Ld, V=V), {'main': dm, 'Somun diş dibi çapı, D₁': d-2*5*H/8, 'Bölüm dairesi çapı, d₂': d2, 'Cıvata diş dibi çapı, d₃': d3, 'Gerilme alanı, A_s': As, 'Kör delikte delme derinliği': Ld+5*P, 'Kılavuz devri, n': n, 'Kılavuz ilerlemesi': n*P}, 1e-5)
    if ad in AS: add('kilavuz', dict(dis=ad), {'Gerilme alanı, A_s': AS[ad]}, 3e-3)
for _ in range(25):
    t = U(.5, 8); R = t*U(.3, 9); al = U(10, 150); a, b = U(8, 20)*t+R*4+20, U(8, 20)*t+R*4+20; L, Rm, V = U(100, 3000), U(200, 900), t*U(6, 12)
    k = 1 if R/t >= 5 else .65+.5*math.log10(R/t); K = k/2; th = math.radians(al)
    S = (R+t)*(math.tan(th/2) if al <= 90 else 1); yay = quad(lambda x: R+K*t, 0, th, 200); L0 = (a-S)+yay+(b-S)
    if a-S < 0 or b-S < 0: continue
    add('sacbukum', dict(t=t, R=R, al=al, a=a, b=b, km='R/t oranından', L=L, Rm=Rm, V=V), {'main': L0, 'Büküm payı (yay boyu), BA': yay, 'Büküm kısalması, BD': a+b-L0, 'K faktörü': K, 'Büküm kuvveti, F': (1+4*t/V)*Rm*L*t*t/V/1000})
for _ in range(15):
    Dd, t, Rm, ky, c, ks, gk = U(10, 200), U(.5, 8), U(150, 900), U(.6, .9), U(3, 12), U(5, 20), U(1.1, 1.6); F = pi*Dd*t*ky*Rm/1000
    add('sackesme', dict(sk='Daire', D=Dd, t=t, Rm=Rm, ky=ky, c=c, ks=ks, gk=gk), {'main': F, 'Sıyırma kuvveti, F_s': F*ks/100, 'Pres için kuvvet': F*gk, 'Kesme işi, W': .6*F*t, 'Kesme boşluğu (tek taraf), u': c*t/100})
    a, b = U(10, 200), U(10, 200); add('sackesme', dict(sk='Dikdörtgen', a=a, b=b, t=t, Rm=Rm, ky=ky, c=c, ks=ks, gk=gk), {'main': (2*a+2*b)*t*ky*Rm/1000})
for _ in range(25):  # taslak çapı: kap yüzeyi sayısal integralle
    d = U(30, 200); h = d*U(.2, 1.8); r = d*U(0, .25); r = min(r, h*.9); t, kp, Rm, Re, m1, m2, Rd = U(.5, 3), U(0, 8), U(250, 500), U(120, 240), U(.5, .6), U(.72, .85), U(3, 15); h1 = h+kp
    A = pi*(d/2-r)**2+quad(lambda x: 2*pi*(d/2-r+r*math.sin(x))*r, 0, pi/2, 400)+pi*d*(h1-r); D0 = math.sqrt(4*A/pi)
    x = D0*m1; n = 1
    while x > d*(1+1e-9): x *= m2; n += 1
    if n > 12: continue
    d1 = max(d, D0*m1); dh = d1+2.2*t+2*Rd
    add('derincekme', dict(d=d, h=h, r=r, t=t, kp=kp, Rm=Rm, Re=Re, m1=m1, m2=m2, Rd=Rd), {'main': D0, 'Toplam çekme oranı, β = D₀/d': D0/d, 'Kademe sayısı': n, 'İlk çekme çapı, d₁': d1, 'Çekme kuvveti (1. kademe), F_z': pi*d1*t*Rm*(D0/d1-.7)/1000, 'Baskı plakası kuvveti, F_b': max(0, .015*Re*pi*(D0**2-dh**2)/1000) if D0 > dh else 0})
for _ in range(20):
    t0 = U(1, 60); tf = t0*U(.6, .97); w, Dd, N, mu, K, n = U(100, 1500), U(150, 1000), U(5, 120), U(.05, .4), U(150, 900), U(.05, .5); e = math.log(t0/tf); Y = quad(lambda x: K*x**n if x > 0 else 0, 0, e, 20000)/e; L = math.sqrt(Dd/2*(t0-tf)); F = Y*w*L; om = 2*pi*N/60
    add('haddeleme', dict(t0=t0, tf=tf, w=w, D=Dd, N=N, mu=mu, ak='Pekleşme eğrisi (soğuk)', K=K, n=n), {'main': F/1000, 'En büyük ezme, d_max = μ²·R': mu*mu*Dd/2, 'Temas boyu, L': L, 'Bir merdanenin torku, T': F*L/2/1e6, 'İki merdane için güç, P': 2*(F*L/2/1000)*om/1000}, 3e-3)
for _ in range(20):
    D0, L0 = U(40, 200), U(60, 500); Df = D0*U(.12, .6); K, n, a, b, v = U(80, 600), U(0.05, .5), U(.6, 1), U(1.2, 1.6), U(1, 30); e = 2*math.log(D0/Df); Y = K*e**n/(1+n); ex = a+b*e; A0 = pi*D0**2/4
    for y in ('Direkt', 'Endirekt'):
        p = Y*(ex+(2*L0/D0 if y == 'Direkt' else 0)); add('ekstruzyon', dict(D0=D0, L0=L0, sk='Dolu daire', Df=Df, yn=y, K=K, n=n, ja=a, jb=b, v=v), {'main': p*A0/1000, 'Zımba basıncı, p': p, 'Güç, P': p*A0*v/1e6, 'Ekstrüzyon oranı, r_x = A₀/A_f': (D0/Df)**2})
    Af = A0*U(.03, .4); a1 = math.sqrt(Af*U(1, 12)); b1 = Af/a1; Cx = 2*(a1+b1); Cc = pi*math.sqrt(4*Af/pi); e = math.log(A0/Af); Kx = .98+.02*(Cx/Cc)**2.25
    add('ekstruzyon', dict(D0=D0, L0=L0, sk='Başka kesit (alan ve çevre)', Af=Af, Cx=Cx, yn='Endirekt', K=K, n=n, ja=a, jb=b, v=v), {'Kesit biçim faktörü, K_x': Kx, 'main': Kx*K*e**n/(1+n)*(a+b*e)*A0/1000})
for _ in range(20):
    D0 = U(.5, 20); Df = D0*U(.7, .97); al, mu, K, n, v = U(4, 20), U(.02, .15), U(100, 900), U(.05, .5), U(.2, 15); a = math.radians(al); e = math.log((D0/Df)**2); Lc = (D0-Df)/2/math.sin(a); fi = .88+.12*((D0+Df)/2)/Lc; s = K*e**n/(1+n)*(1+mu/math.tan(a))*fi*e; F = s*pi*Df**2/4
    add('telcekme', dict(D0=D0, Df=Df, v=v, al=al, mu=mu, K=K, n=n), {'main': F, 'Kesit azalması, r': (1-(Df/D0)**2)*100, 'Çekme gerilmesi, σ_d': s, 'Gerilme oranı, σ_d/Y_f': s/(K*e**n), 'Güç, P': F*v/1000})
KZ = {'C45 (ıslah çeliği)': (2220, .14), '42CrMo4': (2500, .26), 'S235–S275 (St 37, St 44)': (1780, .17), 'GJL-250 (lamel grafitli dökme demir)': (1160, .26)}
for _ in range(20):
    m = random.choice(list(KZ)); k1, mc = KZ[m]; Dd, ap, f, kr, Vc, kd, et = U(20, 300), U(.5, 8), U(.08, .8), U(30, 90), U(30, 500), U(1, 1.5), U(60, 95); h = f*math.sin(math.radians(kr)); b = ap/math.sin(math.radians(kr)); F = k1*b*h**(1-mc)*kd
    add('kesmekuvveti', dict(mz=m, D=Dd, ap=ap, f=f, kr=kr, Vc=Vc, kd=kd, et=et), {'main': F, 'Kesme gücü, P_c': F*Vc/60/1000, 'Motor gücü, P_m': F*Vc/60/1000/(et/100), 'İş milindeki tork, M_c': F*Dd/2000, 'Talaş kaldırma hızı, Q': ap*f*Vc})
for _ in range(15):  # tank: hacim, kesit genişliğinin sayısal integrali
    Dd, L, h0, rho, Q = U(500, 3000), U(500, 8000), U(.05, 1), U(700, 1300), U(20, 500); h = h0*Dd; R = Dd/2
    f = lambda th: (1-math.cos(th))*R  # y = R(1 − cos θ) dönüşümü
    thm = math.acos(max(-1, min(1, 1-h/R))); V = quad(lambda x: 2*(R*math.sin(x))*(R*math.sin(x)), 0, thm, 2000)*L/1e6; Vt = pi*R*R*L/1e6
    add('tankhacim', dict(tp='Yatay silindir', D=Dd, L=L, h=h, rho=rho, Q=Q), {'main': V, 'Tankın tam hacmi, V_t': Vt, 'Doluluk': V/Vt*100, 'Sıvı kütlesi, m': V*rho/1000, 'Kalanı doldurma süresi': (Vt-V)/Q}, 1e-6)
    Vk = quad(lambda y: pi*(2*R*y-y*y), 0, h, 400)/1e6; add('tankhacim', dict(tp='Küre', D=Dd, h=h, rho=rho, Q=Q), {'main': Vk, 'Tankın tam hacmi, V_t': 4/3*pi*R**3/1e6})
    a, b, H = U(300, 3000), U(300, 3000), U(500, 3000); add('tankhacim', dict(tp='Dikdörtgen prizma', a=a, b=b, H=H, h=h0*H, rho=rho, Q=Q), {'main': a*b*h0*H/1e6, 'Doluluk': h0*100}); add('tankhacim', dict(tp='Dik silindir', D=Dd, H=H, h=h0*H, rho=rho, Q=Q), {'main': pi*R*R*h0*H/1e6})
js = """const fs=require('fs');const D=%s;const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
const J=f=>JSON.parse(fs.readFileSync(D+f));const STEAM=J('steam.json'),IF97=J('if97.json'),R134=J('r134a.json');
eval(['lib.js','neden.js',...['',2,3,4,5,6,7,8,9,10].map(n=>'tools'+n+'.js')].map(f=>fs.readFileSync(D+f,'utf8')).join('\\n')+`
const C=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));console.log(JSON.stringify(C.map(c=>{const t=TOOLS.find(t=>t.id===c.tool);const v=Object.assign(Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d])),c.v);const r=t.calc(v);return r.err?{err:r.err}:{main:r.main[1],k:Object.fromEntries(r.kpis.map(k=>[k[0],k[1]]))}})))`);""" % json.dumps(D+'/')
with tempfile.TemporaryDirectory() as td:
    open(td+'/c.json', 'w').write(json.dumps(cases)); open(td+'/r.js', 'w').write(js)
    out = json.loads(subprocess.run(['node', td+'/r.js', td+'/c.json'], capture_output=True, text=True, check=True).stdout)
n = bad = 0
for i, o in enumerate(out):
    ref, tol, tool, v = refs[i]
    if 'err' in o: bad += 1; print('HATA', tool, v, o['err']); continue
    for k, x in ref.items():
        y = o['main'] if k == 'main' else o['k'].get(k); n += 1
        if y is None or abs(y-x) > tol*max(1e-9, abs(x))+1e-9: bad += 1; print('HATA', tool, k, 'beklenen', x, 'gelen', y, v)
print(len(cases), 'durum,', n, 'karşılaştırma,', bad, 'hata'); raise SystemExit(1 if bad else 0)
