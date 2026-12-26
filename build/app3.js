/* ================= v1.3 – élményréteg: wow-pillanat, folyam, szerepek, kereső, eszköztár, promptműhely, utak, eszközoldalak, aréna, összehasonlító, előadás mód, galaxistúra, megosztókártya ================= */
const X=DATA.x,RX=X.rx,ROLES=X.roles,RK=Object.keys(ROLES),PATHS=X.paths,TG=X.tg,FREE=new Set(X.free),TGOF={};
Object.entries(TG).forEach(([g,v])=>v.t.forEach(k=>TGOF[k]=g));
const tx=(hu,en)=>L==='hu'?hu:en;
Object.assign(T.hu,{'m.g4':'Neked szól','m.flow':'Wow-folyam','m.show':'Előadás mód','m.roles':'Szerepek','m.role':'Szerepek','m.ask':'Mit szeretnél csinálni?','m.kit':'Saját eszköztáram','m.paths':'Tanulási utak','m.path':'Tanulási út','m.lab':'Promptműhely','m.tools':'Eszközoldalak','m.tool':'Eszközoldal','m.arena':'Modellaréna','m.cmp':'Összehasonlító',
 x_wow:'Wow-pillanat',x_wow0:'Ennél a videónál nincs fejezetjelölés, ezért az elejéről indul.',x_make:'Megcsinálom',x_dif:'Nehézség',x_nocode:'Kód nélkül',x_now:'Próbáld ki most',x_cost:['Ingyen is megy','Előfizetés kell','Előfizetés + díj'],x_tour:'Vezetett túra',x_tourstop:'Túra leállítása',x_con:'Csillagkép: közös eszköz',
 x_est:'A nehézség, az idő és a költség szerkesztői becslés az útmutató típusa alapján, nem mérés.',x_was:'Tavaly ehhez még kellett…',x_catch:'Mi a csapda?',x_why:'Miért ennyi pont?',x_quick:'Gyorsszűrő',x_sound:'A film narrált – kapcsold be a hangot.'});
Object.assign(T.en,{'m.g4':'For you','m.flow':'Wow feed','m.show':'Presentation mode','m.roles':'Roles','m.role':'Roles','m.ask':'What do you want to make?','m.kit':'My toolkit','m.paths':'Learning paths','m.path':'Learning path','m.lab':'Prompt workshop','m.tools':'Tool pages','m.tool':'Tool page','m.arena':'Model arena','m.cmp':'Compare',
 x_wow:'Wow moment',x_wow0:'This video has no chapter marks, so it starts from the beginning.',x_make:'I\'ll make it',x_dif:'Difficulty',x_nocode:'No code',x_now:'Try it now',x_cost:['Works for free','Subscription needed','Subscription + fees'],x_tour:'Guided tour',x_tourstop:'Stop tour',x_con:'Constellation: shared tool',
 x_est:'Difficulty, time and cost are editorial estimates based on the guide type, not measurements.',x_was:'Last year this still took…',x_catch:'What\'s the catch?',x_why:'Why this score?',x_quick:'Quick filter',x_sound:'The film is narrated – turn on the sound.'});
RK.forEach(k=>{T.hu['m.role/'+k]=ROLES[k].hu;T.en['m.role/'+k]=ROLES[k].en});
Object.keys(PATHS).forEach(k=>{T.hu['m.path/'+k]=PATHS[k].hu;T.en['m.path/'+k]=PATHS[k].en});
const DL={hu:['Könnyű','Közepes','Haladó'],en:['Easy','Medium','Advanced']};
const fmtMin=m=>'~'+(m<60?m+' '+tx('perc','min'):(m/60)+' '+tx('óra','h'));
const fmtTs=s=>(s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s%3600/60)).padStart(2,'0'):Math.floor(s/60))+':'+String(s%60).padStart(2,'0');
function xWow(it){const d=it.deep;if(d&&d.w!=null)return{sec:d.w,heat:1,l:fmtTs(d.w)+(d.wl?' · '+d.wl[L==='hu'?0:1]:'')};const s=it.how.subs;if(!s.length)return{sec:0,l:''};const c=s.find(x=>x.sec>=20)||s[0];return{sec:c.sec,l:c.ts+' · '+c.t}}
function xBadges(it,rid){const r=RX[rid||it.how.r];return `<div class="bdg"><span class="bd d${r.d}" title="${t('x_dif')}">${'●'.repeat(r.d)}${'○'.repeat(3-r.d)} ${DL[L][r.d-1]}</span><span class="bd">${fmtMin(r.min)}</span><span class="bd c${r.cost}">${T[L].x_cost[r.cost]}</span>${r.code?'':`<span class="bd">${t('x_nocode')}</span>`}${r.now?`<span class="bd now">${t('x_now')}</span>`:''}</div>`}
const XQ={fast:i=>RX[i.how.r].min<=30,free:i=>RX[i.how.r].cost===0,nocode:i=>!RX[i.how.r].code,now:i=>!!RX[i.how.r].now,easy:i=>RX[i.how.r].d===1};
const XQL=()=>({fast:tx('30 perc alatt','Under 30 min'),free:tx('Ingyen is megy','Works for free'),nocode:t('x_nocode'),now:t('x_now'),easy:tx('Könnyű','Easy')});
function xQuickChips(){const l=XQL();return `<div class="qk"><span class="note">${t('x_quick')}:</span>${Object.keys(XQ).map(k=>`<button class="chip ${st.quick===k?'on':''}" data-quick="${k}">${l[k]} · ${IT.filter(XQ[k]).length}</button>`).join('')}</div>`}
const thumb=(it,q)=>`<img loading="lazy" src="https://i.ytimg.com/vi/${it.id}/${q||'mqdefault'}.jpg" alt="" onerror="this.onerror=null;this.src=BYPH('${it.id}')">`;
const xTitle=r=>r.startsWith('tool/')?TOOL[r.slice(5)].n:r;
const best=rid=>IT.find(i=>i.how.r===rid)||IT.find(i=>i.how.subs.some(s=>s.r===rid));
const nrm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const toolLink=k=>`<a href="#/tool/${k}">${esc(TOOL[k].n)}</a>`;
const mrow=it=>`<a class="mrow" href="#/p/${it.id}"><span class="mth">${thumb(it)}</span><span><b>#${it.rank} · ${esc(it.title)}</b><span class="note">${esc(it.ch)} · ${it.total} ${t('pts')} · ${fmtV(it.views)} ${t('views')}</span></span></a>`;

