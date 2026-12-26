import os
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
    for W,H,tag in [(1440,900,'d'),(412,915,'m')]:
        pg=b.new_page(viewport={'width':W,'height':H},accept_downloads=True);pg.add_init_script('window.__NOHIT=1')
        pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text and 'Failed to load' not in m.text else None);pg.on('pageerror',lambda e:errs.append('PAGEERR '+str(e)))
        pg.goto('file://'+os.path.abspath('dist/index.html'));pg.wait_for_timeout(500)
        go=lambda r:(pg.evaluate(f"location.hash='#/{r}'"),pg.wait_for_timeout(350))
        go('top/all');pg.click('[data-quick="fast"]');pg.wait_for_timeout(200);print(tag,'quick',pg.inner_text('.lbl'))
        pg.click('article.it [data-play]');pg.wait_for_timeout(300);print(tag,'lb',pg.evaluate("[!!document.querySelector('#lb.on iframe'),document.querySelector('#lb iframe').src.slice(-40),document.documentElement.scrollWidth<=innerWidth]"));pg.screenshot(path=f'shot_{tag}_lb.png')
        pg.click('#lb [data-lab]');pg.wait_for_timeout(400);print(tag,'lab route',pg.evaluate("location.hash"),pg.evaluate("document.querySelector('#lb').className"))
        pg.fill('#labx','mutasd be a Járműipari Kutatóközpont laborjait');pg.fill('#labst','letisztult');pg.select_option('#labol','hu');pg.wait_for_timeout(100);o=pg.inner_text('#labout');print(tag,'labout',('Járműipari' in o),('Stílus' in o),o[-60:].replace('\n',' | '))
        go('ask');pg.fill('#askq','videót szeretnék a tanszékről');pg.wait_for_timeout(400);print(tag,'ask',pg.evaluate("[...document.querySelectorAll('#askres h3')].map(e=>e.textContent)"),pg.evaluate("document.querySelectorAll('#askres .mrow').length"))
        pg.fill('#askq','érzékeny adat saját gépen');pg.wait_for_timeout(400);print(tag,'ask2',pg.evaluate("[...document.querySelectorAll('#askres h3')].map(e=>e.textContent)"))
        go('kit');pg.click('#kitfree');pg.wait_for_timeout(200);pg.check('[data-kit="chatgpt"]');pg.wait_for_timeout(200);print(tag,'kit',pg.evaluate("[...document.querySelectorAll('h2')].map(e=>e.textContent)"))
        go('path/video');pg.check('[data-pstep="video:0"]');pg.wait_for_timeout(200);go('paths');print(tag,'paths',pg.evaluate("document.querySelectorAll('.steps i.on').length"))
        go('role/okt');pg.click('[data-role]');pg.wait_for_timeout(200);go('flow');print(tag,'flow',pg.evaluate("[document.querySelectorAll('.fc').length,!!document.querySelector('#flmine')]"));pg.click('#flmine');pg.wait_for_timeout(200)
        go('p/suIHOhNhgao');print(tag,'sum',pg.evaluate("[!!document.querySelector('#s-sum'),document.querySelectorAll('#s-sum li').length,document.querySelectorAll('#s-tools a[href^=\"#/tool/\"]').length]"))
        with pg.expect_download() as d: pg.click('[data-card]')
        d.value.save_as(f'card_{tag}.png');print(tag,'card',os.path.getsize(f'card_{tag}.png'))
        pg.click('[data-cmp]');pg.wait_for_timeout(300);print(tag,'cmp',pg.evaluate("location.hash"),pg.evaluate("document.querySelectorAll('table.cmp tr').length"))
        go('galaxy');pg.click('#gtour');pg.wait_for_timeout(2500);pg.select_option('#gcon','blender');pg.wait_for_timeout(600);pg.screenshot(path=f'shot_{tag}_tour.png');print(tag,'tour',pg.evaluate("[!document.querySelector('#gcap').hidden,document.querySelector('#gcap h3').textContent.slice(0,30),document.documentElement.scrollWidth<=innerWidth]"));pg.click('#gtour')
        go('show');pg.click('#shgo');pg.wait_for_timeout(600);pg.screenshot(path=f'shot_{tag}_showov.png');pg.keyboard.press('ArrowRight');pg.wait_for_timeout(200);print(tag,'show',pg.evaluate("[!!document.querySelector('#showov.on .shs'),document.querySelector('#showov h2').textContent.slice(0,30)]"))
        for i in range(12):pg.keyboard.press('ArrowRight')
        pg.wait_for_timeout(200);pg.screenshot(path=f'shot_{tag}_showend.png');pg.keyboard.press('Escape');pg.wait_for_timeout(200);print(tag,'showclosed',pg.evaluate("document.querySelector('#showov').className===''"))
        pg.click('[data-l="en"]');pg.wait_for_timeout(300)
        for r in ['home','flow','role/kut','ask','kit','paths','path/agent','lab','tools','tool/codex','arena','cmp','show','p/suIHOhNhgao']:
            go(r);m=pg.evaluate("[document.documentElement.scrollWidth,innerWidth]")
            if m[0]>m[1]:print('OVERFLOW en',tag,r,m)
        pg.close()
    print('ERRORS',errs[:8])
