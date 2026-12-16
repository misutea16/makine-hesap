"""Bağımsız referans: ytu14.js sınav sorularının (dikdörtgen kanalda taşınım, ampulde doğal taşınım + ışınım,
flanş cıvata yükü ve sıkma torku) cevaplarını araç kodundan bağımsız olarak yeniden hesaplar.
Akışkan özellikleri CoolProp'tan; flanş ölçüleri EN 1092-1, boru dış çapları EN 10220, cıvata değerleri
ISO 261 / ISO 898-1 / ISO 4032 tablolarından elle yazılmıştır. Sıkma torku VDI 2230 bağıntılarıyla hesaplanır.
Soruları çözmek için node test_ytu5.js ytu14.js çalıştırılır; y5.json eski hâline döndürülür."""
import json, math, os, subprocess
import CoolProp.CoolProp as CP
from scipy import optimize
D = os.path.dirname(os.path.abspath(__file__)); Y = os.path.join(D, 'y5.json')
eski = open(Y, 'rb').read() if os.path.exists(Y) else None
try:
    subprocess.run(['node', 'test_ytu5.js', 'ytu14.js'], cwd=D, check=True, capture_output=True)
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

def prop(fl, T):
    f = 'Air' if fl == 'Hava' else 'Water'; TK = T + 273.15; P = 101325
    rho = CP.PropsSI('D', 'T', TK, 'P', P, f); mu = CP.PropsSI('V', 'T', TK, 'P', P, f)
    return dict(rho=rho, cp=CP.PropsSI('C', 'T', TK, 'P', P, f), k=CP.PropsSI('L', 'T', TK, 'P', P, f), nu=mu / rho, Pr=CP.PropsSI('Prandtl', 'T', TK, 'P', P, f))

# Shah & London, tam gelişmiş laminer akış, dikdörtgen kesit (b/a, Nu_T, Nu_H, f·Re)
SL = [(1.0, 2.98, 3.61, 56.92), (1 / 2, 3.39, 4.12, 62.20), (1 / 3, 3.96, 4.79, 68.36), (1 / 4, 4.44, 5.33, 72.93),
      (1 / 6, 5.14, 6.05, 78.81), (1 / 8, 5.60, 6.49, 82.34), (0.0, 7.54, 8.23, 96.00)]
def sl(ratio):
    x = 1 / ratio; pts = sorted(SL)
    for (x0, *a), (x1, *b) in zip(pts, pts[1:]):
        if x0 <= x <= x1:
            w = (x - x0) / (x1 - x0); return [a[j] + (b[j] - a[j]) * w for j in range(3)]

def kanal(v):
    a, b = v['a'] / 1000, v['b'] / 1000; Ac = a * b; P = 2 * (a + b); Dh = 4 * Ac / P; As = P * v['L']; ts = v['bs'].startswith('Sabit yüzey')
    Te = v['Ts'] if ts else v['Ti'] + 10
    for _ in range(30):  # özellikleri ortalama sıcaklıkta yakınsayana dek yinele
        p = prop(v['fl'], (v['Ti'] + Te) / 2); V = v['m'] / (p['rho'] * Ac); Re = V * Dh / p['nu']
        if Re < 2300:
            nT, nH, fRe = sl(max(a, b) / min(a, b)); Nu = nT if ts else nH; f = fRe / Re
        else:
            f = (0.790 * math.log(Re) - 1.64) ** -2; Nu = f / 8 * (Re - 1000) * p['Pr'] / (1 + 12.7 * math.sqrt(f / 8) * (p['Pr'] ** (2 / 3) - 1))
        h = Nu * p['k'] / Dh
        Te_new = v['Ts'] - (v['Ts'] - v['Ti']) * math.exp(-h * As / (v['m'] * p['cp'])) if ts else v['Ti'] + v['qs'] * As / (v['m'] * p['cp'])
        if abs(Te_new - Te) < 1e-9: break
        Te = Te_new
    Q = v['m'] * p['cp'] * (Te - v['Ti'])
    return dict(Dh=Dh * 1000, Re=Re, Nu=Nu, h=h, Te=Te, Q=abs(Q), dP=f * v['L'] / Dh * p['rho'] * V * V / 2, Tsc=None if ts else Te + v['qs'] / h)