/* ---------- lejátszó (wow-pillanat) ---------- */
function xPlay(id,sec){let lb=$('#lb');if(!lb){lb=document.body.appendChild(document.createElement('div'));lb.id='lb'}const it=BY[id],w=xWow(it);if(sec==null)sec=w.sec;
 lb.innerHTML=`<div class="lbi"><div class="lbh"><b>#${it.rank} · ${esc(it.title)}</b><button class="btn sm" id="lbx" aria-label="✕">✕</button></div><div class="lbv"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&start=${sec}" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>
 <div class="lbf"><span class="note">${w.heat?tx('A nézők ezt a részt nézték vissza a legtöbbször','The most replayed part of the video')+': '+esc(w.l):sec&&w.l?t('x_wow')+': '+esc(w.l):t('x_wow0')}</span><span class="row"><a class="btn sm" href="#/p/${id}">${t('details')}</a><a class="btn sm" href="${yt(id)}${sec?'&t='+sec+'s':''}" target="_blank" rel="noopener" data-yt="${id}">YouTube</a><button class="btn sm pri" data-lab="${id}">${t('x_make')}</button></span></div></div>`;
 lb.className='on';hit('play');hitOnce('v_'+id)}
function xClose(){const lb=$('#lb');if(lb){lb.className='';lb.innerHTML=''}}

/* ---------- pontindoklás ---------- */
const RWH={hu:[['már az első másodpercekben megfog','a tartalom erősebb, mint a kép'],['olyat mutat, amit korábban nem láttunk','ismert képességet visz tovább'],['komoly mérnöki munka áll mögötte','a felszínt mutatja, a részletek kevésbé látszanak'],['jól megismételhető, és átvihető saját munkára','inkább inspiráció, mint recept']],
 en:[['grabs you in the first seconds','the content is stronger than the visuals'],['shows something we had not seen before','extends a known capability'],['serious engineering sits behind it','shows the surface, with fewer details'],['easy to repeat and to carry into your own work','more inspiration than recipe']]};
function reasons(it){return `<ul class="lst">${it.s.map((v,i)=>`<li><b style="color:${CCOL[i]}">${T[L].cr[i]} ${v}/${CMAX[i]}</b> – ${i<4?RWH[L][i][v/CMAX[i]>=.75?0:1]:tx(fmtN(it.views)+' megtekintés alapján számolva','computed from '+fmtN(it.views)+' views')}.</li>`).join('')}</ul>`}

/* ---------- részletoldal és kezdőlap bővítése ---------- */
const _p=V.p;V.p=id=>{const it=BY[id];let h=_p(id);if(!it)return h;const r=RX[it.how.r],w=xWow(it);
 const blk=`<div class="card sec xsum" id="s-sum"><div class="row" style="justify-content:space-between"><h2>${tx('Röviden: megéri belevágni?','In short: is it worth trying?')}</h2><span class="row"><button class="btn sm am" data-play="${id}">▶ ${t('x_wow')}${w.sec?' '+w.l.split(' · ')[0]:''}</button><button class="btn sm pri" data-lab="${id}">¶ ${t('m.lab')}</button><button class="btn sm" data-cmp="${id}">⇄ ${t('m.cmp')}</button><button class="btn sm" data-card="${id}">▣ ${tx('Megosztókártya','Share card')}</button></span></div>${xBadges(it)}
 <div class="grid g2" style="margin-top:12px"><div>${w.heat?`<h3>${tx('Legtöbbször visszanézett pillanat','Most replayed moment')}</h3><p><button class="chip on" data-play="${id}">▶ ${esc(w.l)}</button></p>`:''}<h3>${t('x_was')}</h3><p>${esc(r.was[L])}</p><h3>${t('x_catch')}</h3>${it.deep&&it.deep.c?`<p><b>${tx('A videóból','From the video')}:</b> ${esc(it.deep.c[L==='hu'?0:1])}</p>`:''}<p>${it.deep&&it.deep.c?`<b>${tx('Általában','In general')}:</b> `:''}${esc(r.catch[L])}</p>${it.deep&&it.deep.f?`<h3>${tx('Elhangzott a videóban','Said in the video')}</h3><p>${esc(it.deep.f[L==='hu'?0:1])}</p>`:''}</div><div><h3>${t('x_why')}</h3>${reasons(it)}</div></div><p class="note">${t('x_est')}${it.deep?' '+tx('A visszanézési csúcs a YouTube „legtöbbször visszanézett” adata; a videóból vett megállapítások az automatikus felirat kulcsrészleteire épülnek.','The replay peak is YouTube\'s “most replayed” data; findings from the video rest on key passages of the automatic captions.'):''}</p></div>`;
 h=h.replace('<div class="card sec" id="s-views">',blk+'<div class="card sec" id="s-views">');
 h=h.replace(/<td>(<a href="[^"]*" target="_blank" rel="noopener"><b>[^<]*<\/b><\/a>|<b>[^<]*<\/b>)<br><a class="note" href="#\/top\/all" data-tool="([^"]+)">/g,(m,a,k)=>`<td>${a}<br><a class="note" href="#/tool/${k}">${tx('eszközoldal','tool page')} →</a> · <a class="note" href="#/top/all" data-tool="${k}">`);
 return h};
const _home=V.home;V.home=()=>{let h=_home();const role=LS.get('role',''),now=IT.filter(i=>RX[i.how.r].now&&RX[i.how.r].d===1).slice(0,4);
 const blk=`<div class="card story"><div class="lbl">${tx('A két hét története','The story of these two weeks')}</div><ol class="lst">${X.story[L].map(s=>`<li>${esc(s)}</li>`).join('')}</ol><div class="row"><a class="btn am" href="#/flow">▸ ${t('m.flow')}</a><a class="btn" href="#/show">▭ ${t('m.show')}</a><a class="btn" href="#/ask">? ${t('m.ask')}</a></div></div>
 <h2 style="margin:22px 0 10px">${tx('Ki vagy? Megmutatjuk a tíz legfontosabbat.','Who are you? We show your ten most relevant.')}</h2><div class="grid g3 roles">${RK.map(k=>`<a class="card rolec ${role===k?'on':''}" href="#/role/${k}"><span class="ri">${ROLES[k].ico}</span><span><b>${esc(ROLES[k][L])}</b><span class="note">${esc(ROLES[k][L==='hu'?'dhu':'den'])}</span></span></a>`).join('')}</div>
 <h2 style="margin:22px 0 10px">${tx('Ma este kipróbálható','You can try these tonight')}</h2><div class="grid g2">${now.map(mrow).join('')}</div><p class="note" style="margin-top:8px"><a href="#/top/all" data-quick="now">${tx('Mind, ami azonnal kipróbálható','Everything you can try right away')} →</a> · <a href="#/paths">${t('m.paths')} →</a></p>`;
 h=h.replace('<div class="grid g5">',blk+'<div class="grid g5" style="margin-top:18px">');
 if(X.narr)h=h.replace('<div class="bar"></div>','<div class="bar"></div><div class="snd">♪ '+t('x_sound')+'</div>');return h};

/* ---------- Wow-folyam ---------- */
V.flow=()=>{const role=LS.get('role',''),mine=st.flowMine&&role,a=mine?IT.slice().sort((x,y)=>roleScore(y,role)-roleScore(x,role)||x.rank-y.rank):IT;
 return `<section class="flowp"><div class="row" style="justify-content:space-between;margin-bottom:8px"><div><div class="lbl">${t('m.g1')}</div><h1>${t('m.flow')}</h1></div>${role?`<button class="chip ${mine?'on':''}" id="flmine">${tx('Nekem','For me')}: ${esc(ROLES[role][L])}</button>`:`<a class="chip" href="#/home">${tx('Válassz szerepet a kezdőlapon','Pick a role on the home page')}</a>`}</div>
 <div class="fl" id="fl">${a.map((it,n)=>{const r=RX[it.how.r];return `<article class="fc"><div class="fth">${thumb(it,'hqdefault')}<button class="pb" data-play="${it.id}" aria-label="${t('x_wow')}"><span class="pbi">▶</span></button><span class="rk">#${it.rank}</span><span class="tier t${it.tier}">${it.tier}</span><span class="fn">${n+1} / ${a.length}</span></div>
 <div class="fb"><div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ring(it,58)}<div style="min-width:0"><h2>${esc(it.title)}</h2><div class="note">${esc(it.ch)} · ${fmtD(it.date)} · ${fmtV(it.views)} ${t('views')}</div></div></div>
 <p>${esc(it[L])}</p>${xBadges(it)}${it.deep&&it.deep.c?`<p class="was" style="border-left-color:var(--am)"><b>${t('x_catch')}</b> ${esc(it.deep.c[L==='hu'?0:1])}</p>`:''}<p class="was"><b>${t('x_was')}</b> ${esc(r.was[L])}</p>
 <div class="row"><button class="btn am" data-play="${it.id}">▶ ${t('x_wow')}</button><button class="btn pri" data-lab="${it.id}">${t('x_make')}</button><a class="btn" href="#/p/${it.id}">${t('details')}</a><button class="fav ${fav.has(it.id)?'on':''}" data-fav="${it.id}" aria-label="☆">${fav.has(it.id)?'★':'☆'}</button></div></div></article>`}).join('')}</div></section>`};

