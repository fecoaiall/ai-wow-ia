import sys,json
from playwright.sync_api import sync_playwright
routes=['home','flow','show','role/okt','role/fej','ask','kit','paths','path/video','lab','tools','tool/blender','tool/chatgpt','arena','cmp','top/all','arc','p/HvfY1vjP0EQ','top/tier/S','top/cat/w3d','p/suIHOhNhgao','p/NBAoDrQbvq4','p/aa6wJacGy48','how','an/views','an/tools','yt/top','yt/hu','yt/t/rob','yt/t/okt','yt/sub','yt/new','yt/vid','yt/how','y/TwoMinutePapers','y/AIaMindennapokban','y/theo','galaxy','sze','an/overview','an/models','an/creators','an/timeline','score','name','fav','changes','dl','stats']
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    errs=[]
    for W,H,tag in [(1440,900,'d'),(412,915,'m'),(340,700,'s'),(1600,900,'w')]:
        pg=b.new_page(viewport={'width':W,'height':H}); pg.add_init_script('window.__NOHIT=1')
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load resource' not in m.text else None); pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
        pg.goto('file://'+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/dist/index.html'); pg.wait_for_timeout(600)
        for r in routes+['ARC']+routes:
            if r=='ARC': pg.evaluate("localStorage.setItem('awi_arc','true')"); tag+='A' if len(tag)==1 else ''; continue
            pg.evaluate(f"location.hash='#/{r}'"); pg.wait_for_timeout(350)
            m=pg.evaluate("[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight,document.querySelector('#nav').scrollWidth,document.querySelector('#nav').clientWidth,document.querySelectorAll('#nav a,#nav button').length]")
            flag='' if m[0]<=m[1] and m[3]<=m[4] else '  <<< OVERFLOW'
            if flag or tag in 'dm': print(tag,r,m,flag)
            if tag[0] in 'dm' and r in ('arc','top/cat/robot','p/HvfY1vjP0EQ','an/timeline','home','flow','role/okt','kit','path/video','lab','tool/blender','arena','cmp','p/suIHOhNhgao','top/all','show','ask','yt/top','yt/hu','yt/sub','yt/new','yt/how','y/TwoMinutePapers'): pg.screenshot(path=f'shot_{tag}_{r.replace("/","_")}.png')
        pg.evaluate("localStorage.removeItem('awi_arc')"); tag=tag[0]
        if tag=='m':
            pg.evaluate("location.hash='#/top/cat/robot'"); pg.wait_for_timeout(200); pg.click('#ham'); pg.wait_for_timeout(400); pg.screenshot(path='shot_m_menu.png')
        if tag=='d':
            pg.evaluate("location.hash='#/stats'"); pg.wait_for_timeout(200); pw=__import__('os').environ.get('AWI_PW')
            if pw: pg.fill('#pw',pw); pg.click('#pwf button'); pg.wait_for_timeout(2500); print('unlocked',pg.evaluate("!!document.querySelector('#stk')"))
            pg.evaluate("location.hash='#/home'"); pg.wait_for_timeout(300); pg.click('#bmob'); pg.wait_for_timeout(400); pg.screenshot(path='shot_d_mobf.png'); print('mobf sw',pg.evaluate("[document.documentElement.scrollWidth,innerWidth,document.querySelector('#app').offsetWidth]"))
            pass
        pg.close()
    print('ERRORS',errs[:10])
