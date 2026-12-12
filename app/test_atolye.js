const fs=require('fs');const D=__dirname+'/';const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));const document={querySelectorAll:()=>[]};
eval(fs.readFileSync(D+'lib.js','utf8')+fs.readFileSync(D+'tools.js','utf8')+`
let n=0,e=0;const ok=(lab,a,b,tol=1e-9)=>{n++;if(Math.abs(a-b)>tol*Math.max(1,Math.abs(b))){e++;console.log('FAIL',lab,a,b)}};
const H=(d,c,ES,EI)=>{const h=isoHole(d,c);ok(d+c+' ES',h.ES,ES);ok(d+c+' EI',h.EI,EI)},S=(d,c,es,ei)=>{const s=isoShaft(d,c);ok(d+c+' es',s.es,es);ok(d+c+' ei',s.ei,ei)};
H(50,'H7',25,0);S(50,'g6',-9,-25);H(25,'H7',21,0);S(25,'k6',15,2);S(30,'p6',35,22);S(100,'s6',93,71);S(60,'r6',60,41);
H(20,'K7',6,-15);H(20,'M7',0,-21);H(20,'N7',-7,-28);H(20,'P7',-14,-35);H(20,'S7',-27,-48);H(50,'F8',64,25);H(50,'G7',34,9);S(80,'f7',-30,-60);
H(40,'K6',3,-13);H(40,'M6',-4,-20);H(40,'N6',-12,-28);H(40,'P6',-21,-37);H(100,'R7',-38,-73);H(100,'S7',-58,-93);
S(10,'h6',0,-9);S(150,'e8',-85,-148);S(250,'d9',-170,-285);H(3,'N7',-4,-14);H(3,'K7',0,-10);S(40,'m6',25,9);S(40,'n6',33,17);S(500,'s6',292,252);
/* IT tablosu, ISO 286 formülüyle karşılaştırma (yuvarlama ±%8) */
const mult={5:7,6:10,7:16,8:25,9:40,10:64,11:100};let lo=1;ISO_R.forEach((hi,i)=>{const Dm=Math.sqrt(lo*hi),ii=0.45*Math.cbrt(Dm)+0.001*Dm;if(i>0)for(const g in mult){n++;const r=ISO_IT[g][i]/(mult[g]*ii);if(r<0.9||r>1.1){e++;console.log('IT?',g,hi,ISO_IT[g][i],mult[g]*ii)}}lo=hi});
/* ağırlık */
const ag=TOOLS.find(t=>t.id==='agirlik');const w=x=>ag.calc(Object.assign({mat:'Çelik (S235, C45…)',sh:'Yuvarlak dolu mil',d:50,a:40,b:10,t:3,L:1000,n:1},x)).main[1];
ok('mil50',w({}),Math.PI*.025**2*7850,1e-9);ok('sac2',w({sh:'Sac / levha',a:1000,t:2}),15.7,1e-9);ok('boru',w({sh:'Boru',d:60,t:3}),Math.PI/4*(0.06**2-0.054**2)*7850,1e-9);ok('alt',w({sh:'Altıgen dolu',a:30}),Math.sqrt(3)/2*0.03**2*7850,1e-9);
const tl=TOOLS.find(t=>t.id==='tolerans').calc({D:50,hc:'H7',sc:'g6'});ok('Cmax',tl.raw.Cmax,50);ok('Cmin',tl.raw.Cmin,9);
const ce=TOOLS.find(t=>t.id==='celik');for(const s of STEELS){const r=ce.calc({st:stLab(s)});n++;if(!r.table||r.table.rows.length!==STEELS.length){e++}}
console.log('ATÖLYE TEST',n,'hata',e);
let n2=0,e2=0;const ok2=(lab,a,b,tol)=>{n2++;if(Math.abs(a-b)>tol*Math.abs(b)){e2++;console.log('FAIL',lab,a,b)}};
/* sıkma torku: yaygın VDI tablo değerleri (8.8, μ = 0,12) — %5 içinde */
[[8,18.6,24.6],[10,29.6,49],[12,43.0,84],[16,80.9,206]].forEach(([d,F,M])=>{const r=boltTq(d,'8.8',.12,.9);ok2('FM'+d,r.FM/1000,F,.05);ok2('MA'+d,r.MA,M,.05)});
/* boru */
const bo=TOOLS.find(t=>t.id==='boruolcu');const r1=bo.calc({std:'ASME B36.10 Sch 40',dn:pipeLab(5),Q:10});ok2('DN50 sch40 di',r1.main[1],52.48,1e-6);
const r2=bo.calc({std:'TS EN 10255 orta seri (siyah / galvaniz)',dn:pipeLab(2),Q:1});ok2('DN25 EN di',r2.main[1],27.3,1e-6);
ok2('hız',r1.kpis.find(k=>k[0].startsWith('Ortalama'))[1],10/3600/(Math.PI*0.05248**2/4),1e-9);
/* pompa yasaları */
const py=TOOLS.find(t=>t.id==='pompayasa').calc({Q1:100,H1:30,P1:11,n1:2900,n2:2320,D1:200,D2:200});ok2('P2',py.main[1],11*0.8**3,1e-9);ok2('Q2',py.kpis[0][1],80,1e-9);ok2('H2',py.kpis[1][1],30*.64,1e-9);
const py2=TOOLS.find(t=>t.id==='pompayasa').calc({Q1:100,H1:30,P1:11,n1:2900,n2:2900,D1:200,D2:180});ok2('Q2d',py2.kpis[0][1],100*.9**3,1e-9);ok2('P2d',py2.main[1],11*.9**5,1e-9);
console.log('ATÖLYE-2 TEST',n2,'hata',e2);`);