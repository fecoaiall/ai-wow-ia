/* ---------- segédek ---------- */
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ease=x=>{x=clamp(x);return x*x*(3-2*x)},eo=x=>1-Math.pow(1-clamp(x),3);
const rnd=(i,k=1)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const CK=Object.keys(CAT),TI={S:0,A:1,B:2,C:3};
const dayNum=d=>+d.slice(8)+(d.slice(5,7)==='12'?0:31);
const D0=dayNum(DATA.from),D1=dayNum(DATA.to);
/* csillagok: szög = téma, sugár = szint, magasság = elérés */
const STARS=TOP.map((it,i)=>{const ci=CK.indexOf(it.cat),a=(ci+.12+.76*rnd(i,1))/CK.length*Math.PI*2,r=.62+TI[it.tier]*.62+rnd(i,2)*.42;
 return {it,a,r,x:Math.cos(a)*r,z:Math.sin(a)*r,y:(it.s[4]/10-.5)*1.5,c:CAT[it.cat].c,d:dayNum(it.date),sz:2.2+Math.pow((it.total-55)/40,1.6)*7}});
/* ---------- Wow-galaxis ---------- */
let GAL=null;
V.galaxy=()=>`<section><div class="lbl">3D · 4D</div><h1>${t('g_t')}</h1><p class="lead">${t('g_p')}</p>
<div class="gal" id="gal"><canvas></canvas><div class="hud">${t('g_hud')}</div><div class="day"><span id="gday"></span><small>${t('g_day')} · <span id="gcnt"></span></small></div><div class="tip" id="gtip"></div></div>
<div class="gctl"><button class="btn pri" id="gplay">▶ ${t('g_play')}</button><input type="range" id="gt" min="${D0}" max="${D1+1}" step="0.02" value="${D1+1}" aria-label="${t('at_t')}"><button class="btn sm" id="glab" aria-pressed="true">${t('g_lab')}</button><button class="btn sm" id="greset">${t('g_reset')}</button><button class="btn am" id="gtour">➤ ${t('x_tour')}</button><select id="gcon" aria-label="${t('x_con')}"><option value="">${t('x_con')}</option>${Object.keys(TOOL).map(k=>[k,IT.filter(i=>i.tools.includes(k)).length]).filter(x=>x[1]>2).sort((x,y)=>y[1]-x[1]).map(([k,n])=>`<option value="${k}">${esc(TOOL[k].n)} (${n})</option>`).join('')}</select></div><div class="card gcap" id="gcap" hidden></div>
<div class="leg">${CK.map(c=>`<a href="#/top/cat/${c}" style="color:inherit"><i style="background:${CAT[c].c}"></i>${esc(catName(c))}</a>`).join('')}</div>
<div class="leg">${TIERS.map((x,i)=>`<span><span class="tier t${x}">${x}</span> ${L==='hu'?(i+1)+'. pálya':'orbit '+(i+1)}</span>`).join('')}<span>↕ ${T[L].cr[4]}</span><span>● ${t('s_score')}</span></div>${pn('galaxy')}</section>`;
function galaxyInit(){const box=$('#gal');if(!box)return;const cv=$('canvas',box),cx=cv.getContext('2d'),tip=$('#gtip');
 const G=GAL={yaw:.6,pitch:.46,zoom:1,t:D1+1,play:false,lab:true,auto:true,hover:null,alive:true,pts:[]};
 let W=0,H=0,dpr=1;const size=()=>{dpr=Math.min(2,window.devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;cv.width=W*dpr;cv.height=H*dpr};size();
 const ro=new ResizeObserver(size);ro.observe(box);
 const proj=(x,y,z)=>{const cy=Math.cos(G.yaw),sy=Math.sin(G.yaw),cp=Math.cos(G.pitch),sp=Math.sin(G.pitch);const x1=x*cy-z*sy,z1=x*sy+z*cy,y1=y*cp-z1*sp,z2=y*sp+z1*cp,f=3.2/(3.2+z2*.55),s=Math.min(W*.92,H*1.5)*(W<520?.2:.142)*G.zoom;return [W/2+x1*s*f,H/2-y1*s*f+H*.05,f,z2]};
 function frame(now){if(!G.alive||!document.body.contains(cv))return;requestAnimationFrame(frame);
  if(G.auto&&!G.drag)G.yaw+=.0016;if(G.play){G.t+=.035;if(G.t>=D1+1){G.t=D1+1;G.play=false;$('#gplay').textContent='▶ '+t('g_play')}$('#gt').value=G.t}
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  for(let i=0;i<70;i++){cx.fillStyle='rgba(255,255,255,'+(.15+.25*rnd(i,9))+')';cx.fillRect(rnd(i,3)*W,rnd(i,4)*H,1.2,1.2)}
  /* szintpályák */
  TIERS.forEach((x,k)=>{const r=.83+k*.62+.2;cx.beginPath();for(let j=0;j<=72;j++){const a=j/72*Math.PI*2,p=proj(Math.cos(a)*r,-.78,Math.sin(a)*r);j?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1])}cx.strokeStyle=k?'rgba(108,195,221,'+(.34-k*.07)+')':'rgba(242,162,48,.55)';cx.lineWidth=k?1:1.6;cx.stroke();
   const lp=proj(r,-.78,0);cx.fillStyle=k?'rgba(174,182,200,.8)':'#F2A230';cx.font='italic 800 13px Saira,sans-serif';cx.fillText(x,lp[0]+4,lp[1]-4)});
  /* témacikkek */
  CK.forEach((c,k)=>{const a=k/CK.length*Math.PI*2,p0=proj(Math.cos(a)*.5,-.78,Math.sin(a)*.5),p1=proj(Math.cos(a)*2.95,-.78,Math.sin(a)*2.95);cx.beginPath();cx.moveTo(p0[0],p0[1]);cx.lineTo(p1[0],p1[1]);cx.strokeStyle='rgba(255,255,255,.07)';cx.lineWidth=1;cx.stroke();
   if(G.lab){const am=(k+.5)/CK.length*Math.PI*2,pl=proj(Math.cos(am)*3.15,-.78,Math.sin(am)*3.15);cx.fillStyle=CAT[c].c;cx.globalAlpha=clamp(.35+pl[2]*.5);cx.font='600 '+(W<520?9.5:11.5)+'px Saira,sans-serif';cx.textAlign='center';cx.fillText(catName(c).split(/[,(]| és | and /)[0].toUpperCase(),clamp(pl[0],70,W-70),pl[1]);cx.globalAlpha=1;cx.textAlign='left'}});
  /* tükörtengely */
  const a0=proj(0,-.9,0),a1=proj(0,1.15,0);const g=cx.createLinearGradient(a0[0],a0[1],a1[0],a1[1]);g.addColorStop(0,'rgba(80,173,201,0)');g.addColorStop(.5,'rgba(242,162,48,.9)');g.addColorStop(1,'rgba(80,173,201,0)');cx.strokeStyle=g;cx.lineWidth=1.5;cx.beginPath();cx.moveTo(a0[0],a0[1]);cx.lineTo(a1[0],a1[1]);cx.stroke();
  /* csillagok */
  const pts=STARS.map(s=>{const p=proj(s.x,s.y,s.z),b=proj(s.x,-.78,s.z);return {s,p,b}}).sort((u,v)=>v.p[3]-u.p[3]);let lit=0;
  pts.forEach(({s,p,b})=>{const on=s.d<=G.t,age=G.t-s.d,fl=on?clamp(1-age/1.2):0;if(on)lit++;const r=s.sz*p[2]*(W<520?.8:1)*(1+fl*1.2),al=on?1:.13;
   cx.strokeStyle=on?s.c:'#667';cx.globalAlpha=al*.28;cx.lineWidth=1;cx.beginPath();cx.moveTo(b[0],b[1]);cx.lineTo(p[0],p[1]);cx.stroke();
   if(on){const gg=cx.createRadialGradient(p[0],p[1],0,p[0],p[1],r*3.2);gg.addColorStop(0,s.c);gg.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=.3+fl*.5;cx.fillStyle=gg;cx.beginPath();cx.arc(p[0],p[1],r*3.2,0,7);cx.fill()}
   cx.globalAlpha=al;cx.fillStyle=on?s.c:'#667';cx.beginPath();cx.arc(p[0],p[1],r,0,7);cx.fill();
   if(on&&s.it.tier==='S'){cx.strokeStyle='#F2A230';cx.lineWidth=1.6;cx.beginPath();cx.arc(p[0],p[1],r+3.5,0,7);cx.stroke();if(G.lab&&W>520){cx.fillStyle='#fff';cx.font='600 10.5px Montserrat,sans-serif';cx.fillText('#'+s.it.rank,p[0]+r+6,p[1]+3)}}
   if(G.hover===s){cx.globalAlpha=1;cx.strokeStyle='#fff';cx.lineWidth=2;cx.beginPath();cx.arc(p[0],p[1],r+5,0,7);cx.stroke()}cx.globalAlpha=1;s._p=p;s._r=r});
  if(G.con)xCon(cx,G);G.pts=pts;$('#gday').textContent=Math.min(D1,Math.floor(G.t))>31?(Math.min(D1,Math.floor(G.t))-31):Math.min(D1,Math.floor(G.t));$('#gcnt').textContent=lit+' / '+IT.length}
 requestAnimationFrame(frame);
 const pick=e=>{const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=1e9;for(const {s} of G.pts){if(s.d>G.t||!s._p)continue;const d=Math.hypot(s._p[0]-x,s._p[1]-y)-s._r;if(d<10&&d<bd){bd=d;best=s}}return [best,x,y]};
 cv.addEventListener('pointerdown',e=>{G.drag={x:e.clientX,y:e.clientY,m:0};cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'});
 cv.addEventListener('pointermove',e=>{if(G.drag){const dx=e.clientX-G.drag.x,dy=e.clientY-G.drag.y;G.drag.m+=Math.abs(dx)+Math.abs(dy);G.yaw+=dx*.008;G.pitch=clamp(G.pitch+dy*.006,-.1,1.35);G.drag.x=e.clientX;G.drag.y=e.clientY;G.auto=false;tip.style.display='none';return}
  const [s,x,y]=pick(e);G.hover=s;if(s){tip.style.display='block';tip.innerHTML=`<b>#${s.it.rank} · ${s.it.total} ${t('pts')} · ${s.it.tier}</b><br>${esc(s.it.title)}<br><span style="color:#AEB6C8">${esc(s.it.ch)} · ${fmtD(s.it.date)} · ${fmtV(s.it.views)}</span>`;tip.style.left=Math.min(x+14,W-270)+'px';tip.style.top=Math.min(y+14,H-90)+'px';cv.style.cursor='pointer'}else{tip.style.display='none';cv.style.cursor='grab'}});
 cv.addEventListener('pointerup',e=>{const d=G.drag;G.drag=null;cv.style.cursor='grab';if(d&&d.m<6){const [s]=pick(e);if(s){SS.set('from','galaxy');location.hash='#/p/'+s.it.id}}});
 cv.addEventListener('pointerleave',()=>{G.hover=null;tip.style.display='none'});
 cv.addEventListener('wheel',e=>{e.preventDefault();G.zoom=clamp(G.zoom*(e.deltaY<0?1.1:.9),.5,2.6)},{passive:false});
 $('#gplay').onclick=()=>{if(!G.play&&G.t>=D1+.99)G.t=D0-.6;G.play=!G.play;$('#gplay').textContent=G.play?'❚❚ '+t('g_pause'):'▶ '+t('g_play')};
 $('#gt').oninput=e=>{G.t=+e.target.value;G.play=false;$('#gplay').textContent='▶ '+t('g_play')};
 $('#glab').onclick=e=>{G.lab=!G.lab;e.currentTarget.setAttribute('aria-pressed',G.lab)};
 $('#greset').onclick=()=>{G.yaw=.6;G.pitch=.46;G.zoom=1;G.auto=true};
 hit('gal')}
/* ---------- hős-háttér: valóság | digitális ---------- */
function heroBg(){const cv=$('#hbg');if(!cv)return;const cx=cv.getContext('2d');let W,H;const fit=()=>{W=cv.width=cv.clientWidth;H=cv.height=cv.clientHeight};fit();new ResizeObserver(fit).observe(cv);
 (function f(now){if(!document.body.contains(cv))return;requestAnimationFrame(f);const T0=now/1000;cx.clearRect(0,0,W,H);const m=W/2;
  for(let i=0;i<26;i++){const x=(rnd(i,1)*m+Math.sin(T0*.2+i)*18+m)%m,y=(rnd(i,2)*H+T0*(6+rnd(i,5)*10))%H,r=8+rnd(i,3)*34;const g=cx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(242,162,48,'+(.05+.1*rnd(i,4))+')');g.addColorStop(1,'rgba(242,162,48,0)');cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
  const st=22;for(let x=m+st/2;x<W;x+=st)for(let y=st/2;y<H;y+=st){const k=Math.sin(x*.05+T0*1.6)+Math.cos(y*.07-T0*1.1),d=(x-m)/m;cx.fillStyle='rgba(80,173,201,'+clamp(.06+k*.09+(1-d)*.12)+')';const s=k>1.2?4:2;cx.fillRect(x-s/2,y-s/2,s,s)}
  const g=cx.createLinearGradient(m-40,0,m+40,0);g.addColorStop(0,'rgba(242,162,48,0)');g.addColorStop(.5,'rgba(255,255,255,.13)');g.addColorStop(1,'rgba(80,173,201,0)');cx.fillStyle=g;cx.fillRect(m-40,0,80,H)})(0)}
/* ---------- 30 mp-es nyitófilm (determinisztikus: introDraw(ctx,t,lang)) ---------- */
const IMG={};function loadImg(k,src){return new Promise(r=>{const i=new Image();i.onload=()=>{IMG[k]=i;r()};i.onerror=r;i.src=src})}
const svgUri=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const introReady=()=>Promise.all([loadImg('logo',svgUri(ASSET.logo.replace(/currentColor/g,'#EEF2F7').replace('<svg ','<svg width="1040" height="300" '))),loadImg('sze',ASSET.sze_d),loadImg('feco',ASSET.feco_d),document.fonts?document.fonts.load('italic 800 40px Saira').then(()=>document.fonts.load('600 20px Saira')).then(()=>document.fonts.load('500 20px Montserrat')).catch(()=>{}):0]);
const IX={hu:{a:['Minden héten történik valami,','amit tegnap még lehetetlennek hittünk.'],b:'projekt · 15 nap',b2:'A legjobb alkotók és laborok legfrissebb bemutatói',c:'11 téma · 4 szint · 5 szempont',d:['Elemezve.','Pontozva.','Rangsorolva.'],e:'A gép ámulatától az inspirált alkotóig',e2:['INSPIRÁCIÓ','ALKOTÁS'],f:'Minden pénteken délben frissül',f2:'Nézd meg. Tanulj belőle. Építs jobbat.'},
 en:{a:['Every week something happens','that we thought was impossible yesterday.'],b:'projects · 15 days',b2:'The newest demos from the best creators and labs',c:'11 themes · 4 tiers · 5 criteria',d:['Analysed.','Scored.','Ranked.'],e:'From Artificial Intelligence to Intelligence Amplified',e2:['INSPIRATION','ACTION'],f:'Updated every Friday at noon',f2:'Watch it. Learn from it. Build something better.'}};
function introDraw(cx,tt,lang){const W=1280,H=720,X=IX[lang],m=W/2,fd=(a,b,c,d)=>ease((tt-a)/(b-a))*(1-ease((tt-c)/(d-c)));
 const txt=(s,x,y,f,col,al,align)=>{cx.globalAlpha=clamp(al);cx.font=f;cx.fillStyle=col;cx.textAlign=align||'center';cx.fillText(s,x,y);cx.globalAlpha=1};
 const g=cx.createLinearGradient(0,0,W,0);g.addColorStop(0,'#2a2030');g.addColorStop(.5,'#141829');g.addColorStop(1,'#0d2434');cx.fillStyle=g;cx.fillRect(0,0,W,H);
 for(let i=0;i<34;i++){const x=(rnd(i,1)*m+Math.sin(tt*.3+i)*22+m)%m,y=(rnd(i,2)*H+tt*(8+rnd(i,5)*14))%H,r=14+rnd(i,3)*52,gg=cx.createRadialGradient(x,y,0,x,y,r);gg.addColorStop(0,'rgba(242,162,48,'+(.05+.09*rnd(i,4))+')');gg.addColorStop(1,'rgba(242,162,48,0)');cx.fillStyle=gg;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()}
 for(let x=m+16;x<W;x+=32)for(let y=16;y<H;y+=32){const k=Math.sin(x*.04+tt*1.7)+Math.cos(y*.06-tt*1.2);cx.fillStyle='rgba(80,173,201,'+clamp(.05+k*.08)+')';const s=k>1.2?6:3;cx.fillRect(x-s/2,y-s/2,s,s)}
 const sg=cx.createLinearGradient(m-60,0,m+60,0);sg.addColorStop(0,'rgba(242,162,48,0)');sg.addColorStop(.5,'rgba(255,255,255,'+(.1+.06*Math.sin(tt*2))+')');sg.addColorStop(1,'rgba(80,173,201,0)');cx.fillStyle=sg;cx.fillRect(m-60,0,120,H);
 /* 1. jelenet: a kézzel húzott vonal a tengelyen átlépve digitálissá válik */
 const a1=fd(.2,1,4.6,5.4);if(a1>0){const pr=ease((tt-.4)/3.2),xe=60+pr*(W-120);cx.lineCap='round';cx.lineJoin='round';
  cx.globalAlpha=a1;cx.strokeStyle='#F3E7D3';cx.lineWidth=5;cx.beginPath();for(let x=60;x<=Math.min(xe,m);x+=6){const y=250+Math.sin(x*.018)*46+Math.sin(x*.047+1)*16;x===60?cx.moveTo(x,y):cx.lineTo(x,y)}cx.stroke();
  if(xe>m){cx.strokeStyle='#50ADC9';cx.lineWidth=3;cx.beginPath();let py=null;for(let x=m;x<=xe;x+=40){const y=Math.round((250+Math.sin(x*.018)*46+Math.sin(x*.047+1)*16)/20)*20;if(py==null)cx.moveTo(x,y);else{cx.lineTo(x,py);cx.lineTo(x,y)}py=y;cx.fillStyle='#50ADC9';cx.fillRect(x-5,y-5,10,10)}cx.stroke()}
  cx.globalAlpha=1;txt(X.a[0],m,430,'600 38px Saira,sans-serif','#EEF2F7',a1*ease((tt-.8)/.8));txt(X.a[1],m,486,'italic 800 44px Saira,sans-serif','#F2A230',a1*ease((tt-1.8)/.8))}
 /* 2–3. jelenet: 100 csillag a tengelyből galaxissá áll össze */
 const a2=fd(5,5.8,16.6,17.4);if(a2>0){const yaw=tt*.22,cp=Math.cos(.62),sp=Math.sin(.62);const pts=STARS.map((s,i)=>{const k=eo((tt-5.2-i*.035)/1.6),x=s.x*k,y=s.y*k,z=s.z*k,x1=x*Math.cos(yaw)-z*Math.sin(yaw),z1=x*Math.sin(yaw)+z*Math.cos(yaw),y1=y*cp-z1*sp,z2=y*sp+z1*cp,f=3.2/(3.2+z2*.55);return [m+x1*185*f,318-y1*185*f,f,s,k,z2]}).sort((u,v)=>v[5]-u[5]);
  pts.forEach(([x,y,f,s,k])=>{if(k<=0)return;const r=s.sz*f*1.25,gg=cx.createRadialGradient(x,y,0,x,y,r*3.4);gg.addColorStop(0,s.c);gg.addColorStop(1,'rgba(0,0,0,0)');cx.globalAlpha=a2*.4*k;cx.fillStyle=gg;cx.beginPath();cx.arc(x,y,r*3.4,0,7);cx.fill();cx.globalAlpha=a2*k;cx.fillStyle=s.c;cx.beginPath();cx.arc(x,y,r,0,7);cx.fill()});cx.globalAlpha=1;
  const b=fd(5.6,6.4,10.6,11.2);if(b>0){const n=Math.round(100*eo((tt-5.6)/3));txt(String(n),m-10,650,'italic 800 120px Saira,sans-serif','#fff',b,'right');txt(X.b,m+14,622,'600 40px Saira,sans-serif','#F2A230',b,'left');txt(X.b2,m+14,662,'500 22px Montserrat,sans-serif','#C9D2E3',b,'left')}
  const c=fd(11.2,11.9,16.4,17.2);if(c>0){CK.forEach((ck,k)=>{const al=ease((tt-11.4-k*.32)/.5)*c,am=(k+.5)/CK.length*Math.PI*2+yaw,x=m+Math.cos(am)*500,y=318+Math.sin(am)*270*.62;txt(CAT[ck][lang].split(/[,(]| és | and /)[0].toUpperCase(),x,y,'600 19px Saira,sans-serif',CAT[ck].c,al)});txt(X.c,m,668,'italic 800 46px Saira,sans-serif','#fff',c)}}
 /* 4. jelenet: pontozás */
 const a4=fd(17.2,17.9,21.6,22.3);if(a4>0){X.d.forEach((w,i)=>txt(w,m,170+i*74,'italic 800 66px Saira,sans-serif',i===2?'#F2A230':'#EEF2F7',a4*ease((tt-17.5-i*.75)/.45)));
  T[lang].cr.forEach((c,i)=>{const y=420+i*42,p=eo((tt-18.2-i*.3)/1.2),w=420*[.92,.88,.8,.84,.7][i]*p;cx.globalAlpha=a4;cx.fillStyle='rgba(255,255,255,.08)';cx.fillRect(m-110,y-13,420,16);cx.fillStyle=CCOL[i];cx.fillRect(m-110,y-13,w,16);cx.globalAlpha=1;txt(c,m-126,y,'600 19px Saira,sans-serif','#C9D2E3',a4,'right')});
  TIERS.forEach((x,i)=>{const al=a4*ease((tt-19.6-i*.25)/.4),bx=m-170+i*100;cx.globalAlpha=al;cx.fillStyle=['#F2A230','#6CC3DD','#9AA6C4','#6b7391'][i];cx.beginPath();cx.roundRect(bx,636,70,50,10);cx.fill();cx.globalAlpha=1;txt(x,bx+35,673,'italic 800 36px Saira,sans-serif','#10202b',al)})}
 /* 5. jelenet: AI → wow → IA */
 const a5=fd(22.2,22.9,25.9,26.6);if(a5>0){const s=eo((tt-22.3)/1.1);txt('AI',m-300-(1-s)*420,360,'italic 800 190px Saira,sans-serif','#F3E7D3',a5);txt('IA',m+300+(1-s)*420,360,'italic 800 190px Saira,sans-serif','#50ADC9',a5);
  const pu=1+.06*Math.sin(tt*6);cx.save();cx.translate(m,360);cx.scale(pu,pu);txt('wow',0,0,'italic 800 150px Saira,sans-serif','#F2A230',a5*ease((tt-23)/.5));cx.restore();
  txt('→',m-165,345,'600 60px Saira,sans-serif','#fff',a5*ease((tt-23.4)/.4));txt('→',m+165,345,'600 60px Saira,sans-serif','#fff',a5*ease((tt-23.7)/.4));
  txt(X.e2[0],m+215,440,'600 26px Saira,sans-serif','#50ADC9',a5*ease((tt-24)/.5),'left');txt(X.e2[1],m+215,474,'600 26px Saira,sans-serif','#50ADC9',a5*ease((tt-24.3)/.5),'left');txt(X.e,m,580,'600 34px Saira,sans-serif','#EEF2F7',a5*ease((tt-24.4)/.6))}
 /* 6. jelenet: logó és zárás */
 const a6=ease((tt-26.3)/.9);if(a6>0){if(IMG.logo){const sc=.86+.14*eo((tt-26.3)/1.6),w=880*sc,h=w*150/520;cx.globalAlpha=a6;cx.shadowColor='rgba(80,173,201,.6)';cx.shadowBlur=40;cx.drawImage(IMG.logo,m-w/2,250-h/2,w,h);cx.shadowBlur=0;cx.globalAlpha=1}
  txt(X.f2,m,440,'italic 800 38px Saira,sans-serif','#F2A230',a6*ease((tt-27.2)/.6));txt(X.f,m,490,'600 24px Saira,sans-serif','#C9D2E3',a6*ease((tt-27.6)/.6));
  const al=a6*ease((tt-28)/.6);cx.globalAlpha=al;if(IMG.sze){const h=64,w=h*IMG.sze.width/IMG.sze.height;cx.drawImage(IMG.sze,m-w-34,570,w,h)}cx.fillStyle='#50ADC9';cx.fillRect(m-1,572,2,60);if(IMG.feco){const h=58,w=h*IMG.feco.width/IMG.feco.height;cx.drawImage(IMG.feco,m+34,573,w,h)}cx.globalAlpha=1;
  txt('fecoaiall.github.io/ai-wow-ia',m,686,'600 18px Saira,sans-serif','#8f9ab5',al)}
 cx.textAlign='left'}
window.__intro=async(tt,lang)=>{const c=$('#__ic')||Object.assign(document.body.appendChild(document.createElement('canvas')),{id:'__ic',width:1280,height:720});if(!IMG.logo)await introReady();introDraw(c.getContext('2d'),tt,lang);return c.toDataURL('image/jpeg',.92)};
let introRaf=0;
function introInit(){const box=$('#intro');if(!box)return;const cv=$('canvas',box),cx=cv.getContext('2d'),ov=$('#introov'),bar=$('.bar',box),re=$('#introre');
 introReady().then(()=>{if(document.body.contains(cv))introDraw(cx,29.5,L)});
 const canv=()=>{const v=$('video',box);if(v)v.remove()};const go=()=>{ov.style.display='none';re.hidden=true;cancelAnimationFrame(introRaf);hit('intro');canv();
  if(location.hostname.slice(-10)==='.github.io'&&!go.failed){const v=document.createElement('video');v.src='media/ai-wow-ia-intro-'+L+'.mp4';v.controls=true;v.autoplay=true;v.playsInline=true;v.style.cssText='position:absolute;inset:0;width:100%;height:100%;background:#0d1020;z-index:1';v.onerror=()=>{go.failed=true;go()};v.onended=()=>{re.hidden=false};box.appendChild(v);return}
  const t0=performance.now();
  (function f(now){if(!document.body.contains(cv))return;const tt=(now-t0)/1000;introDraw(cx,Math.min(tt,30),L);bar.style.width=Math.min(100,tt/30*100)+'%';if(tt<30)introRaf=requestAnimationFrame(f);else re.hidden=false})(t0)};
 ov.onclick=go;re.onclick=go}
/* ---------- látogatásszámláló (Abacus) és jelszavas statisztika ---------- */
const NS='fecoaiall-aiwowia',AB='https://abacus.jasoncameron.dev/',LOCAL=location.protocol==='file:'||/^(localhost|127\.|\[::1\])/.test(location.hostname)||!!window.__NOHIT;
const today=()=>new Date().toISOString().slice(0,10);
function hit(k){if(LOCAL||LS.get('own',false))return;try{fetch(AB+'hit/'+NS+'/'+k,{mode:'cors',keepalive:true}).catch(()=>{})}catch(e){}}
function hitOnce(k){if(SS.get('h_'+k))return;SS.set('h_'+k,'1');hit(k)}
function hitStart(){if(SS.get('h_open'))return;hitOnce('open');hit('day_'+today());hit('lang_'+L);hit(innerWidth<860?'dev_m':'dev_d');if(!LS.get('seen',false)){LS.set('seen',true);hit('uniq')}}
async function abGet(k){try{const r=await fetch(AB+'get/'+NS+'/'+k+'?t='+Date.now(),{cache:'no-store'});if(r.status===404)return 0;if(!r.ok)throw 0;return (await r.json()).value||0}catch(e){return null}}
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function unlock(pw){if(!(window.crypto&&crypto.subtle))throw 'nocrypto';const z=DATA.sze,km=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64d(z.salt),iterations:z.it,hash:'SHA-256'},km,{name:'AES-GCM',length:256},false,['decrypt']);
 SZE=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64d(z.iv)},key,b64d(z.ct))));SS.set('pw',pw)}
