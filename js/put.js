// Današnji put (oko 10 minuta dnevno), ponavljanje, sedmični izvještaj i sigurnosne kopije
/* ================= PONAVLJANJE ================= */
// brojevi koje treba vratiti: prvo teški i oni kojima je vrijeme, pa ostali iz ovog svijeta
function zaPonavljanje(k){const max=SVJ[D.nivo].max,l=Object.entries(D.num).map(([n,q])=>[+n,q]).filter(([n,q])=>n<=max&&q.d+q.l>0).map(([n,q])=>[n,(1-uspjeh(q))*3+(zna(q)?0:1)+(dospio(q)?1.5:0)+Math.random()*.6]).sort((a,b)=>b[1]-a[1]).slice(0,k).map(x=>x[0]);
 for(const n of mij(D.nivo===3?SVJ[3].br:Array.from({length:Math.min(max,5)},(_,i)=>i+1)))if(l.length<k&&!l.includes(n))l.push(n);return mij(l)}
IGRE.ponovi={ime:"Ponavljanje",v:"put",ik:"ponovi",start(k){k.br=zaPonavljanje(6);k.R=k.br.length;k.runda()},
 runda(k){const n=k.br[k.r],m=k.max,z=D.zv[n]||[],vr=k.r===2&&z[2]?"pisi":["nadji","koliko","fali"][k.r%3],od=n>20?10:0,naj=m<=10?m:n>20?100:20,o=()=>opcije(n,od,naj,kolikoOpcija());k.tr="";
 if(vr==="pisi"){k.pit(`Napiši broj <b>${n}</b>`,["g_pisi","n"+n]);return pisanjeSam(k.pl,n,{ep:k.ep,gotovo:p=>{k.prvi=p;if(p)k.zar++;const s=$$(".nap svg")[k.r];s&&s.classList.add(p?"ima":"pola");k.dalje()}})}
 if(vr==="koliko"&&n){k.pit("Koliko ih ima?",["g_koliko"]);k.pl.append(kut_("sto bijelo",kolicina(n,izb(SVI),n>20)));return odgovori(k,n,o(),{ids:["n"+n]})}
 if(vr==="fali"&&n&&n<100){const d=n>20&&n%10===0?10:1;k.pit("Koji broj nedostaje?",["l_fali"]);k.pl.append(kut_("rac fal",`${n-d}<i></i><u>?</u><i></i>${n+d}`));return odgovori(k,n,o(),{ids:["n"+n],poslije:async()=>{$(".fal u").textContent=n}})}
 k.pit("Pronađi broj koji čuješ!",["l_nadji","n"+n]);const e=kut_("uk nud4 brj");e.dataset.max="1";k.pl.append(e);biraj(k,e,o().map(x=>({h:x,ok:x===n,g:"n"+x})),{n})}};

/* ================= DANAŠNJI PUT ================= */
const TEME_P=[["oblici","plus","novac","oblici","minus","prica","sat"],["plus","oblici","minus","prica","sat","novac","puta"],["plus","sat","minus","prica","puta","novac","oblici","dijeli"],["plus","sat","minus","prica","puta","novac","dijeli","oblici"]];
const KR={nahrani:"Jabuke",krokodil:"Krokodil",koliko:"Brojanje",pisi:"Pisanje"};
const IGRE_P=["nahrani","zabac","krijesnice","voz","krokodil","raketa","tacke","prodavnica","parovi","pisi"];
function putDanas(){const t=danas();if(D.put&&D.put.dan===t&&(D.put.i>0||D.put.nivo===D.nivo))return D.put;
 const n=sljedeci(),d=danBr(),T=TEME_P[D.nivo],k=[],vj=Object.values(D.num).filter(q=>q.d+q.l>0).length;
 k.push({v:"igra",id:vj>=3?"ponovi":"koliko"});k.push(n===undefined?{v:"igra",id:T[(d+3)%T.length]}:{v:"lek",n});k.push({v:"igra",id:IGRE_P[d*3%10]},{v:"igra",id:T[d%T.length]});
 D.put={dan:t,nivo:D.nivo,k,i:0,p:0};spremi();return D.put}
