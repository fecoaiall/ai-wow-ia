# Narrált nyitófilm: a kép a hanghoz igazodik (jelenetenkénti időnyújtás), zene újraszintetizálva az új időpontokra.
# Használat: python3 render_narr.py hu <felvétel.mp3> "<szegmenshatárok: kezdet-vég,...>"
import sys,os,base64,subprocess,numpy as np,wave
from playwright.sync_api import sync_playwright
lang,src,segs=sys.argv[1],sys.argv[2],[tuple(map(float,s.split('-'))) for s in sys.argv[3].split(',')]
FPS=30;SC=[0,5.4,11.2,17.2,22.3,26.6,30.0];LEAD=[.7,.45,.45,.45,.45,.35];TAIL=[.3,.45,.45,.45,.45,1.0]
dur=[max(SC[i+1]-SC[i],LEAD[i]+(b-a)+TAIL[i]) for i,(a,b) in enumerate(segs)]
OS=[0];[OS.append(OS[-1]+d) for d in dur];T=OS[-1]
def film(t):  # kimeneti idő -> filmidő
    for i in range(6):
        if t<=OS[i+1]:return SC[i]+(t-OS[i])/dur[i]*(SC[i+1]-SC[i])
    return 30.0
def out(ft):  # filmidő -> kimeneti idő
    for i in range(6):
        if ft<=SC[i+1]:return OS[i]+(ft-SC[i])/(SC[i+1]-SC[i])*dur[i]
    return T
print(lang,'jelenethosszak',[round(d,2) for d in dur],'összesen',round(T,2))
sr=44100;t=np.arange(int(T*sr))/sr;rng=np.random.default_rng(7)
def env(t0,a,d):x=t-t0;return np.where(x<0,0,np.minimum(x/a,1)*np.exp(-np.maximum(x-a,0)/d))
pad=sum(np.sin(2*np.pi*f*t+p)*(.5+.5*np.sin(2*np.pi*l*t)) for f,p,l in[(55,0,.07),(110,1,.05),(164.81,2,.09),(220,.5,.06),(329.63,1.7,.04)])*.05
pad*=np.minimum(t/2,1);pl=np.zeros_like(t)
for i in range(46):
    t0=out(5.2)+i*.085+rng.random()*.03;f=220*2**(rng.choice([0,3,5,7,10,12,15,17,19])/12);pl+=np.sin(2*np.pi*f*t)*env(t0,.004,.25)*.05
for ft,f in[(5.2,82.4),(11.2,98),(17.2,110),(22.3,123.5),(26.3,82.4)]:
    t0=out(ft);pl+=np.sin(2*np.pi*f*t*(1+.5*np.exp(-(np.maximum(t-t0,0))*18)))*env(t0,.005,.7)*.28
    pl+=sum(np.sin(2*np.pi*f*m*t) for m in(4,5,6))*env(t0,.02,1.6)*.035
nz=rng.standard_normal(len(t));sw=np.convolve(nz,np.ones(40)/40,'same')
for a,b in[(3.9,5.2),(21.2,22.3),(25.4,26.3)]:
    b=out(b);a=b-1.1;x=np.clip((t-a)/(b-a),0,1);pl+=sw*x**3*(t<b)*.5
for i,w in enumerate([17.5,18.25,19.0]):pl+=np.sin(2*np.pi*(440*2**(i*2/12))*t)*env(out(w),.004,.18)*.06
ch=sum(np.sin(2*np.pi*f*t) for f in(220,277.18,329.63,440,554.37))*env(out(26.3),.9,3.6)*.035
mix=(pad+pl+ch);mix*=np.clip((T-t)/1.8,0,1);mix=np.tanh(mix*1.6)*.8
# narráció: szegmensek a jelenetek elejére; a zene a beszéd alatt halkabb
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-ac','1','-ar',str(sr),'-f','s16le',f'v_{lang}.raw'],check=True)
v=np.frombuffer(open(f'v_{lang}.raw','rb').read(),'<i2').astype(np.float64)/32768;os.remove(f'v_{lang}.raw')
voice=np.zeros_like(t);duck=np.ones_like(t)
for i,(a,b) in enumerate(segs):
    s=v[int(max(0,a-.06)*sr):int((b+.12)*sr)].copy();n=int(.04*sr);s[:n]*=np.linspace(0,1,n);s[-n:]*=np.linspace(1,0,n)
    p=int((OS[i]+LEAD[i])*sr);s=s[:len(t)-p];voice[p:p+len(s)]+=s
    d0,d1=OS[i]+LEAD[i]-.25,OS[i]+LEAD[i]+(b-a)+.35;duck=np.minimum(duck,1-.62*np.clip(np.minimum((t-d0)/.25,(d1-t)/.5),0,1))
    print('  szegmens',i+1,'indul',round(OS[i]+LEAD[i],2),'hossz',round(b-a,2),'jelenet vége',round(OS[i+1],2))
voice*=.9/max(1e-9,np.abs(voice).max());mus=mix*duck*.6
L=mus+np.roll(mus,180)*.25+voice;R=mus+np.roll(mus,260)*.25+voice
w=wave.open(f'narr_{lang}.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(np.stack([L,R],1),-1,1)*32767*.85).astype('<i2').tobytes());w.close()
N=int(T*FPS)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1300,'height':760});pg.add_init_script('window.__NOHIT=1')
    pg.goto('file://'+os.path.dirname(os.path.abspath(__file__))+'/dist/index.html');pg.wait_for_timeout(800)
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-i',f'narr_{lang}.wav','-af','loudnorm=I=-16:TP=-1.5:LRA=11','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-ar','48000','-shortest','-movflags','+faststart',f'dist/media/ai-wow-ia-intro-{lang}.mp4'],stdin=subprocess.PIPE)
    for i in range(N):
        d=pg.evaluate(f"__intro({film(i/FPS)},'{lang}')");ff.stdin.write(base64.b64decode(d.split(',')[1]))
    ff.stdin.close();ff.wait();print(lang,'ok',flush=True)