SIG = 5.670374e-8
def ampQ(Dm, Ts, Ti, Tsur, eps):
    A = math.pi * Dm * Dm; Tf = (Ts + Ti) / 2; p = prop('Hava', Tf); be = 1 / (Tf + 273.15)
    Ra = 9.81 * be * (Ts - Ti) * Dm ** 3 / p['nu'] ** 2 * p['Pr']
    Nu = 2 + 0.589 * Ra ** 0.25 / (1 + (0.469 / p['Pr']) ** (9 / 16)) ** (4 / 9); h = Nu * p['k'] / Dm
    Qc = h * A * (Ts - Ti); Qr = eps * SIG * A * ((Ts + 273.15) ** 4 - (Tsur + 273.15) ** 4)
    return dict(Ra=Ra, Nu=Nu, h=h, Qc=Qc, Qr=Qr, Q=Qc + Qr)
def ampul(v):
    Dm = v['D'] / 1000
    if v['md'].startswith('Güçten'):
        Qh = v['P'] * v['fh'] / 100; Ts = optimize.brentq(lambda T: ampQ(Dm, T, v['Ti'], v['Tsur'], v['eps'])['Q'] - Qh, max(v['Ti'], v['Tsur']) + 1e-3, 3000, xtol=1e-9)
    else:
        Ts = v['Ts']
    r = ampQ(Dm, Ts, v['Ti'], v['Tsur'], v['eps']); r['Ts'] = Ts; return r



# EN 1092-1 (D, k, cıvata sayısı, cıvata, delik) ve EN 10220 boru dış çapı
FL = {('PN 16', 'DN 100'): (220, 180, 8, 'M16', 18), ('PN 25', 'DN 150'): (300, 250, 8, 'M24', 26), ('PN 16', 'DN 150'): (285, 240, 8, 'M20', 22),
      ('PN 25', 'DN 100'): (235, 190, 8, 'M20', 22), ('PN 40', 'DN 80'): (200, 160, 8, 'M16', 18), ('PN 16', 'DN 200'): (340, 295, 12, 'M20', 22),
      ('PN 25', 'DN 200'): (360, 310, 12, 'M24', 26), ('PN 40', 'DN 125'): (270, 220, 8, 'M24', 26), ('PN 10', 'DN 250'): (395, 350, 12, 'M20', 22),
      ('PN 40', 'DN 150'): (300, 250, 8, 'M24', 26)}
OD = {'DN 80': 88.9, 'DN 100': 114.3, 'DN 125': 139.7, 'DN 150': 168.3, 'DN 200': 219.1, 'DN 250': 273.0}
# ISO 261 adım, ISO 898-1 A_s (tablo) ve 8.8 için R_p0,2 (d ≤ 16: 640, d > 16: 660 MPa), ISO 4032 anahtar ağzı, orta seri delik
BOLT = {'M16': (16, 2.0, 157, 640, 24, 17.5), 'M20': (20, 2.5, 245, 660, 30, 22), 'M24': (24, 3.0, 353, 660, 36, 26)}
def vdi(b, mu=0.12, nu=0.9):
    d, P, Ast, Rp, s_, dh = BOLT[b]; d2 = d-0.649519*P; d3 = d-1.226869*P; d0 = (d2+d3)/2; As = math.pi/4*d0**2
    FM = nu*Rp*As/math.sqrt(1+3*(1.5*d2/d0*(P/(math.pi*d2)+1.155*mu))**2); MA = FM*(0.16*P+0.58*d2*mu+(s_+dh)/4*mu)/1000
    return As, Ast, FM/1000, MA

