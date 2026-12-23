"""
Brojko – pravi sve glasove aplikacije iz fajla glasovi.json i sprema ih u folder "a".

NAČIN 1 – ElevenLabs (tvoj račun, glas "Bosanac"):
    pip install requests
    python glasovi.py eleven TVOJ_API_KLJUC
    Drugi glas:            python glasovi.py eleven TVOJ_API_KLJUC ID_GLASA
    Samo neki glasovi:     python glasovi.py eleven TVOJ_API_KLJUC samo=n7,z7,plus

NAČIN 2 – Microsoft Vesna (besplatno, bez računa):
    pip install edge-tts
    python glasovi.py vesna

Kad završi, pošalji izmjene na GitHub (folder "a" i sw.js).
API ključ se nikad ne sprema u fajlove.
"""
import asyncio, json, os, subprocess, sys, time

os.chdir(os.path.dirname(os.path.abspath(__file__)))
TEKST = json.load(open("glasovi.json", encoding="utf-8"))
BOSANAC = "NVQoCdKIRfHxJajHNODB"
arg = sys.argv[1:]
samo = next((a[5:].split(",") for a in arg if a.startswith("samo=")), None)
arg = [a for a in arg if not a.startswith("samo=")]
if samo:
    TEKST = {k: v for k, v in TEKST.items() if k in samo}
os.makedirs("a", exist_ok=True)


async def vesna():
    import edge_tts
    for ime, tekst in TEKST.items():
        for pokusaj in range(4):
            try:
                await edge_tts.Communicate(tekst, "bs-BA-VesnaNeural", rate="-12%").save(f"a/{ime}.tmp")
                os.replace(f"a/{ime}.tmp", f"a/{ime}.mp3")
                break
            except Exception as e:
                if pokusaj == 3:
                    raise
                time.sleep(2 + 3 * pokusaj)
        print("✓", ime, tekst, flush=True)


def eleven(kljuc, glas=BOSANAC, model="eleven_v3"):
    import requests
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{glas}?output_format=mp3_44100_128"
    jezik = True
    for ime, tekst in TEKST.items():
        for pokusaj in range(5):
            body = {"text": tekst, "model_id": model, "voice_settings": {"stability": 0.5, "similarity_boost": 0.8}}
            if jezik:
                body["language_code"] = "bs"
            r = requests.post(url, headers={"xi-api-key": kljuc}, json=body, timeout=90)
            if r.status_code in (400, 422) and jezik and "language" in r.text.lower():
                jezik = False
                continue
            if r.status_code in (429, 500, 502, 503):
                time.sleep(3 + 3 * pokusaj)
                continue
            break
        if r.status_code == 401:
            sys.exit("Greška: API ključ nije ispravan, nema dozvolu za Text to Speech ili je potrošen kredit.\n" + r.text[:300])
        if r.status_code == 404:
            sys.exit("Greška: glas nije pronađen. Dodaj glas u My Voices i kopiraj njegov Voice ID.")
        if not r.ok:
            sys.exit(f"Greška {r.status_code}: {r.text[:300]}")
        open(f"a/{ime}.mp3", "wb").write(r.content)
        print("✓", ime, tekst, flush=True)


if arg[:1] == ["vesna"]:
    asyncio.run(vesna())
elif arg[:1] == ["eleven"] and (len(arg) > 1 or os.environ.get("ELEVENLABS_API_KEY")):
    eleven(arg[1] if len(arg) > 1 else os.environ["ELEVENLABS_API_KEY"], *arg[2:4])
else:
    sys.exit(__doc__)
subprocess.run([sys.executable, "alati/sw.py"], check=True)
print("Gotovo! Folder 'a' ima nove glasove.")
