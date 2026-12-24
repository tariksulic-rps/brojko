# Brojko

Aplikacija za učenje brojeva i računanja za djecu, na bosanskom jeziku. Prilagodi se svakom ekranu (tablet, telefon, računar, uspravno i položeno) i radi bez interneta nakon prvog otvaranja.

**Otvori:** https://tariksulic-rps.github.io/brojko/

**Instalacija:** otvori link i dodirni dugme *Instaliraj Brojka* na početnom ekranu igre (ili Za roditelje > Aplikacija). Na Androidu se otvori Chromeov prozor za instalaciju, a na iPadu i iPhoneu igra pokaže korake.

**Nova verzija** se preuzme sama kad se aplikacija otvori uz internet. Ako se ipak vidi stara, otvori https://tariksulic-rps.github.io/brojko/osvjezi.html (napredak ostaje).

## Šta ima
- **Više djece, svako svoj profil:** ime, drugar, nivo, jabuke, krune i napredak.
- **Četiri svijeta:** Šuma (do 5), Livada (do 10), Planina (do 20), Svemir (do 100). Ništa nije zaključano.
- **Lekcija za svaki broj:** upoznaj, broji, piši (vođeno pa samostalno), pokaži šta znaš. Na kraju zlatna kruna.
- **12 igara:** Nahrani Brojka, Koliko ih ima?, Krijesnice, Vozić, Žabac skače, Gladni krokodil, Raketa, Spoji tačke, Prodavnica, Ljestve i tobogani (jedan ili dva igrača), Parovi, Piši na tabli.
- **Računanje na svakom nivou:** sabiranje, oduzimanje, množenje, dijeljenje i Velika trka.
- **Kućica za slobodnu igru:** dnevna soba, kuhinja, spavaća soba i dvorište. Brojko i drugar hodaju, sve se može dodirnuti, pomjeriti i koristiti. Stvari se kupuju osvojenim jabukama.
- **Moj izgled** (dugme pored postavki, bez brave): dijete samo bira drugara, boje i odjeću.
- **Za roditelje** (zaštićeno računom): napredak po brojevima i operacijama, dnevno vrijeme, zvuk, sigurnosna kopija.

Napredak se sprema samo na uređaju na kojem se igra. Za prenos na drugi uređaj koristi *Sigurnosna kopija*.

## Glasovi
Tekst svih glasova je u `glasovi.json` (isti popis za čitanje: `glasovi.csv`), a snimke su u folderu `a`.

- **ElevenLabs, sve odjednom:** `pip install requests`, pa `python glasovi.py eleven TVOJ_API_KLJUC`
- **Ručno:** otvori `glasovi.html` (Za roditelje > Glasovi) i prevuci mp3 fajlove
- **Besplatni glas Vesna:** `pip install edge-tts`, pa `python glasovi.py vesna`
- **Na GitHubu, bez računara:** Actions > *Napravi glasove* (za ElevenLabs prvo dodaj secret `ELEVENLABS_API_KEY`)

## Fajlovi
| Fajl | Sadržaj |
|---|---|
| `js/crtezi.js` | Brojko, predmeti, ikone, namještaj (sve je SVG kod) |
| `js/svijet.js` | mape četiri svijeta |
| `js/pisanje.js` | pisanje prstom i prepoznavanje cifara |
| `js/mreza.js` | mala neuronska mreža za prepoznavanje rukom pisanih cifara |
| `js/igre.js` | sve igre i računanje |
| `css/stil.css` | izgled; dio RASPORED određuje veličine za sve ekrane |
| `js/app.js` | profili, lekcije, roditelji |
| `js/kuca.js` | kućica, stvari i njihove radnje, Moj izgled |
| `js/zvuk.js` | glasovi, zvučni efekti, muzika |

Poslije svake izmjene pokreni `python alati/sw.py`, da tableti preuzmu novu verziju.

Fontovi: Baloo 2 i Andika (SIL Open Font License, u folderu `fonts`).
