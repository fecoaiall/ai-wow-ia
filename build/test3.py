"""Az Archívum próbája: keresés, kapcsoló, sorrend, részletoldal, és hogy a tárból semmi nem tűnhet el."""
import os,sys,json
from playwright.sync_api import sync_playwright
import vault
D=json.load(open('dist/data.json'));T=len(D['items']);A=len(D['archive']);assert T==100 and {i['id'] for i in D['items']+D['archive']}==set(vault.load())
assert [a['rank'] for a in D['archive']]==list(range(101,101+A))
v=vault.load()
try: vault.save({k:v[k] for k in list(v)[1:]});sys.exit('HIBA: a tárból törölni lehetett')
except AssertionError: print('a tár védett: törlés elutasítva')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
    for W,tag in ((1440,'d'),(412,'m')):
        pg=b.new_page(viewport={'width':W,'height':900});pg.add_init_script('window.__NOHIT=1');pg.on('pageerror',lambda e:errs.append(str(e)))
        pg.goto('file://'+os.path.abspath('dist/index.html'));go=lambda r:(pg.evaluate(f"location.hash='#/{r}'"),pg.wait_for_timeout(300));lab=lambda:pg.inner_text('.lbl')
        a=D['archive'][0];go('arc');print(tag,lab());assert str(A) in lab()
        w=a['ch'].split()[0];S=lambda q:(pg.evaluate("q=>{const e=document.querySelector('#q');e.value=q;e.dispatchEvent(new Event('input',{bubbles:true}))}",q),pg.wait_for_timeout(500))
        S(a['title'][:22]);assert pg.evaluate("location.hash")=='#/arc' and pg.locator('article.it').count()==1;print(tag,'keresés az archívumban rendben')
        go('top/all');S(a['title'][:22]);assert pg.locator('#arcmore').count()==1;pg.click('#arcmore');pg.wait_for_timeout(300);assert pg.locator('article.it').count()==1 and 'arcb' in pg.inner_html('article.it');print(tag,'keresés jelzi és megmutatja az archív találatot')
        pg.click('#fq');pg.wait_for_timeout(200);assert str(T+A) in lab(),lab();pg.select_option('#fsort','alltime');pg.wait_for_timeout(200)
        go('top/cat/'+a['cat']);n1=lab();assert pg.is_checked('#arcsw');pg.click('.arcsw');pg.wait_for_timeout(300);n2=lab();print(tag,'téma:',n1,'->',n2);assert n1!=n2 and pg.input_value('#fsort')=='score'
        go('p/'+a['id']);print(tag,pg.inner_text('.arcbox').replace('\n',' '));assert pg.locator('.pn a').count()>=1
        pg.locator('.pn a').first.click();pg.wait_for_timeout(300);assert pg.evaluate("location.hash")=='#/p/'+D['items'][-1]['id']
        go('p/nincsilyen');assert pg.evaluate("document.querySelector('.hero')!==null")
        go('p/'+a['id']);pg.click('[data-lab]');pg.wait_for_timeout(300);assert a['title'][:20] in pg.evaluate("document.querySelector('#labsel').selectedOptions[0].textContent");go('p/'+a['id']);pg.click('[data-cmp]');pg.wait_for_timeout(300);assert '#101' in pg.inner_text('table.cmp')
        pg.click('[data-l=en]');pg.wait_for_timeout(200);go('arc');print(tag,lab());pg.close()
    print('ERRORS',errs)