const unlocked=()=>!!SZE;
const lockView=(title,msg,rt)=>`<section><div class="card lock"><div style="font-size:40px">🔒</div><h2>${title}</h2><p class="note">${msg}</p><form id="pwf"><input type="password" id="pw" placeholder="${t('st_pw')}" autocomplete="off" aria-label="${t('st_pw')}"><button class="btn pri" style="width:100%;justify-content:center">${t('st_go')}</button><p class="note" id="pwm" style="color:#E86A8E;min-height:1.4em"></p></form></div>${pn(rt)}</section>`;
const ZA=['jkk','ved','mot','okt','kut','lab','kom','vez'];
V.sze=()=>{if(!unlocked())return lockView(t('z_t'),t('z_lock'),'sze');const ar=st.area||ZA[0],all=IT.filter(i=>SZE[i.id]),a=all.filter(i=>SZE[i.id].a===ar),per=6,pages=Math.max(1,Math.ceil(a.length/per));if(st.page>pages)st.page=1;
 return `<section><div class="lbl">${t('m.g3')} · ${all.length} ${t('h_n')}</div><h1>${t('z_t')}</h1><p class="lead">${t('z_p')}</p>
 <div class="tools">${ZA.map(z=>`<button class="chip ${z===ar?'on':''}" data-area="${z}">${esc(T[L].zarea[z])} · ${all.filter(i=>SZE[i.id].a===z).length}</button>`).join('')}</div>
 <div class="tools"><button class="btn sm" id="zcsv">${t('exp')}</button><button class="btn sm" id="stout">${t('st_out')}</button></div>
 <div class="grid">${a.slice((st.page-1)*per,st.page*per).map(i=>{const z=SZE[i.id];return `<div class="card sec" style="margin-top:0"><div class="row" style="justify-content:space-between"><h2>${esc(z.t[L])}</h2><span class="tier t${i.tier}">${i.tier}</span></div>
  <p class="note">${t('z_from')}: <a href="#/p/${i.id}">#${i.rank} ${esc(i.title)}</a> · ${esc(i.ch)} · ${t('byrec')}: ${esc(REC[z.r].T[L])}</p><p><b>${t('z_why')}</b> ${esc(z.w[L])}</p>${promptBox(z.r,z.x,'z'+i.rank)}
  <details style="margin-top:8px"><summary style="cursor:pointer;color:var(--ac);font-weight:600;font-size:13px">${t('d_need')} · ${t('d_steps')}</summary><div class="grid g2"><div><h3>${t('d_need')}</h3>${ul(REC[z.r].N[L])}</div><div><h3>${t('d_steps')}</h3>${ul(REC[z.r].P[L],1)}</div></div></details></div>`}).join('')}</div>
 ${pages>1?`<div class="pager">${Array.from({length:pages},(_,k)=>`<button class="tb" data-pg="${k+1}" aria-pressed="${st.page===k+1}">${k*per+1}–${Math.min(a.length,(k+1)*per)}</button>`).join('')}</div>`:''}${pn('sze')}</section>`};
