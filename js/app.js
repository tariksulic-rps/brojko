// Brojko – profili, mapa, lekcije, kućica i kutak za roditelje
const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const APP=$("#app"),sl=n=>Math.random()*n|0,izb=a=>a[sl(a.length)],mij=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=sl(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pauza=ms=>new Promise(r=>setTimeout(r,ms));
/* ---- spremanje (samo na ovom uređaju) ---- */
const KLJ="brojko-1";
let S={djeca:[],pod:{glas:true,sfx:true,muzika:false,limit:0}};
try{const x=JSON.parse(localStorage.getItem(KLJ));if(x&&Array.isArray(x.djeca))S={djeca:x.djeca.map(sredi),pod:{...S.pod,...x.pod}}}catch(e){}
function sredi(d){return{id:"d"+Date.now()+sl(999),ime:"Dijete",lik:"zeko",nivo:0,jab:0,ukupno:0,num:{},op:{},zv:{},kuca:[],kape:[],kapa:"",vr:{},niz:[],pred:0,...d}}
const spremi=()=>{try{localStorage.setItem(KLJ,JSON.stringify(S))}catch(e){}};
let D=null; // dijete koje se igra
const primijeni=()=>{Zvuk.op.glas=S.pod.glas;Zvuk.op.sfx=S.pod.sfx;Zvuk.muzika(S.pod.muzika)};
/* ---- navigacija ---- */
/* ---- uklapanje u ekran ---- */
// najveća veličina kvadrata tako da n komada stane u W x H; vraća [kolone, veličina]
function najbolje(n,W,H,ra=6,om=1){let b=[1,0];for(let c=1;c<=n;c++){const r=Math.ceil(n/c),s=Math.min((W-ra*(c-1))/c,(H-ra*(r-1))/r*om);if(s>b[1]+.5)b=[c,s]}return b}
function uklopi(e){const n=+e.dataset.n||e.children.length;if(!n||!e.clientWidth)return;if(e.firstElementChild.tagName==="SPAN"){e.style.paddingInline=0;return}const m=Math.min(e.clientWidth,e.clientHeight),ra=Math.max(3,Math.min(16,m*.03)),[c,s0]=najbolje(n,e.clientWidth*.96,e.clientHeight*.94,ra),s=Math.floor(Math.min(s0,m*(+e.dataset.max||.62)));e.style.setProperty("--s",s+"px");e.style.setProperty("--ra",ra+"px");e.style.paddingInline=Math.max(0,(e.clientWidth-c*s-(c-1)*ra)/2-1)+"px"}
// n okvira u c kolona, nepotpun zadnji red ide u sredinu
function resetka(p,n,c){const o=n%c;p.style.gridTemplateColumns=`repeat(${c*2},minmax(0,1fr))`;p.style.gridAutoRows="minmax(0,1fr)";[...p.children].forEach((x,i)=>x.style.gridColumn=(o&&i===n-o?`${c-o+1} / `:"")+"span 2")}
const RO=new ResizeObserver(l=>l.forEach(x=>x.target.isConnected?uklopi(x.target):RO.unobserve(x.target)));
const uk=(k=document)=>$$(".uk",k).forEach(e=>{uklopi(e);RO.observe(e)});
const uspravno=()=>innerHeight>innerWidth;
let PONOVI=null,rt=0,zadW=innerWidth,zadH=innerHeight;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth===zadW&&innerHeight===zadH)return;zadW=innerWidth;zadH=innerHeight;if(PONOVI&&!$(".zav"))PONOVI()},180)});
let ciscenje=[],EP=0;const naKraju=f=>ciscenje.push(f);
function ekran(html,cls=""){EP++;PONOVI=null;ciscenje.forEach(f=>{try{f()}catch(e){}});ciscenje=[];$$(".konf,.leteca").forEach(x=>x.remove());Zvuk.stani();document.body.className=D?"w"+D.nivo:"";APP.innerHTML=`<div class="pog ${cls}">${html}</div>`;return APP.firstElementChild}
const brda=`<svg class="brda" viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120C200 20 420 60 640 110C860 160 1040 40 1200 80V300H0Z" fill="var(--tlo)"/><path d="M0 220C260 120 520 200 760 190C960 180 1080 130 1200 170V300H0Z" fill="var(--tlo2)"/></svg>`;
const klik=(k,s,f)=>$$(s,k).forEach(b=>b.addEventListener("click",e=>{Zvuk.sfx("klik");f(b,e)}));
const jabuke=()=>`<div class="jab" aria-label="Jabuke">${slika("jabuka")}<span id="jb">${D.jab}</span></div>`;
const nazad=t=>`<button class="dug okr" data-a="nazad" aria-label="Nazad">${ik(t||"nazad")}</button>`;
/* ---- evidencija ---- */
const danas=()=>{const d=new Date;return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
function biljezi(ok,n,op){const u=(o,k)=>{const q=o[k]||(o[k]={d:0,l:0});ok?q.d++:q.l++};if(n!=null&&n<=100)u(D.num,n);if(op)u(D.op,op);D.niz.push(ok?1:0);if(D.niz.length>24)D.niz.shift();spremi()}
function dajJabuka(k){D.jab+=k;D.ukupno+=k;spremi();const j=$("#jb");if(j)j.textContent=D.jab}
// teži brojevi dolaze češće
function broj(a,b,osim){const t=[];for(let i=a;i<=b;i++){if(i===osim)continue;const q=D.num[i]||{d:0,l:0};t.push([i,1+3*q.l/(q.d+q.l+1)+(q.d?0:.6)])}let r=Math.random()*t.reduce((s,x)=>s+x[1],0);for(const [i,w] of t){r-=w;if(r<=0)return i}return t[0][0]}
function opcije(n,a,b,k){const s=new Set([n]),bl=mij([n-1,n+1,n-2,n+2,...(b>20?[n+10,n-10,(n%10)*10+(n/10|0)]:[n+3,n-3])]);for(const x of bl)if(s.size<k&&x>=a&&x<=b)s.add(x);let g=0;while(s.size<k&&g++<200)s.add(a+sl(b-a+1));return mij([...s])}
const preciznost=()=>D.niz.length?D.niz.reduce((a,b)=>a+b,0)/D.niz.length:.7;
const kolikoOpcija=()=>D.nivo===0&&D.ukupno<12?2:preciznost()>.85&&D.nivo>0?4:3;
function konfete(k=22){const e=document.createElement("div");e.className="konf";const t=["jabuka","zvijezda","cvijet","srce","zir"];e.innerHTML=Array.from({length:k},()=>slika(izb(t)).replace("<svg",`<svg style="left:${sl(98)}vw;animation-duration:${1.8+Math.random()*1.6}s;animation-delay:${Math.random()*.7}s"`)).join("");document.body.append(e);setTimeout(()=>e.remove(),4200)}
const POHV=["Bravo!","Super!","Odlično!","Tačno!","Sjajno!","Svaka čast!"];

/* ================= INSTALACIJA NA UREĐAJ ================= */
const instalirana=()=>matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches||navigator.standalone===true;
const instDugme=()=>instalirana()?"":`<button class="instal" data-a="inst"><img src="icons/icon-192.png" alt="" width="64" height="64"><span><b>Instaliraj Brojka</b><small>Ikona na ekranu, radi i bez interneta</small></span></button>`;
const instKlik=k=>klik(k,"[data-a=inst]",instaliraj);
addEventListener("appinstalled",()=>{window.INST=null;$$(".instal").forEach(x=>x.remove());const e=prozor(`<img src="icons/icon-192.png" alt="" class="ikv"><h2>Brojko je instaliran!</h2><p>Od sada ga otvori dodirom na ikonu na početnom ekranu.</p><button class="dug zel" data-a="da">U redu</button>`);klik(e,"[data-a=da]",()=>e.remove())});
async function instaliraj(){
 if(window.INST){const p=window.INST;window.INST=null;try{p.prompt();await p.userChoice}catch(e){}return}
 const u=navigator.userAgent,ios=/iPad|iPhone|iPod/.test(u)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),uApp=/FBAN|FBAV|Instagram|Viber|WhatsApp|; wv\)/i.test(u),and=/Android/.test(u);
 const kor=uApp?["Ova stranica je otvorena unutar druge aplikacije.",`Otvori je u ${ios?"Safariju":"Chromeu"}: dodirni meni i izaberi „Otvori u pregledniku“ (Open in browser).`,"Zatim opet dodirni „Instaliraj Brojka“."]
  :ios?["Otvori ovu stranicu u Safariju.","Dodirni dugme Podijeli (Share), kvadrat sa strelicom prema gore.","Izaberi „Add to Home Screen“ (Dodaj na početni ekran), pa „Add“."]
  :and?["Dodirni meni ⋮ gore desno u Chromeu.","Izaberi „Dodaj na početni ekran“ ili „Instaliraj aplikaciju“.","Potvrdi sa „Instaliraj“."]
  :["U Chromeu ili Edgeu klikni ikonu za instalaciju na desnoj strani adresne trake.","Ako je nema, otvori meni ⋮ i izaberi „Instaliraj Brojko“.","Potvrdi sa „Instaliraj“."];
 const e=prozor(`<img src="icons/icon-192.png" alt="" class="ikv"><h2>Instaliraj Brojka</h2><ol class="korl">${kor.map(x=>`<li>${x}</li>`).join("")}</ol><p>${ios&&!uApp?"Na iPadu i iPhoneu ikona počinje bez dosadašnjeg napretka. Prenesi ga kroz Za roditelje, Sigurnosna kopija.":"Ako je Brojko već instaliran, otvori ga preko ikone na početnom ekranu."}</p><button class="dug zel" data-a="da">U redu</button>`);klik(e,"[data-a=da]",()=>e.remove())}
