const fs=require('fs');const D=__dirname+'/';const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));const R=JSON.parse(fs.readFileSync(D+'imkt_ref.json'));
eval(fs.readFileSync(D+'lib.js','utf8')+fs.readFileSync(D+'tools.js','utf8')+`
let n=0,e=0;const ok=(l,a,b,t=1e-6)=>{n++;if(!(Math.abs(a-b)<=t*Math.max(1e-30,Math.abs(b)))){e++;console.log('FAIL',l,a,b)}};const T=id=>TOOLS.find(t=>t.id===id);const K=(r,s)=>r.kpis.find(k=>k[0].startsWith(s))[1];
const dr=x=>T('talasli').calc(Object.assign({op:'Delme',D:10,Vc:20,f:.1,ap:1,L:15,lg:3,lc:3,i:1,rpm:'500, 1200, 2000, 3000'},x));
let r=dr({});ok('nH',K(r,'Hesaplanan'),R.drillHSS.n);ok('nsH',K(r,'Seçilen'),500);ok('TH',r.main[1],R.drillHSS.T);r=dr({Vc:70});ok('nsW',K(r,'Seçilen'),2000);ok('TW',r.main[1],R.drillWC.T);
const dk=x=>T('dokum').calc(Object.assign({V:1000,LD:1,a:10,b:8,c:2,A:600,C:3.5,n:2,kr:1.25,rLD:1.5},x)).main[1];
ok('kure',dk({sh:'Küre'}),R.kure);ok('kup',dk({sh:'Küp'}),R.kup);ok('sil',dk({sh:'Silindir (L/D oranı)'}),R.sil);ok('ext',dk({sh:'Hacim ve alan biliniyor'}),R.kup);
const dr2=T('dokum').calc({sh:'Küp',V:1000,C:3.5,n:2,kr:1.25,rLD:1.5,LD:1,a:1,b:1,c:1,A:1});const Db=K(dr2,'Besleyici çapı'),H=1.5*Db,Mb=(Math.PI*Db*Db*H/4)/(Math.PI*Db*Db/2+Math.PI*Db*H);ok('riser',3.5*Mb**2,1.25*R.kup);
const y=T('yigma').calc({d0:5,Dh:8,h:2,K:600,n:.22,mu:.14});ok('h0',K(y,'Kalıptan'),R.yig.h0);ok('F',y.main[1]*1000,R.yig.F);
const ak=T('arkkaynak').calc({t:6,K:45,Iu:0,U:24,eta:.8,vk:150});ok('I6',ak.main[1],45*4.5);const ak3=T('arkkaynak').calc({t:3,K:35,Iu:200,U:24,eta:.8,vk:150});ok('I3',ak3.main[1],35*3.25);n++;if(!/üstünde/.test(ak3.tag)){e++;console.log('tag')}
const kf=T('kfick').calc({geo:KGEO[2],r1:1.5,r2:1.55,bc:'Doğrudan (kmol/m³)',C1:.00073,C2:0,D:4.5e-15,M:4,L:1,Ad:1,Lc:1,S:0,P1:0,P2:0});ok('he',kf.main[1],R.he);
const kc=T('kfick').calc({geo:KGEO[1],r1:1.25,r2:1.5,Lc:100,bc:'Doğrudan (kmol/m³)',C1:1.85e-4,C2:0,D:2.9e-13,M:1,L:1,Ad:1,S:0,P1:0,P2:0});ok('cyl',kc.main[1],R.cyl);
const kp=T('kfick').calc({geo:KGEO[0],L:.002,Ad:2,bc:'Çözünürlük ve kısmi basınçtan',S:.00312,P1:7.5,P2:0,D:5.3e-10,M:32,r1:1,r2:2,Lc:1,C1:0,C2:0});ok('plane',kp.main[1],5.3e-10*2*.00312*7.5/.002*32);
const g=T('kgecici');ok('erfc',g.calc({wi:.15,ws:1.2,D:4.8e-10,x:.5,mod:'Süre verilir, derişim bulunur',t:1,wh:0}).main[1],R.erfc,1e-5);ok('erft',g.calc({wi:.15,ws:1.2,D:4.8e-10,x:.5,mod:'Hedef derişim verilir, süre bulunur',t:1,wh:.6}).main[1],R.erft,1e-5);
const kb=T('kbuhar').calc({Ti:20,fi:60,To:0,fo:70,A:20,L1:20,P1:23,L2:100,P2:115,L3:0,P3:1,Mk:0});const pi=.6*2339.2,po=.7*611.2,Rt=.02/23e-12+.1/115e-12;ok('vap',K(kb,'Nem geçişi'),20*(pi-po)/Rt,3e-3);
const ev=T('kbuharlasma').calc({Ts:30,Ti:25,phi:50,P:101.325,A:.283,h:35});ok('Le',K(ev,'Lewis'),0.87,0.05);n++;if(!(ev.main[1]>0)){e++}
for(const t of TOOLS.filter(t=>t.course>=8)){const v=Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));const r=t.calc(v);n++;if(r.err||!r.main||!isFinite(r.main[1])){e++;console.log('FAIL default',t.id,r.err)}if(r.draw){n++;if(/NaN|undefined/.test(r.draw(640,260))){e++;console.log('draw',t.id)}}}
console.log('İMALAT+KÜTLE TEST',n,'hata',e);`);