const SK=['open','uniq','lang_hu','lang_en','dev_m','dev_d','yt','intro','det','gal','fav','surp','csv','mob','thl','copy'],SEC=['home','flow','top','arc','yt','galaxy','show','role','ask','kit','paths','path','how','lab','tools','tool','an','arena','cmp','score','name','fav','changes','dl','sze'];
V.stats=()=>!unlocked()?lockView(t('st_t'),t('st_lock'),'stats'):
 `<section><div class="lbl">${t('m.g3')}</div><h1>${t('st_t')}</h1><div class="tools" style="margin-top:12px"><span class="note" id="stx">${t('st_load')}</span><button class="btn sm" id="stref">↻ ${t('st_ref')}</button><button class="btn sm" id="stcsv">${t('exp')}</button><button class="btn sm" id="stout">${t('st_out')}</button></div>
 <label class="note" style="display:block;margin-bottom:12px"><input type="checkbox" id="stown" ${LS.get('own',false)?'checked':''}> ${t('st_own')}</label>
 <div class="grid g4" id="stk"></div><div class="grid g2" style="margin-top:14px"><div class="card"><h3>${t('st_days')}</h3><div id="std"></div></div><div class="card"><h3>${t('st_sec')}</h3><br><div id="sts"></div></div>
 <div class="card"><h3>${t('st_how')}</h3><br><div id="sth"></div></div><div class="card"><h3>${t('st_items')}</h3><br><div id="sti"><button class="btn sm pri" id="stib">${t('st_itemsb')}</button></div></div></div><p class="note" style="margin-top:14px">${t('st_note')}</p>${pn('stats')}</section>`;
