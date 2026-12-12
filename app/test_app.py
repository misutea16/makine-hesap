"""Makine Hesap JS hesaplarını bağımsız Python referanslarıyla karşılaştırır."""
import json, math, random, subprocess
from iapws import IAPWS97
from scipy.optimize import brentq
from scipy.integrate import cumulative_trapezoid
import numpy as np

random.seed(3)
cases, refs = [], {}
def add(tool, v, ref, tol=1e-6):
    i = len(cases); cases.append({"id": i, "tool": tool, "v": v}); refs[i] = (ref, tol, tool, v)

# ---- boru
for _ in range(15):
    Q=random.uniform(1e-4,.2); D=random.uniform(.01,.5); L=random.uniform(1,500); rho=random.uniform(700,1100); mu=random.choice([random.uniform(5e-4,3e-3),random.uniform(.01,.5)]); K=random.uniform(0,10)
    V=Q/(math.pi*D*D/4); Re=rho*V*D/mu; eD=.045e-3/D
    f=64/Re if Re<2300 else brentq(lambda f:1/math.sqrt(f)+2*math.log10(eD/3.7+2.51/(Re*math.sqrt(f))),1e-4,1)
    add('boru',dict(Q=Q,D=D,L=L,rho=rho,mu=mu,K=K),{'main':(f*L/D+K)*rho*V*V/2/1000,'Sürtünme katsayısı, f':f},1e-8)
# ---- ısı değiştirici: enerji dengesi + LMTD tutarlılığı
for _ in range(15):
    tip=random.choice(['Ters akış','Paralel akış']); mh=random.uniform(.1,5); mc=random.uniform(.1,5); Thi=random.uniform(60,200); Tci=random.uniform(0,50); U=random.uniform(100,1500); A=random.uniform(.5,8)
    Ch=mh*4180; Cc=mc*4180; Cmin=min(Ch,Cc); Cr=Cmin/max(Ch,Cc); N=U*A/Cmin
    if tip=='Ters akış': e=N/(1+N) if abs(1-Cr)<1e-9 else (1-math.exp(-N*(1-Cr)))/(1-Cr*math.exp(-N*(1-Cr)))
    else: e=(1-math.exp(-N*(1+Cr)))/(1+Cr)
    q=e*Cmin*(Thi-Tci); Tho=Thi-q/Ch; Tco=Tci+q/Cc
    d1,d2=((Thi-Tco),(Tho-Tci)) if tip=='Ters akış' else ((Thi-Tci),(Tho-Tco))
    lm=d1 if abs(d1-d2)<1e-9 else (d1-d2)/math.log(d1/d2)
    add('isi',dict(tip=tip,mh=mh,mc=mc,Thi=Thi,Tci=Tci,U=U,A=A),{'main':U*A*lm/1000,'Sıcak çıkış':Tho,'Soğuk çıkış':Tco},1e-6)
# ---- ısıl direnç
for _ in range(10):
    geo=random.choice(['Düzlem duvar','Silindir (boru)']); nl=random.choice(['1','2','3']); t=[random.uniform(5,200) for _ in range(3)]; k=[random.uniform(.03,50) for _ in range(3)]
    Ti,To,hi,ho=random.uniform(20,200),random.uniform(-20,20),random.uniform(5,500),random.uniform(5,100); Aw=random.uniform(1,20); r1=random.uniform(5,100); Lc=random.uniform(.5,10)
    n=int(nl)
    if geo=='Düzlem duvar': R=1/(hi*Aw)+sum(t[i]/1000/(k[i]*Aw) for i in range(n))+1/(ho*Aw)
    else:
        r=r1/1000; R=1/(hi*2*math.pi*r*Lc)
        for i in range(n): r2=r+t[i]/1000; R+=math.log(r2/r)/(2*math.pi*k[i]*Lc); r=r2
        R+=1/(ho*2*math.pi*r*Lc)
    add('duvar',dict(geo=geo,nl=nl,t1=t[0],t2=t[1],t3=t[2],k1=k[0],k2=k[1],k3=k[2],Ti=Ti,To=To,hi=hi,ho=ho,Aw=Aw,r1=r1,Lc=Lc),{'main':(Ti-To)/R},1e-9)
# ---- buhar
for _ in range(25):
    P=random.choice([random.uniform(1,100),random.uniform(100,16000),random.uniform(16600,90000)]); T=random.uniform(1,790)
    w=IAPWS97(P=P/1000,T=T+273.15)
    if w.region not in (1,2): continue
    add('buhar',dict(by='Basınç + sıcaklık',P=P,T=T),{'main':w.h,'Entropi, s':w.s,'Özgül hacim, v':w.v},1e-7)
for _ in range(20):
    P=random.uniform(1,16000); Ts=IAPWS97(P=P/1000,x=0).T
    mode=random.choice(['liq','mix','vap'])
    if mode=='liq': T=random.uniform(275,Ts-1); w=IAPWS97(P=P/1000,T=T); h,s=w.h,w.s; xq=None
    elif mode=='mix': xq=random.random(); w=IAPWS97(P=P/1000,x=xq); h,s=w.h,w.s
    else:
        T=random.uniform(Ts+1,min(1073,Ts+400)); w=IAPWS97(P=P/1000,T=T); h,s=w.h,w.s; xq=None
    ref={'main':h,'Sıcaklık':w.T-273.15}
    if xq is not None: ref['Kuruluk derecesi, x']=xq
    add('buhar',dict(by='Basınç + entalpi',P=P,h=h),ref,2e-6)
    add('buhar',dict(by='Basınç + entropi',P=P,s=s),ref,2e-6)
for _ in range(10):
    T=random.uniform(.5,349); x=random.random(); w=IAPWS97(T=T+273.15,x=x)
    add('buhar',dict(by='Sıcaklık (doymuş)',T=T,x=x),{'main':w.h,'Basınç':w.P*1000},1e-6)
