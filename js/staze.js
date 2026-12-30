// Staze učenja: sat, oblici, novac, priče i računanje uče se korak po korak, kao i brojevi.
// Korak: {ime, ic (sličica), uvod (slajdovi koji pokažu i objasne), z (zadaci), p:1 (provjera na kraju dijela)}
// D.st[staza] = koliko je koraka završeno. Slobodna igra se otvara poslije prve provjere i ide samo do naučenog.

/* ================= SITNICE ZA ZADATKE ================= */
const el_=(k,h,c="sto bijelo")=>{const e=kut_(c,h);k.pl.append(e);return e};
const slikeIzbor=(k,niz,o={})=>{const e=el_(k,"","uk nud4 "+(o.kl||""));e.dataset.max="1";return biraj(k,e,niz,{oper:k.oper,...o})};
// satovi: samo kratka ili samo duga kazaljka
const satK=(t,c="")=>satSvg(t).replace('class="satv',`class="satv ${c}`),okreni=(s,t)=>{$(".kzm",s).setAttribute("transform",`rotate(${t%60*6} 110 110)`);$(".kzh",s).setAttribute("transform",`rotate(${t/2} 110 110)`)};
const vozi=(s,a,b,ms)=>new Promise(ok=>{const t0=performance.now(),kr=t=>{if(!s.isConnected)return ok();const f=Math.max(0,Math.min(1,(t-t0)/ms)),g=f<.5?2*f*f:1-2*(1-f)*(1-f);okreni(s,a+(b-a)*g);f<1?requestAnimationFrame(kr):ok()};requestAnimationFrame(kr)});
const kazaljka=m=>svg("0 0 100 100",sg(m?`<path d="M50 94V8" stroke-width="15"/><path d="M50 94V8" stroke="#2f7de1" stroke-width="8"/><circle cx="50" cy="90" r="7" fill="${INK}"/>`:`<path d="M50 82V36" stroke-width="22"/><path d="M50 82V36" stroke="#f2564d" stroke-width="14"/><circle cx="50" cy="80" r="8" fill="${INK}"/>`,3),"obk");
// novi puni sat koji u ovom koraku još nije bio
const noviSat=(k,L=[1,2,3,4,5,6,7,8,9,10,11,12])=>{k.bili=k.bili||[];const s=L.filter(x=>!k.bili.includes(x)),h=izb(s.length?s:L);k.bili.push(h);return h},dan_=h=>(h%12)*60;
const satovi=(k,niz)=>slikeIzbor(k,mij(niz).map(([t,ok])=>({h:satK(t),ok})),{kl:"satici"});
const DAN=[[7,"ustajemo",`<path d="M8 84H92" /><circle cx="50" cy="62" r="24" fill="#ffc93c"/><path d="M4 84H96V96H4Z" fill="#7ed957"/><path d="M50 14V26M16 28L25 37M84 28L75 37M6 58H16M84 58H94" stroke="#fb8500" stroke-width="7"/><path d="M42 62Q50 70 58 62"/>`],[9,"smo u vrtiću",`<path d="M32 26V16C32 6 68 6 68 16V26"/><rect x="18" y="24" width="64" height="66" rx="18" fill="#f2564d"/><rect x="28" y="54" width="44" height="28" rx="7" fill="#ffc93c"/><path d="M28 64H72"/><circle cx="50" cy="40" r="6" fill="#fff"/>`],[1,"ručamo",`<circle cx="50" cy="52" r="32" fill="#fff"/><circle cx="50" cy="52" r="20" fill="#ffd6a5"/><path d="M40 50Q50 40 60 50Q60 62 50 62Q40 62 40 50Z" fill="#f2564d"/><path d="M8 20V40M14 20V40M11 40V84M90 20C82 28 82 46 90 50V84"/>`],[4,"idemo u park",`<path d="M44 92L46 58H56L58 92Z" fill="#8a5a3b"/><circle cx="50" cy="38" r="30" fill="#6cc45c"/><circle cx="82" cy="82" r="13" fill="#f2564d"/><path d="M70 78Q82 84 94 78"/><path d="M4 94H96"/>`],[8,"idemo na spavanje",`<path d="M6 40V90M6 76H94M94 58V90"/><rect x="6" y="56" width="88" height="22" rx="7" fill="#5fa0f2"/><rect x="10" y="44" width="28" height="16" rx="7" fill="#fff"/><path d="M70 4A18 18 0 1 0 86 32A15 15 0 0 1 70 4Z" fill="#ffc93c"/>`]];

