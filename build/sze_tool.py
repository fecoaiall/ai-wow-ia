#!/usr/bin/env python3
"""SZE-műhely tartalmának titkosítása / visszafejtése. A jelszó az AWI_PW környezeti változóból jön, fájlba soha nem kerül.
  AWI_PW=... python3 sze_tool.py enc sze.txt   -> sze.enc.json (ez kerül a tárolóba)
  AWI_PW=... python3 sze_tool.py dec           -> sze.txt (szerkesztéshez; a .gitignore kizárja)
A forrás sorai: ID|terület|recept|cím hu|cím en|miért hu|why en|x hu|x en"""
import sys,os,json,base64
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
B=os.path.dirname(os.path.abspath(__file__)); IT=200000
def key(pw,salt): return PBKDF2HMAC(algorithm=hashes.SHA256(),length=32,salt=salt,iterations=IT).derive(pw.encode())
def load():
    pw=os.environ.get('AWI_PW'); assert pw,'AWI_PW nincs beállítva'
    d=json.load(open(os.path.join(B,'sze.enc.json'))); b=base64.b64decode
    return json.loads(AESGCM(key(pw,b(d['salt']))).decrypt(b(d['iv']),b(d['ct']),None))
if __name__=='__main__':
    pw=os.environ.get('AWI_PW'); assert pw,'AWI_PW nincs beállítva'
    if sys.argv[1]=='enc':
        out=load() if os.path.exists(os.path.join(B,'sze.enc.json')) else {}  # összefésül: a korábbi (archív) ötletek soha nem vesznek el
        for l in open(sys.argv[2],encoding='utf8'):
            l=l.rstrip('\n')
            if not l.strip() or l.startswith('#'): continue
            f=l.split('|'); assert len(f)==9,l[:50]
            out[f[0]]=dict(a=f[1],r=f[2],t=dict(hu=f[3],en=f[4]),w=dict(hu=f[5],en=f[6]),x=dict(hu=f[7],en=f[8]))
        salt,iv=os.urandom(16),os.urandom(12); e=lambda x:base64.b64encode(x).decode()
        ct=AESGCM(key(pw,salt)).encrypt(iv,json.dumps(out,ensure_ascii=False).encode(),None)
        json.dump(dict(v=1,it=IT,salt=e(salt),iv=e(iv),ct=e(ct),n=len(out)),open(os.path.join(B,'sze.enc.json'),'w')); print(len(out),'tétel titkosítva')
    else:
        d=load(); open(os.path.join(B,'sze.txt'),'w',encoding='utf8').write('# ID|terület|recept|cím hu|cím en|miért hu|why en|x hu|x en\n'+'\n'.join('|'.join([i,v['a'],v['r'],v['t']['hu'],v['t']['en'],v['w']['hu'],v['w']['en'],v['x']['hu'],v['x']['en']]) for i,v in d.items())+'\n'); print(len(d),'tétel -> sze.txt')