# ---- gaz çevrimleri
k,cp=1.4,1.005; cv=cp/k
for _ in range(6):
    r=random.uniform(4,12); qin=random.uniform(500,2500)
    add('cevrim',dict(cyc='Otto',r=r,qin=qin),{'main':(1-1/r**(k-1))*100},1e-9)
    rc=random.uniform(1.2,min(3,r-.5)); r2=random.uniform(12,22)
    add('cevrim',dict(cyc='Diesel',r=r2,rc=rc),{'main':(1-(rc**k-1)/(k*r2**(k-1)*(rc-1)))*100},1e-9)
    rp=random.uniform(4,20); T3=random.uniform(1000,1600); ec=random.uniform(.8,1); et=random.uniform(.8,1); T1=300
    T2=T1+(T1*rp**((k-1)/k)-T1)/ec; T4=T3-et*(T3-T3/rp**((k-1)/k))
    if T3>T2: add('cevrim',dict(cyc='Brayton',rp=rp,T3=T3,etc=ec,ett=et),{'main':((T3-T4)-(T2-T1))/(T3-T2)*100},1e-9)
# ---- kesit
for _ in range(10):
    b,h,tf,tw=random.uniform(50,300),random.uniform(80,600),random.uniform(4,20),random.uniform(3,12)
    add('kesit',dict(sh='I profil',b=b,h=h,tf=tf,tw=tw),{'main':(b*h**3-(b-tw)*(h-2*tf)**3)/12/1e4},1e-9)
    # T profil: bağımsız hesap
    A1=tw*(h-tf); y1=(h-tf)/2; A2=b*tf; y2=h-tf/2; yb=(A1*y1+A2*y2)/(A1+A2)
    I=tw*(h-tf)**3/12+A1*(y1-yb)**2+b*tf**3/12+A2*(y2-yb)**2
    add('kesit',dict(sh='T profil',b=b,h=h,tf=tf,tw=tw),{'main':I/1e4,'Ağırlık merkezi, ȳ (alttan)':yb},1e-9)
    D=random.uniform(20,200); t=random.uniform(1,D/2-1)
    add('kesit',dict(sh='Boru',d=D,t=t),{'main':math.pi*(D**4-(D-2*t)**4)/64/1e4},1e-9)
# ---- kiriş: kapalı formlar + bağımsız süperpozisyon
E,I=210,1943; EI=E*1e9*I*1e-8
for _ in range(8):
    L=random.uniform(1,10); P=random.uniform(1,50); w=random.uniform(1,20); a=random.uniform(0,L)
    add('kiris',dict(sup='Basit mesnetli',L=L,P=P,a=L/2,w=0),{'En büyük sehim':P*1e3*L**3/(48*EI)*1e3,'En büyük moment':P*L/4},2e-5)
    add('kiris',dict(sup='Basit mesnetli',L=L,P=0,a=a,w=w),{'En büyük sehim':5*w*1e3*L**4/(384*EI)*1e3,'En büyük moment':w*L*L/8},2e-5)
    add('kiris',dict(sup='Konsol (ankastre)',L=L,P=P,a=L,w=0),{'En büyük sehim':P*1e3*L**3/(3*EI)*1e3},2e-5)
    add('kiris',dict(sup='Konsol (ankastre)',L=L,P=0,a=a,w=w),{'En büyük sehim':w*1e3*L**4/(8*EI)*1e3},2e-5)
    # basit mesnet, keyfi a'da P + yayılı: analitik elastik eğri (süperpozisyon)
    x=np.linspace(0,L,200001); b=L-a
    yP=np.where(x<=a, P*1e3*b*x*(L**2-b**2-x**2)/(6*EI*L), P*1e3*a*(L-x)*(L**2-a**2-(L-x)**2)/(6*EI*L))
    yw=w*1e3*x*(L**3-2*L*x**2+x**3)/(24*EI)
    add('kiris',dict(sup='Basit mesnetli',L=L,P=P,a=a,w=w),{'En büyük sehim':float(np.max(yP+yw))*1e3},2e-5)

