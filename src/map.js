/* ================= HARİTA ================= */
const MW=1600,MH=990,MY=423,RH=228;
/* istasyon: [satır, x] */
const POS={maden:[0,190],kirma:[0,500],flotasyon:[0,700],lic:[0,900],filtre:[0,1100],coktur:[0,1300],sx:[0,1500],
 kalsin:[1,100],yuksek:[1,300],izabe:[1,500],konvertor:[1,700],anotf:[1,900],tuz:[1,1100],rafine:[1,1300],kazanim:[1,1500],
 dukkan:[2,100],ergit:[2,300],pota:[2,500],vakum:[2,700],kum:[2,900],surekli:[2,1100],hadde:[2,1300],dovme:[2,1500],
 atom:[3,100],karistir:[3,300],pres:[3,500],debind:[3,700],sinter:[3,900],emdir:[3,1100],isil:[3,1300],lab:[3,1500],
 dri:[4,90],kavurma:[4,267],kroll:[4,444],var:[4,621],galvaniz:[4,798],ekstruzyon:[4,975],basinc:[4,1152],hassas:[4,1329],lazer:[4,1510]};
const EXR=4,rowY=r=>r*RH+(r>3?92:0);let MB=0;const isExt=()=>!!(G&&CH.find(c=>c[0]==ord(G.id).ch)[3]);
/* bölge: ad, satır, x1, x2, zemin, isim x'i */
const REG=[['Maden dağları',0,0,800,'#b7a37c',600],['Hidrometalurji gölü',0,800,1600,'#8fc7b2',1200],['Pirometalurji vadisi',1,0,1000,'#d19a72',670],['Elektrik santrali',1,1000,1600,'#d6cb7c',1200],
 ['Çarşı',2,0,200,'#e3b56b',100],['Çelik mahallesi',2,200,800,'#a5b8b7',500],['Şekillendirme sanayisi',2,800,1600,'#bcb68c',1200],['Toz metalurjisi çölü',3,0,1200,'#e8cb8e',600],['Laboratuvar tepesi',3,1200,1600,'#a6cc9b',1400]];
const LINK=[[400,1000,1400],[200,800,1400],[200,800,1200],[533,1063]];
const roadY=(row,x)=>rowY(row)+206+9*Math.sin(x/150+row*1.7);
const linkX=(k,y)=>k+7*Math.sin(y/45);
/* iki istasyon arası yol noktaları */
function routePts(a,b){
 const [ra,xa]=POS[a],[rb,xb]=POS[b],P=[[xa,roadY(ra,xa)]];let r=ra,x=xa;
 const along=to=>{const n=Math.max(1,Math.round(Math.abs(to-x)/20)),s=x;for(let i=1;i<=n;i++){const q=s+(to-s)*i/n;P.push([q,roadY(r,q)])}x=to};
 while(r!=rb){const d=rb>r?1:-1,L=LINK[Math.min(r,r+d)],k=[...L].sort((m,n)=>Math.abs(m-x)+Math.abs(m-xb)-Math.abs(n-x)-Math.abs(n-xb))[0];
  const y1=roadY(r,k),y2=roadY(r+d,k);along(k);for(let i=1;i<12;i++){const y=y1+(y2-y1)*i/12;P.push([linkX(k,y)-(linkX(k,y1)*(1-i/12)+linkX(k,y2)*i/12)+k,y])}
  P.push([k,y2]);r+=d}
 along(xb);return P}
