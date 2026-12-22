/* ================= DERS VERİSİ =================
   Kaynak: Ders Notları Genişletilmiş.pdf. "ek" işaretli olanlar notlarda yok, dışarıdan eklendi. */
const HALLS=[
 ['saha','Doğa ve cevher hazırlama',['maden','kirma','flotasyon']],
 ['hidro','Hidrometalurji (sulu çözelti)',['lic','filtre','coktur','sx']],
 ['piro','Pirometalurji (yüksek sıcaklık)',['kalsin','yuksek','izabe','konvertor','anotf']],
 ['elek','Elektroliz',['tuz','rafine','kazanim']],
 ['celik','Ergitme ve pota',['ergit','pota','vakum']],
 ['sekil','Şekillendirme',['kum','surekli','hadde','dovme']],
 ['toz','Toz metalurjisi',['atom','karistir','pres','debind','sinter','emdir']],
 ['isil','Isıl işlem ve laboratuvar',['isil','lab']]
];
const ST={
 maden:{n:'Maden sahası',d:'Cevherin ya da hurdanın toplandığı yer. Her üretim buradan başlar.'},
 kirma:{n:'Kırma ve öğütme',d:'Cevheri küçültür ki mineral serbest kalsın ve yüzey alanı artsın.'},
 flotasyon:{n:'Flotasyon',d:'Sülfürlü mineralleri köpükle yüzdürüp zenginleştirir.'},
 lic:{n:'Liç tankı',d:'Öğütülmüş cevherdeki metali bir çözeltiye alır.'},
 filtre:{n:'Filtre presi',d:'Sıvı ile katıyı birbirinden ayırır.'},
 coktur:{n:'Çöktürme tankı',d:'Çözünmüş maddeyi katı kristal olarak geri çıkarır.'},
 sx:{n:'Solvent ekstraksiyon',d:'Liç çözeltisindeki bakırı seçici olarak ayırıp derişik hale getirir.'},
 kalsin:{n:'Kalsinasyon fırını',d:'Katıyı ergitmeden ısıtıp suyunu uçurur, oksit elde eder.'},
 yuksek:{n:'Yüksek fırın',d:'Demir cevherini kok ile indirgeyip sıvı pik demir verir.'},
 izabe:{n:'Ergitme (izabe) fırını',d:'Bakır konsantresini ergitip mat ve cüruf olarak ayırır.'},
 konvertor:{n:'Konvertör',d:'Mata hava üfleyip demiri ve kükürdü yakar, blister bakır verir.'},
 anotf:{n:'Ateşte rafinasyon',d:'Blister bakırı temizleyip anot olarak döker.'},
 tuz:{n:'Ergimiş tuz elektrolizi',d:'Alüminadan sıvı alüminyum üretir (Hall-Héroult).'},
 rafine:{n:'Elektrolitik rafinasyon',d:'Saf olmayan metal anodu çözüp katotta saf metal toplar.'},
 kazanim:{n:'Elektrokazanım',d:'Çözeltideki metali çözünmeyen anotla katotta toplar.'},
 ergit:{n:'Ergitme ve alaşım fırını',d:'Metali ergitir, karbonu ve alaşım elementlerini ayarlar.'},
 pota:{n:'Pota fırını (LF)',d:'Fırından alınmış sıvı metalin bileşimini ve temizliğini ayarlar.'},
 vakum:{n:'Vakum ünitesi (VD/RH)',d:'Sıvı çelikte çözünmüş gazları vakumla uzaklaştırır.'},
 kum:{n:'Kalıba döküm',d:'Sıvı metali kalıba döküp parçanın şeklini verir.'},
 surekli:{n:'Sürekli döküm',d:'Sıvı metalden kesintisiz slab, blum veya kütük çıkarır.'},
 hadde:{n:'Haddehane',d:'Katı metali merdaneler arasında inceltir ya da çubuk ve tel yapar.'},
 dovme:{n:'Dövme çekici',d:'Sıcak katı metali darbeyle şekillendirir.'},
 atom:{n:'Toz üretimi',d:'Metali toza çevirir.'},
 karistir:{n:'Toz karıştırıcı',d:'Tozları ve katkıları homojen karıştırır.'},
 pres:{n:'Pres',d:'Tozu kalıpta sıkıştırıp yeşil parça yapar.'},
 debind:{n:'Bağlayıcı giderme',d:'Yağlayıcı ve bağlayıcıyı yavaş ısıtarak uzaklaştırır.'},
 sinter:{n:'Sinterleme fırını',d:'Tozları birbirine difüzyonla bağlar.'},
 emdir:{n:'Yağ emdirme',d:'Gözenekli parçanın gözeneklerine yağ doldurur.'},
 isil:{n:'Isıl işlem fırını',d:'Katı parçanın iç yapısını ısıtma ve soğutmayla değiştirir.'},
 lab:{n:'Laboratuvar',d:'Bitmiş parçayı kontrol eder.'}
};
const ORES={
 hematit:['Hematit','Fe₂O₃','#9b3f34','demir cevheri. İçinden demir çıkar.'],
 boksit:['Boksit','Al(OH)₃ içerir','#c9703f','alüminyum cevheri.'],
 kalkopirit:['Kalkopirit','CuFeS₂','#c9a63a','sülfürlü bakır cevheri. Pirometalurji yoluna gider.'],
 malakit:['Malakit','karbonatlı Cu','#2f9d72','karbonatlı bakır cevheri. Asitle çözünür, hidrometalurjiye uygundur.'],
 kasiterit:['Kasiterit','SnO₂','#5b4a44','kalay cevheri.'],
 sfalerit:['Sfalerit','ZnS','#8a7a3c','çinko cevheri.'],
 kuvars:['Kuvars','SiO₂','#d9dfe0','silis. Metal değil, cüruf yapıcı olarak kullanılır.'],
 hurda:['Çelik hurdası','geri dönüşüm','#7f939b','ergitilip yeniden çelik yapılır.']
};
const MATS={
 gri:['Gri dökme demir','lamel grafitlidir: titreşim sönümler, kolay işlenir, basmaya dayanır ama çekmede gevrektir'],
 beyaz:['Beyaz dökme demir','karbonu sementittir: çok sert ve gevrektir, aşınma parçalarında kullanılır'],
 sfero:['Küresel (sfero) dökme demir','küre grafitlidir: sünekliği yüksektir, krank mili ve boru yapılır'],
 temper:['Temperli dökme demir','beyaz dökme demirin tavlanmasıyla olur, rozet grafitlidir, boru bağlantılarında kullanılır'],
 dusukC:['Düşük karbonlu çelik','karbonu 0,2 altındadır: sünek ve kaynaklanabilir'],
 yuksekC:['Yüksek karbonlu çelik','karbonu 0,5 üstündedir: perlit ve sementiti çok, sert ve mukavemetlidir'],
 alasim:['Düşük alaşımlı çelik (4140)','toplam alaşımı kabaca %5 altındadır: sertleşebilirliği ve tokluğu yüksektir'],
 ost:['Östenitik paslanmaz (304)','18Cr 8Ni içerir: YMK, sünek ve manyetik değildir'],
 fer:['Ferritik paslanmaz (430)','%15–20 Cr içerir: HMK ve manyetiktir'],
 mar:['Martenzitik paslanmaz (420)','karbonu daha fazladır, su verilerek sertleştirilir'],
 takim:['Takım çeliği','yüksek C ile W, Mo, V, Cr içerir: sert karbürler sıcakta da sert kalmasını sağlar'],
 al:['Alüminyum','hafiftir, boksitten üretilir'],
 cu:['Katot bakır (%99,99)','elektrik iletkenliği çok yüksektir'],
 anotcu:['Anot bakır (%99,5)','saflığı yetersizdir, iletkenliği düşer'],
 pirinc:['Pirinç','bakır ile çinko alaşımıdır'],
 bronz:['Bronz','bakır ile kalay alaşımıdır'],
 tmbronz:['Gözenekli bronz (toz metalurjisi)','gözeneklerine yağ emdirilir, kendinden yağlamalıdır'],
 tmfiltre:['Gözenekli toz metal','gözenekliliği kontrol edilebilir, yüksek sıcaklık filtresi olur'],
 wcco:['WC-Co sert metal','volfram karbürü kobaltla bağlar, dökümle yapılamaz'],
 tmcelik:['Toz metal çelik','seri üretimde az talaşla net şekle yakın parça verir'],
 super:['Süper alaşım tozu (HIP)','inert gazla atomize edilir, HIP ile gözenekleri kapatılır']
};
/* --- görev kurucuları --- ilk seçenek doğrudur, oyunda karıştırılır */
const P=(c,n,q,opts,tip,why,x)=>({k:'pick',c,n,q,opts,tip,why,...x});
const T=(c,n,q,lo,hi,max,tip,why,x)=>({k:'temp',c,n,q,lo,hi,max,tip,why,...x});
const H=(q,verb,lo,hi,label,why,x)=>({k:'hold',q,verb,lo,hi,label,why,...x});
const M=(c,n,q,els,tip,why)=>({k:'mix',c,n,q,els,tip,why});
const SL=(c,n,q,slots,chips,tip,why)=>({k:'slots',c,n,q,slots,chips,tip,why});
const O=(c,n,q,seq,tip,why)=>({k:'order',c,n,q,seq,tip,why});
const S=(st,go,out,col,...tasks)=>({st,go,out,col,tasks});
const EK=' <i>(ek bilgi, notlarda yok)</i>';

const ore=(a,ratio,calc)=>S('maden','Önce hammadde lazım. Sahaya in.',ORES[a][0],ORES[a][2],{k:'ore',c:'cevher:'+a,n:'Cevher seçimi: '+ORES[a][0],a,ratio,calc,
 tip:`Bu iş için aradığın: <b>${ORES[a][0]}</b>, yani ${ORES[a][3]} ${calc}`,why:`${ORES[a][0]}: ${ORES[a][3]} ${calc}`});
const crush=(out,col)=>S('kirma','Koca kayalarla kimya yapılmaz. Önce boyut küçült.',out,col,
 H('Cevheri öğüt. Tane boyutu yeşil bölgeye gelince bırak.','Öğüt',58,78,'İncelik','Tane küçüldükçe yüzey alanı artar, çözelti ve kimyasallar minerale daha kolay ulaşır.'));