/* ================= SAT ================= */
const Z={
 fali(k){const h=noviSat(k);k.pit("Koji broj fali na satu?",["sk_fali"]);const e=el_(k,satK(0,"bezk")),x=$(`.sb[data-h="${h}"]`,e);x.textContent="?";x.classList.add("sjaj");x.setAttribute("fill","#f2564d");odgovori(k,h,opcije(h,1,12,3),{oper:"sat",n:null,ids:["n"+h],poslije:async()=>{x.textContent=h}})},
 naKoji(k){const h=noviSat(k);k.pit("Na koji broj pokazuje kratka kazaljka?",["sk_nakoji"]);el_(k,satK(dan_(h),"bezm"));odgovori(k,h,opcije(h,1,12,3),{oper:"sat",n:null,ids:["n"+h]})},
 pomjeri(k){k.max=10;k.nac="namjesti";const h=noviSat(k);k.satovi=[h];IGRE.sat.runda(k);$(".satv",k.pl).classList.add("bezm");k.pit(`Pomjeri kratku kazaljku na broj <b>${h}</b>!`,["sk_pomjeri","n"+h])},
 koja:m=>k=>{k.pit(`Koja kazaljka pokazuje <b class="${m?"pla_":"crv_"}">${m?"minute":"sate"}</b>?`,[m?"sk_koja_m":"sk_koja_s"]);slikeIzbor(k,mij([0,1]).map(x=>({h:kazaljka(x),ok:x===m,a:x?"duga plava":"kratka crvena"})),{oper:"sat"})},
 gdjePuni(k){const L=mij([1,2,3,4,5,7,8,9,10,11]);k.pit("Gdje je duga kazaljka gore, na <b>12</b>?",["sk_gdjepuni"]);satovi(k,[[dan_(L[0]),true],[dan_(L[1])+30,false],[dan_(L[2])+izb([15,20,40]),false]])},
 gdjePola(k){const L=mij([1,2,3,4,7,8,9,10,11]);k.pit("Gdje je duga kazaljka dole, na <b>6</b>?",["sk_gdjepola"]);satovi(k,[[dan_(L[0])+30,true],[dan_(L[1]),false],[dan_(L[2])+izb([10,15,45]),false]])},
 kojiSat(k){const h=noviSat(k),L=mij([1,2,3,4,5,6,7,8,9,10,11,12].filter(x=>x!==h));k.pit(`Koji sat pokazuje <b>${vrR(dan_(h))}</b>?`,["sk_koji","s"+h]);satovi(k,[[dan_(h),true],[dan_(L[0]),false],[dan_(L[1]),false]])},
 kojaPola(k){const h=noviSat(k),t=dan_(h)+30;k.pit(`Koji sat pokazuje <b>${vrR(t)}</b>?`,["sk_koji",...vrG(t)]);satovi(k,[[t,true],[dan_(h),false],[(t+60)%720,false]])},
 dan:i=>k=>{const[h,tx,s]=DAN[i],L=mij([2,3,5,6,10,11].filter(x=>x!==h));k.pit(`U <b>${vrR(dan_(h))}</b> ${tx}. Koji je to sat?`,["sd"+i]);k.pl.append(kut_("dnv",svg("0 0 100 100",sg(s,4),"obk")));satovi(k,[[dan_(h),true],[dan_(L[0]),false],[dan_(L[1]),false]])},
 minute(k){const b=noviSat(k,[1,2,3,4,5,6,7,8,9,10,11]),n=b*5;k.pit("Koliko minuta pokazuje duga kazaljka?",["sk_min2"]);el_(k,satK(n,"bezh"));odgovori(k,n,mij([n,...mij([n-5,n+5,n+10,n-10,b].filter(x=>x>0&&x<60&&x!==n)).slice(0,2)]),{oper:"sat",n:null,ids:["n"+n]})},
 redom(k){k.pit("Dodirni brojeve redom i broji po pet!",["sk_min"]);const e=el_(k,satK(0,"bezh"));let i=1;const s=$(".satv",e),B=$$(".sb",e),na=()=>B.forEach(x=>x.classList.toggle("sjaj",+x.dataset.h===i));na();
  B.forEach(x=>x.addEventListener("click",async()=>{const h=+x.dataset.h;if(k.got||i>12)return;if(h!==i){if(h>i)k.lose(null,"sat");return}i++;na();x.setAttribute("fill","#25a368");Zvuk.sfx("broji",h-1);vozi(s,(h-1)*5,h*5,260);const g=Zvuk.reci("n"+h*5);if(h===12){await g;if(k.ziv())k.dobro(null,"sat")}}))},
 citaj:(m,vr)=>k=>{k.max=m;k.nac="citaj";k.vrste=vr;IGRE.sat.runda(k)},
 namjesti:(m,vr)=>k=>{k.max=m;k.nac="namjesti";k.vrste=vr;IGRE.sat.runda(k)},
 // postojeće igre, ali tačno određena vrsta zadatka
 obl:(vr,L,m=5)=>k=>{const q="ob"+L.join();k[q]=k[q]||mij(L);k.max=m;k.st=k.st||mij(Object.keys(STVARI));k.vr=[];k.vr[k.r]=vr;k.ob=k[q];IGRE.oblici.runda(k)},
 nov:(vr,m)=>k=>{k.max=m;k.vr=[];k.vr[k.r]=vr;IGRE.novac.runda(k)},
 pr:(nv,z)=>k=>{const q="p"+nv+z;if(!k[q]||!k[q].length)k[q]=mij(PRICE[nv].map((x,i)=>[x,i]).filter(([x])=>!z||z.includes(x[2])).map(x=>x[1]));k.max=SVJ[nv].max;k.nv=nv;k.sp=[];k.sp[k.r]=k[q].pop();IGRE.prica.runda(k)},
 rac:(id,m)=>k=>{k.max=m;IGRE[id].runda(k)}
};
const puta_=(n,...f)=>Array.from({length:n},(_,i)=>f[i%f.length]);

