/* ================= DÜKKÂNLAR VE GELİŞTİRMELER ================= */
/* ad, fiyat, tente rengi, duvar rengi, duvar çizgisi */
const SHOP={
 dokme:['Dökümcü',0,'#e4502b','#d9a958','#b98a42'],
 celik:['Çelikçi',1500,'#4c7f96','#a9bcc0','#8aa0a5'],
 alum:['Alüminyumcu',2000,'#8fa3ab','#cfd6cf','#b0bab1'],
 bakir:['Bakırcı',2500,'#c96a35','#dca27a','#bd8159'],
 sinif:['Bıçakçı ve paslanmazcı',2000,'#2f7f86','#9cc4be','#7da9a3'],
 toz:['Toz metalci',2500,'#8c5a86','#cbb3c6','#ac91a7'],
 dunya:['Dünya ticaret ofisi',8000,'#2d8a5c','#a8cba0','#88ae80'],
 modern:['Teknopark',10000,'#4b5fb0','#aab6dc','#8b98c2']};
const UP=[
 ['kamyon','Turbo motor',2000,'Kamyon haritada iki kat hızlı gider.'],
 ['kahve','Ustaya kahve makinesi',2500,'Her siparişte ustaya ilk sorun ücretsiz olur.'],
 ['tabela','Işıklı tabela',3000,'Her siparişin ödemesi %20 artar. Dükkânda tabelan yanar.'],
 ['sabir','Rahat koltuk',3500,'Müşteri beklerken keyfi yerinde olur, memnuniyet %30 daha az düşer.'],
 ['cicek','Salon bitkisi',600,'Yalnızca süs. Tezgâhın yanında durur.'],
 ['kedi','Dükkân kedisi',1500,'Yalnızca süs. Bütün gün tezgâhta oturur.'],
 ['altin','Altın kamyon',5000,'Yalnızca süs. Haritada herkes seni tanır.']];
const RENT=100;
const catArt=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M70 96Q104 92 98 60Q94 50 88 58Q92 82 66 84Z" fill="#e39a3b"/><path d="M22 98Q18 56 46 52Q76 54 76 98Z" fill="#e39a3b"/><path d="M22 20L30 34H54L62 20L66 44Q62 62 42 62Q22 62 18 44Z" fill="#e39a3b"/><path d="M34 98V80M58 98V80" fill="none"/></g><g fill="${INK}"><circle cx="33" cy="43" r="3.6"/><circle cx="51" cy="43" r="3.6"/><path d="M39 49h6l-3 4z"/></g>`;
const plantArt=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M50 70Q18 60 14 24Q44 30 50 70Z" fill="#4fa564"/><path d="M50 70Q82 58 88 20Q56 28 50 70Z" fill="#3f8d54"/><path d="M50 70Q34 36 50 4Q66 36 50 70Z" fill="#5fb974"/><path d="M28 68H72L66 98H34Z" fill="#c9622f"/></g>`;
/* dükkân cephesi */
function front(ch,locked){const [n,,col,wall]=SHOP[ch],id=OR.find(o=>o.ch==ch).id;let st='';for(let i=0;i<6;i++)st+=`<path d="M${14+i*22} 44L${10+i*23.4} 66Q${21.7+i*23.4} 78 ${33.4+i*23.4} 66L${36+i*22} 44Z" fill="${i%2?'#fbfdfc':col}"/>`;
 return`<svg class="front" viewBox="0 0 160 130" stroke="${INK}" stroke-width="4" stroke-linejoin="round" aria-hidden="true"><rect x="16" y="44" width="128" height="82" fill="${wall}"/><rect x="30" y="10" width="100" height="34" rx="5" fill="${col}"/><g transform="translate(66 13) scale(.28)">${PR[id]}</g>${st}<rect x="28" y="80" width="62" height="34" fill="#a9dbe4"/><rect x="104" y="78" width="28" height="48" fill="#7a5529"/>${locked?`<g><path d="M20 78H140V126H20Z" fill="#8d9a9b"/><path d="M20 90H140M20 102H140M20 114H140" stroke-width="3"/><rect x="66" y="92" width="28" height="22" rx="4" fill="#f2bf3b"/><path d="M71 92V84Q71 76 80 76Q89 76 89 84V92" fill="none"/></g>`:''}</svg>`}
