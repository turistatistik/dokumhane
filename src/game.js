/* ================= OYUN ================= */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],main=$('#main');
const KEY='dokumhane1';let SV={money:0,done:{},seen:{},st:{},snd:1,cur:null,own:[],up:{},shops:null};
try{SV=Object.assign(SV,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
if(!SV.shops)SV.shops=['dokme',...new Set(OR.filter(o=>o.ch!='dokme'&&(SV.done[o.id]||SV.cur&&SV.cur.id==o.id)).map(o=>o.ch))];
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
let G=null,LOCK=0,keyH=null,raf=0,off=[];
const ord=id=>OR.find(o=>o.id==id),shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const num=x=>String(x).replace('.',','),tl=x=>x.toLocaleString('tr-TR')+' ₺';
/* ses */
let AC;const beep=(f,d=.12,t='square',v=.05,to)=>{if(!SV.snd)return;try{AC=AC||new(window.AudioContext||webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g).connect(AC.destination);o.start();o.stop(n+d)}catch(e){}};
const sfx={ok(){beep(520,.1,'triangle',.12);setTimeout(()=>beep(780,.18,'triangle',.12),90)},no(){beep(180,.25,'sawtooth',.06,90)},tap(){beep(300,.05,'triangle',.08)},cash(){[660,880,1320].forEach((f,i)=>setTimeout(()=>beep(f,.16,'triangle',.1),i*80))},ham(){beep(120,.18,'square',.14,50);beep(1900,.12,'triangle',.05,900)}};
const toast=(t,g)=>{const d=document.createElement('div');d.className='toast'+(g?' g':'');d.textContent=t;document.body.append(d);setTimeout(()=>d.remove(),1150)};
/* istatistik */
const RANK=[[0,'Çırak'],[9,'Kalfa'],[25,'Usta'],[45,'Başusta'],[66,'Metalurji mühendisi'],[88,'Dünya ustası']];
const stars=()=>Object.values(SV.done).reduce((a,b)=>a+b,0),rank=()=>RANK.filter(x=>stars()>=x[0]).pop()[1];
function rec(id,n,ok,why){if(G.log[id])return;G.log[id]={n,ok,why};const s=SV.st[id]=SV.st[id]||{n,r:0,w:0};s.n=n;ok?s.r++:s.w++;if(ok&&s.w>0&&s.r%2==0)s.w--}
const hit=n=>{if(SV.up.sabir)n=Math.max(1,Math.round(n*.7));G.sat=Math.max(10,G.sat-n);toast('Memnuniyet −'+n);sfx.no();const b=$('.sat i');if(b){b.style.width=G.sat+'%';$('.sat span').textContent=G.sat}const s=$('.scene');if(s){s.classList.remove('shake');void s.offsetWidth;s.classList.add('shake')}};
function top(){$('#top').innerHTML=`<button class="logo" id="home">Dökümhane</button>${G&&G.exam?`<span class="stat">Final provası ${G.qi+1}/${G.q.length}</span>`:G&&G.q.length>1?`<span class="stat">Vardiya ${G.qi+1}/${G.q.length}</span>`:''}<span class="stat rank">${rank()} · ★ ${stars()}/${OR.length*3}</span><span class="stat money">${tl(SV.money)}</span><button class="btn y s" id="bk">Defter</button><button class="btn w s" id="sn" aria-pressed="${!!SV.snd}">Ses ${SV.snd?'açık':'kapalı'}</button>`;
 $('#home').onclick=()=>{menu()};$('#bk').onclick=()=>G&&G.exam?toast('Provada defter kapalı'):book(G?ord(G.id).ch:'dokme');$('#sn').onclick=()=>{SV.snd=SV.snd?0:1;save();top()}}
function clean(){cancelAnimationFrame(raf);keyH=null;off.forEach(f=>f());off=[];LOCK=0}
/* menü */
function menu(){clean();G=null;top();
 const weak=Object.entries(SV.st).filter(([k,s])=>s.w>0&&s.w>=s.r).sort((a,b)=>(b[1].w-b[1].r)-(a[1].w-a[1].r)).slice(0,5),cur=SV.cur;
 const nxt=OR.find(o=>isOpen(o.ch)&&!SV.done[o.id])||OR.find(o=>isOpen(o.ch));
 main.innerHTML=`<div class="menu scroll"><section class="hero"><div><h1>Müşteri kapıda, ocak yanıyor.</h1><p>Siparişi al, malzemeyi seç, cevheri doğadan topla. Ayrıştır, ergit, şekillendir ve teslim et. İlk karşılaştığın konuyu usta anlatır, sonrakinde senden bekler. Kazandığın parayla yeni dükkânlar aç.</p></div><div class="acts">${cur?`<button class="btn" id="cont">Devam et: ${ord(cur.id).n}</button>`:`<button class="btn" id="cont">Sıradaki müşteri: ${nxt.n}</button>`}<button class="btn y" id="exam">Final provası (5 sipariş)</button><button class="btn w" id="ups">Geliştirmeler</button></div></section>
 ${weak.length?`<section class="weak"><h2>En çok takıldıkların</h2><ul>${weak.map(([k,s])=>`<li><span><b>${s.n}</b></span><button class="btn w s" data-c="${k}">Çalış</button></li>`).join('')}</ul></section>`:''}
 ${ownBox()}${CH.map(([id,n,d,x],i)=>`${x&&!CH[i-1][3]?'<div class="extra"><h2>Final dışı: dünyadan yöntemler</h2><p>Bunlar ders notunda yok. Final provasında çıkmaz, merak ettikçe oyna.</p></div>':''}<section class="shelf ${isOpen(id)?'':'shut'}">${shopHead(id,n,d)}<div class="plank">${OR.filter(o=>o.ch==id).map(o=>`<button class="item ${SV.done[o.id]?'':'new'}" data-o="${o.id}" ${isOpen(id)?'':'disabled'}>${prod(o.id)}${o.n}<small>${SV.done[o.id]?'★'.repeat(SV.done[o.id])+'☆'.repeat(3-SV.done[o.id]):isOpen(id)?'henüz yapılmadı':'kilitli'}</small></button>`).join('')}</div></section>`).join('')}</div>`;
 $('#cont').onclick=()=>cur?resume():start([nxt.id]);$('#exam').onclick=()=>start(examPick(),1);
 $$('[data-o]').forEach(b=>b.onclick=()=>start([b.dataset.o]));$$('[data-ch]').forEach(b=>b.onclick=()=>start(OR.filter(o=>o.ch==b.dataset.ch).map(o=>o.id)));
 $('#own').onclick=()=>ownDlg();$('#ups').onclick=upDlg;$$('[data-buy]').forEach(b=>b.onclick=()=>buyShop(b.dataset.buy));
 $$('[data-c]').forEach(b=>b.onclick=()=>{const k=b.dataset.c,qi=qs().findIndex((q,i)=>qkey(i)==k);if(qi>=0)return start([shuf(OR.filter(o=>o.ch==qs()[qi][0]))[0].id],0,qi);
  const c=OR.filter(o=>k=='mal:'+o.m||o.steps.some((s,i)=>k==route(o,i)||s.tasks.some(t=>t.c==k)));start([(c[0]||OR[0]).id])})}
const route=(o,i)=>'yol:'+(i?o.steps[i-1].out.split(' (')[0]:'basla')+'>'+o.steps[i].st;
function examPick(){const w=o=>{const ks=['mal:'+o.m,...o.steps.flatMap(s=>s.tasks.map(t=>t.c).filter(Boolean))];return ks.reduce((a,k)=>{const s=SV.st[k];return a+(s?(s.w+.3)/(s.r+1):.6)},0)/ks.length+Math.random()*.25};
 const chs=shuf(CH.filter(c=>!c[3]).map(c=>c[0])).slice(0,5);return chs.map(c=>OR.filter(o=>o.ch==c).sort((a,b)=>w(b)-w(a))[0].id)}
function start(q,exam=0,fq=-1){G={q,qi:0,exam,ex:[0,0],fq};newOrder()}
function newOrder(){const id=G.q[G.qi];Object.assign(G,{id,i:-1,t:0,sat:100,log:{},wr:0,pos:'dukkan',view:'shop',seed:OR.findIndex(o=>o.id==id)+1,help:0});keep();shop()}
const keep=()=>{SV.cur=G?JSON.parse(JSON.stringify(G)):null;save()};
function resume(){G=SV.cur;const o=ord(G.id);if(G.i<0)return shop();if(G.i>=o.steps.length)return deliver();G.view=='station'?station():floor()}
/* yardımcılar */
const qty=o=>o.tq||num(o.t)+' ton';
const slip=()=>{const o=ord(G.id),s=o.steps[G.i-1],cur=s?[s.out,s.col]:[o.start||'Henüz yok','#93a7aa'];return`<aside class="slip"><div class="paper">${prod(o.id)}<h3>${o.n}</h3><p><b>${qty(o)}</b></p><p>${MATS[o.m][0]}</p><ul>${o.spec.map(x=>`<li>${x}</li>`).join('')}</ul></div><div class="mat">Elindeki malzeme<b><i class="chip" style="background:${cur[1]}"></i>${cur[0]}</b></div><div class="sat">Memnuniyet: <span>${G.sat}</span><div class="bar"><i style="width:${G.sat}%"></i></div></div><ol class="track">${o.steps.slice(0,G.i).map(s=>`<li>${ST[s.st].n}</li>`).join('')}</ol></aside>`};
const talk=(h,cls='')=>{const t=$('.talk');t.className='talk '+cls;$('div',t).innerHTML=h;const c=$('.ctl');if(c)c.scrollTop=0};
const talkBox=h=>`<div class="talk" aria-live="polite">${usta()}<div>${h}</div></div>`;
function digits(sel){keyH=e=>{const n=+e.key;if(n>0){const b=$$(sel)[n-1];if(b&&!b.classList.contains('bad')&&!b.classList.contains('used'))b.click()}}}
const next=(box,fn,l='Devam')=>{LOCK=1;keyH=null;box.innerHTML=`<button class="btn" id="nx">${l}</button>`;const b=$('#nx');b.onclick=()=>{LOCK=0;sfx.tap();fn()};b.focus({preventScroll:true})};
const teach=(id,tip)=>!G.exam&&!SV.seen[id]?`<span class="who">Usta:</span> ${tip}`:null;
/* dükkân */
function shop(){clean();top();G.view='shop';const o=ord(G.id),id='mal:'+o.m;
 main.innerHTML=`${shopTop(o.ch)}<div class="cust">${deco()}<div class="pp">${person(G.seed,G.sat)}</div><div class="say">${o.say}</div></div><div class="desk"><div class="act"><button class="btn" id="take">Siparişi al</button></div></div></div>`;
 const b=$('#take');b.focus();b.onclick=()=>{sfx.tap();const fresh=teach(id,`Aklında tut: <b>${MATS[o.m][0]}</b> ${MATS[o.m][1]}.`);
  $('.desk').innerHTML=talkBox(fresh||'<span class="who">Usta:</span> Müşteriyi dinledin. Ona ne üreteceğiz?')+`<div class="q"><span>İş emrine hangi malzemeyi yazıyorsun?</span></div><div class="opts act">${shuf([o.m,...o.x]).map((m,i)=>`<button class="opt" data-m="${m}"><kbd>${i+1}</kbd>${MATS[m][0]}</button>`).join('')}</div>`;
  digits('.opt');$$('.opt').forEach(b=>b.onclick=()=>{if(LOCK)return;const m=b.dataset.m,ok=m==o.m;rec(id,'Malzeme seçimi: '+MATS[o.m][0],ok,`${MATS[o.m][0]} ${MATS[o.m][1]}.`);
   if(ok){SV.seen[id]=1;b.classList.add('good');sfx.ok();talk(`<b>Doğru.</b> ${MATS[m][0]} ${MATS[m][1]}.`,'ok');next($('.act'),()=>{G.i=0;G.t=0;G.wr=0;floor()},'Kamyona bin')}
   else{b.classList.add('bad');hit(10);talk(`${MATS[m][0]} ${MATS[m][1]}. Müşterinin istediği bu değil.`,'no')}})}}
/* harita */
const mapState=o=>{const done={};o.steps.slice(0,G.i).forEach((s,i)=>done[s.st]=(done[s.st]?done[s.st]+',':'')+(i+1));const pv=o.steps[G.i-1];return[done,G.pos||(pv?pv.st:'dukkan'),pv?pv.col:'#66716f']};
function floor(){clean();G.view='floor';keep();top();const o=ord(G.id),s=o.steps[G.i],id=route(o,G.i),[done,at0,col]=mapState(o);let bad=0,at=at0;
 main.innerHTML=slip()+`<div class="work"><div class="floor">${mapSvg(done,at,col)}<h2 class="sign">Kamyonu nereye sürüyorsun?</h2><button class="btn y s mh" id="help">${askLbl()}</button>${isExt()?'<button class="btn w s pn" id="pan"></button>':''}</div>${talkBox(teach(id,s.go)||(G.i?`<span class="who">Usta:</span> Kamyonda ${o.steps[G.i-1].out} var. Sırada neresi var?`:'<span class="who">Usta:</span> İş emri hazır, kamyon boş. Nereden başlıyoruz?'))}</div>`;
 const svg=$('.map');zoomOut(svg,at);
 const pb=$('#pan'),lab=()=>{if(pb)pb.textContent=MB>MBX/2?'↑ Ana karaya bak':'↓ Dünya adasına bak'};lab();if(pb){pb.onclick=()=>{if(LOCK)return;const to=MB>MBX/2?0:MBX;pan(svg,to);pb.textContent=to?'↑ Ana karaya bak':'↓ Dünya adasına bak'};svg.onwheel=e=>{if(LOCK)return;e.preventDefault();cancelAnimationFrame(raf);MB=Math.max(0,Math.min(MBX,MB+e.deltaY*.6));cam(svg,0,MW/2,MY);lab()}}
 const mark=()=>{$(`.mp[data-s=${s.st}]`).classList.add('hint');if(pb){const to=POS[s.st][0]>3?MBX:POS[s.st][0]<2?0:MB;if(to!=MB){pan(svg,to);pb.textContent=to?'↑ Ana karaya bak':'↓ Dünya adasına bak'}}};
 $('#help').onclick=()=>{if(LOCK)return;rec(id,rn(o),false,s.go);askCost();G.help++;talk(`<span class="who">Usta:</span> ${s.go}`);mark();$('#help').disabled=true};
 const go=e=>{const k=e.dataset.s;if(LOCK||e.classList.contains('bad'))return;const ok=k==s.st;LOCK=1;cancelAnimationFrame(raf);rec(id,rn(o),ok,s.go);sfx.tap();talk(`<span class="who">Usta:</span> ${ST[k].n} yönüne gidiyoruz.`);
  drive(svg,at,k,()=>{LOCK=0;at=G.pos=k;
   if(ok){SV.seen[id]=1;G.t=0;G.wr=0;sfx.ok();return station()}
   e.classList.add('bad');hit(bad?5:10);bad++;keep();const m=G.i?o.steps[G.i-1].out:(o.start||'');zoomOut(svg,k);lab();talk(`<b>${ST[k].n}:</b> ${ST[k].d} ${m?`Kamyonda “${m}” var, buranın sırası değil.`:'Kamyon daha boş.'}${bad>1?' '+s.go:''}`,'no');if(bad>1)mark()})};
 $$('.mp[data-s]').forEach(e=>e.onclick=()=>go(e));keyH=e=>{const m=document.activeElement;if((e.key=='Enter'||e.key==' ')&&m&&m.matches&&m.matches('.mp[data-s]')){e.preventDefault();go(m)}}}
/* ürünü dükkâna götür */
function goHome(){clean();G.view='home';keep();top();const o=ord(G.id),[done,,col]=mapState(o),at=o.steps[o.steps.length-1].st;
 main.innerHTML=slip()+`<div class="work"><div class="floor">${mapSvg(done,at,col)}<h2 class="sign">Teslimata gidiyoruz</h2></div>${talkBox(`<span class="who">Usta:</span> ${o.n} kamyonda. Müşteri dükkânda bekliyor.`)}</div>`;
 LOCK=1;drive($('.map'),at,'dukkan',()=>{LOCK=0;deliver()})}
const rn=o=>'Sıradaki işlem: '+ST[o.steps[G.i].st].n;
/* istasyon */
const HOT={dri:900,kavurma:950,kroll:850,var:1750,basinc:700,hassas:1500,konvertor:1300,anotf:1200,pota:1620,vakum:1620,kum:1400,surekli:1500,yuksek:1550,atom:1600,debind:600,izabe:1250};
const LQ={rafine:'#3f9fd0',kazanim:'#3f9fd0',tuz:'#ffb75a',flotasyon:'#8a8f86',emdir:'#d9a521',karistir:'#9aa3a5',sx:'#d9b95a'};
function setHot(T){const o=ord(G.id),e=$('.scene');e.style.setProperty('--hot',(o.ch=='alum'||o.ag)&&['kum','surekli','basinc','ergit'].includes(o.steps[G.i].st)?'#e6eced':heat(T))}
function station(){clean();G.view='station';keep();top();const o=ord(G.id),s=o.steps[G.i];
 main.innerHTML=slip()+`<div class="work"><div class="scene"><div class="sign">${ST[s.st].n}</div>${scene(s.st,isExt())}</div>${talkBox('')}<div class="ctl"></div></div>`;
 const e=$('.scene'),pv=o.steps[G.i-1];e.style.setProperty('--batch',pv?pv.col:s.col);e.style.setProperty('--liq',LQ[s.st]||s.col);e.style.setProperty('--fill',s.st=='maden'||s.st=='kum'?0:.82);
 const pt=[...s.tasks.slice(0,G.t)].reverse().find(t=>t.k=='temp');setHot(pt?(pt.lo+pt.hi)/2:HOT[s.st]||20);task()}
function task(){const o=ord(G.id),s=o.steps[G.i],t=s.tasks[G.t];G.wr=0;LOCK=0;keyH=null;keep();
 talk(t.c?(teach(t.c,t.tip)||'<span class="who">Usta:</span> Bunu daha önce yaptık. Göster kendini.'):'<span class="who">Usta:</span> Elin titremesin.');
 const c=$('.ctl');c.innerHTML=`<div class="q"><span>${t.q||(t.k=='ore'?'Hangi cevheri kazıyorsun? Kayaya tıkla.':'')}</span>${t.c?`<button class="btn y s" id="help">${askLbl()}</button>`:''}</div><div class="act"></div>`;
 if(t.c)$('#help').onclick=()=>{rec(t.c,t.n,false,t.why);askCost();G.help++;talk(`<span class="who">Usta:</span> ${t.tip}`);$('#help').disabled=true};
 K[t.k](t,$('.act',c),s,o)}
function win(t,box){if(t.c){rec(t.c,t.n,true,t.why);SV.seen[t.c]=1}sfx.ok();const h=$('#help');if(h)h.remove();talk('<b>Oldu.</b> '+t.why,'ok');if(t.fx)fx(t.fx);
 next(box,()=>{const o=ord(G.id),s=o.steps[G.i];if(++G.t<s.tasks.length)return task();G.i++;G.t=0;G.pos=s.st;keep();G.i>=o.steps.length?goHome():floor()})}
function lose(t,msg,n=10){if(t.c)rec(t.c,t.n,false,t.why);G.wr++;hit(G.wr>1?Math.min(n,5):n);talk(msg+(G.wr>1&&t.tip?` <b>İpucu:</b> ${t.tip}`:''),'no')}
function fx(k){const g=$('.fx');if(!g)return;let h='';for(let i=0;i<26;i++){const a=-Math.PI*Math.random(),d=60+Math.random()*150;h+=`<circle class="p" cx="${420+Math.random()*60}" cy="150" r="${k=='steam'?14:k=='bub'?7:4}" fill="${{spark:'#ffd24a',steam:'#eef5f5',bub:'#d8f1f5'}[k]}" stroke="none" style="--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;animation-delay:${Math.random()*.25}s"/>`}g.innerHTML=h}
const run=v=>$('.scene').classList.toggle('run',v);
const K={
 pick(t,b){const os=shuf(t.opts);b.innerHTML=`<div class="opts">${os.map((x,i)=>`<button class="opt"><kbd>${i+1}</kbd><span>${x[0]}</span></button>`).join('')}</div>`;digits('.opt');
  $$('.opt',b).forEach((e,i)=>e.onclick=()=>{if(LOCK)return;if(os[i]===t.opts[0])return win(t,b);e.classList.add('bad');lose(t,os[i][1]);if(G.wr>1)$$('.opt',b)[os.indexOf(t.opts[0])].classList.add('hint')})},
 micro(t,b){const os=shuf(['lamel','sementit','kure','rozet']);b.innerHTML=`<div class="opts">${os.map((x,i)=>`<button class="opt m" aria-label="Görüntü ${i+1}"><kbd>${i+1}</kbd>${mikro(x,G.seed+i)}</button>`).join('')}</div>`;digits('.opt');
  const N={lamel:'Bu lamel grafit: gri dökme demir.',sementit:'Bu sementit ağı: beyaz dökme demir.',kure:'Bu küre grafit: küresel dökme demir.',rozet:'Bu rozet grafit: temperli dökme demir.'};
  $$('.opt',b).forEach((e,i)=>e.onclick=()=>{if(LOCK)return;if(os[i]==t.a)return win(t,b);e.classList.add('bad');lose(t,N[os[i]])})},
 temp(t,b){let v=20;b.innerHTML=`<div class="row"><output class="read">20 °C</output><button class="btn w s" data-d="-10" aria-label="10 derece azalt">−10</button><input class="heat" type="range" min="20" max="${t.max}" step="5" value="20" aria-label="Sıcaklık"><button class="btn w s" data-d="10" aria-label="10 derece artır">+10</button><button class="btn" id="set">Bu sıcaklıkta tut</button></div>`;
  const i=$('input',b),up=()=>{v=+i.value;$('.read',b).textContent=v+' °C';setHot(v)};i.oninput=up;$$('[data-d]',b).forEach(e=>e.onclick=()=>{i.value=+i.value+ +e.dataset.d;up()});up();
  $('#set').onclick=()=>v<t.lo?lose(t,`${v} °C düşük kaldı.`,G.wr?5:8):v>t.hi?lose(t,`${v} °C fazla.`,G.wr?5:8):win(t,b)},
 mix(t,b){b.innerHTML=`<div class="els">${t.els.map(([s,mn,mx,st])=>`<label class="el"><b>${s}</b><input type="range" min="${mn}" max="${mx}" step="${st}" value="${mn}"><output>%0</output></label>`).join('')}</div><button class="btn" id="set">Numune al</button>`;
  const E=$$('.el',b);setHot(1500);E.forEach(e=>$('input',e).oninput=()=>{const x=$('input',e);$('output',e).textContent='%'+num(+(+x.value).toFixed(2));e.classList.remove('bad','good')});
  $('#set').onclick=()=>{let f=null;t.els.forEach(([s,,,,lo,hi,no],i)=>{const v=+$('input',E[i]).value,ok=v>=lo-1e-6&&v<=hi+1e-6;E[i].classList.toggle('bad',!ok);E[i].classList.toggle('good',ok);if(!ok&&!f)f=`${s} %${num(v)}, ${v<lo?'az':'fazla'}. ${no}`});f?lose(t,f,8):win(t,b)}},
 hold(t,b){let v=0,on=0,last=0;b.innerHTML=`<div class="row"><b>${t.label}</b><div class="gauge"><div class="zone" style="left:${t.lo}%;width:${t.hi-t.lo}%"></div><div class="v" style="width:0"></div></div><button class="btn" id="hb">${t.verb} (basılı tut)</button></div>`;
  const sc=$('.scene'),bt=$('#hb'),up=()=>{$('.v',b).style.width=v+'%';if(t.pour)sc.style.setProperty('--fill',v/100);sc.style.setProperty('--ram',v/100)};
  const loop=n=>{if(!on)return;const d=Math.min(50,n-last);last=n;v+=d*(.024+v*.00026);up();if(v>=100){v=100;stop();return}raf=requestAnimationFrame(loop)};
  const go=()=>{if(on||LOCK)return;on=1;run(true);last=performance.now();raf=requestAnimationFrame(loop);beep(110,.25,'triangle',.08,170)};
  const stop=()=>{if(!on)return;on=0;run(false);cancelAnimationFrame(raf);if(v>=t.lo&&v<=t.hi){win(t,b)}else if(v>t.hi){lose(t,t.pour?'Taştı! Kalıbı boşaltıp yeniden dök.':'Fazla kaçtı. Yenisini koyduk, tekrar dene.',3);v=0;up()}else talk('Az kaldı, basmaya devam et.')};
  bt.onpointerdown=e=>{e.preventDefault();bt.focus();go()};const kd=e=>{if((e.code=='Space'||e.code=='Enter')&&!LOCK&&!$('.veil')){e.preventDefault();go()}},ku=e=>{if((e.code=='Space'||e.code=='Enter')&&on){e.preventDefault();stop()}};
  const evs=[['pointerup',stop],['pointercancel',stop],['blur',stop],['keydown',kd],['keyup',ku]];evs.forEach(([n,f])=>addEventListener(n,f));off.push(()=>evs.forEach(([n,f])=>removeEventListener(n,f)));bt.focus({preventScroll:true})},
 hammer(t,b){let n=0,x=0;b.innerHTML=`<div class="row"><b id="hn">0/4</b><div class="gauge"><div class="zone" style="left:41%;width:18%"></div><div class="nd"></div></div><button class="btn" id="hb">Vur</button></div>`;const t0=performance.now();setHot(1120);
  const loop=()=>{x=50+50*Math.sin((performance.now()-t0)/620);const e=$('.nd',b);if(!e)return;e.style.left=x+'%';raf=requestAnimationFrame(loop)};loop();
  const h=$('#hb');h.focus({preventScroll:true});h.onclick=()=>{if(LOCK)return;const s=$('.scene');s.classList.remove('hit');void s.offsetWidth;s.classList.add('hit');sfx.ham();if(x>=40&&x<=60){n++;fx('spark');$('#hn').textContent=n+'/4';if(n>3){cancelAnimationFrame(raf);win(t,b)}}else{hit(2);talk('Iska. İbre yeşile girince vur.','no')}}},
 slots(t,b){const val=[null,null,null];let a=0;const ch=shuf(t.chips);
  const draw=(bad=[])=>{b.innerHTML=`<div class="slots">${t.slots.map((s,i)=>`<button class="slot ${i==a?'on':''} ${val[i]?'full':''} ${bad.includes(i)?'bad':''}"><small>${s[0]}</small><b>${val[i]||'boş'}</b></button>`).join('')}</div><div class="opts">${ch.map((c,i)=>`<button class="opt ${val.includes(c)?'used':''}"><kbd>${i+1}</kbd>${c}</button>`).join('')}</div>`;
   $$('.slot',b).forEach((e,i)=>e.onclick=()=>{val[i]=null;a=i;draw()});$$('.opt',b).forEach((e,i)=>e.onclick=()=>{if(LOCK)return;sfx.tap();val[a]=ch[i];a=val.indexOf(null);draw();if(a<0)chk()});digits('.ctl .opt')};
  const chk=()=>{const bad=t.slots.map((s,i)=>val[i]!=s[1]?i:-1).filter(i=>i>=0);if(!bad.length)return win(t,b);const w=bad.map(i=>`${t.slots[i][0]}: “${val[i]}” olmaz.`).join(' ');bad.forEach(i=>val[i]=null);a=bad[0];draw(bad);lose(t,w)};draw()},
 order(t,b){let n=0;const os=shuf(t.seq);b.innerHTML=`<div class="opts">${os.map((x,i)=>`<button class="opt"><kbd>${i+1}</kbd><span>${x}</span></button>`).join('')}</div>`;digits('.opt');
  $$('.opt',b).forEach((e,i)=>e.onclick=()=>{if(LOCK)return;if(os[i]==t.seq[n]){n++;sfx.tap();e.classList.add('good','used');$('kbd',e).textContent=n+'.';if(n==t.seq.length)win(t,b)}else lose(t,n?`“${t.seq[n-1]}” adımından sonra “${os[i]}” gelmez.`:`“${os[i]}” ilk adım değil.`,6)})},
 ore(t,b,s,o){b.innerHTML='<p>Haritadaki kaynaklardan birini seç.</p>';const R=$$('.rock');keyH=e=>{if(e.key=='Enter'&&document.activeElement.dataset&&document.activeElement.dataset.ore)document.activeElement.dispatchEvent(new Event('click'))};
  R.forEach(e=>e.onclick=()=>{if(LOCK||e.classList.contains('bad')||$('#set'))return;const k=e.dataset.ore;if(k!=t.a){e.classList.add('bad');return lose(t,`${ORES[k][0]}: ${ORES[k][3]}`)}
   e.classList.add('good');sfx.ok();$('.scene').style.setProperty('--batch',ORES[k][2]);const need=Math.round(o.t*t.ratio*100)/100;let v=0;$('.q span').textContent=`${qty(o)} ürün için kaç ton ${ORES[k][0].toLowerCase()} kazacaksın?`;
   talk(SV.seen['ton:'+t.a]||G.exam?'<span class="who">Usta:</span> Kamyonu doğru tonajda doldur.':`<span class="who">Usta:</span> ${t.calc}`);
   b.innerHTML=`<div class="row"><output class="read">0 t</output>${[1,5,10,50].map(n=>`<button class="btn w s" data-n="${n}">+${n} t</button>`).join('')}<button class="btn w s" data-n="0">Boşalt</button><button class="btn" id="set">Kamyonu gönder</button></div>`;
   $$('[data-n]',b).forEach(q=>q.onclick=()=>{v=+q.dataset.n?Math.min(999,v+ +q.dataset.n):0;sfx.tap();$('.read',b).textContent=v+' t';$('.scene').style.setProperty('--fill',Math.min(1.15,v/need))});
   $('#set').onclick=()=>{if(Math.abs(v-need)<.01){SV.seen['ton:'+t.a]=1;win(t,b)}else lose({...t,c:0,tip:''},`${v} ton ${v<need?'yetmez':'fazla'}. ${t.calc}`,5)}})}
};
/* kendi soruların */
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const qs=()=>QS.concat(SV.own.map(o=>[o.ch,esc(o.q),esc(o.a),esc(o.b),esc(o.c),esc(o.w||o.a),o.id])),qkey=i=>i<QS.length?'soru:'+i:'ozel:'+SV.own[i-QS.length].id;
const ownBox=()=>`<section class="ownb"><div><h2>Kendi soruların</h2><p>${SV.own.length?`${SV.own.length} sorun var. Müşteriler teslimatta bunları soracak.`:'Hocanın sorduğu ya da unuttuğun bir şeyi yaz, müşteriler teslimatta sana sorsun.'}</p></div><button class="btn y" id="own">Soru ekle</button></section>`;
function ownDlg(){const v=document.createElement('div');v.className='veil';document.body.append(v);let ch='dokme';
 const close=()=>{v.remove();menu()};
 const draw=()=>{v.innerHTML=`<div class="card" role="dialog" aria-label="Kendi soruların"><h2>Soru ekle</h2><form id="of"><label>Konu<select name="ch">${CH.map(c=>`<option value="${c[0]}" ${c[0]==ch?'selected':''}>${c[1]}</option>`).join('')}</select></label><label>Soru<input name="q" required maxlength="160" placeholder="Örnek: Tandişin görevi ne?"></label><label>Doğru cevap<input name="a" required maxlength="80"></label><div class="two"><label>Yanlış cevap 1<input name="b" required maxlength="80"></label><label>Yanlış cevap 2<input name="c" required maxlength="80"></label></div><label>Açıklama (istersen)<input name="w" maxlength="240"></label><p class="err" role="alert"></p><div class="row"><button class="btn">Kaydet</button><button class="btn w" type="button" id="oc">Kapat</button></div></form>${SV.own.length?`<h3>Eklediklerin</h3><ul class="miss">${SV.own.map(o=>`<li class="ow"><span><b>${esc(o.q)}</b>${esc(o.a)}</span><button class="btn w s" data-del="${o.id}">Sil</button></li>`).join('')}</ul>`:''}</div>`;
  const f=$('#of');$('[name=q]',f).focus();$('#oc').onclick=close;
  f.onsubmit=e=>{e.preventDefault();const d=Object.fromEntries([...new FormData(f)].map(([k,x])=>[k,x.trim()]));const er=$('.err',f);if(!d.q||!d.a||!d.b||!d.c)return er.textContent='Soru, doğru cevap ve iki yanlış cevap boş kalamaz.';if(new Set([d.a,d.b,d.c].map(x=>x.toLocaleLowerCase('tr'))).size<3)return er.textContent='Üç cevap birbirinden farklı olmalı.';ch=d.ch;SV.own.push({...d,id:Date.now().toString(36)});save();toast('Soru eklendi',1);draw()};
  $$('[data-del]',v).forEach(b=>b.onclick=()=>{SV.own=SV.own.filter(o=>o.id!=b.dataset.del);delete SV.st['ozel:'+b.dataset.del];save();draw()})};
 v.close=close;draw()}
/* teslim */
function pickQ(ch){if(G.fq>=0){const q=G.fq;G.fq=-1;return q}const w=i=>{const s=SV.st[qkey(i)];return(s?(s.w*2+.2)/(s.r+1):i<QS.length?1.5:3)+Math.random()*.4};return qs().map((q,i)=>i).filter(i=>qs()[i][0]==ch).sort((a,b)=>w(b)-w(a))[0]}
function deliver(){clean();G.view='deliver';keep();top();const o=ord(G.id),qi=pickQ(o.ch),q=qs()[qi],id=qkey(qi),os=shuf([q[2],q[3],q[4]]);
 main.innerHTML=`${shopTop(o.ch)}<div class="cust">${deco()}<div class="pp">${person(G.seed,G.sat)}</div><div class="say">${prod(o.id)}${G.sat>=90?'Tam istediğim gibi olmuş.':G.sat>=65?'Biraz uzun sürdü ama eline sağlık.':'Bitmesine şaşırdım. Neyse, alıyorum.'} Bir şey merak ettim: <b>${q[1]}</b></div></div><div class="desk">${talkBox('<span class="who">Usta:</span> Müşteriye düzgün cevap ver, bahşiş bırakır.')}<div class="opts act">${os.map((x,i)=>`<button class="opt"><kbd>${i+1}</kbd>${x}</button>`).join('')}</div></div></div>`;
 digits('.opt');$$('.opt').forEach((b,i)=>b.onclick=()=>{if(LOCK)return;const ok=os[i]==q[2];rec(id,'Müşteri sorusu: '+q[1],ok,q[5]);b.classList.add(ok?'good':'bad');ok?sfx.ok():sfx.no();talk(`<b>${ok?'Doğru.':'Hayır, doğrusu: '+q[2]+'.'}</b> ${q[5]}`,ok?'ok':'no');next($('.act'),()=>result(ok),'Parayı al')})}
function result(tip){const o=ord(G.id),n=G.sat>=90?3:G.sat>=65?2:1,pay=Math.round(o.pay*G.sat/1000)*10,tp=tip?150:0,bon=SV.up.tabela?Math.round(pay*.02)*10:0,rent=(SV.shops.length-(isOpen(o.ch)?1:0))*RENT,L=Object.values(G.log),good=L.filter(x=>x.ok).length,miss=L.filter(x=>!x.ok);
 SV.money+=pay+tp+bon+rent;const can=CH.filter(c=>!isOpen(c[0])&&SHOP[c[0]][1]<=SV.money);SV.done[o.id]=Math.max(SV.done[o.id]||0,n);G.ex[0]+=good;G.ex[1]+=L.length;const last=G.qi>=G.q.length-1,ex=G.exam&&last,score=Math.round(G.ex[0]/G.ex[1]*100);
 if(last)SV.cur=null;else{G.qi++;const k=G.q[G.qi];SV.cur={...JSON.parse(JSON.stringify(G)),id:k,i:-1,t:0,sat:100,log:{},wr:0,pos:'dukkan',seed:OR.findIndex(x=>x.id==k)+1};G.qi--}save();top();sfx.cash();
 const v=document.createElement('div');v.className='veil';v.innerHTML=`<div class="card" role="dialog" aria-label="Sipariş sonucu"><div class="big">${prod(o.id)}<div><h2>${ex?`Prova notun: ${score}/100`:o.n+' teslim edildi'}</h2><div class="stars" aria-label="${n} yıldız">${'★'.repeat(n)+'☆'.repeat(3-n)}</div></div></div><dl><dt>Ödeme</dt><dd>${tl(pay)}</dd><dt>Bahşiş</dt><dd>${tl(tp)}</dd>${bon?`<dt>Işıklı tabela primi</dt><dd>${tl(bon)}</dd>`:''}${rent>0?`<dt>Diğer şubelerin geliri</dt><dd>${tl(rent)}</dd>`:''}<dt><b>Kasa</b></dt><dd>${tl(SV.money)}</dd><dt>İlk denemede doğru</dt><dd>${good}/${L.length}</dd></dl>${can.length?`<p class="can">Yeni dükkân açacak paran var: ${can.map(c=>SHOP[c[0]][0]).join(', ')}.</p>`:''}${miss.length?`<h3>Bu siparişte takıldıkların</h3><ul class="miss">${miss.map(m=>`<li><b>${m.n}</b>${m.why}</li>`).join('')}</ul>`:'<p><b>Hiç takılmadan bitirdin.</b></p>'}<div class="row"><button class="btn" id="go">${last?'Dükkâna dön':'Sıradaki müşteri'}</button>${last&&!G.exam?`<button class="btn w" id="ag">Aynısını tekrar yap</button>`:''}</div></div>`;
 document.body.append(v);$('#go').focus();$('#go').onclick=()=>{v.remove();if(last)menu();else{G.qi++;newOrder()}};if($('#ag'))$('#ag').onclick=()=>{v.remove();start([o.id])}}
/* defter */
function book(ch){if($('.veil'))return;const v=document.createElement('div');v.className='veil';document.body.append(v);const close=()=>{v.remove();$('#bk').focus()};
 const d=k=>{v.innerHTML=`<div class="card book" role="dialog" aria-label="Defter"><div class="tabs">${CH.map(([id,n])=>`<button class="${id==k?'on':''}" data-k="${id}">${n}</button>`).join('')}<button class="btn s" id="cl">Kapat</button></div><div class="page">${BOOK[k]}</div></div>`;$$('[data-k]',v).forEach(b=>b.onclick=()=>d(b.dataset.k));$('#cl').onclick=close};d(ch);$('#cl').focus();v.onclick=e=>{if(e.target==v)close()}}
addEventListener('keydown',e=>{if(e.key=='Escape'&&$('.book')){$('.veil').remove();return}if(e.key=='Escape'&&$('.veil')&&$('.veil').close){$('.veil').close();return}if(e.metaKey||e.ctrlKey||$('.veil'))return;if(keyH)keyH(e)});
menu();