# ---- yorulma: bağımsız referans (Marin faktörleri, Neuber, Goodman/Soderberg/Gerber kök bulma ile)
SURF={'Parlatılmış':1,'İnce taşlanmış':1.6,'Taşlanmış':4,'İnce tornalanmış / frezelenmiş':6.3,'Tornalanmış':16,'Kaba tornalanmış':40,'Soğuk çekilmiş':(4.51,-.265),'Sıcak haddelenmiş (kabuklu)':(57.7,-.718),'Dövülmüş (kabuklu)':(272,-.995),'Rz değerini gir':None}
RELI={'%50':1,'%90':.897,'%95':.868,'%99':.814,'%99,9':.753}
for _ in range(60):
    Rm=random.uniform(380,1500); Re=Rm*random.uniform(.5,.9); yuk=random.choice(['Eğilme','Eksenel','Burulma']); yuz=random.choice(list(SURF)); d=random.uniform(5,200); gv=random.choice(list(RELI))
    cm=random.choice(['Kt ve r ile hesapla','βk doğrudan gir','Çentiksiz']); Kt=random.uniform(1,3); r=random.uniform(.2,5); bk=random.uniform(1,2.5)
    dr=random.choice(['Tam değişken','Titreşimli (σmin = 0)','Genel (σmax, σmin)']); sa_in=random.uniform(10,200); smax=random.uniform(20,400); smin=random.uniform(-300,smax)
    Rz=random.uniform(.5,100); S_=SURF[yuz]
    if isinstance(S_,tuple): b1=min(1,S_[0]*Rm**S_[1])
    else:
        z=Rz if S_ is None else S_; b1=min(1,1-.22*math.log10(max(z,1))*(math.log10(Rm/20)-1))
    b2=1 if yuk=='Eksenel' or d<=2.79 else min(1,1.24*d**-.107 if d<=51 else 1.51*d**-.157)
    kc={'Eğilme':1,'Eksenel':.85,'Burulma':.59}[yuk]; ke=RELI[gv]; sD0=.5*Rm if Rm<=1400 else 700
    if cm=='Kt ve r ile hesapla':
        S=Rm*0.145037738
        rin=r/25.4
        sqa=(.190-2.51e-3*S+1.35e-5*S**2-2.67e-8*S**3) if yuk=='Burulma' else (.246-3.08e-3*S+1.51e-5*S**2-2.67e-8*S**3)
        K=1+(Kt-1)/(1+sqa/math.sqrt(rin))
    elif cm=='βk doğrudan gir': K=bk
    else: K=1
    sD=b1*b2*kc*ke*sD0/K
    if dr=='Tam değişken': mx,mn=sa_in,-sa_in
    elif dr.startswith('Titreşimli'): mx,mn=smax,0
    else: mx,mn=smax,smin
    sa=(mx-mn)/2; sm=(mx+mn)/2; Rt=.67*Rm if yuk=='Burulma' else Rm; Yt=.577*Re if yuk=='Burulma' else Re
    if sm<=0: nG=nS=nGe=sD/sa
    else:
        nG=brentq(lambda n:n*sa/sD+n*sm/Rt-1,1e-6,1e6); nS=brentq(lambda n:n*sa/sD+n*sm/Yt-1,1e-6,1e6); nGe=brentq(lambda n:n*sa/sD+(n*sm/Rt)**2-1,1e-6,1e6)
    nY=Yt/(sa+abs(sm)); sy='τ' if yuk=='Burulma' else 'σ'
    add('yorulma',dict(Rm=Rm,Re=Re,yuk=yuk,yuz=yuz,Rz=Rz,d=d,gv=gv,cm=cm,Kt=Kt,r=r,bk=bk,dr=dr,sa=sa_in,smax=smax,smin=smin),{'main':nG,'Soderberg, n':nS,'Gerber, n':nGe,'Akma güvenliği, n_ak':nY,f'Parçanın sürekli mukavemeti, {sy}D':sD,'Çentik etki faktörü, βk':K},1e-7)
# ---- yorulmalı mil: bağımsız referans (brentq ile çap)
for _ in range(30):
    Rm=random.uniform(400,1300); Re=Rm*random.uniform(.55,.9); yuz=random.choice([k for k in SURF if k!='Rz değerini gir']); gv=random.choice(list(RELI)); Ktb=random.uniform(1,3); Ktt=random.uniform(1,3); r=random.uniform(.3,4)
    Ma,Mm,Ta,Tm=[random.choice([0,random.uniform(5,800)]) for _ in range(4)]; nn=random.uniform(1.2,3)
    if Ma+Mm+Ta+Tm==0: Ma=100
    S_=SURF[yuz]; b1=min(1,S_[0]*Rm**S_[1]) if isinstance(S_,tuple) else min(1,1-.22*math.log10(max(S_,1))*(math.log10(Rm/20)-1))
    S=Rm*0.145037738; rin=r/25.4
    qa=lambda t:(.190-2.51e-3*S+1.35e-5*S**2-2.67e-8*S**3) if t else (.246-3.08e-3*S+1.51e-5*S**2-2.67e-8*S**3)
    Kf=1+(Ktb-1)/(1+qa(0)/math.sqrt(rin)); Kfs=1+(Ktt-1)/(1+qa(1)/math.sqrt(rin))
    def nf(dmm):
        b2=min(1,1.24*dmm**-.107 if dmm<=51 else 1.51*dmm**-.157); Se=b1*b2*RELI[gv]*(.5*Rm if Rm<=1400 else 700)*1e6; dm=dmm/1000
        sa=Kf*32*Ma/(math.pi*dm**3); sm=Kf*32*Mm/(math.pi*dm**3); ta=Kfs*16*Ta/(math.pi*dm**3); tm=Kfs*16*Tm/(math.pi*dm**3)
        return 1/(math.hypot(sa,math.sqrt(3)*ta)/Se+math.hypot(sm,math.sqrt(3)*tm)/(Rm*1e6))
    dreq=brentq(lambda x:nf(x)-nn,1,2000,xtol=1e-12)
    add('milyor',dict(Rm=Rm,Re=Re,yuz=yuz,gv=gv,Ktb=Ktb,Ktt=Ktt,r=r,Ma=Ma,Mm=Mm,Ta=Ta,Tm=Tm,n=nn),{'main':dreq},1e-7)
# ---- kama
KAMA=[[6,8,2,2,1.2,1],[8,10,3,3,1.8,1.4],[10,12,4,4,2.5,1.8],[12,17,5,5,3,2.3],[17,22,6,6,3.5,2.8],[22,30,8,7,4,3.3],[30,38,10,8,5,3.3],[38,44,12,8,5,3.3],[44,50,14,9,5.5,3.8],[50,58,16,10,6,4.3],[58,65,18,11,7,4.4],[65,75,20,12,7.5,4.9],[75,85,22,14,9,5.4],[85,95,25,14,9,5.4],[95,110,28,16,10,6.4],[110,130,32,18,11,7.4],[130,150,36,20,12,8.4]]
for _ in range(15):
    d=random.uniform(7,149); T=random.uniform(5,3000); tip=random.choice(['A (yuvarlak uçlu)','B (düz uçlu)']); k=[q for q in KAMA if q[0]<d<=q[1]][0]; L=k[2]+random.uniform(5,200); pem=random.uniform(50,150); tem=random.uniform(40,100)
    Lt=L-k[2] if tip[0]=='A' else L; F=2*T/(d/1000); p=F/((k[3]-k[4])*Lt)
    add('kama',dict(T=T,d=d,tip=tip,L=L,pem=pem,tem=tem),{'main':p,'Kesme gerilmesi, τ':F/(k[2]*Lt)},1e-9)
