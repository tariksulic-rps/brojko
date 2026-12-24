// Ovaj fajl se učitava zadnji.
/* ================= POKRETANJE I NOVE VERZIJE ================= */
primijeni();
svakiDanKopija();
// nakon automatskog osvježavanja vrati isto dijete na mapu
try{const j=sessionStorage.getItem("brojko-ja");sessionStorage.removeItem("brojko-ja");D=S.djeca.find(d=>d.id===j)||null}catch(e){}
D?vDom():vKo();
if("serviceWorker"in navigator&&location.protocol.startsWith("http")){
 const SW=navigator.serviceWorker;let imao=!!SW.controller;
 const glasovi=()=>SW.getRegistration().then(r=>{const w=r&&r.active||SW.controller;w&&w.postMessage("glasovi")}).catch(()=>{}); // snimi sve glasove za rad bez interneta
 // nova verzija je spremna: učitaj je odmah na početku ili mapi, a usred igre tek kad se dijete vrati na mapu
 SW.addEventListener("controllerchange",()=>{setTimeout(glasovi,1500);if(!imao){imao=true;return}NOVA=true;novaVerzija()});
 SW.register("sw.js",{updateViaCache:"none"}).then(r=>{const p=()=>navigator.onLine&&r.update().catch(()=>{});p();document.addEventListener("visibilitychange",()=>!document.hidden&&p());addEventListener("online",p);setInterval(p,18e5)}).catch(()=>{});
 [3000,12000,45000].forEach(t=>setTimeout(glasovi,t));addEventListener("online",glasovi)}
