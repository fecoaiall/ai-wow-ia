#!/usr/bin/env python3
"""AI wow IA – portálépítő. Használat: python3 build.py  ->  dist/index.html + dátumozott másolat.
Bemenet: items.txt (a 100 projekt), meta.json (verzió, időszak, változásnapló), prev.json (előző kiadás helyezései, ha van)."""
import json,math,base64,hashlib,os,re,glob,shutil,datetime,zoneinfo
B=os.path.dirname(os.path.abspath(__file__)); R=lambda p:open(os.path.join(B,p),encoding='utf8').read()
meta=json.loads(R('meta.json'))
CATS={'lab':('Laborok hivatalos bemutatói','Official lab launches','#50ADC9','Amit a fejlesztő laborok maguk mutattak meg az új modellekről.','What the labs themselves showed about their new models.'),
'game':('Játékok egy promptból','Games from a prompt','#F2A230','Játszható játékok percek, órák vagy egy nap gépi munkájából.','Playable games from minutes, hours or a day of machine work.'),
'w3d':('3D-világok, motorok és CAD','3D worlds, engines and CAD','#7C8CF8','Bejárható jelenetek, Unreal- és Blender-munka, mérnöki tervezés kódból.','Walkable scenes, Unreal and Blender work, engineering design from code.'),
'film':('Film, anime és mozgókép','Film, anime and motion','#E86A8E','Rövidfilmek, animék és reklámok az új videómodellekkel – vagy videómodell nélkül, kódból.','Shorts, anime and ads with the new video models – or with no video model at all, from code.'),
'agent':('Ügynökök és gépvezérlés','Agents and computer use','#5FBF8A','Amikor a modell maga kezeli a számítógépet, és órákig önállóan dolgozik.','When the model operates the computer itself and works alone for hours.'),
'build':('Mit építenek az emberek','What people are building','#C58AF9','Válogatások a közösség legmerészebb projektjeiből.','Compilations of the community’s boldest projects.'),
'test':('Modelltesztek és heti körképek','Model tests and weekly roundups','#9AA6C4','Ismert tesztelők első benyomásai és a hét összefoglalói.','First impressions from known reviewers and the week’s summaries.'),
'robot':('Robotika és fizikai MI','Robotics and physical AI','#FF8A5B','Humanoidok, autonóm drónok és robotmodellek a valós világban.','Humanoids, autonomous drones and robot models in the real world.'),
'sci':('Tudomány és matematika','Science and mathematics','#4FD1C5','Bizonyítások, kutatási eredmények és józan elemzések.','Proofs, research results and sober analysis.'),
'media':('Kép, hang és zene','Image, audio and music','#F6C453','Képszerkesztés, zenei modellek és reklámkészítés.','Image editing, music models and ad making.'),
'open':('Nyílt és helyi modellek','Open and local models','#8BD450','Ami a saját gépeden is elfut – és meglepően sokat tud.','What runs on your own machine – and can do surprisingly much.')}
S='https://senrama.com/articles/news/'
MODELS={'astra':('GPT-6.3 Astra','OpenAI',S+'openai-gpt-6-3-astra-audio-video-perception/','Senrama'),'opus':('Claude Opus 5.6','Anthropic',S+'claude-opus-5-6-sonnet-5-6-3d-worlds-unity/','Senrama'),
'ada':('GPT-Ada','OpenAI',S+'openai-voyager-gpt-ada-editable-3d-game-worlds/','Senrama'),'skydive':('Skydive','OpenAI','https://ai-tldr.dev/releases/wes-roth-openai-skydive-dec15/','AI-TLDR'),
'gptlive':('GPT-Live-1.2','OpenAI',S+'openai-gpt-live-1-2-full-duplex-video-voice-api/','Senrama'),'gemlive':('Gemini Live Duplex 1','Google',S+'gemini-live-duplex-1-full-duplex-sees-listens-talks/','Senrama'),
'kling':('Kling 4.5 Preview','Kling AI',S+'kling-4-5-preview-45-second-video-draft-mode/','Senrama'),'seedance':('Seedance 2.6','ByteDance',S+'seedance-2-6-flagship-flash-4k-editing-extension/','Senrama'),
'muse':('Muse Video 2','Meta',S+'meta-muse-video-2-image-2-30-second-clips-api/','Senrama'),'nb3':('Nano Banana 3','Google','',''),'lyria':('Lyria 4','Google',S+'lyria-4-music-model-section-stem-editing/','Senrama'),
'happywan':('HappyWan','Alibaba','',''),'deepseek':('DeepSeek V4.1 Flash','DeepSeek','https://ai-tldr.dev/releases/fireship-deepseek-v4-1-flash-huawei-dec16/','AI-TLDR'),'mistral':('Mistral 5 Nano','Mistral AI','',''),
'glimmer':('Muse Glimmer 1.5','Meta','https://ai-tldr.dev/releases/sam-witteveen-muse-glimmer-1-5-dec19/','AI-TLDR'),'helium':('Gemini Helium','Google','',''),'neon':('Gemini 4 Neon','Google','',''),
'fable':('Claude Fable 5.2','Anthropic','',''),'ue59':('Unreal Engine 5.9','Epic Games',S+'unreal-engine-5-9-released-unreal-canvas-agents-web/','Senrama'),'3dbuilds':('Claude 3D Builds','Anthropic','https://ai-tldr.dev/releases/anthropic-claude-3d-builds/','AI-TLDR')}
items=[]
for l in R('items.txt').splitlines():
    if not l.strip() or l.startswith('#'): continue
    f=l.split('|'); assert len(f)==11,l[:40]
    Lv,U,T,H=map(int,f[7].split(',')); v=int(f[3])*1000
    E=round(max(0,min(10,10*(math.log10(max(v,1))-4.3)/2.4)))
    assert f[5] in CATS and all(m in MODELS for m in f[6].split(',') if m),l[:40]
    items.append(dict(id=f[0],date=f[1],len=f[2],views=v,ch=f[4],cat=f[5],models=[m for m in f[6].split(',') if m],s=[Lv,U,T,H,E],total=Lv+U+T+H+E,title=f[8],hu=f[9],en=f[10]))