try{instalirana()&&navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}

/* ================= KO IGRA ================= */
function vKo(tiho){D=null;if(!S.djeca.length)return vNovi(true);
 const k=ekran(`${brda}<div class="ko pog skrol">${brojko({mood:"sretan"})}<h1>Ko se igra danas?</h1><div class="djeca">${S.djeca.map(d=>`<button class="dij" data-id="${esc(d.id)}" style="--b:${BOJE[S.djeca.indexOf(d)%7]}">${lik(d.lik)}<b>${esc(d.ime)}</b><small>${slika("jabuka")}${+d.jab||0}</small></button>`).join("")}<button class="dij nov" data-a="novo">${ik("plus")}<b>Novo dijete</b></button></div>${instDugme()}</div>`);instKlik(k);
 klik(k,".dij[data-id]",b=>{D=S.djeca.find(d=>d.id===b.dataset.id);vDom(true)});klik(k,"[data-a=novo]",()=>kapija(()=>vNovi()));PONOVI=()=>vKo(true);if(tiho!==true)Zvuk.reci("ko")}
function vNovi(prvo){let L="jednorog",N=0;
 const k=ekran(`${brda}<div class="pog skrol"><div class="forma kart"><div style="display:flex;align-items:center;gap:16px"><div style="width:96px;flex:none">${brojko()}</div><h2>${prvo?"Zdravo! Ja sam Brojko. Kako se ti zoveš?":"Novo dijete"}</h2></div>
 <div><label for="ime">Ime djeteta</label><input id="ime" type="text" maxlength="14" autocomplete="off" placeholder="npr. Lejla" style="margin-top:8px"></div>
 <div><h3>Izaberi drugara</h3><div class="izb" id="li">${Object.keys(LIKOVI).map(l=>`<button data-l="${l}" class="${l===L?"on":""}" aria-label="${l}">${lik(l)}</button>`).join("")}</div></div>
 <div><h3>Do kojeg broja dijete već broji?</h3><div class="izb niv" id="ni">${SVJ.map((s,i)=>`<button data-n="${i}" class="${i===N?"on":""}">${["Tek počinje","Do 5","Do 10","Do 20 i više"][i]}<small>${s.ime}, ${s.ozn}</small></button>`).join("")}</div></div>
 <div style="display:flex;gap:12px">${prvo?"":`<button class="dug" data-a="nazad">Odustani</button>`}<button class="dug zel" data-a="ok" style="flex:1;min-height:66px;font-size:26px">Krenimo!</button></div></div>${prvo?instDugme():""}</div>`,"nv");instKlik(k);
 klik(k,"#li button",b=>{L=b.dataset.l;$$("#li button").forEach(x=>x.classList.toggle("on",x===b))});klik(k,"#ni button",b=>{N=+b.dataset.n;$$("#ni button").forEach(x=>x.classList.toggle("on",x===b))});klik(k,"[data-a=nazad]",()=>vKo());
 klik(k,"[data-a=ok]",()=>{const i=$("#ime").value.trim();if(!i){$("#ime").focus();$("#ime").style.borderColor="var(--red)";return}D=sredi({ime:i,lik:L,nivo:N});S.djeca.push(D);spremi();vDom(true,true)})}

