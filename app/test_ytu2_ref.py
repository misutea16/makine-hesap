import json,math
from CoolProp.CoolProp import PropsSI as PS
d=json.load(open(__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'y2.json')));err=0;n=0
def chk(x,key,ref,tol=2e-3):
    global err,n
    v=x['k'][key];n+=1
    if abs(v-ref)>tol*max(1,abs(ref)): err+=1;print('FAIL',x['t'][:25],x['d'],key,v,ref)
for x in d:
    V=x['V'];t=x['t']
    if t.startswith('Ara soğutmalı'):
        e=0.4/1.4;T2=300+(300*V['r']**e-300)/V['etc'];T7=V['T6']-V['ett']*(V['T6']-V['T6']/V['r']**e);wk=2*1.005*(T2-300);wt=2*1.005*(V['T6']-T7);T5=T2+V['eps']*(T7-T2);q=1.005*(2*V['T6']-T5-T7)
        chk(x,'Isıl verim, η',100*(wt-wk)/q);chk(x,'Hava debisi, ṁ',V['W']*1000/(wt-wk))
    if t.startswith('Kojenerasyon'):
        F='IF97::Water'
        h1=PS('H','P',1e4,'Q',0,F)/1e3;v1=1/PS('D','P',1e4,'Q',0,F);h2=h1+v1*(V['Pb']*1e3-10)
        h3=PS('H','P',6e5,'Q',0,F)/1e3;v3=1/PS('D','P',6e5,'Q',0,F);h4=h3+v3*(V['Pb']*1e3-600)
        h5=PS('H','P',V['Pb']*1e6,'T',V['Tb']+273.15,F)/1e3;s5=PS('S','P',V['Pb']*1e6,'T',V['Tb']+273.15,F)
        h6=PS('H','P',6e5,'S',s5,F)/1e3;h7=PS('H','P',1e4,'S',s5,F)/1e3;y=V['y'];m=V['md']
        Wt=m*((h5-h6)+(1-y)*(h6-h7));Wp=m*((1-y)*(h2-h1)+y*(h4-h3));Qp=m*y*(h6-h3);Qin=m*(h5-((1-y)*h2+y*h4))
        chk(x,'Net güç, Ẇ_net',(Wt-Wp)/1000);chk(x,'Yararlanma faktörü, ε_u',100*(Wt-Wp+Qp)/Qin);chk(x,'Ara çıkış entalpisi, h₆',h6)
    if t.startswith('Flaş odalı'):
        F='R134a';HEOS=lambda *a:PS(*a)
        # ASHRAE reference consistent with table: use 'ASHRAE' reference state
        from CoolProp.CoolProp import set_reference_state
        set_reference_state('R134a','ASHRAE')
        g=lambda o,a,b,c,dd:PS(o,a,b,c,dd,F)/1e3
        PL,Pm=V['PL']*1e3,V['Pm']*1e3
        h1=g('H','P',PL,'Q',1);s1=PS('S','P',PL,'Q',1,F);h2=g('H','P',Pm,'S',s1);h5=g('H','P',1e6,'Q',0)
        hf=g('H','P',Pm,'Q',0);hg=g('H','P',Pm,'Q',1);x6=(h5-hf)/(hg-hf);mL=V['QL']/(h1-hf);mH=mL/(1-x6)
        h9=x6*hg+(1-x6)*h2;s9=PS('S','P',Pm,'H',h9*1e3,F);h4=g('H','P',1e6,'S',s9);W=mL*(h2-h1)+mH*(h4-h9)
        chk(x,'Flaş odası giriş kuruluğu, x₆',x6,6e-3);chk(x,'COP',V['QL']/W,6e-3);chk(x,'Toplam kompresör gücü',W,6e-3)
    if t.startswith('Otto çevrimi: verim'):
        T2=300*V['r']**.4;T3=T2+V['q']/.718;T4=T3/V['r']**.4;qo=.718*(T4-300);s=.718*math.log(T3/T2)
        chk(x,'Isıl verim, η',100*(1-qo/V['q']));chk(x,'Toplam tersinmezlik',290*(s-V['q']/1800)+290*(-s+qo/290))
        v1=.287*300/95;chk(x,'Ortalama efektif basınç, OEB',(V['q']-qo)/(v1-v1/V['r']))
    if t.startswith('Termal gerilme'):
        F=70000*23e-6*V['dT']*math.pi*V['d']**2/4;chk(x,'En küçük pim çapı, d_p',math.sqrt(4*F/(2*25)/math.pi))
    if t.startswith('Rijit çubuğu'):
        P=V['P']*1e3;FA=P*(900-V['xF'])/900;FC=P-FA;dA=FA*400/(70000*math.pi*25**2/4)-23e-6*40*400;dC=FC*400/(200000*math.pi*100)-12e-6*40*400
        chk(x,'F noktası yer değiştirmesi, δ_F',dA+(dC-dA)*V['xF']/900,1e-3)
    if t.startswith('İki ucu ankastre'):
        J1=math.pi*50**4/32;J2=math.pi*40**4/32;k1=80000*J1/V['L1'];k2=27000*J2/400;TA=V['T']*1e6*k1/(k1+k2)
        chk(x,'Çelik kısım τ_max',TA*25/J1);chk(x,'B dönme açısı, φ_B',math.degrees(TA/k1))
    if t.startswith('Pratt'):
        RA=(3*V['P1']+2*V['P2']+20)/4;chk(x,'GC kuvveti, F_GC',(RA-V['P1'])*math.hypot(3,V['h'])/V['h'])
    if t.startswith('Kasnak'):
        chk(x,'En küçük kuvvet, T₂',V['T1']*math.exp(-V['mu']*math.pi))
    if t.startswith('Döner'):
        w=2*math.pi*V['n']/60;chk(x,'Dinamik viskozite, μ',V['Tq']*.0012/(2*math.pi*.075**3*.3*w));chk(x,'Basınç farkı, P_A − P_B',9.81*(13600*V['h2']/100+880*.4-1000*.3)/1000)
    if t.startswith('Düz levhada'):
        Re=V['V']*V['L']/1.004e-6;Cf=1.328/Re**.5 if Re<5e5 else .074/Re**.2-1742/Re;chk(x,'Sürtünme direnci, F_D',Cf*.5*998*V['V']**2*2*V['L'])
    if t.startswith('Toplu kütle'):
        Lc=V['D']/6000;tau=7830*434*Lc/V['h'];chk(x,'Soğuma süresi, t',tau*math.log((V['Ti']-40)/110))
