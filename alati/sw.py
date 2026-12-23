"""Pravi sw.js: popis svih fajlova i nova verzija, da tablet preuzme izmjene.
Pokreni poslije svake izmjene:  python alati/sw.py"""
import hashlib, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
F = ["index.html", "glasovi.html", "glasovi.json", "manifest.json"]
for d in ("css", "js", "fonts", "icons", "a"):
    F += sorted(f"{d}/{x}" for x in os.listdir(d) if x.endswith((".css", ".js", ".woff2", ".png", ".mp3")))
h = hashlib.sha256()
for f in F:
    h.update(f.encode()); h.update(open(f, "rb").read())
V = "brojko-" + h.hexdigest()[:10]
open("sw.js", "w", encoding="utf-8", newline="\n").write(
"""// Brojko radi bez interneta nakon prvog otvaranja. Ovaj fajl pravi alati/sw.py, ne mijenjaj ga ručno.
const V="%s";
const F=["./",%s];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("brojko-")&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)).catch(()=>e.request.mode==="navigate"?caches.match("index.html"):Response.error()))});
""" % (V, ",".join(f'"{f}"' for f in F)))
print(V, len(F), "fajlova")