# ---- cıvata
BD={3:.5,4:.7,5:.8,6:1,8:1.25,10:1.5,12:1.75,14:2,16:2,18:2.5,20:2.5,22:2.5,24:3,27:3,30:3.5,33:3.5,36:4,42:4.5,48:5}
CLSp={'4.6':(225,225),'4.8':(310,310),'5.6':(280,280),'5.8':(380,380),'8.8':(580,600),'10.9':(830,830),'12.9':(970,970)}
for _ in range(15):
    d=random.choice(list(BD)); P_=BD[d]; d2=d-.649519*P_; d3=d-1.226869*P_; As=math.pi/4*((d2+d3)/2)**2
    cls=random.choice(list(CLSp)); Sp=CLSp[cls][1 if d>16 else 0]; bt=random.choice(['Sökülebilir (Fi = 0,75·Fp)','Kalıcı (Fi = 0,90·Fp)']); K=random.uniform(.12,.3); Pk=random.uniform(.5,100); C=random.uniform(.1,.6)
    Fi=(.9 if bt.startswith('Kalıcı') else .75)*As*Sp; P=Pk*1000
    add('civata',dict(m=f'M{d}',cls=cls,bt=bt,K=K,P=Pk,C=C),{'main':K*Fi*d/1000,'Yük güvenliği, n_L':(As*Sp-Fi)/(C*P),'Ayrılma güvenliği, n₀':Fi/(P*(1-C))},2e-4)
# ---- rulman
A1={'%90':1,'%95':.64,'%96':.55,'%97':.47,'%98':.37,'%99':.25}
for _ in range(15):
    tip=random.choice(['Bilyalı (p = 3)','Makaralı (p = 10/3)']); p=3 if tip[0]=='B' else 10/3; C=random.uniform(5,300); Fr=random.uniform(.5,50); Fa=random.uniform(0,20); X=random.uniform(.4,1); Y=random.uniform(0,2); fd=random.uniform(1,2); n=random.uniform(50,6000); gv=random.choice(list(A1)); Lh=random.uniform(1000,100000)
    P=fd*(X*Fr+Y*Fa); L=A1[gv]*(C/P)**p*1e6/(60*n); Cr=brentq(lambda c:A1[gv]*(c/P)**p*1e6/(60*n)-Lh,1e-6,1e9,xtol=1e-12)
    add('rulman',dict(tip=tip,C=C,Fr=Fr,Fa=Fa,X=X,Y=Y,fd=fd,n=n,gv=gv,Lh=Lh),{'main':L,'Gereken dinamik yük sayısı':Cr},1e-8)
# ---- dişli (Lewis tablosu ile doğrusal enterpolasyon)
LW=[(12,.245),(13,.261),(14,.277),(15,.290),(16,.296),(17,.303),(18,.309),(19,.314),(20,.322),(21,.328),(22,.331),(24,.337),(26,.346),(28,.353),(30,.359),(34,.371),(38,.384),(43,.397),(50,.409),(60,.422),(75,.435),(100,.447),(150,.460),(300,.472),(400,.480)]
for _ in range(15):
    Pw=random.uniform(.5,200); n1=random.uniform(100,3000); m=random.choice([1,1.5,2,2.5,3,4,5,6,8]); z1=random.randint(12,60); z2=random.randint(z1,200); al=random.choice([14.5,20,25]); b=random.uniform(8,16)*m; pr=random.choice(['Frezelenmiş','Azdırılmış / planyalanmış','Taşlanmış']); sem=random.uniform(80,300)
    Y=float(np.interp(z1,[q[0] for q in LW],[q[1] for q in LW])); d1=m*z1; T1=Pw*1000/(2*math.pi*n1/60); Ft=2*T1/(d1/1000); V=math.pi*d1/1000*n1/60
    Kv=(3.05+V)/3.05 if pr=='Frezelenmiş' else (math.sqrt((5.56+math.sqrt(V))/5.56) if pr=='Taşlanmış' else (6.1+V)/6.1)
    ZEv=random.choice([('Çelik – çelik',189.8),('Çelik – dökme demir',165.4),('Dökme demir – dökme demir',146.0)]); ar_=math.radians(al); ii=z2/z1; pH=ZEv[1]*math.sqrt(2/(math.sin(ar_)*math.cos(ar_)))*math.sqrt(Kv*Ft*(ii+1)/(b*m*z1*ii))
    add('disli',dict(Pw=Pw,n1=n1,m=m,z1=z1,z2=z2,al=al,b=b,pr=pr,sem=sem,mc=ZEv[0],pem=600),{'Yüzey basıncı (Hertz), p_H':pH,'main':Kv*Ft/(b*m*Y),'Radyal kuvvet, Fr':Ft*math.tan(math.radians(al)),'Eksen aralığı, a':m*(z1+z2)/2},1e-9)
# ---- yay
YM={'Yay çeliği teli (piyano teli)':(2211,.145,.45),'Yağda sertleştirilmiş tel':(1855,.187,.50),'Soğuk çekilmiş tel':(1783,.190,.45),'Krom-vanadyum':(2005,.168,.50),'Krom-silisyum':(1974,.108,.50)}
for _ in range(15):
    dw=random.uniform(.5,12); D=dw*random.uniform(3,15); na=random.uniform(2,30); mal=random.choice(list(YM)); G=random.uniform(75,82); F=random.uniform(1,3000)
    C=D/dw; Kw=(4*C-1)/(4*C-4)+.615/C; tau=Kw*8*F*D/(math.pi*dw**3); A,mm,f=YM[mal]
    add('yay',dict(dw=dw,D=D,na=na,mal=mal,G=G,F=F),{'main':tau,'Yay katsayısı, k':G*1000*dw**4/(8*D**3*na),'Güvenlik katsayısı, n':f*A/dw**mm/tau},1e-9)