const pd=P=>'M'+P.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');
const two=n=>{if(n.length<15)return[n];const w=n.split(' ');if(w.length<2)return[n];let best=1,m=99;for(let i=1;i<w.length;i++){const v=Math.max(w.slice(0,i).join(' ').length,w.slice(i).join(' ').length);if(v<m){m=v;best=i}}return[w.slice(0,best).join(' '),w.slice(best).join(' ')]};
const tree=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-8" width="6" height="12" fill="#6b4a2a"/><path d="M0 -44L18 -8H-18Z" fill="#3f7d58"/><path d="M0 -44L18 -8H4Z" fill="#2f6547"/></g>`;
const peak=(x,y,s)=>`<path d="M${x-s} ${y}L${x} ${y-s*1.05}L${x+s} ${y}Z" fill="#8c7d63"/><path d="M${x} ${y-s*1.05}L${x+s} ${y}H${x+s*.15}Z" fill="#74674f"/><path d="M${x-s*.3} ${y-s*.73}L${x} ${y-s*1.05}L${x+s*.3} ${y-s*.73}L${x+s*.08} ${y-s*.62}L${x-s*.08} ${y-s*.76}Z" fill="#f4f7f5"/>`;
const pylon=(x,y)=>`<g fill="none" stroke="#5d5a3a" stroke-width="3"><path d="M${x-12} ${y}L${x} ${y-54}L${x+12} ${y}M${x-17} ${y-40}H${x+17}M${x-8} ${y-18}H${x+8}"/></g>`;
const shopArt=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="-58" y="-62" width="116" height="66" fill="#fbfdfc"/><path d="M-68 -62L-56 -94H56L68 -62Z" fill="var(--shop)"/><path d="M-34 -62L-28 -94M0 -62V-94M34 -62L28 -94" stroke="#fff" stroke-width="9"/><rect x="-46" y="-46" width="46" height="32" fill="#a9dbe4"/><rect x="14" y="-46" width="28" height="50" fill="#7a5529"/></g>`;
const truckArt=`<g transform="scale(1)" stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path class="cargo" d="M-40 -30Q-14 -54 12 -30Z" fill="var(--batch)"/><rect x="-44" y="-32" width="58" height="26" rx="3" fill="var(--trk)"/><path d="M14 -6V-28H30L42 -16V-6Z" fill="var(--cab)"/><path d="M22 -23H29L35 -16H22Z" fill="#cfeaf0" stroke-width="2.5"/><circle cx="-28" cy="-4" r="9" fill="${INK}"/><circle cx="-6" cy="-4" r="9" fill="${INK}"/><circle cx="29" cy="-4" r="9" fill="${INK}"/></g>`;
const MAPBG=[];
function mapBg(ext){
 const ei=ext?1:0;if(MAPBG[ei])return MAPBG[ei];const R=rng(77);let o=`<rect x="-1600" y="-1200" width="4800" height="3400" fill="#7fae74"/>${ext?`<rect x="-1600" y="922" width="4800" height="1400" fill="#5fb0cc"/><path d="M120 962q18 -9 36 0t36 0M760 968q18 -9 36 0t36 0M1300 960q18 -9 36 0t36 0" fill="none" stroke="#cfeaf0" stroke-width="4" stroke-linecap="round"/>`:''}`;
 const RG=ext?[...REG,['Dünya adası',4,0,1600,'#e9d3a0',800]]:REG;
 RG.forEach(([n,row,a,b,col])=>{const y=rowY(row)+(row?-4:-1200),y2=rowY(row)+RH-4,L=a?a:-40,Q=b<MW?b:MW+40;let d=`M${L} ${y}`;for(let x=L;x<Q;x+=50)d+=`Q${x+25} ${y+(R()*14-7)} ${Math.min(Q,x+50)} ${y}`;
  for(let q=y<0?0:y;q<y2-10;q+=56)d+=`Q${Q+(R()*22-11)} ${q+28} ${Q} ${Math.min(y2,q+56)}`;for(let x=Q;x>L;x-=50)d+=`Q${x-25} ${y2+(R()*14-7)} ${Math.max(L,x-50)} ${y2}`;o+=`<path d="${d}Z" fill="${col}"/>`});
 o+=`<path d="M800 -1200V8Q850 34 910 22T1040 30T1180 22T1330 32T1480 20T1640 40L1700 230L1850 260V-1200Z" fill="#5fb0cc"/><path d="M850 4q18 -9 36 0t36 0M1330 8q18 -9 36 0t36 0" fill="none" stroke="#cfeaf0" stroke-width="4" stroke-linecap="round"/>`;
 o+=peak(60,150,80)+peak(330,150,88)+peak(410,60,58)+peak(20,60,60)+peak(200,96,96)+peak(790,54,44);
 const roads=[];for(let r=0;r<(ext?5:4);r++){const P=[];for(let x=r==4?20:r?-30:120;x<=1560;x+=20)P.push([x,roadY(r,x)]);roads.push(pd(P))}
 LINK.slice(0,ext?4:3).forEach((L,r)=>L.forEach(k=>{if(r==3)o+=`<path d="M${k-24} 916V1002M${k+24} 916V1002" stroke="#8a5a34" stroke-width="9"/>`;const y1=roadY(r,k),y2=roadY(r+1,k),P=[[k,y1]];for(let i=1;i<12;i++){const y=y1+(y2-y1)*i/12;P.push([linkX(k,y)-(linkX(k,y1)*(1-i/12)+linkX(k,y2)*i/12)+k,y])}P.push([k,y2]);roads.push(pd(P))}));
 const all=roads.join('');o+=`<path d="${all}" fill="none" stroke="${INK}" stroke-width="31" stroke-linecap="round" stroke-linejoin="round"/><path d="${all}" fill="none" stroke="#66716f" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="${all}" fill="none" stroke="#f3e3a0" stroke-width="2.5" stroke-dasharray="13 13"/>`;
 [[600,174],[1000,176],[1200,170],[1400,176],[1200,400],[1600,400],[1000,630],[1200,626],[1600,630],[1400,860],[1590,862],[1196,640]].forEach(([x,y])=>o+=tree(x,y,.8+R()*.25));
 for(let i=0;i<60;i++){const l=i%2,x=l?-60-R()*500:1660+R()*500,y=260+R()*(ext?620:760);o+=tree(x,y,.9+R()*.5)}for(let i=0;i<(ext?0:40);i++)o+=tree(R()*1600,975+R()*220,.9+R()*.5);
 o+=pylon(1200,320)+pylon(1400,322)+`<path d="M1183 280Q1290 304 1383 282M1417 282Q1500 300 1640 276" fill="none" stroke="#5d5a3a" stroke-width="2"/>`;
 o+=`<g fill="none" stroke="#caa866" stroke-width="4" stroke-linecap="round">${[[380,730],[600,800],[400,815],[985,735],[1000,850],[590,725]].map(([x,y])=>`<path d="M${x-26} ${y}Q${x} ${y-16} ${x+26} ${y}"/>`).join('')}</g>`;
 RG.forEach(([n,row,,,,x])=>o+=`<text x="${x}" y="${rowY(row)+25}" class="rg">${n}</text>`);
 return MAPBG[ei]=o}
function mapPin(k,badge){
 const [row,x]=POS[k],y=rowY(row),shop=k=='dukkan',L=two(shop?SHOP[ord(G.id).ch][0]:ST[k].n),w=Math.max(...L.map(s=>s.length))*11.4+22,h=L.length*21+9,py=roadY(row,x)-33-h,hh=py-y-34;
 return`<g class="mp" ${shop?'':`data-s="${k}" tabindex="0" role="button" aria-label="${ST[k].n}"`}>${shop?'':`<title>${ST[k].d}</title>`}<rect x="${x-92}" y="${y+30}" width="184" height="${py+h-y-26}" fill="transparent"/><ellipse class="pad" cx="${x}" cy="${py-4}" rx="82" ry="15"/>${shop?`<g transform="translate(${x} ${py-4}) scale(.95)">${shopArt}</g>`:`<svg x="${x-80}" y="${y+34}" width="160" height="${hh}" viewBox="${k=='maden'?'195 190 560 170':'180 0 540 360'}" stroke="${INK}" stroke-width="8" stroke-linejoin="round" preserveAspectRatio="xMidYMax meet">${k=='maden'?rock(300,350,100,'#c9703f')+'</g>'+rock(500,354,90,'#2f9d72')+'</g>'+rock(665,350,72,'#9b3f34')+'</g>':SM[k]()}</svg>`}<rect class="plate" x="${x-w/2}" y="${py}" width="${w}" height="${h}" rx="7"/>${L.map((s,i)=>`<text class="pt" x="${x}" y="${py+21+i*21}">${s}</text>`).join('')}${badge?`<g class="bdg"><circle cx="${x+64}" cy="${y+52}" r="17"/><text x="${x+64}" y="${y+59}">${badge}</text></g>`:''}</g>`}
function mapSvg(done,at,col){
 const [r,x]=POS[at],ext=isExt();MB=r>3?MBX:0;
 return`<svg class="map" viewBox="0 ${MY+MB-MH/2} ${MW} ${MH}" preserveAspectRatio="xMidYMid meet" style="--batch:${col};--shop:${SHOP[ord(G.id).ch][2]};--trk:${SV.up.altin?'#f0c22e':'#e4502b'};--cab:${SV.up.altin?'#fbe48a':'#f2bf3b'}">${mapBg(ext)}<path class="trail" d=""/>${Object.keys(POS).filter(k=>ext||POS[k][0]<4).map(k=>mapPin(k,done[k])).join('')}<g class="truck" transform="translate(${x} ${roadY(r,x)+5})"><g class="tf" transform="scale(.84)"><g>${truckArt}</g></g></g></svg>`}
const MBX=318;
function pan(svg,to){const a=MB,t0=performance.now();cancelAnimationFrame(raf);const f=n=>{const q=calm()?1:Math.min(1,Math.max(0,(n-t0)/450));MB=a+(to-a)*(1-(1-q)*(1-q));cam(svg,0,MW/2,MY);if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* görünüm kutusu: k=0 tüm harita, k=1 noktaya yakın */
function cam(svg,k,x,y){const w=MW-(MW-760)*k,h=w*MH/MW,cx=MW/2+(x-MW/2)*k,cy=MY+MB+(y-70-MY-MB)*k;svg.setAttribute('viewBox',`${cx-w/2} ${cy-h/2} ${w} ${h}`)}
/* kamyonu sürer; bitince fn. Sürerken tıklarsan yolu atlar. */
function drive(svg,a,b,fn,zoom=1){
 const P=routePts(a,b),D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));
 const tot=D[D.length-1],T=calm()||!tot?1:Math.min(2300,750+tot*.95)*(SV.up.kamyon?.5:1),tr=$('.truck',svg),tf=$('.tf',svg),t0=performance.now();let i=1,skip=0,flip=1,pu=0;
 $('.trail',svg).setAttribute('d',tot?pd(P):'');tr.parentNode.append(tr);tr.classList.add('go');svg.addEventListener('pointerdown',()=>skip=1);
 const step=n=>{let q=skip?1:Math.min(1,Math.max(0,(n-t0)/T));const e=q<.5?2*q*q:1-2*(1-q)*(1-q),d=e*tot;while(i<P.length-1&&D[i]<d)i++;const s=P[i-1]||P[0],z=P[i]||P[0],f=D[i]>D[i-1]?(d-D[i-1])/(D[i]-D[i-1]):1,x=s[0]+(z[0]-s[0])*f,y=s[1]+(z[1]-s[1])*f;
  if(Math.abs(z[0]-s[0])>4)flip=z[0]<s[0]?-1:1;tr.setAttribute('transform',`translate(${x} ${y+5})`);tf.setAttribute('transform',`scale(${flip*.84} .84)`);
  if(zoom)cam(svg,Math.sin(Math.min(1,q*1.6)*Math.PI/2)*.92,x,y);if(n-pu>150&&q<1){pu=n;beep(62+Math.random()*10,.14,'sawtooth',.025)}
  if(q<1)raf=requestAnimationFrame(step);else{tr.classList.remove('go');fn()}};
 raf=requestAnimationFrame(step)}
function zoomOut(svg,at){const [r,x]=POS[at];MB=r>3?MBX:0;if(calm())return cam(svg,0,x,0);const y=roadY(r,x),t0=performance.now();cam(svg,.92,x,y);const f=n=>{const q=Math.min(1,Math.max(0,(n-t0)/650));cam(svg,.92*(1-q)*(1-q),x,y);if(q<1)raf=requestAnimationFrame(f)};raf=requestAnimationFrame(f)}
