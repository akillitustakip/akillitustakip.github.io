{
/* ---- Dersler ---- */
const D=[
["ana","Anatomi","T","Hareket sistemi: kemikler ve eklemler|Kaslar|Üst ekstremite|Alt ekstremite|Baş ve boyun|Toraks ve akciğerler|Kalp ve damarlar|Karın ve sindirim organları|Pelvis ve ürogenital sistem|Merkezi sinir sistemi|Kafa çiftleri|Periferik ve otonom sinirler|Duyu organları|Endokrin ve lenfatik organlar"],
["his","Histoloji ve embriyoloji","T","Hücre|Epitel dokusu|Bağ, kıkırdak ve kemik dokusu|Kas ve sinir dokusu|Kan ve lenfoid organlar|Dolaşım ve solunum sistemi|Sindirim sistemi|Ürogenital sistem|Endokrin organlar ve duyu organları|Deri|Gametogenez ve fertilizasyon|Erken embriyonik gelişim|Plasenta ve zarlar|Organ gelişimi ve anomaliler"],
["fiz","Fizyoloji","T","Hücre ve membran fizyolojisi|Kas fizyolojisi|Sinir sistemi|Duyu fizyolojisi|Kalp fizyolojisi|Dolaşım|Kan fizyolojisi|Solunum|Böbrek ve sıvı-elektrolit|Asit-baz dengesi|Gastrointestinal fizyoloji|Endokrin ve üreme|Metabolizma, ısı ve egzersiz"],
["biy","Tıbbi biyokimya","T","Aminoasitler ve proteinler|Enzimler|Hemoglobin ve porfirinler|Biyoenerjetik ve oksidatif fosforilasyon|Karbonhidrat metabolizması|Lipid metabolizması|Kolesterol ve lipoproteinler|Aminoasit ve azot metabolizması|Nükleotid metabolizması|DNA, RNA ve protein sentezi|Gen ifadesi ve moleküler yöntemler|Tıbbi biyoloji ve genetik|Vitaminler|Mineraller ve eser elementler|Hormon biyokimyası ve sinyal iletimi|Metabolizmanın entegrasyonu|Klinik biyokimya"],
["mik","Tıbbi mikrobiyoloji","T","Genel bakteriyoloji|Sterilizasyon ve dezenfeksiyon|Antibakteriyeller ve direnç|Gram pozitif koklar|Gram pozitif basiller|Gram negatif koklar|Enterik gram negatif basiller|Diğer gram negatif basiller|Anaeroplar|Spiroketler|Mikobakteriler|Klamidya, riketsiya ve mikoplazma|Genel viroloji|DNA virüsleri|RNA virüsleri|Hepatit virüsleri ve HIV|Mikoloji|Protozoonlar|Helmintler ve artropodlar|İmmünoloji"],
["pat","Tıbbi patoloji","T","Hücre zedelenmesi ve ölümü|İnflamasyon ve onarım|Hemodinamik bozukluklar|İmmün sistem patolojisi ve amiloidoz|Neoplazi|Genetik ve çocukluk çağı hastalıkları|Çevresel ve beslenme hastalıkları|Damar|Kalp|Hematopatoloji|Akciğer|Baş ve boyun|Gastrointestinal sistem|Karaciğer, safra yolları ve pankreas|Böbrek ve üriner sistem|Erkek genital sistem|Kadın genital sistem|Meme|Endokrin sistem|Deri|Kemik, eklem ve yumuşak doku|Sinir sistemi ve göz"],
["far","Tıbbi farmakoloji","T","Farmakokinetik|Farmakodinami|Otonom sinir sistemi|Kardiyovasküler ilaçlar|Diüretikler|Kan ve pıhtılaşma ilaçları|Santral sinir sistemi ilaçları|Anestezikler ve opioidler|NSAİİ ve otakoidler|Solunum sistemi ilaçları|Gastrointestinal ilaçlar|Endokrin ilaçlar|Antibakteriyeller|Antiviral, antifungal ve antiparaziterler|Antineoplastikler|İmmünofarmakoloji|Toksikoloji"],
["dah","Dahiliye","K","Kardiyoloji|Göğüs hastalıkları|Gastroenteroloji|Hepatoloji|Nefroloji|Sıvı-elektrolit ve asit-baz|Endokrinoloji|Diyabet ve metabolizma|Hematoloji|Onkoloji|Romatoloji|Enfeksiyon hastalıkları|Geriatri|Acil ve yoğun bakım"],
["ped","Pediatri","K","Yenidoğan|Büyüme ve gelişme|Beslenme ve vitamin eksiklikleri|Aşılar ve sosyal pediatri|Çocuk kalp hastalıkları|Çocuk göğüs hastalıkları|Çocuk gastroenteroloji ve hepatoloji|Çocuk nefroloji|Sıvı-elektrolit|Çocuk endokrinoloji|Çocuk hematoloji|Çocuk onkoloji|Çocuk nöroloji|Çocuk enfeksiyon|Metabolik hastalıklar|Genetik ve dismorfoloji|İmmünoloji ve allerji|Çocuk romatoloji|Çocuk acil ve zehirlenmeler"],
["cer","Genel cerrahi","K","Travma ve yanık|Şok ve sıvı-elektrolit|Cerrahi beslenme ve metabolizma|Cerrahi enfeksiyonlar ve yara iyileşmesi|Hemostaz ve transfüzyon|Transplantasyon|Meme|Tiroid ve paratiroid|Adrenal ve endokrin tümörler|Özofagus ve fıtıkları|Mide ve duodenum|İnce bağırsak|Apendiks|Kolon ve rektum|Anorektal hastalıklar|Karaciğer|Safra kesesi ve yolları|Pankreas|Dalak|Karın duvarı fıtıkları|Akut karın ve ileus|Yumuşak doku ve deri tümörleri"],
["kad","Kadın hastalıkları ve doğum","K","Üreme fizyolojisi ve menstrüel siklus|Amenore ve PKOS|İnfertilite|Kontrasepsiyon|Menopoz|Genital enfeksiyonlar|Endometriozis ve myom|Ürojinekoloji|Serviks kanseri|Endometrium kanseri|Over tümörleri|Vulva, vajen ve trofoblastik hastalıklar|Gebelik fizyolojisi ve antenatal takip|Prenatal tanı|Erken gebelik kanamaları ve ektopik|Preeklampsi ve hipertansiyon|Gebelikte sistemik hastalıklar|Üçüncü trimester kanamaları|Doğum eylemi|Erken doğum ve çoğul gebelik|Postpartum dönem"],
["kd","Küçük stajlar (dahili)","K","Nöroloji|Psikiyatri|Dermatoloji|Fizik tedavi ve rehabilitasyon|Radyoloji|Nükleer tıp|Halk sağlığı ve biyoistatistik|Adli tıp|Aile hekimliği|Acil tıp"],
["kc","Küçük stajlar (cerrahi)","K","Kulak burun boğaz|Göz hastalıkları|Ortopedi ve travmatoloji|Üroloji|Beyin cerrahisi|Kalp ve damar cerrahisi|Göğüs cerrahisi|Plastik cerrahi|Çocuk cerrahisi|Anesteziyoloji ve reanimasyon"]
].map(([id,ad,b,k])=>({id,ad,b,k:k.split("|")}));
const DM=Object.fromEntries(D.map(d=>[d.id,d]));
/* 2026 kılavuzundaki soru sayıları */
const G=[["ana","Anatomi",13,"T"],["his","Histoloji ve embriyoloji",7,"T"],["fiz","Fizyoloji",8,"T"],["biy","Biyokimya",18,"T"],["mik","Mikrobiyoloji",18,"T"],["pat","Patoloji",18,"T"],["far","Farmakoloji",18,"T"],["dg","Dahiliye grubu",35,"K"],["ped","Pediatri",25,"K"],["cg","Cerrahi grubu",30,"K"],["kad","Kadın doğum",10,"K"]];
const PV={mt:28,st:22,mk:32,sk:22,s:9.5,eb:76};

/* ---- Yardımcılar ---- */
const $=s=>document.querySelector(s),esc=v=>String(v??"").replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const iso=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")};
const gno=s=>{const[a,b,c]=s.split("-").map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)};
const gun=(s,n)=>new Date((gno(s)+n)*864e5).toISOString().slice(0,10);
const once=s=>{const n=gno(iso())-gno(s);return n<=0?"bugün":n==1?"dün":n<7?n+" gün önce":n<56?(n%7?n+" gün önce":n/7+" hafta önce"):Math.floor(n/30)+" ay önce"};
const trh=s=>new Date(s+"T12:00").toLocaleDateString("tr-TR",{day:"numeric",month:"long",weekday:"short"});
const sure=d=>d<60?d+" dk":Math.floor(d/60)+" sa"+(d%60?" "+d%60+" dk":"");
const sy=n=>(Math.round(n*100)/100).toLocaleString("tr-TR",{maximumFractionDigits:2});
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const S={p:null,kayitlar:[],bankalar:[],denemeler:[],yanlis:[]};
let st,uid=null,U=null,yon=false,yerel=false,hazir=false,sekme="konu",seciliBanka="",yd="",gr="top",yn=12,secDers="ped",profiller={},yonetim=null;