/* ================= UVODI: pokaži pa objasni ================= */
// slajd: [tekst, glasovi, crtež, radnja(el)]
const uObl=(o,t)=>[t,["oi_"+o],obl(o)];
const red_=(o,n,c="")=>`<div class="ured ${c}">${slika(o).repeat(n)}</div>`,zn_=z=>`<b class="uzn">${z}</b>`,cij_=(o,c)=>`<div class="izlog">${slika(o)}<div class="cij">${c} KM</div></div>`;
const UV={
 sat:[["Ovo je sat. Ima brojeve od 1 do 12 i dvije kazaljke.",["sk_sat"],()=>satK(600)]],
 kratka:[["Ovo je <b class=\"crv_\">kratka</b> kazaljka. Spora je i pokazuje <b>sate</b>.",["sk_kratka"],()=>satK(0,"bezm"),async e=>{const s=$(".satv",e);await vozi(s,0,180,3800)}]],
 duga:[["Ovo je <b class=\"pla_\">duga</b> kazaljka. Brza je i pokazuje <b class=\"pla_\">minute</b>.",["sk_duga"],()=>satK(0,"bezh"),e=>vozi($(".satv",e),0,60,3800)],["Duga je gore, na 12. To je puni sat: <b>3 sata</b>!",["sk_puni"],()=>satK(120),e=>vozi($(".satv",e),120,180,2600)]],
 pola:[["Duga ide od 12 do 6. To je <b>pola sata</b>.",["sk_pola1"],()=>satK(120),e=>vozi($(".satv",e),120,150,3600)],["Kratka je na pola puta do 3. Kažemo: <b>pola 3</b>!",["sk_pola2"],()=>satK(150)]],
 oblici:[uObl("krug","Ovo je <b>krug</b>. Okrugao je i nema uglove."),uObl("kvadrat","Ovo je <b>kvadrat</b>. Ima četiri jednake stranice."),uObl("trougao","Ovo je <b>trougao</b>. Ima tri stranice."),uObl("pravougaonik","Ovo je <b>pravougaonik</b>. Ima dvije duže i dvije kraće stranice.")],
 oblici2:[uObl("romb","Ovo je <b>romb</b>. Liči na papirnog zmaja."),uObl("petougao","Ovo je <b>petougao</b>. Ima pet stranica."),uObl("sestougao","Ovo je <b>šestougao</b>. Ima šest stranica, kao pčelinje saće.")],
 tijela:[uObl("kugla","Ovo je <b>kugla</b>. Okrugla je kao lopta."),uObl("kocka","Ovo je <b>kocka</b>. Kao kocka za igru."),uObl("valjak","Ovo je <b>valjak</b>. Liči na konzervu."),uObl("kupa","Ovo je <b>kupa</b>. Liči na kornet za sladoled.")],
 novac:[["Ovo je <b>1 marka</b>.",["nk_1"],()=>`<div class="unov">${KM(1)}</div>`],["<b>2 marke</b> vrijede isto kao dvije kovanice od 1.",["nk_2"],()=>`<div class="unov">${KM(2)}${zn_("=")}${KM(1)}${KM(1)}</div>`]],
 pet:[["<b>5 maraka</b> vrijedi isto kao pet kovanica od 1.",["nk_5"],()=>`<div class="unov">${KM(5)}${zn_("=")}${KM(1).repeat(5)}</div>`]],
 deset:[["<b>10 maraka</b> vrijedi isto kao dvije kovanice od 5.",["nk_10"],()=>`<div class="unov">${KM(10)}${zn_("=")}${KM(5)}${KM(5)}</div>`]],
 kusur:[["Košta 3, dajemo 5. Dobijemo nazad 2. To je <b>kusur</b>!",["nk_kusur"],()=>`<div class="unov">${cij_("balon",3)}${KM(5)}${zn_("→")}${KM(2)}</div>`]],
 veliki:[["Ovo su novčanice od <b>20</b> i <b>50 maraka</b>.",["nk_50"],()=>`<div class="unov">${KM(20)}${KM(50)}</div>`]],
 prplus:[["Neko dođe, pa ih je <b>više</b>.",["pk_plus"],()=>`<div class="unov">${red_("ptica",2)}${red_("ptica",1,"stize")}</div>`]],
 prminus:[["Neko ode, pa ih je <b>manje</b>.",["pk_minus"],()=>`<div class="unov">${red_("ptica",2)}${red_("ptica",1,"ode")}</div>`]],
 plus:[["<b>Plus</b> znači spojiti: 2 + 1 = 3",["rk_plus"],()=>`<div class="unov">${red_("jabuka",2)}${zn_("+")}${red_("jabuka",1,"stize")}</div>`]],
 minus:[["<b>Minus</b> znači oduzeti: 3 − 1 = 2",["rk_minus"],()=>`<div class="unov">${red_("jabuka",2)}${red_("jabuka",1,"ode")}</div>`]],
 puta:[["<b>Puta</b> znači jednake grupe: 2 × 3 = 6",["rk_puta"],()=>`<div class="unov">${red_("jabuka",3,"okv_")}${red_("jabuka",3,"okv_")}</div>`]],
 dijeli:[["<b>Dijeliti</b> znači svima jednako: 4 ÷ 2 = 2",["rk_dijeli"],()=>`<div class="unov">${[0,1].map(()=>`<div class="uzec">${lik("zeko")}${red_("jabuka",2)}</div>`).join("")}</div>`]]
};