# ---- kaynak
EL={'E35 / E60 (Rm ≈ 420 MPa)':420,'E42 / E70 (Rm ≈ 490 MPa)':490,'E50 / E80 (Rm ≈ 550 MPa)':550}
for _ in range(15):
    tur=random.choice(['Köşe kaynağı (kesme)','Alın kaynağı (çekme)']); h=random.uniform(3,25); L=random.uniform(20,1000); F=random.uniform(1,800); el=random.choice(list(EL)); Reb=random.choice([235,275,355])
    a=.707*h if tur[0]=='K' else h; s=F*1000/(a*L); sem=min(.3*EL[el],.4*Reb) if tur[0]=='K' else .6*Reb
    add('kaynak',dict(yon='Amerikan kaynakları (0,707·h, elektrot)',tur=tur,h=h,L=L,F=F,el=el,Reb=Reb),{'main':s,'Güvenlik, n':sem/s},1e-9)
# ---- burkulma
BK={'İki ucu mafsallı (K = 1)':1,'Ankastre – serbest (K = 2)':2,'Ankastre – mafsallı (K = 0,7)':.7,'İki ucu ankastre (K = 0,5)':.5}
for _ in range(15):
    mes=random.choice(list(BK)); L=random.uniform(.3,8); ks=random.choice(['Dolu daire','Boru','Dikdörtgen']); dd=random.uniform(10,200); tt=random.uniform(1,dd*.4); bb=random.uniform(10,150); hh=random.uniform(10,150); E=random.uniform(70,210); Re=random.uniform(150,700); F=random.uniform(1,500)
    if ks=='Dolu daire': A=math.pi*dd**2/4; I=math.pi*dd**4/64
    elif ks=='Boru': di=dd-2*tt; A=math.pi*(dd**2-di**2)/4; I=math.pi*(dd**4-di**4)/64
    else: A=bb*hh; I=min(bb*hh**3,hh*bb**3)/12
    lam=BK[mes]*L*1000/math.sqrt(I/A); Em=E*1000; l0=math.pi*math.sqrt(2*Em/Re); s=math.pi**2*Em/lam**2 if lam>=l0 else Re-(Re*lam/(2*math.pi))**2/Em
    add('burkulma',dict(yon='Johnson (Amerikan kaynakları)',mes=mes,L=L,ks=ks,dd=dd,tt=tt,bb=bb,hh=hh,E=E,Re=Re,F=F),{'main':s*A/1000,'Narinlik derecesi, λ':lam},1e-9)
TT={'S235 (St 37)':(310,1.14,105,0),'E295 / E335 (St 50, St 60)':(335,.62,89,0),'Nikel çeliği (%5 Ni)':(470,2.3,86,0),'Dökme demir (GG)':(776,12,80,.053),'Ahşap (iğne yapraklı)':(29.3,.194,100,0)}
for _ in range(20):
    mes=random.choice(list(BK)); L=random.uniform(.3,5); ks=random.choice(['Dolu daire','Boru']); dd=random.uniform(20,200); tt=random.uniform(1,dd*.4); E=random.uniform(70,210); Re=235; F=random.uniform(1,500); tm=random.choice(list(TT))
    if ks=='Dolu daire': A=math.pi*dd**2/4; I=math.pi*dd**4/64
    else: di=dd-2*tt; A=math.pi*(dd**2-di**2)/4; I=math.pi*(dd**4-di**4)/64
    a_,b_,l0,c_=TT[tm]; lam=BK[mes]*L*1000/math.sqrt(I/A); s=math.pi**2*E*1000/lam**2 if lam>=l0 else a_-b_*lam+c_*lam**2
    add('burkulma',dict(yon='Tetmajer (DIN, Türk kaynakları)',tm=tm,mes=mes,L=L,ks=ks,dd=dd,tt=tt,bb=10,hh=10,E=E,Re=Re,F=F),{'main':s*A/1000,'Narinlik derecesi, λ':lam},1e-9)
# ---- mohr (özdeğer ile)
for _ in range(15):
    sx,sy,txy=[random.uniform(-300,300) for _ in range(3)]; th=random.uniform(-90,90)
    ev=np.linalg.eigvalsh(np.array([[sx,txy],[txy,sy]])); tr=math.radians(th); Q=np.array([[math.cos(tr),math.sin(tr)],[-math.sin(tr),math.cos(tr)]]); Sp=Q@np.array([[sx,txy],[txy,sy]])@Q.T
    add('mohr',dict(sx=sx,sy=sy,txy=txy,th=th,Re=250),{'main':ev[1],'En küçük asal gerilme, σ₂':ev[0],f'σx′ (θ = {("%g"%th).replace(".",",")}°)' if False else 'Düzlem içi en büyük kayma, τmax':(ev[1]-ev[0])/2},1e-9)
# ---- basınçlı kap
for _ in range(15):
    tip=random.choice(['Silindir (kapalı uçlu)','Küre']); p=random.uniform(.1,60); Di=random.uniform(20,3000); tk=random.uniform(1,Di*.3); Re=random.uniform(200,900); ez=random.uniform(.7,1); nn_=random.uniform(1.5,4)
    ri=Di/2; ro=ri+tk
    if tip[0]=='S':
        sth=p*Di/(2*tk*ez); sl=sth/2; vm=math.sqrt(sth**2-sth*sl+sl**2)
        a=p*ri**2/(ro**2-ri**2); th_=a*(1+ro**2/ri**2); rr=-p; ll=a
    else:
        sth=p*Di/(4*tk*ez); vm=sth; a=p*ri**3/(ro**3-ri**3); th_=a*(1+ro**3/(2*ri**3)); rr=-p; ll=th_
    vmL=math.sqrt(((th_-ll)**2+(ll-rr)**2+(rr-th_)**2)/2)
    add('kap',dict(tip=tip,p=p,Di=Di,t=tk,Re=Re,ez=ez,n=nn_),{'main':sth,'Güvenlik (ince cidar)':Re/vm,'Güvenlik (Lamé)':Re/vmL},1e-9)