/* demir */
const bf=S('yuksek','Demir oksitten oksijeni sökmek gerek. En büyük, dikey fırına götür.','Sıvı pik demir','#ff9a2e',
 P('yf:kok','Yüksek fırında indirgeyici','Cevherin yanına ne yükleyeceksin?',[['Kok (karbon)'],['Alüminyum','Alüminyum deoksidan olarak potada kullanılır, burada çok pahalı kalır.'],['NaOH','NaOH boksit liçinde kullanılır.'],['Kriyolit','Kriyolit alüminyum elektrolizinin çözücüsüdür.']],
 'Demir oksitteki oksijeni karbon alır. Karbon kaynağı koktur.'+EK,'Kok hem yakıttır hem de demir oksidi indirger. Çıkan pik demirin karbonu yüksektir.'+EK));
const ironMelt=(kind,siLo,siHi,out)=>S('ergit','Demiri ergitip karbonunu ve silisyumunu ayarlayacağız.',out,'#ffab3d',
 M('dd:bilesim:'+kind,(kind=='beyaz'?'Beyaz':'Grafitli')+' dökme demir bileşimi','Karbonu ve silisyumu ayarla.',[['C',0,6,.1,2.2,4,'Dökme demirde karbon %2–4 arasındadır. Altı çelik olur (sınır yaklaşık %2,1).'],['Si',0,4,.1,siLo,siHi,kind=='beyaz'?'Silisyum fazla olursa karbon grafite döner, gri olur. Beyaz için silisyumu %1 civarında tut.':'Silisyum grafit oluşumunu destekler. %1–3 aralığının üst yarısına çık.']],
 kind=='beyaz'?'Dökme demir: %2–4 C, %1–3 Si. Beyaz için silisyum alt sınırda, %1 civarında kalmalı.':'Dökme demir: %2–4 C, %1–3 Si. Grafit istiyorsan silisyum yüksek (%2 ve üstü) olmalı.',
 'Karbon eşdeğeri: CE = %C + (%Si + %P)/3. Ötektik %4,3 C ve yaklaşık 1147 °C olduğu için ergimesi kolay, akıcılığı iyidir.'),
 T('dd:sicaklik','Dökme demir döküm sıcaklığı','Ocağı döküm sıcaklığına getir.',1350,1500,1800,'Ötektik 1147 °C. Kalıbı doldurana kadar soğuyacağı için bunun 200–350 °C üstüne çık: 1350–1500 °C.'+EK,'Dökme demir çelikten çok daha düşük sıcaklıkta ergir, dökümün sevilen malzemesi olması bundandır.'));
const castIron=(fast,out)=>S('kum','Bileşim tamam, sıvıyı kalıba dökme zamanı.',out,'#6b7a80',
 P('dd:soguma:'+(fast?'hizli':'yavas'),fast?'Sementit için soğuma hızı':'Grafit için soğuma hızı','Hangi kalıba döküp nasıl soğutacaksın?',
 fast?[['Metal kalıp, hızlı soğuma'],['Kum kalıp, yavaş soğuma','Yavaş soğumada karbonun grafite dönüşecek zamanı olur, gri dökme demir çıkar.'],['Isıtılmış kum kalıp, çok yavaş soğuma','Bu en çok grafit veren koşuldur.']]
 :[['Kum kalıp, yavaş soğuma'],['Metal kalıp, hızlı soğuma','Hızlı soğumada karbon sementit olarak kalır, beyaz dökme demir çıkar.'],['Su püskürtmeli kalıp','Çok hızlı soğur, sementit oluşur.']],
 fast?'Hızlı soğuma ve düşük Si sementit (Fe₃C) verir.':'Yavaş soğuma ve yüksek Si grafit verir.',
 fast?'Hızlı soğumada karbon grafite ayrılamaz, Fe₃C olarak kalır. Kırık yüzeyi beyaz görünür, adı oradan gelir.':'Yavaş soğumada karbon grafit olarak ayrılır.'),
 H('Kalıbı doldur. Çizgiye gelince bırak, taşırma.','Dök',82,94,'Kalıp doluluğu','Kalıp doldu, parça katılaştı.',{pour:1}));
const micro=(a,why)=>S('lab','Parça bitti gibi. Mikroskop altında doğru yapıyı görmeden teslim etme.','Kontrol edilmiş döküm','#6b7a80',
 {k:'micro',c:'mikro:'+a,n:'Mikroyapı: '+{lamel:'lamel grafit',sementit:'sementit',kure:'küre grafit',rozet:'rozet grafit'}[a],a,q:'Bu siparişte mikroskopta hangi yapıyı görmelisin?',
 tip:{lamel:'Gri dökme demirde grafit lamel (ince, kıvrık yaprak) şeklindedir.',sementit:'Beyaz dökme demirde grafit yoktur, açık renkli sementit ağı vardır.',kure:'Küresel dökme demirde grafit yuvarlak küreler halindedir.',rozet:'Temperli dökme demirde grafit, dağınık çiçek gibi rozetler halindedir.'}[a],why});
/* çelik */
const steelMelt=(els,q,tip,why,c,n)=>S('ergit','Metali ergitip bileşimi kuracağımız ocağa götür.','Sıvı çelik (kirli, gazlı)','#ffc04d',
 M(c,n,q,els,tip,why),
 T('celik:sicaklik','Çelik ergitme sıcaklığı','Ocağı çelik sıcaklığına çıkar.',1570,1680,1900,'Çelik yaklaşık 1500 °C üstünde tam sıvıdır. Fırından 1570–1680 °C arasında alınır.'+EK,'Çelik, dökme demirden daha az karbonlu olduğu için daha yüksek sıcaklıkta ergir.'));
const deox=P('pota:al','Oksijen giderme (deoksidasyon)','Çelikte çözünmüş oksijen var. Ne atarsın?',[['Alüminyum'],['Kireç (CaO)','CaO kükürdü giderir. Oksijeni almaz.'],['Argon','Argon inerttir, oksijenle tepkimeye girmez. Karıştırır.'],['Kok','Kok karbonu yükseltir, çelik bileşimi bozulur.']],
 'Oksijen giderme: 2[Al] + 3[O] → Al₂O₃. FeMn ve FeSi de deoksidandır.','2[Al] + 3[O] → Al₂O₃. Oksit cürufa yüzer, cüruf sıyrılır.',{fx:'spark'});
const desulf=P('pota:cao','Kükürt giderme','Kükürt yüksek çıktı. Cürufu nasıl kurarsın?',[['Bazik cüruf (CaO)'],['Asidik cüruf (SiO₂)','Kükürt giderme bazik cüruf ister. SiO₂ asidiktir.'],['Kükürde dokunma','Kükürt sünekliği ve tokluğu düşürür, sıcak kırılganlık yapar.'],['Magnezyum','Mg burada değil, küresel dökme demir modifikasyonunda kullanılır.']],
 '[S] + CaO → CaS + [O]. Bazik cüruf, düşük oksijen ve iyi karıştırma gerekir.','[S] + CaO → CaS + [O]. Bazik cüruf, düşük oksijen ve iyi karıştırma üçü birlikte gerekir.');
const argon=P('pota:ar','Homojenizasyon','Potanın altı sıcak, üstü soğuk; alaşım da dağılmamış. Alttan ne üflersin?',[['Argon'],['Oksijen','Çeliği yeniden oksitlersin, az önce giderdiğin oksijen geri gelir.'],['Hidrojen','Hidrojen çözünür ve iç çatlaklara (flake) yol açar.'],['Azot','Azot çözünür ve yaşlanma gevrekliği yapar.']],
 'Amaç homojen karışım ve sıcaklık. Gaz çelikle tepkimeye girmemeli, yani inert olmalı.','Argon inerttir. Kabarcıkları karıştırırken inklüzyonları da cürufa taşır.',{fx:'bub'});
const mang=P('pota:mn','Mn ne işe yarar','Bir miktar kükürt kaldı ve parça sıcak haddelenecek. Çatlamasın diye ne eklersin?',[['Mangan (Mn)'],['Fosfor (P)','P gevreklik verir, soğuk kırılganlık yapar. Düşük istenir.'],['Silisyum (Si)','Si oksidasyon direnci verir ama kükürdü bağlamaz.'],['Karbon (C)','C sertliği artırır, sıcak kırılganlığı önlemez.']],
 'Fe-FeS ötektiği ~988 °C’de ergir ve tane sınırında çatlatır. Bunun yerine yüksek sıcaklıkta ergiyen MnS oluşmalı.','Mn, kükürdü MnS olarak bağlar. FeS ötektiği oluşmaz, sıcak kırılganlık önlenir.');
const pota=(...t)=>S('pota','Çelik fırından çıktı ama kirli. İkincil çelik üretiminde bileşimi ve temizliği ayarlanır.','Temizlenmiş sıvı çelik','#ffc04d',...t);
const vak=S('vakum','Çözünmüş hidrojen ve azot hâlâ içeride. Basınçla ilgili bir ünite lazım.','Gazı alınmış sıvı çelik','#ffc04d',
 P('vakum:sieverts','Vakumla gaz giderme (Sieverts)','Hidrojenin çelikten çıkması için ne yaparsın?',[['Basıncı düşürürüm'],['Basıncı artırırım','[H] = K·√p(H₂). Basınç artarsa daha çok gaz çözünür.'],['Hidrojen üflerim','Kısmi basıncı artırırsın, çözünen hidrojen çoğalır.']],
 'Sieverts yasası: [H] = K·√p(H₂).','[H] = K·√p(H₂): basınç düşünce çözünen gaz azalır. Hidrojen flake çatlağına, azot yaşlanma gevrekliğine yol açar.',{fx:'bub'}));
const cc=(a,out,full)=>{const o={slab:['Slab (yassı kesit)','Slab yassıdır, levha ve sac olur.'],blum:['Blum (büyük kare kesit)','Blum büyük karedir, ray ve profil olur.'],kutuk:['Kütük (küçük kare kesit)','Kütük küçük karedir, inşaat demiri ve tel olur.']};
 const opts=[[o[a][0]],...Object.keys(o).filter(k=>k!=a).map(k=>o[k])];
 return S('surekli','Sıvı metali kesintisiz dökerek yarı ürüne çevir.',out,'#e06a2c',
 P('sd:'+a,'Sürekli döküm kesiti: '+a,'Bu ürün için hangi kesiti dökersin?',opts,'Slab → levha, sac. Blum → ray, profil. Kütük → inşaat demiri, tel.',o[a][1]+' İngot döküme göre verim yüksek, enerji düşük, yapı daha homojendir.'),
 ...(full?[O('sd:sira','Sürekli döküm hattı sırası','Hattı kur. Sıvı metalin geçtiği sırayla dokun.',['Pota','Tandiş','Su soğutmalı bakır kalıp','Su spreyi','Doğrultma','Kesme'],'Pota → tandiş → bakır kalıp (kabuk oluşur) → su spreyi → doğrultma → kesme.','Katı kabuk bakır kalıpta oluşur, su spreyi ikincil soğutmayı yapar.')]:[]))};