// zvjezdice za ovu sedmicu: dani kad je put završen. Preskočen dan ništa ne briše.
const pon=(t=danBr())=>t-(t+3)%7,DANI=["Pon","Uto","Sri","Čet","Pet","Sub","Ned"];
const sedZv=()=>{const p=pon(),t=danBr();return `<div class="sed" aria-label="Zvjezdice ove sedmice">${DANI.map((d,i)=>`<span class="${D.zvj.includes(danTx(p+i))?"ima":""} ${p+i===t?"dns":""}">${slika("zvijezda")}<b>${d}</b></span>`).join("")}</div>`};
function vPut(){const p=putDanas(),kor=[...p.k,{v:"poklon"}],i=p.i;UPUTU=false;
 const k=ekran(`<div class="putb">${Svijet.pozadina(D.nivo,"bg")}</div><div class="gore">${nazad("mapa")}${sedZv()}${jabuke()}</div><div class="pit">${brojko({mood:p.p?"slavi":"sretan"})}<button class="obl">${ik("zvuk")}<span>${p.p?"Put je završen! Vidimo se sutra!":i===0?"Krenimo na današnji put!":i<4?"Idemo dalje!":"Otvori poklon!"}</span></button></div><div class="putc"></div><div class="tipke"><button class="dug zel vel" data-a="kreni">${p.p?ik("mapa")+"Mapa":i<4?ik("put")+"Kreni!":ik("poklon")+"Otvori!"}</button></div>`,"vput");
 const gl=()=>Zvuk.reci(p.p?"put_kraj":i===0?"put_start":i<4?"put_dalje":"put_poklon");$(".obl",k).onclick=gl;
 const c=$(".putc",k),W=c.clientWidth,H=c.clientHeight,up=W/H<1.05,R=up?Math.min(W*.13,H*.066):Math.min(W*.07,H*.2),P=kor.map((_,j)=>up?[W*(j%2?.68:.32),H*(.09+j*.195)]:[W*(.1+j*.2),H*(j%2?.33:.55)]);
 const ime=q=>q.v==="lek"?`Broj ${q.n}`:q.v==="poklon"?"Poklon":KR[q.id]||IGRE[q.id].kr||IGRE[q.id].ime,BO=["#0a8fa3","#25a368","#f2564d","#2f7de1","#d63384"];
 let d=`M${P[0].join(" ")}`;for(let j=1;j<5;j++){const[a,b]=P[j-1],[x,y]=P[j];d+=up?`C${a} ${(b+y)/2} ${x} ${(b+y)/2} ${x} ${y}`:`C${(a+x)/2} ${b} ${(a+x)/2} ${y} ${x} ${y}`}const f=Math.max(12,R*.36);
 c.innerHTML=`<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><g fill="none" stroke-linecap="round"><path d="${d}" stroke="${INK}" stroke-width="${R*.62}"/><path d="${d}" stroke="#ffe6a3" stroke-width="${R*.5}"/><path d="${d}" stroke="#c98a00" stroke-width="${R*.07}" stroke-dasharray="${R*.02} ${R*.3}"/></g>${kor.map((q,j)=>{const[x,y]=P[j],g=j<i||p.p,s=j===i&&!p.p,w=ime(q),sw=w.length*f*.56+f*1.1,v=R*1.25;
  return `<g class="pko${s?" sada":""}" data-j="${j}" tabindex="0" role="button" aria-label="${w}${g?", gotovo":""}"><g class="poskok"><circle cx="${x}" cy="${y}" r="${R}" fill="${g?"#7ed957":BO[j]}" stroke="${INK}" stroke-width="${R*.09}"/><circle cx="${x}" cy="${y}" r="${R*.8}" fill="#fff"/>${q.v==="lek"?`<text x="${x}" y="${y+R*.33}" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="${q.n>9?R*.92:R*1.1}" fill="${bojaBroja(q.n>20&&q.n%10===0?q.n/10:q.n)}">${q.n}</text>`:`<svg x="${x-v/2}" y="${y-v/2}" width="${v}" height="${v}" viewBox="0 0 64 64">${sg(IK[q.v==="poklon"?"poklon":IGRE[q.id].ik]||OBJ[IGRE[q.id].ik],4)}</svg>`}${g?`<circle cx="${x+R*.72}" cy="${y-R*.68}" r="${R*.34}" fill="#25a368" stroke="#fff" stroke-width="${R*.07}"/><path d="M${x+R*.57} ${y-R*.67}l${R*.12} ${R*.13}l${R*.2} ${-R*.25}" fill="none" stroke="#fff" stroke-width="${R*.1}" stroke-linecap="round" stroke-linejoin="round"/>`:""}</g><rect x="${x-sw/2}" y="${y+R*1.12}" width="${sw}" height="${f*1.5}" rx="${f*.75}" fill="#fff"/><text x="${x}" y="${y+R*1.12+f*1.08}" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="${f}" fill="${INK}">${w}</text></g>`}).join("")}</svg>`;
 const kreni=j=>{if(p.p)return vDom();if(j!==i){const s=$(".pko.sada .poskok",k);s&&s.animate([{transform:"scale(1)"},{transform:"scale(1.2)"},{transform:"scale(1)"}],400);return Zvuk.sfx("pop")}
  if(i>=4)return otvoriPoklon();UPUTU=true;const q=p.k[i];if(q.v==="lek"){const z=D.zv[q.n]||[],x=z.findIndex(v=>!v);vLekcija(q.n,x<0?0:x)}else vIgra(q.id)};
 $$(".pko",k).forEach(g=>{g.addEventListener("click",()=>kreni(+g.dataset.j));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")kreni(+g.dataset.j)})});
 klik(k,"[data-a=kreni]",()=>kreni(i));klik(k,"[data-a=nazad]",()=>vDom());PONOVI=()=>vPut();gl()}
function putDalje(){const p=D.put;if(p&&p.i<4)p.i++;UPUTU=false;spremi();odmor()||vPut()}
const PUTA_P=5; // svaki peti završen put donosi novu odjeću
function otvoriPoklon(){const p=D.put;if(p.p)return;p.p=1;p.i=4;const t=danas();if(!D.zvj.includes(t))D.zvj.push(t);dnevnik().p=1;dajJabuka(6);let nova=null;const j=D.zvj.length;
 if(j%PUTA_P===0){nova=izb(Object.keys(KAPE).filter(n=>KAPE[n].c&&!D.kape.includes(n)))||null;if(nova){D.kape.push(nova);D.od[KAPE[nova].t]=nova}}spremi();konfete(40);Zvuk.sfx("kraj");const ost=PUTA_P-j%PUTA_P;
 const e=prozor(`${brojko({mood:"slavi",jabuke:6})}<h2>Današnji put je završen!</h2><div class="dobio">${slika("jabuka").repeat(6)}</div><p>+6 jabuka i zvjezdica za danas</p>${nova?`<p><b>Iznenađenje! Nova odjeća: ${KAPE[nova].ime}</b></p>`:`<p>Još ${ost} ${mnozina(ost,["put","puta","puta"])} do iznenađenja</p>`}<button class="dug zel" data-a="da">Dalje</button>`);klik(e,"[data-a=da]",()=>odmor()||(vrijemeZaNivo()?prijedlogNivoa():vPut()));Zvuk.reci("put_kraj")}

/* ================= SEDMIČNI IZVJEŠTAJ ================= */
const VJEST={"+":"sabiranje","−":"oduzimanje","×":"množenje","÷":"dijeljenje",oblici:"oblici",sat:"sat",novac:"novac",prica:"priče sa brojevima"};
const SAVJET={
 malo:["Dovoljno je 10 minuta dnevno, uvijek u isto vrijeme, npr. poslije užine. Današnji put je napravljen baš za to.","Kratko i često uči bolje nego dugo i rijetko. Probajte jedan današnji put svaki dan."],
 b5:["Brojite stvari koje dijete drži u ruci: kašike za stol, čarape, stepenice. Neka dodirne svaku dok broji.","Zamolite dijete da vam donese tačno toliko kockica, pa zajedno provjerite."],
 b10:["Pokažite broj prstima i pitajte koliko još fali do deset.","Igrajte se kockom: bacite je, pa neka dijete pokaže isti broj prstima."],
 b20:["Složite deset kockica u red, pa dodajte ostale: deset i tri je trinaest.","Tražite brojeve od 11 do 20 na kućama i autobusima u šetnji."],
 b100:["Složite kockice u gomilice po deset, pa brojite: deset, dvadeset, trideset.","Čitajte zajedno brojeve na računu ili registraciji i pitajte koja cifra pokazuje desetice."],
 "+":["Za stolom: tri maline i još dvije, koliko je to? Neka dijete prvo pogodi, pa prebroji.","Sabirajte na prstima: jedna ruka je prvi broj, druga ruka je drugi."],
 "−":["Stavite pet grožđica, pojedite dvije i pitajte koliko je ostalo.","Silazite niz stepenice i brojite unazad."],
 "×":["Složite parove čarapa: tri para po dvije čarape, koliko je to?","Slažite kockice u jednake redove i brojite red po red."],
 "÷":["Neka dijete podijeli kekse na tanjire tako da svi dobiju jednako.","Podijelite karte ili kockice na dva igrača i pitajte koliko ima svaki."],
 oblici:["Tražite oblike po kući: ko prvi nađe krug, a ko pravougaonik?","Crtajte oblike u pijesku ili brašnu i brojite im stranice."],
 sat:["Nacrtajte sat i namjestite ga na vrijeme spavanja. Pitajte: šta radimo kad sat ovako izgleda?","Kad je puni sat, pogledajte zajedno pravi sat i pitajte koliko je sati."],
 novac:["U prodavnici dajte djetetu nekoliko maraka i neka samo plati.","Igrajte se prodavnice sa pravim kovanicama od 1, 2 i 5 maraka."],
 prica:["Izmislite priču o večeri: imali smo šest kolača, pojeli smo dva. Pitajte koliko je ostalo.","Neka dijete izmisli zadatak za vas, a vi ga riješite naglas."],
 dobro:["Ide odlično! Pustite dijete da vas nauči: neka vam objasni kako se piše najteži broj.","Sve ide dobro. Pogledajte može li na sljedeći nivo, u podešavanjima ispod."]};
function sedmica(d,p){const R={min:0,d:0,l:0,n:{},op:{},nau:new Set(),dani:0,put:0,po:[]};for(let i=0;i<7;i++){const t=danTx(p+i),m=Math.round((d.vr[t]||0)/60),x=d.dan[t];R.po.push({m,p:x&&x.p||d.zvj.includes(t)});R.min+=m;if(m||x)R.dani++;if(!x)continue;R.put+=x.p?1:0;R.d+=x.d;R.l+=x.l;for(const a of["n","op"])for(const k in x[a]){const q=R[a][k]||(R[a][k]=[0,0]);q[0]+=x[a][k][0];q[1]+=x[a][k][1]}[...x.kr,...x.zn].forEach(n=>R.nau.add(n))}
 R.nau=[...R.nau].sort((a,b)=>a-b);R.tesko=Object.entries(R.n).filter(([n,q])=>q[1]&&!zna(d.num[n])).sort((a,b)=>b[1][1]/(b[1][0]+b[1][1])-a[1][1]/(a[1][0]+a[1][1])||b[1][1]-a[1][1]).slice(0,5).map(x=>+x[0]);
 R.obl=Object.entries(R.op).filter(([k,q])=>VJEST[k]&&q[0]+q[1]>=4&&q[0]/(q[0]+q[1])<.7).sort((a,b)=>a[1][0]/(a[1][0]+a[1][1])-b[1][0]/(b[1][0]+b[1][1])).map(x=>x[0]);
 const n=R.tesko[0],kl=R.dani<3?"malo":R.obl[0]?R.obl[0]:n!=null?(n<=5?"b5":n<=10?"b10":n<=20?"b20":"b100"):"dobro",l=SAVJET[kl];R.savjet=l[(p/7|0)%l.length];R.pros=R.d+R.l?Math.round(100*R.d/(R.d+R.l)):null;return R}
const imaSed=(d,p)=>Array.from({length:7},(_,i)=>danTx(p+i)).some(t=>d.dan[t]||d.vr[t]);
const noviIzvjestaj=()=>{const p=pon()-7;return S.vid!==danTx(p)&&S.djeca.some(d=>imaSed(d,p))};
const dat=n=>{const[,m,d]=danTx(n).split("-");return `${+d}.${+m}.`};
function izvjestaj(el,d,pm){const p0=pon();if(pm===undefined)pm=noviIzvjestaj()&&imaSed(d,p0-7)?p0-7:p0;if(pm===p0-7&&S.vid!==danTx(pm)){S.vid=danTx(pm);spremi()}
 const R=sedmica(d,pm),Q=sedmica(d,pm-7),mx=Math.max(10,...R.po.map(x=>x.m)),ima=imaSed(d,pm),raz=Q.min?R.min-Q.min:null,sp=(l,f)=>l.length?l.join(", "):f,vj=[R.tesko.length?`brojevi ${R.tesko.join(", ")}`:"",...R.obl.map(k=>VJEST[k])].filter(Boolean);
 el.innerHTML=`<div class="izg_"><button class="mal" data-s="-7" aria-label="Ranija sedmica" ${pm<=p0-56?"disabled":""}>‹</button><h2>Sedmični izvještaj: ${esc(d.ime)}<small>${pm===p0?"ova sedmica, ":pm===p0-7?"prošla sedmica, ":""}${dat(pm)} – ${dat(pm+6)}</small></h2><button class="mal" data-s="7" aria-label="Kasnija sedmica" ${pm>=p0?"disabled":""}>›</button></div>`+(ima?`
 <div class="izk"><div><b>${R.min} min</b><span>igre${raz===null?"":raz===0?", isto kao sedmicu prije":`, ${Math.abs(raz)} min ${raz>0?"više":"manje"} nego sedmicu prije`}</span></div><div><b>${R.dani} ${mnozina(R.dani,["dan","dana","dana"])}</b><span>sa igrom, ${R.put} ${mnozina(R.put,["završen put","završena puta","završenih puteva"])}</span></div><div><b>${R.pros===null?"–":R.pros+" %"}</b><span>tačnih odgovora</span></div></div>
 <div class="stup" role="img" aria-label="Minute igre po danima: ${R.po.map((x,i)=>`${DANI[i]} ${x.m}`).join(", ")}">${R.po.map((x,i)=>`<div><em>${x.m||""}</em><i style="height:${x.m/mx*100}%"></i><span>${DANI[i]}</span><u>${x.p?slika("zvijezda"):""}</u></div>`).join("")}</div><small class="leg2">Minute igre po danima. Zvjezdica: završen današnji put.</small>
 <div class="izt"><div class="d1"><h3>Naučeno</h3><p>${R.nau.length?`Brojevi ${R.nau.join(", ")}`:"Nema novih brojeva."}</p></div><div class="d2"><h3>Treba vježbati</h3><p>${vj.length?vj.join("; ")[0].toUpperCase()+vj.join("; ").slice(1):"Ništa posebno, sve ide dobro."}</p></div><div class="d3"><h3>Savjet za kuću</h3><p>${R.savjet}</p></div></div>
 <button class="mal gl" data-a="pod">Pošalji izvještaj</button>`:`<p class="praz_">Još nema podataka za ovu sedmicu. Izvještaj se puni sam dok dijete igra.</p>`);
 $$("[data-s]",el).forEach(b=>b.onclick=()=>izvjestaj(el,d,pm+ +b.dataset.s));const g=$("[data-a=pod]",el);if(g)g.onclick=async()=>{const tx=`Brojko, ${dat(pm)} – ${dat(pm+6)}\n${d.ime}: ${R.min} min igre, ${R.dani} ${mnozina(R.dani,["dan","dana","dana"])}${R.pros===null?"":`, ${R.pros} % tačnih odgovora`}\nNaučeno: ${sp(R.nau,"nema novih brojeva")}\nTreba vježbati: ${sp(vj,"ništa posebno")}\nSavjet: ${R.savjet}`;
  try{if(navigator.share)await navigator.share({text:tx});else{await navigator.clipboard.writeText(tx);g.textContent="Kopirano"}}catch(e){if(e.name!=="AbortError")prozorTx("Slanje nije uspjelo na ovom uređaju.")}}}
const prozorTx=(t,o="")=>{const e=prozor(`<h2>${t}</h2>${o?`<p>${o}</p>`:""}<button class="dug zel" data-a="da">U redu</button>`);klik(e,"[data-a=da]",()=>e.remove());return e};

/* ================= SIGURNOSNE KOPIJE ================= */
// 1) svaki dan jedna automatska kopija na uređaju (zadnjih 7)  2) kopija koju roditelj pošalje sebi i vrati na bilo kojem uređaju
const kopBaza=()=>new Promise((ok,no)=>{const r=indexedDB.open("brojko-kopije",1);r.onupgradeneeded=()=>r.result.createObjectStore("k");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kopRad=async(nacin,f)=>{const b=await kopBaza();try{return await new Promise((ok,no)=>{const q=f(b.transaction("k",nacin).objectStore("k"));q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}finally{b.close()}};
async function svakiDanKopija(){try{const l=(await kopRad("readonly",s=>s.getAllKeys())).sort();
  if(!localStorage.getItem(KLJ)&&l.length){const x=JSON.parse(await kopRad("readonly",s=>s.get(l[l.length-1])));if(!S.djeca.length&&x.djeca.length&&!$("#ime")?.value){S={...x,djeca:x.djeca.map(sredi)};spremi();primijeni();vKo()}return} // podaci su nestali: vrati zadnju kopiju
  if(!S.djeca.length||l.includes(danas()))return;const tx=JSON.stringify(S);await kopRad("readwrite",s=>s.put(tx,danas()));for(const k of l.slice(0,Math.max(0,l.length-6)))await kopRad("readwrite",s=>s.delete(k))}catch(e){}}
// podaci iz fajla se provjere prije upotrebe
const cijeli=(v,m=1e7)=>Math.max(0,Math.min(m,Math.round(+v)||0)),par=o=>{const r={};for(const k in o||{}){const n=+k,q=o[k];if(Number.isInteger(n)&&n>=0&&n<=100&&q&&typeof q==="object")r[n]={d:cijeli(q.d),l:cijeli(q.l),...(q.k!=null?{k:cijeli(q.k,5)}:{}),...(q.t!=null?{t:cijeli(q.t)}:{}),...(q.z?{z:String(q.z).replace(/[^01]/g,"").slice(-6)}:{}),...(q.zn?{zn:1}:{})}}return r};
const DAT=/^\d{4}-\d\d-\d\d$/;
function ocisti(d){const op={},vr={},dan={},zv={},r={};for(const k in d.op||{})if(VJEST[k])op[k]={d:cijeli(d.op[k].d),l:cijeli(d.op[k].l)};for(const k in d.vr||{})if(DAT.test(k))vr[k]=cijeli(d.vr[k],86400);
 const bn=l=>(Array.isArray(l)?l:[]).map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<=100),dv=(o,f)=>{const q={};for(const k in o||{})if(f(k)&&Array.isArray(o[k]))q[k]=[cijeli(o[k][0]),cijeli(o[k][1])];return q};
 for(const k in d.dan||{})if(DAT.test(k)){const x=d.dan[k]||{};dan[k]={d:cijeli(x.d),l:cijeli(x.l),n:dv(x.n,n=>+n>=0&&+n<=100),op:dv(x.op,n=>VJEST[n]),kr:bn(x.kr),zn:bn(x.zn),ig:{},p:x.p?1:0}}
 for(const k in d.zv||{})if(+k>=0&&+k<=100&&Array.isArray(d.zv[k]))zv[+k]=[0,1,2,3].map(i=>d.zv[k][i]?1:0);for(const k in d)if(/^k\d{1,3}$/.test(k))r[k]=1;
 const od={g:"",o:"",v:""};for(const t in od)if(d.od&&KAPE[d.od[t]])od[t]=d.od[t];if(!d.od&&KAPE[d.kapa])od[KAPE[d.kapa].t]=d.kapa;
 return sredi({...r,id:String(d.id||"").replace(/[^\w-]/g,"").slice(0,40)||"d"+Date.now()+sl(999),ime:String(d.ime||"Dijete").slice(0,14),lik:LIKOVI[d.lik]?d.lik:"zeko",nivo:cijeli(d.nivo,3),jab:cijeli(d.jab),ukupno:cijeli(d.ukupno),num:par(d.num),op,zv,vr,dan,od,niz:(d.niz||[]).slice(-24).map(x=>x?1:0),pred:cijeli(d.pred),zvj:[...new Set((d.zvj||[]).filter(x=>DAT.test(x)))],kape:(d.kape||[]).filter(x=>KAPE[x]),kuca:(d.kuca||[]).filter(x=>typeof x==="string"&&/^\w+$/.test(x)),...(BOD[d.bod]?{bod:d.bod}:{}),...(d.tema in TEME?{tema:d.tema}:{})})}
// spoji dva zapisa istog djeteta: ništa naučeno se ne gubi
function spojiDijete(a,b){const v=b.ukupno>a.ukupno?b:a,m=v===a?b:a,r=JSON.parse(JSON.stringify(v)),vise=(o,p)=>{for(const k in p)if(!o[k]||p[k].d+p[k].l>o[k].d+o[k].l)o[k]=p[k]},un=(x,y)=>[...new Set([...x,...y])];vise(r.num,m.num);vise(r.op,m.op);vise(r.dan,m.dan);
 for(const n in m.zv)r.zv[n]=[0,1,2,3].map(i=>(r.zv[n]||[])[i]||m.zv[n][i]?1:0);for(const k in m)if(/^k\d+$/.test(k))r[k]=1;for(const t in m.vr)r.vr[t]=Math.max(r.vr[t]||0,m.vr[t]);r.kape=un(r.kape,m.kape);r.kuca=un(r.kuca,m.kuca);r.zvj=un(r.zvj,m.zvj).sort();r.nivo=Math.max(r.nivo,m.nivo);r.id=a.id;r.ime=a.ime;return r}
const kopijaTx=()=>JSON.stringify({app:"brojko",v:2,kad:danas(),...S});
async function posaljiKopiju(){const ime=`brojko-kopija-${danas()}.txt`,f=new File([kopijaTx()],ime,{type:"text/plain"});let ok=false;
 try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});ok=true}}catch(e){if(e.name==="AbortError")return false}
 if(!ok){const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=ime;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}S.kop=danas();spremi();return true}
const krunaBr=d=>Object.keys(d.zv).filter(n=>d.zv[n].every(Boolean)).length;
function ucitajKopiju(tx){let x;try{x=JSON.parse(tx);if(!Array.isArray(x.djeca)||!x.djeca.length)throw 0;x.djeca=x.djeca.slice(0,30).map(ocisti)}catch(e){return prozorTx("Ovaj fajl nije kopija aplikacije Brojko.")}
 const par_=x.djeca.map(d=>[d,S.djeca.find(q=>q.id===d.id)||S.djeca.find(q=>q.ime.toLowerCase()===d.ime.toLowerCase()&&q.lik===d.lik)]);
 const e=prozor(`<h2>Vratiti ovu kopiju?</h2><div class="kopl">${par_.map(([d,q])=>`<div>${lik(d.lik)}<b>${esc(d.ime)}</b><span>${krunaBr(d)} ${mnozina(krunaBr(d),["kruna","krune","kruna"])}, ${q?"spaja se s profilom na ovom uređaju":"dodaje se novi profil"}</span></div>`).join("")}</div><p>Ništa naučeno na ovom uređaju se ne briše.</p><div class="tipke"><button class="dug" data-a="ne">Odustani</button><button class="dug zel" data-a="da">Vrati</button></div>`);
 klik(e,"[data-a=ne]",()=>e.remove());klik(e,"[data-a=da]",()=>{const did=D&&D.id;par_.forEach(([d,q])=>{if(q)S.djeca[S.djeca.indexOf(q)]=spojiDijete(q,d);else S.djeca.push(d)});D=S.djeca.find(d=>d.id===did)||null;spremi();primijeni();vKo()})}
function kopije(el){const n=S.kop?danBr()-danBr(S.kop):null;el.className="kops";el.innerHTML=`<h2>Sigurnosna kopija</h2><p>Napredak se čuva na ovom uređaju. Pošaljite sebi kopiju (Viber, e-mail ili Google disk), pa je vratite na bilo kojem tabletu ili telefonu.</p><p class="${n===null||n>14?"upoz":""}">Zadnja poslana kopija: <b>${n===null?"nijedna":n===0?"danas":n===1?"jučer":`prije ${n} ${mnozina(n,["dan","dana","dana"])}`}</b></p><div class="tipke"><button class="mal gl" data-a="sp">Pošalji kopiju</button><button class="mal" data-a="vr">Vrati kopiju</button><button class="mal" data-a="st">Starije stanje</button><input type="file" id="fj" accept=".txt,.json,text/plain,application/json" hidden></div>`;
 $("[data-a=sp]",el).onclick=async()=>{if(await posaljiKopiju())el.isConnected&&kopije(el)};$("[data-a=vr]",el).onclick=()=>$("#fj").click();$("#fj",el).onchange=async e=>{const f=e.target.files[0];if(f)ucitajKopiju(await f.text());e.target.value=""};
 $("[data-a=st]",el).onclick=async()=>{let l=[];try{l=(await kopRad("readonly",s=>s.getAllKeys())).sort().reverse()}catch(e){}if(!l.length)return prozorTx("Još nema starijih stanja.","Brojko svaki dan sam sačuva jedno stanje, zadnjih 7 dana igre.");
  const e=prozor(`<h2>Vrati starije stanje</h2><p>Svi profili se vraćaju kako su bili na početku tog dana.</p><div class="tipke">${l.map(k=>`<button class="dug" data-k="${k}">${dat(danBr(k))}</button>`).join("")}</div><button class="dug" data-a="ne">Odustani</button>`);klik(e,"[data-a=ne]",()=>e.remove());
  klik(e,"[data-k]",async b=>{const x=JSON.parse(await kopRad("readonly",s=>s.get(b.dataset.k)));e.remove();const q=prozor(`<h2>Vratiti stanje od ${dat(danBr(b.dataset.k))}?</h2><p>Sve poslije toga se briše sa ovog uređaja.</p><div class="tipke"><button class="dug crv" data-a="da">Vrati</button><button class="dug" data-a="ne">Odustani</button></div>`);klik(q,"[data-a=ne]",()=>q.remove());klik(q,"[data-a=da]",()=>{S={...x,djeca:x.djeca.map(sredi)};D=null;spremi();primijeni();vKo()})})}}