say = {}
for o in R:
    V, k, t = o['V'], o['k'], o['t']; say[t[:12]] = say.get(t[:12], 0)+1
    if t.startswith('Kurutma fırını'):
        v = dict(fl='Hava', a=V['a'], b=V['b'], L=V['L'], m=V['m'], Ti=V['Ti'], bs='Sabit yüzey sıcaklığı', Ts=V['Ts'], qs=0); f = kanal(v)
        yes('türbülanslı', f['Re'] > 10000 and k['Reynolds sayısı, Re'] > 10000)
        ok('Dh', k['Hidrolik çap, D_h'], 2*V['a']*V['b']/(V['a']+V['b']), 1e-12); ok('Re', k['Reynolds sayısı, Re'], f['Re'], .03)
        ok('Nu', k['Nusselt sayısı, Nu'], f['Nu'], .03); ok('h', k['Isı taşınım katsayısı, h'], f['h'], .03)
        ok('Tç', k['Çıkış sıcaklığı, T_ç'], f['Te'], 0, .5); ok('Q', k['Geri kazanılan ısı, Q̇'], f['Q'], .03)
        yes('Ts < Tç < Tg', V['Ts'] < k['Çıkış sıcaklığı, T_ç'] < V['Ti'])
        ok('ΔTlm', k['ΔT_lm'], ((V['Ti']-V['Ts'])-(f['Te']-V['Ts']))/math.log((V['Ti']-V['Ts'])/(f['Te']-V['Ts'])), .02)
        ok('ΔP', k['Basınç kaybı, ΔP'], f['dP'], .04)
        rho = prop('Hava', (V['Ti']+f['Te'])/2)['rho']; Vq = V['m']/rho
        ok('V̇', k['Hacimsel debi, V̇'], Vq, .02); ok('Ẇ_f', k['Fan gücü, Ẇ_f'], f['dP']*Vq/0.65, .05)
        yes('ısı ≫ fan', k['Geri kazanılan ısı, Q̇'] > 50*k['Fan gücü, Ẇ_f'])
    elif t.startswith('Batarya soğutma'):
        v = dict(fl='Su', a=V['a'], b=V['b'], L=V['L'], m=V['m']/1000, Ti=V['Ti'], bs='Sabit ısı akısı', Ts=0, qs=V['qs']); f = kanal(v)
        yes('laminer', f['Re'] < 1800 and k['Reynolds sayısı, Re'] < 1800)
        ok('Dh', k['Hidrolik çap, D_h'], 2*V['a']*V['b']/(V['a']+V['b']), 1e-12)
        ok('Q', k['Akışkana geçen ısı, Q̇'], V['qs']*2*(V['a']+V['b'])/1000*V['L'], 1e-9)
        ok('Tç', k['Çıkış sıcaklığı, T_ç'], f['Te'], 0, .1); ok('Re', k['Reynolds sayısı, Re'], f['Re'], .03)
        ok('Nu (Shah-London)', k['Nusselt sayısı, Nu'], f['Nu'], 1e-6); ok('h', k['Isı taşınım katsayısı, h'], f['h'], .03)
        ok('Ts,ç', k['Çıkışta yüzey sıcaklığı'], f['Tsc'], 0, .6); ok('ΔP', k['Basınç kaybı, ΔP'], f['dP'], .04)
        p = prop('Su', (V['Ti']+f['Te'])/2); ok('L_t', k['Isıl giriş uzunluğu (yaklaşık)'], 0.05*f['Re']*p['Pr']*f['Dh']/1000, .05)
    elif t.startswith('Akkor ampul'):
        v = dict(md='Güçten', D=V['D'], P=V['P'], fh=90, Ti=V['Ti'], Tsur=V['Tsur'], eps=V['eps']); f = ampul(v)
        ok('A', k['Yüzey alanı, A = πD²'], math.pi*(V['D']/1000)**2, 1e-9); ok('Ts', k['Cam yüzey sıcaklığı, T_s'], f['Ts'], 0, 1.5)
        ok('Ra', k['Rayleigh sayısı, Ra'], f['Ra'], .06); ok('Nu', k['Nusselt sayısı, Nu'], f['Nu'], .02); ok('h', k['Isı taşınım katsayısı, h_taş'], f['h'], .03)
        Ts = f['Ts']+273.15; Tsu = V['Tsur']+273.15; hr = V['eps']*SIG*(Ts**2+Tsu**2)*(Ts+Tsu)
        ok('h_ış', k['Işınım katsayısı, h_ış'], hr, .02)
        ok('Q_taş', k['Taşınımla atılan, Q̇_taş'], f['Qc'], .03); ok('Q_ış', k['Işınımla atılan, Q̇_ış'], f['Qr'], .03)
        ok('denge', k['Taşınımla atılan, Q̇_taş']+k['Işınımla atılan, Q̇_ış'], 0.9*V['P'], 1e-6)
        ok('pay', k['Işınımın payı'], 100*f['Qr']/f['Q'], .03)
    elif t.startswith('Sera armatürü'):
        v = dict(md='Yüzey', D=V['D'], Ts=V['Ts'], Ti=V['Ti'], Tsur=V['Tsur'], eps=V['eps']); f = ampul(v)
        ok('Ra', k['Rayleigh sayısı, Ra'], f['Ra'], .06); ok('Nu', k['Nusselt sayısı, Nu'], f['Nu'], .02); ok('h', k['Isı taşınım katsayısı, h_taş'], f['h'], .03)
        ok('Q_taş', k['Taşınımla atılan, Q̇_taş'], f['Qc'], .03); ok('Q_ış', k['Işınımla atılan, Q̇_ış'], f['Qr'], 1e-3)
        ok('Q', k['Toplam ısı kaybı, Q̇'], f['Q'], .02); ok('pay', k['Işınımın payı'], 100*f['Qr']/f['Q'], .02)
        ok('Ẇ', k['Elektrik gücü, Ẇ'], f['Q']/0.85, .02)
    elif t.startswith('Sıcak yağ'):
        dn = V['dn'].split(' (')[0]; Dd, kk, nb, b, hole = FL[(V['pn'], dn)]
        ok('D', k['Flanş dış çapı, D'], Dd, 0); ok('k', k['Cıvata dairesi çapı, k'], kk, 0); ok('n', k['Cıvata sayısı'], nb, 0)
        yes('cıvata ' + b, k['Cıvata boyutu'] == b); ok('OD', k['Boru dış çapı'], OD[dn], 0)
        yes('p ≤ PN', V['p'] <= int(V['pn'].split()[1]))
        dc = (OD[dn]+kk-hole)/2; Fp = V['p']*0.1*math.pi*dc*dc/4/1000; Fb = Fp/nb
        ok('dc', k['Conta ortalama çapı, d_c'], dc); ok('Fp', k['Basınç ayırma kuvveti, F_p'], Fp); ok('Fb', k['Cıvata başına basınç yükü'], Fb)
        As, Ast, FM, MA = vdi(b)
        ok('As', k['Cıvata gerilme alanı, A_s'], As, 1e-4); ok('As tablo', As, Ast, .005)
        ok('σ', k['Basınçtan cıvata gerilmesi'], Fb*1000/As, 1e-3)
        ok('F_M', k['Montaj ön gerilmesi, F_M'], FM, 1e-3); ok('M_A', k['Sıkma torku, M_A'], MA, 1e-3)
        ok('oran', k['Ön gerilme / basınç yükü'], FM/Fb, 1e-3); yes('ön gerilme ≫ basınç yükü', FM/Fb > 5)
    else:
        e += 1; print('HATA: tanınmayan soru', t)
yes('5 soru × 10 varyant', len(R) == 50 and len(say) == 5)
print(f'YTU14 REF {n} kontrol, hata {e}')
raise SystemExit(1 if e else 0)
