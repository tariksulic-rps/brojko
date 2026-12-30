# Brojko

Aplikacija za učenje brojeva i računanja za djecu, na bosanskom jeziku. Prilagodi se svakom ekranu (tablet, telefon, računar, uspravno i položeno) i radi bez interneta nakon prvog otvaranja.

**Otvori:** https://tariksulic-rps.github.io/brojko/

**Instalacija:** otvori link i dodirni dugme *Instaliraj Brojka* na početnom ekranu igre (ili Za roditelje > Aplikacija). Na Androidu se otvori Chromeov prozor za instalaciju, a na iPadu i iPhoneu igra pokaže korake.

**Nova verzija** se preuzme sama kad se aplikacija otvori uz internet. Ako se ipak vidi stara, otvori https://tariksulic-rps.github.io/brojko/osvjezi.html (napredak ostaje).

## Šta ima
- **Više djece, svako svoj profil:** ime, drugar, nivo, jabuke, krune i napredak.
- **Četiri svijeta:** Šuma (do 5), Livada (do 10), Planina (do 20), Svemir (do 100). Ništa nije zaključano.
- **Današnji put:** oko 10 minuta dnevno: ponavljanje, novi broj, igra, računanje ili nova tema, pa poklon. Teški brojevi se sami vraćaju.
- **Lekcija za svaki broj od 0 do 100:** upoznaj, broji, piši (vođeno pa samostalno), pokaži šta znaš. Vježbe se mijenjaju od broja do broja (24 vrste). Poslije greške slijedi kratka stanka, a zadatak se vraća. Na kraju zlatna kruna.
- **Ispit poslije svakog poglavlja** (do 5, do 10, do 20, pa svaka planeta): 8 ili 10 različitih zadataka, najviše 2 greške, na kraju diploma. Poslije pada se prvo vježbaju teški brojevi.
- **16 igara:** Poredaj brojeve, Put kroz polja, Skrivena slika, Garaža, Nahrani Brojka, Koliko ih ima?, Krijesnice, Vozić, Žabac skače, Gladni krokodil, Raketa, Spoji tačke, Prodavnica, Ljestve i tobogani (jedan ili dva igrača), Parovi, Piši na tabli.
- **Staze učenja:** sat, oblici, novac (KM), priče sa brojevima, sabiranje, oduzimanje, množenje i dijeljenje. Svaka staza ide korak po korak: pokaži, vježbaj, provjera (najviše 1 greška). Slobodna igra se otvara tek poslije provjere i ide samo do naučenog. Ko već zna, može odmah na sljedeću provjeru. Velika trka se otvara poslije prve provjere iz sabiranja i oduzimanja.
- **Sat:** brojevi na satu, kratka kazaljka, duga kazaljka, puni sat, moj dan, pola sata, minute.
- **Kućica za slobodnu igru:** dnevna soba, kuhinja, spavaća soba, dvorište i kupatilo. Brojko i drugar hodaju, sve se može dodirnuti, pomjeriti i koristiti. Stvari se kupuju osvojenim jabukama. Dugme **Zajedno** nudi 16 aktivnosti za oboje. U prostoriji na podu stoji najviše šest stvari, ostalo čeka u ostavi.
- **Moj izgled** (dugme pored postavki, bez brave): dijete samo bira drugara i boje, te oblači i Brojka i drugara. 18 cijelih kostima i 73 komada odjeće.
- **Za roditelje** (zaštićeno računom): napredak po brojevima i operacijama, sedmični izvještaj sa savjetom, dnevno vrijeme, zvuk, sigurnosna kopija.

Napredak se sprema samo na uređaju na kojem se igra. Za prenos na drugi uređaj koristi *Sigurnosna kopija*: Pošalji kopiju na jednom, Vrati kopiju na drugom. U kopiji je i kućica sa rasporedom stvari. Uređaj sam čuva i zadnjih 7 dnevnih stanja.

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
| `js/igre.js` | igre i računanje |
| `js/skola.js` | Oko nas: oblici, sat, novac, priče |
| `js/vjezbe.js` | vježbe, lekcije, ispiti i popis besplatnih aktivnosti (`PRETPLATA`) |
| `js/kostimi.js` | odjeća i kostimi za Brojka i drugara |
| `js/staze.js` | staze učenja: koraci, uvodi, provjere (`STAZE`); napredak je u `D.st` |
| `js/put.js` | današnji put, ponavljanje, sedmični izvještaj, kopije |
| `js/start.js` | pokretanje i nove verzije (učitava se zadnji) |
| `css/stil.css` | izgled; dio RASPORED određuje veličine za sve ekrane |
| `js/app.js` | profili, lekcije, roditelji |
| `js/kuca.js` | kućica, stvari i njihove radnje, Moj izgled |
| `js/namjestaj.js` | novije stvari za kućicu, kupatilo, spisak zajedničkih aktivnosti |
| `js/zvuk.js` | glasovi, zvučni efekti, muzika |

**Besplatna verzija:** `PRETPLATA` u `js/vjezbe.js`. Dok je `ukljucena:false`, sve je otvoreno. Pregled: dodaj `?besplatno=1` na adresu igre.

Poslije svake izmjene pokreni `python alati/sw.py`, da tableti preuzmu novu verziju.

Fontovi: Baloo 2 i Andika (SIL Open Font License, u folderu `fonts`).