assert len(items)==100 and len({i['id'] for i in items})==100
# --- nézettségtörténet, eszközök, receptek, how-to ---
HIST=json.loads(R('history.json')) if os.path.exists(os.path.join(B,'history.json')) else {}
def parse_kv(path):
    out={};cur=None
    for l in R(path).splitlines():
        if not l.strip() or l.startswith('#'): continue
        if l[0] in '@=': cur=l[1:];out[cur]={};continue
        k,v=l.split(':',1);out[cur].setdefault(k.strip(),[]).append(v.strip())
    return out
RECIPES={}
for rid,d in parse_kv('recipes.txt').items():
    r={}
    for k in 'TNSPQW':
        for lg in ('hu','en'):
            v=d[k+'.'+lg][0]; r.setdefault(k,{})[lg]=v if k in 'TQ' else [x.strip() for x in v.split(';;')]
    RECIPES[rid]=r
TOOLS={}
for l in R('tools.txt').splitlines():
    if l.strip() and not l.startswith('#'):
        f=l.split('|'); assert len(f)==5,l; TOOLS[f[0]]=dict(n=f[1],u=f[2],hu=f[3],en=f[4])
HOW={}
for head,d in parse_kv('how.txt').items():
    i,r,t=head.split('|'); assert r in RECIPES,head
    subs=[]
    for srow in d.get('s',[]):
        p=[x.strip() for x in srow.split(' ~ ')]; assert len(p) in (2,5),srow
        sec=0
        for part in p[0].split(':'): sec=sec*60+int(part)
        subs.append(dict(ts=p[0],sec=sec,t=p[1],r=p[2] if len(p)==5 else '',x=dict(hu=p[3],en=p[4]) if len(p)==5 else None))
    HOW[i]=dict(r=r,t=[x for x in t.split(',') if x],x=dict(hu=d['x.hu'][0],en=d['x.en'][0]),m=dict(hu=d['m.hu'][0],en=d['m.en'][0]),
        links=[[x.strip() for x in lr.split(' ~ ')] for lr in d.get('l',[])],subs=subs)