# ---- kanatçık (taşınımlı uç: ODE sınır değer çözümü ile)
from scipy.integrate import solve_bvp
for _ in range(12):
    tip=random.choice(['Dikdörtgen (düz)','İğne (silindirik)']); L=random.uniform(5,120); tk=random.uniform(.5,10); w=random.uniform(10,100); k=random.uniform(10,400); h=random.uniform(5,300); Tb=random.uniform(40,300); Ti=random.uniform(-10,35); uc=random.choice(['Taşınımlı uç','Yalıtılmış uç','Düzeltilmiş boy (Lc)'])
    Lm=L/1000; t_=tk/1000; w_=w/1000; Ac=w_*t_ if tip[0]=='D' else math.pi*t_**2/4; P=2*(w_+t_) if tip[0]=='D' else math.pi*t_; m2=h*P/(k*Ac); tb=Tb-Ti
    Le=Lm if uc!='Düzeltilmiş boy (Lc)' else (Lm+t_/2 if tip[0]=='D' else Lm+t_/4)
    xs=np.linspace(0,Le,200)
    def bc(ya,yb): return np.array([ya[0]-tb, yb[1]+(h/k*yb[0] if uc=='Taşınımlı uç' else 0)])
    sol=solve_bvp(lambda x,y:np.vstack([y[1],m2*y[0]]),bc,xs,np.vstack([np.full_like(xs,tb*.5),np.zeros_like(xs)]),tol=1e-10,max_nodes=100000)
    q=-k*Ac*sol.sol(0)[1]
    add('kanatcik',dict(tip=tip,L=L,t=tk,w=w,k=k,h=h,Tb=Tb,Ti=Ti,uc=uc),{'main':q},1e-5)
# ---- rejeneratif Rankine (iapws)
for _ in range(10):
    Ph=random.uniform(3,15); T5=random.uniform(420,600); Pl=random.uniform(.005,.05); Pf=math.exp(random.uniform(math.log(Pl*3),math.log(Ph/3))); ett=random.choice([1,random.uniform(.8,.95)]); etp=random.choice([1,random.uniform(.75,.95)])
    if T5+273.15<=IAPWS97(P=Ph,x=0).T+5: T5=IAPWS97(P=Ph,x=0).T-273.15+60
    w1=IAPWS97(P=Pl,x=0); h2=w1.h+w1.v*(Pf-Pl)*1000/etp; w3=IAPWS97(P=Pf,x=0); h4=w3.h+w3.v*(Ph-Pf)*1000/etp; w5=IAPWS97(P=Ph,T=T5+273.15)
    h6s=IAPWS97(P=Pf,s=w5.s).h; h6=w5.h-ett*(w5.h-h6s); s6=IAPWS97(P=Pf,h=h6).s; h7s=IAPWS97(P=Pl,s=s6 if ett<1 else w5.s).h; h7=h6-ett*(h6-h7s) if ett<1 else h7s
    y=(w3.h-h2)/(h6-h2); wt=(w5.h-h6)+(1-y)*(h6-h7); wp=(1-y)*(h2-w1.h)+(h4-w3.h); eta=(wt-wp)/(w5.h-h4)
    add('rejen',dict(Ph=Ph*1000,T5=T5,Pf=Pf*1000,Pl=Pl*1000,ett=ett,etp=etp,Wn=100),{'main':eta*100,'Buhar alma oranı, y':y},2e-5)
# ---- psikrometri
for _ in range(20):
    T=random.uniform(5,60); phi=random.uniform(15,100); P=random.uniform(70,105)
    Ps=IAPWS97(T=T+273.15,x=0).P*1000; Pv=phi/100*Ps; w=.622*Pv/(P-Pv)
    def f(Tw):
        Pw=IAPWS97(T=Tw+273.15,x=0).P*1000; ws=.622*Pw/(P-Pw); return ((2501-2.326*Tw)*ws-1.006*(T-Tw))/(2501+1.86*T-4.186*Tw)-w
    if f(.02)>0: continue
    Twb=brentq(f,.02,T,xtol=1e-12) if phi<99.99 else T
    add('psiko',dict(T=T,phi=phi,P=P),{'main':w*1000,'Entalpi, h':1.005*T+w*(2501+1.82*T),'Yaş termometre sıcaklığı, T_yt':Twb},1e-4)
# ---- kiriş iki tekil yük (süperpozisyon)
for _ in range(10):
    L=random.uniform(1,10); P=random.uniform(1,50); P2=random.uniform(1,50); w=random.uniform(0,20); a=random.uniform(0,L); a2=random.uniform(0,L)
    x=np.linspace(0,L,200001)
    def yp(P_,a_):
        b=L-a_; return np.where(x<=a_, P_*1e3*b*x*(L**2-b**2-x**2)/(6*EI*L), P_*1e3*a_*(L-x)*(L**2-a_**2-(L-x)**2)/(6*EI*L))
    yt=yp(P,a)+yp(P2,a2)+w*1e3*x*(L**3-2*L*x**2+x**3)/(24*EI)
    RB=(P*a+P2*a2+w*L*L/2)/L
    add('kiris',dict(sup='Basit mesnetli',L=L,P=P,a=a,w=w,P2=P2,a2=a2),{'En büyük sehim':float(np.max(yt))*1e3,'Mesnet tepkisi, R_B':RB},3e-5)
# ---- hidrostatik kapak (sayısal integral)
from scipy.integrate import quad
for _ in range(12):
    H=random.uniform(.5,6); b=random.uniform(.5,4); r1=random.uniform(600,1400); r2=random.uniform(600,1400); h1=random.uniform(.1,8); h2=random.uniform(.1,8)
    M=lambda r,h: quad(lambda z: r*9.81*b*max(h-z,0)*z,0,H,points=[min(h,H)])[0]
    add('kapak',dict(H=H,b=b,r1=r1,h1=h1,r2=r2,h2=h2,mod='Kuvvet ve moment'),{'main':(M(r1,h1)-M(r2,h2))/1000},1e-7)
    hs=brentq(lambda h:M(r1,h)-M(r2,h2),1e-9,200)
    add('kapak',dict(H=H,b=b,r1=r1,h1=1,r2=r2,h2=h2,mod='Açılma derinliğini bul (sol sıvı)'),{'main':hs},1e-6)