const roll=(out,lo,hi,mx,w)=>S('hadde','Yarı ürün hazır. Merdanelerden geçirip son kesite indir.',out,'#8c9ca2',
 T('hadde:'+lo,'Sıcak haddeleme sıcaklığı ('+w+')','Yarı ürünü sıcak hadde sıcaklığına getir.',lo,hi,mx,`${w} için ${lo}–${hi} °C aralığını kullan. Metal katı kalmalı.`+EK,'Sıcak haddede metal katıdır ama yumuşaktır, kolay şekil alır.'),
 H('Merdaneleri kapat. Kalınlık ölçüye gelince bırak.','Haddele',70,86,'Ezme','Ölçü tuttu.'));
const quench=(lo,hi,mat)=>[T('isil:'+mat,'Su verme sıcaklığı ('+mat+')','Parçayı östenitleme sıcaklığına çıkar.',lo,hi,1300,`${mat} için ${lo}–${hi} °C.`+EK,'Bu sıcaklıkta yapı östenite döner, karbon çözünür.'),
 P('isil:suverme','Martenzit nasıl oluşur','Şimdi nasıl soğutacaksın?',[['Hızla su ya da yağ ver'],['Fırının içinde yavaş soğut','Yavaş soğumada yumuşak yapı oluşur, sertleşmez.'],['Sıcak bekletmeye devam et','Bekletmek taneyi büyütür. Mukavemet de tokluk da düşer.']],
 'Martenzit hızlı soğumayla oluşur.','Hızlı soğumada karbon dışarı çıkamaz, sert martenzit oluşur.',{fx:'steam'})];
/* alüminyum */
const bayer=[
 crush('Öğütülmüş boksit','#c9703f'),
 S('lic','Boksitteki alüminyumu çözeltiye al. Bu bir hidrometalurji işlemi.','NaAl(OH)₄ çözeltisi ve çamur','#b0533a',
  P('bayer:naoh','Bayer liçinin çözücüsü','Tanka ne dolduracaksın?',[['NaOH çözeltisi'],['H₂SO₄ çözeltisi','Sülfürik asit oksitli bakırın liçinde kullanılır.'],['Saf su','Al(OH)₃ suda çözünmez.'],['Ergimiş kriyolit','Kriyolit elektroliz aşamasında alüminayı çözer.']],
  'Bayer prosesinde boksit bazla çözülür: Al(OH)₃ + NaOH → NaAl(OH)₄.','Al(OH)₃ + NaOH → NaAl(OH)₄. Alümina burada <b>çözünür</b>, çökelmez. Demir oksit çözünmez.',{fx:'bub'}),
  T('bayer:sicaklik','Bayer liç sıcaklığı','Basınçlı tankı ısıt.',140,250,500,'Bayer liçi sıcak ve basınçlıdır: 140–250 °C.','Sıcak ve basınçlı ortamda (140–250 °C) çözünme hızlanır.')),
 S('filtre','Tankta çözelti ile çözünmeyen çamur karışık. Ayır.','Temiz NaAl(OH)₄ çözeltisi','#7fc4cf',
  P('bayer:camur','Kırmızı çamur ayırma','Filtreden ne geçti, neyi bir sonraki tanka yollarsın?',[['Berrak çözeltiyi yollarım, kırmızı çamur kalır'],['Kırmızı çamuru yollarım, çözeltiyi atarım','Alüminyum çözeltide. Çamur Fe₂O₃, SiO₂ ve TiO₂’dir.'],['İkisini birlikte yollarım','Çamur ürünü kirletir, alüminan saf olmaz.']],
  'Alüminyum şu an çözeltide. Çözünmeyen Fe₂O₃, SiO₂, TiO₂ kırmızı çamurdur.','Kırmızı çamur Fe₂O₃, SiO₂, TiO₂ içerir. Çok bazik olduğu için çevre sorunudur.')),
 S('coktur','Alüminyumu çözeltiden katı olarak geri al.','Al(OH)₃ kristalli bulamaç','#dfe9ea',
  P('bayer:coktur','Al(OH)₃ çöktürme','Al(OH)₃ nasıl çöker?',[['Soğutur, Al(OH)₃ tohumu eklerim'],['Isıtır, NaOH eklerim','Bu tepkimeyi çözünme yönüne iter, çökelme olmaz.'],['Elektrik akımı veririm','Sulu çözeltide katotta Al yerine H₂ çıkar.'],['Kireç eklerim','Bu Bayer çöktürmesi değil. Tohum kristali gerekir.']],
  'Liç sıcakta çözdü. Tersini yap: soğut ve tohum kristali ver.','Soğutma ve tohumla tepkime tersine döner, NaOH geri kazanılıp liçe yollanır.')),
 S('filtre','Kristaller sıvının içinde yüzüyor. Bir kez daha ayır.','Al(OH)₃ kristali','#eef3f3',
  P('bayer:ayir2','Al(OH)₃ ayırma','Bu sefer hangisi ürün?',[['Katı: Al(OH)₃'],['Sıvı: NaOH','Sıvı liçe geri döner. Ürün bu kez katıda.'],['İkisi de atık','Al(OH)₃ alüminanın hammaddesi.']],
  'İlk filtrede ürün sıvıdaydı. Çöktürmeden sonra ürün katıya geçti.','İlk filtrede sıvıyı, ikincide katıyı aldın. NaOH liçe geri döner.')),
 S('kalsin','Hidroksitten suyu uçurup oksit yap. Bu adım pirometalurji salonunda.','Alümina (Al₂O₃)','#f5f7f5',
  T('bayer:kalsin','Kalsinasyon sıcaklığı','Döner fırını ısıt.',1000,1300,1800,'Kalsinasyon yaklaşık 1000 °C ve üzerindedir. Alüminanın ergimesine (~2070 °C) yaklaşma.','2Al(OH)₃ → Al₂O₃ + 3H₂O. Bacadan çıkan su buharıdır, ergime yoktur.'))];
const hall=S('tuz','Alüminadan oksijeni sökmek için sulu çözelti işe yaramaz. Ergimiş tuz gerekir.','Sıvı alüminyum','#d5dee2',
 SL('hh:hucre','Hall-Héroult hücresi','Hücreyi kur.',[['Anot','Karbon blok'],['Katot','Dipteki sıvı Al'],['Elektrolit','Kriyolitte çözünmüş Al₂O₃']],['Karbon blok','Dipteki sıvı Al','Kriyolitte çözünmüş Al₂O₃','Saf bakır levha','Sulu Al çözeltisi'],
 'Anot karbondur ve tükenir. Al dipte, katotta toplanır. Alümina kriyolitte (Na₃AlF₆) çözülür. Sulu çözelti olmaz, H₂ çıkar.','Katot: Al³⁺ + 3e⁻ → Al. Anot: C + 2O²⁻ → CO₂ + 4e⁻. Karbon anot tükendiği için düzenli değiştirilir.'),
 T('hh:sicaklik','Hall-Héroult sıcaklığı','Banyoyu çalışma sıcaklığına getir.',930,990,2200,'Al₂O₃ tek başına ~2070 °C’de ergir. Kriyolit sayesinde ~960 °C yeter.','Kriyolit sayesinde 2070 yerine ~960 °C’de çalışırsın. 2Al₂O₃ + 3C → 4Al + 3CO₂.'));
/* bakır */
const cuSulf=[crush('Öğütülmüş kalkopirit','#b7983c'),
 S('flotasyon','Cevherin yalnızca %1’i bakır. Sülfürlü minerali köpükle zenginleştir.','Bakır konsantresi (%25–30 Cu)','#8f7a34',
  P('cu:flot','Flotasyonda ürün','Hücre köpürdü. Bakır minerali nerede?',[['Köpükte, sıyırıp alırım'],['Dipte, çamurla alırım','Dipte kalan gangdır (taş). Sülfürler köpüğe tutunur.'],['Suda çözündü, süzerim','Flotasyon çözme işlemi değildir. Mineral katı kalır.']],
  'Sülfürlü mineral hava kabarcığına tutunup yükselir.','Bakır %1’den %25–30’a çıktı. Ürünün adı konsantre.',{fx:'bub'})),
 S('izabe','Konsantreyi ergit. Bakır sülfürlü bir ara ürüne toplanacak.','Mat (%50–70 Cu)','#d9772b',
  T('cu:izabe','Bakır ergitme sıcaklığı','Fırını ergitme sıcaklığına getir.',1150,1300,1800,'Mat ve cürufun ikisi de sıvı olmalı: 1150–1300 °C.'+EK,'İki sıvı katman oluştu: üstte cüruf, altta mat.'),
  P('cu:mat','Ergitme ürünü','Alttan aldığın ürünün adı ne?',[['Mat (Cu₂S·FeS)'],['Blister bakır','Blister, konvertisajdan sonra çıkar (%98–99).'],['Konsantre','Konsantre flotasyonun ürünüydü.'],['Katot bakır','Katot en sonda, elektrolizden çıkar (%99,99).']],
  'Sıra: konsantre → mat → blister → anot → katot.','Mat, Cu₂S·FeS karışımıdır ve %50–70 bakır içerir.')),
 S('konvertor','Matın içinde demir ve kükürt var. Üfleyerek yak.','Blister bakır (%98–99)','#c9622f',
  P('cu:hava','Konvertisajda üfleme','Mata ne üflersin?',[['Hava / oksijen'],['Argon','İnert gaz kükürdü yakmaz.'],['Hidrojen','İndirgeyici gaz burada iş görmez, FeS’yi oksitlemen lazım.']],
  '2FeS + 3O₂ → 2FeO + 2SO₂, sonra Cu₂S + O₂ → 2Cu + SO₂.','Cu₂S + O₂ → 2Cu + SO₂. Tepkimeler ekzotermiktir, konvertör kendi ısısını üretir.',{fx:'spark'}),
  P('cu:silis','Demirin cürufa alınması','FeO oluştu. Cürufa almak için ne eklersin?',[['Kuvars (SiO₂)'],['Kok','Kok FeO’yu geri indirger, demir bakıra karışır.'],['Alümina','Burada cüruf yapıcı SiO₂’dir.']],
  'FeO, SiO₂ ile cüruf yapar.','FeO, SiO₂ ile birleşip cürufa geçer.')),
 S('anotf','Blister hâlâ kirli. Elektrolizden önce ateşle temizle ve anot dök.','Anot bakır (~%99,5)','#c86a3a',
  O('cu:ates','Ateşte rafinasyon sırası','İşlemleri doğru sırayla yap.',['Hava üfle, safsızlıkları oksitle','İndirgeyici gazla fazla oksijeni al (poling)','Anot kalıplarına dök'],'Önce oksitle, sonra fazla oksijeni geri al, en son dök.','Anotta kalan asıl safsızlıklar çözünmüş oksijen (Cu₂O), Ni, As, Sb, Bi ve soy metallerdir. Bir miktar H₂ de bulunabilir.')),
 S('rafine','İletken için %99,5 yetmez. Bu anodu çözüp yeniden biriktir.','Katot bakır (%99,99)','#d9824f',
  SL('cu:rafhucre','Elektrolitik rafinasyon hücresi','Hücreyi kur.',[['Anot','Saf olmayan bakır'],['Katot','Saf bakır levha'],['Elektrolit','CuSO₄ + H₂SO₄']],['Saf olmayan bakır','Saf bakır levha','CuSO₄ + H₂SO₄','Çözünmeyen anot','NaOH'],
  'Kirli bakır anotta çözünür, saf bakır katotta birikir. Elektrolit asidik bakır sülfattır.','Anot: Cu → Cu²⁺ + 2e⁻. Katot: Cu²⁺ + 2e⁻ → Cu. Buna elektro<b>litik</b> rafinasyon denir.'),
  P('cu:camur','Anot çamuru','Hücrenin dibinde çamur birikti. Ne yaparsın?',[['Saklarım: Au, Ag, Se, Te var'],['Atarım: kum ve taş','Soy metaller çözünmez ve dibe çöker. Değerli yan üründür.'],['Çözeltiye karıştırırım: Ni, Fe, Zn','Ni, Fe, Zn zaten çözeltide kalır, çamura inmez.']],
  'Çözünmeyenler dibe iner: Au, Ag, Se, Te.','Au, Ag, Se, Te anot çamuruna çöker. Ni, Fe, Zn ise çözeltide kalır.'))];