const uyar=t=>{$("#uyari").innerHTML=t?`<p>${esc(t)}</p>`:""};
let tz;const toast=(t,geri)=>{const e=$("#toast");e.innerHTML=`<span>${esc(t)}</span>${geri?"<button>Geri al</button>":""}`;e.hidden=false;if(geri)e.querySelector("button").onclick=()=>{e.hidden=true;dene(geri)};clearTimeout(tz);tz=setTimeout(()=>e.hidden=true,6000)};
const dene=async(f,ok)=>{try{await f();if(ok)toast(ok);return true}catch(e){toast(e?.code=="quota_exceeded"?"Depolama doldu. Eski fotoğrafları silip tekrar dene.":e?.code=="invalid_argument"?"Bu hesapla kayıt yapma yetkin yok.":"Kaydedilemedi, tekrar dene.");return false}};

/* ---- Hesaplar ---- */
const gunler=f=>[...new Set(S.kayitlar.filter(f).map(k=>k.g))].sort();
const dersSon=d=>gunler(k=>k.d==d).at(-1);
const AR=[1,7,21,90];
const konuBil=(d,k)=>{const g=gunler(x=>x.d==d&&x.k.includes(k));if(!g.length)return{n:0,i:0};const a=gno(g[0]);let i=0;for(const x of g.slice(1))while(i<4&&gno(x)>=a+AR[i])i++;
 return{n:g.length,i,son:g.at(-1),v:i<4?gun(g[0],Math.max(AR[i],gno(g.at(-1))+1-a)):null}};
const kalan=()=>S.p?.sinav?gno(S.p.sinav)-gno(iso()):-1;
const sinavH=()=>{const n=kalan();return`<div class="r sb" style="margin-bottom:18px">${n>=0?`<span style="font-size:20px;font-weight:600">${n?"Sınava "+n+" gün":"Sınav bugün, başarılar"}</span>`:""}<button class="g" data-a="sinav">${n>=0?"Tarihi değiştir":"Sınav tarihini gir"}</button></div>`};
const tekrarlar=()=>{const o=[];for(const d of D)for(const k of new Set(S.kayitlar.filter(x=>x.d==d.id).flatMap(x=>x.k))){const b=konuBil(d.id,k);if(b.v&&!(kalan()>=0&&b.v>=S.p.sinav))o.push({d,k,...b})}return o.sort((a,b)=>a.v<b.v?-1:1)};
const gunDk=()=>{const o={};for(const k of S.kayitlar)o[k.g]=(o[k.g]||0)+k.dk;return o};
const net=x=>x?x.d-x.y/4:0;
const bnet=(n,b)=>G.reduce((t,g)=>g[3]==b?t+net(n[g[0]]):t,0);
const puan=n=>{const v={...PV,...S.p?.puan},a=50+10*(bnet(n,"T")-v.mt)/v.st,b=50+10*(bnet(n,"K")-v.mk)/v.sk;
 const f=ap=>Math.max(0,Math.min(85,55+30*(7*(ap-50)-v.s)/(7*(v.eb-50)-v.s)));return{K:f(.4*a+.6*b),T:f(.6*a+.4*b)}};
let oz;const ozet=()=>{clearTimeout(oz);oz=setTimeout(()=>{if(!S.p)return;const g=gunDk(),m={};for(const k of S.kayitlar)m[k.d]=(m[k.d]||0)+k.dk;
 const bas=gun(iso(),-60),dn=[...S.denemeler].sort((a,b)=>a.g<b.g?-1:1).map(x=>bnet(x.n,"T")+bnet(x.n,"K"));
 st.yazP({ozet:{top:S.kayitlar.reduce((t,k)=>t+k.dk,0),son:Object.keys(g).sort().at(-1)||"",gun:Object.entries(g).filter(x=>x[0]>bas).map(([a,b])=>({a,b})),ders:Object.entries(m).map(([a,b])=>({a,b})),den:dn.slice(-10)}}).catch(()=>{})},1200)};

const hedef=g=>(S.p?.hedefler||[]).filter(x=>x.g<=g).at(-1)?.dk||0;
const bugunDk=()=>{const s=sc();return(gunDk()[iso()]||0)+(s.durum!="yok"&&iso(s.ilk)==iso()?Math.floor(gecen()/6e4):0)};
const seri=()=>{const g=gunDk(),b=iso(),t=x=>{const h=hedef(x);return h&&(x==b?bugunDk():g[x]||0)>=h};let n=t(b)?1:0,x=gun(b,-1);while(t(x)){n++;x=gun(x,-1)}return n};
const hedefH=()=>{const h=hedef(iso());if(!h)return`<button class="g" data-a="hedef">Günlük hedef koy</button>`;const d=bugunDk(),n=seri();
 return`<div class="r sb"><b>${sure(d)} / ${sure(h)}</b><button class="g" data-a="hedef">Hedefi değiştir</button></div><div class="hb" role="progressbar" aria-label="Günlük hedef" aria-valuemin="0" aria-valuemax="${h}" aria-valuenow="${Math.min(d,h)}"><i style="width:${Math.min(100,d/h*100)}%"></i></div><p style="margin-top:8px">${d>=h?"Bugünkü hedef tamam. ":sure(h-d)+" kaldı. "}${n>1?n+" gündür hedefini tutturuyorsun.":""}</p>`};

/* ---- Sayaç ---- */
const sc=()=>S.p?.sayac||{durum:"yok"};
const gecen=()=>{const s=sc();return s.durum=="yok"?0:s.bir+(s.durum=="acik"?Math.max(0,Date.now()-s.bas):0)};
const saat=ms=>{const s=Math.floor(ms/1000),p=n=>String(n).padStart(2,"0");return(s>=3600?Math.floor(s/3600)+":":"")+p(Math.floor(s/60)%60)+":"+p(s%60)};
setInterval(()=>{const e=$("#saat");if(e)e.textContent=saat(gecen());const k=$("#hedef");if(k&&sc().durum=="acik"&&k.dataset.v!=bugunDk()){k.dataset.v=bugunDk();if(!k.contains(document.activeElement))k.innerHTML=hedefH()}},500);

/* ---- Parçalar ---- */
const dsec=(id,v,bos)=>`<select id="${id}">${bos?`<option value="">${bos}</option>`:""}${["T","K"].map(b=>`<optgroup label="${b=="T"?"Temel bilimler":"Klinik bilimler"}">${D.filter(d=>d.b==b).map(d=>`<option value="${d.id}"${d.id==v?" selected":""}>${d.ad}</option>`).join("")}</optgroup>`).join("")}</select>`;
const bal=b=>`<span class="bb" role="img" aria-label="${b.i} / 4 tekrar tamam">${["1g","1h","3h","3a"].map((x,i)=>`<i class="${i<b.i?"f":""}">${x}</i>`).join("")}</span>`;
const bant=(h,c="")=>`<section class="w sec ${c}"><div>${h}</div></section>`;

const V={};
V.bugun=()=>{const s=sc(),b=iso(),g=gunDk(),on=[...Array(14)].map((_,i)=>gun(b,i-13));
 const tk=tekrarlar(),bu=tk.filter(x=>x.v<=b),ya=tk.filter(x=>x.v>b).slice(0,4);
 const uz=D.map(d=>({d,s:dersSon(d.id)})).filter(x=>x.s&&gno(b)-gno(x.s)>=20).sort((a,c)=>a.s<c.s?-1:1);
 const gs=[...new Set(S.kayitlar.map(k=>k.g))].sort().reverse().slice(0,gs_n);
 return `<section class="w timer"><div><div>${sinavH()}<div class="saat" id="saat">${saat(gecen())}</div>
 ${s.durum=="yok"?`<label style="margin-top:16px">Ders ${dsec("sayacDers",secDers)}</label><div class="r"><button data-a="bas">Başlat</button><button class="g" data-a="elle">Elle ekle</button></div>`
 :`<p style="margin:12px 0;font-size:18px">${DM[s.d]?.ad||""}${s.durum=="dur"?", duraklatıldı":""}</p><div class="r"><button data-a="bitir">Bitir ve kaydet</button><button class="g" data-a="${s.durum=="acik"?"durakla":"devam"}">${s.durum=="acik"?"Duraklat":"Devam et"}</button></div>`}
 <div id="hedef" style="margin-top:22px">${hedefH()}</div></div><div><div class="opt" role="img" aria-label="Son 14 günün çalışma süresi">${on.map(x=>{const n=Math.min(12,Math.round((g[x]||0)/30));return`<div class="${x==b?"b":""}" title="${trh(x)}: ${sure(g[x]||0)}">${[...Array(12)].map((_,i)=>`<i class="${12-i<=n||(i==11&&g[x])?"f":""}"></i>`).join("")}<span>${+x.slice(8)}</span></div>`}).join("")}</div>
 <p class="cap">Her yuvarlak yarım saat. Bugün ${sure(g[b]||0)}, son 7 gün ${sure(on.slice(7).reduce((t,x)=>t+(g[x]||0),0))}.</p></div></div></section>
 ${bant(`<div class="two"><div><h2>Bugün tekrar et</h2><ul>${bu.map(x=>`<li class="x"><div><b>${esc(x.k)}</b><br><span class="mut">${x.d.ad}, ${x.n} kez, ${once(x.son)}</span><br>${bal(x)}</div><button data-a="tekrar" data-d="${x.d.id}" data-k="${esc(x.k)}">Tekrar ettim</button></li>`).join("")||`<li class="mut">Bugün için bekleyen tekrar yok. Bir konu çalıştığında 1. gün, 1. hafta, 3. hafta ve 3. ayda burada çıkar.</li>`}</ul>
 ${ya.length?`<h3 style="margin-top:22px">Sıradakiler</h3><ul>${ya.map(x=>`<li>${esc(x.k)} <span class="mut">${x.d.ad}, ${trh(x.v)}</span></li>`).join("")}</ul>`:""}
 ${uz.length?`<h3 style="margin-top:22px">Uzun süredir bakmadıkların</h3><ul>${uz.map(x=>`<li class="x"><span>${x.d.ad}</span><span class="et k">${once(x.s)}</span></li>`).join("")}</ul>`:""}</div>
 <div><h2>Çalışma günlüğü</h2>${gs.map(x=>`<ul><li style="border:0;padding-bottom:4px"><b>${trh(x)}</b> <span class="mut">${sure(g[x])}</span></li>${S.kayitlar.filter(k=>k.g==x).sort((a,c)=>c.t-a.t).map(k=>`<li class="x"><div>${DM[k.d]?.ad}${k.dk?", "+sure(k.dk):""}<br><span class="mut">${esc(kayitAc(k))}</span></div><button class="q" data-a="duzenle" data-id="${k.id}">Düzenle</button></li>`).join("")}</ul>`).join("")||`<p class="mut" style="margin-top:12px">Henüz kayıt yok. Sayacı başlat ya da elle ekle.</p>`}
 ${new Set(S.kayitlar.map(k=>k.g)).size>gs_n?`<button data-a="dahag">Daha eski günler</button>`:""}</div></div>`)}`};
