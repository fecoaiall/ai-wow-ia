#!/usr/bin/env python3
"""AI wow IA – állandó tár. Ami egyszer felkerült a listára, az innen SOHA nem törlődik.
A build minden futáskor beírja a vault.json-ba az aktuális 100 tételt teljes tartalommal (szöveg, pontok, útmutató, videóadat, kiadásonkénti helyezés).
Ami a tárban megvan, de az items.txt-ben már nincs, az az Archívum. Kézzel nem kell semmit átmozgatni, és törölni sem szabad belőle."""
import json,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'vault.json')
KEEP=('id','date','len','ch','cat','models','title','hu','en','how')
def load(): return json.load(open(P,encoding='utf8')) if os.path.exists(P) else {}
def save(v):
    old=load(); lost=set(old)-set(v); assert not lost,'A tárból tétel tűnne el, a mentés leállt: '+' '.join(sorted(lost))
    json.dump(v,open(P+'.tmp','w',encoding='utf8'),ensure_ascii=False,indent=0,sort_keys=True); os.replace(P+'.tmp',P)
def put(v,i,edition,to):
    """edition = verziószám, to = a kiadás napja. ed: [[verzió, nap, helyezés, pontszám], ...]"""
    o=v.get(i['id'],{}); n={k:i[k] for k in KEEP}; n['s']=i['s'][:4]; n['views']=i['views']
    if i.get('deep') or o.get('deep'): n['deep']=i.get('deep') or o['deep']
    n['ed']=[e for e in o.get('ed',[]) if e[0]!=edition]+[[edition,to,i['rank'],i['total']]]
    v[i['id']]=n
def drop(v,ids,to):
    """Ami most nincs a százban: megjegyezzük, mióta van az Archívumban."""
    for k,x in v.items():
        if k not in ids: x.setdefault('out',to)