const cuOx=[crush('Öğütülmüş malakit','#2f9d72'),
 S('lic','Bu cevher sülfürlü değil. Asitle çözülebilir, hidrometalurji yolunu izle.','Bakırlı liç çözeltisi','#3f9fc7',
  P('cu:asit','Oksitli bakır liçi','Tanka ne dolduracaksın?',[['H₂SO₄ çözeltisi'],['NaOH çözeltisi','NaOH boksit (Bayer) liçinde kullanılır.'],['Kriyolit','Kriyolit alüminyum elektrolizi içindir.'],['Saf su','Bakır oksit ve karbonat suda çözünmez.']],
  'CuO + H₂SO₄ → CuSO₄ + H₂O.','CuO + H₂SO₄ → CuSO₄ + H₂O. Çözelti mavi oldu, bakır artık sıvıda.',{fx:'bub'})),
 S('sx','Çözelti seyrek ve kirli. Bakırı seçerek ayıracak bir organik gerekiyor.','Derişik CuSO₄ çözeltisi','#1f78c2',
  P('cu:sx','Solvent ekstraksiyonun işi','Organik çözücü burada ne yapıyor?',[['Bakırı seçip derişik çözeltiye taşır'],['Cevheri çözer','Çözme liçte bitti.'],['Bakırı metal olarak çöktürür','Metal bakır ancak bir sonraki adımda, elektrikle oluşur.']],
  'Liç → solvent ekstraksiyon → elektrokazanım. Ortadaki adım temizler ve derişiklendirir.','Demir gibi safsızlıklar geride kaldı, elektroliz için temiz ve derişik çözelti var.')),
 S('kazanim','Bakır çözeltide. Elektrikle katotta topla. Dikkat: çözünecek bir anot yok.','Katot bakır (%99,99)','#d9824f',
  SL('cu:ewhucre','Elektrokazanım hücresi','Hücreyi kur.',[['Anot','Çözünmeyen anot'],['Katot','Saf bakır levha'],['Bakırın kaynağı','CuSO₄ çözeltisi']],['Çözünmeyen anot','Saf bakır levha','CuSO₄ çözeltisi','Saf olmayan bakır','Kriyolit'],
  'Rafinasyonda anot bakırdır ve çözünür. Kazanımda anot çözünmez, bakır çözeltiden gelir.','Sınav farkı: rafinasyonda anot Cu’dur ve çözünür. Elektrokazanımda anot çözünmez, Cu çözeltiden gelir.'))];
const cuAlloy=(el,lo,hi,out,col,tlo,thi)=>S('ergit','Saf bakır yumuşak. İkinci elementi katmak için ergit.',out,col,
 M('alasim:'+el,el=='Zn'?'Pirinç = Cu + Zn':'Bronz = Cu + Sn','Bakıra ikinci elementi kat. Gerisi bakır.',[['Zn',0,50,1,el=='Zn'?lo:0,el=='Zn'?hi:0,el=='Zn'?`Pirinçte ikinci element çinkodur. Müşteri %${lo}–${hi} istiyor.`:'Çinko katarsan pirinç olur. Bronzda sıfır bırak.'],['Sn',0,50,1,el=='Sn'?lo:0,el=='Sn'?hi:0,el=='Sn'?`Bronzda ikinci element kalaydır. Müşteri %${lo}–${hi} istiyor.`:'Kalay katarsan bronz olur. Pirinçte sıfır bırak.']],
 (el=='Zn'?'Pirinç = Cu + Zn.':'Bronz = Cu + Sn.')+` Oran iş emrinde yazıyor: %${lo}–${hi}.`,el=='Zn'?'Pirinç = Cu + Zn.':'Bronz = Cu + Sn.'),
 T('alasim:sicaklik:'+el,(el=='Zn'?'Pirinç':'Çan bronzu')+' döküm sıcaklığı','Döküm sıcaklığına getir.',tlo,thi,1600,(el=='Zn'?`Pirinç ~920 °C’de sıvıdır. 50–100 °C üstü yeter: ${tlo}–${thi} °C. Fazlası çinkoyu buharlaştırır.`:`Yüksek kalaylı bronz ~890 °C’de tam sıvıdır. ${tlo}–${thi} °C’de dök.`)+EK,'Saf bakırdan (1085 °C) daha düşük sıcaklıkta ergidi, alaşımlama bunu sağlar.'));
const castSimple=(out,col)=>S('kum','Karmaşık şekil istiyor. Sıvıyken kalıba dök.',out,col,H('Kalıbı doldur. Çizgide bırak.','Dök',82,94,'Kalıp doluluğu','Döküm karmaşık şekilleri tek seferde verir.',{pour:1}));
/* toz */
const atom=(a,out,col)=>{const o={su:['Su atomizasyonu','Su: ucuz ve düzensiz taneli toz verir ama oksit fazladır.'],gaz:['Argonla gaz atomizasyonu','Gaz: küresel, akıcı, düşük oksitli toz verir ama pahalıdır.'],merkez:['Merkezkaç atomizasyon','Merkezkaç: küresel ve temiz çelik tozu, dar boyut dağılımı verir.'],ind:['Oksit indirgeme','Oksit indirgeme: sünger demir ve W tozu için kullanılır.'],ogut:['Mekanik öğütme','Öğütme gevrek malzemelere uygundur.']};
 const tip={su:'Presleneceği için taneler birbirine kilitlenmeli (düzensiz) ve ucuz olmalı. Su atomizasyonunda su damlası ile metal damlası çarpışır.',gaz:'Oksijen afinitesi yüksek malzemede su kullanılırsa yüzey oksit olur. Ar gibi inert gazla ya da vakumda atomize et.',merkez:'Küresel, temiz ve dar boyutlu çelik tozu merkezkaç ile elde edilir.',ind:'W çok yüksek sıcaklıkta ergir, sıvı hale getirip atomize edilmez. Oksidinden indirgenir.'}[a];
 const why={su:'Düzensiz taneler iyi kilitlenir, ham dayanım yüksek olur. Su damlası ile ergiyik damlasının çarpışması tozu oluşturur.',gaz:'İnert gaz oksit tabakasını önler. Küresel toz iyi akar, MIM ve 3B baskıya uygundur.',merkez:'Dönen diskten savrulan damlalar küresel çelik tozu olur, boyut dağılımı dardır.',ind:'WO₃ hidrojenle indirgenip W tozu olur, sonra karbürlenir.'}[a];
 const others=Object.keys(o).filter(k=>k!=a&&!(a=='gaz'&&k=='merkez')&&!(a=='su'&&k=='merkez')&&!(a=='merkez'&&k=='gaz')).slice(0,3);
 return S('atom','Önce toz lazım. Toz metalurjisi salonuna geç.',out,col,P('toz:'+a,'Toz üretimi: '+o[a][0],'Bu parça için tozu nasıl üreteceksin?',[[o[a][0]],...others.map(k=>o[k])],tip,why,{fx:'spark'}))};
const mixlube=S('karistir','Tozu kalıba koymadan önce katkılarla karıştır.','Karışım toz','#9aa3a5',
 P('toz:yaglayici','Yağlayıcının görevi','Parça kalıptan sıyrılırken çatlıyor. Karışıma ne eklersin?',[['Yağlayıcı'],['Bağlayıcı','Bağlayıcı tozları bir arada tutar. Kalıp sürtünmesini azaltan yağlayıcıdır.'],['Su','Metal tozunu oksitler.']],
 'Yağlayıcı toz-kalıp sürtünmesini azaltır. Bağlayıcı tozları bir arada tutar.','Yağlayıcı sürtünmeyi azaltır ve parçanın kalıptan çıkmasını sağlar. Bağlayıcı ise tozları bir arada tutar.'));
const press=(lo,hi,w)=>S('pres','Toz karıştı. Kalıpta sıkıştır.','Yeşil parça','#9aa3a5',
 H(w,'Presle',lo,hi,'Sıkıştırma','Sinterlenmemiş bu parçaya <b>yeşil parça</b> denir. Dayanımının çoğu tanelerin mekanik kilitlenmesinden gelir.'));