print('kontrol',n,'hata',err)
err2=0
for x in d:
    V=x['V'];t=x['t'];F='IF97::Water'
    if t.startswith('Adyabatik buhar'):
        h1=PS('H','P',V['P1']*1e6,'T',V['T1']+273.15,F)/1e3;s1=PS('S','P',V['P1']*1e6,'T',V['T1']+273.15,F)
        h2=PS('H','P',5e4,'T',V['T2']+273.15,F)/1e3;s2=PS('S','P',5e4,'T',V['T2']+273.15,F)/1e3
        h2s=PS('H','P',5e4,'S',s1,F)/1e3;hf=PS('H','P',5e4,'Q',0,F)/1e3;sf=PS('S','P',5e4,'Q',0,F)/1e3
        eta=(h1-h2)/(h1-h2s);Q=V['md']*(h2-hf)
        chk(x,'İzentropik verim, η_T',eta*100);chk(x,'Entropi üretimi, Ṡ_üret',V['md']*(sf-s2)+Q/298.15)
        if not (0.5<eta<1): print('ETA ODD',V,eta)
    if t.startswith('Su buharıyla'):
        TH=PS('T','P',5e5,'Q',0,F);TL=PS('T','P',V['PL']*1e3,'Q',0,F);sg=PS('S','P',5e5,'Q',1,F)
        x3=(sg-PS('S','P',V['PL']*1e3,'Q',0,F))/(PS('S','P',V['PL']*1e3,'Q',1,F)-PS('S','P',V['PL']*1e3,'Q',0,F))
        chk(x,'Genişleme sonu kuruluk, x₃',x3);chk(x,'Güç, Ẇ',(1-TL/TH)*(PS('H','P',5e5,'Q',1,F)-PS('H','P',5e5,'Q',0,F))/1e3)
    if t.startswith('Konsol kirişte'):
        EI=210e9*1943e-8;L=V['L'];chk(x,'Uç sehimi, v_B',1000*(V['P']*1e3*L**3/(3*EI)+V['w']*1e3*L**4/(8*EI)))
    if t.startswith('Boyut analizi'):
        chk(x,'Prototip sürükleme kuvveti, F_p',V['Fm'])
print('kontrol2',n,'hata',err)
for x in d:
    V=x['V'];t=x['t']
    if t.startswith('Yakınsak'):
        k=1.667;cp=5192.6;T1=V['T1']+273.15;v=V['V1']/3.6;T0=T1+v*v/(2*cp);P0=V['P1']*(T0/T1)**(k/(k-1))
        chk(x,'Boğaz basıncı, P*',P0*(2/(k+1))**(k/(k-1)));chk(x,'Boğaz sıcaklığı, T*',T0*2/(k+1))
    if t.startswith('Zıt yönde'):
        chk(x,'Kayma gerilmesi, τ',.3*(V['U1']+V['U2'])/(V['b']/1000))
    if t.startswith('Laminer rüzgâr'):
        L=V['L']/100;D=V['D']/100;ds=1.72*L/(V['V']*L/1.516e-5)**.5;chk(x,'Merkez hızı, V_son',V['V']*(D/(D-2*ds))**2)
    if t.startswith('Su jetiyle'):
        A=math.pi*(V['d']/100)**2/4;V0=x['k']['Lüle çıkış hızı, V₀'];n+=1
        if abs(1000*A*V0*math.sqrt(V0**2-2*9.81*.5)-V['W'])>1e-3*V['W']: err+=1;print('FAIL jet',V)
    if t.startswith('Kendi ekseni'):
        w=2*math.pi*V['n']/60;chk(x,'Merkezde su yüksekliği, z_c',100*(V['h0']/100-w*w*.15**2/(4*9.81)))
print('kontrol3',n,'hata',err)
