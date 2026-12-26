import sys,base64,subprocess,numpy as np,wave
from playwright.sync_api import sync_playwright
FPS=30;N=30*FPS
# --- szintetizált hangsáv ---
sr=44100;t=np.arange(30*sr)/sr;rng=np.random.default_rng(7)
def env(t0,a,d):x=t-t0;return np.where(x<0,0,np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/d))
pad=sum(np.sin(2*np.pi*f*t+p)*(.5+.5*np.sin(2*np.pi*l*t)) for f,p,l in[(55,0,.07),(110,1,.05),(164.81,2,.09),(220,.5,.06),(329.63,1.7,.04)])*.05
pad*=np.minimum(t/2,1)
pl=np.zeros_like(t)
for i in range(46):
    t0=5.2+i*.085+rng.random()*.03;f=220*2**(rng.choice([0,3,5,7,10,12,15,17,19])/12);pl+=np.sin(2*np.pi*f*t)*env(t0,.004,.25)*.05
for t0,f in[(5.2,82.4),(11.2,98),(17.2,110),(22.3,123.5),(26.3,82.4)]:
    pl+=np.sin(2*np.pi*f*t*(1+.5*np.exp(-(np.maximum(t-t0,0))*18)))*env(t0,.005,.7)*.28
    pl+=sum(np.sin(2*np.pi*f*m*t) for m in(4,5,6))*env(t0,.02,1.6)*.035
nz=rng.standard_normal(len(t));sw=np.convolve(nz,np.ones(40)/40,'same')
for a,b in[(3.9,5.2),(21.2,22.3),(25.4,26.3)]:
    x=np.clip((t-a)/(b-a),0,1);pl+=sw*x**3*(t<b)*.5
for i,w in enumerate([17.5,18.25,19.0]):pl+=np.sin(2*np.pi*(440*2**(i*2/12))*t)*env(w,.004,.18)*.06
ch=sum(np.sin(2*np.pi*f*t) for f in(220,277.18,329.63,440,554.37))*env(26.3,.9,3.2)*.035
mix=(pad+pl+ch);fade=np.clip((30-t)/1.6,0,1);mix*=fade;mix=np.tanh(mix*1.6)*.8
L=mix+np.roll(mix,180)*.25;R=mix+np.roll(mix,260)*.25
w=wave.open('intro.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.stack([L,R],1)*32767*.8).astype('<i2').tobytes());w.close()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1300,'height':760});pg.add_init_script('window.__NOHIT=1')
    pg.goto('file://'+__import__('os').path.dirname(__import__('os').path.abspath(__file__))+'/dist/index.html');pg.wait_for_timeout(800)
    for lang in sys.argv[1:]:
        ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i','intro.wav','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',f'dist/media/ai-wow-ia-intro-{lang}.mp4'],stdin=subprocess.PIPE)
        for i in range(N):
            d=pg.evaluate(f"__intro({i/FPS},'{lang}')");ff.stdin.write(base64.b64decode(d.split(',')[1]))
        ff.stdin.close();ff.wait();print(lang,'ok',flush=True)