const debind=S('debind','Yeşil parçanın içinde yağlayıcı var. Doğrudan yüksek ısıya sokma.','Temiz yeşil parça','#9aa3a5',
 P('toz:debind','Bağlayıcı giderme nedeni','Isıtmayı nasıl yaparsın?',[['Yavaş: katkılar çatlatmadan uçsun'],['Aniden en yüksek ısıya çıkarım','Hızlı gazlaşma çatlak ve şişme yapar.'],['Hiç ısıtmam, katkı içeride kalsın','Kalan karbon bileşimi değiştirir, parça şişer.']],
 'Uzaklaştırılmazsa hızlı gazlaşma çatlak ve şişme, kalan karbon bileşim değişimi yapar.','Katkılar yavaşça uçtu. Hızlı gazlaşma çatlak ve şişme, kalan karbon bileşim değişimi yapardı.'));
const sinter=(c,lo,hi,max,tip,why,atm)=>S('sinter','Taneler sadece birbirine değiyor. Bağlanmaları için ısı lazım.','Sinterlenmiş parça','#a8b2b5',
 T('sinter:'+c,'Sinterleme sıcaklığı ('+c+')','Fırını sinterleme sıcaklığına getir.',lo,hi,max,tip,why),
 ...(atm?[P('sinter:atm','Sinterleme atmosferi','Fırının içinde hangi gaz olsun?',[['H₂ / N₂ / Ar ya da vakum'],['Hava','Toz yüzeyi çok geniştir, havada oksitlenir.'],['Saf oksijen','Metali yakar, oksit yaparsın.']],'Amaç oksitlenmeyi önlemek.','Koruyucu atmosfer (H₂, N₂, Ar) ya da vakum oksitlenmeyi önler.')]:[]));
const poro=(p,t)=>{const v=Math.round((1-p/t)*100);const f=x=>String(x).replace('.',',');return S('lab','Teslimden önce gözenek oranını ölç.','Ölçülmüş parça','#a8b2b5',
 P('toz:gozenek','Gözeneklilik hesabı',`Parça yoğunluğu ${f(p)} g/cm³, teorik yoğunluk ${f(t)} g/cm³. Gözenek oranı kaç?`,[['%'+v],['%'+(100-v),'Bu doluluk oranı. 1’den çıkarmayı unuttun.'],['%'+(v+15),'Formül: (1 − ρparça/ρteorik) × 100.'],['%'+(v<5?v+7:Math.round(v/2)),'Formül: (1 − ρparça/ρteorik) × 100.']],
 '% gözenek = (1 − ρparça/ρteorik) × 100',`(1 − ${f(p)}/${f(t)}) × 100 = %${v}. TM’nin güçlü yanı bu oranın kontrol edilebilmesidir.`))};
const magnet=(tut)=>S('lab','Paslanmazın türünü mıknatısla doğrula.','Onaylı paslanmaz','#c4d0d3',
 P('pasl:'+(tut?'fer':'ost'),tut?'Ferritik: HMK, manyetik':'Östenitik: YMK, manyetik değil','Mıknatısı yaklaştırdın. Doğru ürettiysen ne olmalı?',
 tut?[['Yapışır: yapı HMK ferrit'],['Yapışmaz: yapı YMK östenit','Östenit için Ni gerekirdi, sen eklemedin.'],['Yapışmaz: yapı HMK ferrit','Ferrit manyetiktir.']]:[['Yapışmaz: yapı YMK östenit'],['Yapışır: yapı HMK ferrit','18Cr 8Ni östenitiktir.'],['Yapışır: yapı YMK östenit','Östenit YMK’dir ama manyetik değildir.']],
 'Östenitik: YMK, manyetik değil (304). Ferritik: HMK, manyetik (430).',tut?'Ferritik paslanmaz HMK’dir ve manyetiktir.':'Nikel östeniti (YMK) oda sıcaklığında kararlı tutar, mıknatıs tutmaz.'));
const E=(s,mn,mx,st,lo,hi,no)=>[s,mn,mx,st,lo,hi,no];
const FE2='Cevherin %50’si demir. İstenen tonajın 2 katını kaz.',CU1='Cevherin yalnızca %1’i bakır. İstenen tonajın 100 katını kaz.',AL4='4 birim boksit → 2 birim Al₂O₃ → 1 birim Al. Tonajın 4 katını kaz.',HU='Hurdada kayıp küçük, tonajı aynen al.';

