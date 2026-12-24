"""Pravi sw.js: popis svih fajlova i nova verzija, da tablet preuzme izmjene.
Pokreni poslije svake izmjene:  python alati/sw.py"""
import datetime, hashlib, json, os, re
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
def popis():
    F = ["index.html", "glasovi.html", "glasovi.json", "manifest.json"]
    for d in ("css", "js", "fonts", "icons", "a"):
        F += sorted(f"{d}/{x}" for x in os.listdir(d) if x.endswith((".css", ".js", ".woff2", ".png", ".mp3")))
    return F
otisak = lambda f: hashlib.sha256(open(f, "rb").read()).hexdigest()[:10]
VJ = "js/verzija.js"
def cist(f):  # index.html bez oznaka verzije
    return re.sub(r"\?v=\w+", "", open(f, encoding="utf-8").read())
V = hashlib.sha256("".join(f + (hashlib.sha256(cist(f).encode()).hexdigest() if f == "index.html" else otisak(f)) for f in popis() if f != VJ).encode()).hexdigest()[:10]
if not os.path.exists(VJ) or V not in open(VJ, encoding="utf-8").read():
    t = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=1)))
    open(VJ, "w", encoding="utf-8", newline="\n").write(f'const VERZIJA="{t.day}.{t.month}.{t.year}. {t:%H:%M}"; // {V}\n')
# oznaka verzije uz svaki js i css, da preglednik nikad ne pomiješa staro i novo
html = re.sub(r'((?:src|href)=")((?:js|css)/[\w.]+)(")', lambda m: f"{m[1]}{m[2]}?v={otisak(m[2])}{m[3]}", cist("index.html"))
open("index.html", "w", encoding="utf-8", newline="\n").write(html)
H = {f: otisak(f) for f in popis()}
open("sw.js", "w", encoding="utf-8", newline="\n").write(
"""// Brojko radi bez interneta nakon prvog otvaranja. Ovaj fajl pravi alati/sw.py, ne mijenjaj ga ručno.
const V="brojko-%s";
const H=%s; // fajl -> otisak sadržaja
const kljuc=f=>new URL(f+"?o="+H[f],self.registration.scope).href,mp3=f=>f.endsWith(".mp3");
// Preuzmi samo ono što se promijenilo; nepromijenjeno se prepiše iz stare verzije. Svaki fajl ima 4 pokušaja.
async function uzmi(c,f){const k=kljuc(f);if(await c.match(k))return;const s=await caches.match(k);if(s)return c.put(k,s);
 for(let i=0;;i++){try{const r=await fetch(k,{cache:"no-cache"});if(!r.ok)throw r.status;return await c.put(k,r)}catch(e){if(i>=3)throw e;await new Promise(r=>setTimeout(r,700*(i+1)))}}}
async function red(c,l,smije){l=[...l];const radi=async()=>{while(l.length){const f=l.shift();try{await uzmi(c,f)}catch(e){if(!smije)throw e}}};await Promise.all(Array.from({length:6},radi))}
// Igra je obavezna. Glasovi se preuzmu poslije, da spor internet ne zaustavi novu verziju.
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(V);await red(c,Object.keys(H).filter(f=>!mp3(f)));for(const f of Object.keys(H).filter(mp3)){const k=kljuc(f),s=await caches.match(k);if(s)await c.put(k,s)}await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith("brojko-")&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("message",e=>{if(e.data==="glasovi")e.waitUntil(caches.open(V).then(c=>red(c,Object.keys(H).filter(mp3),true)))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url),s=self.registration.scope;if(e.request.method!=="GET"||!u.href.startsWith(s))return;const f=u.pathname.slice(new URL(s).pathname.length)||"index.html";if(!H[f])return;
 e.respondWith((async()=>{const c=await caches.open(V),r=await c.match(kljuc(f));if(r)return r;const n=await fetch(kljuc(f));if(n.ok)c.put(kljuc(f),n.clone()).catch(()=>{});return n})())});
""" % (V, json.dumps(H, separators=(",", ":"))))
print(V, len(H), "fajlova")
