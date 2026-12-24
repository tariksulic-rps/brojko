// Oko nas: oblici, sat, novac i priče sa brojevima. Sve radi na sva četiri nivoa.
// ponuđene slike ili tekst; niz: {h:sadržaj, ok, c:klasa, a:opis, g:glas kad je pogrešno}
function biraj(k,el,niz,{n=null,oper,ids,poslije}={}){el.innerHTML=niz.map((x,i)=>`<button class="op sl ${x.c||""}" style="--b:${BOJE[(i*2+k.r)%7]}" aria-label="${x.a||""}">${x.h}</button>`).join("");const B=$$(".op",el);
 B.forEach((b,i)=>b.onclick=async()=>{const x=niz[i];if(x.ok){B.forEach(y=>y.onclick=null);b.classList.add("da");if(poslije){Zvuk.sfx("tacno");await poslije();if(!k.ziv())return}k.dobro(n,oper,{ids})}else{b.classList.add("ne");b.onclick=null;k.lose(n,oper,x.g)}})}
const kut_=(cls,h="")=>{const e=document.createElement("div");e.className=cls;e.innerHTML=h;return e};

/* ================= OBLICI ================= */
// t: vrhovi (stranice se crtaju i broje), s: gotov crtež; polje 100x100
const OBL={
 krug:{ime:"krug",od:"kruga",b:0,s:c=>`<circle cx="50" cy="50" r="42" fill="${c}"/>`},
 kvadrat:{ime:"kvadrat",od:"kvadrata",b:1,t:[[12,12],[88,12],[88,88],[12,88]]},
 trougao:{ime:"trougao",od:"trougla",b:7,t:[[50,10],[92,86],[8,86]]},
 pravougaonik:{ime:"pravougaonik",od:"pravougaonika",b:2,t:[[5,25],[95,25],[95,75],[5,75]]},
 romb:{ime:"romb",b:4,t:[[50,5],[86,50],[50,95],[14,50]]},
 petougao:{ime:"petougao",b:3,t:[[50,7],[93,38],[77,90],[23,90],[7,38]]},
 sestougao:{ime:"šestougao",b:5,t:[[28,11],[72,11],[95,50],[72,89],[28,89],[5,50]]},
 kugla:{ime:"kuglu",b:0,s:c=>`<circle cx="50" cy="50" r="42" fill="${c}"/><path d="M9 52C24 70 76 70 91 52" /><path d="M9 52C24 38 76 38 91 52" stroke-dasharray="5 7"/><ellipse cx="34" cy="28" rx="11" ry="7" fill="#fff" stroke="none" opacity=".7" transform="rotate(-30 34 28)"/>`},
 kocka:{ime:"kocku",b:1,s:c=>`<path d="M10 34L34 12H90V64L66 88H10Z" fill="${c}"/><path d="M10 34L34 12H90L66 34Z" fill="#fff" fill-opacity=".45"/><path d="M10 34H66V88M66 34L90 12"/>`},
 valjak:{ime:"valjak",b:2,s:c=>`<path d="M16 22V78C16 96 84 96 84 78V22Z" fill="${c}"/><ellipse cx="50" cy="22" rx="34" ry="14" fill="${c}"/><ellipse cx="50" cy="22" rx="34" ry="14" fill="#fff" fill-opacity=".45"/>`},
 kupa:{ime:"kupu",b:3,s:c=>`<path d="M50 6L88 78C84 96 16 96 12 78Z" fill="${c}"/><path d="M12 78C18 66 82 66 88 78" stroke-dasharray="5 7"/>`}
};
const obl=(o,c,rot=0)=>svg("0 0 100 100",`<g transform="rotate(${rot} 50 50)">${sg(OBL[o].s?OBL[o].s(c||BOJE[OBL[o].b]):`<path d="M${OBL[o].t.map(p=>p.join(" ")).join("L")}Z" fill="${c||BOJE[OBL[o].b]}"/>`,4)}</g>`,"obk");
const STVARI={
 krug:[["točak",`<circle cx="50" cy="50" r="42" fill="#2b3550"/><circle cx="50" cy="50" r="27" fill="#dfe5ee"/><path d="M50 23V77M23 50H77M31 31L69 69M69 31L31 69" stroke-width="3"/><circle cx="50" cy="50" r="7" fill="#f2564d"/>`],["pica",`<circle cx="50" cy="50" r="42" fill="#e8a869"/><circle cx="50" cy="50" r="33" fill="#ffd166"/><circle cx="38" cy="36" r="7" fill="#f2564d"/><circle cx="64" cy="42" r="7" fill="#f2564d"/><circle cx="44" cy="64" r="7" fill="#f2564d"/><circle cx="66" cy="66" r="6" fill="#f2564d"/><path d="M50 48L56 52M30 52L34 56" stroke="#25a368" stroke-width="5"/>`],["dugme",`<circle cx="50" cy="50" r="40" fill="#7a4fd0"/><circle cx="50" cy="50" r="29" stroke-width="3"/><circle cx="42" cy="42" r="4.500" fill="#fff"/><circle cx="58" cy="42" r="4.500" fill="#fff"/><circle cx="42" cy="58" r="4.500" fill="#fff"/><circle cx="58" cy="58" r="4.500" fill="#fff"/>`]],
 kvadrat:[["prozor",`<rect x="10" y="10" width="80" height="80" rx="3" fill="#c68b59"/><rect x="20" y="20" width="60" height="60" fill="#bde0fe"/><path d="M50 20V80M20 50H80" stroke-width="7"/><path d="M50 20V80M20 50H80" stroke="#c68b59" stroke-width="3"/>`],["kocka za igru",`<rect x="11" y="11" width="78" height="78" rx="9" fill="#fff"/>${[[30,30],[70,30],[50,50],[30,70],[70,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="${INK}"/>`).join("")}`],["šahovska ploča",`<rect x="10" y="10" width="80" height="80" fill="#fff"/>${Array.from({length:16},(_,i)=>(i+(i>>2))%2?`<rect x="${10+i%4*20}" y="${10+(i>>2)*20}" width="20" height="20" fill="#8a5a3b" stroke="none"/>`:"").join("")}<rect x="10" y="10" width="80" height="80"/>`]],
 trougao:[["komad pice",`<path d="M50 94L10 20C36 8 64 8 90 20Z" fill="#ffd166"/><path d="M10 20C36 8 64 8 90 20L85 30C62 20 38 20 15 30Z" fill="#e8a869"/><circle cx="40" cy="40" r="7" fill="#f2564d"/><circle cx="61" cy="42" r="7" fill="#f2564d"/><circle cx="51" cy="64" r="7" fill="#f2564d"/>`],["saobraćajni znak",`<path d="M50 10L94 86H6Z" fill="#f2564d"/><path d="M50 32L75 75H25Z" fill="#fff"/><path d="M50 44V58" stroke-width="7"/><circle cx="50" cy="67" r="2" fill="${INK}"/>`],["šator",`<path d="M50 12L95 86H5Z" fill="#fb8500"/><path d="M50 12L64 86H36Z" fill="#7a4a2e"/><path d="M50 12L42 4M50 12L58 4"/>`]],
 pravougaonik:[["vrata",`<rect x="26" y="5" width="48" height="90" rx="2" fill="#a5714a"/><rect x="34" y="14" width="32" height="28" fill="#c68b59"/><rect x="34" y="52" width="32" height="32" fill="#c68b59"/><circle cx="68" cy="48" r="3.500" fill="#ffc93c"/>`],["mobitel",`<rect x="27" y="5" width="46" height="90" rx="6" fill="#2b3550"/><rect x="33" y="15" width="34" height="66" fill="#8ecbff"/><circle cx="50" cy="88" r="3" fill="#fff" stroke="none"/><path d="M39 28H55M39 38H61M39 48H51" stroke="#fff"/>`],["čokolada",`<rect x="5" y="25" width="90" height="50" rx="3" fill="#7a4a2e"/><path d="M27.500 25V75M50 25V75M72.500 25V75M5 50H95" stroke="#a5714a" stroke-width="5"/><rect x="5" y="25" width="90" height="50" rx="3"/>`]]
};
IGRE.oblici={ime:"Oblici",v:"skola",ik:"oblici",start(k){const m=k.max;k.vr=m===5?["nadji","nadji","niz","nadji","stvar","niz"]:m===10?["nadji","strane","niz","stvar","nadji","strane"]:["nadji","strane","niz","stvar","nadji","niz"];k.ob=mij(m===5?["krug","kvadrat","trougao","pravougaonik"]:m===10?["krug","kvadrat","trougao","pravougaonik","petougao","romb"]:m===20?["pravougaonik","romb","petougao","sestougao","trougao"]:["kugla","kocka","valjak","kupa"]);k.st=mij(Object.keys(STVARI));k.runda()},
 runda(k){const vr=k.vr[k.r],m=k.max,rot=()=>m>5?izb([0,0,12,-12,20]):0;k.tr="";
 if(vr==="nadji"){const o=k.ob[k.r%k.ob.length],bo=mij(BOJE.slice(0,7)),l=mij([o,...mij(k.ob.filter(x=>x!==o)).slice(0,Math.min(3,kolikoOpcija()))]);k.pit(`Pronađi <b>${OBL[o].ime}</b>!`,["ob_"+o]);const e=kut_("uk nud4");e.dataset.max="1";k.pl.append(e);return biraj(k,e,l.map((x,i)=>({h:obl(x,bo[i],rot()),ok:x===o})),{oper:"oblici"})}
 if(vr==="stvar"){const o=k.st[k.r%4],dr=mij(Object.keys(STVARI).filter(x=>x!==o)).slice(0,m===5?2:3),l=mij([o,...dr]);k.pit(`Šta ima oblik <b>${OBL[o].od}</b>? ${obl(o)}`,["os_"+o]);const e=kut_("uk nud4");e.dataset.max="1";k.pl.append(e);return biraj(k,e,l.map(x=>{const[a,s]=izb(STVARI[x]);return{h:svg("0 0 100 100",sg(s,4),"obk"),ok:x===o,a}}),{oper:"oblici"})}
 if(vr==="strane"){const o=izb(m===10?["trougao","kvadrat","pravougaonik","petougao","sestougao"]:["romb","petougao","sestougao","trougao","pravougaonik"]),t=OBL[o].t,n=t.length;k.pit("Koliko stranica ima ovaj oblik?",["o_strane"]);
  const e=kut_("sto bijelo",svg("-8 -8 116 116",sg(`<path d="M${t.map(p=>p.join(" ")).join("L")}Z" fill="${BOJE[OBL[o].b]}" fill-opacity=".3" stroke="none"/>`+t.map((p,i)=>{const q=t[(i+1)%n],d=`M${p.join(" ")}L${q.join(" ")}`;return `<g class="str1"><path d="${d}" stroke-width="7"/><path d="${d}" stroke="#fff" stroke-opacity="0" stroke-width="26"/></g>`}).join("")),"obs"));k.pl.append(e);let b=0;
  $$(".str1",e).forEach((g,i)=>g.onclick=()=>{if(g.dataset.b)return;g.dataset.b=1;b++;$("path",g).setAttribute("stroke",BOJE[i]);Zvuk.sfx("broji",b-1);Zvuk.reci("n"+b)});return odgovori(k,n,opcije(n,3,m===10?7:8,3),{oper:"oblici",n:null,ids:["n"+n]})}
 // niz: šta dolazi sljedeće
 const uz=izb(m===5?["AB"]:m===10?["AB","AAB","ABB"]:["ABC","AAB","AABB","ABBC"]),sl_=mij(k.ob).slice(0,3),dg={A:0,B:1,C:2},L=m===5?5:uz.length*2,od=[...Array.from({length:L+1},(_,i)=>dg[uz[i%uz.length]])],o=sl_[od[L]];k.pit("Šta dolazi sljedeće?",["o_niz"]);
 const bo=mij(BOJE.slice(0,7)),e=kut_("sto bijelo",`<div class="uk nizo" data-max=".8">${od.slice(0,L).map(x=>`<div class="kk2">${obl(sl_[x],bo[x])}</div>`).join("")}<div class="kk2 upit">?</div></div>`),f=kut_("ops slo");k.pl.append(e,f);
 biraj(k,f,mij(sl_.map((x,i)=>({h:obl(x,bo[i]),ok:x===o}))),{oper:"oblici",poslije:async()=>{const q=$(".upit",e);q.classList.remove("upit");q.innerHTML=obl(o,bo[od[L]]);q.animate([{transform:"scale(.4)"},{transform:"scale(1.2)"},{transform:"none"}],350);await pauza(450)}})}};

/* ================= SAT ================= */
const satSvg=(tot,cilj)=>{const a=(i,r)=>[110+r*Math.sin(i*Math.PI/6),110-r*Math.cos(i*Math.PI/6)].map(v=>v.toFixed(1));return svg("0 0 220 220",sg(`<circle cx="110" cy="110" r="105" fill="#ffc93c"/><circle cx="110" cy="110" r="93" fill="#fff"/>`+Array.from({length:60},(_,i)=>{const p=a(i/5,91),q=a(i/5,i%5?86:82);return `<path d="M${p.join(" ")}L${q.join(" ")}" stroke-width="${i%5?1.5:4}"/>`}).join(""),4)+
 Array.from({length:12},(_,i)=>{const[x,y]=a(i+1,68);return `<text class="sb" data-h="${i+1}" x="${x}" y="${+y+9}" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="26" fill="${BOJE[i%7]}">${i+1}</text>`}).join("")+
 sg(`<g class="kzm" transform="rotate(${tot%60*6} 110 110)"><path d="M110 122V34" stroke-width="11"/><path d="M110 122V34" stroke="#2f7de1" stroke-width="6"/></g><g class="kzh" transform="rotate(${tot/2} 110 110)"><path d="M110 122V66" stroke-width="16"/><path d="M110 122V66" stroke="#f2564d" stroke-width="10"/></g><circle cx="110" cy="110" r="8" fill="${INK}"/>`,3),"satv")};
const vrT=t=>`${(t/60|0)||12}:${String(t%60).padStart(2,"0")}`; // t je 0..719 minuta
const vrR=t=>{const h=(t/60|0)||12,m=t%60;return !m?`${h} ${h===1?"sat":h<5?"sata":"sati"}`:m===30?`pola ${h%12+1}`:`${h} i ${m}`};
const vrG=t=>{const h=(t/60|0)||12,m=t%60;return !m?["s"+h]:m===30?["sp"+(h%12+1)]:["s"+h,"m"+m]};
IGRE.sat={ime:"Koliko je sati?",kr:"Sat",v:"skola",ik:"sat",runda(k){const m=k.max,h=m===5?1+sl(5):1+sl(12),mi=m<=10?0:m===20?(sl(3)?30:0):sl(5)?5*(1+sl(11)):0,t=(h%12)*60+mi;k.tr="";if(k.zadnje===t)return IGRE.sat.runda(k);k.zadnje=t;
 if(k.r%2===0){k.pit("Koliko je sati?",["s_koliko"]);const e=kut_("sto bijelo",satSvg(t)),f=kut_("ops slo txt");k.pl.append(e,f);
  const N=x=>(x+1440)%720,kand=m<=10?[t+60,t-60,t+120,t+180]:m===20?[t+30,t-30,t+60,t-60]:[(mi/5%12)*60+(h%12)*5,t+60,t-60,t+10,t-15],s=[t];for(const x of mij(kand).map(N))if(s.length<kolikoOpcija()&&!s.includes(x)&&(m!==5||(x/60>=1&&x/60<=6)))s.push(x);
  return biraj(k,f,mij(s).map(x=>({h:`${vrT(x)}${m>10?`<small>${vrR(x)}</small>`:""}`,ok:x===t})),{oper:"sat",ids:vrG(t)})}
 // namjesti kazaljke
 k.pit(`Namjesti sat: <b>${vrR(t)}</b>${m>10?` (${vrT(t)})`:""}`,["s_namjesti",...vrG(t)]);let A=(t===0?360:0)*6,ruka=null,zad=0,gr=0,kraj=false;const kor=m===20?30:5,sad=()=>((Math.round(A/6/(m<=10?60:kor))*(m<=10?60:kor))%720+720)%720;
 const e=kut_("sto bijelo",satSvg(sad())),d=kut_("tipke",`<button class="dug zel vel" id="gt">${ik("kvacica")}Gotovo</button>`);k.pl.append(e,d);const s=$(".satv",e);s.classList.add("vuci");
 const cr=()=>{const x=sad();$(".kzm",s).setAttribute("transform",`rotate(${x%60*6} 110 110)`);$(".kzh",s).setAttribute("transform",`rotate(${x/2} 110 110)`)},ug=ev=>{const r=s.getBoundingClientRect();return(Math.atan2(ev.clientX-r.left-r.width/2,r.top+r.height/2-ev.clientY)*180/Math.PI+360)%360},raz=(a,b)=>((a-b)%360+540)%360-180;
 let bio=sad();const pomak=()=>{cr();if(sad()!==bio){bio=sad();Zvuk.sfx("hop")}};
 const sat_=u=>{const x=sad(),mm=x%60;A=((Math.round((u-mm/2)/30)*60+mm+720)%720)*6};
 s.addEventListener("pointerdown",ev=>{if(kraj)return;ev.preventDefault();try{s.setPointerCapture(ev.pointerId)}catch(x){}const u=ug(ev),x=sad();const R=s.getBoundingClientRect(),dh=Math.abs(raz(u,x/2)),dm=Math.abs(raz(u,x%60*6)),bl=Math.hypot(ev.clientX-R.left-R.width/2,ev.clientY-R.top-R.height/2)<R.width*.27;ruka=m<=10||(Math.abs(dh-dm)<25?bl:dh<dm)?"h":"m"; // kad su kazaljke blizu: bliže sredini je kratka
  if(ruka==="h")sat_(u);else{A=x*6+raz(u,x%60*6);zad=u}pomak()});
 s.addEventListener("pointermove",ev=>{if(!ruka||kraj)return;const u=ug(ev);if(ruka==="h")sat_(u);else{A+=raz(u,zad);zad=u}pomak()});["pointerup","pointercancel"].forEach(x=>s.addEventListener(x,()=>{ruka=null;A=sad()*6}));
 e.postavi=x=>{A=x*6;cr()};
 $("#gt",d).onclick=()=>{if(kraj)return;if(sad()===t){kraj=true;$("#gt",d).disabled=true;return k.dobro(null,"sat",{ids:vrG(t)})}gr++;tresi(s);if(gr<2)return k.lose(null,"sat");const c=t/60|0;$$(".sb",s).forEach(x=>x.classList.toggle("sjaj",+x.dataset.h===(c||12)));k.lose(null,"sat","s_kratka")}}};

/* ================= NOVAC ================= */
function sastavi(n,nov,naj=7){for(let g=0;g<60;g++){let r=n;const l=[];while(r&&l.length<naj){const m=nov.filter(v=>v<=r),v=izb(g>30?m.slice(-2):m);l.push(v);r-=v}if(!r)return l.sort((a,b)=>b-a)}const l=[];for(const v of [...nov].reverse())while(n>=v){l.push(v);n-=v}return l}
const IGRACKE=["balon","kolac","patka","leptir","jagoda","cvijet","zvijezda","srce"];
IGRE.novac={ime:"Novčanik",v:"skola",ik:"novcanik",start(k){k.vr=k.max===5?["vise","koliko","vise","koliko","kupi","koliko"]:k.max===10?["koliko","kupi","koliko","vise","kusur","koliko"]:["koliko","kusur","koliko","kupi","kusur","koliko"];k.runda()},
 runda(k){const m=k.max,nov=m===5?[1,2]:m===10?[1,2,5]:m===20?[1,2,5,10]:[5,10,20,50],vr=k.vr[k.r],o=izb(IGRACKE);k.tr="";const pare=l=>`<div class="pare">${l.map(KM).join("")}</div>`;
 if(vr==="vise"){const l=mij(m===5?[1,2,5]:[1,2,5,10]).slice(0,m===5?2+(k.r>0):3),v=Math.max(...l);k.pit("Šta vrijedi više?".replace("više",l.length>2?"najviše":"više"),[l.length>2?"nv_najvise":"nv_vise"]);const e=kut_("uk nud4 nvc");e.dataset.max="1";k.pl.append(e);return biraj(k,e,l.map(x=>({h:KM(x),ok:x===v,g:"n"+x})),{oper:"novac",ids:["n"+v]})}
 if(vr==="koliko"){const n=m===5?2+sl(4):m===10?3+sl(8):m===20?6+sl(15):5*(3+sl(18)),l=sastavi(n,nov);k.pit("Koliko je ovo maraka?",["nv_koliko"]);k.pl.append(kut_("sto bijelo",pare(l)));return odgovori(k,n,m===100?mij([n,...mij([n-5,n+5,n+10,n-10].filter(x=>x>0&&x<=100)).slice(0,kolikoOpcija()-1)]):opcije(n,1,m,kolikoOpcija()),{oper:"novac",n:null,ids:["n"+n]})}
 if(vr==="kupi"){const n=m===5?2+sl(2):m===10?3+sl(5):m===20?8+sl(8):10*(3+sl(5)),kr=m===100?5:1,j=n-kr*sl(m===5?2:3),sk=mij(m===5?[n+1,n+2,n+3]:[n+kr,n+2*kr,n+3*kr,n+4*kr]).slice(0,2),ig=mij(IGRACKE);k.pit("Šta možeš kupiti za ovaj novac?",["nv_kupi"]);
  const e=kut_("sto bijelo nis",pare(sastavi(n,nov))),f=kut_("uk nud4 isp");f.dataset.max="1";k.pl.append(e,f);return biraj(k,f,mij([j,...sk]).map((c,i)=>({h:`${slika(ig[i])}<b class="cij">${c} KM</b>`,ok:c<=n,c:"rb",g:c<=n?"":"nv_skupo"})),{oper:"novac",ids:["n"+j]})}
 const p=m===10?izb([5,10]):m===20?izb([10,20]):izb([50,100]),c=m===100?5*(1+sl(p/5-1)):1+sl(p-1),t=p-c;k.pit("Koliko kusura dobijemo nazad?",["nv_kosta","n"+c,"nv_dajemo","n"+p,"nv_kusur"]);
 k.pl.append(kut_("duc kus",`<div class="izlog">${slika(o)}<div class="cij">${c} KM</div></div><div class="taca"><span>Dajemo:</span>${KM(p)}</div>`));odgovori(k,t,m===100?mij([t,...mij([t-5,t+5,t+10,t-10].filter(x=>x>0&&x<100)).slice(0,kolikoOpcija()-1)]):opcije(t,1,p,kolikoOpcija()),{oper:"novac",n:null,poslije:async()=>{$(".obl span").innerHTML=`${p} − ${c} = <b>${t}</b>`;await Zvuk.reci("n"+t)}})}};

/* ================= PRIČE SA BROJEVIMA ================= */
// [tekst, a, znak, b, predmet]; glas pr{nivo}_{redni broj} čita cijelu priču
const PRICE=[[
 ["Na grani su dvije ptice. Doletjela je još jedna. Koliko je sada ptica?",2,"+",1,"ptica"],
 ["Brojko ima tri jabuke. Jednu je pojeo. Koliko mu je jabuka ostalo?",3,"−",1,"jabuka"],
 ["U bari plivaju dvije patke. Doplivale su još dvije. Koliko je pataka u bari?",2,"+",2,"patka"],
 ["Zeko ima četiri balona. Dva su odletjela. Koliko mu je balona ostalo?",4,"−",2,"balon"],
 ["Baka je ispekla pet kolača. Pojeli smo dva. Koliko je kolača ostalo?",5,"−",2,"kolac"],
 ["U korpi je jedna gljiva. Brojko je našao još tri. Koliko gljiva ima sada?",1,"+",3,"gljiva"],
 ["Na cvijetu su tri bubamare. Dolazi još jedna. Koliko je sada bubamara?",3,"+",1,"bubamara"],
 ["Zeko je imao četiri mrkve. Pojeo je tri. Koliko mu je mrkvi ostalo?",4,"−",3,"mrkva"],
 ["Kokoš ima tri pileta. Izlegla su se još dva. Koliko pilića ima sada?",3,"+",2,"pile"],
 ["Na livadi je pet leptira. Tri su odletjela. Koliko je leptira ostalo?",5,"−",3,"leptir"]],[
 ["Na drvetu je šest jabuka. Vjetar je srušio dvije. Koliko je jabuka ostalo na drvetu?",6,"−",2,"jabuka"],
 ["Brojko je ubrao četiri jagode, a zeko pet. Koliko jagoda imaju zajedno?",4,"+",5,"jagoda"],
 ["Za rođendan smo naduvali sedam balona, pa još tri. Koliko balona imamo?",7,"+",3,"balon"],
 ["U akvariju je osam riba. Tri smo pustili u jezero. Koliko je riba ostalo?",8,"−",3,"riba"],
 ["Vjeverica ima pet žirova. Našla je još četiri. Koliko žirova ima sada?",5,"+",4,"zir"],
 ["Na tanjiru je deset kolača. Djeca su pojela šest. Koliko je kolača ostalo?",10,"−",6,"kolac"],
 ["Mama je ubrala tri cvijeta, a tata šest. Koliko cvjetova imaju zajedno?",3,"+",6,"cvijet"],
 ["Na žici sjedi devet ptica. Četiri su odletjele. Koliko ptica još sjedi na žici?",9,"−",4,"ptica"],
 ["Imamo tri zeca. Svaki dobije dvije mrkve. Koliko mrkvi nam treba?",3,"×",2,"mrkva"],
 ["Na nebu je sedam zvijezda. Upalila se još jedna. Koliko je sada zvijezda?",7,"+",1,"zvijezda"],
 ["Dva drugara dijele četiri jabuke. Svaki dobije jednako. Koliko jabuka dobije svaki?",4,"÷",2,"jabuka"],
 ["U dvorištu je bilo deset pataka. Sedam je otišlo na jezero. Koliko je pataka ostalo?",10,"−",7,"patka"]],[
 ["Brojko je ubrao dvanaest jagoda, a lija šest. Koliko jagoda imaju zajedno?",12,"+",6,"jagoda"],
 ["Na livadi je petnaest cvjetova. Ubrali smo pet. Koliko je cvjetova ostalo?",15,"−",5,"cvijet"],
 ["Na tri grane sjede po četiri ptice. Koliko je to ptica?",3,"×",4,"ptica"],
 ["Baka je ispekla šesnaest kolača. Djeca su pojela devet. Koliko je kolača ostalo?",16,"−",9,"kolac"],
 ["Pet zečeva dijeli petnaest mrkvi. Svaki dobije jednako. Koliko mrkvi dobije svaki zec?",15,"÷",5,"mrkva"],
 ["Vjeverica je juče našla osam žirova, a danas sedam. Koliko žirova ima ukupno?",8,"+",7,"zir"],
 ["Ribar je uhvatio jedanaest riba. Četiri je vratio u rijeku. Koliko mu je riba ostalo?",11,"−",4,"riba"],
 ["U korpi je trinaest gljiva. Dodali smo još četiri. Koliko je sada gljiva u korpi?",13,"+",4,"gljiva"],
 ["U četiri kutije su po dva kolača. Koliko je to kolača?",4,"×",2,"kolac"],
 ["Četiri zeca dijele dvanaest jabuka. Svaki dobije jednako. Koliko jabuka dobije svaki zec?",12,"÷",4,"jabuka"],
 ["Na zabavi je bilo dvadeset balona. Šest je puklo. Koliko je balona ostalo?",20,"−",6,"balon"],
 ["Na jezeru je devet pataka. Doplivalo je još devet. Koliko je sada pataka?",9,"+",9,"patka"]],[
 ["U jednoj korpi je četrdeset jabuka, a u drugoj trideset. Koliko je to jabuka?",40,"+",30,"jabuka"],
 ["Vrtić ima pedeset balona. Djeca su uzela dvadeset. Koliko je balona ostalo?",50,"−",20,"balon"],
 ["Pekar je ispekao šezdeset pet kolača. Prodao je petnaest. Koliko je kolača ostalo?",65,"−",15,"kolac"],
 ["Imamo šest tanjira. Na svakom je pet jagoda. Koliko je to jagoda?",6,"×",5,"jagoda"],
 ["Osam zečeva dijeli dvadeset četiri mrkve. Svaki dobije jednako. Koliko mrkvi dobije svaki zec?",24,"÷",8,"mrkva"],
 ["Brojko je u ponedjeljak našao dvadeset pet gljiva, a u utorak dvanaest. Koliko je gljiva našao ukupno?",25,"+",12,"gljiva"],
 ["Lopta košta osamnaest maraka, a knjiga dvadeset. Koliko maraka koštaju zajedno?",18,"+",20,"zvijezda"],
 ["Igračka košta trideset pet maraka. Dajemo pedeset maraka. Koliko kusura dobijemo?",50,"−",35,"zvijezda"],
 ["Na farmi je devet kokoši. Svaka ima četiri pileta. Koliko je to pilića?",9,"×",4,"pile"],
 ["U jezeru je osamdeset riba. Ribar je uhvatio dvadeset tri. Koliko je riba ostalo?",80,"−",23,"riba"],
 ["Sedam vaza ima ukupno četrdeset dva cvijeta. U svakoj je jednako. Koliko je cvjetova u jednoj vazi?",42,"÷",7,"cvijet"],
 ["Vjeverica ima trideset osam žirova. Našla je još dvadeset dva. Koliko žirova ima sada?",38,"+",22,"zir"]]];
const RAC={"+":(a,b)=>a+b,"−":(a,b)=>a-b,"×":(a,b)=>a*b,"÷":(a,b)=>a/b},ZNG={"+":"plus","−":"minus","×":"puta","÷":"dijeli"};
IGRE.prica={ime:"Priče sa brojevima",kr:"Priče",v:"skola",ik:"prica",runde:()=>5,start(k){const nv=D.nivo,L=PRICE[nv].length;D.pr=D.pr||{};const od=D.pr[nv]||0;k.sp=mij(Array.from({length:5},(_,i)=>(od+i)%L));D.pr[nv]=(od+5)%L;spremi();k.runda()},
 runda(k){const nv=D.nivo,i=k.sp[k.r],[tx,a,z,b,o]=PRICE[nv][i],t=RAC[z](a,b);k.tr="";k.pit(`<span class="prica">${tx}</span>`,[`pr${nv}_${i}`]);const e=kut_("sto");k.pl.append(e);
 if(z==="+"){e.classList.add("zbr");const G=(n,c="")=>`<div class="grp ${c}">${n<=10&&nv<3?kolG(n,o):kolicina(n,o,nv===3)}</div>`;e.innerHTML=G(a)+G(b,"dolazi");if(nv<3)brojanjeDodirom(e)}
 else if(z==="−"&&nv<3){e.classList.add("bijelo");e.innerHTML=kolG(a,o);const l=$$(".ob",e);l.slice(a-b).forEach((x,j)=>setTimeout(()=>x.classList.add("otisli"),2600+j*180));let c=0;l.slice(0,a-b).forEach(x=>x.onclick=()=>{if(x.dataset.b)return;x.dataset.b=1;c++;x.style.opacity=.5;Zvuk.sfx("broji",c-1);Zvuk.reci("n"+c)})}
 else if(z==="−"){e.classList.add("bijelo");e.innerHTML=kolicina(a,o,true);$$("rect",e).reverse().slice(0,b).forEach((x,j)=>setTimeout(()=>{x.setAttribute("fill-opacity",".12");x.setAttribute("stroke-opacity",".25")},2600+j*22))}
 else if(z==="×"){e.remove();grupe(k,a,b,o)}
 else{e.style.flexDirection="column";podjela(e,mozeSlika(a,b),b,t,o)}
 const rj=async()=>{$(".obl span").innerHTML=`${a} ${z} ${b} = <b>${t}</b>`;await Zvuk.reci("n"+a,ZNG[z],"n"+b,"jednako","n"+t)};
 if(nv===3){jedn("<u>?</u>",k);const st=k.dobro;k.dobro=async(n,op)=>{k.dobro=st;await rj();if(k.ziv())st.call(k,n,op,{})};return odgovorRacun(k,t,"prica",[])}
 odgovori(k,t,opcije(t,0,k.max,kolikoOpcija()),{oper:"prica",poslije:rj})}};