const CH=[['dokme','Dökme demirler','Gri, beyaz, küresel, temperli'],['celik','İkincil çelik üretimi','Pota, vakum, sürekli döküm'],['alum','Alüminyum','Bayer ve Hall-Héroult'],['bakir','Bakır, pirinç, bronz','Piro ve hidro yolları'],['sinif','Paslanmaz ve takım çeliği','Cr, Ni, C ve karbürler'],['toz','Toz metalurjisi','Atomizasyondan sinterlemeye']];
/* id, bölüm, ürün, tonaj, müşteri sözü, malzeme, çeldirici malzemeler, ücret, iş emri şartları, aşamalar */
const OR=[
 {id:'motor',ch:'dokme',n:'Motor bloğu',t:5,say:'Usta, bana 5 ton motor bloğu lazım. Motor çalışırken titremesin, titreşimi yutsun. Tezgâhta da kolay işlensin.',m:'gri',x:['beyaz','ost','al'],pay:900,spec:['Titreşim sönümlemeli','Kolay işlenmeli'],steps:[ore('hematit',2,FE2),bf,ironMelt('gri',1.8,3,'Sıvı dökme demir'),castIron(0,'Gri döküm'),micro('lamel','Lamel uçları keskindir, gerilmeyi yığar ve çatlağı başlatır. Aynı lameller titreşimi sönümler.')]},
 {id:'disk',ch:'dokme',n:'Fren diski',t:2,say:'Fren diski istiyorum, 2 ton. Fren yapınca ötmesin, titremesin. Sertliği 200 HB civarı olsun, torna yesin.',m:'gri',x:['beyaz','takim','pirinc'],pay:800,spec:['Yaklaşık 200 HB','Titreşim sönümlemeli'],steps:[ore('hematit',2,FE2),bf,ironMelt('gri',1.8,3,'Sıvı dökme demir'),castIron(0,'Gri döküm'),micro('lamel','Lamel grafit: titreşim sönümleme, işlenebilirlik ve yüksek basma dayanımı.')]},
 {id:'cene',ch:'dokme',n:'Kırıcı çenesi',t:3,say:'Taş ocağım var. Kırıcı çenem iki haftada eriyor. 400 HB üstü, aşınmayan bir demir dök. Kırılgan olması dert değil.',m:'beyaz',x:['gri','sfero','dusukC'],pay:950,spec:['400 HB üstü sertlik','Aşınmaya dayanmalı'],steps:[ore('hematit',2,FE2),bf,ironMelt('beyaz',.8,1.4,'Sıvı dökme demir (düşük Si)'),castIron(1,'Beyaz döküm'),micro('sementit','Karbon Fe₃C olarak bağlı. Sertlik ve gevreklik buradan gelir.')]},
 {id:'krank',ch:'dokme',n:'Krank mili',t:2,say:'Krank mili dökülsün istiyorum ama gri dökümden yaptırdım, çatlak yürüdü gitti. Çatlağı durduran, sünek bir döküm yok mu?',m:'sfero',x:['gri','beyaz','anotcu'],pay:1100,spec:['Sünek olmalı','Dökümle yapılmalı'],steps:[ore('hematit',2,FE2),bf,ironMelt('gri',1.8,3,'Sıvı dökme demir'),
  S('pota','Dökmeden hemen önce sıvıya küçük bir ilave yapıp grafitin şeklini değiştir.','Modifiye sıvı demir','#ffb347',P('dd:mg','Küreselleştirme (modifikasyon)','Grafit küre olsun. Potaya ne atarsın?',[['Az miktarda Mg (ya da Ce)'],['Kireç (CaO)','CaO kükürt giderir, grafiti küreselleştirmez.'],['Alüminyum','Al deoksidandır.'],['Kükürt','Kükürt Mg’yi tüketir, küreselleşmeyi bozar.']],'Modifikasyon: döküm öncesi sıvıya az miktarda Mg veya Ce.','Mg grafiti küreye çevirir. Küre süreksizdir ve keskin ucu yoktur, çatlak ilerleyemez.',{fx:'spark'})),
  castIron(0,'Sfero döküm'),micro('kure','Küreler birbirine bağlı değil, keskin uçları da yok. Çatlak ilerlemez.')]},
 {id:'boru',ch:'dokme',n:'Boru bağlantısı',t:1,say:'Tesisatçıyım. Boru dirseği ve te lazım, 1 ton. Önce beyaz dökülüp sonra fırında sünekleştirilenlerden istiyorum.',m:'temper',x:['beyaz','gri','yuksekC'],pay:1200,spec:['Sünek ve tok','Beyaz dökümden tavlanmış'],steps:[ore('hematit',2,FE2),bf,ironMelt('beyaz',.8,1.4,'Sıvı dökme demir (düşük Si)'),castIron(1,'Beyaz döküm (gevrek)'),
  S('isil','Sementit gevrek. Uzun bir tavlamayla karbonu grafite çevir.','Temperli döküm','#6b7a80',T('dd:temper','Temperleme sıcaklığı','Tavlama sıcaklığını ayarla.',800,900,1300,'Temperleme yaklaşık 800–900 °C’dedir.','Fe₃C → 3Fe + C.'),P('dd:sure','Temperleme süresi','Ne kadar bekletirsin?',[['Uzun süre'],['Birkaç dakika','Sementitin parçalanması difüzyonla olur, zaman ister.'],['Isınır ısınmaz su veririm','Su verme sertleştirir. Biz sünek yapmak istiyoruz.']],'Sementitin parçalanması yavaştır.','Uzun tavlamada Fe₃C → 3Fe + C olur, karbon rozet şeklinde toplanır.')),
  micro('rozet','Rozet şekilli temper grafiti: sünek ve tok yapı.')]},

 {id:'insaat',ch:'celik',n:'İnşaat demiri',t:10,say:'Şantiyeye 10 ton inşaat demiri. Bükerken çatlamasın, kaynak da tutsun. Hurdadan yapabilirsin.',m:'dusukC',x:['yuksekC','gri','takim'],pay:1000,spec:['Sünek, kaynaklanabilir','Düşük karbonlu'],steps:[ore('hurda',1,HU),
  steelMelt([E('C',0,1.2,.02,.04,.2,'Düşük karbonlu çelikte C %0,2 altındadır. Fazlası sünekliği ve kaynaklanabilirliği düşürür.')],'Oksijen üfleyip karbonu ayarla.','Düşük karbonlu: C < 0,2. Orta: 0,2–0,5. Yüksek: > 0,5.','Karbon azaldıkça perlit azalır, süneklik ve kaynaklanabilirlik artar.','celik:dusukC','Düşük karbonlu çelik sınırı'),
  pota(deox,desulf,argon),cc('kutuk','Kütük',1),roll('İnşaat demiri',1050,1250,1600,'Çelik')]},
 {id:'levha',ch:'celik',n:'Gemi sacı',t:20,say:'Tersaneden geliyorum. 20 ton geniş sac lazım, geminin gövdesine kaynatacağız. İçinde gaz boşluğu istemem.',m:'dusukC',x:['yuksekC','beyaz','mar'],pay:1200,spec:['Yassı ürün','Düşük karbonlu','Gazsız'],steps:[ore('hematit',2,FE2),bf,
  steelMelt([E('C',0,4,.02,.04,.2,'Pik demirden geldi, karbonu yüksek. Düşük karbonlu çelik için 0,2 altına indir.')],'Pik demirin karbonunu oksijenle yak.','Düşük karbonlu: C < 0,2.','Karbonu %4 dolayından 0,2 altına indirdin, artık dökme demir değil çelik.','celik:dusukC','Düşük karbonlu çelik sınırı'),
  pota(deox,argon),vak,cc('slab','Slab'),roll('Sac levha',1050,1250,1600,'Çelik')]},
 {id:'ray',ch:'celik',n:'Tren rayı',t:15,say:'Demiryolundan. 15 ton ray. Tekerlek altında ezilmesin, sert ve mukavim olsun. Geçen sefer içinden hidrojen çatlağı çıktı, bu sefer çıkmasın.',m:'yuksekC',x:['dusukC','gri','fer'],pay:1300,spec:['Sert ve mukavim','Yüksek karbonlu','Hidrojen çatlağı yok'],steps:[ore('hurda',1,HU),
  steelMelt([E('C',0,2.5,.05,.55,1,'Yüksek karbonlu çelikte C %0,5 üstündedir. %1 üstü ray için fazla gevrek.')],'Karbonu ayarla.','Yüksek karbonlu: C > 0,5. Ray için 0,55–1 arasında kal.','Karbon arttıkça perlit ve sementit artar: sertlik yükselir, süneklik düşer.','celik:yuksekC','Yüksek karbonlu çelik sınırı'),
  pota(desulf,mang),vak,cc('blum','Blum',1),roll('Ray profili',1050,1250,1600,'Çelik')]},
 {id:'aks',ch:'celik',n:'Kamyon aksı',t:4,say:'Kamyon aksı lazım. Döküm olmaz, darbe yiyecek. Sertleşebilen, tok bir çelikten dövülsün.',m:'alasim',x:['dusukC','gri','pirinc'],pay:1500,spec:['Dövme parça','4140: %0,40 C, Cr-Mo'],steps:[ore('hurda',1,HU),
  steelMelt([E('C',0,1.2,.02,.34,.46,'4140’taki son iki rakam karbonu verir: %0,40.'),E('Cr',0,6,.1,.7,1.3,'4140 yaklaşık %1 Cr içerir.'),E('Mo',0,3,.05,.1,.35,'4140 yaklaşık %0,2 Mo içerir.')],'4140 bileşimini kur.','4140: %0,40 C, yaklaşık %1 Cr, %0,2 Mo. Toplam alaşım %5 altında kalır.'+EK,'Düşük alaşımlı çelikte toplam alaşım kabaca %5 altındadır. Sertleşebilirlik ve tokluk artar.','celik:4140','Düşük alaşımlı çelik (4140)'),
  pota(deox,argon),cc('blum','Blum'),
  S('dovme','Darbe yiyecek parça. Sıcakken çekiçle şekil ver.','Dövülmüş aks','#8c9ca2',T('dovme:t','Çelik dövme sıcaklığı','Dövme sıcaklığına ısıt.',1000,1200,1600,'4140 için 1000–1200 °C. 850 °C altında dövme, çatlar.'+EK,'Metal katı ama yumuşak.'),{k:'hammer',q:'İbre yeşildeyken çekici indir. 4 isabet gerekiyor.',why:'Dövmede taneler parçanın şeklini izler, bu yüzden darbeye dökümden iyi dayanır.'+EK}),
  S('isil','Şekil tamam, sıra sertleştirmede.','Islah edilmiş aks','#8c9ca2',...quench(830,880,'4140'))]},

 {id:'jant',ch:'alum',n:'Alüminyum jant',t:5,say:'Arabama hafif jant istiyorum. Seri yapacağız, bana 5 ton hafif metal lazım. Doğadan, sıfırdan üret.',m:'al',x:['gri','pirinc','fer'],pay:1500,spec:['Hafif olmalı','Dökümle şekillenecek'],steps:[ore('boksit',4,AL4),...bayer,hall,S('kum','Sıvı alüminyum hazır, karmaşık şekli kalıpta ver.','Döküm jant','#cfd9dc',T('al:dokum','Alüminyum döküm sıcaklığı','Metali döküm sıcaklığına getir.',680,780,1200,'Al 660 °C’de ergir. Biraz üstü yeter: 680–780 °C.'+EK,'Fazla ısıtsan gaz çözünür, gözenek olur.'),H('Kalıbı doldur. Çizgide bırak.','Dök',82,94,'Kalıp doluluğu','Jant kalıptan çıktı.',{pour:1}))]},
 {id:'folyo',ch:'alum',n:'Alüminyum folyo',t:3,say:'Mutfak folyosu üretiyorum. 3 ton hafif, ince açılabilen metal ver.',m:'al',x:['beyaz','bronz','takim'],pay:1500,spec:['İnce açılabilmeli','Yassı ürün'],steps:[ore('boksit',4,AL4),...bayer,hall,cc('slab','Alüminyum slab'),roll('Folyo',400,520,800,'Alüminyum')]},

 {id:'kablo',ch:'bakir',n:'Elektrik kablosu',t:1,say:'Elektrikçiyim. 1 ton kablo bakırı. Direnci düşük olsun, saflığı en üst seviyede. Sahada sülfürlü damar varmış, onu kullan.',m:'cu',x:['anotcu','pirinc','bronz'],pay:1900,spec:['%99,99 Cu','Sülfürlü cevherden'],steps:[ore('kalkopirit',100,CU1),...cuSulf,cc('kutuk','Bakır kütük'),roll('Bakır tel',750,900,1200,'Bakır')]},
 {id:'katot',ch:'bakir',n:'Katot bakır',t:2,say:'Bana 2 ton katot bakır. Bizim sahadaki cevher yeşil, karbonatlı. Fırına sokmadan çözeltiyle hallet.',m:'cu',x:['anotcu','bronz','al'],pay:1400,spec:['%99,99 Cu','Karbonatlı cevherden'],steps:[ore('malakit',100,CU1),...cuOx]},
 {id:'musluk',ch:'bakir',n:'Pirinç musluk',t:1,say:'Musluk imalatçısıyım. Sarı, parlak pirinç istiyorum. Bakırı yeşil cevherden al, ikinci metali %35 civarı kat.',m:'pirinc',x:['bronz','cu','al'],pay:1600,spec:['İkinci element %33–39','Karbonatlı cevherden'],steps:[ore('malakit',100,CU1),...cuOx,cuAlloy('Zn',33,39,'Sıvı pirinç','#e8b93c',960,1060),castSimple('Musluk','#e0b23a')]},
 {id:'can',ch:'bakir',n:'Bronz çan',t:1,say:'Saat kulesine çan dökülecek. Tok ve uzun çınlasın, bronz olsun. İkinci metali %20 civarı kat. Cevher yeşil damardan.',m:'bronz',x:['pirinc','gri','cu'],pay:1700,spec:['İkinci element %18–23','Karbonatlı cevherden'],steps:[ore('malakit',100,CU1),...cuOx,cuAlloy('Sn',18,23,'Sıvı bronz','#d08a3e',950,1150),castSimple('Çan','#b9783a')]},

 {id:'tank',ch:'sinif',n:'Süt tankı',t:3,say:'Mandıracıyım. Paslanmayacak, kolay şekil alacak bir tank. Geçen aldığıma mıknatıs yapıştı, bu yapışmasın.',m:'ost',x:['fer','mar','dusukC'],pay:1500,spec:['Paslanmaz','Manyetik değil'],steps:[ore('hurda',1,HU),
  steelMelt([E('Cr',0,30,.5,17,19.5,'Östenitik paslanmaz 18Cr 8Ni’dir. Cr yaklaşık 18 olmalı.'),E('Ni',0,20,.5,7,10,'Östenitik için Ni yaklaşık 8 olmalı. Ni yoksa ferritik olur.')],'Krom ve nikeli ayarla.','Östenitik: 18Cr 8Ni.','En az ~%10,5 Cr yüzeyde koruyucu Cr₂O₃ filmi yapar. Ni yapıyı östenitik tutar.','pasl:188','Östenitik paslanmaz: 18Cr 8Ni'),
  pota(argon),cc('slab','Paslanmaz slab'),roll('Paslanmaz sac',1050,1250,1600,'Çelik'),magnet(0)]},
 {id:'kapak',ch:'sinif',n:'Buzdolabı kapağı',t:3,say:'Buzdolabı kapağı için paslanmaz sac. Üstüne magnet yapışsın, nikel pahalı, koyma.',m:'fer',x:['ost','al','dusukC'],pay:1400,spec:['Paslanmaz','Manyetik, nikelsiz'],steps:[ore('hurda',1,HU),
  steelMelt([E('Cr',0,30,.5,15,20,'Ferritik paslanmazda Cr %15–20’dir.'),E('Ni',0,20,.5,0,.5,'Nikel istemiyor. Ni eklersen yapı östenite döner, mıknatıs tutmaz.')],'Krom ve nikeli ayarla.','Ferritik: %15–20 Cr, nikelsiz.','Ferritik paslanmaz %15–20 Cr içerir, HMK yapıdadır.','pasl:1520','Ferritik paslanmaz: %15–20 Cr'),
  pota(deox),cc('slab','Paslanmaz slab'),roll('Paslanmaz sac',1050,1250,1600,'Çelik'),magnet(1)]},
 {id:'bicak',ch:'sinif',n:'Şef bıçağı',t:1,say:'Aşçıyım. Paslanmasın ama jilet gibi keskin kalsın. Yumuşak paslanmaz istemiyorum, su verilmişinden.',m:'mar',x:['ost','fer','yuksekC'],pay:1600,spec:['Paslanmaz','Su verilip sertleştirilmiş'],steps:[ore('hurda',1,HU),
  steelMelt([E('Cr',0,30,.5,11,15,'420 paslanmazda Cr %12–14 civarıdır. En az %10,5 olmazsa paslanır.'),E('C',0,1.2,.02,.15,.5,'Martenzitik türde karbon daha fazladır. Bıçak için %0,15–0,5.')],'Krom ve karbonu ayarla.','Martenzitik: diğer paslanmazlardan daha fazla karbon. 420 için ~%13 Cr, %0,15–0,5 C.'+EK,'Karbon fazla olduğu için su verince sert martenzit oluşabilir.','pasl:mar','Martenzitik paslanmaz: daha fazla karbon'),
  cc('slab','Paslanmaz slab'),roll('Bıçak sacı',1050,1250,1600,'Çelik'),S('isil','Şekli tamam ama hâlâ yumuşak.','Sertleştirilmiş bıçak','#d4dfe2',...quench(980,1070,'420'))]},
 {id:'matkap',ch:'sinif',n:'Matkap ucu',t:1,say:'Matkap ucu üretiyorum. Delerken kızarıyor ama yine de sertliğini kaybetmesin.',m:'takim',x:['ost','yuksekC','beyaz'],pay:1700,spec:['Sıcak sertlik','Aşınma direnci'],steps:[ore('hurda',1,HU),
  steelMelt([E('C',0,2,.05,.7,1.4,'Takım çeliğinde karbon yüksektir, karbür yapacak karbon lazım.'),E('W',0,20,.5,4,19,'W sert ve sıcakta dayanıklı karbür yapar. Belirgin miktarda ekle.'),E('Mo',0,12,.5,2,10,'Mo da karbür yapıcıdır, ekle.'),E('V',0,6,.25,.75,5,'V çok sert karbür yapar, ekle.'),E('Cr',0,30,.5,3,6,'Yaklaşık %4 Cr yeter. Bu paslanmaz değil.')],'Karbür yapıcıları ekle.','Takım çeliği: yüksek C ile W, Mo, V, Cr. Örnek (M2): 0,85C 6W 5Mo 2V 4Cr.'+EK,'W, Mo, V, Cr karbürleri aşınma direnci ve sıcak sertlik sağlar.','takim:karbur','Takım çeliği: C + W, Mo, V, Cr'),
  cc('kutuk','Takım çeliği kütüğü'),roll('Matkap çubuğu',1000,1180,1600,'Takım çeliği'),S('isil','Ucu sertleştir.','Sertleştirilmiş uç','#b4c0c4',...quench(1190,1240,'Takım çeliği'))]},

 {id:'burc',ch:'toz',n:'Yağlı burç',t:.2,say:'Motorun içine burç lazım, yağlamaya kimse ulaşamıyor. Kendi kendini yağlayan bir şey yok mu?',m:'tmbronz',x:['bronz','pirinc','wcco'],pay:1300,spec:['Kendinden yağlamalı','Gözenek ~%25'],start:'Bronz çubuk (depodan)',steps:[atom('su','Bronz tozu','#b9783a'),mixlube,press(45,60,'Az sıkıştır, gözenek kalsın. Yeşil bölgede bırak.'),debind,
  sinter('bronz',780,840,1400,'90Cu-10Sn yaklaşık 855 °C’de sıvılaşmaya başlar. Altında kal: 780–840 °C.'+EK,'Katı hal sinterlemesinde ergime olmaz, bağ <b>atomsal difüzyonla</b> kurulur. Hoca “yüzeysel ergime” dediyse slayttan teyit et.',1),poro(6.6,8.8),
  S('emdir','Gözenekler boş. İçlerine yağ doldur.','Yağ emdirilmiş burç','#b9783a',P('toz:yag','Kendinden yağlamalı yatak','Yağ nereye gider?',[['Birbirine bağlı gözeneklere'],['Tanelerin içine','Metal tanesi dolu katıdır, yağ girmez.'],['Yalnızca yüzeye','Yüzeydeki yağ kısa sürede biter.']],'TM’de gözeneklilik kontrol edilebilir. Gözenekler yağ deposudur.','Mil ısınınca yağ gözeneklerden çıkar, soğuyunca geri çekilir.',{fx:'bub'}))]},
 {id:'filtre',ch:'toz',n:'Sıcak gaz filtresi',t:.2,say:'Baca gazı 600 derece, kumaş filtre yanıyor. Metalden ama içinden gaz geçen bir filtre istiyorum.',m:'tmfiltre',x:['ost','super','al'],pay:1400,spec:['Gaz geçirmeli','Gözenek ~%40'],start:'Paslanmaz çubuk (depodan)',steps:[atom('merkez','Küresel çelik tozu','#a8b2b5'),press(20,34,'Çok hafif sıkıştır. Gaz geçecek yol kalmalı.'),
  sinter('çelik',1050,1300,1700,'Sıcaklık, ergime sıcaklığının (Kelvin) 0,7–0,9’udur. Demir için 1811 K × 0,7–0,9 ≈ 1000–1350 °C. Ortasını hedefle: 1050–1300 °C.','Kelvin ile 0,7–0,9 Te kuralı. Önce boyun oluşur, sonra boyun büyür ve gözenek küçülür.',1),poro(4.74,7.9)]},
 {id:'disli',ch:'toz',n:'Toz metal dişli',t:1,say:'Elektrikli el aletine yılda bir milyon küçük dişli. Talaş kaldırmadan, ölçüsünde çıksın. Ucuz olsun.',m:'tmcelik',x:['takim','gri','super'],pay:1300,spec:['Seri üretim, az talaş','Ucuz toz'],start:'Sıvı çelik (depodan)',steps:[atom('su','Düzensiz çelik tozu','#9aa3a5'),mixlube,press(74,88,'Sıkı presle, gözenek az kalsın.'),debind,
  sinter('çelik',1050,1300,1700,'Demir için 1811 K × 0,7–0,9. Ortası: 1050–1300 °C.','İtici güç yüzey enerjisinin azalmasıdır. İnce toz daha hızlı sinterlenir.',1)]},
 {id:'kesici',ch:'toz',n:'WC-Co kesici uç',t:.1,say:'Torna ucu istiyorum. Çelik keserken aşınmasın. Volfram karbür diyorlar, dökebilir misin?',m:'wcco',x:['takim','beyaz','tmbronz'],pay:1800,spec:['Volfram karbür esaslı','Çok sert'],start:'WO₃ (depodan)',steps:[atom('ind','WC tozu','#5c666a'),
  S('karistir','Karbür taneleri tek başına tutunmaz. Bağlayıcı metali karıştır.','WC + Co karışımı','#6d777b',P('toz:co','WC-Co’da bağlayıcı metal','WC tanelerini hangi metal bağlar?',[['Kobalt (Co)'],['Kalay (Sn)','Kalay düşük sıcaklıkta ergir, bronz elementidir.'],['Çinko (Zn)','Çinko pirinç elementidir, sinterlemede buharlaşır.']],'Adı üstünde: WC-Co.','Kobalt sinterlemede sıvılaşıp WC tanelerini sarar.')),
  press(74,88,'Sıkı presle.'),debind,
  sinter('WC-Co',1325,1475,2000,'Sıvı faz sinterlemesi: Co sıvılaşmalı ama WC katı kalmalı. 1325–1475 °C.'+EK,'Gerçek sıvı oluşumu yalnızca <b>sıvı faz sinterlemesinde</b> vardır, örneği WC-Co’dur.')]},
 {id:'turbin',ch:'toz',n:'Türbin diski',t:.3,say:'Uçak motoru diski. Süper alaşım olacak. Tozda oksit, parçada gözenek istemiyorum, yorulmadan kırılır.',m:'super',x:['tmfiltre','gri','ost'],pay:2000,spec:['Oksitsiz toz','Gözeneksiz'],start:'Süper alaşım çubuk (depodan)',steps:[atom('gaz','Küresel süper alaşım tozu','#aebabd'),
  S('pres','Tozu sıkıştır ama sıradan presleme gözenek bırakır.','Tam yoğun disk','#aebabd',P('toz:hip','HIP ile gözenek kapatma','Hangi yöntemi seçersin?',[['Sıcak izostatik presleme (HIP)'],['Tek yönlü soğuk presleme','Gözenek kalır. Gözenek çentik gibi davranır.'],['Preslemem, gevşek sinterlerim','En gözenekli sonucu verir, filtre için uygundur.']],'Gözenek azaltmak için her yönden sıcakta basınç uygulanır.','HIP sıcakta her yönden basar, gözenek kapanır. Gözenek kalsaydı gerilme yığar, tokluk ve yorulma ömrü düşerdi.'),
   H('Basıncı yükselt. Yeşil bölgede bırak.','Basınç ver',84,96,'Yoğunluk','Tam yoğunluğa ulaştı.')),poro(8.12,8.2)]}
];
/* Müşterinin teslimdeki sorusu: [bölüm, soru, doğru, yanlış, yanlış, açıklama] */
const QS=[
['dokme','Gri dökme demire neden gri diyorsunuz?','Kırık yüzeyinin renginden','Boyandığı için','Gri cevherden yapıldığı için','Adlar kırık yüzeyin renginden gelir.'],
['dokme','Çelik nerede bitip dökme demir nerede başlıyor?','Yaklaşık %2,1 C','%0,8 C','%4,3 C','Sınır yaklaşık %2,1 C. %4,3 ise ötektik noktadır.'],
['dokme','Demirin en kolay ergidiği bileşim hangisi?','%4,3 C, ~1147 °C','%2,1 C, ~988 °C','%0,2 C, ~1600 °C','Ötektik nokta %4,3 C ve ~1147 °C’dir. 988 °C, Fe-FeS ötektiğidir.'],
['dokme','Bende C %3,4, Si %1,8, P %0. Karbon eşdeğerim kaç?','4,0','5,2','3,4','CE = %C + (%Si + %P)/3 = 3,4 + 0,6 = 4,0.'],
['dokme','Gri dökümde çatlak neden kolay yürüyor?','Lamel uçları keskin, gerilme yığıyor','Grafit küre şeklinde','İçinde hiç grafit yok','Keskin lamel uçları gerilmeyi yığar ve çatlağı başlatır.'],
['dokme','Temperlerken içeride ne oluyor?','Fe₃C → 3Fe + C','Fe + C → Fe₃C','Mg grafiti yuvarlıyor','Sementit parçalanır, karbon rozet grafit olur.'],
['celik','İkincil çelik üretimini neden yapıyorsunuz?','Gaz ve kükürt gidermek, bileşimi ayarlamak','Cevheri zenginleştirmek','Çeliği ucuza ergitmek','Gaz gidermek, kükürdü azaltmak, C, Mn, Si ayarı ve alaşımlama için.'],
['celik','Kükürt çeliğe ne yapar?','Sıcak kırılganlık','Soğuk kırılganlık','Sertleşebilirlik','S → sıcak kırılganlık. P → soğuk kırılganlık.'],
['celik','Peki fosfor?','Soğuk kırılganlık','Sıcak kırılganlık','Tokluk artışı','P gevreklik verir: soğuk kırılganlık.'],
['celik','Hem mukavemeti hem tokluğu artıran yol var mı?','Taneyi küçültmek','Karbonu artırmak','Fosfor eklemek','Hall-Petch: σy = σ₀ + k·d^(−1/2). Tane küçülünce ikisi de artar.'],
['celik','Çelikte silisyum ne sağlıyor?','Oksidasyon direnci','Sıcak kırılganlığı önleme','Paslanmazlık','Si oksidasyon direnci sağlar, sünekliği azaltır.'],
['celik','Azot kalsaydı ne olurdu?','Yaşlanma gevrekliği','Flake çatlağı','Hiçbir şey, azot inerttir','Azot yaşlanma gevrekliği, hidrojen flake çatlağı yapar.'],
['celik','Sürekli döküm neden ingottan iyi?','Yüksek verim, az enerji, homojen yapı','Daha yavaş ama daha süslü','Sıvı metal gerekmez','Yüksek verim, daha az enerji, daha homojen yapı.'],
['celik','Sürekli dökümde katı kabuk nerede oluşuyor?','Su soğutmalı bakır kalıpta','Tandişte','Potada','İlk kabuk bakır kalıpta oluşur, sonra su spreyi soğutur.'],
['celik','Pota fırınında neler yapılıyor?','Isıtma, alaşımlama, kükürt giderme','Yalnızca gaz giderme','Cevher indirgeme','LF: ısıtma, alaşımlama, kükürt giderme. VD/RH: gaz giderme.'],
['celik','Karbonu artırsak ne kaybederiz?','Süneklik ve kaynaklanabilirlik','Sertlik','Mukavemet','Sertlik ve mukavemet yükselir, süneklik ve kaynaklanabilirlik düşer.'],
['alum','Alüminyumu neden suda elektroliz etmiyorsunuz?','Katotta Al yerine H₂ çıkar','Su çok pahalı','Alümina suda patlar','Al çok aktiftir, sulu çözeltide önce H₂ çıkar.'],
['alum','Kriyolit ne işe yarıyor?','İşlem sıcaklığını ~960 °C’ye indirir','Anodu soğutur','Kırmızı çamuru çöktürür','Al₂O₃ ~2070 °C’de ergir. Kriyolitte çözününce ~960 °C yeter.'],
['alum','Geri dönüşüm ne kadar enerji harcıyor?','Birincil üretimin ~%5’i','Yarısı','Aynısı','Birincil üretim 13–15 kWh/kg. Geri dönüşüm bunun ~%5’i.'],
['alum','1 kilo alüminyum kaç kWh yiyor?','13–15','1–2','90–100','Yaklaşık 13–15 kWh/kg.'],
['alum','40 ton boksitten kaç ton alüminyum çıkar?','10 ton','20 ton','40 ton','4 boksit → 2 alümina → 1 Al. 20 ton, alümina miktarıdır.'],
['alum','Kırmızı çamur neden sorun?','Çok bazik','Çok asidik','Radyoaktif gaz çıkarır','Yüksek bazikliği nedeniyle çevre sorunudur.'],
['alum','Karbon anotları neden sürekli değiştiriyorsunuz?','CO₂’ye dönüşüp tükeniyorlar','Alüminyumla kaplanıyorlar','Kriyolitte ergiyorlar','C + 2O²⁻ → CO₂ + 4e⁻.'],
['alum','Alüminyum hücrenin neresinde toplanıyor?','Dipte, katotta','Üstte, anotta','Köpükte','Katotta Al³⁺ + 3e⁻ → Al olur, sıvı Al dipte toplanır.'],
['bakir','Kablo bakırı neden bu kadar saf olmalı?','Safsızlık elektronları saçar','Saf bakır daha hafiftir','Rengi güzel olsun diye','Az miktarda safsızlık bile iletkenliği düşürür.'],
['bakir','Anot bakırda kalan asıl kirlilik ne?','Çözünmüş oksijen, Ni, As, Sb, soy metaller','Yalnızca kum','Yalnızca alüminyum','Cu₂O, Ni, As, Sb, Bi, soy metaller. H₂ de bir miktar olabilir. Hocan H₂ dediyse slayttan bak.'],
['bakir','Blister ne kadar saf?','%98–99','%50–70','%99,99','Mat %50–70, blister %98–99, anot ~%99,5, katot %99,99.'],
['bakir','Oksitli cevheri hangi yolla işlersiniz?','Hidrometalurji','Pirometalurji','Flotasyon ve konvertör','Oksitli → hidro. Sülfürlü → piro.'],
['bakir','Elektrokazanımla rafinasyonun farkı ne?','Kazanımda anot çözünmez','Kazanımda elektrik kullanılmaz','İkisi aynı şey','Rafinasyonda anot Cu’dur ve çözünür. Kazanımda Cu çözeltiden gelir.'],
['bakir','Altın gümüş çıkıyormuş, nerede birikiyor?','Anot çamurunda','Katotta','Elektrolitte','Au, Ag, Se, Te çözünmez, anot çamuruna çöker.'],
['bakir','Konvertör neden yakıtsız çalışıyor?','Tepkimeler ekzotermik','Elektrikle ısıtılıyor','Zaten soğuk çalışıyor','FeS ve Cu₂S’nin oksitlenmesi ısı verir.'],
['bakir','Bakır neden bu kadar önemli?','Korozyon direnci ve elektrik iletkenliği','En hafif metal olması','En yüksek sertlik','Yüksek korozyon direnci ve elektrik iletkenliği.'],
['sinif','Bir çelik paslanmaz sayılmak için en az ne ister?','~%10,5 Cr','~%8 Ni','~%2 C','En az yaklaşık %10,5 Cr gerekir.'],
['sinif','Paslanmazı paslanmaz yapan nedir?','İnce Cr₂O₃ filmi','Nikel boyası','Yüksek karbon','Yüzeyde koruyucu, ince Cr₂O₃ filmi oluşur.'],
['sinif','304’ün kristal yapısı ne?','YMK','HMK','Kübik değil','Östenitik 304 YMK’dir. Ferritik 430 HMK’dir.'],
['sinif','Matkap ucu kızarınca neden yumuşamıyor?','Sert karbürleri var','Çok nikel içerir','Lamel grafiti var','W, Mo, V, Cr karbürleri sıcak sertlik sağlar.'],
['sinif','Düşük alaşımlı ne demek?','Toplam alaşım kabaca %5 altında','Karbon %5 altında','Hiç alaşım yok','Cr, Ni, Mo, V toplamı kabaca %5 altındadır. Örnek: 4140, 4340.'],
['sinif','Orta karbonlu çelik hangi aralık?','%0,2–0,5','%0,05–0,1','%2–4','Notlara göre orta: 0,2–0,5. Callister’da 0,25–0,60 geçer.'],
['toz','Sinterlemeyi yürüten güç ne?','Yüzey enerjisinin azalması','Yerçekimi','Kalıbın basıncı','İtici güç yüzey enerjisinin azalmasıdır. İnce toz daha hızlı sinterlenir.'],
['toz','Neden bunu dökmüyorsunuz da tozdan yapıyorsunuz?','Net şekle yakın, az talaş','Toz her zaman daha ucuz','Tozdan her boy ve şekil çıkar','Avantaj: az talaş, net şekil, W ve Mo gibi yüksek ergiyenler. Toz ve kalıp ise pahalıdır.'],
['toz','Yeşil parça gerçekten yeşil mi?','Hayır, sinterlenmemiş demek','Evet, oksitten','Evet, boyadan','Yeşil parça: sıkıştırılmış, sinterlenmemiş parça.'],
['toz','Su atomizasyonunda toz nasıl oluşuyor?','Su damlası ile ergiyik damlası çarpışıyor','Metal suda çözünüyor','Metal suyla öğütülüyor','★ Su damlası ile ergiyik metal damlası çarpışır, farklı parçacıklar oluşur.'],
['toz','Küresel çelik tozunu ne verir?','Merkezkaç atomizasyon','Su atomizasyonu','Mekanik öğütme','★ Merkezkaç atomizasyonla küresel çelik tozu elde edilir. Gaz da küresel verir.'],
['toz','Gözenek parçaya ne yapar?','Mukavemeti ve darbe tokluğunu düşürür','Tokluğu artırır','Yorulma ömrünü uzatır','Gözenek çentik gibi davranır. Mukavemet azalır, darbe tokluğu büyük ölçüde azalır.'],
['toz','Sinterlemenin ilk aşaması ne?','Taneler arası boyun oluşumu','Tane büyümesi','Kapalı gözenek','Boyun oluşumu → boyun büyümesi → kapalı gözenek ve tane büyümesi.'],
['toz','Mekanik alaşımlama ne için?','Sıvı halde karışmayan elementler için','Tozu renklendirmek için','Yağlayıcıyı uçurmak için','Sıvıda karışamayan elementler toz halinde mekanik alaşımlanır.'],
['toz','Karmaşık küçük parçayı tozdan yapamaz mısınız?','Metal enjeksiyon kalıplamayla (MIM) olur','Hiçbir yolla olmaz','Yalnızca dövmeyle olur','Şekil sınırı klasik presleme içindir. MIM ile karmaşık küçük parçalar yapılır.']
];
