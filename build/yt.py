"""YouTuber-ranglista: yt_int.txt + yt_hu.txt (YouTube-adatok) + yt_ed.txt (szerkesztői pontok és szövegek) -> DATA.yt
Adatsor: csatorna|UC-azonosító|feliratkozó|videószám|medián nézettség (utolsó ~30 videó)|AI-arány %|legújabb videó kora (nap)|db/nap|3 legújabb|3 legnézettebb
Videó: 'ID nézettség cím', elválasztó ~ . Ami egyszer felkerült, a yt_vault.json-ban megmarad, és a ranglista végén, archívként folytatódik."""
import json,math,os
B=os.path.dirname(os.path.abspath(__file__)); P=lambda n:os.path.join(B,n)
TH={'hir':('Hírek és elemzés','News and analysis','#50ADC9'),'kut':('Kutatás és tudomány','Research and science','#4FD1C5'),'alap':('Alapok és tanulás','Foundations and learning','#7C8CF8'),
'kod':('Kódolás AI-jal','Coding with AI','#C58AF9'),'ugy':('Ügynökök és automatizálás','Agents and automation','#5FBF8A'),'min':('Mindennapi és irodai használat','Everyday and office use','#F6C453'),
'film':('Film, kép és hang','Film, image and audio','#E86A8E'),'d3':('3D, játék és szimuláció','3D, games and simulation','#F2A230'),'lok':('Helyi és nyílt modellek','Local and open models','#8BD450'),
'rob':('Robotika és mérnöki munka','Robotics and engineering','#FF8A5B'),'str':('Interjú, stratégia, társadalom','Interviews, strategy, society','#9AA6C4'),'okt':('Oktatás és akadémia','Education and academia','#6CC3DD')}
def rows(n): return [l for l in open(P(n),encoding='utf8').read().splitlines() if l.strip() and not l.startswith('#')]
def vids(s):
    out=[]
    for x in s.split('~'):
        i,v,t=x.split(' ',2); assert len(i)==11,x; out.append([i,int(v),t])
    return out
def step(v,t):
    for lim,p in t:
        if v<=lim: return p
    return 0
def parse(line,ed,lang):
    f=line.split('|'); assert len(f)==10,line[:60]; e=ed.split('|'); assert len(e)==11,(len(e),ed[:80])
    H,D,E=map(int,e[3].split(',')); assert H<=30 and D<=25 and E<=15,ed[:40]
    sub,cnt,med,ai,age=map(int,f[2:7]); n,span=map(int,f[7].split('/')); th=e[2].split(','); assert all(t in TH for t in th),ed[:40]
    rate=n/max(span,7)*30
    F=step(age,[(3,7),(10,6),(30,4),(90,2),(200,1)])+(5 if rate>=8 else 4 if rate>=4 else 3 if rate>=2 else 2 if rate>=1 else 1 if rate>=.4 else 0)+(3 if ai>=80 else 2 if ai>=50 else 1 if ai>=25 else 0)
    lo,hi,s0,s1=(3,6,4,6.5) if lang=='en' else (1.7,4.3,1.3,4.3); c=lambda x:max(0,min(1,x)); lg=lambda v:math.log10(max(v,1))
    R=round(10*c((lg(med)-lo)/(hi-lo))+5*c((lg(sub)-s0)/(s1-s0)))
    return dict(u=f[0],id=f[1],n=e[1],l=lang,th=th,sub=sub,cnt=cnt,med=med,ai=ai,age=age,rate=round(rate,1),s=[H,D,E,F,R],total=H+D+E+F+R,rec=int(e[4]),
      ab=[e[5],e[6]],why=[e[7],e[8]],con=[e[9],e[10]],nv=vids(f[8]),pv=vids(f[9]),neu=1 if lang=='hu' and sub<1100 and age<=31 else 0)
def build(day):
    vp=P('yt_vault.json'); V=json.load(open(vp,encoding='utf8')) if os.path.exists(vp) else {}
    ed={l.split('|')[0]:l for l in rows('yt_ed.txt')}; res={}
    for lang,fn in (('en','yt_int.txt'),('hu','yt_hu.txt')):
        L=rows(fn); keys=[l.split('|')[0] for l in L]; assert len(set(keys))==len(keys); miss=[k for k in keys if k not in ed]; assert not miss,('yt_ed.txt: hiányzik',miss)
        cur=[parse(l,ed[l.split('|')[0]],lang) for l in L]
        if lang=='en': assert len(cur)==100,len(cur)
        cur.sort(key=lambda c:(-c['total'],-c['s'][0],-c['med']))
        for l in L: k=l.split('|')[0]; x=V.setdefault(k,dict(l=lang,first=day,h=[],r=[])); x['line']=l; x['ed']=ed[k]; x.pop('out',None)
        arc=[]
        for k,x in V.items():
            if x['l']==lang and k not in keys: x.setdefault('out',day); c=parse(x['line'],x['ed'],lang); c['arc']=x['out']; arc.append(c)
        arc.sort(key=lambda c:-c['total'])
        for i,c in enumerate(cur+arc,1):
            x=V[c['u']]; c['rank']=i; old=[r for r in x['r'] if r[0]<day]; c['prev']=old[-1][1] if old else None; c['first']=x['first']
            x['r']=old+[[day,i,c['total']]]; x['h']=[h for h in x['h'] if h[0]<day]+[[day,c['sub'],c['med']]]; c['h']=x['h'][-12:]
        res[lang]=cur+arc
    left=[k for k in ed if k not in V]; assert not left,('yt_ed.txt: adatsor nélküli',left)
    json.dump(V,open(vp,'w',encoding='utf8'),ensure_ascii=False,indent=0)
    return dict(day=day,th={k:dict(hu=v[0],en=v[1],c=v[2]) for k,v in TH.items()},en=res['en'],hu=res['hu'])
if __name__=='__main__':
    r=build('2026-12-31')
    for l in ('en','hu'):
        print(l,len(r[l])); print('\n'.join(f"{c['rank']:3} {c['total']} {c['s']} {c['n']} [{'/'.join(c['th'])}] {c['sub']} {c['med']}{' ÚJ' if c['neu'] else ''}" for c in r[l]))
