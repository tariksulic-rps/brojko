// Glasovi (folder "a"), zvučni efekti i tiha muzika. Sve radi bez interneta.
const Zvuk=(()=>{
 let ctx=null,gGlas,gSfx,gMuz,tok=0,trenutni=null,TXT={},muzT=null;const buf={};
 const op={glas:true,sfx:true,muzika:false};
 function init(){if(ctx)return ctx;const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;ctx=new A();gGlas=ctx.createGain();gSfx=ctx.createGain();gMuz=ctx.createGain();gSfx.gain.value=.35;gMuz.gain.value=.07;[gGlas,gSfx,gMuz].forEach(g=>g.connect(ctx.destination));return ctx}
 ["pointerdown","touchend","keydown"].forEach(e=>addEventListener(e,()=>{init();if(ctx&&ctx.state!=="running")ctx.resume()},{passive:true}));
 fetch("glasovi.json").then(r=>r.json()).then(j=>TXT=j).catch(()=>{});
 // Glasovi koje je roditelj dodao na stranici glasovi.html (samo na ovom uređaju)
 const baza=()=>new Promise((ok,no)=>{const r=indexedDB.open("brojko-glasovi",1);r.onupgradeneeded=()=>r.result.createObjectStore("a");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
 async function moj(id){try{const d=await baza();return await new Promise(ok=>{const q=d.transaction("a").objectStore("a").get(id);q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}catch(e){return null}}
 async function ucitaj(id){if(buf[id])return buf[id];return buf[id]=(async()=>{try{const m=await moj(id);let ab;if(m)ab=await m.arrayBuffer();else{const r=await fetch("a/"+id+".mp3");if(!r.ok)throw 0;ab=await r.arrayBuffer()}return await new Promise((a,b)=>ctx.decodeAudioData(ab,a,b))}catch(e){delete buf[id];return null}})()}
 // preskoči tišinu na početku i kraju snimka, da se rečenice spajaju prirodno
 function rub(b){if(b.rub)return b.rub;const a=b.getChannelData(0),n=a.length;let i=0,j=n-1;while(i<n&&Math.abs(a[i])<.012)i+=16;while(j>i&&Math.abs(a[j])<.012)j-=16;const od=Math.max(0,i/b.sampleRate-.04),kr=Math.min(b.duration,j/b.sampleRate+.09);return b.rub=kr-od>.1?[od,kr-od]:[0,b.duration]}
 const cekaj=ms=>new Promise(r=>setTimeout(r,ms));
 function stani(){tok++;if(trenutni){try{trenutni.stop()}catch(e){}trenutni=null}try{speechSynthesis.cancel()}catch(e){}}
 // reci("n5") ili reci("koliko_je","n2","plus","n3"); vraća Promise kad završi (true ako nije prekinuto)
 async function reci(...ids){ids=ids.flat().filter(Boolean);stani();const t=tok;if(!op.glas){await cekaj(350);return t===tok}
  if(!init())return true;if(ctx.state!=="running"){await Promise.race([ctx.resume().catch(()=>{}),cekaj(300)]);if(ctx.state!=="running"){await cekaj(300);return t===tok}}
  ids.forEach(ucitaj);
  for(const id of ids){const b=await ucitaj(id);if(t!==tok)return false;
   if(b){const s=ctx.createBufferSource(),[od,tr]=rub(b);s.buffer=b;s.connect(gGlas);trenutni=s;await new Promise(r=>{s.onended=r;s.start(0,od,tr);setTimeout(r,tr*1000+400)})}
   else await tts(TXT[id]||"");
   if(t!==tok)return false;await cekaj(60)}
  return t===tok}
 function tts(x){return new Promise(r=>{try{if(!x||!window.speechSynthesis)return r();const v=speechSynthesis.getVoices().find(v=>/^(bs|hr|sr)/i.test(v.lang));if(!v)return r();const u=new SpeechSynthesisUtterance(x);u.voice=v;u.lang=v.lang;u.rate=.85;u.onend=u.onerror=r;speechSynthesis.speak(u);setTimeout(r,6000)}catch(e){r()}})}
 function ton(f,t=0,d=.15,tip="sine",v=1,f2){if(!op.sfx||!init()||ctx.state!=="running")return;const o=ctx.createOscillator(),g=ctx.createGain(),s=ctx.currentTime+t;o.type=tip;o.frequency.setValueAtTime(f,s);if(f2)o.frequency.exponentialRampToValueAtTime(f2,s+d);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.01);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(gSfx);o.start(s);o.stop(s+d+.02)}
 function sum(d,v,f0,f1){if(!op.sfx||!init()||ctx.state!=="running")return;const n=ctx.sampleRate*d,b=ctx.createBuffer(1,n,ctx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=b;f.type="lowpass";f.frequency.setValueAtTime(f0,ctx.currentTime);f.frequency.linearRampToValueAtTime(f1,ctx.currentTime+d);g.gain.setValueAtTime(v,ctx.currentTime);g.gain.linearRampToValueAtTime(.001,ctx.currentTime+d);s.connect(f).connect(g).connect(gSfx);s.start()}
 const E={
  klik:()=>ton(520,0,.07,"triangle",.5),pop:()=>ton(380,0,.12,"sine",.8,900),
  broji:i=>ton(392*Math.pow(2,[0,2,4,5,7,9,11,12,14,16][(i||0)%10]/12),0,.22,"triangle",.7),
  tacno:()=>[523,659,784,1047].forEach((f,i)=>ton(f,i*.08,.25,"triangle",.8)),
  krivo:()=>{ton(300,0,.18,"sine",.7,230);ton(230,.16,.22,"sine",.6,180)},
  kraj:()=>[523,523,784,659,784,1047].forEach((f,i)=>ton(f,i*.13,.32,"triangle",.9)),
  skok:()=>ton(260,0,.2,"sine",.8,720),hop:()=>ton(440,0,.09,"triangle",.5,620),
  tobogan:()=>ton(900,0,.8,"sine",.6,200),ljestve:()=>[330,392,440,523,587,659].forEach((f,i)=>ton(f,i*.09,.12,"square",.25)),
  novcic:()=>{ton(1319,0,.08,"square",.3);ton(1760,.07,.25,"square",.3)},
  voz:()=>{[0,.45].forEach(t=>{ton(622,t,.35,"triangle",.5);ton(740,t,.35,"triangle",.5)})},
  raketa:()=>sum(2.2,1.6,300,2400),kocka:()=>[0,.09,.18,.3,.44].forEach(t=>ton(180+Math.random()*160,t,.05,"square",.4)),
  mljac:()=>[0,.18,.36].forEach(t=>ton(240,t,.1,"sawtooth",.35,150)),sjaj:()=>[1047,1319,1568,2093].forEach((f,i)=>ton(f,i*.06,.3,"sine",.4)),
  opruga:()=>ton(180,0,.22,"triangle",.6,420),zvono:()=>{ton(1175,0,.7,"sine",.7);ton(2350,0,.4,"sine",.25)},pljusak:()=>{sum(.5,1.1,2600,500);ton(500,.05,.2,"sine",.3,900)},kuc:()=>[0,.17,.34].forEach(t=>ton(190,t,.08,"square",.5,110)),kuha:()=>[0,.2,.45,.6,.9,1.1,1.35].forEach(t=>ton(320+Math.random()*200,t,.1,"sine",.35,640)),nota:n=>{ton(523*Math.pow(2,(n||0)/12),0,.28,"triangle",.6);if((n||0)%4===0)ton(131,0,.12,"square",.3)},
  dobos:()=>ton(140,0,.12,"sine",1,60)
 };
 const sfx=(n,a)=>{try{E[n]&&E[n](a)}catch(e){}};
 // Mirna melodija (pentatonika), svira tek nakon prvog dodira
 function muzika(on){op.muzika=on;clearInterval(muzT);muzT=null;if(!on)return;const L=[0,4,7,9,7,4,2,4,0,-3,0,2,4,2,0,-5],B=[0,-5,-3,-5];let i=0;muzT=setInterval(()=>{if(!ctx||ctx.state!=="running"||document.hidden)return;const n=(s,d,v,o)=>{const x=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;x.type="triangle";x.frequency.value=261.6*o*Math.pow(2,s/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);x.connect(g).connect(gMuz);x.start();x.stop(t+d)};if(Math.random()<.85)n(L[i%16],1.1,1,2);if(i%4===0)n(B[(i/4|0)%4],1.9,1.2,.5);i++},480)}
 return{reci,stani,sfx,op,muzika,init,zaboravi:()=>{for(const k in buf)delete buf[k]},baza};
})();
