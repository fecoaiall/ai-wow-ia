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
for i in items:
    h=HIST.get(i['id'],[])
    if h: i['views']=h[-1][1]
    i['s'][4]=round(max(0,min(10,10*(math.log10(max(i['views'],1))-4.3)/2.4))); i['total']=sum(i['s'])
    days=max(1.0,(tnow-datetime.datetime.fromisoformat(i['date']+'T12:00:00')).total_seconds()/86400+0.5)
    i['vpd']=round(i['views']/days); i['vh']=h; i['pace']=0; i['pwin']=0
    if len(h)>=2:
        t0,t1=[datetime.datetime.fromisoformat(x[0].replace('Z','+00:00')) for x in h[-2:]]; dt=(t1-t0).total_seconds()/3600
        if dt>=0.3 and h[-1][1]>h[-2][1]: i['pace']=round((h[-1][1]-h[-2][1])/dt); i['pwin']=round(dt*60)
    hw=HOW[i['id']]; i['tools']=hw['t']; i['how']=hw
items.sort(key=lambda i:(-i['total'],-i['views']))
prev=json.loads(R('prev.json')) if os.path.exists(os.path.join(B,'prev.json')) else None
for n,i in enumerate(items,1):
    i['rank']=n; i['tier']='S' if i['total']>=88 else 'A' if i['total']>=81 else 'B' if i['total']>=75 else 'C'; i['prev']=(prev or {}).get(i['id'])
json.dump({i['id']:i['rank'] for i in items},open(os.path.join(B,'ranks_current.json'),'w'))
now=datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Budapest')); stamp=meta.get('stamp') or now.strftime('%Y-%m-%d %H:%M')
d0,d1=datetime.date.fromisoformat(meta['from']),datetime.date.fromisoformat(meta['to'])
assert all(meta['from']<=i['date']<=meta['to'] for i in items)
DATA=dict(version=meta['version'],stamp=stamp,**{'from':meta['from'],'to':meta['to']},days=(d1-d0).days,first=prev is None,items=items,changes=meta['changes'],
 cats={k:dict(hu=v[0],en=v[1],c=v[2],dhu=v[3],den=v[4]) for k,v in CATS.items()},models={k:dict(n=v[0],o=v[1],u=v[2],s=v[3]) for k,v in MODELS.items()},recipes=RECIPES,tools=TOOLS,sze=json.loads(R('sze.enc.json')),x=json.loads(R('extra.json')))
DATA['x'].pop('_megj',None)
assert set(DATA['x']['rx'])==set(RECIPES),'extra.json rx kulcsok'
assert all(k in TOOLS for g in DATA['x']['tg'].values() for k in g['t']),'extra.json tg'
_ung=[k for k in TOOLS if not any(k in g['t'] for g in DATA['x']['tg'].values())]
assert not _ung,'extra.json: csoport nélküli eszköz: '+' '.join(_ung)
_deep=json.loads(R('deep.json')) if os.path.exists(os.path.join(B,'deep.json')) else {}
for _i in items:
    if _i['id'] in _deep: _i['deep']=_deep[_i['id']]
print('videóból vett adatok:',sum(1 for _i in items if 'deep' in _i),'tétel')
DATA['x']['narr']=os.path.exists(os.path.join(B,'narr_ok'))
if os.environ.get('AWI_PW'):
    import sze_tool; _s=sze_tool.load(); _miss=[i['id'] for i in items if i['id'] not in _s]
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
for k,v in [('/*FONTS*/',fonts),('/*CSS*/',R('app.css')+R('app3.css')),('/*LOGO*/',logo),('/*SZE_D*/',ASSET['sze_d']),('/*SZE_L*/',ASSET['sze_l']),('/*FECO_D*/',ASSET['feco_d']),('/*FECO_L*/',ASSET['feco_l']),
            ('/*DATA*/',json.dumps(DATA,ensure_ascii=False).replace('</','<\\/')),('/*ASSET*/',json.dumps(ASSET,ensure_ascii=False).replace('</','<\\/')),('/*JS*/',R('app1.js')+'\n'+R('app3.js')+'\n'+R('app2.js'))]:
    assert k in html,k; html=html.replace(k,v)
os.makedirs(os.path.join(B,'dist','media'),exist_ok=True)
open(os.path.join(B,'dist','index.html'),'w',encoding='utf8').write(html)
name='AI_wow_IA_'+stamp.replace(' ','_').replace(':','')+'.html'; shutil.copy(os.path.join(B,'dist','index.html'),os.path.join(B,'dist',name))
open(os.path.join(B,'dist','media','ai-wow-ia-logo.svg'),'w').write(logo.replace('currentColor','#242943'))
json.dump(DATA,open(os.path.join(B,'dist','data.json'),'w',encoding='utf8'),ensure_ascii=False)
print(name,len(html)//1024,'KB',{t:sum(i['tier']==t for i in items) for t in 'SABC'})