tnow=datetime.datetime.fromisoformat(meta['to']+'T12:00:00')
def enrich(i):
    h=HIST.get(i['id'],[])
    if h: i['views']=h[-1][1]
    i['s'][4]=round(max(0,min(10,10*(math.log10(max(i['views'],1))-4.3)/2.4))); i['total']=sum(i['s'])
    days=max(1.0,(tnow-datetime.datetime.fromisoformat(i['date']+'T12:00:00')).total_seconds()/86400+0.5)
    i['vpd']=round(i['views']/days); i['vh']=h; i['pace']=0; i['pwin']=0
    if len(h)>=2:
        t0,t1=[datetime.datetime.fromisoformat(x[0].replace('Z','+00:00')) for x in h[-2:]]; dt=(t1-t0).total_seconds()/3600
        if dt>=0.3 and h[-1][1]>h[-2][1]: i['pace']=round((h[-1][1]-h[-2][1])/dt); i['pwin']=round(dt*60)
    hw=i.get('how') or HOW[i['id']]; i['tools']=hw['t']; i['how']=hw
for i in items: enrich(i)
items.sort(key=lambda i:(-i['total'],-i['views']))
TIER=lambda n:'S' if n>=88 else 'A' if n>=81 else 'B' if n>=75 else 'C'
prev=json.loads(R('prev.json')) if os.path.exists(os.path.join(B,'prev.json')) else None
for n,i in enumerate(items,1):
    i['rank']=n; i['tier']=TIER(i['total']); i['prev']=(prev or {}).get(i['id'])
now=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Budapest')); stamp=meta.get('stamp') or now.strftime('%Y-%m-%d %H:%M')
d0,d1=datetime.date.fromisoformat(meta['from']),datetime.date.fromisoformat(meta['to'])
assert all(meta['from']<=i['date']<=meta['to'] for i in items)
# --- állandó tár és Archívum: ami lecsúszik a százból, 101-től folytatódik, a pontszáma a friss nézettséggel újraszámolódik ---
import vault
_deep=json.loads(R('deep.json')) if os.path.exists(os.path.join(B,'deep.json')) else {}
for i in items:
    if i['id'] in _deep: i['deep']=_deep[i['id']]
V_=vault.load(); _in={i['id'] for i in items}
for i in items: vault.put(V_,i,meta['version'],meta['to'])
vault.drop(V_,_in,meta['to'])
arch=[]
for k,x in V_.items():
    if k in _in: continue
    a={f:x[f] for f in vault.KEEP}; a['s']=x['s']+[0]; a['views']=x['views']
    if 'deep' in x: a['deep']=x['deep']
    enrich(a); e=x['ed']; a['arc']=dict(since=x['out'],first=e[0][1],n=len({z[1] for z in e}),best=min(z[2] for z in e),last=e[-1][2],pts=e[-1][3])
    _bad=[m for m in a['models'] if m not in MODELS]+[t for t in a['tools'] if t not in TOOLS]+[r_ for r_ in [a['how']['r']]+[q['r'] for q in a['how']['subs'] if q['r']] if r_ not in RECIPES]+([] if a['cat'] in CATS else [a['cat']])
    assert not _bad,'Archív tétel hiányzó modellre/eszközre/útmutatóra/témára hivatkozik (ezeket ne töröld): '+k+' '+str(_bad)
    arch.append(a)
arch.sort(key=lambda i:(-i['total'],-i['views']))
for n,a in enumerate(arch,101): a['rank']=n; a['tier']=TIER(a['total']); a['prev']=(prev or {}).get(a['id'])
json.dump({i['id']:i['rank'] for i in items+arch},open(os.path.join(B,'ranks_current.json'),'w'))
vault.save(V_); print('Archívum:',len(arch),'tétel · a tárban összesen:',len(V_))
DATA=dict(version=meta['version'],stamp=stamp,**{'from':meta['from'],'to':meta['to']},days=(d1-d0).days,first=prev is None,items=items,archive=arch,changes=meta['changes'],
 cats={k:dict(hu=v[0],en=v[1],c=v[2],dhu=v[3],den=v[4]) for k,v in CATS.items()},models={k:dict(n=v[0],o=v[1],u=v[2],s=v[3]) for k,v in MODELS.items()},recipes=RECIPES,tools=TOOLS,sze=json.loads(R('sze.enc.json')),x=json.loads(R('extra.json')))
