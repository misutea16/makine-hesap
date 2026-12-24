# Örneği olmayan araçların çözümlü örnekleri (ornek5.js) için bağımsız referans testi.
# Her örneğin cevabı, sitedeki hesap motorundan bağımsız olarak burada yeniden hesaplanır.
# Çalıştır: python3 test_ornek5_ref.py
import json, math, os, subprocess, tempfile
import numpy as np
from scipy import stats, integrate, optimize, signal
from CoolProp.CoolProp import PropsSI

D = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs');const D=process.argv[2]+'/';
const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));
const document={querySelectorAll:()=>[]};const localStorage={getItem:()=>null,setItem(){}};
eval(['lib.js','tools.js','tools2.js','tools3.js','tools4.js','tools5.js','tools6.js','tools7.js','tools8.js','tools9.js','tables.js'].map(f=>fs.readFileSync(D+f,'utf8')).join('\n')+'\nconst EX={};\n'+fs.readFileSync(D+'ornek2.js','utf8')+'\n'+fs.readFileSync(D+'ornek3.js','utf8')+'\n'+fs.readFileSync(D+'ornek4.js','utf8')+'\nconst ONCE=Object.fromEntries(Object.entries(EX).map(([k,a])=>[k,a.length]));\n'+fs.readFileSync(D+'ornek5.js','utf8')+`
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
def arr(s):
    return np.array([[float(x.replace(',', '.')) for x in row.split()] for row in s.split(';') if row.strip()])
from scipy.special import j0, j1
from scipy.optimize import brentq

def air(T):  # CoolProp, 1 atm
    Tk = T + 273.15
    rho = PropsSI('D', 'T', Tk, 'P', 101325, 'Air'); mu = PropsSI('V', 'T', Tk, 'P', 101325, 'Air')
    return dict(rho=rho, mu=mu, nu=mu/rho, k=PropsSI('L', 'T', Tk, 'P', 101325, 'Air'), cp=PropsSI('C', 'T', Tk, 'P', 101325, 'Air'), Pr=PropsSI('Prandtl', 'T', Tk, 'P', 101325, 'Air'))
def water(T):
    Tk = T + 273.15
    rho = PropsSI('D', 'T', Tk, 'P', 101325, 'Water'); mu = PropsSI('V', 'T', Tk, 'P', 101325, 'Water')
    return dict(rho=rho, mu=mu, nu=mu/rho, k=PropsSI('L', 'T', Tk, 'P', 101325, 'Water'), cp=PropsSI('C', 'T', Tk, 'P', 101325, 'Water'), Pr=PropsSI('Prandtl', 'T', Tk, 'P', 101325, 'Water'))
sb = 5.670374419e-8
def W(P=None, T=None, x=None, s=None, h=None, fl='Water'):  # P kPa, T °C → kJ/kg birimleri
    if x is not None and P is not None: a = ('P', P*1e3, 'Q', x)
    elif x is not None: a = ('T', T+273.15, 'Q', x)
    elif s is not None: a = ('P', P*1e3, 'S', s*1e3)
    elif h is not None: a = ('P', P*1e3, 'H', h*1e3)
    else: a = ('P', P*1e3, 'T', T+273.15)
    g = lambda k: PropsSI(k, *a, fl)
    return dict(h=g('H')/1e3, s=g('S')/1e3, u=g('U')/1e3, v=1/g('D'), T=g('T')-273.15, x=g('Q'))

for r in R:
    v, tag, M = r['v'], r['id'] + ' / ' + r['t'], r['main'][1]
    i = r['id']; g = g0
    if i == 'kapak':
        def side(rho, h): m = min(h, v['H']); F = rho*g*v['b']*m*m/2; return F, m/3, F*m/3  # üçgen basınç dağılımı, menteşe tabanda
        F1, y1, M1 = side(v['r1'], v['h1']); F2, y2, M2 = side(v['r2'], v['h2'])
        near(K(r, 'Sol kuvvet, F₁'), F1/1e3, m=tag); near(K(r, 'F₁ etki noktası (tabandan)'), y1, m=tag); near(K(r, 'Sol moment, M₁'), M1/1e3, m=tag)
        near(K(r, 'Sağ kuvvet, F₂'), F2/1e3, m=tag); near(K(r, 'F₂ etki noktası (tabandan)'), y2, m=tag); near(K(r, 'Sağ moment, M₂'), M2/1e3, m=tag); near(M, (M1-M2)/1e3, m=tag)
    elif i == 'dirsek':
        A1, A2 = math.pi*(v['D1']/100)**2/4, math.pi*(v['D2']/100)**2/4; V1, V2 = v['md']/(v['rho']*A1), v['md']/(v['rho']*A2); th = math.radians(v['th'])
        P2 = v['P2']*1e3; P1 = P2 + v['rho']*(V2**2-V1**2)/2 + v['rho']*g*v['dz']
        # x: F_Rx + P1A1 − P2A2cosθ = βṁ(V2cosθ − V1) ; z: F_Rz − W − P2A2 sinθ = βṁV2 sinθ
        Fx = v['bt']*v['md']*(V2*math.cos(th)-V1) - P1*A1 + P2*A2*math.cos(th); Fz = v['bt']*v['md']*V2*math.sin(th) + P2*A2*math.sin(th) + v['Wt']
        near(K(r, 'Giriş hızı, V₁'), V1, m=tag); near(K(r, 'Çıkış hızı, V₂'), V2, m=tag); near(K(r, 'Giriş gösterge basıncı, P₁'), P1/1e3, m=tag)
        near(K(r, 'Yatay bileşen, F_Rx'), Fx, m=tag); near(K(r, 'Düşey bileşen, F_Rz'), Fz, m=tag); near(M, math.hypot(Fx, Fz), m=tag)
    elif i == 'akim':
        x, y = v['x0'], v['y0']; u, w = 3*x*x-3*y*y, -6*x*y; ux, uy, wx, wy = 6*x, -6*y, -6*y, -6*x
        ax, ay = u*ux+w*uy, u*wx+w*wy
        near(K(r, 'Hız bileşeni, u'), u, m=tag); near(K(r, 'Hız bileşeni, v'), w, m=tag); near(M, math.hypot(u, w), m=tag)
        ok(abs(K(r, 'Süreklilik, ∂u/∂x + ∂v/∂y')) < 1e-6 and ux+wy == 0, tag + ': süreklilik'); ok(wx-uy == 0, tag + ': dönümsüz olmalı')
        near(K(r, 'İvme, a_x'), ax, 1e-6, m=tag); near(K(r, 'İvme, a_y'), ay, 1e-6, m=tag)
        near(K(r, 'Basınç gradyanı, ∂P/∂x'), -v['rho']*ax, 1e-6, m=tag); near(K(r, 'Basınç gradyanı, ∂P/∂y'), -v['rho']*ay, 1e-6, m=tag)  # Euler, yatay düzlem
    elif i == 'manometre':
        dp = (v['rm']-v['rf'])*g*v['Le']/1000*math.sin(math.radians(v['th']))
        near(K(r, 'Basınç farkı'), dp, m=tag); near(M, dp/1e3, m=tag); near(K(r, 'Su sütunu eşdeğeri'), dp/(1000*g)*1000, m=tag)
    elif i == 'venturi':
        b = v['d']/v['D']; A2 = math.pi*(v['d']/1000)**2/4; dp = v['dp']*1e3; Q = 0.61*A2*math.sqrt(2*dp/(v['rho']*(1-b**4)))
        near(M, Q*3600, m=tag); near(K(r, 'Debi'), Q*1e3, m=tag); near(K(r, 'Boru hızı, V₁'), Q/(math.pi*(v['D']/1000)**2/4), m=tag)
        near(K(r, 'Boğaz hızı, V₂'), Q/A2, m=tag); near(K(r, 'β = d/D'), b, m=tag); near(K(r, 'Tahmini kalıcı basınç kaybı'), (1-b**1.9)*dp/1e3, m=tag)  # ISO 5167-2 orifis
    elif i == 'surukleme':
        p = air(v['T']); D = v['D']/1000; Re = v['V']*D/p['nu']; Cd = 1+10/Re**(2/3)  # White (1991) silindir korelasyonu
        F = Cd*0.5*p['rho']*v['V']**2*D*v['L']
        near(K(r, 'Reynolds sayısı'), Re, 0.01, m=tag); near(K(r, 'Sürüklenme katsayısı, C_d'), Cd, 0.005, m=tag); near(K(r, 'İzdüşüm alanı'), D*v['L'], m=tag)
        near(M, F, 0.01, m=tag); near(K(r, 'Gereken güç, F_D·V'), F*v['V'], 0.01, m=tag); ok(1e3 < Re < 2e5, tag + ': korelasyon aralığı')
    elif i == 'sikistirilabilir':
        k = v['k']; AA = lambda Ma: 1/Ma*((2/(k+1))*(1+(k-1)/2*Ma*Ma))**((k+1)/(2*(k-1)))
        Ma = brentq(lambda m_: AA(m_)-v['AA'], 1.0001, 10); TT = 1/(1+(k-1)/2*Ma*Ma); PP = TT**(k/(k-1)); T = v['T0']*TT
        M2 = math.sqrt((Ma*Ma+2/(k-1))/(2*k/(k-1)*Ma*Ma-1)); P21 = 1+2*k/(k+1)*(Ma*Ma-1); T21 = (2+(k-1)*Ma*Ma)/((k+1)*Ma*Ma)*P21
        P0r = P21*(1/(1+(k-1)/2*Ma*Ma))**(k/(k-1))*(1+(k-1)/2*M2*M2)**(k/(k-1))
        near(M, Ma, 1e-5, m=tag); near(K(r, 'T/T₀'), TT, 1e-5, m=tag); near(K(r, 'P/P₀'), PP, 1e-5, m=tag); near(K(r, 'Statik sıcaklık, T'), T, 1e-5, m=tag)
        near(K(r, 'Statik basınç, P'), v['P0']*PP, 1e-5, m=tag); near(K(r, 'Akış hızı, V'), Ma*math.sqrt(k*v['R']*T), 1e-5, m=tag)
        near(K(r, 'Şok sonrası Mach, M₂'), M2, 1e-5, m=tag); near(K(r, 'P₀₂/P₀₁ (durma basıncı kaybı)'), P0r, 1e-5, m=tag)
    elif i == 'acikkanal':
        b, z, n_, S0, Q = v['b'], v['z'], v['n'], v['S0'], v['Q']
        A = lambda y: (b+z*y)*y; P = lambda y: b+2*y*math.sqrt(1+z*z); T = lambda y: b+2*z*y
        y = brentq(lambda y: A(y)*(A(y)/P(y))**(2/3)*math.sqrt(S0)/n_-Q, 1e-3, 20); V = Q/A(y)
        yc = brentq(lambda y: Q*Q*T(y)/(g*A(y)**3)-1, 1e-3, 20)
        near(M, y, 1e-4, m=tag); near(K(r, 'Ortalama hız, V'), V, 1e-4, m=tag); near(K(r, 'Froude sayısı, Fr'), V/math.sqrt(g*A(y)/T(y)), 1e-4, m=tag)
        near(K(r, 'Hidrolik yarıçap, R_h'), A(y)/P(y), 1e-4, m=tag); near(K(r, 'Kritik derinlik, y_c'), yc, 1e-4, m=tag); near(K(r, 'Özgül enerji, E'), y+V*V/(2*g), 1e-4, m=tag)
        ok(y > yc, tag + ': nehir rejiminde y_n > y_c olmalı')
    elif i == 'sinirtabaka':
        p = water(v['T']); ReL = v['U']*v['L']/p['nu']; Rex = v['U']*v['x']/p['nu']; Cf = 0.074/ReL**0.2-1742/ReL
        near(K(r, 'Re_L'), ReL, 0.01, m=tag); near(K(r, 'Re_x'), Rex, 0.01, m=tag); near(K(r, 'Ortalama sürtünme katsayısı, C_f'), Cf, 0.005, m=tag)
        near(K(r, 'Geçiş konumu, x_kr'), 5e5*p['nu']/v['U'], 0.01, m=tag); ok(Rex > 5e5, tag + ': x türbülanslı bölgede olmalı')
        near(K(r, 'x = 1 m’de δ'), 0.38*v['x']/Rex**0.2*1000, 0.005, m=tag)
        near(M, Cf*0.5*p['rho']*v['U']**2*v['L']*v['w']*v['ys'], 0.01, m=tag)
    elif i == 'isiuretim':
        r0, x = v['L']/1000, v['x']/1000; Ts = v['Ti']+v['g']*r0/(2*v['h']); T = lambda rr: Ts+v['g']*(r0*r0-rr*rr)/(4*v['k'])
        near(K(r, 'Yüzey sıcaklığı, T_s'), Ts, m=tag); near(M, T(0), m=tag); near(K(r, 'Sıcaklık (x = 1 mm)'), T(x), m=tag)
        near(K(r, 'Yüzey ısı akısı, q″_s'), v['g']*r0/2, m=tag); near(K(r, 'Sıcaklık farkı, T_max − T_s'), T(0)-Ts, m=tag)
        ok(abs(v['g']*math.pi*r0*r0 - 2*math.pi*r0*v['h']*(Ts-v['Ti'])) < 1e-6, tag + ': enerji dengesi')
    elif i == 'toplu':
        D = v['D']/1000; Lc = (math.pi*D*D/4)/(math.pi*D); Bi = v['h']*Lc/v['k']; tau = v['rho']*v['cp']*Lc/v['h']
        T = v['Tinf']+(v['Ti']-v['Tinf'])*math.exp(-v['t']/tau); th = -tau*math.log((v['Th']-v['Tinf'])/(v['Ti']-v['Tinf']))
        near(K(r, 'Biot sayısı'), Bi, m=tag); ok(Bi < 0.1, tag + ': toplu kapasite geçerli olmalı'); near(K(r, 'Zaman sabiti, τ = 1/b'), tau, m=tag)
        near(M, T, m=tag); near(K(r, 'Hedefe ulaşma süresi'), th, m=tag); near(K(r, '600 s’de aktarılan ısı'), v['rho']*math.pi*D*D/4*v['cp']*(v['Ti']-T)/1e3, m=tag)
    elif i == 'isinim':
        T1, T2 = v['T1']+273.15, v['T2']+273.15; q = sb*(T1**4-T2**4)/(1/v['e1']+1/v['e2']-1); qs = sb*(T1**4-T2**4)/(1/v['e1']+1/v['e2']-1+v['N']*(2/v['e3']-1))
        near(M, q*v['A1'], 1e-3, m=tag); near(K(r, 'Isı akısı'), q, 1e-3, m=tag); near(K(r, 'Eşdeğer ışınım katsayısı, h_ışınım'), q/(T1-T2), 1e-3, m=tag)
        near(K(r, '2 kalkanla ısı akışı (paralel levha)'), qs*v['A1'], 1e-3, m=tag); near(K(r, 'Kalkanla azalma'), (1-qs/q)*100, 1e-4, m=tag)
    elif i == 'tasinim':
        p = air((v['Ts']+v['Tf'])/2); Re = v['V']*v['L']/p['nu']; Nu = (0.037*Re**0.8-871)*p['Pr']**(1/3); h_ = Nu*p['k']/v['L']
        ok(Re > 5e5, tag + ': karışık sınır tabaka beklenir'); near(K(r, 'Reynolds sayısı'), Re, 0.015, m=tag); near(K(r, 'Prandtl sayısı'), p['Pr'], 0.035, m=tag)  # ders tablosu (Pr ≈ 0,7255) ile CoolProp (≈ 0,705) arasında %3 fark var
        near(K(r, 'Nusselt sayısı'), Nu, 0.03, m=tag); near(M, h_, 0.03, m=tag); near(K(r, 'Isı transferi, Q̇'), h_*v['L']*v['W']*(v['Ts']-v['Tf']), 0.03, m=tag)
    elif i == 'borutasinim':
        D = v['D']/1000; As = math.pi*D*v['L']; Q = v['qs']*As; cp = water(25)['cp']; Te = v['Ti']+Q/(v['m']*cp); p = water((v['Ti']+Te)/2)
        Re = 4*v['m']/(math.pi*D*p['mu']); f = (0.790*math.log(Re)-1.64)**-2; Nu = (f/8)*(Re-1000)*p['Pr']/(1+12.7*math.sqrt(f/8)*(p['Pr']**(2/3)-1)); h_ = Nu*p['k']/D
        near(K(r, 'Isı transferi, Q̇'), Q, 1e-9, m=tag); near(M, Te, 0.002, m=tag); near(K(r, 'Reynolds sayısı, Re'), Re, 0.02, m=tag)
        near(K(r, 'Isı taşınım katsayısı, h'), h_, 0.03, m=tag); near(K(r, 'Çıkışta yüzey sıcaklığı'), Te+v['qs']/h_, 0.01, m=tag)
    elif i == 'dogaltasinim':
        Tf = (v['Ts']+v['Tinf'])/2; p = air(Tf); D = v['L']; Ra = g*(1/(Tf+273.15))*(v['Ts']-v['Tinf'])*D**3/p['nu']**2*p['Pr']
        Nu = (0.6+0.387*Ra**(1/6)/(1+(0.559/p['Pr'])**(9/16))**(8/27))**2; h_ = Nu*p['k']/D; A = math.pi*D*v['w']   # Churchill–Chu
        Qr = v['eps']*sb*A*((v['Ts']+273.15)**4-(v['Tinf']+273.15)**4)
        near(K(r, 'Rayleigh sayısı, Ra'), Ra, 0.03, m=tag); near(K(r, 'Nusselt sayısı, Nu'), Nu, 0.015, m=tag); near(K(r, 'Isı taşınım katsayısı, h'), h_, 0.02, m=tag)
        near(M, h_*A*(v['Ts']-v['Tinf']), 0.02, m=tag); near(K(r, 'Işınımla kayıp, Q̇_ış'), Qr, 1e-3, m=tag); near(K(r, 'Toplam kayıp'), Qr+h_*A*(v['Ts']-v['Tinf']), 0.01, m=tag)
    elif i == 'tekterim':
        r0 = v['D']/2000; Bi = v['h']*r0/v['k']; Fo = v['al']*v['t']*60/r0**2
        l = brentq(lambda x: x*j1(x)/j0(x)-Bi, 1e-9, 2.404825557695773-1e-9); A1 = 2*j1(l)/(l*(j0(l)**2+j1(l)**2)); th0 = A1*math.exp(-l*l*Fo)
        ok(Fo > 0.2, tag + ': tek terim için τ > 0,2 olmalı'); near(K(r, 'Biot sayısı, Bi'), Bi, m=tag); near(K(r, 'Fourier sayısı, τ'), Fo, m=tag)
        near(K(r, 'λ₁'), l, 1e-5, m=tag); near(K(r, 'A₁'), A1, 1e-5, m=tag); near(K(r, 'Merkez boyutsuz sıcaklık, θ₀'), th0, 1e-5, m=tag)
        near(M, v['Tinf']+(v['Ti']-v['Tinf'])*th0, 1e-5, m=tag); near(K(r, 'Yüzey sıcaklığı, T_s'), v['Tinf']+(v['Ti']-v['Tinf'])*th0*j0(l), 1e-5, m=tag)
    elif i == 'borudemeti':
        d, st, sl = v['D']/1000, v['ST']/1000, v['SL']/1000; sd = math.hypot(sl, st/2)
        Vm = st/(2*(sd-d))*v['V'] if sd < (st+d)/2 else st/(st-d)*v['V']; Re = v['rho']*Vm*d/v['mu']
        ok(1e3 <= Re < 2e5 and v['NL'] >= 16, tag + ': Zukauskas aralığı'); Nu = 0.35*(st/sl)**0.2*Re**0.6*v['Pr']**0.36*(v['Pr']/v['Prs'])**0.25  # şaşırtmalı, 10³–2·10⁵
        h_ = Nu*v['kf']/d; As = v['NL']*v['NT']*math.pi*d*v['Lb']; md = v['rhoi']*v['V']*v['NT']*st*v['Lb']
        Te = v['Ts']-(v['Ts']-v['Ti'])*math.exp(-As*h_/(md*v['cp']))
        near(K(r, 'En büyük hız, V_max'), Vm, m=tag); near(K(r, 'Reynolds sayısı, Re_D'), Re, m=tag); near(K(r, 'Isı taşınım katsayısı, h'), h_, m=tag)
        near(K(r, 'Kütlesel debi, ṁ'), md, m=tag); near(K(r, 'Akışkan çıkış sıcaklığı, T_e'), Te, m=tag); near(M, md*v['cp']*(Te-v['Ti'])/1e3, m=tag)
    elif i == 'sogutma':
        f = 'R134a'; Te_ = PropsSI('T', 'P', v['Pe']*1e3, 'Q', 1, f)-273.15; Tc_ = PropsSI('T', 'P', v['Pc']*1e3, 'Q', 0, f)-273.15
        s1 = W(P=v['Pe'], T=Te_+v['sh'], fl=f); s2s = W(P=v['Pc'], s=s1['s'], fl=f); h2 = s1['h']+(s2s['h']-s1['h'])/v['ek']; s2 = W(P=v['Pc'], h=h2, fl=f)
        h3 = W(T=Tc_-v['sc'], x=0, fl=f)['h']; s4 = W(P=v['Pe'], h=h3, fl=f); qL = s1['h']-h3; w = h2-s1['h']; md = v['QL']/qL
        TL, T0 = v['TL']+273.15, v['T0']+273.15
        near(K(r, 'Kütlesel debi, ṁ'), md, 0.01, m=tag); near(K(r, 'Kompresör gücü, Ẇ_k'), md*w, 0.015, m=tag); near(M, qL/w, 0.015, m=tag)
        near(K(r, 'Kondenserde atılan ısı, Q̇_H'), md*(h2-h3), 0.01, m=tag); near(K(r, 'Kompresör çıkış sıcaklığı, T₂'), s2['T'], 0.01, m=tag)
        near(K(r, 'Kısılma sonrası kuruluk, x₄'), s4['x'], 0.02, m=tag); near(K(r, 'İkinci yasa verimi, η_II'), v['QL']*(T0/TL-1)/(md*w)*100, 0.015, m=tag)
    elif i == 'rankine':
        f = 'Water'; s1 = W(P=v['Pl'], x=0); wp = s1['v']*(v['Ph']-v['Pl'])/v['etp']; h2 = s1['h']+wp
        s3 = W(P=v['Ph'], T=v['T3']); h4 = s3['h']-v['ett']*(s3['h']-W(P=v['Prh'], s=s3['s'])['h'])
        s5 = W(P=v['Prh'], T=v['Trh']); h6 = s5['h']-v['ett']*(s5['h']-W(P=v['Pl'], s=s5['s'])['h'])
        wt = (s3['h']-h4)+(s5['h']-h6); qin = (s3['h']-h2)+(s5['h']-h4); wn = wt-wp
        near(K(r, 'Net iş, w_net'), wn, 0.005, m=tag); near(K(r, 'Verilen ısı, q_giren'), qin, 0.005, m=tag); near(M, wn/qin*100, 0.005, m=tag)
        near(K(r, 'Türbin çıkış kuruluğu'), W(P=v['Pl'], h=h6)['x'], 0.005, m=tag); near(K(r, 'Buhar debisi'), v['Wt']*1e3/wn, 0.005, m=tag)
        near(K(r, 'Geri iş oranı'), wp/wt, 0.01, m=tag)
    elif i == 'politropik':
        R_, cp, cv = 0.1889, 0.8460, 0.6570  # CO₂, Çengel Tablo A-2a (300 K)
        T1 = v['T1']+273.15; n_ = v['n']; T2 = T1*(v['P2']/v['P1'])**((n_-1)/n_); Wb = v['m']*R_*(T2-T1)/(1-n_); dU = v['m']*cv*(T2-T1)
        near(K(r, 'Son sıcaklık, T₂'), T2-273.15, m=tag); near(K(r, 'Hacim oranı, V₂/V₁'), (T2/T1)*(v['P1']/v['P2']), m=tag); near(M, Wb, m=tag)
        near(K(r, 'İç enerji değişimi, ΔU'), dU, m=tag); near(K(r, 'Isı, Q'), dU+Wb, m=tag)
        near(K(r, 'Entropi değişimi, ΔS'), v['m']*(cp*math.log(T2/T1)-R_*math.log(v['P2']/v['P1'])), m=tag)
    elif i == 'akisli':
        R_, cp, cv = 0.287, 1.005, 0.718; k = cp/cv; T1 = v['T1']+273.15; T2s = T1*(v['P2']/v['P1'])**((k-1)/k); T2 = T1-v['eta']/100*(T1-T2s)
        near(K(r, 'İzentropik çıkış sıcaklığı, T₂s'), T2s-273.15, m=tag); near(K(r, 'Gerçek çıkış sıcaklığı, T₂'), T2-273.15, m=tag)
        near(M, cp*(T1-T2), m=tag); near(K(r, 'İzentropik iş'), cp*(T1-T2s), m=tag); near(K(r, 'Güç'), v['m']*cp*(T1-T2), m=tag)
        near(K(r, 'Entropi üretimi'), v['m']*(cp*math.log(T2/T1)-R_*math.log(v['P2']/v['P1'])), m=tag)
    elif i == 'kapalisis':
        a = W(P=v['P1'], x=v['x1']); b_ = W(P=v['P2'], T=v['T2']); m_ = v['m']
        Wb = v['P1']*m_*(b_['v']-a['v']); dU = m_*(b_['u']-a['u']); Q = dU+Wb; dS = m_*(b_['s']-a['s'])
        near(K(r, 'Sınır işi, W_b'), Wb, 0.003, m=tag); near(K(r, 'İç enerji değişimi, ΔU'), dU, 0.003, m=tag); near(M, Q, 0.003, m=tag)
        near(K(r, 'Entropi değişimi, ΔS_sis'), dS, 0.003, m=tag); near(K(r, 'Toplam entropi üretimi, S_üret'), dS-Q/(v['Tr']+273.15), 0.01, m=tag)
    elif i == 'bilesik':
        d = v['Do']; A = math.pi*d*d/4; I = math.pi*d**4/64; J = math.pi*d**4/32
        s = v['N']/A + v['M']*1e3*(d/2)/I; t = v['T']*1e3*(d/2)/J  # en dış lifte kesme kuvvetinin kayma gerilmesi sıfır
        c, R0 = s/2, math.hypot(s/2, t); vm = math.sqrt(s*s+3*t*t)
        near(K(r, 'Normal gerilme, σ'), s, m=tag); near(K(r, 'Kayma gerilmesi, τ'), t, m=tag); near(K(r, 'Asal gerilme, σ₁'), c+R0, m=tag); near(K(r, 'Asal gerilme, σ₂'), c-R0, m=tag)
        near(K(r, 'Tresca eşdeğer gerilmesi'), 2*R0, m=tag); near(M, vm, m=tag); near(K(r, 'Güvenlik (von Mises)'), v['Sy']/vm, m=tag)
    elif i == 'burulma':
        D, d = v['D'], v['d']; J = math.pi*(D**4-d**4)/32; T = v['T']*1e3; tau = T*D/2/J; phi = T*v['L']/(v['G']*1e3*J)
        c = d/D; Dreq = (16*T/(math.pi*v['ta']*(1-c**4)))**(1/3)
        near(K(r, 'Polar atalet momenti, J'), J, m=tag); near(M, tau, m=tag); near(K(r, 'İç yüzeyde kayma gerilmesi'), T*d/2/J, m=tag)
        near(K(r, 'Toplam burulma açısı'), math.degrees(phi), m=tag); near(K(r, 'Gerekli dış çap (aynı d/D oranıyla)'), Dreq, m=tag)
        ok(abs(T*Dreq/2/(math.pi*(Dreq**4-(c*Dreq)**4)/32)-v['ta']) < 1e-6, tag + ': boyutlandırma τ_em’i vermeli')
    elif i == 'isilgerilme':
        E, al = 117e3, 17e-6  # bakır
        free = al*v['dT']*v['L']; net = max(0, free-v['gap']); s = -E*net/v['L']
        near(K(r, 'Serbest uzama, αΔTL'), free, m=tag); near(K(r, 'Engellenen uzama'), net, m=tag); near(M, s, m=tag)
        near(K(r, 'Eksenel kuvvet'), s*v['A']/1e3, m=tag); near(K(r, 'Boşluğun kapandığı sıcaklık artışı'), v['gap']/(al*v['L']), m=tag); near(K(r, 'Akmaya karşı emniyet'), v['Sy']/abs(s), m=tag)
    elif i == 'eksenel':
        S = arr(v['seg']); P = arr(v['P']).ravel()*1e3; fl = S[:, 0]/(S[:, 2]*1e3*S[:, 1])
        N0 = np.array([P[j:].sum() for j in range(len(S))]); free = (N0*fl).sum()
        Rr = (free-v['gap'])/fl.sum() if free > v['gap'] else 0.0; N = N0-Rr; sg = N/S[:, 1]; j = int(v['ps'])-1; th = math.radians(v['th'])
        near(K(r, 'Sağ mesnet tepkisi, R'), Rr/1e3, m=tag); near(K(r, 'En büyük |σ|'), abs(sg).max(), m=tag)
        near(K(r, 'Eğik kesitte σ_θ (parça 3)'), sg[j]*math.cos(th)**2, m=tag); near(K(r, 'Eğik kesitte τ_θ (parça 3)'), sg[j]*math.sin(th)*math.cos(th), m=tag)
        near(M, (N*fl).sum(), m=tag); near(M, v['gap'], m=tag)  # boşluk kapandığında toplam uzama boşluğa eşit
    elif i == 'pimbag':
        P = v['P']*1e3; d = v['d']
        near(M, P/(math.pi*d*d/4), m=tag); near(K(r, 'Net kesitte en büyük normal gerilme'), P/((v['b']-d)*v['t']), m=tag)
        near(K(r, 'Yatak (ezilme) gerilmesi'), P/(d*v['t']), m=tag); near(K(r, 'Tam kesitte normal gerilme'), P/(v['b']*v['t']), m=tag)
    elif i == 'kaynakek':
        a = math.radians(v['al']); Fn, Ft = v['F']*math.cos(a), v['F']*math.sin(a); Mb = Ft*v['L']; B, H = v['b']+2*v['a'], v['h']+2*v['a']
        A = B*H-v['b']*v['h']; I = (B*H**3-v['b']*v['h']**3)/12; Wk = I/(H/2); sp = Fn/A+Mb/Wk; tp = Ft/(2*v['a']*v['h']); sv = math.hypot(sp, tp)
        near(K(r, 'Eğilme momenti, M'), Mb/1e3, m=tag); near(K(r, 'Kaynak alanı, A_k'), A, m=tag); near(K(r, 'Kaynak mukavemet momenti, W_k'), Wk, m=tag)
        near(K(r, 'Toplam normal gerilme, σ⊥'), sp, m=tag); near(K(r, 'Kayma gerilmesi, τ∥'), tp, m=tag); near(M, sv, m=tag); near(K(r, 'Emniyet oranı, σ_em/σ_v'), 1.0*v['Re']/v['S']/sv, m=tag)
    elif i == 'kayis':
        d1, d2, C = v['d1'], v['d2'], v['C']; ph = math.asin((d2-d1)/(2*C)); t1 = math.pi-2*ph; L = 2*C*math.cos(ph)+math.pi*(d1+d2)/2+(d2-d1)*ph
        V = math.pi*d1/1000*v['n1']/60; Fu = v['P']*v['cs']*1e3/V; Fc = v['q']*V*V; e = math.exp(v['mu']*t1); T2 = Fu/(e-1)+Fc; T1 = T2+Fu
        a_, b_ = T1-Fc, T2-Fc
        near(K(r, 'Küçük kasnakta sarılma açısı'), math.degrees(t1), m=tag); near(K(r, 'Kayış boyu'), L, m=tag); near(K(r, 'Kayış hızı'), V, m=tag)
        near(K(r, 'Çevresel kuvvet, F_u'), Fu, m=tag); near(K(r, 'Gevşek kol, T₂ (toplam)'), T2, m=tag); near(M, T1, m=tag)
        near(K(r, 'Mil yükü (yaklaşık)'), math.sqrt(a_*a_+b_*b_-2*a_*b_*math.cos(t1)), m=tag); ok(abs((T1-Fc)/(T2-Fc)-e) < 1e-9, tag + ': Euler–Eytelwein')
    elif i == 'kaymali':
        r_, L, c, N, mu = v['d']/2000, v['b']/1000, v['c']/1000, v['n']/60, v['mu']/1000; p = v['F']/(2*r_*L); T = 4*math.pi**2*mu*N*L*r_**3/c
        near(K(r, 'Ortalama yüzey basıncı, p'), p/1e6, m=tag); near(K(r, 'Çevresel hız, v'), 2*math.pi*r_*N, m=tag); near(K(r, 'Sürtünme momenti (Petroff)'), T, m=tag)
        near(K(r, 'Sürtünme katsayısı, f'), T/(v['F']*r_), m=tag); near(K(r, 'Sommerfeld sayısı, S'), (r_/c)**2*mu*N/p, m=tag); near(M, T*2*math.pi*N, m=tag)
        ok(p/1e6 <= v['pem'], tag + ': yüzey basıncı sınırın altında olmalı')
    elif i == 'helisel':
        b = math.radians(v['be']); an = math.radians(v['an']); mt = v['mn']/math.cos(b); d1, d2 = mt*v['z1'], mt*v['z2']
        T = v['P']*1e3/(2*math.pi*v['n']/60); Ft = 2*T/(d1/1000); at = math.atan(math.tan(an)/math.cos(b))
        near(M, Ft, m=tag); near(K(r, 'Radyal kuvvet, F_r'), Ft*math.tan(at), m=tag); near(K(r, 'Eksenel kuvvet, F_a'), Ft*math.tan(b), m=tag)
        near(K(r, 'Bölüm dairesi çapı, d₁'), d1, m=tag); near(K(r, 'Eksenler arası mesafe, a'), (d1+d2)/2, m=tag); near(K(r, 'Eşdeğer diş sayısı, z_v'), v['z1']/math.cos(b)**3, m=tag)
    elif i == 'zincir':
        p, z1, z2, C = v['p'], v['z1'], v['z2'], v['C']; vz = z1*p*v['n']/60000; Lp0 = 2*C/p+(z1+z2)/2+(z2-z1)**2*p/(4*math.pi**2*C)
        Lp = math.ceil(Lp0); Lp += Lp % 2; A = Lp-(z1+z2)/2; Cr = p/4*(A+math.sqrt(A*A-8*((z2-z1)/(2*math.pi))**2)); Ft = v['P']*1e3*v['ks']/vz
        near(K(r, 'Zincir hızı, v'), vz, m=tag); ok(K(r, 'Bakla sayısı (çift), L_p') == Lp, tag + ': bakla sayısı'); near(K(r, 'Gerçek eksen mesafesi'), Cr, m=tag)
        near(M, Ft, m=tag); near(K(r, 'Kopma emniyeti, F_B/F_t'), v['Fk']*1e3/Ft, m=tag); near(K(r, 'Hız dalgalanması (poligon)'), (1-math.cos(math.pi/z1))*100, m=tag)
        Lchk = 2*Cr/p+(z1+z2)/2+(z2-z1)**2*p/(4*math.pi**2*Cr); near(Lchk, Lp, 1e-9, m=tag + ' eksen mesafesi bakla sayısını vermeli')
    elif i == 'kavrama':
        Ro, Ri = v['Do']/2000, v['Di']/2000; rm = 2/3*(Ro**3-Ri**3)/(Ro**2-Ri**2); F = v['T']/(v['z']*v['mu']*rm)
        near(K(r, 'Sürtünme (efektif) yarıçapı, r_m'), rm*1e3, m=tag); near(M, F, m=tag); near(K(r, 'En büyük basınç, p_max'), F/(math.pi*(Ro*Ro-Ri*Ri))/1e6, m=tag)
        near(K(r, 'İletilen güç'), v['T']*2*math.pi*v['n']/60/1e3, m=tag)
    elif i == 'tolerans':
        # ISO 286-2, 18 < D ≤ 30 mm: H7 = 0 / +21 µm ; p6 = +22 / +35 µm
        ES, EI, es, ei = 21, 0, 35, 22; D = v['D']
        near(K(r, 'Delik üst ölçü'), D+ES/1000, m=tag); near(K(r, 'Delik alt ölçü'), D+EI/1000, m=tag); near(K(r, 'Mil üst ölçü'), D+es/1000, m=tag); near(K(r, 'Mil alt ölçü'), D+ei/1000, m=tag)
        near(M, es-EI, m=tag); ok('Sıkı' in r['main'][0] and ei-ES > 0, tag + ': sıkı geçme olmalı (en küçük sıkılık %d µm)' % (ei-ES))
    elif i == 'agirlik':
        A = v['a']**2-(v['a']-2*v['t'])**2; q = A*1e-6*7850
        near(K(r, 'Kesit alanı, A'), A, m=tag); near(K(r, 'Metre ağırlığı, q'), q, m=tag); near(K(r, 'Bir parçanın ağırlığı'), q*v['L']/1000, m=tag); near(M, q*v['L']/1000*v['n'], m=tag)
    elif i == 'boruolcu':
        OD, t = 88.9, 5.49  # ASME B36.10M, NPS 3 Sch 40
        di = OD-2*t; A = math.pi*di*di/4
        near(K(r, 'Dış çap, D'), OD, m=tag); near(K(r, 'Et kalınlığı, t'), t, m=tag); near(M, di, m=tag); near(K(r, 'Akış kesiti, A'), A, m=tag)
        Vq = v['Q']/3600/(A*1e-6); near(K(r, 'Ortalama hız (Q için)'), Vq, m=tag); ok(1 <= Vq <= 2.5, tag + ': hız önerilen aralıkta')
    elif i == 'pompayasa':
        rd = v['D2']/v['D1']; rn = v['n2']/v['n1']
        near(K(r, 'Yeni debi, Q₂'), v['Q1']*rn*rd**3, m=tag); near(K(r, 'Yeni basma yüksekliği / basınç, H₂'), v['H1']*rn**2*rd**2, m=tag); near(M, v['P1']*rn**3*rd**5, m=tag)
        near(K(r, 'Çap oranı, D₂/D₁'), rd, m=tag)
    elif i == 'sikma':
        # ISO 261: M16 adım 2 mm ; ISO 898-1: 10.9 için R_p0,2 = 940 MPa ; ISO 4032/273: s = 24 mm, orta seri delik 17,5 mm ; VDI 2230
        d, P, Rp, s_, dh, mu, nu = 16, 2.0, 940, 24, 17.5, 0.14, 0.9
        d2 = d-0.649519*P; d3 = d-1.226869*P; As = math.pi/4*((d2+d3)/2)**2; d0 = (d2+d3)/2
        FM = nu*Rp*As/math.sqrt(1+3*(1.5*d2/d0*(P/(math.pi*d2)+1.155*mu))**2); MA = FM*(0.16*P+0.58*d2*mu+(s_+dh)/4*mu)/1000
        near(K(r, 'Gerilme kesiti, A_s'), As, 1e-4, m=tag); near(As, 157, 0.005, m=tag + ' ISO 898-1 A_s = 157 mm²')
        near(K(r, 'Akma sınırı, R_p0,2'), Rp, m=tag); near(K(r, 'Anahtar ağzı, s'), s_, m=tag); near(K(r, 'Montaj ön gerilmesi, F_M'), FM/1000, 1e-4, m=tag); near(M, MA, 1e-4, m=tag)
    elif i == 'flans':
        # EN 1092-1 PN 25 DN 150: D = 300, k = 250, 8 × M24, delik 26 mm ; EN 10220 boru dış çapı 168,3 mm ; ISO 898-1 M24 A_s = 353 mm²
        D_, k_, n_, hole, od, As = 300, 250, 8, 26, 168.3, 353
        dc = (od+k_-hole)/2; Fp = v['p']*0.1*math.pi*dc*dc/4
        ok(K(r, 'Cıvata sayısı') == n_ and K(r, 'Cıvata boyutu') == 'M24', tag + ': cıvata sayısı/boyutu')
        near(K(r, 'Conta ortalama çapı, d_c'), dc, m=tag); near(K(r, 'Basınç ayırma kuvveti, F_p'), Fp/1000, m=tag); near(M, Fp/n_/1000, m=tag)
        near(K(r, 'Basınçtan cıvata gerilmesi'), Fp/n_/As, 0.003, m=tag)
    elif i == 'ackermann':
        l, w = v['l'], v['w']; c = lambda x: 1/math.tan(math.radians(x)); ac = lambda y: math.degrees(math.atan(1/y))
        if v['md'].startswith('İç'): di = v['di']; do = ac(c(di)+w/l)
        elif v['md'].startswith('Dış'): do = v['dd']; di = ac(c(do)-w/l)
        else: di = ac((v['R1']-w/2)/l); do = ac((v['R1']+w/2)/l)
        # dönme merkezi: ön tekerlek eksen doğrularının arka aks doğrultusuyla kesişimi (koordinatla)
        xi = -w/2 - l*c(di); xo = w/2 - l*c(do); near(xi, xo, 1e-9, m=tag+' tek dönme merkezi'); R1 = -xi
        near(M, do if v['md'].startswith('İç') else di, m=tag); near(K(r, 'Dönme yarıçapı (orta çizgi), R₁'), R1, m=tag)
        near(K(r, 'Kütle merkezinin yarıçapı, R'), abs(complex(-xi, v['a2'])), m=tag); Rx = abs(complex(w/2-xo, l+v['g'])); Rn = -w/2-xi
        near(K(r, 'Dönüş çemberi çapı, 2R_max'), 2*Rx, m=tag); near(K(r, 'Gereken yol genişliği, ΔR'), Rx-Rn, m=tag)
        near(K(r, 'Direksiyon simidi açısı'), v['is']*math.degrees(math.atan2(l, R1)), m=tag)
    elif i == 'aksyuku':
        # iki moment dengesi (D'Alembert): ön ve arka temas noktalarına göre ayrı ayrı
        g = 9.81; th = math.atan(v['eg']/100); m, l, a1, hk = v['m'], v['l'], v['a1'], v['h']; Fz = m*g*math.cos(th); Fx = m*(v['a']+g*math.sin(th))
        Nf, Nr = np.linalg.solve([[1, 1], [0, l]], [Fz, Fz*a1+Fx*hk])
        near(M, Nf/1000, m=tag); near(K(r, 'Arka aks yükü, N_ar'), Nr/1000, m=tag); near(K(r, 'Ön aksın payı'), 100*Nf/(Nf+Nr), m=tag); near(K(r, 'Arka aksın payı'), 100*Nr/(Nf+Nr), m=tag)
        near(K(r, 'Arkaya aktarılan yük, ΔN'), (Nr-Fz*a1/l)/1000, m=tag); near(K(r, 'Gereken tutunma katsayısı, μ'), abs(Fx)/Fz, m=tag)
    elif i == 'surusdirenci':
        g = 9.81; u = v['V']/3.6; th = math.atan(v['eg']/100); q = v['rho']*u*u/2; e = [v['fr']*v['m']*g*math.cos(th), q*v['cd']*v['A'], v['m']*g*math.sin(th), v['la']*v['m']*v['a']]
        for nm, x in zip(['Yuvarlanma direnci, F_r', 'Hava direnci, F_h', 'Yokuş direnci, F_y', 'İvme direnci, F_i'], e): near(K(r, nm), x, m=tag+' '+nm)
        near(K(r, 'Toplam direnç, F_top'), sum(e), m=tag); near(K(r, 'Tekerlekte güç, P_t'), sum(e)*u/1000, m=tag); near(M, sum(e)*u/10/v['et'], m=tag); near(K(r, '100 km’de tekerlek enerjisi'), sum(e)/36, m=tag)
    elif i == 'lastik':
        cap = lambda W, H, J: J*25.4+W*H/50
        D1, D2 = cap(v['W1'], v['H1'], v['J1']), cap(v['W2'], v['H2'], v['J2']); near(M, D1, m=tag); near(K(r, 'Yeni lastiğin dış çapı, D₂'), D2, m=tag)
        near(K(r, 'Kilometrede tur sayısı'), 1e6/(math.pi*D1), m=tag); near(K(r, 'Çap farkı'), (D2/D1-1)*100, m=tag); near(K(r, 'Yeni lastikle gerçek hız'), v['Vg']*D2/D1, m=tag)
        # ETRTO/ISO 4000-1 yük endeksi: yaklaşık 45·10^(LI/80) kg ; hız sembolleri tablosu
        near(K(r, 'Bir lastiğin taşıyabileceği yük'), 45*10**(int(v['li'])/80), 0.02, m=tag); ok(K(r, 'İzin verilen en yüksek hız') == dict(T=190, H=210, V=240, W=270)[v['hs']], tag+' hız sembolü')
    else:
        ok(False, 'referans hesabı yazılmamış araç: ' + i)

ok(len(R) >= 39, f'örnek sayısı {len(R)}')
print(f'ORNEK5 REF {n} kontrol, hata {h}')
raise SystemExit(1 if h else 0)