let gs_n=5;
const bankaAd=id=>S.bankalar.find(b=>b.id==id)?.ad||"Soru bankası";
const kayitAc=k=>(k.t2=="soru"?bankaAd(k.b)+(k.tam?", tamamı":""):"Konu anlatımı")+(k.k.length?": "+k.k.join(", "):"");

V.dersler=()=>bant(`<h1>Dersler</h1>${["T","K"].map(b=>`<h2 style="margin:26px 0 8px">${b=="T"?"Temel bilimler":"Klinik bilimler"}</h2><div class="dl">${D.filter(d=>d.b==b).map(d=>{const s=dersSon(d.id),n=new Set(S.kayitlar.filter(k=>k.d==d.id).flatMap(k=>k.k)).size,dk=S.kayitlar.reduce((t,k)=>k.d==d.id?t+k.dk:t,0);
 return`<button data-a="ders" data-d="${d.id}"><span>${d.ad}<small>${n} / ${d.k.length} konu${dk?", "+sure(dk):""}</small></span><span class="et ${s&&gno(iso())-gno(s)>=21?"k":""}">${s?once(s):"başlanmadı"}</span></button>`}).join("")}</div>`).join("")}`);
V.ders=id=>{const d=DM[id];if(!d)return V.dersler();const bk=S.bankalar.filter(b=>b.d==id);if(!bk.some(b=>b.id==seciliBanka))seciliBanka=bk[0]?.id||"";
 const so=sekme=="soru",f=k=>k.d==id&&(so?k.t2=="soru"&&k.b==seciliBanka:k.t2!="soru"),s=dersSon(id),b=iso();
 const say=k=>gunler(x=>f(x)&&(x.k.includes(k))).length,tam=gunler(x=>f(x)&&x.tam).length+(so?Math.min(...d.k.map(say)):0);
 const liste=`<ul>${d.k.map(k=>{const g=gunler(x=>f(x)&&x.k.includes(k)),bg=g.at(-1)==b;return`<li class="x"><div>${k}<br><span class="mut">${g.length?g.length+" kez, "+once(g.at(-1)):"henüz çalışılmadı"}</span> ${so?"":bal(konuBil(id,k))}</div><button class="${bg?"on":""}" aria-pressed="${bg}" data-a="isaret" data-d="${id}" data-k="${k}">${bg?"Bugün çalıştım":"İşaretle"}</button></li>`}).join("")}</ul>`;
 return bant(`<a href="#dersler" style="color:var(--ac)">Tüm dersler</a><div class="r sb" style="margin:8px 0 16px"><h1>${d.ad}</h1><span class="mut">${s?"Son çalışma: "+once(s):"Henüz başlanmadı"}</span></div>
 <div class="r"><button class="${so?"":"on"}" data-a="sekme" data-s="konu">Konu anlatımı</button><button class="${so?"on":""}" data-a="sekme" data-s="soru">Soru bankası</button></div>
 ${so?`<div class="r" style="margin-top:16px">${bk.map(x=>`<button class="${x.id==seciliBanka?"on":""}" data-a="banka" data-id="${x.id}">${esc(x.ad)}</button>`).join("")}<button class="q" data-a="bankaEkle" data-d="${id}">Soru bankası ekle</button></div>
 ${seciliBanka?`<div class="r sb" style="margin-top:18px"><p><span class="big">${tam}</span> kez baştan sona bitti</p><div class="r"><button class="p" data-a="tamami" data-d="${id}">Tamamını bitirdim</button><button class="q" data-a="bankaSil" data-id="${seciliBanka}">Kitabı sil</button></div></div>${liste}`:`<p class="mut" style="margin-top:14px">Kullandığın kitabın adını ekle, sonra konu konu ya da tamamını işaretle.</p>`}`:liste}`)};

V.denemeler=()=>{const l=[...S.denemeler].sort((a,b)=>a.g<b.g?1:-1),s=l[0];
 return bant(`<div class="r sb"><h1>Denemeler</h1><div class="r"><button data-a="puanAyar">Puan ayarı</button><button class="p" data-a="deneme">Deneme ekle</button></div></div>
 ${s?`<div class="r" style="gap:28px;margin:22px 0"><div><div class="big">${sy(bnet(s.n,"T")+bnet(s.n,"K"))}</div>son toplam net</div><div><div class="big">${sy(puan(s.n).K)}</div>tahmini K puanı</div><div><div class="big">${sy(puan(s.n).T)}</div>tahmini T puanı</div></div>
 <label style="max-width:320px">Gelişim<select id="grafik"><option value="top">Toplam net</option>${G.map(g=>`<option value="${g[0]}"${g[0]==gr?" selected":""}>${g[1]} neti</option>`).join("")}</select></label><svg id="svg" role="img" aria-label="Net gelişimi"></svg>
 <div class="sc"><table><thead><tr><th>Deneme<th>Temel<th>Klinik<th>Toplam<th>K<th>T<th></thead>${l.map(x=>{const p=puan(x.n);return`<tr><td>${esc(x.ad||"Deneme")}<br><span class="mut">${trh(x.g)}</span><td>${sy(bnet(x.n,"T"))}<td>${sy(bnet(x.n,"K"))}<td><b>${sy(bnet(x.n,"T")+bnet(x.n,"K"))}</b><td>${sy(p.K)}<td>${sy(p.T)}<td><button class="q" data-a="deneme" data-id="${x.id}">Düzenle</button>`}).join("")}</table></div>
 <p class="mut" style="margin-top:14px">Puanlar tahmindir. Formül kılavuzdaki gibi, ama ÖSYM ortalama ve standart sapmayı yayımlamadığı için bu değerler varsayılıyor. “Puan ayarı”ndan değiştirebilirsin.</p>`:`<p class="mut" style="margin-top:14px">İlk denemeni ekle. Doğru ve yanlış sayılarını yaz, netler ve tahmini puan kendiliğinden çıkar.</p>`}`)};
const ciz=()=>{const e=$("#svg");if(!e)return;const l=[...S.denemeler].sort((a,b)=>a.g<b.g?-1:1).slice(-12),v=l.map(x=>gr=="top"?bnet(x.n,"T")+bnet(x.n,"K"):net(x.n[gr])),w=e.clientWidth,h=220,mx=Math.max(...v),mn=Math.min(...v),r=mx-mn||1;
 const X=i=>l.length<2?w/2:28+i*(w-56)/(l.length-1),Y=n=>h-44-(n-mn)/r*(h-90);
 e.innerHTML=`<polyline fill="none" stroke="var(--ac)" stroke-width="3" points="${v.map((n,i)=>X(i)+","+Y(n)).join(" ")}"/>`+v.map((n,i)=>`<circle cx="${X(i)}" cy="${Y(n)}" r="6" fill="var(--fill)"/><text x="${X(i)}" y="${Y(n)-13}" text-anchor="middle">${sy(n)}</text>${w/l.length>44||i%2==0?`<text x="${X(i)}" y="${h-8}" text-anchor="middle" style="fill:var(--mut);font-weight:400">${+l[i].g.slice(8)}.${l[i].g.slice(5,7)}</text>`:""}`).join("")};

V.yanlislar=()=>{const t=[...S.yanlis].filter(x=>!yd||x.d==yd).sort((a,b)=>b.t-a.t);
 return bant(`<div class="r sb"><h1>Yanlış defteri</h1><label class="file">Fotoğraf ekle<input id="dosya" type="file" accept="image/*" hidden></label></div><p class="mut" style="margin:8px 0 14px">Fotoğrafları yalnızca sen görürsün. Hasta bilgisi içeren görüntü yükleme.</p>
 <label style="max-width:320px">Ders ${dsec("yanlisDers",yd,"Tümü")}</label>
 ${t.length?`<div class="fg">${t.slice(0,yn).map(x=>`<button data-a="foto" data-id="${x.id}"><img data-f="${x.id}" alt="Soru fotoğrafı" hidden><div class="bos" data-b="${x.id}"></div><span><b>${x.d?DM[x.d]?.ad:"Derssiz"}</b>${x.k?"<br>"+esc(x.k):""}${x.ok?"<br>Artık yapabiliyorum":""}</span></button>`).join("")}</div>${t.length>yn?`<button style="margin-top:16px" data-a="dahay">Daha fazla</button>`:""}`:`<p style="margin-top:18px">${yd?"Bu derste kayıtlı soru yok.":"Yapamadığın ilk sorunun fotoğrafını ekle, istediğin zaman dönüp bak."}</p>`}`)};
