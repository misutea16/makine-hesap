import json,math
D=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'y5.json')));n=e=0
def ok(l,a,b,t=1e-4):
    global n,e;n+=1
    if abs(a-b)>t*max(1e-9,abs(b)):e+=1;print('FAIL',l,a,b)
for o in D:
    V,k,t=o['V'],o['k'],o['t']
    if t.startswith('Çatı'):
        ok('RD',k['D mesnet tepkisi, D_y'],(V['P']/2+5*V['Q']/2)/3);ok('RA',k['A mesnet tepkisi, A_y'],V['P']+V['Q']-(V['P']/2+5*V['Q']/2)/3)
        th=math.atan2(V['h'],V['a']/2);ok('AE',k['AE çubuk kuvveti'],-k['A mesnet tepkisi, A_y']/math.sin(th))
    elif t.startswith('Newton-Raphson'):
        x=k['Kök (Newton)'];ok('kok',x**3+x*x-x,V['c'],1e-3)
    elif t.startswith('Seri RLC'):
        w=2*math.pi*V['f'];Z=math.hypot(V['R'],w*V['L']/1000-1/(w*V['C']*1e-6));ok('I',k['Akım, I'],V['V']/Z)
    elif t.startswith('Fabrika'):
        ok('Qc',k['Kondansatör gücü, Q_c'],V['P']*(math.tan(math.acos(V['pf1']))-math.tan(math.acos(V['pf2']))))
    elif t.startswith('Konum kontrol'):
        z=1/(2*math.sqrt(V['K']*V['tau']));ok('Mp',k['Maksimum aşım'],100*math.exp(-math.pi*z/math.sqrt(1-z*z)))
    elif t.startswith('Kademeli'):
        k1=V['E1']*1000*V['A1']/V['L1'];k2=V['E2']*1000*V['A2']/V['L2'];N1=(V['F2']+V['F3'])*1000;N2=V['F3']*1000
        ok('u2',k['u₂'],N1/k1);ok('u3',k['u₃'],N1/k1+N2/k2);ok('s2',k['σ₂'],N2/V['A2'],1e-3)
    elif t.startswith('Uçurumdan'):
        vy=V['v0']*math.sin(math.radians(V['th']));T=(vy+math.sqrt(vy*vy+2*9.81*V['h0']))/9.81;ok('R',k['Menzil'],V['v0']*math.cos(math.radians(V['th']))*T)
    elif t.startswith('Güç ileten'):
        D_=V['D'];d=round(D_*2/3);T=V['P']*1000/(2*math.pi*V['n']/60);ok('tau',k['En büyük kayma gerilmesi'],T*1000*D_/2/(math.pi*(D_**4-d**4)/32))
print('YTÜ-5 REF',n,'kontrol, hata',e)
