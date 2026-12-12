/* Araç sayfaları için hafif içerik dizini (menü bağlantıları) */
const SOZEL=[{"id": "tasit", "slug": "tasit-sistemleri-konu-ozeti-sozel-test", "name": "Konu özeti ve sözel test", "course": 31}];const szBy=id=>SOZEL.find(s=>s.id===id);function szHref(s,site,base){return site?`${base}${s.slug}/`:'#sz-'+s.id}
const exListHref=(site,base)=>site?`${base}ornekler/`:'#ornekler';const sinavHref=(site,base)=>site?`${base}sinavlar/`:'#sinavlar';const EX={};const exAll=()=>[];const toolExLinks=()=>'';
