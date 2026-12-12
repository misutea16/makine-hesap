const fs=require('fs');const D=__dirname+'/';const STEAM=JSON.parse(fs.readFileSync(D+'steam.json')),IF97=JSON.parse(fs.readFileSync(D+'if97.json')),R134=JSON.parse(fs.readFileSync(D+'r134a.json'));const R=JSON.parse(fs.readFileSync(D+'eko_ref.json'));
eval(fs.readFileSync(D+'lib.js','utf8')+fs.readFileSync(D+'tools.js','utf8')+`
let n=0,e=0;const ok=(l,a,b,t=1e-7)=>{n++;if(!(Math.abs(a-b)<=t*Math.max(1,Math.abs(b)))){e++;console.log('FAIL',l,a,b)}};
const T=id=>TOOLS.find(t=>t.id===id);
const o=T('ekoran').calc({i0:6.5,p0:4,m:1,T:3,f:14.6});ok('iT',o.main[1]/100,R.oran.iT);ok('iy',o.kpis[2][1]/100,R.oran.iy);ok('r',o.kpis[3][1]/100,R.oran.r);
const f=x=>T('ekfaktor').calc(Object.assign({X:1000,g:10,i:20,n:6},x));
ok('tek',f({tip:EKSER[0]}).kpis[0][1],R.tek.F);ok('esitP',f({tip:EKSER[1]}).main[1],R.esit.P);ok('esitF',f({tip:EKSER[1]}).kpis[0][1],R.esit.F);
ok('arit',f({tip:EKSER[2]}).main[1],R.arit.P);ok('geo',f({tip:EKSER[3]}).main[1],R.geo.P);ok('geoaz',f({tip:EKSER[4]}).main[1],R.geoaz.P);ok('geoeq',f({tip:EKSER[3],g:20}).main[1],R.geoeq.P);
const k=T('eknakit').calc({nk:'-3500; 1800; 1680; 560; 1450; 1340; 1230',i:20});ok('npv',k.main[1],R.nakit.npv);ok('irr',k.kpis[0][1]/100,R.nakit.irr,1e-6);ok('pbs',k.kpis[1][1],R.nakit.pbs);ok('pbd',k.kpis[2][1],R.nakit.pbd);
ok('parse',ekParse('-10; 5*3').length,4);ok('parse2',ekParse('-10;5*3')[3],5);
const kr=T('ekkredi').calc({P:500000,i:100*((1+0.065/4)**3-1),n:40,k:24});ok('A',kr.main[1],R.kredi.A);ok('rem',kr.kpis[2][1],R.kredi.rem);ok('remsim',kr.kpis[2][1],R.kredi.remsim,1e-6);
for(const t of TOOLS.filter(t=>t.course===7)){const v=Object.fromEntries(t.groups.flatMap(g=>g[1]).map(f=>[f.k,f.d]));const r=t.calc(v);n++;if(r.err||!r.main||!isFinite(r.main[1])){e++;console.log('FAIL default',t.id)}if(r.draw){const s=r.draw(640,260);n++;if(/NaN/.test(s)){e++;console.log('NaN draw',t.id)}}}
console.log('EKONOMİ TEST',n,'hata',e);`);