import yt; DATA['yt']=yt.build(meta['yt_day']); DATA['ytFirst']='2026-12-31'
DATA['x'].pop('_megj',None)
assert set(DATA['x']['rx'])==set(RECIPES),'extra.json rx kulcsok'
assert all(k in TOOLS for g in DATA['x']['tg'].values() for k in g['t']),'extra.json tg'
_ung=[k for k in TOOLS if not any(k in g['t'] for g in DATA['x']['tg'].values())]
assert not _ung,'extra.json: csoport nélküli eszköz: '+' '.join(_ung)
print('videóból vett adatok:',sum(1 for _i in items if 'deep' in _i),'tétel')
DATA['base']=open(os.path.join(B,'BASE_URL')).read().strip() if os.path.exists(os.path.join(B,'BASE_URL')) else 'https://fecoaiall.github.io/ai-wow-ia/'
DATA['x']['narr']=os.path.exists(os.path.join(B,'narr_ok'))
if os.environ.get('AWI_PW'):
    import sze_tool; _s=sze_tool.load(); _miss=[i['id'] for i in items+arch if i['id'] not in _s]
    assert not _miss,'SZE-műhely: hiányzó tételek: '+' '.join(_miss)
    assert all(v['r'] in RECIPES for v in _s.values()); print('SZE-műhely rendben:',len(_s),'tétel')
b64=lambda p:base64.b64encode(open(p,'rb').read()).decode()
SZE=os.path.join(B,'logo')
def sze(n):
    p=os.path.join(SZE,n) if os.path.exists(os.path.join(SZE,n)) else os.path.join(B,'logo',n); return 'data:image/svg+xml;base64,'+b64(p)
feco_d=re.sub(r'<rect width="[\d.]+" height="[\d.]+" fill="#242943"/>','',R('logo/svg/feco-fekvo-inverz.svg'),count=1)
uri=lambda s:'data:image/svg+xml;base64,'+base64.b64encode(s.encode()).decode()
logo=R('logo.svg').strip()
import segno,io
_q=io.BytesIO();segno.make('https://fecoaiall.github.io/ai-wow-ia/',error='m').save(_q,kind='svg',xmldecl=False,svgns=True,border=1,dark='#242943',omitsize=True)
ASSET=dict(qr=_q.getvalue().decode(),logo=logo,sze_d=sze('sze-fekvo-inverz-vektor.svg'),sze_l=sze('sze-fekvo-szines-vektor.svg'),feco_d=uri(feco_d),feco_l=uri(R('logo/svg/feco-fekvo-szines.svg')))
fonts=''
for fam,w,stl in [('saira',800,'italic'),('saira',600,'normal'),('saira',700,'normal'),('montserrat',400,'normal'),('montserrat',600,'normal'),('montserrat',700,'normal')]:
    for sub,rng in [('latin-ext','U+0100-02AF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF'),('latin','U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD')]:
        p=os.path.join(B,'fonts',f'{fam}-{sub}-{w}-{stl}.woff2')
        fonts+=f'@font-face{{font-family:"{fam.capitalize()}";font-style:{stl};font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b64(p)}) format("woff2");unicode-range:{rng}}}\n'
html=R('index.tpl.html')
for k,v in [('/*FONTS*/',fonts),('/*CSS*/',R('app.css')+R('app3.css')+R('app4.css')),('/*LOGO*/',logo),('/*SZE_D*/',ASSET['sze_d']),('/*SZE_L*/',ASSET['sze_l']),('/*FECO_D*/',ASSET['feco_d']),('/*FECO_L*/',ASSET['feco_l']),
            ('/*DATA*/',json.dumps(DATA,ensure_ascii=False).replace('</','<\\/')),('/*ASSET*/',json.dumps(ASSET,ensure_ascii=False).replace('</','<\\/')),('/*JS*/',R('app1.js')+'\n'+R('app3.js')+'\n'+R('app4.js')+'\n'+R('app2.js'))]:
    assert k in html,k; html=html.replace(k,v)
