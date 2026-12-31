import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
    for W,H,tag in [(1440,900,'d'),(412,915,'m'),(1000,800,'t'),(340,700,'s')]:
        pg=b.new_page(viewport={'width':W,'height':H},accept_downloads=True);pg.add_init_script('window.__NOHIT=1')
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None);pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
        pg.goto('file://'+os.path.abspath('dist/index.html'));pg.wait_for_timeout(500);ev=pg.evaluate
        go=lambda r:(ev(f"location.hash='#/{r}'"),pg.wait_for_timeout(200))
        for lg in ('hu','en'):
            ev(f"document.querySelector('[data-l={lg}]').click()")
            mx=0
            for u in (ev("YA.map(c=>c.u)") if tag in 'dm' else ['theo','GDE-MIT']):
                go('y/'+u);m=ev("[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight,document.querySelectorAll('.yv').length,/undefined|NaN|null\b/.test(document.querySelector('#view').innerText)]")
                mx=max(mx,m[2])
                if m[0]>m[1] or m[3]!=6 or m[4]:print('HIBA',tag,lg,u,m)
            for r in ['yt/top','yt/hu','yt/sub','yt/new','yt/vid','yt/how']+ev("Object.keys(YTH).map(k=>'yt/t/'+k)"):
                go(r);m=ev("[document.documentElement.scrollWidth,innerWidth,document.documentElement.scrollHeight,/undefined|NaN/.test(document.querySelector('#view').innerText)]")
                if m[0]>m[1] or m[3]:print('HIBA OVERFLOW',tag,lg,r,m)
            print(tag,lg,'leghosszabb csatornaoldal',mx,'max',H)
        ev("document.querySelector('[data-l=hu]').click()")
        if tag in 'st':continue
        go('yt/top');pg.fill('#q','robot');pg.wait_for_timeout(500);print(tag,'keresés',ev("[location.hash,document.querySelectorAll('.yr').length,document.querySelector('.yr .yn').textContent]"))
        pg.click('#yq');pg.wait_for_timeout(150);pg.select_option('#ysort','med');pg.wait_for_timeout(150);print(tag,'rend',ev("document.querySelector('.yr .yn').textContent"))
        pg.select_option('#yth','rob');pg.wait_for_timeout(150);print(tag,'téma',ev("document.querySelectorAll('.yr').length"))
        with pg.expect_download() as d: pg.click('#ycsv')
        print(tag,'csv',sum(1 for _ in open(d.value.path(),encoding='utf8')))
        pg.click('.yr [data-yfav]');go('yt/sub');pg.click('[data-ypack=mine]');pg.wait_for_timeout(150);print(tag,'saját',ev("document.querySelectorAll('.ypi').length"))
        for k in ev("Object.keys(YPK)"):
            pg.click(f'[data-ypack={k}]');pg.wait_for_timeout(100);print(tag,k,ev("document.querySelectorAll('.ypi').length"),end=' ')
        go('yt/hu');pg.click('#yneu');pg.wait_for_timeout(150);print('\n'+tag,'felfedezett',ev("document.querySelectorAll('.yr').length"))
        go('y/TwoMinutePapers');pg.click('.yv [data-yplay]');pg.wait_for_timeout(200);print(tag,'lejátszó',ev("document.querySelector('#lb.on iframe').src"));pg.click('#lbx');pg.click('[data-ylive]');pg.wait_for_timeout(200);print(tag,'élő',ev("document.querySelector('#lb.on iframe').src"));pg.click('#lbx')
        go('y/kobak');print(tag,'menü',ev("[...document.querySelectorAll('#nav a.on')].map(a=>a.textContent)"),ev("document.querySelector('#crumb').textContent"))
        go('home');pg.fill('#q','Karpathy');pg.wait_for_timeout(500);print(tag,'főkereső',ev("[location.hash,(document.querySelector('.arcmore')||{}).textContent]"))
        pg.close()
    print('ERRORS',errs[:8])