/* ---------- szerepek ---------- */
function roleScore(it,k){return it.total+5*RX[it.how.r].ro[RK.indexOf(k)]+(ROLES[k].cats.includes(it.cat)?4:0)}
const roleTop=(k,n)=>IT.slice().sort((a,b)=>roleScore(b,k)-roleScore(a,k)||a.rank-b.rank).slice(0,n||10);
RK.forEach(k=>V['role/'+k]=()=>{const R=ROLES[k],a=roleTop(k),mine=LS.get('role','')===k;
 return `<section><div class="lbl">${t('m.g4')} · ${t('m.roles')}</div><h1>${R.ico} ${esc(R[L])}</h1><p class="lead">${esc(R[L==='hu'?'dhu':'den'])}</p>
 <div class="qk">${RK.map(x=>`<a class="chip ${x===k?'on':''}" href="#/role/${x}">${esc(ROLES[x][L])}</a>`).join('')}<button class="btn sm ${mine?'':'pri'}" data-role="${mine?'':k}">${mine?tx('✓ Ez a szerepem (törlés)','✓ This is my role (clear)'):tx('Ez legyen a szerepem','Make this my role')}</button></div>
 <p class="note">${tx('A sorrend a pontszámból, az útmutató-típus szerephez illő súlyából és a témából áll össze. A súlyok szerkesztői becslések.','The order combines the score, the role weight of the guide type and the theme. Weights are editorial estimates.')}</p>
 <div class="items">${a.map(card).join('')}</div>${pn('role/'+k)}</section>`});

/* ---------- „Mit szeretnél csinálni?” ---------- */
function askRes(q){const tk=nrm(q).split(/[^a-z0-9+]+/).filter(w=>w.length>2).map(w=>w.length>5?w.slice(0,Math.max(4,w.length-3)):w);if(!tk.length)return `<p class="note">${tx('Írd be néhány szóval, mit szeretnél elkészíteni.','Type in a few words what you want to make.')}</p>`;
 const sc=txt=>{const n=nrm(txt);return tk.reduce((a,w)=>a+(n.includes(w)?1:0),0)};
 const rs=Object.keys(REC).map(k=>({k,s:sc(RX[k].kw.hu+' '+RX[k].kw.en+' '+REC[k].T.hu+' '+REC[k].T.en)*2+sc(REC[k].Q.hu.slice(0,200))})).filter(x=>x.s).sort((a,b)=>b.s-a.s).slice(0,3);
 const is=IT.map(i=>({i,s:sc(i.title+' '+i.hu+' '+i.en+' '+i.how.m.hu+' '+i.how.m.en+' '+i.tools.map(k=>TOOL[k].n).join(' ')+' '+i.how.subs.map(s=>s.t).join(' '))})).filter(x=>x.s).sort((a,b)=>b.s-a.s||a.i.rank-b.i.rank).slice(0,6);
 if(!rs.length&&!is.length)return `<p class="card">${tx('Erre nem találtunk útmutatót. Próbáld más szavakkal, vagy nézd meg a tizenkilenc útmutató-típust.','No guide matched. Try other words, or browse the nineteen guide types.')} <a href="#/how">${t('m.how')} →</a></p>`;
 return (rs.length?`<h2 style="margin:6px 0 10px">${tx('Így csináld meg','How to do it')}</h2><div class="grid g3">${rs.map(({k})=>{const b=best(k);return `<div class="card"><h3>${esc(REC[k].T[L])}</h3>${xBadges(null,k)}<p class="note">${esc(RX[k].catch[L])}</p><div class="row">${b?`<button class="btn sm pri" data-lab="${b.id}">¶ ${t('m.lab')}</button>`:''}<a class="btn sm" href="#/top/all" data-rec="${k}">${IT.filter(i=>i.how.r===k).length} ${t('h_n')}</a></div></div>`}).join('')}</div>`:'')+(is.length?`<h2 style="margin:18px 0 10px">${tx('Projektek, amelyekből ellesheted','Projects to learn it from')}</h2><div class="grid g2">${is.map(x=>mrow(x.i)).join('')}</div>`:'')}
V.ask=()=>`<section><div class="lbl">${t('m.g4')}</div><h1>${t('m.ask')}</h1><p class="lead">${tx('Nem címre, hanem szándékra keres: megmutatja a hozzá illő útmutatót és a projekteket, amelyekből ellesheted.','Searches by intent, not title: it shows the matching guide and the projects to learn it from.')}</p>
 <input id="askq" type="search" class="big" value="${esc(st.ask||'')}" placeholder="${tx('például: videó a tanszékről','e.g. a video about my department')}" aria-label="${t('m.ask')}">
 <div class="qk">${(L==='hu'?['videó a tanszékről','kérdésbank a tárgyamhoz','alkatrész 3D nyomtatáshoz','érzékeny adat saját gépen','rutinmunka automatizálása','játék a hallgatóknak']:['a video about my department','quiz bank for my course','a part for 3D printing','sensitive data on my own machine','automate routine work','a game for students']).map(e=>`<button class="chip" data-ask="${esc(e)}">${esc(e)}</button>`).join('')}</div>
 <div id="askres" style="margin-top:14px">${askRes(st.ask||'')}</div>${pn('ask')}</section>`;