const isOpen=ch=>SV.shops.includes(ch);
/* dükkân içi: duvar, tabela, süsler */
function shopTop(ch){const [n,,col,w,l]=SHOP[ch];return`<div class="shop" style="--w1:${w};--w2:${l}"><div class="shopbg"></div><div class="board ${SV.up.tabela?'neon':''}" style="--sc:${col}">${n}</div>`}
const deco=()=>`<div class="deco">${SV.up.cicek?`<svg viewBox="0 0 100 100">${plantArt}</svg>`:''}${SV.up.kedi?`<svg viewBox="0 0 110 100">${catArt}</svg>`:''}</div>`;
const lack=p=>p>SV.money?`${tl(p-SV.money)} daha lazım`:'';
/* menüdeki dükkân başlığı */
const shopHead=(id,n,d)=>{const s=SHOP[id],op=isOpen(id),k=lack(s[1]);return`<header>${front(id,!op)}<div class="sh"><h2>${s[0]}</h2><span><b>${n}.</b> ${d}</span></div>${op?`<button class="btn w s" data-ch="${id}">Tüm vardiya</button>`:`<div class="buy"><button class="btn y" data-buy="${id}" ${k?'disabled':''}>Dükkânı aç: ${tl(s[1])}</button>${k?`<small>${k}</small>`:''}</div>`}</header>`};
function buyShop(id){const p=SHOP[id][1];if(isOpen(id)||SV.money<p)return;SV.money-=p;SV.shops.push(id);save();sfx.cash();menu();
 const o=OR.find(o=>o.ch==id),v=document.createElement('div');v.className='veil';v.innerHTML=`<div class="card open" role="dialog" aria-label="Yeni dükkân">${front(id)}<h2>${SHOP[id][0]} açıldı!</h2><p>${OR.filter(o=>o.ch==id).length} yeni sipariş seni bekliyor. Bu şube, başka dükkânlarda bitirdiğin her siparişte de sana ${tl(RENT)} kazandırır.</p><div class="row"><button class="btn" id="fst">İlk müşteriyi al</button><button class="btn w" id="ltr">Sonra</button></div></div>`;
 document.body.append(v);$('#fst').focus();v.close=()=>{v.remove()};$('#ltr').onclick=v.close;$('#fst').onclick=()=>{v.remove();start([o.id])}}
function upDlg(){if($('.veil'))return;const v=document.createElement('div');v.className='veil';document.body.append(v);v.close=()=>{v.remove();menu()};
 const draw=()=>{v.innerHTML=`<div class="card" role="dialog" aria-label="Geliştirmeler"><h2>Geliştirmeler</h2><p>Kasanda <b>${tl(SV.money)}</b> var. Aldıkların bütün dükkânlarında geçerli.</p><ul class="miss">${UP.map(([k,n,p,d])=>`<li class="ow"><span><b>${n}</b>${d}</span>${SV.up[k]?'<b class="own">Sende var</b>':`<div class="buy"><button class="btn y s" data-u="${k}" ${lack(p)?'disabled':''}>${tl(p)}</button>${lack(p)?`<small>${lack(p)}</small>`:''}</div>`}</li>`).join('')}</ul><button class="btn w" id="uc">Kapat</button></div>`;
  $('#uc').onclick=v.close;$('#uc').focus({preventScroll:true});$$('[data-u]',v).forEach(b=>b.onclick=()=>{const u=UP.find(x=>x[0]==b.dataset.u);if(SV.up[u[0]]||SV.money<u[2])return;SV.money-=u[2];SV.up[u[0]]=1;save();sfx.cash();top();draw()})};draw()}
/* ustaya sorma bedeli */
const askCost=()=>{if(SV.up.kahve&&!G.help){toast('Usta kahvesini içiyor, bu ücretsiz',1)}else hit(5)};
const askLbl=()=>SV.up.kahve&&!G.help?'Ustaya sor (ücretsiz)':'Ustaya sor (−5)';