let STD={};
async function statsLoad(){if(!$('#stk'))return;$('#stx').textContent=t('st_load');const days=[];for(let i=29;i>=0;i--){const d=new Date(Date.now()-i*864e5);days.push(d.toISOString().slice(0,10))}
 const keys=[...SK,...SEC.map(s=>'sec_'+s),...days.map(d=>'day_'+d)],vals=[];for(let i=0;i<keys.length;i+=8)vals.push(...await Promise.all(keys.slice(i,i+8).map(abGet)));
 const bad=vals.every(v=>v===null),D={};keys.forEach((k,i)=>D[k]=vals[i]??0);STD=D;if(!$('#stk'))return;
 $('#stx').textContent=bad?t('st_err'):t('st_ok')+new Date().toLocaleTimeString(L==='hu'?'hu-HU':'en-GB');const P=LS.get('stprev',null),dl=k=>P&&P.d[k]!=null&&D[k]-P.d[k]>0?` · <b style="color:var(--am)">+${D[k]-P.d[k]}</b> ${t('st_since')}`:'';
 const pc=(a,b)=>b?Math.round(a/b*100)+'%':'–',S=T[L].sk;
 $('#stk').innerHTML=[['open',D.lang_hu+' HU · '+D.lang_en+' EN'],['uniq',''],['yt',pc(D.yt,D.open)+' / '+S.open.toLowerCase()],['det','']].map(([k,d])=>`<div class="card kpi"><div class="l">${S[k]}</div><div class="n">${fmtN(D[k])}</div><div class="d">${d}${dl(k)}</div></div>`).join('');
 const W=560,H=170,mx=Math.max(1,...days.map(d=>D['day_'+d])),bw=(W-20)/30;
 $('#std').innerHTML=`<svg class="ch" viewBox="0 0 ${W} ${H}">${days.map((d,i)=>{const v=D['day_'+d],h=v/mx*(H-40);return `<rect x="${(10+i*bw+1).toFixed(1)}" y="${(H-22-h).toFixed(1)}" width="${(bw-2).toFixed(1)}" height="${Math.max(h,1).toFixed(1)}" rx="2" fill="var(--cy)"><title>${d}: ${v}</title></rect>${v?`<text x="${(10+i*bw+bw/2).toFixed(1)}" y="${(H-26-h).toFixed(1)}" text-anchor="middle" font-size="9" fill="var(--tx)">${v}</text>`:''}${i%5===4||i===29?`<text x="${(10+i*bw+bw/2).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="9" fill="var(--mt)">${d.slice(5)}</text>`:''}`}).join('')}</svg>`;
 $('#sts').innerHTML=bars(SEC.map(s=>({l:t('m.'+(s==='top'?'top':s==='an'?'an':s)),v:D['sec_'+s]})).sort((a,b)=>b.v-a.v));
 $('#sth').innerHTML=bars(['dev_m','dev_d','lang_hu','lang_en','intro','gal','copy','fav','surp','csv','mob','thl'].map(k=>({l:S[k],v:D[k],t:D[k]+' · '+pc(D[k],D.open)})));
 if(!bad&&(!P||Date.now()-P.t>18e5))LS.set('stprev',{t:Date.now(),d:D})}