/* ---------- saját eszköztáram ---------- */
V.kit=()=>{const kit=new Set(LS.get('kit',[])),used=k=>IT.filter(i=>i.tools.includes(k)).length,a=IT.filter(i=>i.tools.length),full=a.filter(i=>i.tools.every(k=>kit.has(k))),one=a.filter(i=>i.tools.filter(k=>!kit.has(k)).length===1);
 return `<section><div class="lbl">${t('m.g4')}</div><h1>${t('m.kit')}</h1><p class="lead">${tx('Jelöld be, mid van. Megmutatjuk, melyik projektet tudod megcsinálni most, és melyikhez hiányzik egyetlen eszköz. A választás ebben a böngészőben marad.','Tick what you have. We show which projects you can do now and which miss a single tool. Your choice stays in this browser.')}</p>
 <div class="grid g2">${Object.entries(TG).map(([g,v])=>`<div class="card"><h3>${esc(v[L])}</h3><div class="kitg">${v.t.filter(k=>TOOL[k]&&used(k)).map(k=>`<label class="kt"><input type="checkbox" data-kit="${k}" ${kit.has(k)?'checked':''}> <span>${esc(TOOL[k].n)}${FREE.has(k)?` <i>${tx('ingyenes','free')}</i>`:''}</span></label>`).join('')}</div></div>`).join('')}</div>
 <div class="row" style="margin:14px 0"><button class="btn sm" id="kitfree">${tx('Minden ingyenes bejelölése','Tick everything free')}</button><button class="btn sm" id="kitclr">${t('clear')}</button><span class="note">${kit.size} ${tx('eszköz kijelölve','tools selected')}</span></div>
 <h2 style="margin:10px 0">${tx('Mindened megvan hozzá','You have everything for')} (${full.length})</h2>${full.length?`<div class="grid g2">${full.slice(0,10).map(mrow).join('')}</div>`:`<p class="card note">${tx('Jelölj be néhány eszközt.','Tick a few tools.')}</p>`}
 <h2 style="margin:18px 0 10px">${tx('Egyetlen eszköz hiányzik','Just one tool is missing')} (${one.length})</h2><div class="grid g2">${one.slice(0,10).map(i=>{const m=i.tools.find(k=>!kit.has(k));return `<div>${mrow(i)}<div class="note" style="margin:4px 0 0 4px">${tx('Hiányzik','Missing')}: ${toolLink(m)}</div></div>`}).join('')}</div>${pn('kit')}</section>`};

/* ---------- promptműhely ---------- */
function labPrompt(){const it=BY[st.labid]||IT[0],g=id=>($('#'+id)||{}).value||'',x=g('labx').trim()||it.how.x[L];let p=REC[it.how.r].Q[L].replace('{x}',x);
 const add=[];if(g('labst').trim())add.push(tx('Stílus és hangnem: ','Style and tone: ')+g('labst').trim());if(g('labau').trim())add.push(tx('Célközönség: ','Audience: ')+g('labau').trim());if(g('labex').trim())add.push(g('labex').trim());
 const ol=g('labol');if(ol)add.push(ol==='hu'?(L==='hu'?'Magyarul válaszolj.':'Answer in Hungarian.'):(L==='hu'?'Angolul válaszolj.':'Answer in English.'));return p+(add.length?'\n\n'+add.join('\n'):'')}
