import json,math
R={}
R['drillHSS']=dict(n=1000*20/(math.pi*10),ns=500,T=21/(0.1*500))
R['drillWC']=dict(n=1000*70/(math.pi*10),ns=2000,T=21/(0.1*2000))
r=(3*1000/(4*math.pi))**(1/3);R['kure']=3.5*(1000/(4*math.pi*r*r))**2
a=10;R['kup']=3.5*(1000/600)**2
D=(4000/math.pi)**(1/3);R['sil']=3.5*(1000/(math.pi*D*D/2+math.pi*D*D))**2
V=math.pi*64*2/4;h0=V/(math.pi*25/4);e=math.log(h0/2);Yf=600*e**.22;Kf=1+.4*.14*8/2;R['yig']=dict(h0=h0,F=Kf*Yf*math.pi*64/4)
R['he']=4*math.pi*1.5*1.55*4.5e-15*0.00073/0.05*4
R['cyl']=2*math.pi*100*2.9e-13*(1.85e-4)/math.log(1.5/1.25)
# erfc via math.erfc
eta=0.0005/(2*math.sqrt(4.8e-10*3600));R['erfc']=0.15+(1.2-0.15)*math.erfc(eta)
# time for target
lo,hi=0,6
for _ in range(200):
    m=(lo+hi)/2
    if math.erfc(m)>(0.6-0.15)/(1.2-0.15): lo=m
    else: hi=m
R['erft']=(0.0005/(2*m))**2/4.8e-10/3600
json.dump(R,open('imkt_ref.json','w'))