async function statsItems(){const el=$('#sti');el.textContent=t('st_load');const r=[];for(let i=0;i<IT.length;i+=10){const v=await Promise.all(IT.slice(i,i+10).map(it=>abGet('v_'+it.id)));v.forEach((x,k)=>r.push({it:IT[i+k],v:x||0}));if(!$('#sti'))return}
 r.sort((a,b)=>b.v-a.v);STD.items=r;el.innerHTML=r.some(x=>x.v)?bars(r.filter(x=>x.v).slice(0,15).map(x=>({l:'#'+x.it.rank+' '+x.it.title.slice(0,46),v:x.v,href:'#/p/'+x.it.id}))):`<span class="note">0</span>`}
/* ---------- útválasztás, megjelenítés ---------- */
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)}
function crumb(){const parts=[`<a href="#/home">AI wow IA</a>`];if(route.startsWith('p/')){const it=BY[route.slice(2)];parts.push(it.arc?`<a href="#/arc">${t('m.arc')}</a>`:`<a href="#/top/all">Top 100</a>`,`<a href="#/top/cat/${it.cat}">${esc(catName(it.cat))}</a>`,`<b>#${it.rank}</b>`)}else if(route.startsWith('y/')){const c=YB[route.slice(2)];parts.push(esc(t('m.yt')),`<a href="#/yt/${c.l==='hu'?'hu':'top'}">${t('m.yt/'+(c.l==='hu'?'hu':'top'))}</a>`,`<b>${esc(c.n)}</b>`)}else{const lf=leaves.find(x=>x.r===route);if(lf){lf.path.forEach(k=>parts.push(esc(t('m.'+k))));parts.push(`<b>${esc(label(lf))}</b>`)}else parts.push(`<b>${esc(xTitle(route))}</b>`)}$('#crumb').innerHTML=parts.join(' › ')}
function render(){let r=(location.hash||'#/home').replace(/^#\/?/,'')||'home';if(r.startsWith('p/')?!BY[r.slice(2)]:!V[r])r='home';IT=setFor(r);if(st.sort==='alltime'&&r!=='arc'&&!arcOn())st.sort='score';const lf0=leaves.find(x=>x.r===r);const ch=r!==route;route=r;if(GAL)GAL.alive=false;
 if(!/^[py]\//.test(r))SS.set('from',r);if(ch||!render.done){openKeys=new Set(activePath());st.page=1;st.area='';if(!st.keep){st.model='';st.tool='';st.rec='';st.quick=''}st.keep=false;yS.pg=1;yS.th='';yS.sort='rank';yS.neu=false;if(/^yt\/t\//.test(r))yS.lg=yS.lg||'en';else if(r==='yt/new'||r==='yt/vid')yS.lg='';if(!/^(top\/all|arc|yt\/(top|hu))$/.test(r)&&st.q){st.q='';$('#q').value=''}}render.done=true;
 document.documentElement.lang=L;$('#view').innerHTML=r.startsWith('p/')?V.p(r.slice(2)):V[r]();if(arcOk(r)&&AR.length){const l=$('#view .lead');if(l)l.insertAdjacentHTML('afterend',arcSw())}drawNav();crumb();
 if(location.hostname.slice(-10)!=='.github.io')$$('a[href^="media/"]').forEach(a=>{a.href='https://fecoaiall.github.io/ai-wow-ia/'+a.getAttribute('href');a.target='_blank'});
 document.title=(r.startsWith('p/')?BY[r.slice(2)].title:(lf0?label(lf0):xTitle(r)))+' – AI wow IA';xAfter(r,ch);
 if(ch)window.scrollTo(0,0);if(r==='home'){heroBg();introInit()}if(r==='galaxy')galaxyInit();if(r==='stats'&&unlocked())statsLoad();
 if(ch){hitOnce('sec_'+(r.startsWith('p/')?'top':r.startsWith('y/')?'yt':r.split('/')[0]));if(r.startsWith('p/')){hit('det');hitOnce('v_'+r.slice(2))}}}
function chrome(){$('#q').placeholder=t('search');$('#tag').textContent=t('tag');$('#foot').textContent=t('foot')+' · v'+DATA.version+' · '+DATA.stamp;
 $$('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));$('#bth .tx').textContent=t('theme');$('#bmob').textContent=t('mob');$('#ham .tx').textContent=t('menu');$('#bpr').title=t('print')}
function narrow(){const f=LS.get('mob',false);document.documentElement.classList.toggle('mobf',f);document.documentElement.classList.toggle('nar',f||innerWidth<900);$('#bmob').setAttribute('aria-pressed',f)}
function setTheme(th){document.documentElement.dataset.theme=th;LS.set('theme',th)}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(b=q('[data-l]')){L=b.dataset.l;LS.set('lang',L);chrome();render();return}
 if(q('#bth')){const n=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(n);if(n==='light')hit('thl');return}
 if(q('#bmob')){LS.set('mob',!LS.get('mob',false));narrow();hit('mob');return}
 if(q('#ham')||q('#scrim')){document.documentElement.classList.toggle('menu');return}
 if(q('#bpr')){print();return}
 if(b=q('[data-fav]')){const id=b.dataset.fav;fav.has(id)?fav.delete(id):fav.add(id);LS.set('fav',[...fav]);toast(fav.has(id)?t('favadd'):t('favdel'));if(fav.has(id))hit('fav');render();return}
 if(b=q('[data-yt]')){hit('yt');hitOnce('v_'+b.dataset.yt);return}
 if(b=q('[data-embed]')){const id=b.dataset.embed;$('#player').innerHTML=`<iframe src="${ytHost()}/embed/${id}?autoplay=1&rel=0&start=${b.dataset.start||0}" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;hit('yt');return}
 if(b=q('[data-model]')){st.model=b.dataset.model;st.q='';$('#q').value='';st.page=1;if(inList()){e.preventDefault();render();window.scrollTo(0,0)}else st.keep=true;return}
 if(b=q('[data-tool]')||q('[data-rec]')){st.tool=b.dataset.tool||'';st.rec=b.dataset.rec||'';st.model='';st.q='';$('#q').value='';st.page=1;if(inList()){e.preventDefault();render();window.scrollTo(0,0)}else st.keep=true;return}
 if(q('#suball')){const d=$$('.sub details'),o=!d.every(x=>x.open);d.forEach(x=>x.open=o);return}
 if(q('#ftool')){st.tool='';render();return}if(q('#frec')){st.rec='';render();return}
 if(b=q('[data-jump]')){const el=document.getElementById(b.dataset.jump);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});return}
 if(b=q('[data-copy]')){const tx=document.getElementById(b.dataset.copy).textContent;(navigator.clipboard?navigator.clipboard.writeText(tx):Promise.reject()).then(()=>toast(t('d_copied'))).catch(()=>{const r=document.createRange();r.selectNodeContents(document.getElementById(b.dataset.copy));const s=getSelection();s.removeAllRanges();s.addRange(r)});hit('copy');return}
 if(b=q('[data-pg]')){st.page=+b.dataset.pg;render();window.scrollTo(0,0);return}
 if(q('#fq')){st.q='';$('#q').value='';render();return}
 if(q('#surp')){hit('surp');location.hash='#/p/'+IT[Math.floor(Math.random()*IT.length)].id;return}
 if(q('#share')){const u=route.startsWith('p/')?DATA.base+'p/'+route.slice(2)+'/':location.href;(navigator.clipboard?navigator.clipboard.writeText(u):Promise.reject()).then(()=>toast(t('copied'))).catch(()=>prompt('URL',u));return}
 if(q('#fcsv')||q('#allcsv')){csv(IT);return}if(q('#arccsv')){csv(ALL);return}if(q('#arcmore')){LS.set('arc',true);render();return}if(q('#favcsv')){csv(IT.filter(i=>fav.has(i.id)));return}
 if(q('#favclr')){fav.clear();LS.set('fav',[]);render();return}
 if(q('#stref')){statsLoad();return}if(q('#stib')){statsItems();return}
 if(q('#stout')){SZE=null;SS.set('pw','');render();return}
 if(b=q('[data-area]')){st.area=b.dataset.area;st.page=1;render();return}
 if(q('#zcsv')){const rows=[['rank','project','area','idea','why','guide','prompt','url']].concat(IT.filter(i=>SZE[i.id]).map(i=>{const z=SZE[i.id];return [i.rank,i.title,T[L].zarea[z.a],z.t[L],z.w[L],REC[z.r].T[L],REC[z.r].Q[L].replace('{x}',z.x[L]),yt(i.id)]}));const u=URL.createObjectURL(new Blob(['\ufeff'+rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(';')).join('\r\n')],{type:'text/csv'})),l=document.createElement('a');l.href=u;l.download='AI_wow_IA_SZE_muhely_'+today()+'.csv';l.click();return}
 if(q('#stcsv')){const rows=Object.entries(STD).filter(([k])=>k!=='items').map(([k,v])=>k+';'+v).concat((STD.items||[]).map(x=>'v_'+x.it.id+';'+x.v));const u=URL.createObjectURL(new Blob(['key;value\r\n'+rows.join('\r\n')],{type:'text/csv'})),l=document.createElement('a');l.href=u;l.download='AI_wow_IA_statisztika_'+today()+'.csv';l.click();return}});
document.addEventListener('change',e=>{if(e.target.id==='arcsw'){LS.set('arc',e.target.checked);st.page=1;hit('arcsw');const y=scrollY;render();scrollTo(0,y);return}if(e.target.id==='fsort'){st.sort=e.target.value;st.page=1;render()}if(e.target.id==='fmodel'){st.model=e.target.value;st.page=1;render()}if(e.target.id==='stown'){LS.set('own',e.target.checked)}});
document.addEventListener('submit',e=>{if(e.target.id==='pwf'){e.preventDefault();unlock($('#pw').value.trim()).then(render).catch(x=>{const m=$('#pwm');if(m)m.textContent=x==='nocrypto'?t('z_nocrypto'):t('st_bad')})}});
let qT;document.addEventListener('input',e=>{if(e.target.id==='q'){clearTimeout(qT);qT=setTimeout(()=>{st.q=e.target.value.trim();st.model='';st.tool='';st.rec='';st.page=1;if(route==='yt/top'||route==='yt/hu'){yS.pg=1;render()}else if(yHere())location.hash='#/yt/top';else if(!inList())location.hash='#/top/all';else{render();}},250)}});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();$('#q').focus()}if(e.key==='Escape')document.documentElement.classList.remove('menu')});
addEventListener('hashchange',render);addEventListener('resize',narrow);
setTheme(LS.get('theme','dark'));narrow();chrome();render();hitStart();
if(SS.get('pw'))unlock(SS.get('pw')).then(render).catch(()=>SS.set('pw',''));