# ---- dirsek (vektörel momentum)
for _ in range(12):
    md=random.uniform(1,200); rho=random.uniform(700,1200); D1=random.uniform(2,40); D2=random.uniform(2,40); th=random.uniform(10,180); dz=random.uniform(-2,2); W_=random.uniform(0,500); P2=random.uniform(0,200); bt=random.uniform(1,1.05)
    A1=math.pi*(D1/100)**2/4; A2=math.pi*(D2/100)**2/4; V1=md/(rho*A1); V2=md/(rho*A2); P1=P2*1000+rho*(V2**2-V1**2)/2+rho*9.81*dz
    e2=np.array([math.cos(math.radians(th)),math.sin(math.radians(th))]); e1=np.array([1.0,0.0])
    R=bt*md*(V2*e2-V1*e1)-P1*A1*e1+P2*1000*A2*e2+np.array([0,W_])
    add('dirsek',dict(md=md,rho=rho,D1=D1,D2=D2,th=th,dz=dz,Wt=W_,P2=P2,bt=bt),{'main':float(np.linalg.norm(R)),'Giriş gösterge basıncı, P₁':P1/1000},1e-8)
# ---- ısı üretimli iletim (BVP)
for _ in range(12):
    geo=random.choice(['Düzlem duvar (bir yüzü yalıtılmış)','Düzlem duvar (iki yüzü aynı ortamda)','Silindir (tel)','Küre']); Lmm=random.uniform(1,300); g=random.uniform(1e3,1e8); k=random.uniform(1,400); bc=random.choice(['Ortam sıcaklığı ve h verili','Yüzey sıcaklığı verili']); Ti=random.uniform(0,300); h=random.uniform(5,5000); Ts=random.uniform(0,500)
    Lh=Lmm/1000/(2 if 'iki' in geo else 1); xmm=random.uniform(0,Lh*1000); m_=0 if geo.startswith('Düz') else (1 if geo.startswith('Sil') else 2)
    rs=np.linspace(1e-9,Lh,400)
    def ode(r,y): return np.vstack([y[1], -g/k - m_/r*y[1]])
    def bc_(ya,yb): return np.array([ya[1], (yb[0]-Ts) if bc=='Yüzey sıcaklığı verili' else (k*yb[1]+h*(yb[0]-Ti))])
    sol=solve_bvp(ode,bc_,rs,np.vstack([np.full_like(rs,300.0),np.zeros_like(rs)]),tol=1e-9,max_nodes=200000)
    add('isiuretim',dict(geo=geo,L=Lmm,x=xmm,g=g,k=k,bc=bc,Ti=Ti,h=h,Ts=Ts),{'main':float(sol.sol(1e-9)[0]),f'Sıcaklık (x = {("%s"%xmm)} mm)' if False else 'Yüzey sıcaklığı, T_s':float(sol.sol(Lh)[0])},1e-5)
# ---- birleşik yükleme (gerilme tensörü)
for _ in range(15):
    Do=random.uniform(5,200); Di=random.choice([0,random.uniform(0,Do*.95)]); N=random.uniform(-5e4,5e4); M=random.uniform(0,5000); T=random.uniform(0,5000); V=random.uniform(0,2e4); pt=random.choice(['Eğilmenin en büyük olduğu nokta (çekme tarafı)','Eğilmenin en büyük olduğu nokta (basma tarafı)','Tarafsız eksendeki nokta']); Sy=random.uniform(100,900)
    ro=Do/2; ri=Di/2; A=math.pi*(ro**2-ri**2); I=math.pi*(ro**4-ri**4)/4; J=2*I
    if pt.startswith('Tarafsız'):
        s=N/A; tau=T*1000*ro/J+V*(2/3)*(ro**3-ri**3)/(I*2*(ro-ri))
    else:
        s=N/A+(1 if 'çekme' in pt else -1)*M*1000*ro/I; tau=T*1000*ro/J
    ev=np.linalg.eigvalsh(np.array([[s,tau],[tau,0]]))
    add('bilesik',dict(Do=Do,Di=Di,N=N,M=M,T=T,V=V,pt=pt,Sy=Sy),{'main':math.sqrt(s*s+3*tau*tau),'Asal gerilme, σ₁':ev[1],'Tresca eşdeğer gerilmesi':ev[1]-ev[0]},1e-8)
# ---- ısıl direnç: küre
for _ in range(8):
    nl=random.choice(['1','2','3']); r1=random.uniform(5,300); t=[random.uniform(1,100) for _ in range(3)]; k=[random.uniform(.02,200) for _ in range(3)]; Ti=random.uniform(30,400); To=random.uniform(-20,30); hi=random.uniform(5,500); ho=random.uniform(5,100)
    r=r1/1000; R=1/(hi*4*math.pi*r*r)
    for i in range(int(nl)): r2=r+t[i]/1000; R+=(1/r-1/r2)/(4*math.pi*k[i]); r=r2
    R+=1/(ho*4*math.pi*r*r)
    add('duvar',dict(geo='Küre',nl=nl,r1=r1,t1=t[0],t2=t[1],t3=t[2],k1=k[0],k2=k[1],k3=k[2],Ti=Ti,To=To,hi=hi,ho=ho),{'main':(Ti-To)/R},1e-9)
