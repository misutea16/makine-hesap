import json
def PA(i,n): return ((1+i)**n-1)/(i*(1+i)**n)
def npv(cf,i): return sum(c/(1+i)**t for t,c in enumerate(cf))
def irr(cf):
    lo,hi=-0.99,10
    for _ in range(300):
        m=(lo+hi)/2
        if npv(cf,lo)*npv(cf,m)<=0: hi=m
        else: lo=m
    return (lo+hi)/2
R={}
j=0.065/4; R['oran']=dict(iT=(1+j)**3-1, iy=(1+j)**12-1, r=((1+j)**12)/(1.146)-1)
R['tek']=dict(F=1000*1.2**6)
R['esit']=dict(P=1000*PA(.2,6),F=1000*((1.2**6-1)/.2))
R['arit']=dict(P=1000*((1.2**6-.2*6-1)/(.04*1.2**6)))
R['geo']=dict(P=sum(1000*1.1**(t-1)/1.2**t for t in range(1,7)))
R['geoaz']=dict(P=sum(1000*0.9**(t-1)/1.2**t for t in range(1,7)))
R['geoeq']=dict(P=sum(1000*1.2**(t-1)/1.2**t for t in range(1,7)))
cf=[-3500,1800,1680,560,1450,1340,1230]; R['nakit']=dict(npv=npv(cf,.2),irr=irr(cf))
# payback simple: cum -3500,-1700,-20,540 -> 2+20/560
R['nakit']['pbs']=2+20/560
d=[c/1.2**t for t,c in enumerate(cf)];cum=0
for t,x in enumerate(d):
    p=cum;cum+=x
    if t>0 and p<0<=cum: R['nakit']['pbd']=t-1+(-p)/x;break
i=(1+0.065/4)**3-1; A=500000/PA(i,40); R['kredi']=dict(A=A,rem=A*PA(i,16))
B=500000
for t in range(24): B=B*(1+i)-A
R['kredi']['remsim']=B
json.dump(R,open('eko_ref.json','w'))