const fc={};const fotolar=()=>document.querySelectorAll("img[data-f]").forEach(async e=>{const id=e.dataset.f;try{const v=fc[id]??=await st.foto(id);if(/^data:image\//.test(v||"")){e.src=v;e.hidden=false;const b=document.querySelector(`[data-b="${id}"]`);if(b)b.hidden=true}}catch{}});

V.hesap=()=>bant(`<h1>Hesap ve KVKK</h1><div class="kv" style="margin-top:16px">${kvkk()}<h3>Oturum</h3><p>${esc(oturum?.user.email)}</p><div class="r"><button data-a="cikis">Çıkış yap</button><button data-a="sifre">Şifre değiştir</button></div><h3>Hesabımı sil</h3><p>Üyeliğin, çalışma kayıtların, denemelerin ve fotoğrafların kalıcı olarak silinir.</p><div><button data-a="hepsiSil">Hesabımı sil</button></div></div>`);
const kvkk=()=>`<h3>KVKK aydınlatma metni (taslak)</h3><p>Bu metin, 6698 sayılı Kanun’un 10. maddesi uyarınca seni bilgilendirmek için hazırlandı. Veri sorumlusu: ${esc(AY.sorumlu)}. İletişim: ${esc(AY.eposta)}.</p><ul>
<li><b>Toplanan veriler:</b> adın, e-posta adresin, sınav tarihin ve günlük hedefin, çalışma sürelerin, ders ve konu kayıtların, soru bankası adların, deneme sonuçların, yüklediğin soru fotoğrafları.</li>
<li><b>Amaç:</b> ilerlemeni ve günlük hedefini göstermek, tekrarları hatırlatmak ve siteyi yönetmek.</li>
<li><b>Site yöneticisi</b> ne çalıştığını, ne kadar çalıştığını ve deneme sonuçlarını görebilir. Soru fotoğrafların yönetim panelinde görünmez. Altyapıyı yöneten kişi teknik bir zorunlulukta bu dosyalara erişebilir.</li>
<li><b>Saklama:</b> veriler Supabase altyapısında, yurt dışında (İrlanda) tutulur; site GitHub Pages üzerinden yayınlanır. Hesabını silene kadar saklanır.</li>
<li><b>Hakların:</b> Kanun’un 11. maddesine göre verilerini öğrenebilir, düzeltilmesini veya silinmesini yukarıdaki e-postadan isteyebilirsin. “Hesap” bölümünden kendin de silebilirsin.</li></ul>`;
V.giris=()=>bant(`<h1>Çalıştığını yaz, tekrarı unutma</h1><p style="margin:12px 0 22px;max-width:60ch">Süreni tut, dersini işaretle, deneme netlerini ve yapamadığın soruları tek yerde topla.</p><div class="kv">${kvkk()}<label class="c"><input type="checkbox" id="onay"> Aydınlatma metnini okudum, site yöneticisinin çalışma verilerimi görebileceğini biliyorum.</label><div><button class="p" data-a="onayla">Başla</button></div></div>`);

V.yonetim=()=>{if(!yon)return V.bugun();if(!yonetim)return bant(`<h1>Yönetim</h1><p style="margin-top:12px">Üyeler yükleniyor…</p>`);
 const b7=gun(iso(),-7),h=o=>(o.gun||[]).reduce((t,x)=>x.a>b7?t+x.b:t,0),l=yonetim.map(x=>({...x,o:x.ozet||{}})).sort((a,b)=>h(b.o)-h(a.o)),dt={};for(const x of l)for(const y of x.o.ders||[])dt[y.a]=(dt[y.a]||0)+y.b;
 const ds=Object.entries(dt).filter(x=>x[1]&&DM[x[0]]).sort((a,b)=>b[1]-a[1]),mx=ds[0]?.[1]||1;
 return bant(`<div class="r sb"><h1>Yönetim</h1><button data-a="yenile">Yenile</button></div><div class="r" style="gap:28px;margin:20px 0"><div><div class="big">${l.length}</div>üye</div><div><div class="big">${l.filter(x=>h(x.o)).length}</div>son 7 günde çalışan</div><div><div class="big">${sure(l.reduce((t,x)=>t+h(x.o),0))}</div>son 7 günde toplam</div></div>
 <div class="sc"><table><thead><tr><th>Üye<th>Son 7 gün<th>Toplam<th>En çok<th>Son çalışma<th>Son deneme neti<th>Net ortalaması</thead>${l.map((x,i)=>{const e=[...(x.o.ders||[])].sort((a,b)=>b.b-a.b)[0],n=x.o.den||[];return`<tr><td>${esc(profiller[x.id]?.name||"Üye "+(i+1))}<td>${sure(h(x.o))}<td>${sure(+x.o.top||0)}<td>${e?esc(DM[e.a]?.ad||""):""}<td>${x.o.son?esc(once(x.o.son)):""}<td>${n.length?sy(n.at(-1)):""}<td>${n.length?sy(n.reduce((a,b)=>a+b,0)/n.length):""}`}).join("")}</table></div>
 <h2 style="margin:28px 0 8px">Tüm üyeler neye çalışıyor</h2>${ds.map(([a,b])=>`<div style="margin:10px 0"><div class="r sb"><span>${DM[a].ad}</span><span>${sure(b)}</span></div><div class="bar"><i style="width:${b/mx*100}%"></i></div></div>`).join("")||`<p class="mut">Henüz süre kaydı yok.</p>`}`)};
const yukle=async()=>{try{const s=await st.herkes();yonetim=s.docs.map(d=>{const v=d.data()||{},o=v.ozet||{},l=x=>Array.isArray(x)?x:[],c=x=>l(x).map(y=>({a:String(y?.a??""),b:+y?.b||0}));return{ad:v.ad,id:d.id,ozet:{top:+o.top||0,son:/^\d{4}-\d\d-\d\d$/.test(o.son)?o.son:"",gun:c(o.gun),ders:c(o.ders),den:l(o.den).map(Number).filter(Number.isFinite)}}});profiller=await U.profiles(yonetim.map(x=>x.id));if(location.hash=="#yonetim")ciz_()}catch{toast("Üyeler yüklenemedi, tekrar dene.")}};

/* ---- Öğrenme: bilimsel çalışmalar ---- */
const BC=[
{b:"Tekrarı aralıklarla yap",c:"Cepeda ve ark., 2008",p:"https://www.evullab.org/pdf/CepedaVulRohrerWixtedPashler-PS-2008.pdf",
o:"1.354 kişi 32 bilgi öğrendi, farklı aralıklardan sonra bir kez tekrar etti ve bir yıla kadar sonra test edildi. En iyi aralık, sınavın ne kadar uzakta olduğuna bağlı çıktı: sınav uzaklaştıkça aralık da uzuyor.",
t:"Denenen aralıklar içinde en iyisi",u:" gün",v:[["Test 7 gün sonra",1],["Test 35 gün sonra",11],["Test 70 gün sonra",21],["Test 350 gün sonra",21]],
s:"Çalıştığın konu 1. gün, 1. hafta, 3. hafta ve 3. ayda karşına çıkar.",
d:"Çalışmada tek bir tekrar denendi. 1 gün, 1 hafta, 3 hafta, 3 ay sırası bu bulgularla uyumlu bir uyarlamadır; tam bu sıra ayrıca sınanmadı."},
{b:"Okumak yerine kendini test et",c:"Roediger ve Karpicke, 2006",p:"https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf",
o:"180 üniversite öğrencisi bir metni ya dört kez okudu ya da bir kez okuyup üç kez hatırlamaya çalıştı. Beş dakika sonra çok okuyanlar öndeydi (%83’e karşı %71). Bir hafta sonra sonuç tersine döndü.",
t:"Bir hafta sonra hatırlanan",u:"%",v:[["Dört kez okuyanlar",40],["Bir kez okuyup üç kez test olanlar",61]],
s:"Soru bankası sekmesi, denemeler ve yanlış defteri bunun için var.",
d:"Kısa metinlerle, laboratuvarda yapıldı."},
{b:"Çok soru çöz",c:"Deng ve ark., 2015",p:"https://link.springer.com/content/pdf/10.1007%2Fs40037-015-0220-x.pdf",
o:"72 tıp öğrencisinin ABD’deki hekimlik sınavına (USMLE Step 1) nasıl hazırlandığı incelendi. Diğer etkenler hesaba katıldığında, çözülen her 445 soru yaklaşık 1 puan artışla ilişkiliydi.",
s:"Kitabı kaç kez bitirdiğin ve hangi konuları çözdüğün soru bankası sekmesinde yazar.",
d:"Tek okulda, öğrencilerin kendi beyanıyla yapıldı. İlişki gösterir, neden-sonuç kanıtlamaz."},
{b:"Konuları karıştırarak soru çöz",c:"Rohrer ve Taylor, 2007",p:"https://www.gwern.net/doc/psychology/spaced-repetition/2007-rohrer.pdf",
o:"Öğrenciler matematik sorularını ya tür tür ya da karışık çözdü. Çalışırken tür tür çözenler daha başarılıydı (%89’a karşı %60). Bir hafta sonraki testte karışık çözenler açık ara öne geçti.",
t:"Bir hafta sonraki test başarısı",u:"%",v:[["Tür tür çözenler",20],["Karışık çözenler",63]],
s:"Çalışma eklerken birden çok konu seçebilirsin. Denemeler de doğal olarak karışıktır.",
d:"Bu deneyi 18 öğrenci tamamladı ve konu matematikti."},
{b:"Kendine anlat",c:"Bisra ve ark., 2018",p:"https://www.gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf",
o:"64 araştırmayı ve 5.917 kişiyi birleştiren meta-analiz. Öğrendiğini kendi cümleleriyle açıklamaya yönlendirilenler, yönlendirilmeyenlerden orta düzeyde daha iyi öğrendi (g = 0,55).",
s:"Yanlış defterindeki not alanına doğru cevabın nedenini kendi cümlenle yaz.",
d:"Çalışmaların çoğu harcanan süreyi bildirmedi, yani kazancın bir kısmı fazladan süreden gelebilir."},
{b:"Saati değil, odağı artır",c:"May ve Elder, 2018",p:"https://educationaltechnologyjournal.springeropen.com/track/pdf/10.1186/s41239-018-0096-z",
o:"Ders çalışırken telefon, mesaj ve sosyal medyayla bölünmeyi inceleyen 38 makalelik derleme. Bölünerek çalışmak daha düşük notlarla, daha zayıf hatırlamayla ve aynı iş için daha uzun süreyle ilişkili bulundu.",
t:"Aynı metni bitirme süresi",u:" dk",v:[["Yalnızca okuyanlar",8.2],["Okurken mesajlaşanlar",12.6]],
s:"Sayacı başlatınca telefonu sessize al, ara verince sayacı duraklat. Böylece süren gerçekten çalıştığın süre olur.",
d:"Notlarla ilgili bulguların çoğu ilişki gösterir, neden-sonuç kanıtlamaz. Süre karşılaştırması derlemede aktarılan tek bir deneyden (Fox ve ark., 2009)."},
{b:"Altını çizmek yetmez",c:"Dunlosky ve ark., 2013",p:"https://www.unb.ca/fredericton/cetl/_assets/documents/teaching-tips/instructional-methods/effectivelearningtechniquescogedpsychology.pdf",
o:"On çalışma yöntemini karşılaştıran derleme. <b>Yüksek yararlı:</b> kendini test etme, aralıklı çalışma. <b>Orta:</b> “neden” diye sorma, kendine açıklama, karışık çalışma. <b>Düşük:</b> özet çıkarma, altını çizme, anahtar sözcükle ezber, zihinde canlandırma, tekrar okuma.",
s:"Tekrar gününde konuyu baştan okumak yerine önce soru çöz.",
d:"Düşük yararlı demek işe yaramaz demek değil; kanıt zayıf ya da kazanç sınırlı demek."}];
const KY=[
["Bisra, K., Liu, Q., Nesbit, J. C., Salimi, F., & Winne, P. H. (2018). Inducing self-explanation: A meta-analysis. Educational Psychology Review.","10.1007/s10648-018-9434-x"],
["Cepeda, N. J., Vul, E., Rohrer, D., Wixted, J. T., & Pashler, H. (2008). Spacing effects in learning: A temporal ridgeline of optimal retention. Psychological Science, 19(11), 1095–1102."],
["Deng, F., Gluckstein, J. A., & Larsen, D. P. (2015). Student-directed retrieval practice is a predictor of medical licensing examination performance. Perspectives on Medical Education, 4, 308–313.","10.1007/s40037-015-0220-x"],
["Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1), 4–58."],
["May, K. E., & Elder, A. D. (2018). Efficient, helpful, or distracting? A literature review of media multitasking in relation to academic performance. International Journal of Educational Technology in Higher Education, 15, 13.","10.1186/s41239-018-0096-z"],
["Roediger, H. L., III, & Karpicke, J. D. (2006). Test-enhanced learning: Taking memory tests improves long-term retention. Psychological Science, 17(3), 249–255."],
["Rohrer, D., & Taylor, K. (2007). The shuffling of mathematics problems improves learning. Instructional Science, 35, 481–498.","10.1007/s11251-007-9015-8"]];
V.ogrenme=()=>bant(`<h1>En iyi öğrenme yöntemleri</h1><p style="margin:12px 0 28px;max-width:62ch">En güçlü kanıt iki yöntemde: aralıklı tekrar ve kendini test etmek. Aşağıda çalışmaların özeti, sınırları ve PDF’leri var.</p>${BC.map(x=>{const m=Math.max(...(x.v||[[0,1]]).map(y=>y[1]));return`<article class="two bc"><div><h2>${x.b}</h2><p class="mut" style="margin:6px 0 12px">${x.c}</p><p>${x.o}</p><p style="margin-top:12px"><a href="${x.p}" target="_blank" rel="noopener">${x.pt||"Çalışmanın PDF’i"}</a></p></div><div>${x.v?`<h3>${x.t}</h3>${x.v.map(y=>`<div style="margin:10px 0"><div class="r sb"><span>${y[0]}</span><b>${x.u=="%"?"%"+y[1]:sy(y[1])+x.u}</b></div><div class="bar"><i style="width:${y[1]/m*100}%"></i></div></div>`).join("")}`:""}<p style="margin-top:${x.v?16:0}px"><b>Sitede:</b> ${x.s}</p><p class="mut" style="margin-top:8px"><b>Sınırı:</b> ${x.d}</p></div></article>`}).join("")}<h2 style="margin-top:36px">Kaynakça</h2><ul>${KY.map(([k,d])=>`<li>${k}${d?` <a href="https://doi.org/${d}" target="_blank" rel="noopener">doi.org/${d}</a>`:""}</li>`).join("")}</ul>`);

const SM={bugun:"M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16M12 9v4l2.5 2M9.5 2h5",dersler:"M12 6.5C10 5 7 4.5 3 5v14c4-.5 7 0 9 1.5 2-1.5 5-2 9-1.5V5c-4-.5-7 0-9 1.5v14",denemeler:"M4 4v16h16M8 15l4-5 3 3 5-7",yanlislar:"M4 7h4l1.5-2.5h5L16 7h4v12H4zM12 16a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4",ogrenme:"M9 18h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-.8 1-.8 1.700H9.300c0-.7-.2-1.200-.8-1.700",yonetim:"M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7M2.500 20c0-3.500 2.800-6 6.500-6s6.500 2.500 6.500 6M16 4.500a3.500 3.500 0 0 1 0 6.200M18 14.500c2.200.8 3.500 2.900 3.500 5.500",hesap:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4.500 20.500c0-3.600 3.300-6 7.500-6s7.500 2.400 7.500 6"};
/* ---- Çizim ---- */
const ciz_=()=>{if(!hazir)return;const h=location.hash.slice(1)||"bugun",[a,...r]=h.split("-"),v=!oturum||yeniSifre?"uyelik":!S.p?.onay?"giris":V[a]&&a!="giris"&&a!="uyelik"?a:"bugun";
 $("#nav").innerHTML=v=="giris"||v=="uyelik"?"":[["bugun","Bugün"],["dersler","Dersler"],["denemeler","Denemeler"],["yanlislar","Yanlışlar"],["ogrenme","Öğrenme"],...(yon?[["yonetim","Yönetim"]]:[]),["hesap","Hesap"]].map(([x,t])=>`<a href="#${x}" class="${x==v||(v=="ders"&&x=="dersler")?"on":""}"${x==v?' aria-current="page"':""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${SM[x]}"/></svg>${t}</a>`).join("");
 $("#menu").hidden=!$("#nav").innerHTML;$("#m").innerHTML=V[v](r[0]);ciz();fotolar()};
let bk;const tazele=()=>{cancelAnimationFrame(bk);bk=requestAnimationFrame(ciz_)};
const ro=new ResizeObserver(()=>ciz());ro.observe($("#m"));
addEventListener("hashchange",()=>{if(location.hash=="#yonetim"&&yon&&!yonetim)yukle();ciz_();scrollTo(0,0)});

const menuAc=a=>{const b=document.body,o=b.classList.contains("menuAcik");if(o==a)return;b.classList.toggle("menuAcik",a);$("#menu").setAttribute("aria-expanded",a);(a?$("#nav a.on")||$("#nav a"):$("#menu"))?.focus({preventScroll:true})};
addEventListener("keydown",e=>{if(e.key=="Escape")menuAc(false)});
$("#nav").addEventListener("click",e=>{if(e.target.closest("a"))menuAc(false)});

/* ---- Pencereler ---- */
const dlg=$("#dlg"),ac=h=>{dlg.innerHTML=h;if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
const kayitP=(k,o={})=>{const d=DM[k.d]||D[0],bl=S.bankalar.filter(b=>b.d==d.id),so=k.t2=="soru";
 ac(`<h2>${o.sayac?"Çalışmayı kaydet":k.id?"Kaydı düzenle":"Çalışma ekle"}</h2><form id="kf"><label>Ders ${dsec("kd",d.id)}</label>
 <div class="r"><label class="c"><input type="radio" name="t2" value="konu" ${so?"":"checked"}> Konu anlatımı</label><label class="c"><input type="radio" name="t2" value="soru" ${so?"checked":""}> Soru bankası</label></div>
 ${so?`${bl.length?`<label>Kitap<select id="kb">${bl.map(b=>`<option value="${b.id}"${b.id==k.b?" selected":""}>${esc(b.ad)}</option>`).join("")}<option value="">Yeni kitap</option></select></label>`:""}<label id="ybl" ${bl.length?"hidden":""}>Kitabın adı<input id="yb" maxlength="80" autocomplete="off"></label><label class="c"><input type="checkbox" id="ktam" ${k.tam?"checked":""}> Kitabın tamamını bitirdim</label>`:""}
 <div><span style="font-weight:500">Konular (istersen)</span><div class="kl">${d.k.map((x,i)=>`<label class="c"><input type="checkbox" id="kk${i}" value="${x}" ${k.k.includes(x)?"checked":""}> ${x}</label>`).join("")}</div></div>
 <div class="two" style="gap:14px;grid-template-columns:1fr 1fr"><label>Süre (dakika)<input id="kdk" type="number" inputmode="numeric" min="0" max="1440" value="${k.dk}" required></label><label>Tarih<input id="kg" type="date" max="${iso()}" value="${k.g}" required></label></div>
 <div class="r"><button class="p">Kaydet</button><button type="button" data-a="kapat">Vazgeç</button>${o.sayac?`<button type="button" class="q" data-a="sifirla">Kaydetmeden sıfırla</button>`:k.id?`<button type="button" class="q" data-a="kayitSil" data-id="${k.id}">Sil</button>`:""}</div></form>`);
 const f=$("#kf"),al=()=>({id:k.id,t:k.t,d:$("#kd").value,t2:f.t2.value,b:$("#kb")?.value||"",tam:!!$("#ktam")?.checked,k:[...f.querySelectorAll(".kl input:checked")].map(x=>x.value),dk:Math.max(0,Math.round(+$("#kdk").value||0)),g:$("#kg").value});
 f.onchange=e=>{if(e.target.id=="kd")kayitP({...al(),k:[],b:""},o);else if(e.target.name=="t2")kayitP(al(),o);else if(e.target.id=="kb")$("#ybl").hidden=!!e.target.value};
 f.onsubmit=async e=>{e.preventDefault();const v=al();if(v.t2!="soru"){v.b="";v.tam=false}else if(!v.b){const ad=$("#yb").value.trim();if(!ad){toast("Kitabın adını yaz.");$("#yb").focus();return}v.b=nid();if(!await dene(()=>st.put("bankalar",v.b,{d:v.d,ad})))return}
 const id=v.id||nid();delete v.id;v.t??=Date.now();if(await dene(()=>st.put("kayitlar",id,v),"Kaydedildi")){if(o.sayac)dene(()=>st.yazP({sayac:{durum:"yok"}}));dlg.close();ozet()}}};
const denemeP=x=>{ac(`<h2>${x?"Denemeyi düzenle":"Deneme ekle"}</h2><form id="df"><div class="two" style="gap:14px;grid-template-columns:1fr 1fr"><label>Adı<input id="dad" maxlength="60" value="${esc(x?.ad||"")}" placeholder="Örneğin 3. deneme" autocomplete="off"></label><label>Tarih<input id="dg" type="date" max="${iso()}" value="${x?.g||iso()}" required></label></div>
 ${["T","K"].map(b=>`<h3>${b=="T"?"Temel bilimler":"Klinik bilimler"}</h3><div class="nt mut"><span></span><span>Doğru</span><span>Yanlış</span><span>Net</span></div>${G.filter(g=>g[3]==b).map(g=>`<div class="nt"><span>${g[1]} <span class="mut">${g[2]}</span></span><input type="number" inputmode="numeric" min="0" max="${g[2]}" id="d_${g[0]}" aria-label="${g[1]} doğru" value="${x?.n[g[0]]?.d??""}"><input type="number" inputmode="numeric" min="0" max="${g[2]}" id="y_${g[0]}" aria-label="${g[1]} yanlış" value="${x?.n[g[0]]?.y??""}"><b id="n_${g[0]}"></b></div>`).join("")}`).join("")}
 <p id="dt" style="font-weight:600"></p><div class="r"><button class="p">Kaydet</button><button type="button" data-a="kapat">Vazgeç</button>${x?`<button type="button" class="q" data-a="denemeSil" data-id="${x.id}">Sil</button>`:""}</div></form>`);
 const f=$("#df"),al=()=>Object.fromEntries(G.map(g=>[g[0],{d:+$("#d_"+g[0]).value||0,y:+$("#y_"+g[0]).value||0}])),h=()=>{const n=al();for(const g of G){$("#n_"+g[0]).textContent=sy(net(n[g[0]]));$("#y_"+g[0]).setCustomValidity(n[g[0]].d+n[g[0]].y>g[2]?g[1]+": doğru ve yanlış toplamı "+g[2]+" soruyu geçiyor.":"")}const p=puan(n);$("#dt").textContent=`Toplam net ${sy(bnet(n,"T")+bnet(n,"K"))}. Tahmini K ${sy(p.K)}, T ${sy(p.T)}.`};
 f.oninput=h;h();f.onsubmit=async e=>{e.preventDefault();if(await dene(()=>st.put("denemeler",x?.id||nid(),{ad:$("#dad").value.trim(),g:$("#dg").value,n:al()}),"Deneme kaydedildi")){dlg.close();ozet()}}};
const sinavP=()=>{ac(`<h2>Sınav tarihi</h2><p class="mut" style="margin-top:8px">Kalan gün görünür. Sınav gününe ve sonrasına denk gelen tekrarlar çıkarılır.</p><form id="sf"><div class="r">${[["2027-03-27","2027 1. dönem, 27 Mart"],["2027-08-22","2027 2. dönem, 22 Ağustos"]].filter(x=>x[0]>=iso()).map(x=>`<button type="button" data-a="ssec" data-g="${x[0]}">${x[1]}</button>`).join("")}</div><label>Tarih<input id="st" type="date" min="${iso()}" value="${kalan()>=0?S.p.sinav:""}" required></label><div class="r"><button class="p">Kaydet</button><button type="button" data-a="kapat">Vazgeç</button>${S.p.sinav?`<button type="button" class="q" data-a="sinavSil">Kaldır</button>`:""}</div></form>`);
 $("#sf").onsubmit=async e=>{e.preventDefault();if(await dene(()=>st.yazP({sinav:$("#st").value}),"Sınav tarihi kaydedildi"))dlg.close()}};
const hedefP=()=>{const h=hedef(iso())||360;ac(`<h2>Günlük hedef</h2><form id="hf"><div class="r">${[3,4,6,8,10].map(x=>`<button type="button" data-a="hsec" data-h="${x}">${x} saat</button>`).join("")}</div><label>Saat<input id="hs" type="number" inputmode="decimal" min="0.5" max="18" step="0.5" value="${h/60}" required></label><div class="r"><button class="p">Kaydet</button><button type="button" data-a="kapat">Vazgeç</button>${hedef(iso())?`<button type="button" class="q" data-a="hedefSil">Hedefi kaldır</button>`:""}</div></form>`);
 $("#hf").onsubmit=async e=>{e.preventDefault();hedefYaz(Math.round($("#hs").value*60))}};
const hedefYaz=async dk=>{const l=(S.p.hedefler||[]).filter(x=>x.g!=iso());if(await dene(()=>st.yazP({hedefler:[...l,{g:iso(),dk}].slice(-200)}),dk?"Hedef kaydedildi":"Hedef kaldırıldı"))dlg.close()};
const puanP=()=>{const v={...PV,...S.p.puan},a=[["mt","Temel test net ortalaması"],["st","Temel test standart sapması"],["mk","Klinik test net ortalaması"],["sk","Klinik test standart sapması"],["s","Ağırlıklı puan standart sapması"],["eb","En yüksek ağırlıklı puan"]];
 ac(`<h2>Puan ayarı</h2><p class="mut" style="margin-top:8px">Bunlar sınava giren herkesin sonuçlarına bağlı değerler. ÖSYM yayımlamadığı için başlangıç değerleri varsayımdır.</p><form id="pf">${a.map(([k,t])=>`<label>${t}<input type="number" step="any" min="${k=="eb"?55:k[0]=="m"?0:1}" id="p_${k}" value="${v[k]}" required></label>`).join("")}<div class="r"><button class="p">Kaydet</button><button type="button" data-a="puanSifir">Başlangıç değerleri</button><button type="button" data-a="kapat">Vazgeç</button></div></form>`);
 $("#pf").onsubmit=async e=>{e.preventDefault();if(await dene(()=>st.yazP({puan:Object.fromEntries(a.map(([k])=>[k,+$("#p_"+k).value]))}),"Kaydedildi"))dlg.close()}};
const kucult=dosya=>new Promise((ok,no)=>{const r=new FileReader;r.onerror=no;r.onload=()=>{const i=new Image;i.onerror=no;i.onload=()=>{let b=1500,q=.78,u;for(let n=0;n<9;n++){const o=Math.min(1,b/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=Math.round(i.width*o);c.height=Math.round(i.height*o);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);u=c.toDataURL("image/jpeg",q);if(u.length<230000)break;b*=.86;q=Math.max(.5,q-.05)}u.length<230000?ok(u):no()};i.src=r.result};r.readAsDataURL(dosya)});
const fotoP=(v,x)=>{const ks=(d,k)=>`<select id="fk"><option value="">Seçme</option>${(DM[d]?.k||[]).map(y=>`<option${y==k?" selected":""}>${y}</option>`).join("")}</select>`;
 ac(`<img src="${v}" alt="Soru fotoğrafı" style="width:100%;border-radius:8px;display:block"><form id="ff"><label>Ders (istersen) ${dsec("fd",x?.d||"","Seçme")}</label><label>Konu (istersen)<span id="fks">${ks(x?.d,x?.k)}</span></label><label>Not<textarea id="fn" rows="2" maxlength="500">${esc(x?.not||"")}</textarea></label>${x?`<label class="c"><input type="checkbox" id="fok" ${x.ok?"checked":""}> Artık yapabiliyorum</label>`:""}<div class="r"><button class="p">Kaydet</button><button type="button" data-a="kapat">Kapat</button>${x?`<button type="button" class="q" data-a="fotoSil" data-id="${x.id}">Sil</button>`:""}</div></form>`);
 $("#fd").onchange=e=>$("#fks").innerHTML=ks(e.target.value);
 $("#ff").onsubmit=async e=>{e.preventDefault();const b=e.submitter;b.disabled=true;const id=x?.id||nid(),o={d:$("#fd").value,k:$("#fk").value,not:$("#fn").value.trim(),ok:!!$("#fok")?.checked,t:x?.t||Date.now()};
 if(await dene(async()=>{if(!x){await st.fotoKoy(id,v);fc[id]=v}await st.put("yanlis",id,o)},"Kaydedildi"))dlg.close();b.disabled=false}};
const sor=(b,t,y,f)=>{ac(`<h2>${b}</h2><p style="margin:12px 0 18px">${esc(t)}</p><div class="r"><button class="p" id="evet">${y}</button><button data-a="kapat">Vazgeç</button></div>`);$("#evet").onclick=()=>{dlg.close();f()}};

/* ---- Eylemler ---- */
const ekle=async(o,m)=>{const id=nid();if(await dene(()=>st.put("kayitlar",id,{t:Date.now(),g:iso(),t2:"konu",b:"",tam:false,k:[],dk:0,...o}))){ozet();toast(m,async()=>{await st.del("kayitlar",id);ozet()})}};
const silK=async(c,id,m)=>{const x=S[c].find(y=>y.id==id);if(!x)return;const{id:_,...o}=x;if(await dene(()=>st.del(c,id))){dlg.close();ozet();toast(m,async()=>{await st.put(c,id,o);ozet()})}};
const A={menu(){menuAc(!document.body.classList.contains("menuAcik"))},menuKapat(){menuAc(false)},
 bas(){secDers=$("#sayacDers").value;dene(()=>st.yazP({sayac:{durum:"acik",bas:Date.now(),ilk:Date.now(),bir:0,d:secDers}}))},
 durakla(){dene(()=>st.yazP({sayac:{durum:"dur",bir:gecen()}}))},devam(){dene(()=>st.yazP({sayac:{durum:"acik",bir:gecen(),bas:Date.now()}}))},
 async bitir(){const g=gecen(),s=sc();await dene(()=>st.yazP({sayac:{durum:"dur",bir:g}}));kayitP({d:s.d,t2:"konu",b:"",tam:false,k:[],dk:Math.max(1,Math.round(g/6e4)),g:iso(s.ilk)},{sayac:true})},
 async sifirla(){if(await dene(()=>st.yazP({sayac:{durum:"yok"}}),"Sayaç sıfırlandı"))dlg.close()},
 sinav:()=>sinavP(),ssec(e){$("#st").value=e.g},async sinavSil(){if(await dene(()=>st.yazP({sinav:""}),"Sınav tarihi kaldırıldı"))dlg.close()},hedef:()=>hedefP(),hsec(e){$("#hs").value=e.h},hedefSil:()=>hedefYaz(0),
 elle(){kayitP({d:$("#sayacDers")?.value||secDers,t2:"konu",b:"",tam:false,k:[],dk:60,g:iso()})},
 duzenle(e){const k=S.kayitlar.find(x=>x.id==e.id);if(k)kayitP(k)},kayitSil(e){silK("kayitlar",e.id,"Kayıt silindi")},kapat(){dlg.close()},
 dahag(){gs_n+=10;ciz_()},dahay(){yn+=12;ciz_()},
 tekrar(e){ekle({d:e.d,k:[e.k]},e.k+" tekrarı kaydedildi")},ders(e){sekme="konu";location.hash="ders-"+e.d},sekme(e){sekme=e.s;ciz_()},banka(e){seciliBanka=e.id;ciz_()},
 isaret(e){const so=sekme=="soru",t=S.kayitlar.filter(k=>k.g==iso()&&k.d==e.d&&k.k.includes(e.k)&&(so?k.t2=="soru"&&k.b==seciliBanka:k.t2!="soru")),x=t.find(k=>!k.dk&&k.k.length==1);
  if(!t.length)ekle({d:e.d,k:[e.k],...(so?{t2:"soru",b:seciliBanka}:{})},e.k+" işaretlendi");else if(x)silK("kayitlar",x.id,"İşaret kaldırıldı");else toast("Bu, süreli bir kaydın parçası. Bugün sayfasından düzenleyebilirsin.")},
 tamami(e){if(gunler(k=>k.b==seciliBanka&&k.tam).at(-1)==iso())return toast("Bugün zaten işaretlendi.");ekle({d:e.d,t2:"soru",b:seciliBanka,tam:true},"Kitabın tamamı işaretlendi")},
 bankaEkle(e){ac(`<h2>Soru bankası ekle</h2><form id="bf"><label>Kitabın adı<input id="bad" maxlength="80" required autocomplete="off"></label><div class="r"><button class="p">Ekle</button><button type="button" data-a="kapat">Vazgeç</button></div></form>`);$("#bf").onsubmit=async v=>{v.preventDefault();const ad=$("#bad").value.trim(),id=nid();if(!ad)return;if(await dene(()=>st.put("bankalar",id,{d:e.d,ad}))){seciliBanka=id;dlg.close();tazele()}}},
 bankaSil(e){silK("bankalar",e.id,"Kitap listeden silindi")},
 deneme(e){denemeP(S.denemeler.find(x=>x.id==e.id))},denemeSil(e){silK("denemeler",e.id,"Deneme silindi")},puanAyar:puanP,async puanSifir(){if(await dene(()=>st.yazP({puan:PV}),"Başlangıç değerlerine dönüldü"))dlg.close()},
 async foto(e){const x=S.yanlis.find(y=>y.id==e.id);try{const v=fc[e.id]??=await st.foto(e.id);if(/^data:image\/[a-z]+;base64,[\w+/=]+$/.test(v||""))fotoP(v,x);else throw 0}catch{toast("Fotoğraf açılamadı.")}},
 fotoSil(e){sor("Soruyu sil","Bu fotoğraf kalıcı olarak silinecek.","Sil",()=>dene(async()=>{await st.del("yanlis",e.id);await st.fotoSil(e.id)},"Silindi"))},
 onayla(){if(!$("#onay").checked)return toast("Devam etmek için kutuyu işaretle.");dene(()=>st.yazP({onay:Date.now(),surum:1})).then(()=>scrollTo(0,0))},yenile:()=>yukle()
};
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b)A[b.dataset.a]?.(b.dataset)});
document.addEventListener("change",async e=>{const t=e.target;if(t.id=="sayacDers")secDers=t.value;if(t.id=="yanlisDers"){yd=t.value;yn=12;ciz_()}if(t.id=="grafik"){gr=t.value;ciz()}
 if(t.id=="dosya"&&t.files[0]){const f=t.files[0];t.value="";try{fotoP(await kucult(f))}catch{toast("Bu fotoğraf açılamadı. JPG ya da PNG dene.")}}});

/* ---- Depo: Supabase ---- */
const AY=window.AYAR||{};
const ayarli=/^https:\/\/[^\s/]+/.test(AY.adres||"")&&!!AY.anahtar&&!/^sb_secret_/.test(AY.anahtar)&&!!AY.sorumlu&&!!AY.eposta;
let sb,oturum=null,mod="giris",yeniSifre=false;
const at=r=>{if(r.error)throw r.error;return r.data};
const okuUrl=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)});
const jpg=v=>{const b=atob(v.split(",")[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return new Blob([a],{type:"image/jpeg"})};
const sbDepo=()=>{const T=()=>sb.from("satirlar"),cb={},v={kayitlar:{},bankalar:{},denemeler:{},yanlis:{}};let P=null,pcb,sira=Promise.resolve();
 const hepsi=async(t,f)=>{const l=[];for(let i=0;;i+=1000){const d=at(await f(sb.from(t)).range(i,i+999));l.push(...d);if(d.length<1000)return l}};
 const ver=c=>cb[c]?.(Object.entries(v[c]).map(([id,o])=>({...o,id})));
 const kuy=f=>{const p=sira.then(f);sira=p.catch(()=>{});return p};
 const dp=()=>sb.storage.from("sorular"),yol=id=>uid+"/"+id+".jpg";
 return{sub(c,f){cb[c]=f},profil(f){pcb=f},
 async yenile(){await sira;const[p,l]=await Promise.all([sb.from("profiller").select("veri").eq("uid",uid).maybeSingle(),hepsi("satirlar",q=>q.select("tur,id,veri").eq("uid",uid).order("tur").order("id"))]);
  P=at(p)?.veri||null;for(const c in v)v[c]={};for(const x of l)v[x.tur][x.id]=x.veri;for(const c in v)ver(c);pcb(P)},
 put:(c,id,o)=>kuy(async()=>{at(await T().upsert({uid,tur:c,id,veri:o}));v[c][id]=o;ver(c)}),
 del:(c,id)=>kuy(async()=>{at(await T().delete().eq("uid",uid).eq("tur",c).eq("id",id));delete v[c][id];ver(c)}),
 yazP:o=>kuy(async()=>{at(await sb.rpc("profil_yaz",{p:o}));P={...P,...o};pcb(P)}),
 async foto(id){return okuUrl(at(await dp().download(yol(id))))},
 async fotoKoy(id,x){at(await dp().upload(yol(id),jpg(x),{contentType:"image/jpeg",upsert:true}))},
 async fotoSil(id){at(await dp().remove([yol(id)]))},
 async hesapSil(){for(;;){const l=at(await dp().list(uid,{limit:100}));if(!l.length)break;const s=at(await dp().remove(l.map(x=>uid+"/"+x.name)));if(!s.length)throw{code:"foto"}}at(await sb.rpc("hesabimi_sil"));await sb.auth.signOut({scope:"local"})},
 async herkes(){const l=await hepsi("profiller",q=>q.select("uid,veri").order("uid"));return{docs:l.map(x=>({id:x.uid,data:()=>x.veri}))}}}};
U={profiles:async()=>Object.fromEntries((yonetim||[]).map(x=>[x.id,{name:typeof x.ad=="string"?x.ad:""}]))};

/* ---- Üyelik ---- */
const hataMetni=e=>({invalid_credentials:"E-posta ya da şifre yanlış.",email_not_confirmed:"Önce e-postana gelen bağlantıya dokunup üyeliğini onayla.",user_already_exists:"Bu e-postayla bir üyelik var. Giriş yapmayı dene.",email_exists:"Bu e-postayla bir üyelik var. Giriş yapmayı dene.",weak_password:"Şifre çok kolay. Daha uzun bir şifre seç.",same_password:"Yeni şifre eskisinden farklı olmalı.",over_email_send_rate_limit:"Şu an çok fazla e-posta gönderildi. Biraz sonra tekrar dene.",over_request_rate_limit:"Çok fazla deneme yapıldı. Biraz bekleyip tekrar dene.",email_address_not_authorized:"Site henüz bu adrese e-posta gönderemiyor.",email_address_invalid:"E-posta adresi geçersiz görünüyor.",signup_disabled:"Yeni üyelik şu an kapalı."})[e?.code]||"İşlem tamamlanamadı. Bağlantını kontrol edip tekrar dene.";
V.uyelik=()=>{const s={giris:["Giriş yap","Giriş yap"],uye:["Üye ol","Üye ol"],unuttum:["Şifreni yenile","Bağlantı gönder"],yeni:["Yeni şifre belirle","Şifreyi kaydet"]}[mod];
 return `<section class="w timer"><div><div><h1 style="font-size:clamp(38px,6vw,64px)">Çalıştığını yaz, tekrarı unutma</h1><p style="margin-top:14px;font-size:18px;max-width:46ch">TUS çalışmanın süresini tut, konularını işaretle, tekrar günü gelince hatırla. Denemelerin ve yapamadığın sorular da burada.</p></div>
 <form id="uf" class="uk"><h2>${s[0]}</h2>${mod=="uye"?`<label>Adın<input id="uad" autocomplete="name" maxlength="60" required></label>`:""}
 ${mod!="yeni"?`<label>E-posta<input id="uep" type="email" autocomplete="email" inputmode="email" required></label>`:""}
 ${mod!="unuttum"?`<label>Şifre<input id="usf" type="password" minlength="8" autocomplete="${mod=="giris"?"current-password":"new-password"}" required></label>${mod!="giris"?`<p class="mut">En az 8 karakter.</p>`:""}`:""}
 ${mod=="uye"?`<details><summary>KVKK aydınlatma metnini oku</summary><div class="kv">${kvkk()}</div></details><label class="c"><input type="checkbox" id="uon" required> Aydınlatma metnini okudum, site yöneticisinin çalışma verilerimi görebileceğini biliyorum.</label>`:""}
 <p id="uh" role="alert" style="font-weight:600"></p><div class="r"><button class="p">${s[1]}</button></div>
 <div class="r">${mod=="yeni"?"":[["giris","Giriş yap"],["uye","Üye ol"],["unuttum","Şifremi unuttum"]].filter(x=>x[0]!=mod).map(x=>`<button type="button" class="q" data-a="mod" data-m="${x[0]}">${x[1]}</button>`).join("")}</div></form></div></section>`};
const uyelikGonder=async e=>{e.preventDefault();const b=e.submitter||$("#uf .p"),h=$("#uh"),ep=$("#uep")?.value.trim(),sf=$("#usf")?.value,don=location.origin+location.pathname.replace(/[^/]*$/,"");b.disabled=true;h.textContent="";
 try{if(mod=="giris")at(await sb.auth.signInWithPassword({email:ep,password:sf}));
 else if(mod=="uye"){const d=at(await sb.auth.signUp({email:ep,password:sf,options:{emailRedirectTo:don,data:{ad:$("#uad").value.trim(),onay:Date.now()}}}));if(!d.session)h.textContent="E-postana bir bağlantı gönderdik. Ona dokunup üyeliğini onayla, sonra giriş yap."}
 else if(mod=="unuttum"){at(await sb.auth.resetPasswordForEmail(ep,{redirectTo:don}));h.textContent="Bu adresle bir üyelik varsa yenileme bağlantısı gönderildi."}
 else{at(await sb.auth.updateUser({password:sf}));yeniSifre=false;mod="giris";toast("Şifren değişti");await ac_(oturum)}}
 catch(x){h.textContent=hataMetni(x)}finally{b.disabled=false}};
document.addEventListener("submit",e=>{if(e.target.id=="uf")uyelikGonder(e)});
Object.assign(A,{mod(e){mod=e.m;ciz_()},async cikis(){await sb.auth.signOut({scope:"local"})},sifre(){mod="yeni";yeniSifre=true;ciz_();scrollTo(0,0)},
 hepsiSil(){sor("Hesabını sil","Üyeliğin, çalışma kayıtların, denemelerin ve fotoğrafların silinecek. Bu geri alınamaz.","Hesabımı sil",()=>dene(()=>{clearTimeout(oz);return st.hesapSil()},"Hesabın silindi"))}});

/* ---- Başlangıç ---- */
const sifirla_=()=>{clearTimeout(oz);uid=null;yon=false;yonetim=null;profiller={};S.p=null;for(const k of["kayitlar","bankalar","denemeler","yanlis"])S[k]=[];for(const k in fc)delete fc[k];if(dlg.open)dlg.close()};
const ac_=async s=>{oturum=s;if(!s){sifirla_();hazir=true;uyar("");return ciz_()}
 if(uid!=s.user.id){sifirla_();hazir=false;uid=s.user.id;st=sbDepo();const bu=st;st.profil(p=>{if(st!=bu)return;S.p=p;if(p?.sayac?.d)secDers=p.sayac.d;tazele()});for(const k of["kayitlar","bankalar","denemeler","yanlis"])st.sub(k,l=>{if(st==bu){S[k]=l;tazele()}});
  $("#m").innerHTML=`<div class="w sec"><p>Kayıtların açılıyor…</p></div>`;
  try{const[y]=await Promise.all([sb.rpc("yonetici_mi"),st.yenile()]);yon=y.data===true;const m=s.user.user_metadata||{};if(!S.p?.onay&&m.onay)await st.yazP({onay:+m.onay||Date.now(),surum:1,ad:String(m.ad||"").slice(0,60)});hazir=true;uyar("");if(yon&&location.hash=="#yonetim")yukle()}
  catch{const u=s;uid=null;$("#m").innerHTML=`<div class="w sec"><p>Kayıtlarına ulaşılamadı.</p><button id="tekrar" class="p" style="margin-top:12px">Tekrar dene</button></div>`;$("#tekrar").onclick=()=>ac_(u);return}}
 ciz_()};
(()=>{if(!ayarli||!window.supabase){hazir=false;$("#m").innerHTML=`<div class="w sec"><h1>Site hazırlanıyor</h1><p style="margin-top:12px">Kurulum henüz tamamlanmadı. Site sahibi ayar.js dosyasını doldurunca açılacak.</p></div>`;return}
 const hp=new URLSearchParams(location.hash.slice(1));if(hp.get("error"))setTimeout(()=>toast("Bağlantının süresi dolmuş. Yeniden iste."),600);
 if(hp.get("error"))history.replaceState(null,"",location.pathname);
 sb=window.supabase.createClient(AY.adres.replace(/\/+$/,""),AY.anahtar,{auth:{flowType:"implicit",detectSessionInUrl:true}});
 /* Supabase bu geri çağrının içinde başka istek beklenmesini istemez, bu yüzden ertelenir */
 sb.auth.onAuthStateChange((o,s)=>setTimeout(()=>{if(o=="PASSWORD_RECOVERY"){yeniSifre=true;mod="yeni"}if(o=="SIGNED_OUT"){mod="giris";yeniSifre=false}if(["INITIAL_SESSION","SIGNED_IN","SIGNED_OUT","PASSWORD_RECOVERY"].includes(o)&&(o!="SIGNED_IN"||s?.user.id!=uid))ac_(s);else oturum=s},0));
 let sonY=Date.now();document.addEventListener("visibilitychange",()=>{if(!document.hidden&&uid&&hazir&&!dlg.open&&Date.now()-sonY>2e4){sonY=Date.now();st.yenile().catch(()=>{})}})})();
}