# ---- soğutma çevrimi (CoolProp, ASHRAE referansı)
import CoolProp.CoolProp as CP
CP.set_reference_state('R134a','ASHRAE')
PS=lambda *a:CP.PropsSI(*a,'R134a')
for _ in range(15):
    Te=random.uniform(-30,10); Tc=random.uniform(Te+20,60); sh=random.choice([0,random.uniform(1,10)]); sc=random.choice([0,random.uniform(1,8)]); ek=random.choice([1,random.uniform(.7,.95)]); md=random.uniform(.01,.5); T0=random.uniform(Te+8,Tc-3); TL=random.uniform(Te+1,T0-2)
    Pe=PS('P','T',Te+273.15,'Q',1); Pc=PS('P','T',Tc+273.15,'Q',0)
    if sh>0: h1=PS('H','T',Te+sh+273.15,'P',Pe); s1=PS('S','T',Te+sh+273.15,'P',Pe)
    else: h1=PS('H','T',Te+273.15,'Q',1); s1=PS('S','T',Te+273.15,'Q',1)
    h2s=PS('H','P',Pc,'S',s1); h2=h1+(h2s-h1)/ek; s2=PS('S','P',Pc,'H',h2)
    h3=PS('H','T',Tc-sc+273.15,'Q',0); s3=PS('S','T',Tc-sc+273.15,'Q',0); h4=h3; s4=PS('S','P',Pe,'H',h4)
    qL=(h1-h4)/1000; w=(h2-h1)/1000; QH=md*(h2-h3)/1000; QL=md*qL; T0k=T0+273.15; TLk=TL+273.15
    Xt=T0k*md*(s2-s1)/1000+T0k*(md*(s3-s2)/1000+QH/T0k)+T0k*md*(s4-s3)/1000+T0k*(md*(s1-s4)/1000-QL/TLk)
    add('sogutma',dict(gir='Sıcaklıklarla',Te=Te,Tc=Tc,sh=sh,sc=sc,ek=ek,dm='Kütlesel debi',md=md,T0=T0,TL=TL),{'main':qL/w,'Toplam ekserji yıkımı':Xt,'Kompresör gücü, Ẇ_k':md*w},4e-3)
# ---- akım fonksiyonu (analitik türevlerle)
for _ in range(10):
    a,b,c,d_,e_=[round(random.uniform(-3,3),2) for _ in range(5)]; x0=round(random.uniform(-2,2),2); y0=round(random.uniform(-2,2),2)
    ue=f"{a}*x+{b}*y+{c}*x^2-{d_}*y^2"; ve=f"-{a}*y+{e_}*x+{d_}*x*y-2*{c}*x*y"
    u=a*x0+b*y0+c*x0**2-d_*y0**2; v=-a*y0+e_*x0+d_*x0*y0-2*c*x0*y0
    ux=a+2*c*x0; vy=-a+d_*x0-2*c*x0; uy=b-2*d_*y0; vx=e_+d_*y0-2*c*y0
    add('akim',dict(mod='Hız bileşenleri (u, v)',ue=ue,ve=ve,pe='',x0=x0,y0=y0,rho=1000,Lp=3),{'main':math.hypot(u,v),'Süreklilik, ∂u/∂x + ∂v/∂y':ux+vy,'Girdap, ω_z = ∂v/∂x − ∂u/∂y':vx-uy,'Basınç gradyanı, ∂P/∂x':-1000*(u*ux+v*uy)},1e-5)
for _ in range(15):
    tur=random.choice(['Köşe kaynağı (kesme)','Alın kaynağı (çekme)']); a=random.uniform(3,12); nd=random.choice([1,2,4]); L=random.uniform(2*a*nd+20,800); F=random.uniform(5,400); Reb=random.choice([235,275,355]); S=random.uniform(1.2,3); kal=random.choice(['Kontrollü / I. kalite (v₂ = 1)','Normal (v₂ = 0,8)'])
    v1=.65 if tur.startswith('Köşe') else .75; v2=1 if kal.startswith('Kontrollü') else .8; Lh=L-2*a*nd; s=F*1000/(a*Lh)
    add('kaynak',dict(yon='Türk kaynakları (a, v₁·v₂·σ_em)',tur=tur,aa=a,L=L,nd=nd,kal=kal,F=F,Reb=Reb,S=S),{'main':s,'Güvenlik oranı':v1*v2*Reb/S/s},1e-9)
# ---- eksantrik kaynak
for _ in range(10):
    F=random.uniform(1e3,2e5); al=random.uniform(0,90); L=random.uniform(20,800); h=random.uniform(30,400); b=random.uniform(10,200); a=random.uniform(3,20); Re=random.choice([235,260,355]); kal=random.choice(['I. kalite (v = 1,0)','II. kalite (v = 0,8)','III. kalite (v = 0,5)']); S=random.uniform(1.5,3)
    Fn=F*math.cos(math.radians(al)); Ft=F*math.sin(math.radians(al)); B=b+2*a; Hh=h+2*a; A=B*Hh-b*h; I=(B*Hh**3-b*h**3)/12
    sp=Fn/A+Ft*L/(I/(Hh/2)); tp=Ft/(2*a*h)
    add('kaynakek',dict(F=F,al=al,L=L,h=h,b=b,a=a,Re=Re,kal=kal,S=S),{'main':math.sqrt(sp*sp+tp*tp)},1e-9)
json.dump(cases,open('/tmp/cases.json','w'))
res=json.loads(subprocess.run(['node',__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'test_harness.js')],capture_output=True,text=True,check=True).stdout)
fails=0; by={}
for o in res:
    ref,tol,tool,v=refs[o['id']]; by.setdefault(tool,[0,0]); by[tool][0]+=1
    if o['err']: print('ERR',tool,v,o['err']); fails+=1; continue
    if o.get('svgok') is not True and 'svgok' in o: print('SVG',tool,o['svgok'],v); fails+=1
    for key,exp in ref.items():
        got=o['main'] if key=='main' else o['kpis'].get(key)
        if got is None or abs(got-exp)>tol*max(1,abs(exp)):
            print('FAIL',tool,key,got,exp,v); fails+=1; break
    else: by[tool][1]+=1
print({k:f'{p}/{n}' for k,(n,p) in by.items()}); print('TOPLAM HATA',fails,'/',len(res))