os.makedirs(os.path.join(B,'dist','media'),exist_ok=True)
open(os.path.join(B,'dist','index.html'),'w',encoding='utf8').write(html)
name='AI_wow_IA_'+stamp.replace(' ','_').replace(':','')+'.html'; shutil.copy(os.path.join(B,'dist','index.html'),os.path.join(B,'dist',name))
open(os.path.join(B,'dist','media','ai-wow-ia-logo.svg'),'w').write(logo.replace('currentColor','#242943'))
json.dump(DATA,open(os.path.join(B,'dist','data.json'),'w',encoding='utf8'),ensure_ascii=False)
print(name,len(html)//1024,'KB',{t:sum(i['tier']==t for i in items) for t in 'SABC'})

# ---------- v1.5: megosztható projektoldalak, oldaltérkép, jelvények, beágyazható top 5, archívum, telepíthetőség ----------
BASE=open(os.path.join(B,'BASE_URL')).read().strip() if os.path.exists(os.path.join(B,'BASE_URL')) else 'https://fecoaiall.github.io/ai-wow-ia/'
import html as _h
E=lambda s:_h.escape(str(s),quote=True)
D=os.path.join(B,'dist')
def W(rel,txt):
    p=os.path.join(D,rel); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf8').write(txt)
TIERN={'S':'Állkapocs-leejtő','A':'Kiemelkedő','B':'Erős','C':'Érdekes'}
for it in items+arch:
    u=BASE+'p/'+it['id']+'/'; img='https://i.ytimg.com/vi/'+it['id']+'/hqdefault.jpg'; t='#%d %s – AI wow IA'%(it['rank'],it['title']); d='%d pont · %s. %s'%(it['total'],TIERN[it['tier']],it['hu'])
    W('p/'+it['id']+'/index.html',f"""<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(t)}</title>
<meta name="description" content="{E(d)}"><link rel="canonical" href="{u}"><meta property="og:type" content="article"><meta property="og:site_name" content="AI wow IA"><meta property="og:title" content="{E(t)}"><meta property="og:description" content="{E(d)}"><meta property="og:image" content="{img}"><meta property="og:url" content="{u}"><meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@type":"Article","headline":it['title'],"description":it['hu'],"image":img,"datePublished":it['date'],"url":u,"publisher":{"@type":"Organization","name":"AI wow IA"}},ensure_ascii=False)}</script>
<style>body{{font:16px/1.6 system-ui,sans-serif;background:#161A2C;color:#EEF2F7;max-width:720px;margin:0 auto;padding:24px}}a{{color:#6CC3DD}}img{{max-width:100%;border-radius:12px}}.b{{display:inline-block;background:#F2A230;color:#2a1c05;padding:10px 18px;border-radius:10px;font-weight:700;text-decoration:none}}</style></head>
<body><p><a href="{BASE}">AI wow IA</a> · #{it['rank']}{' · Archívum' if 'arc' in it else ' / 100'} · {it['total']} pont · {E(TIERN[it['tier']])}</p><h1>{E(it['title'])}</h1><img src="{img}" alt=""><p>{E(it['hu'])}</p><p lang="en">{E(it['en'])}</p><p>{E(it['ch'])} · {it['date']}</p>
<p><a class="b" href="{BASE}#/p/{it['id']}">Megnyitás a portálon: útmutató, mintaprompt, eszközök →</a></p><script>location.replace({json.dumps(BASE+'#/p/'+it['id'])})</script></body></html>""")
    col={'S':'#F2A230','A':'#50ADC9','B':'#7C8CF8','C':'#9AA6C4'}[it['tier']]
    W('badge/'+it['id']+'.svg',f"""<svg xmlns="http://www.w3.org/2000/svg" width="260" height="64" viewBox="0 0 260 64" role="img" aria-label="AI wow IA #{it['rank']}"><rect width="260" height="64" rx="12" fill="#242943"/><rect x="1" y="1" width="258" height="62" rx="11" fill="none" stroke="{col}" stroke-width="2"/><circle cx="34" cy="32" r="21" fill="none" stroke="{col}" stroke-width="4"/><text x="34" y="38" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="17" fill="#fff">{it['total']}</text><text x="66" y="27" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="17" fill="#fff">AI wow IA · #{it['rank']}</text><text x="66" y="46" font-family="Arial,Helvetica,sans-serif" font-size="12" fill="#AEB6C8">{('Archívum · csúcs: #%d · '%it['arc']['best']) if 'arc' in it else 'Top 100 · '+meta['from'][5:].replace('-','.')+'–'+meta['to'][5:].replace('-','.')+' · '}{it['tier']}</text></svg>""")
for c in DATA['yt']['en']+DATA['yt']['hu']:
    u=BASE+'y/'+c['u']+'/'; img='https://i.ytimg.com/vi/'+c['pv'][0][0]+'/hqdefault.jpg'; t='#%d %s – AI-YouTuberek'%(c['rank'],c['n']); d='%d pont · %s %s'%(c['total'],c['ab'][0],c['why'][0])
    W('y/'+c['u']+'/index.html',f"""<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{E(t)}</title><meta name="description" content="{E(d)}"><link rel="canonical" href="{u}"><meta property="og:type" content="article"><meta property="og:site_name" content="AI wow IA"><meta property="og:title" content="{E(t)}"><meta property="og:description" content="{E(d)}"><meta property="og:image" content="{img}"><meta property="og:url" content="{u}"><meta name="twitter:card" content="summary_large_image"></head>
<body style="font:16px/1.6 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:24px"><h1>{E(c['n'])}</h1><p>{E(d)}</p><p lang="en">{E(c['ab'][1])} {E(c['why'][1])}</p><p><a href="{BASE}#/y/{c['u']}">Megnyitás a portálon →</a></p><script>location.replace({json.dumps(BASE+'#/y/'+c['u'])})</script></body></html>""")
arc=meta['to']
W('archive/'+arc+'/index.html',html.replace('<head>','<head><base href="../../">',1))
arcs=sorted(set([d for d in os.listdir(os.path.join(B,'..','archive')) if re.match(r'\d{4}-\d\d-\d\d$',d)] if os.path.isdir(os.path.join(B,'..','archive')) else [])|{arc},reverse=True)
W('archive/index.json',json.dumps(arcs))
top=items[:5]
W('embed.html',f"""<!DOCTYPE html><html lang="hu"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AI wow IA – a hét öt csúcsa</title><base target="_blank">
<style>body{{margin:0;font:14px/1.4 system-ui,sans-serif;background:#1E2338;color:#EEF2F7}}a{{color:inherit;text-decoration:none}}.h{{padding:10px 12px;font-weight:800;color:#F2A230;border-bottom:1px solid #323952}}.r{{display:flex;gap:10px;align-items:center;padding:8px 12px;border-bottom:1px solid #323952}}.r img{{width:88px;aspect-ratio:16/9;object-fit:cover;border-radius:6px}}.n{{font-weight:800;color:#F2A230;width:26px}}.s{{color:#AEB6C8;font-size:12px}}.f{{padding:8px 12px;font-size:12px;color:#6CC3DD}}</style></head><body>
<a class="h" href="{BASE}" style="display:block">AI wow IA · a hét öt csúcsa</a>{''.join(f'<a class="r" href="{BASE}p/{i["id"]}/"><span class="n">#{i["rank"]}</span><img loading="lazy" src="https://i.ytimg.com/vi/{i["id"]}/mqdefault.jpg" alt=""><span><b>{E(i["title"])}</b><br><span class="s">{E(i["ch"])} · {i["total"]} pont</span></span></a>' for i in top)}<a class="f" href="{BASE}" style="display:block">Mind a 100 projekt, útmutatóval →</a></body></html>""")
urls=[BASE]+[BASE+'p/'+i['id']+'/' for i in items+arch]+[BASE+'y/'+c['u']+'/' for c in DATA['yt']['en']+DATA['yt']['hu']]+[BASE+'archive/'+x+'/' for x in arcs]
W('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc><lastmod>{stamp[:10]}</lastmod></url>\n' for u in urls)+'</urlset>\n')
W('robots.txt','User-agent: *\nAllow: /\nSitemap: '+BASE+'sitemap.xml\n')
ico="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><rect width='512' height='512' rx='112' fill='#242943'/><path d='M256 96a160 160 0 0 0 0 320z' fill='#F2A230'/><path d='M256 96a160 160 0 0 1 0 320' fill='none' stroke='#50ADC9' stroke-width='40' stroke-dasharray='40 32'/><circle cx='256' cy='256' r='48' fill='#242943'/></svg>"
W('icon.svg',ico)
W('manifest.webmanifest',json.dumps({"name":"AI wow IA","short_name":"AI wow IA","description":"A 15 nap 100 legnagyobb wow hatású AI-projektje","start_url":"./","scope":"./","display":"standalone","background_color":"#161A2C","theme_color":"#242943","icons":[{"src":"icon.svg","sizes":"any","type":"image/svg+xml","purpose":"any"}]},ensure_ascii=False))
print('megosztható oldalak:',len(items+arch),'· archívum:',arcs)