V.lab=()=>{const it=BY[st.labid]||IT[0];st.labid=it.id;const rc=REC[it.how.r];
 return `<section><div class="lbl">${t('m.g2')}</div><h1>${t('m.lab')}</h1><p class="lead">${tx('Válassz projektet, írd át a saját témádra, és vidd egy koppintással a kedvenc asszisztensedbe.','Pick a project, adapt it to your own topic, and take it to your favourite assistant in one tap.')}</p>
 <div class="grid g2"><div class="card"><label class="fld">${tx('Projekt','Project')}<select id="labsel">${IT.map(i=>`<option value="${i.id}" ${i.id===it.id?'selected':''}>#${i.rank} ${esc(i.title.slice(0,70))}</option>`).join('')}</select></label>
 <div class="note" style="margin:6px 0 10px">${tx('Útmutató','Guide')}: <b>${esc(rc.T[L])}</b></div>${xBadges(it)}
 <label class="fld">${tx('Mit készítsen? (a te témád)','What should it make? (your topic)')}<textarea id="labx" rows="3" data-lab-in>${esc(it.how.x[L])}</textarea></label>
 <label class="fld">${tx('Stílus és hangnem','Style and tone')}<input id="labst" data-lab-in placeholder="${tx('például: letisztult, egyetemi arculat','e.g. clean, university branding')}"></label>
 <label class="fld">${tx('Célközönség','Audience')}<input id="labau" data-lab-in placeholder="${tx('például: felvételizők és szüleik','e.g. applicants and their parents')}"></label>
 <label class="fld">${tx('Egyéb megkötés','Other constraints')}<input id="labex" data-lab-in placeholder="${tx('például: legfeljebb 60 másodperc','e.g. at most 60 seconds')}"></label>
 <label class="fld">${tx('A válasz nyelve','Answer language')}<select id="labol" data-lab-in><option value="">${tx('nem kötöm meg','not fixed')}</option><option value="hu">magyar</option><option value="en">English</option></select></label></div>
 <div class="card"><h3>${tx('A kész prompt','The finished prompt')}</h3><pre class="prompt" id="labout" style="margin-top:10px">${esc(REC[it.how.r].Q[L].replace('{x}',it.how.x[L]))}</pre>
 <div class="row" style="margin-top:10px"><button class="btn pri" data-copy="labout">⧉ ${t('d_copy')}</button><button class="btn" data-open="claude">Claude</button><button class="btn" data-open="chatgpt">ChatGPT</button><button class="btn" data-open="gemini">Gemini</button></div>
 <p class="note">${tx('A Claude és a ChatGPT gomb előre kitöltve nyitja meg a beszélgetést; a Gemini gomb a vágólapra másolja a promptot, és megnyitja a Geminit. A mintaprompt a miénk, nem a videó készítőjéé.','The Claude and ChatGPT buttons open a pre-filled chat; the Gemini button copies the prompt and opens Gemini. The sample prompt is ours, not the video creator\'s.')}</p>
 <h3 style="margin-top:12px">${t('x_catch')}</h3><p class="note">${esc(RX[it.how.r].catch[L])}</p><div class="row"><a class="btn sm" href="#/p/${it.id}">${t('details')}</a><button class="btn sm am" data-play="${it.id}">▶ ${t('x_wow')}</button></div></div></div>${pn('lab')}</section>`};

/* ---------- tanulási utak ---------- */
const pdone=()=>LS.get('paths',{});
V.paths=()=>{const d=pdone();return `<section><div class="lbl">${t('m.g4')}</div><h1>${t('m.paths')}</h1><p class="lead">${tx('Öt lépésből álló sorozatok a könnyűtől a nehézig. Minden lépéshez útmutató, mintaprompt és egy projekt tartozik, amelyből ellesheted.','Five-step series from easy to hard. Each step has a guide, a sample prompt and a project to learn from.')}</p>
 <div class="grid g3">${Object.entries(PATHS).map(([k,p])=>{const n=(d[k]||[]).filter(Boolean).length;return `<a class="card pathc" href="#/path/${k}"><h3>${esc(p[L])}</h3><p class="note">${esc(p[L==='hu'?'dhu':'den'])}</p><div class="steps">${p.steps.map((s,i)=>`<i class="${(d[k]||[])[i]?'on':''}">${i+1}</i>`).join('')}</div><span class="note">${n} / ${p.steps.length} ${tx('kész','done')} · ${fmtMin(p.steps.reduce((a,s)=>a+RX[s].min,0))}</span></a>`}).join('')}</div>${pn('paths')}</section>`};
Object.keys(PATHS).forEach(k=>V['path/'+k]=()=>{const p=PATHS[k],d=pdone()[k]||[];
 return `<section><div class="lbl">${t('m.paths')}</div><h1>${esc(p[L])}</h1><p class="lead">${esc(p[L==='hu'?'dhu':'den'])}</p>
 ${p.steps.map((s,i)=>{const b=best(s);return `<div class="card step ${d[i]?'done':''}"><div class="sn">${i+1}</div><div style="min-width:0"><h3>${esc(REC[s].T[L])}</h3>${xBadges(null,s)}<p class="note">${esc(RX[s].catch[L])}</p>${b?mrow(b):''}
 <div class="row" style="margin-top:8px">${b?`<button class="btn sm pri" data-lab="${b.id}">¶ ${t('m.lab')}</button><button class="btn sm am" data-play="${b.id}">▶ ${t('x_wow')}</button>`:''}<a class="btn sm" href="#/top/all" data-rec="${s}">${tx('Minden ilyen projekt','All such projects')}</a><label class="kt"><input type="checkbox" data-pstep="${k}:${i}" ${d[i]?'checked':''}> <span>${tx('Megcsináltam','Done')}</span></label></div></div></div>`}).join('')}${pn('path/'+k)}</section>`});

/* ---------- eszközoldalak ---------- */
V.tools=()=>`<section><div class="lbl">${t('m.g2')}</div><h1>${t('m.tools')}</h1><p class="lead">${tx('Minden eszközhöz: mire való, kik használják a százból, és mi az alternatívája.','For each tool: what it is for, who among the hundred uses it, and what the alternatives are.')}</p>
 <div class="grid g2">${Object.entries(TG).map(([g,v])=>`<div class="card"><h3>${esc(v[L])}</h3><div class="tgl">${v.t.filter(k=>TOOL[k]).map(k=>`<a class="chip" href="#/tool/${k}">${esc(TOOL[k].n)} · ${IT.filter(i=>i.tools.includes(k)).length}</a>`).join('')}</div></div>`).join('')}</div>${pn('tools')}</section>`;
Object.keys(TOOL).forEach(k=>V['tool/'+k]=()=>{const T0=TOOL[k],g=TGOF[k],a=IT.filter(i=>i.tools.includes(k)),alt=g?TG[g].t.filter(x=>x!==k&&TOOL[x]):[],rc={};a.forEach(i=>rc[i.how.r]=(rc[i.how.r]||0)+1);
 return `<section><div class="lbl"><a href="#/tools">${t('m.tools')}</a>${g?' · '+esc(TG[g][L]):''}</div><h1 style="text-transform:none">${esc(T0.n)}</h1><p class="lead">${esc(T0[L])}</p>
 <div class="row" style="margin:10px 0 14px">${T0.u?`<a class="btn pri" href="${T0.u}" target="_blank" rel="noopener">${tx('Hivatalos oldal','Official site')} ↗</a>`:''}<span class="bd ${FREE.has(k)?'c0':'c1'}">${FREE.has(k)?tx('Ingyenes vagy nyílt','Free or open'):tx('Előfizetés vagy kredit – az aktuális árat a hivatalos oldalon nézd meg','Subscription or credits – check the current price on the official site')}</span></div>
 <div class="grid g2"><div class="card"><h3>${tx('Mire használják a százban?','What is it used for in the hundred?')}</h3><br>${bars(Object.entries(rc).sort((x,y)=>y[1]-x[1]).map(([r,n])=>({l:REC[r].T[L],v:n})))}</div>
 <div class="card"><h3>${tx('Alternatívák ugyanebben a csoportban','Alternatives in the same group')}</h3><div class="tgl" style="margin-top:10px">${alt.length?alt.map(x=>`<a class="chip" href="#/tool/${x}">${esc(TOOL[x].n)} · ${IT.filter(i=>i.tools.includes(x)).length}</a>`).join(''):'–'}</div><p class="note" style="margin-top:10px">${tx('A csoportosítás tájékoztató: az eszközök nem mindig válthatók ki egymással.','The grouping is indicative: the tools are not always interchangeable.')}</p></div></div>
 <h2 style="margin:20px 0 10px">${a.length} ${t('h_n')}</h2><div class="items">${a.slice(0,6).map(card).join('')}</div>${a.length>6?`<p style="margin-top:10px"><a class="btn" href="#/top/all" data-tool="${k}">${tx('Mind a','All')} ${a.length} →</a></p>`:''}</section>`});

/* ---------- modellaréna ---------- */
V.arena=()=>{const rows=Object.keys(MOD).map(m=>{const a=IT.filter(i=>i.models.includes(m));return {m,a,avg:a.reduce((s,i)=>s+i.total,0)/(a.length||1),w:a.reduce((s,i)=>s+Math.max(0,i.total-70),0),v:a.reduce((s,i)=>s+i.views,0)}}).filter(r=>r.a.length).sort((x,y)=>y.w-x.w);
 const duel=Object.keys(REC).map(r=>{const g={};IT.filter(i=>i.how.r===r).forEach(i=>i.models.forEach(m=>(g[m]=g[m]||[]).push(i)));return {r,g:Object.entries(g).sort((x,y)=>x[1][0].rank-y[1][0].rank)}}).filter(x=>x.g.length>1);
 return `<section><div class="lbl">${t('m.g2')}</div><h1>${t('m.arena')}</h1><p class="lead">${tx('Melyik modell hozta a legtöbb wow-t ebben a két hétben, és ki hogyan szerepelt ugyanabban a feladattípusban.','Which model produced the most wow in these two weeks, and how each did on the same kind of task.')}</p>
 <div class="grid g2"><div class="card"><h3>${tx('Wow-index (a 70 pont feletti rész összege)','Wow index (sum of points above 70)')}</h3><br>${bars(rows.slice(0,10).map(r=>({l:MOD[r.m].n,v:r.w,t:r.w+' · '+r.a.length+' '+t('k1')})))}</div>
 <div class="card"><h3>${tx('Átlagpontszám (legalább 2 projekt)','Average score (at least 2 projects)')}</h3><br>${bars(rows.filter(r=>r.a.length>1).sort((x,y)=>y.avg-x.avg).slice(0,10).map(r=>({l:MOD[r.m].n,v:r.avg,t:r.avg.toFixed(1)})),100)}</div></div>
 <div class="card" style="margin-top:14px"><h3>${tx('A modellek legjobb projektjei','Each model\'s best project')}</h3><div class="tw"><table><tr><th>${t('models')}</th><th>${t('k1')}</th><th>S</th><th>${t('s_views')}</th><th>${tx('Legjobb','Best')}</th></tr>${rows.map(r=>`<tr><td><b>${esc(MOD[r.m].n)}</b><br><span class="note">${esc(MOD[r.m].o)}</span></td><td>${r.a.length}</td><td>${r.a.filter(i=>i.tier==='S').length}</td><td>${fmtV(r.v)}</td><td><a href="#/p/${r.a[0].id}">#${r.a[0].rank} ${esc(r.a[0].title.slice(0,48))}</a></td></tr>`).join('')}</table></div></div>
 <h2 style="margin:20px 0 10px">${tx('Ugyanaz a feladattípus, más modell','Same kind of task, different model')}</h2><div class="grid g2">${duel.map(({r,g})=>`<div class="card"><h3>${esc(REC[r].T[L])}</h3><div class="tw"><table>${g.slice(0,5).map(([m,a])=>`<tr><td><b>${esc(MOD[m].n)}</b></td><td>${(a.reduce((s,i)=>s+i.total,0)/a.length).toFixed(1)} ${t('pts')} · ${a.length}</td><td><a href="#/p/${a[0].id}">#${a[0].rank}</a></td></tr>`).join('')}</table></div></div>`).join('')}</div>
 <p class="note" style="margin-top:12px">${tx('Ez nem kontrollált mérés: a projektek különböző alkotóktól, különböző feladatokkal készültek, a pontszám szerkesztői. Tájékozódásra jó, modellválasztáshoz a saját feladatodon mérj.','This is not a controlled measurement: the projects come from different creators with different tasks, and scores are editorial. Good for orientation; to choose a model, measure on your own task.')}</p>${pn('arena')}</section>`};

/* ---------- összehasonlító ---------- */
V.cmp=()=>{const a=BY[st.ca]||IT[0],b=BY[st.cb]||IT[1],sel=(id,cur)=>`<select id="${id}">${IT.map(i=>`<option value="${i.id}" ${i.id===cur.id?'selected':''}>#${i.rank} ${esc(i.title.slice(0,60))}</option>`).join('')}</select>`;
 const row=(l,f)=>`<tr><th>${l}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`,win=(x,y)=>x>y?' class="win"':'';
 return `<section><div class="lbl">${t('m.g2')}</div><h1>${t('m.cmp')}</h1><p class="lead">${tx('Két projekt egymás mellett: pontok, nézettség, eszközök, nehézség, csapdák.','Two projects side by side: scores, views, tools, difficulty, catches.')}</p>
 <div class="grid g2" style="margin-bottom:12px">${sel('cmpa',a)}${sel('cmpb',b)}</div>
 <div class="tw"><table class="cmp"><tr><th></th><td><a href="#/p/${a.id}"><span class="mth">${thumb(a)}</span><b>${esc(a.title)}</b></a></td><td><a href="#/p/${b.id}"><span class="mth">${thumb(b)}</span><b>${esc(b.title)}</b></a></td></tr>
 <tr><th>${t('s_score')}</th><td${win(a.total,b.total)}>${a.total} · #${a.rank} · ${a.tier}</td><td${win(b.total,a.total)}>${b.total} · #${b.rank} · ${b.tier}</td></tr>
 ${T[L].cr.map((c,i)=>`<tr><th>${c}</th><td${win(a.s[i],b.s[i])}>${a.s[i]} / ${CMAX[i]}</td><td${win(b.s[i],a.s[i])}>${b.s[i]} / ${CMAX[i]}</td></tr>`).join('')}
 <tr><th>${t('s_views')}</th><td${win(a.views,b.views)}>${fmtN(a.views)}</td><td${win(b.views,a.views)}>${fmtN(b.views)}</td></tr><tr><th>${t('s_vpd')}</th><td${win(a.vpd,b.vpd)}>${fmtN(a.vpd)}</td><td${win(b.vpd,a.vpd)}>${fmtN(b.vpd)}</td></tr>
 ${row(t('chan'),i=>esc(i.ch)+' · '+fmtD(i.date)+' · '+i.len)}${row(t('cat'),i=>esc(catName(i.cat)))}${row(t('models'),i=>i.models.map(m=>esc(MOD[m].n)).join(', ')||'–')}${row(t('toolsl'),i=>i.tools.map(toolLink).join(', ')||'–')}
 ${row(t('byrec'),i=>esc(REC[i.how.r].T[L]))}${row(t('x_dif'),i=>xBadges(i))}${row(t('x_catch'),i=>esc(RX[i.how.r].catch[L]))}
 ${row('',i=>`<span class="row"><button class="btn sm am" data-play="${i.id}">▶ ${t('x_wow')}</button><button class="btn sm pri" data-lab="${i.id}">${t('x_make')}</button></span>`)}</table></div>${pn('cmp')}</section>`};

/* ---------- előadás mód ---------- */
V.show=()=>`<section><div class="lbl">${t('m.g1')}</div><h1>${t('m.show')}</h1><p class="lead">${tx('Teljes képernyős, magától lapozó bemutató a csúcsprojektekből: előadásra, nyílt napra, kivetítőre. A sarokban QR-kód vezet a portálra.','A full-screen, self-advancing show of the top projects: for talks, open days and big screens. A QR code in the corner leads to the portal.')}</p>
 <div class="card"><div class="row"><label class="fld" style="margin:0">${tx('Hány projekt','How many')}<select id="shn"><option>5</option><option selected>10</option><option>20</option></select></label><label class="fld" style="margin:0">${tx('Másodperc diánként','Seconds per slide')}<select id="shs"><option>6</option><option selected>10</option><option>15</option></select></label><label class="fld" style="margin:0">${tx('Mit mutasson','What to show')}<select id="shw"><option value="top">Top</option>${TIERS.slice(0,1).map(x=>`<option value="S">${T[L].tier[x]}</option>`).join('')}${RK.map(k=>`<option value="r:${k}">${esc(ROLES[k][L])}</option>`).join('')}<option value="fav">${t('m.fav')}</option></select></label><button class="btn am" id="shgo">▶ ${tx('Indítás','Start')}</button></div>
 <p class="note" style="margin-top:10px">${tx('Billentyűk: ← → lapozás, szóköz: megállítás, Esc: kilépés. Érintőképernyőn a kép bal és jobb fele lapoz.','Keys: ← → to move, space to pause, Esc to exit. On touch screens the left and right halves of the screen move.')}</p></div>
 <div class="grid g2" style="margin-top:14px"><div class="card"><h3>QR</h3><div class="qr">${ASSET.qr||''}</div><p class="note">https://fecoaiall.github.io/ai-wow-ia/</p></div><div class="card"><h3>${tx('Tipp előadáshoz','Tip for talks')}</h3><p class="note">${tx('Kezdd a nyitófilmmel a kezdőlapon, folytasd az előadás móddal, és zárd a Wow-galaxis vezetett túrájával.','Start with the opening film on the home page, continue with presentation mode, and close with the guided tour of the Wow galaxy.')}</p><div class="row"><a class="btn sm" href="#/home">${t('m.home')}</a><a class="btn sm" href="#/galaxy">${t('m.galaxy')}</a></div></div></div>${pn('show')}</section>`;
let SH=null;
function showStart(){const n=+$('#shn').value,sec=+$('#shs').value,w=$('#shw').value;let a=w==='S'?IT.filter(i=>i.tier==='S'):w==='fav'?IT.filter(i=>fav.has(i.id)):w.startsWith('r:')?roleTop(w.slice(2),n):IT;a=a.slice(0,n).reverse();if(!a.length){toast(t('fav_e'));return}
 let el=$('#showov');if(!el){el=document.body.appendChild(document.createElement('div'));el.id='showov'}SH={a,i:0,sec,el,pause:false};el.className='on';try{(el.requestFullscreen||el.webkitRequestFullscreen||(()=>{})).call(el)}catch(e){}hit('show');showDraw()}
function showDraw(){const S=SH;if(!S)return;clearTimeout(S.tm);const end=S.i>=S.a.length,it=S.a[S.i];
 S.el.innerHTML=end?`<div class="shend"><div class="logo">${ASSET.logo}</div><h2>${esc(t('sub'))}</h2><div class="qr">${ASSET.qr||''}</div><p>fecoaiall.github.io/ai-wow-ia</p></div>`:
 `<div class="shs"><div class="shi">${thumb(it,'hqdefault')}</div><div class="shb"><div class="shr">#${it.rank}<span class="tier t${it.tier}">${it.tier}</span>${ring(it,84)}</div><h2>${esc(it.title)}</h2><p class="shc">${esc(it.ch)} · ${fmtD(it.date)} · ${fmtV(it.views)} ${t('views')}</p><p>${esc(it[L])}</p><p class="was"><b>${t('x_was')}</b> ${esc(RX[it.how.r].was[L])}</p></div></div>
 <div class="shf"><span class="shlogo">${ASSET.logo}</span><span class="shp">${S.a.map((x,k)=>`<i class="${k===S.i?'on':k<S.i?'past':''}"></i>`).join('')}</span><span class="shq">${ASSET.qr||''}</span></div><div class="shbar" style="animation-duration:${S.sec}s;animation-play-state:${S.pause?'paused':'running'}"></div>`;
 if(!S.pause&&!end)S.tm=setTimeout(()=>{S.i++;showDraw()},S.sec*1000)}
function showStop(){if(!SH)return;clearTimeout(SH.tm);SH.el.className='';SH.el.innerHTML='';SH=null;try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
function showMove(d){if(!SH)return;SH.i=Math.max(0,Math.min(SH.a.length,SH.i+d));showDraw()}

/* ---------- galaxis: vezetett túra és csillagkép ---------- */
function xCon(cx,G){const a=STARS.filter(s=>s.it.tools.includes(G.con)&&s._p&&s.d<=G.t).sort((u,v)=>u.a-v.a);if(a.length<2)return;cx.save();cx.strokeStyle='rgba(242,162,48,.8)';cx.lineWidth=1.4;cx.setLineDash([5,4]);cx.beginPath();a.forEach((s,i)=>i?cx.lineTo(s._p[0],s._p[1]):cx.moveTo(s._p[0],s._p[1]));cx.closePath();cx.stroke();cx.setLineDash([]);cx.strokeStyle='#F2A230';a.forEach(s=>{cx.beginPath();cx.arc(s._p[0],s._p[1],s._r+4,0,7);cx.stroke()});cx.restore()}
function tourStop(){const G=GAL;if(!G)return;G.tour=false;clearTimeout(G.tt);G.fs=null;G.hover=null;G.auto=true;const b=$('#gtour'),c=$('#gcap');if(b)b.textContent='➤ '+t('x_tour');if(c)c.hidden=true}
function tourStart(){const G=GAL;if(!G)return;if(G.tour){tourStop();return}const list=IT.slice(0,10).reverse();let i=0;G.tour=true;G.auto=false;G.play=false;G.t=D1+1;$('#gt').value=G.t;$('#gtour').textContent='■ '+t('x_tourstop');hit('tour');
 const step=()=>{if(GAL!==G||!G.alive||!G.tour)return;if(i>=list.length){tourStop();return}const it=list[i++],s=STARS.find(x=>x.it===it);G.fs=s;G.ty=-Math.PI/2-s.a;const c=$('#gcap');if(!c)return;c.hidden=false;
  c.innerHTML=`<div class="row" style="flex-wrap:nowrap;align-items:flex-start">${ring(it,54)}<div style="min-width:0"><div class="lbl">#${it.rank} · ${esc(catName(it.cat))} · ${i} / ${list.length}</div><h3>${esc(it.title)}</h3><p class="note">${esc(it[L])}</p><div class="row"><button class="btn sm am" data-play="${it.id}">▶ ${t('x_wow')}</button><a class="btn sm" href="#/p/${it.id}">${t('details')}</a></div></div></div>`;G.tt=setTimeout(step,7000)};
 const anim=()=>{if(GAL!==G||!G.alive||!G.tour)return;if(G.fs&&!G.drag){let d=G.ty-G.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));G.yaw+=d*.05;G.zoom+=(1.5-G.zoom)*.05;G.pitch+=(.5-G.pitch)*.05;G.hover=G.fs}requestAnimationFrame(anim)};step();anim()}

/* ---------- megosztókártya ---------- */
async function shareCard(id){const it=BY[id],c=document.createElement('canvas');c.width=1200;c.height=630;const x=c.getContext('2d');try{await introReady()}catch(e){}
 const g=x.createLinearGradient(0,0,1200,630);g.addColorStop(0,'#161A2C');g.addColorStop(1,'#242943');x.fillStyle=g;x.fillRect(0,0,1200,630);
 for(let i=0;i<90;i++){x.fillStyle='rgba(108,195,221,'+(.08+.25*rnd(i,5))+')';x.fillRect(rnd(i,6)*1200,rnd(i,7)*630,2,2)}
 x.strokeStyle='rgba(80,173,201,.35)';x.lineWidth=14;[150,215,280].forEach((r,k)=>{x.globalAlpha=.25+k*.2;x.beginPath();x.arc(1200,0,r*1.6,Math.PI/2,Math.PI);x.stroke()});x.globalAlpha=1;
 if(IMG.logo)x.drawImage(IMG.logo,56,40,330,95);
 x.fillStyle=CAT[it.cat].c;x.fillRect(60,170,8,250);x.fillStyle='#6CC3DD';x.font='600 26px Saira,sans-serif';x.fillText(('#'+it.rank+' · '+T[L].tier[it.tier]+' · '+catName(it.cat)).toUpperCase(),90,198);
 x.fillStyle='#EEF2F7';x.font='italic 800 50px Saira,sans-serif';const words=it.title.split(' ');let line='',y=262,n=0;for(const w of words){if(x.measureText(line+w).width>760&&line){x.fillText(line.trim(),90,y);y+=58;line='';if(++n>=3){line='…';break}}line+=w+' '}if(n<3||line==='…')x.fillText(line.trim(),90,y);
 x.fillStyle='#AEB6C8';x.font='500 26px Montserrat,sans-serif';x.fillText(it.ch+' · '+fmtD(it.date)+' · '+fmtV(it.views)+' '+t('views'),90,470);
 const cx0=1010,cy0=300,R=110;x.lineWidth=20;x.strokeStyle='#323952';x.beginPath();x.arc(cx0,cy0,R,0,7);x.stroke();x.strokeStyle='#F2A230';x.lineCap='round';x.beginPath();x.arc(cx0,cy0,R,-Math.PI/2,-Math.PI/2+it.total/100*Math.PI*2);x.stroke();
 x.fillStyle='#fff';x.font='italic 800 92px Saira,sans-serif';x.textAlign='center';x.fillText(it.total,cx0,cy0+30);x.font='600 22px Saira,sans-serif';x.fillStyle='#AEB6C8';x.fillText((tx('pont / 100','points / 100')).toUpperCase(),cx0,cy0+R+48);x.textAlign='left';
 it.s.forEach((v,i)=>{const bx=90+i*158;x.fillStyle='#323952';x.fillRect(bx,520,140,10);x.fillStyle=CCOL[i];x.fillRect(bx,520,140*v/CMAX[i],10);x.fillStyle='#AEB6C8';x.font='600 14px Saira,sans-serif';x.fillText(T[L].cr[i].toUpperCase(),bx,554)});
 x.fillStyle='#F2A230';x.font='600 24px Saira,sans-serif';x.fillText('fecoaiall.github.io/ai-wow-ia',90,600);
 c.toBlob(async bl=>{const name='AI_wow_IA_'+it.rank+'_'+it.id+'.png',f=new File([bl],name,{type:'image/png'}),url='https://fecoaiall.github.io/ai-wow-ia/#/p/'+id;
  try{if(navigator.canShare&&navigator.canShare({files:[f]})&&innerWidth<900){await navigator.share({files:[f],title:it.title,text:'AI wow IA #'+it.rank+': '+it.title,url});return}}catch(e){}
  const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;a.click();toast(tx('A kártya letöltve','Card downloaded'))},'image/png');hit('card')}

/* ---------- események ---------- */
function xAfter(r,ch){xClose();if(SH&&r!=='show')showStop();if(r==='lab'){const o=$('#labout');if(o)o.textContent=labPrompt()}
 if(r==='galaxy'){const b=$('#gtour'),s=$('#gcon');if(b)b.onclick=tourStart;if(s)s.onchange=e=>{if(GAL)GAL.con=e.target.value}}}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
 if(q('#lbx')||e.target.id==='lb'){xClose();return}
 if(b=q('[data-play]')){e.preventDefault();xPlay(b.dataset.play);return}
 if(b=q('[data-lab]')){st.labid=b.dataset.lab;xClose();if(route==='lab')render();else location.hash='#/lab';hit('lab');return}
 if(b=q('[data-cmp]')){st.ca=b.dataset.cmp;if(st.cb===st.ca||!st.cb)st.cb=(IT.find(i=>i.id!==st.ca&&i.how.r===BY[st.ca].how.r)||IT.find(i=>i.id!==st.ca)).id;location.hash='#/cmp';return}
 if(b=q('[data-card]')){shareCard(b.dataset.card);return}
 if(b=q('[data-quick]')){const k=b.dataset.quick;st.model='';st.tool='';st.rec='';st.q='';$('#q').value='';st.page=1;if(route==='top/all'||b.tagName==='BUTTON'){e.preventDefault();st.quick=st.quick===k?'':k;render()}else{st.quick=k;st.keep=true}return}
 if(b=q('[data-role]')){LS.set('role',b.dataset.role);render();return}
 if(q('#flmine')){st.flowMine=!st.flowMine;render();return}
 if(b=q('[data-ask]')){st.ask=b.dataset.ask;$('#askq').value=st.ask;$('#askres').innerHTML=askRes(st.ask);return}
 if(q('#kitclr')){LS.set('kit',[]);render();return}
 if(q('#kitfree')){LS.set('kit',[...new Set([...LS.get('kit',[]),...X.free])]);render();return}
 if(b=q('[data-open]')){const p=labPrompt(),u={claude:'https://claude.ai/new?q=',chatgpt:'https://chatgpt.com/?q='}[b.dataset.open];if(u)window.open(u+encodeURIComponent(p),'_blank','noopener');else{(navigator.clipboard?navigator.clipboard.writeText(p):Promise.reject()).then(()=>toast(t('d_copied'))).catch(()=>{});window.open('https://gemini.google.com/app','_blank','noopener')}hit('open');return}
 if(q('#shgo')){showStart();return}
 if(SH&&q('#showov')){showMove(e.clientX<innerWidth/2?-1:1);return}});
