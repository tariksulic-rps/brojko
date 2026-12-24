// Pisanje cifara: vođenje bubamare po stazi i prepoznavanje slobodno napisane cifre.
const CIFRE={ // potezi u kutiji 200x300, redom kako se cifra piše
 0:["M104 42C28 38 28 262 100 260C172 262 172 38 104 42"],
 1:["M58 112L114 42L114 260"],
 2:["M50 98C52 22 152 24 150 96C148 152 62 204 46 258L158 258"],
 3:["M50 74C66 24 150 30 146 90C143 130 108 142 84 142C122 142 156 158 153 202C149 274 62 276 44 222"],
 4:["M112 42L40 186L162 186","M124 130L124 262"],
 5:["M72 44L62 138C96 112 156 126 153 190C150 268 68 276 46 226","M72 44L146 44"],
 6:["M138 46C82 70 48 138 48 196C48 284 154 282 152 196C150 128 66 128 49 188"],
 7:["M46 46L154 46L86 260"],
 8:["M140 86C132 26 58 30 60 86C62 146 150 140 150 202C150 276 50 276 50 202C50 146 138 140 140 86"],
 9:["M148 100C144 28 50 30 52 102C54 168 136 164 148 100C152 164 138 226 92 262"]
};
// drugi ispravni načini pisanja (koristi se za učenje mreže)
const VARIJANTE={0:[],1:[["M100 42V260"],["M60 110L104 42V260","M60 260H148"]],2:[["M52 90C60 26 150 30 148 94C146 150 70 210 50 250C80 230 120 262 158 250"]],3:[["M50 46H146L92 130C160 130 160 262 48 246"]],4:[["M124 262V42L40 186H164"],["M60 42L52 160H150","M124 60V262"]],5:[["M146 44H72L64 138C98 112 156 126 153 190C150 268 68 276 46 226"]],6:[],7:[["M46 46H154L86 260","M66 150H134"],["M50 70V46H154L86 260","M66 150H134"]],8:[["M100 142C40 120 50 40 100 40C150 40 160 120 100 142C30 160 40 262 100 262C160 262 170 160 100 142"]],9:[["M148 100C144 28 50 30 52 102C54 168 136 164 148 100L146 262"]]};
const Pisanje=(()=>{
 const NS="http://www.w3.org/2000/svg";
 const uzorak=(d,korak)=>{const p=document.createElementNS(NS,"path");p.setAttribute("d",d);const L=p.getTotalLength(),a=[];for(let s=0;s<=L;s+=korak){const q=p.getPointAtLength(s);a.push([q.x,q.y])}const q=p.getPointAtLength(L);a.push([q.x,q.y]);return a};
 const uSvg=(s,e)=>{const m=s.getScreenCTM().inverse();return[e.clientX*m.a+e.clientY*m.c+m.e,e.clientX*m.b+e.clientY*m.d+m.f]};
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const BUBA=`<g class="buba"><circle r="40" fill="#fff" opacity=".5"/><g transform="translate(-27 -30) scale(.85)">${sg(OBJ.bubamara)}</g></g>`;
 /* ---- vođeno pisanje ---- */
 function trag(el,n,{gotovo,boja}){
  const c=String(n).split("").map(Number),W=c.length*180+20;boja=boja||bojaBroja(n);
  const pot=[];c.forEach((d,i)=>CIFRE[d].forEach(p=>pot.push({d:p,x:i*180,t:uzorak(p,5).map(([x,y])=>[x+i*180,y])})));
  el.innerHTML=svg(`0 0 ${W} 300`,`<g fill="none" stroke-linecap="round" stroke-linejoin="round">`+
   pot.map(p=>`<path d="${p.d}" transform="translate(${p.x})" stroke="#dfe7f2" stroke-width="46"/>`).join("")+
   pot.map(p=>`<path d="${p.d}" transform="translate(${p.x})" stroke="#fff" stroke-width="34"/>`).join("")+
   pot.map((p,i)=>`<path class="crtk" d="${p.d}" transform="translate(${p.x})" stroke="#9fb3cc" stroke-width="4" stroke-dasharray="2 13"/><path class="puni" data-i="${i}" d="${p.d}" transform="translate(${p.x})" stroke="${boja}" stroke-width="30" stroke-dasharray="0 9999"/>`).join("")+`</g><g class="cvj"></g>`+BUBA,"trag");
  const s=el.firstElementChild,buba=s.querySelector(".buba"),puni=[...s.querySelectorAll(".puni")],duz=puni.map(p=>p.getTotalLength());
  let i=0,k=0,vuce=false,demo=0,kraj=false,zad=null;
  const stavi=(p,u)=>{const t=pot[p].t,a=t[u],b=t[Math.min(u+3,t.length-1)],z=t[Math.max(0,u-3)],ug=Math.atan2(b[1]-z[1],b[0]-z[0])*180/Math.PI+90;buba.setAttribute("transform",`translate(${a[0]} ${a[1]}) rotate(${ug})`)};
  const boji=()=>{puni.forEach((p,q)=>{const f=q<i?1:q>i?0:k/(pot[q].t.length-1);p.setAttribute("stroke-dasharray",f>0?`${f*duz[q]} 9999`:"0 9999")})};
  function pokazi(){cancelAnimationFrame(demo);const t0=performance.now(),p0=i,L=pot[p0].t.length-1;const kor=t=>{const f=Math.max(0,Math.min(1,(t-t0)/1300));stavi(p0,Math.round(f*L));if(f<1&&!vuce&&s.isConnected)demo=requestAnimationFrame(kor);else if(!vuce)setTimeout(()=>{if(!vuce&&!kraj)stavi(i,k)},220)};demo=requestAnimationFrame(kor)}
  function dalje(q){const t=pot[i].t;let m=false,g=0;while(k<t.length-1&&dist(t[k+1],q)<40&&g++<14){k++;m=true}
   if(m){stavi(i,k);boji();if(k%14===0)Zvuk.sfx("hop")}
   if(k>=t.length-2){i++;k=0;boji();if(i>=pot.length){kraj=true;vuce=false;buba.style.display="none";s.classList.add("gotov");gotovo&&gotovo();return}Zvuk.sfx("pop");stavi(i,0);vuce=false}}
  s.addEventListener("pointerdown",e=>{if(kraj)return;const q=uSvg(s,e);cancelAnimationFrame(demo);if(dist(q,pot[i].t[k])<75){vuce=true;zad=q;try{s.setPointerCapture(e.pointerId)}catch(x){}stavi(i,k);dalje(q)}else pokazi()});
  s.addEventListener("pointermove",e=>{if(!vuce||kraj)return;(e.getCoalescedEvents?e.getCoalescedEvents():[e]).concat(e).forEach(v=>{if(!vuce)return;const q=uSvg(s,v),kr=Math.max(1,Math.ceil(dist(zad,q)/12)),z=zad;for(let a=1;a<=kr&&vuce;a++)dalje([z[0]+(q[0]-z[0])*a/kr,z[1]+(q[1]-z[1])*a/kr]);zad=q})});
  const pusti=()=>{vuce=false};s.addEventListener("pointerup",pusti);s.addEventListener("pointercancel",pusti);
  stavi(0,0);setTimeout(()=>!vuce&&!kraj&&i===0&&k===0&&pokazi(),500);return{pokazi}}
 /* ---- prepoznavanje: crtež se umanji na 24x24 i pročita ga mala neuronska mreža (mreza.js) ---- */
 let W=null;const tezine=()=>{if(W)return W;const b=atob(MREZA.w),v=[108,12,2592,24,6912,32,13824,48,528,11];let o=0;return W=v.map((n,i)=>{const a=new Float32Array(n);for(let k=0;k<n;k++,o++){const c=b.charCodeAt(o);a[k]=(c>127?c-256:c)*MREZA.m[i]}return a})};
 function mreza(x){const w=tezine();let S=24,C=1;[12,24,32].forEach((D,l)=>{const K=w[2*l],B=w[2*l+1],y=new Float32Array(S*S*D);
   for(let r=0;r<S;r++)for(let c=0;c<S;c++){const q=(r*S+c)*D;for(let a=0;a<3;a++){const R=r+a-1;if(R<0||R>=S)continue;for(let b=0;b<3;b++){const E=c+b-1;if(E<0||E>=S)continue;for(let u=0;u<C;u++){const v=x[(R*S+E)*C+u];if(!v)continue;const k=((a*3+b)*C+u)*D;for(let d=0;d<D;d++)y[q+d]+=v*K[k+d]}}}for(let d=0;d<D;d++)y[q+d]=Math.max(0,y[q+d]+B[d])}
   const T=S/2,z=new Float32Array(T*T*D);for(let r=0;r<T;r++)for(let c=0;c<T;c++)for(let d=0;d<D;d++){const g=(m,n)=>y[((2*r+m)*S+2*c+n)*D+d];z[(r*T+c)*D+d]=Math.max(g(0,0),g(0,1),g(1,0),g(1,1))}x=z;S=T;C=D});
  const sloj=(x,K,B,n)=>Float32Array.from({length:n},(_,j)=>{let s=B[j];for(let i=0;i<x.length;i++)s+=x[i]*K[i*n+j];return s});
  const o=sloj(sloj(x,w[6],w[7],48).map(v=>Math.max(0,v)),w[8],w[9],11),m=Math.max(...o),e=[...o].map(v=>Math.exp(v-m)),z=e.reduce((a,b)=>a+b,0);return e.map(v=>v/z)}
 function sitno(pot,ogl){const T=[];pot.forEach(p=>{for(let i=0;i<p.length;i++){if(i){const d=dist(p[i-1],p[i]),n=Math.ceil(d/2);for(let k=1;k<n;k++)T.push([p[i-1][0]+(p[i][0]-p[i-1][0])*k/n,p[i-1][1]+(p[i][1]-p[i-1][1])*k/n])}T.push(p[i])}});
  const X=T.map(q=>ogl?-q[0]:q[0]),Y=T.map(q=>q[1]),x0=Math.min(...X),x1=Math.max(...X),y0=Math.min(...Y),y1=Math.max(...Y),S=Math.max(x1-x0,y1-y0)||1,g=new Float32Array(576),bilo=new Set();
  X.forEach((x,i)=>{const a=Math.round(((x-(x0+x1)/2)/S*20+12)*2)/2,b=Math.round(((Y[i]-(y0+y1)/2)/S*20+12)*2)/2,k=a*100+b;if(bilo.has(k))return;bilo.add(k);for(let r=Math.max(0,Math.floor(b-2));r<Math.min(24,b+2);r++)for(let c=Math.max(0,Math.floor(a-2));c<Math.min(24,a+2);c++){const v=Math.min(1,1.5-Math.hypot(c+.5-a,r+.5-b));if(v>g[r*24+c])g[r*24+c]=v}});return{g,vel:S}}
 // ok = napisana je baš tražena cifra; lici = na šta liči (0-9 ili null ako nije cifra)
 function procijeni(pot,cilj){if(!pot.length||!pot.some(p=>p.length>1))return{ok:false,lici:null};const{g,vel}=sitno(pot),p=mreza(g),naj=p.indexOf(Math.max(...p));
  const ok=naj===cilj&&p[cilj]>=.62&&vel>=70;let obrnuto=false;if(!ok&&[1,2,3,4,5,6,7,9].includes(cilj)){const o=mreza(sitno(pot,true).g);obrnuto=o[cilj]>.8&&p[cilj]<.3}
  return{ok,obrnuto,lici:naj<10&&naj!==cilj&&p[naj]>.7?naj:null,malo:vel<70,p}}
 /* ---- tabla za slobodno pisanje ---- */
 function tabla(el,n,{boja="#fff"}={}){
  const c=String(n).split("").map(Number);let pot=c.map(()=>[]);
  el.innerHTML=`<div class="table">${c.map((_,i)=>`<div class="tb">${svg("0 0 200 300",`<path d="M14 40H186M14 262H186" stroke="#fff" stroke-opacity=".35" stroke-width="2.500" stroke-dasharray="8 9"/><g class="pt" fill="none" stroke="${boja}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"></g>`,"",`data-i="${i}"`)}</div>`).join("")}</div>`;
  el.querySelectorAll(".tb>svg").forEach(s=>{const i=+s.dataset.i,g=s.querySelector(".pt");let t=null,p=null;
   s.addEventListener("pointerdown",e=>{e.preventDefault();if(gotove[i])return;K[i].classList.remove("ponovi");try{s.setPointerCapture(e.pointerId)}catch(x){}t=[uSvg(s,e)];pot[i].push(t);p=document.createElementNS(NS,"path");g.append(p);p.setAttribute("d",`M${t[0]}l.1 0`)});
   s.addEventListener("pointermove",e=>{if(!t)return;(e.getCoalescedEvents&&e.getCoalescedEvents().length?e.getCoalescedEvents():[e]).forEach(v=>t.push(uSvg(s,v)));p.setAttribute("d","M"+t.map(q=>q.map(v=>v.toFixed(1)).join(" ")).join("L"))});
   const x=()=>{t=null};s.addEventListener("pointerup",x);s.addEventListener("pointercancel",x)});
  const K=[...el.querySelectorAll(".tb")],gotove=c.map(()=>false);
  return{cifre:c,brisi(i){pot.forEach((_,q)=>{if(gotove[q]||(i!=null&&q!==i))return;pot[q]=[];K[q].querySelector(".pt").innerHTML=""})},prazne:()=>c.map((_,i)=>i).filter(i=>!gotove[i]&&!pot[i].length),
   gotova(i){gotove[i]=true;K[i].classList.remove("ponovi");K[i].classList.add("dobra");K[i].insertAdjacentHTML("beforeend",`<i>${ik("kvacica")}</i>`)},ponovi(l){K.forEach((k,i)=>k.classList.toggle("ponovi",l.includes(i)))},gotove,
   provjeri:()=>c.map((d,i)=>gotove[i]?null:{i,d,...procijeni(pot[i].filter(q=>q.length>1),d)}).filter(Boolean),
   duh(l){el.querySelectorAll(".tb>svg").forEach((s,i)=>{if(gotove[i]||(l&&!l.includes(i))||s.querySelector(".duh"))return;const g=document.createElementNS(NS,"g");g.setAttribute("class","duh");g.innerHTML=CIFRE[c[i]].map(p=>`<path d="${p}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`).join("");s.insertBefore(g,s.firstChild)})}}}
 return{trag,tabla,procijeni,uzorak};
})();