/* ================= MAPA ================= */
const sljedeci=()=>{const b=SVJ[D.nivo].br;return b.find(n=>!(D.zv[n]||[]).every(Boolean)||!D.zv[n])};
const nivoi=()=>`<div class="nivoi" role="group" aria-label="Težina">${SVJ.map((s,i)=>`<button data-w="${i}" class="${i===D.nivo?"on":""}" aria-pressed="${i===D.nivo}">${s.ozn}</button>`).join("")}</div>`;
function vDom(poz,novo){const sada=sljedeci(),cilj=sada??SVJ[D.nivo].br[0];
 const k=ekran(`<div class="mapa"><div></div></div>
 <div class="dgore"><button class="pozdrav" data-a="ko" aria-label="Promijeni dijete">${lik(D.lik)}${esc(D.ime)}</button>${nivoi()}<div class="desno">${jabuke()}<button class="dug okr" data-a="rod" aria-label="Za roditelje">${ik("postavke")}</button></div></div>
 <div class="ddole"><button class="dug zel" data-a="uci">${ik("olovka")}Uči broj ${cilj}</button><button class="dug crv" data-a="igre">${ik("igra")}Igraonica</button><button class="dug pla" data-a="rac">${ik("plus","bi")}Računanje</button><button class="dug lju" data-a="kuca">${ik("kuca")}Kućica</button></div>`);
 $(".mapa>div").innerHTML=Svijet.mapa(D.nivo,D,cilj,innerWidth,innerHeight,$(".dgore").getBoundingClientRect().bottom,$(".ddole").getBoundingClientRect().top);PONOVI=()=>vDom();
 $$(".st",k).forEach(g=>{const f=()=>{Zvuk.sfx("pop");vLekcija(+g.dataset.n)};g.addEventListener("click",f);g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")f()})});
 klik(k,"[data-w]",b=>{D.nivo=+b.dataset.w;spremi();vDom()});klik(k,"[data-a=ko]",()=>vKo());klik(k,"[data-a=rod]",()=>kapija(vRoditelj));klik(k,"[data-a=uci]",()=>vLekcija(cilj));klik(k,"[data-a=igre]",()=>vIgre("igre"));klik(k,"[data-a=rac]",()=>vIgre("racun"));klik(k,"[data-a=kuca]",vKuca);
 if(odmor())return;if(novo)Zvuk.reci("zdravo")}
/* ================= SPISAK IGARA ================= */
function vIgre(v){const I=Object.entries(IGRE).filter(([,g])=>g.v===v),k=ekran(`${brda}<div class="gore">${nazad("mapa")}<h1>${v==="igre"?"Igraonica":"Računanje"}</h1>${jabuke()}</div><div style="display:grid;justify-content:center;flex:none">${nivoi()}</div><div class="plocice">${I.map(([id,g],i)=>`<button class="plo" data-g="${id}" style="background:${["#e2483f","#2f7de1","#1f8f59","#cf6500","#7a4fd0","#0a7f93","#d63384"][i%7]}"><i>${ik(g.ik)}</i>${g.ime}</button>`).join("")}</div>`);
 // broj kolona tako da sve pločice stanu, zadnji red u sredini
 const p=$(".plocice"),n=I.length,W=p.clientWidth,H=p.clientHeight,ra=12;let naj=[1,0];for(let c=1;c<=n;c++){const r=Math.ceil(n/c),w=(W-ra*(c-1))/c,h=(H-ra*(r-1))/r,q=Math.min(w/1.12,h)*(n%c?.93:1);if(q>naj[1])naj=[c,q]}
 const c=naj[0],r=Math.ceil(n/c),h=(H-ra*(r-1))/r,w=(W-ra*(c-1))/c;resetka(p,n,c);p.style.setProperty("--i",Math.min(h*.56,w*.62)+"px");p.style.setProperty("--f",Math.min(h*.17,w*.125)+"px");
 klik(k,"[data-a=nazad]",()=>vDom());klik(k,"[data-w]",b=>{D.nivo=+b.dataset.w;spremi();vIgre(v)});klik(k,"[data-g]",b=>vIgra(b.dataset.g));PONOVI=()=>vIgre(v)}

/* ================= LEKCIJA ZA JEDAN BROJ ================= */
function vLekcija(n,kor=0){
 const z=D.zv[n]||(D.zv[n]=[0,0,0,0]),b=bojaBroja(n>20?n/10:n),ikone=["zvijezda","jabuka","olovka","kvacica"];
 const k=ekran(`${brda}<div class="gore">${nazad("mapa")}<div class="kor">${ikone.map((x,i)=>`<span class="${i===kor?"on":i<kor?"bio":""}">${ik(x)}</span>`).join("")}</div>${jabuke()}</div><div class="pit"></div><div id="pl" style="--b:${b}"></div>`);
 klik(k,"[data-a=nazad]",()=>vDom());const pl=$("#pl"),ep=EP;
 const pit=(t,ids,mood)=>{const p=$(".pit");p.innerHTML=brojko({n,kapa:D.kapa,mood})+`<button class="obl">${ik("zvuk")}<span>${t}</span></button>`;$(".obl").onclick=()=>Zvuk.reci(...ids);return Zvuk.reci(...ids)};
 const dalje=async()=>{z[kor]=1;spremi();Zvuk.sfx("tacno");await pauza(200);if(ep!==EP)return;if(kor<3)vLekcija(n,kor+1);else krajLekcije(n)};
 const dugme=t=>{const d=document.createElement("button");d.className="dug zel vel";d.textContent=t||"Dalje";d.onclick=()=>{d.disabled=true;dalje()};pl.append(d);return d};
 const tx=pl;
 if(kor===0){ // UPOZNAJ
  const f=n<=10?CINJ[n][0]:n<20?`Deset i ${n-10}, to je ${n}`:n===20?"Dvije desetice, to je 20":`${n/10} ${n<50?"desetice":"desetica"}, to je ${n}`;
  tx.innerHTML=`<div class="upo"><button class="velika"><span class="velb ${n>99?"tri":n>9?"dva":""}">${n}</span></button><button class="cj"><div class="slk">${n<=10?cinjenica(n):kolicina(n)}</div><p>${f}</p></button></div>`;
  $(".velika").onclick=()=>{Zvuk.reci("n"+n);$(".velb").animate([{transform:"scale(1)"},{transform:"scale(1.15) rotate(-4deg)"},{transform:"none"}],400)};$(".cj").onclick=()=>Zvuk.reci("z"+n);
  pit(`Ovo je broj <b>${n}</b>`,["z"+n]);dugme()}
 else if(kor===1){ // BROJI
  if(n===0){let o=3;pit("Pojedi sve jabuke! Šta ostane?",["l_nula"]);tx.innerHTML=`<div class="sto bijelo"><div class="uk" data-n="3">${"abc".split("").map(()=>`<button>${slika("jabuka")}</button>`).join("")}</div></div><div class="uz"><div class="brojac">3</div></div>`;
   uk(pl);$$(".uk button").forEach(x=>x.onclick=async()=>{x.onclick=null;x.style.visibility="hidden";Zvuk.sfx("mljac");$(".brojac").textContent=--o;await Zvuk.reci("n"+o);if(o===0&&ep===EP){await Zvuk.reci("z0");if(ep===EP)dugme()}})}
  else{const vel=n>20,dij=vel?n/10:n,pr=izb(["gljiva","cvijet","leptir","jagoda","riba","patka","pile","kolac"]),p=vel?"korpa":pr;let br=0;
   pit(vel?"Svaka korpa ima deset jabuka. Broji sa mnom!":"Dodirni i broji sa mnom!",["l_broji"]);
   tx.innerHTML=`<div class="sto bijelo"><div class="uk">${Array.from({length:dij},()=>`<button class="stb">${slika(p)}</button>`).join("")}</div></div><div class="uz">${n<=10?`<div class="ps">${prsti(1)}</div>`:""}<div class="brojac">0</div><div class="dt">${n<=20?desetka(0,p):""}</div></div>`;uk(pl);if($(".ps"))$(".ps").style.opacity=.15;if(n>10&&n<=20){$(".dt").classList.add("dv");$(".dt").innerHTML=desetka(0,p)+desetka(0,p)}
   $$(".stb").forEach(x=>x.onclick=async()=>{if(x.dataset.b)return;x.dataset.b=1;br++;const v=vel?br*10:br;x.insertAdjacentHTML("beforeend",`<em class="znak">${v}</em>`);x.animate([{transform:"scale(1)"},{transform:"scale(1.25)"},{transform:"none"}],300);Zvuk.sfx("broji",br-1);$(".brojac").textContent=v;if($(".ps")){$(".ps").style.opacity=1;$(".ps").innerHTML=prsti(br)}if(n<=20)$(".dt").innerHTML=n<=10?desetka(br,p):desetka(Math.min(br,10),p)+desetka(Math.max(0,br-10),p);
    const zadnji=br===dij;await Zvuk.reci("n"+v);if(zadnji&&ep===EP){await Zvuk.reci(izb(["b0","b1","b2"]));if(ep===EP)dugme()}})}}
 else if(kor===2){ // PIŠI: prvo vođeno, pa slobodno
  pit("Vodi bubamaru po stazi!",["l_pisi"]);tx.innerHTML=`<div class="sto bijelo"><div id="tr" style="height:100%;width:100%;display:grid;place-items:center"></div></div><div class="tipke"><button class="dug" id="pk">${ik("lampa")}Pokaži</button></div>`;
  const t=Pisanje.trag($("#tr"),n,{boja:b,gotovo:async()=>{konfete(10);Zvuk.sfx("tacno");biljezi(true,n);await Zvuk.reci("n"+n);await pauza(500);if(ep===EP)sam()}});$("#pk").onclick=()=>t.pokazi();
  const sam=()=>{pit(`Sad napiši <b>${n}</b> bez pomoći!`,["l_sam"]);pisanjeSam(pl,n,{ep,gotovo:()=>dalje()})}}
 else{ // POKAŽI ŠTA ZNAŠ
  const S0=SVJ[D.nivo].br.includes(n)?SVJ[D.nivo]:SVJ.find(s=>s.br.includes(n)),pool=n>20?[20,30,40,50,60,70,80,90,100]:Array.from({length:S0.max+1},(_,i)=>i).filter(i=>i||n===0||S0.max===10);
  const op=()=>mij([n,...mij(pool.filter(x=>x!==n)).sort((a,b)=>Math.abs(a-n)-Math.abs(b-n)).slice(0,4).sort(()=>Math.random()-.5).slice(0,2)]);
  const pitanja=[()=>{pit("Pronađi broj koji čuješ!",["l_nadji","n"+n]);return op().map(x=>[x,`<span>${x}</span>`,x===n])},
   ()=>{pit(`Gdje ih je <b>${n}</b>?`,["l_gdje","n"+n]);return op().map(x=>[x,`<div>${x>20?svgKorpi(x):kolicina(x,"zvijezda")}</div>`,x===n])},
   ()=>{const kk=n>20?10:1,a=n-kk,c=n+kk,niz=n===0?["__","1","2","3"]:c>100?[n-2*kk,a,"__"]:[a,"__",c];pit(`Koji broj nedostaje? &nbsp;${niz.map(x=>x==="__"?"<b>?</b>":x).join(", ")}`,["l_fali"]);return op().map(x=>[x,`<span>${x}</span>`,x===n])}];
  let q=0;const post=()=>{const o=pitanja[q]();pl.className="lekc";tx.innerHTML=`<div class="ops">${o.map(([x,h,t],i)=>`<button class="op" data-t="${t?1:0}" style="--b:${BOJE[(i+q)%7]}">${h}</button>`).join("")}</div>`;uk(pl);
   let prvi=true;$$(".op").forEach(x=>x.onclick=async()=>{if(x.dataset.t==="1"){$$(".op").forEach(y=>y.onclick=null);x.classList.add("da");Zvuk.sfx("tacno");biljezi(prvi,n);await Zvuk.reci("b"+sl(6));if(ep!==EP)return;q++;q<3?post():dalje()}else{x.classList.add("ne");x.onclick=null;prvi=false;Zvuk.sfx("krivo");Zvuk.reci("p"+sl(3))}})};post()}
}
const svgKorpi=x=>`<div class="uk">${slika("korpa").repeat(x/10)}</div>`;
function pisanjeSam(pl,n,{ep,gotovo,lose}){pl.innerHTML=`<div class="sto"><div id="tb" style="height:100%;display:flex;justify-content:center;max-width:100%"></div></div><div class="tipke"><button class="dug" id="br">${ik("gumica")}Obriši</button><button class="dug" id="du">${ik("lampa")}Pomoć</button><button class="dug zel" id="ok">${ik("kvacica")}Gotovo</button></div>`;
 const t=Pisanje.tabla($("#tb"),n);let pok=0,pomoc=false;$("#br").onclick=()=>{t.brisi();Zvuk.sfx("klik")};$("#du").onclick=()=>{t.duh();pomoc=true;Zvuk.sfx("klik")};
 $("#ok").onclick=async()=>{if(t.prazno()){Zvuk.reci("g_pisi","n"+n);return}const r=t.provjeri();
  if(r.ok){$("#ok").disabled=true;konfete(10);Zvuk.sfx("tacno");biljezi(pok===0&&!pomoc,n);await Zvuk.reci("b"+sl(6));if(ep===EP)gotovo(pok===0&&!pomoc)}
  else{pok++;Zvuk.sfx("krivo");$(".table").animate([{transform:"translateX(-9px)"},{transform:"translateX(9px)"},{transform:"none"}],{duration:140,iterations:2});Zvuk.reci(r.obrnuto?"obrnuto":"p"+sl(2));if(pok===1)biljezi(false,n);await pauza(900);if(ep!==EP||!t)return;t.brisi();if(pok>=2){t.duh();pomoc=true}}}}
function krajLekcije(n){const prvi=!D["k"+n];D["k"+n]=1;const j=prvi?5:2;dajJabuka(j);konfete(34);Zvuk.sfx("kraj");
 const e=prozor(`${brojko({n,mood:"slavi",jabuke:j,kapa:prvi?"kruna":D.kapa})}<h2>${prvi?`Zlatna kruna za broj ${n}!`:`Bravo! Broj ${n} već odlično znaš!`}</h2><div class="dobio">${slika("jabuka").repeat(j)}</div><p>+${j} ${mnozina(j,NAZIVI.jabuka)}</p><div class="tipke"><button class="dug" data-a="map">${ik("mapa")}Mapa</button><button class="dug zel" data-a="da">Dalje</button></div>`);
 klik(e,"[data-a=map]",()=>vDom());klik(e,"[data-a=da]",()=>{const s=sljedeci();if(s===undefined&&D.nivo<3)return prijedlogNivoa();vDom()});Zvuk.reci("n"+n,prvi?"kruna":"kraj")}
function prozor(h){const e=document.createElement("div");e.className="zav";e.innerHTML=`<div class="kart" role="dialog" aria-modal="true">${h}</div>`;APP.append(e);$("button",e)&&$$("button",e).pop().focus({preventScroll:true});return e}
function prijedlogNivoa(){const s=SVJ[D.nivo+1];D.pred=D.ukupno;D.niz=[];spremi();const e=prozor(`${brojko({n:s.max,mood:"slavi",kapa:"sesir"})}<h2>Znaš već mnogo!</h2><p>Idemo u novi svijet: <b>${s.ime}</b>, brojevi ${s.ozn}?</p><div class="tipke"><button class="dug" data-a="ne">Ostani ovdje</button><button class="dug zel" data-a="da">Idemo!</button></div>`);Zvuk.reci("nivo");klik(e,"[data-a=ne]",()=>vDom());klik(e,"[data-a=da]",()=>{D.nivo++;spremi();vDom()})}
const vrijemeZaNivo=()=>D.nivo<3&&D.niz.length>=24&&preciznost()>=.88&&D.ukupno-D.pred>=25;

/* ================= KUĆICA ================= */
function vKuca(nova){
 const st=Object.entries(KUCA).filter(([k])=>D.kuca.includes(k));const red=["lampice","slikaz","sat","polica","tepih","lampa","fotelja","biljka","sto","medo","lopta"];st.sort((a,b)=>red.indexOf(a[0])-red.indexOf(b[0]));
 const kb=()=>{const e=$(".sobaw"),om=e.clientWidth/e.clientHeight,up=om<.95,[bw,bh]=up?[640,900]:[1000,560],pod=up?640:400,vw=Math.max(bw,bh*om),vh=vw/om,x0=(bw-vw)/2,y0=(bh-vh)*.45,xy=n=>up?KUCA_U[n]:[KUCA[n].x,KUCA[n].y];
  const L=-1200,B=pod+1200,red=Array.from({length:7},(_,i)=>pod+i*(40+i*7));
  const soba=`<rect x="${L}" y="-1200" width="3600" height="${pod+1200}" fill="#ffe3bd" stroke="none"/>${Array.from({length:45},(_,i)=>`<path d="M${L+i*80+20} -1200V${pod}" stroke="#ffd6a0" stroke-width="22"/>`).join("")}<path d="M${L} ${pod}H2400V${B}H${L}Z" fill="#d79a62"/><path d="${red.slice(1).map((y,i)=>`M${L} ${y}H2400`+Array.from({length:13},(_,q)=>`M${L+q*300+(i%2)*140} ${red[i]}V${y}`).join("")).join("")}" stroke="#b97f4a" stroke-width="3"/><path d="M${L} ${pod-12}H2400V${pod+4}H${L}Z" fill="#fff"/>
  <g transform="translate(${up?"36 116) scale(.95":"70 110"})"><circle cx="80" cy="75" r="78" fill="#bde0fe"/><path d="M4 100C40 80 70 92 90 100C110 88 136 86 156 98C146 132 116 152 80 153C44 152 14 132 4 100Z" fill="#7ed957"/><circle cx="116" cy="46" r="16" fill="#ffc93c"/><path d="M80 -3V153M2 75H158"/><circle cx="80" cy="75" r="78"/><rect x="-10" y="148" width="180" height="15" rx="6" fill="#fff"/></g>
  <g transform="translate(${up?"262 476":"330 236"})"><path d="M0 164V66C0 -14 120 -14 120 66V164Z" fill="#8a5a3b"/><path d="M14 164V68C14 6 106 6 106 68V164" fill="#a5714a"/><circle cx="92" cy="100" r="6" fill="#ffc93c"/><circle cx="60" cy="56" r="17" fill="#bde0fe"/></g>`;
  e.innerHTML=svg(`${x0} ${y0} ${vw} ${vh}`,sg(soba+st.map(([n,q])=>`<g class="stvar ${n===nova?"nova":""}" data-s="${n}" transform="translate(${xy(n).join(" ")})${up&&n==="lampice"?" scale(.7)":""}"><g>${q.s}</g></g>`).join(""),4)+`<svg class="bz" x="${up?224:414}" y="${up?592:256}" width="${up?200:190}" height="${up?234:222}" overflow="visible">${brojko({mood:nova?"slavi":"sretan",kapa:D.kapa,jabuke:Math.min(3,D.jab)})}</svg>`,"soba");
  $$(".stvar",e).forEach(g=>g.onclick=()=>{g.classList.remove("ples");void g.getBoundingClientRect();g.classList.add("ples");Zvuk.sfx("sjaj")});$(".bz").onclick=()=>{Zvuk.sfx("skok");$(".bz .brojko").classList.toggle("slavi")}};
 const k=ekran(`${brda}<div class="gore">${nazad("mapa")}<h1>Brojkova kućica</h1>${jabuke()}</div><div class="kucb"><div class="sobaw"></div>
 <div class="trgo">${Object.entries(KUCA).sort((a,b)=>a[1].c-b[1].c).map(([n,q])=>({n,q,t:"kuca",ima:D.kuca.includes(n)})).concat(Object.entries(KAPE).map(([n,q])=>({n,q,t:"kape",ima:D.kape.includes(n)}))).sort((a,b)=>a.ima-b.ima||a.q.c-b.q.c).map(({n,q,t,ima})=>`<button class="roba ${ima?"ima":q.c>D.jab?"skupo":""}" data-t="${t}" data-n="${n}"><svg data-fit viewBox="0 0 100 70">${sg(q.s,4)}</svg>${q.ime}<span>${ima?(t==="kape"?(D.kapa===n?"Skini":"Stavi"):ik("kvacica")):q.c+slika("jabuka")}</span></button>`).join("")}</div></div>`);kb();PONOVI=()=>{const x=$(".trgo").scrollLeft;vKuca("-");$(".trgo").scrollLeft=x};
 $$("[data-fit]",k).forEach(s=>{const b=s.firstElementChild.getBBox();s.setAttribute("viewBox",`${b.x-5} ${b.y-5} ${b.width+10} ${b.height+10}`)});
 klik(k,"[data-a=nazad]",()=>vDom());
 $$(".roba",k).forEach(b=>b.onclick=async()=>{const{t,n}=b.dataset,q=(t==="kuca"?KUCA:KAPE)[n];if(D[t].includes(n)){if(t==="kape"){D.kapa=D.kapa===n?"":n;spremi();const x=$(".trgo").scrollLeft;vKuca("-");$(".trgo").scrollLeft=x;Zvuk.sfx("pop")}else{const g=$(`.stvar[data-s=${n}]`);g&&g.onclick()}return}
  if(q.c>D.jab){b.classList.remove("tresi");b.animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],{duration:120,iterations:3});Zvuk.sfx("krivo");Zvuk.reci("malo_jabuka");return}
  // kupovina = brojanje jabuka naglas
  k.style.pointerEvents="none";PONOVI=null;const ep=EP;for(let i=1;i<=q.c;i++){D.jab--;$("#jb").textContent=D.jab;Zvuk.sfx("broji",i-1);await Zvuk.reci("n"+i);if(ep!==EP){D.jab-=q.c-i;break}}
  D[t].push(n);if(t==="kape")D.kapa=n;spremi();if(ep!==EP)return;vKuca(n);konfete(14);Zvuk.sfx("kraj");Zvuk.reci("kupljeno")});
 if(!nova)Zvuk.reci("kucica")}

/* ================= RODITELJI ================= */
function kapija(f){const a=12+sl(7),b=6+sl(3),e=prozor(`<h2>Za roditelje</h2><p>Koliko je <b>${a} × ${b}</b>?</p><input id="kp" type="text" inputmode="numeric" autocomplete="off" aria-label="Odgovor" style="font:800 34px Baloo;width:150px;text-align:center;border:3px solid #cfdbea;border-radius:18px;padding:8px"><div class="tipke"><button class="dug" data-a="ne">Nazad</button><button class="dug zel" data-a="da">Uđi</button></div>`);const i=$("#kp"),pr=()=>{if(+i.value===a*b){e.remove();f()}else{i.value="";i.placeholder="?";Zvuk.sfx("krivo")}};i.focus();i.onkeydown=x=>x.key==="Enter"&&pr();$("[data-a=ne]",e).onclick=()=>e.remove();$("[data-a=da]",e).onclick=pr}
function vRoditelj(id){const d=S.djeca.find(x=>x.id===id)||D||S.djeca[0],moj=D;
 const min=Object.entries(d.vr).sort().slice(-7),sedm=min.reduce((a,[,v])=>a+v,0)/60|0,svl=n=>{const q=d.num[n];if(!q||q.d+q.l===0)return"";const p=q.d/(q.d+q.l);return q.d>=3&&p>=.8?"s3":p>=.5?"s2":"s1"};
 const teski=Object.entries(d.num).filter(([n])=>["s1","s2"].includes(svl(n))).sort((a,b)=>b[1].l-a[1].l).slice(0,6).map(x=>x[0]);const krune=SVJ.flatMap(s=>s.br).filter(n=>d.zv[n]&&d.zv[n].every(Boolean)).length;
 const k=ekran(`<div class="gore">${nazad()}<h1>Za roditelje</h1><div style="width:56px"></div></div>
 <div class="tabovi">${S.djeca.map(x=>`<button data-d="${esc(x.id)}" class="${x===d?"on":""}">${lik(x.lik)}${esc(x.ime)}</button>`).join("")}<button data-a="novo">&nbsp;${ik("plus")}Dodaj dijete</button></div>
 <div class="dvo"><div class="kart"><h2>Napredak: ${esc(d.ime)}</h2><div class="red2"><span>Zlatne krune (naučeni brojevi)</span><b>${krune} / ${SVJ.reduce((a,s)=>a+s.br.length,0)}</b></div><div class="red2"><span>Osvojene jabuke ukupno</span><b>${d.ukupno}</b></div><div class="red2"><span>Vrijeme igre, zadnjih 7 dana igre</span><b>${sedm} min</b></div>
 <div class="red2"><span>Vježbati još</span><b>${teski.length?teski.join(", "):"još nema podataka"}</b></div>
 <div class="mre">${Array.from({length:d.nivo===3?101:21},(_,n)=>`<span class="${svl(n)}">${n}</span>`).join("")}</div><div class="leg"><span><i style="background:#bfeccf"></i>zna</span><span><i style="background:#ffeab0"></i>vježba</span><span><i style="background:#ffd8d4"></i>teško</span><span><i style="background:#e7eef7"></i>nije vježbano</span></div>
 ${[["+","Sabiranje"],["−","Oduzimanje"],["×","Množenje"],["÷","Dijeljenje"]].map(([o,t])=>{const q=d.op[o];return `<div class="red2"><span>${t} (${o})</span><b>${q?`${q.d} od ${q.d+q.l} iz prve`:"–"}</b></div>`}).join("")}</div>
 <div class="kart"><h2>Podešavanja</h2>
 <div class="red2"><label for="niv">Težina za: ${esc(d.ime)}</label><select id="niv">${SVJ.map((s,i)=>`<option value="${i}" ${i===d.nivo?"selected":""}>${s.ime}, ${s.ozn}</option>`).join("")}</select></div>
 ${[["glas","Glasovi"],["sfx","Zvučni efekti"],["muzika","Tiha muzika"]].map(([a,t])=>`<div class="red2"><span>${t}</span><button class="prek" role="switch" aria-label="${t}" aria-checked="${S.pod[a]}" data-p="${a}"></button></div>`).join("")}
 <div class="red2"><label for="lim">Dnevno vrijeme po djetetu</label><select id="lim">${[[0,"bez ograničenja"],[10,"10 min"],[15,"15 min"],[20,"20 min"],[30,"30 min"],[45,"45 min"],[60,"60 min"]].map(([v,t])=>`<option value="${v}" ${v===S.pod.limit?"selected":""}>${t}</option>`).join("")}</select></div>
 ${instalirana()?"":`<h2>Aplikacija</h2>${instDugme()}`}
 <h2>Glasovi</h2><p style="margin:0">Dodajte prave snimke umjesto privremenih glasova.</p><a class="mal" style="text-decoration:none;color:inherit;text-align:center" href="glasovi.html">Otvori stranicu za glasove</a>
 <h2>Sigurnosna kopija</h2><div class="tipke" style="justify-content:flex-start"><button class="mal" data-a="sp">Sačuvaj u fajl</button><button class="mal" data-a="vr">Vrati iz fajla</button><input type="file" id="fj" accept=".json,application/json" hidden></div>
 <h2>Profil: ${esc(d.ime)}</h2><div class="tipke" style="justify-content:flex-start"><button class="mal" data-a="im">Promijeni ime</button><button class="mal op2" data-a="re">Počni ispočetka</button><button class="mal op2" data-a="br">Obriši profil</button></div></div></div>`,"skrol rod");
 klik(k,"[data-a=nazad]",()=>{D=moj&&S.djeca.includes(moj)?moj:null;D?vDom():vKo()});klik(k,"[data-d]",b=>vRoditelj(b.dataset.d));klik(k,"[data-a=novo]",()=>vNovi());instKlik(k);
 $("#niv").onchange=e=>{d.nivo=+e.target.value;spremi();vRoditelj(d.id)};$("#lim").onchange=e=>{S.pod.limit=+e.target.value;spremi()};
 klik(k,"[data-p]",b=>{const p=b.dataset.p;S.pod[p]=!S.pod[p];b.setAttribute("aria-checked",S.pod[p]);spremi();primijeni()});
 const potvrda=(t,dug,f)=>{const e=prozor(`<h2>${t}</h2><p>Ovo se ne može vratiti.</p><div class="tipke"><button class="dug crv" data-a="da">${dug}</button><button class="dug" data-a="ne">Odustani</button></div>`);klik(e,"[data-a=ne]",()=>e.remove());klik(e,"[data-a=da]",f)};
 klik(k,"[data-a=re]",()=>potvrda(`Izbrisati sav napredak za: ${esc(d.ime)}?`,"Počni ispočetka",()=>{const n=sredi({id:d.id,ime:d.ime,lik:d.lik,nivo:d.nivo,vr:d.vr});S.djeca[S.djeca.indexOf(d)]=n;if(D===d)D=n;spremi();vRoditelj(n.id)}));
 klik(k,"[data-a=br]",()=>potvrda(`Obrisati profil: ${esc(d.ime)}?`,"Obriši",()=>{S.djeca=S.djeca.filter(x=>x!==d);if(D===d)D=null;spremi();S.djeca.length?vRoditelj():vKo()}));
 klik(k,"[data-a=im]",()=>{const e=prozor(`<h2>Novo ime</h2><input id="ni2" type="text" maxlength="14" aria-label="Ime" value="${esc(d.ime)}" style="font:700 28px Andika;border:3px solid #cfdbea;border-radius:18px;padding:10px;width:100%"><div class="tipke"><button class="dug" data-a="ne">Odustani</button><button class="dug zel" data-a="da">Sačuvaj</button></div>`);klik(e,"[data-a=ne]",()=>e.remove());klik(e,"[data-a=da]",()=>{const v=$("#ni2").value.trim();if(v){d.ime=v;spremi();vRoditelj(d.id)}})});
 klik(k,"[data-a=sp]",()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download=`brojko-kopija-${danas()}.json`;a.click()});
 klik(k,"[data-a=vr]",()=>$("#fj").click());$("#fj").onchange=async e=>{try{const x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x.djeca))throw 0;potvrda("Zamijeniti sve profile onima iz fajla?","Zamijeni",()=>{S={djeca:x.djeca.map(sredi),pod:{...S.pod,...x.pod}};D=null;spremi();primijeni();vKo()})}catch(x){prozor(`<h2>Ovaj fajl nije kopija aplikacije Brojko.</h2><button class="dug" onclick="this.closest('.zav').remove()">U redu</button>`)}}}
/* ---- dnevno vrijeme ---- */
let dodatno=0;
function odmor(){if(!D||!S.pod.limit||(D.vr[danas()]||0)<(S.pod.limit+dodatno)*60)return false;const e=ekran(`${brda}<div class="ko pog">${brojko({mood:"spava",kapa:"kapa"})}<h1>Brojko spava</h1><p style="font-size:22px;margin:0">Dosta igre za danas. Vidimo se sutra!</p><div class="tipke"><button class="dug" data-a="ko">${ik("djeca")}Drugo dijete</button><button class="dug" data-a="j">Još 10 minuta (roditelji)</button></div></div>`);Zvuk.reci("odmor");klik(e,"[data-a=ko]",()=>vKo());klik(e,"[data-a=j]",()=>kapija(()=>{dodatno+=10;vDom()}));return true}
let zadnji=Date.now();["pointerdown","pointermove"].forEach(e=>addEventListener(e,()=>zadnji=Date.now(),{passive:true}));
setInterval(()=>{if(!D||document.hidden||Date.now()-zadnji>60000)return;const t=danas();D.vr[t]=(D.vr[t]||0)+5;const k=Object.keys(D.vr).sort();while(k.length>30)delete D.vr[k.shift()];spremi()},5000);