/* ================= STAZE ================= */
const icTx=(t,b="#1d3557")=>svg("0 0 100 100",`<text x="50" y="${t.length>2?66:70}" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="${t.length>2?44:60}" fill="${b}">${t}</text>`),icOb=o=>slika(o),icZn=(z,n)=>icTx(z+n,{"+":"#2f7de1","−":"#e2483f","×":"#7a4fd0","÷":"#1f8f59"}[z]);
const provj=(...z)=>({ime:"Provjera",ic:()=>ik("diploma"),p:1,z}),O4=["krug","kvadrat","trougao","pravougaonik"],O3=["romb","petougao","sestougao"],T4=["kugla","kocka","valjak","kupa"];
const racStaza=(id,z,v)=>{const N=v[0]===5?[5,10,20,100]:[10,20,100];return{igra:id,v:"racun",nivoi:N,koraci:N.flatMap((m,i)=>[...(i?[]:[{ime:"Upoznaj",ic:()=>icTx(z),uvod:UV[id],z:puta_(3,Z.rac(id,m))}]),{ime:"Do "+m,ic:()=>icZn(z,m),z:puta_(5,Z.rac(id,m))},provj(...puta_(5,Z.rac(id,m)))])}};
const STAZE={
 sat:{igra:"sat",v:"skola",ime:"Sat",nivoi:[10,20,100],koraci:[
  {ime:"Brojevi",ic:()=>satK(0,"bezk"),uvod:UV.sat,z:puta_(4,Z.fali)},
  {ime:"Kratka",ic:()=>kazaljka(0),uvod:UV.kratka,z:[Z.naKoji,Z.naKoji,Z.pomjeri,Z.naKoji,Z.pomjeri]},
  {ime:"Duga",ic:()=>kazaljka(1),uvod:UV.duga,z:[Z.koja(1),Z.gdjePuni,Z.koja(0),Z.gdjePuni,Z.koja(1)]},
  {ime:"Puni sat",ic:()=>satK(180),z:[Z.kojiSat,Z.citaj(10),Z.kojiSat,Z.citaj(10),Z.namjesti(10)]},
  {ime:"Moj dan",ic:()=>svg("0 0 100 100",sg(DAN[0][2],4),"obk"),z:[Z.dan(0),Z.dan(1),Z.dan(2),Z.dan(3),Z.dan(4)]},
  provj(Z.koja(0),Z.kojiSat,Z.citaj(10),Z.namjesti(10),Z.kojiSat,Z.citaj(10)),
  {ime:"Pola sata",ic:()=>satK(150),uvod:UV.pola,z:[Z.gdjePola,Z.kojaPola,Z.gdjePuni,Z.kojaPola,Z.gdjePola]},
  {ime:"Pola i puni",ic:()=>satK(270),z:[Z.citaj(20,[30]),Z.namjesti(20,[30]),Z.citaj(20,[0,30]),Z.namjesti(20,[30]),Z.citaj(20,[30])]},
  provj(Z.kojaPola,Z.citaj(20,[30]),Z.namjesti(20,[30]),Z.citaj(20,[0]),Z.citaj(20,[30])),
  {ime:"Minute",ic:()=>satK(20,"bezh"),z:[Z.redom,Z.minute,Z.minute,Z.minute]},
  {ime:"Sat i minute",ic:()=>satK(260),z:[Z.citaj(100),Z.namjesti(100),Z.citaj(100),Z.namjesti(100),Z.citaj(100)]},
  provj(Z.minute,Z.citaj(100),Z.namjesti(100),Z.citaj(100),Z.citaj(100))]},
 oblici:{igra:"oblici",v:"skola",ime:"Oblici",nivoi:[5,20,100],koraci:[
  {ime:"Upoznaj",ic:()=>obl("krug"),uvod:UV.oblici,z:puta_(4,Z.obl("nadji",O4))},
  {ime:"Oko nas",ic:()=>svg("0 0 100 100",sg(STVARI.krug[1][1],4),"obk"),z:puta_(5,Z.obl("stvar",O4))},
  {ime:"Nizovi",ic:()=>obl("kvadrat"),z:puta_(4,Z.obl("niz",O4))},
  provj(Z.obl("nadji",O4),Z.obl("stvar",O4),Z.obl("niz",O4),Z.obl("nadji",O4),Z.obl("stvar",O4)),
  {ime:"Stranice",ic:()=>obl("trougao"),z:puta_(4,Z.obl("strane",O4,10))},
  {ime:"Novi oblici",ic:()=>obl("sestougao"),uvod:UV.oblici2,z:puta_(5,Z.obl("nadji",[...O3,"trougao"],20),Z.obl("nadji",[...O3,"trougao"],20),Z.obl("strane",O3,20))},
  provj(Z.obl("nadji",[...O3,"kvadrat"],20),Z.obl("strane",O3,20),Z.obl("niz",O3,10),Z.obl("nadji",[...O3,"kvadrat"],20),Z.obl("strane",O3,20)),
  {ime:"Tijela",ic:()=>obl("kocka"),uvod:UV.tijela,z:puta_(4,Z.obl("nadji",T4,100))},
  provj(Z.obl("nadji",T4,100),Z.obl("niz",T4,100),Z.obl("nadji",T4,100),Z.obl("nadji",T4,100),Z.obl("niz",T4,100))]},
 novac:{igra:"novac",v:"skola",ime:"Novac",nivoi:[5,10,20,100],koraci:[
  {ime:"Kovanice",ic:()=>KM(1),uvod:UV.novac,z:puta_(3,Z.nov("vise",5))},
  {ime:"Broji",ic:()=>KM(2),z:puta_(5,Z.nov("koliko",5))},
  provj(Z.nov("vise",5),Z.nov("koliko",5),Z.nov("koliko",5),Z.nov("vise",5),Z.nov("koliko",5)),
  {ime:"Do 10",ic:()=>KM(5),uvod:UV.pet,z:puta_(5,Z.nov("koliko",10))},
  {ime:"Kupujemo",ic:()=>ik("kupi"),z:puta_(5,Z.nov("kupi",10))},
  provj(Z.nov("koliko",10),Z.nov("kupi",10),Z.nov("koliko",10),Z.nov("kupi",10),Z.nov("vise",10)),
  {ime:"Do 20",ic:()=>KM(10),uvod:UV.deset,z:puta_(4,Z.nov("koliko",20))},
  {ime:"Kusur",ic:()=>ik("novcanik"),uvod:UV.kusur,z:[Z.nov("kusur",10),Z.nov("kusur",10),Z.nov("kusur",10),Z.nov("kusur",20)]},
  provj(Z.nov("koliko",20),Z.nov("kusur",10),Z.nov("kupi",20),Z.nov("kusur",20),Z.nov("koliko",20)),
  {ime:"Do 100",ic:()=>KM(50),uvod:UV.veliki,z:[Z.nov("koliko",100),Z.nov("kupi",100),Z.nov("koliko",100),Z.nov("kusur",100)]},
  provj(Z.nov("koliko",100),Z.nov("kusur",100),Z.nov("kupi",100),Z.nov("kusur",100),Z.nov("koliko",100))]},
 prica:{igra:"prica",v:"skola",ime:"Priče",nivoi:[5,10,20,100],koraci:[
  {ime:"Dolaze",ic:()=>icTx("+","#2f7de1"),uvod:UV.prplus,z:puta_(4,Z.pr(0,"+"))},
  {ime:"Odlaze",ic:()=>icTx("−","#e2483f"),uvod:UV.prminus,z:puta_(4,Z.pr(0,"−"))},
  provj(...puta_(5,Z.pr(0))),
  {ime:"Do 10",ic:()=>icTx("10"),z:puta_(5,Z.pr(1,"+−"))},provj(...puta_(5,Z.pr(1,"+−"))),
  {ime:"Do 20",ic:()=>icTx("20"),z:puta_(5,Z.pr(2))},provj(...puta_(5,Z.pr(2))),
  {ime:"Do 100",ic:()=>icTx("100"),z:puta_(5,Z.pr(3))},provj(...puta_(5,Z.pr(3)))]},
 plus:{ime:"Sabiranje",...racStaza("plus","+",[5])},minus:{ime:"Oduzimanje",...racStaza("minus","−",[5])},puta:{ime:"Množenje",...racStaza("puta","×",[10])},dijeli:{ime:"Dijeljenje",...racStaza("dijeli","÷",[10])}
};
// napredak
const stD=(id,d=D)=>Math.min(STAZE[id].koraci.length,(d.st&&d.st[id])||0),stGotova=(id,d=D)=>stD(id,d)>=STAZE[id].koraci.length;
const stNivo=(id,d=D)=>{const n=STAZE[id].koraci.slice(0,stD(id,d)).filter(q=>q.p).length;return n?STAZE[id].nivoi[n-1]:0}; // dokle ide slobodna igra; 0 = još zatvorena
const sljProvjera=id=>STAZE[id].koraci.findIndex((q,i)=>q.p&&i>=stD(id)); // ko već zna, može odmah na prvu sljedeću provjeru
const trkaMoze=()=>stNivo("plus")&&stNivo("minus");
const ocistiStaze=o=>{const r={};for(const k in STAZE)if(o&&o[k])r[k]=cijeli(o[k],STAZE[k].koraci.length);return r};
const slobodno=id=>vIgra(STAZE[id].igra,{max:stNivo(id)});

