"""Pravi privremene (robotske) glasove bez interneta: pip install espeakng-loader, treba i ffmpeg."""
import ctypes, json, os, subprocess, sys, espeakng_loader as L
lib=ctypes.CDLL(L.get_library_path()); rate=lib.espeak_Initialize(1,0,L.get_data_path().encode() if False else os.path.dirname(L.get_data_path()).encode(),0)
lib.espeak_SetVoiceByName((sys.argv[1] if len(sys.argv)>1 else "bs").encode())
buf=bytearray()
CB=ctypes.CFUNCTYPE(ctypes.c_int,ctypes.POINTER(ctypes.c_short),ctypes.c_int,ctypes.c_void_p)
def cb(w,n,e):
    if n>0 and w: buf.extend(ctypes.string_at(w,n*2))
    return 0
c=CB(cb); lib.espeak_SetSynthCallback(c)
lib.espeak_SetParameter(1,135,0); lib.espeak_SetParameter(3,68,0); lib.espeak_SetParameter(4,70,0)
os.makedirs("a",exist_ok=True)
for k,t in json.load(open("glasovi.json",encoding="utf-8")).items():
    buf.clear(); b=t.encode()+b"\0"
    lib.espeak_Synth(b,len(b),0,1,0,1,None,None); lib.espeak_Synchronize()
    subprocess.run(["ffmpeg","-loglevel","error","-y","-f","s16le","-ar",str(rate),"-ac","1","-i","-","-af","silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16","-ar","44100","-b:a","48k",f"a/{k}.mp3"],input=bytes(buf),check=True)
print("rate",rate)