document.addEventListener('change',e=>{const el=e.target;
 if(el.dataset.kit){const k=new Set(LS.get('kit',[]));el.checked?k.add(el.dataset.kit):k.delete(el.dataset.kit);LS.set('kit',[...k]);const y=scrollY;render();scrollTo(0,y);return}
 if(el.dataset.pstep){const [k,i]=el.dataset.pstep.split(':'),d=pdone();d[k]=d[k]||[];d[k][+i]=el.checked;LS.set('paths',d);const y=scrollY;render();scrollTo(0,y);return}
 if(el.id==='labsel'){st.labid=el.value;render();return}
 if(el.id==='cmpa'){st.ca=el.value;render();return}if(el.id==='cmpb'){st.cb=el.value;render();return}});
let askT;document.addEventListener('input',e=>{const el=e.target;if(el.id==='askq'){clearTimeout(askT);askT=setTimeout(()=>{st.ask=el.value;const r=$('#askres');if(r)r.innerHTML=askRes(st.ask)},200)}
 if(el.matches&&el.matches('[data-lab-in]')){const o=$('#labout');if(o)o.textContent=labPrompt()}});
document.addEventListener('keydown',e=>{if(SH){if(e.key==='Escape')showStop();else if(e.key==='ArrowRight')showMove(1);else if(e.key==='ArrowLeft')showMove(-1);else if(e.key===' '){e.preventDefault();SH.pause=!SH.pause;showDraw()}return}if(e.key==='Escape')xClose()});
document.addEventListener('fullscreenchange',()=>{if(SH&&!document.fullscreenElement&&SH.fs)showStop();if(SH&&document.fullscreenElement)SH.fs=true});