/* ---- spisak staza ---- */
function vStaze(v){UPUTU=false;const L=Object.entries(STAZE).filter(([,s])=>s.v===v),tr=v==="racun";
 const k=ekran(`${brda}<div class="gore">${nazad("mapa")}<h1>${tr?"Računanje":"Oko nas"}</h1>${jabuke()}</div><div class="plocice stz">${L.map(([id,s],i)=>{const n=stD(id),R=s.koraci.length;return `<button class="plo ${otkljucano(s.igra)?"":"zaklj"}" data-s="${id}" style="background:${["#7a4fd0","#0a7f93","#cf6500","#d63384","#2f7de1","#e2483f","#7a4fd0","#1f8f59"][i+(tr?4:0)]}"><i>${ik(IGRE[s.igra].ik)}</i>${s.ime}<span class="tra" role="img" aria-label="${n} od ${R} koraka"><u style="width:${n/R*100}%"></u></span>${n===R?`<em>${kruna()}</em>`:otkljucano(s.igra)?"":`<em>${ik("katanac")}</em>`}</button>`}).join("")}${tr?`<button class="plo ${trkaMoze()?"":"zaklj"}" data-t="1" style="background:#b8860b"><i>${ik("trka")}</i>Velika trka${trkaMoze()?"":`<em>${ik("katanac")}</em>`}</button>`:""}</div>`);
 popuni($(".plocice"),1.12);PONOVI=()=>vStaze(v);klik(k,"[data-a=nazad]",()=>vDom());
 klik(k,"[data-s]",b=>{if(otkljucano(STAZE[b.dataset.s].igra))return vStaza(b.dataset.s);tresi(b);Zvuk.reci("zakljucano")});
 klik(k,"[data-t]",b=>{if(trkaMoze()&&otkljucano("trka"))return vIgra("trka",{max:Math.min(stNivo("plus"),stNivo("minus"))});tresi(b);Zvuk.reci(otkljucano("trka")?"st_igra":"zakljucano")})}

/* ---- jedna staza: put sa koracima ---- */
const BOJE_D=["#0a8fa3","#7a4fd0","#d63384","#cf6500"];
function vStaza(id,tiho){UPUTU=false;const s=STAZE[id],n=stD(id),R=s.koraci.length,pv=sljProvjera(id),nv=stNivo(id),kraj=n>=R;
 const k=ekran(`${brda}<div class="gore">${nazad()}<h1>${s.ime}</h1>${jabuke()}</div><div class="stc"></div><div class="tipke">${kraj?"":`<button class="dug zel vel" data-a="uci">${ik("put")}Uči dalje</button>`}<button class="dug crv vel ${nv?"":"zat_"}" data-a="igra">${ik(nv?"igra":"katanac")}Igraj</button></div>`,"vstz");
 const c=$(".stc",k),W=c.clientWidth,H=c.clientHeight;let naj=[1,0];for(let q=2;q<=R;q++){const r=Math.ceil(R/q),v=Math.min(W/q/1.25,H/r/1.5);if(v>naj[1]+.5)naj=[q,v]}
 const C=naj[0],r=Math.ceil(R/C),v=Math.min(naj[1],150),P=s.koraci.map((_,i)=>{const y=i/C|0,x=i%C,u=y===r-1?R-(r-1)*C:C,od=y%2?C-1-x:x;return[W*(od+.5)/C,H*(y+.5)/r-v*.14+(C>3&&u>1?(x%2?1:-1)*v*.05:0)]});
 let dio=0;c.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke-linecap="round" stroke-linejoin="round">${[[INK,.3],["#ffe6a3",.22]].map(([b,w])=>`<path d="M${P.map(p=>p.map(z=>z.toFixed(1)).join(" ")).join("L")}" stroke="${b}" stroke-width="${v*w}"/>`).join("")}</g></svg>${s.koraci.map((q,i)=>{const b=BOJE_D[dio%4],g=i<n,sd=i===n,mo=i<=n||i===pv,h=`<button class="stn ${g?"got":sd?"sad_":mo?"moz":"zat_"} ${q.p?"prv":""}" data-i="${i}" style="left:${P[i][0]}px;top:${P[i][1]}px;--v:${v}px;--b:${b}" aria-label="${q.ime}${g?", završeno":mo?"":", zatvoreno"}"><i>${q.ic()}</i><b>${q.ime}</b>${g?`<em>${ik("kvacica")}</em>`:mo?"":`<em class="kat">${ik("katanac")}</em>`}</button>`;if(q.p)dio++;return h}).join("")}`;
 PONOVI=()=>vStaza(id,true);klik(k,"[data-a=nazad]",()=>vStaze(s.v));klik(k,"[data-a=uci]",()=>vKorak(id,n));
 klik(k,"[data-a=igra]",b=>{if(nv)return slobodno(id);tresi(b);Zvuk.reci("st_igra")});
 klik(k,".stn",b=>{const i=+b.dataset.i;if(i<=n||i===pv)return vKorak(id,i);tresi(b.firstChild);Zvuk.reci("st_zak")});if(!tiho)Zvuk.reci("st_idemo")}

/* ---- uvod: slika koja pokaže, glas koji objasni ---- */
function vUvod(sl,natrag,dalje){let i=0;const k=ekran(`${brda}<div class="gore">${nazad()}<div class="nap uvn">${sl.length>1?sl.map(()=>"<u></u>").join(""):""}</div>${jabuke()}</div><div class="pit"></div><div id="pl"></div>`),ep=EP;klik(k,"[data-a=nazad]",natrag);
 const crt=()=>{const[t,g,h,f]=sl[i],kaz=()=>{const e=$(".uvs");f&&f(e);return Zvuk.reci(...g)};$$(".uvn u").forEach((u,j)=>u.classList.toggle("on",j<=i));$(".pit").innerHTML=brojko({})+`<button class="obl">${ik("zvuk")}<span>${t}</span></button>`;
  $("#pl").innerHTML=`<div class="sto bijelo uvs">${typeof h==="function"?h():h}</div><button class="dug zel vel" disabled>Dalje</button>`;const b=$("#pl>.dug"),j=i,pusti=()=>{if(ep===EP&&j===i&&b.isConnected)b.disabled=false};$(".obl").onclick=kaz;$(".uvs").onclick=kaz;kaz().then(pusti);setTimeout(pusti,5000);
  b.onclick=()=>{Zvuk.sfx("klik");if(++i<sl.length)crt();else dalje()}};crt()}

/* ---- jedan korak ---- */
function vKorak(id,i){const s=STAZE[id],q=s.koraci[i],nat=()=>UPUTU?vPut():vStaza(id);return q.uvod?vUvod(q.uvod,nat,()=>radiKorak(id,i,nat)):radiKorak(id,i,nat)}
const OPER={plus:"+",minus:"−",puta:"×",dijeli:"÷"};
function radiKorak(id,i,nat){const s=STAZE[id],q=s.koraci[i],zad=[...q.z],R=zad.length,pip=()=>svg("0 0 64 64",sg(OBJ[q.p?"zvijezda":"jabuka"],4));
 const k=ekran(`${brda}<div class="gore">${nazad()}<div class="nap ${q.p?"isp_":""}">${zad.map(pip).join("")}</div>${jabuke()}</div><div class="pit"></div><div id="pl"></div>`);klik(k,"[data-a=nazad]",nat);
 noviK("korak",{v:s.v,runda:x=>zad[x.r](x)},10,R,{});let dod=0;
 Object.assign(K,{ispit:!!q.p,oper:OPER[id]||id,dalje(){if(!K.prvi&&!q.p&&dod<2){dod++;zad.push(zad[K.r]);K.R++;$(".nap").insertAdjacentHTML("beforeend",pip())}K.r++;if(K.r>=K.R)return krajKoraka(id,i,K,nat);K.runda()}});
 if(!q.p)return K.runda();const ja=K;$("#pl").innerHTML=`<div class="kart prvk">${ik("diploma")}<h2>Provjera</h2><p>${R} zadataka, najviše 1 greška.</p><button class="dug zel vel">Počni</button></div>`;$(".pit").innerHTML=brojko({kapa:"diplomska"});Zvuk.reci("st_prov");$("#pl .dug").onclick=()=>{Zvuk.sfx("klik");if(ja===K&&ja.ziv())K.runda()}}
function krajKoraka(id,i,k,nat){const s=STAZE[id],q=s.koraci[i],ok=q.p?k.R-k.zar<=1:k.zar>=Math.ceil(k.R0/2),prvi=ok&&stD(id)<=i,j=ok?prvi?(q.p?8:5):2:0;if(prvi)D.st[id]=i+1;const cijela=prvi&&stGotova(id);spremi();if(j)dajJabuka(j);if(ok)konfete(q.p?44:30);Zvuk.sfx(ok?"kraj":"hop");
 const e=prozor(`${brojko({mood:ok?"slavi":"misli",jabuke:j,kapa:cijela?"kruna":D.kapa})}<h2>${!ok?"Hajde još jednom, polako!":cijela?`${s.ime}: cijela staza je završena!`:q.p&&prvi?"Provjera je položena!":"Bravo!"}</h2>${j?`<div class="dobio">${slika("jabuka").repeat(j)}</div>`:""}<p>${ok?`+${j} ${mnozina(j,NAZIVI.jabuka)}${q.p&&prvi?". Otvorena je slobodna igra!":""}`:q.p?`Tačno: <b>${k.zar} od ${k.R}</b>. Vježbaj korake, pa probaj opet.`:"Prvo poslušaj, pa razmisli."}</p><div class="tipke"><button class="dug" data-a="van">${ik(UPUTU?"put":"mapa")}${UPUTU&&(ok||q.p)?"Dalje":"Staza"}</button>${UPUTU&&ok?"":ok?cijela||i+1>=s.koraci.length?`<button class="dug zel" data-a="igra">Igraj</button>`:`<button class="dug zel" data-a="sl">Sljedeći korak</button>`:`<button class="dug zel" data-a="op">Još jednom</button>`}</div>`);
 klik(e,"[data-a=van]",()=>UPUTU&&(ok||q.p)?putDalje():odmor()||nat());klik(e,"[data-a=sl]",()=>odmor()||vKorak(id,i+1));klik(e,"[data-a=op]",()=>odmor()||vKorak(id,i));klik(e,"[data-a=igra]",()=>odmor()||slobodno(id));Zvuk.reci(!ok?"isp_ne":q.p&&prvi?"st_dio":prvi?"st_novo":"kraj")}
// današnji put: sljedeći korak staze, a kad je staza gotova slobodna igra
const naPutu=id=>stGotova(id)?slobodno(id):vKorak(id,stD(id));
