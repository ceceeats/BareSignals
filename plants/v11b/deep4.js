/* Plants v4 (30 Nov 2026): picture-first rework of the deep card. Your photo zoomed at the top, one swipe gallery, fact tiles, size-with-a-human drawing, indoor/outdoor drawing, climate thermometer for any country, every grower question with its own drawing or photo, real photos of every growing material, moss pole comparison, LECA explained. */
(function(){
const INK='#3E4A80',SOFT='#6B76A8',CR='#FFFFF4';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const lab=(t,x,y,a='start',c=INK,s=9.5,b=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="JetBrains Mono,monospace" font-size="${s}" font-weight="${b}" fill="${c}">${t}</text>`;
const tag=t=>`<text x="99%" y="98%" text-anchor="end" font-family="JetBrains Mono" font-size="8" fill="${SOFT}">${t}</text>`;
const CM=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=';
const px=(id,w=600)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const fig=(svg,cap)=>`<figure class="dg">${svg}<figcaption>${cap}</figcaption></figure>`;
const photo=(src,full,cap,cred,lbl)=>`<figure class="rp" data-full="${full}"><div class="pw"><img src="${src}" alt="${esc(cap)}" loading="lazy"><span class="pl">${lbl||'Photo'}</span></div><figcaption>${cap}<span class="crd">${cred}</span></figcaption></figure>`;
const cm=(f,cap,cred,lbl)=>photo(CM(f)+'480',CM(f)+'1400',cap,cred,lbl);

/* little mono-leaf used in drawings */
const ML=(x,y,s,c='#2E6B3A',w)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -44C-8 -60 -40 -64 -54 -36C-64 -10 -46 30 0 58C46 30 64 -10 54 -36C40 -64 8 -60 0 -44Z" fill="${c}" stroke="${INK}" stroke-width="${2/s}"/>${w?`<path d="M2 -44C10 -58 40 -62 54 -36C64 -10 46 30 2 58Z" fill="#F6F4E8"/>`:''}<g stroke="#FFFFF4" stroke-width="${6}" stroke-linecap="round"><path d="M-58 -26L-16 -16M-61 2L-16 4M58 -26L16 -16M61 2L16 4"/></g></g>`;
const PERSON=(x,h)=>{const s=h/170;return `<g transform="translate(${x} 0)"><circle cx="0" cy="${-h+11*s}" r="${11*s}" fill="#F2D2BC" stroke="${INK}"/><path d="M${-14*s} ${-h+26*s}h${28*s}l${4*s} ${70*s}h${-36*s}z" fill="#B9C7EE" stroke="${INK}"/><path d="M${-12*s} ${-h+96*s}l${-2*s} ${74*s}M${12*s} ${-h+96*s}l${2*s} ${74*s}" stroke="${INK}" stroke-width="${7*s}" stroke-linecap="round"/></g>`};

/* ---------- size with a human ---------- */
const SIZE=(()=>{const G=262,PX=0.9;/* 0.9 px per cm */
const plant=(x,h,lbl,sub,pole)=>{const top=G-h*PX;let leaves='';const n=Math.max(2,Math.round(h/45));for(let i=0;i<n;i++){const y=G-28-(i+1)*(h*PX-30)/n;leaves+=ML(x+(i%2?18:-18),y,0.22+h/1600,'#2E6B3A',i%2)}
return `${pole?`<rect x="${x-3}" y="${top}" width="6" height="${h*PX-18}" fill="#8C9A5A" stroke="${INK}" stroke-width=".8"/>`:''}<path d="M${x} ${G-18}V${top+12}" stroke="#4F7A2A" stroke-width="3"/>${leaves}<path d="M${x-16} ${G-24}h32l-4 24h-24z" fill="#E9B98E" stroke="${INK}"/>${lab(lbl,x,G+14,'middle',INK,8.5,700)}${lab(sub,x,G+25,'middle',SOFT,8)}`};
return `<svg viewBox="0 0 360 310" role="img" aria-label="Plant sizes next to a 170 cm person"><rect width="360" height="310" fill="${CR}"/>
${[50,100,150,200,250].map(c=>`<path d="M34 ${G-c*PX}H350" stroke="#E3E0BF" stroke-dasharray="3 3"/>${lab((c/100).toFixed(1)+' M',30,G-c*PX+3,'end',SOFT,8)}`).join('')}
<path d="M20 ${G}H350" stroke="${INK}" stroke-width="1.5"/>
${plant(66,40,'CUTTING','20–40 CM')}${plant(124,90,'YOUNG','60–90 CM')}<g transform="translate(0 ${G})">${PERSON(180,170*PX)}</g>${lab('YOU',180,G+14,'middle',INK,8.5,700)}${lab('170 CM',180,G+25,'middle',SOFT,8)}
${plant(242,230,'INDOORS','1.5–2.5 M',1)}
<path d="M310 ${G}V40" stroke="#7A5634" stroke-width="12"/><path d="M310 40l-6 -16M310 40l6 -16" stroke="#7A5634" stroke-width="3"/><path d="M310 ${G-10}C300 200 322 150 306 90" stroke="#4F7A2A" stroke-width="3" fill="none"/>${ML(296,150,.24)}${ML(322,104,.26,'#2E6B3A',1)}
${lab('WILD',318,G+14,'middle',INK,8.5,700)}${lab('10–20 M',318,G+25,'middle',SOFT,8)}${lab('↑ TREE KEEPS GOING',300,20,'middle','#9E1B32',8,700)}
${tag('DRAWING · TO SCALE (EXCEPT THE TREE)')}</svg>`})();

/* ---------- indoor vs outdoor ---------- */
const INOUT=`<svg viewBox="0 0 360 200" role="img" aria-label="Indoor by a window versus outdoor under shade cloth"><rect width="360" height="200" fill="${CR}"/>
<rect x="8" y="16" width="168" height="160" fill="#FFFFF4" stroke="${INK}" stroke-width="1.5"/><rect x="18" y="30" width="44" height="70" fill="#DFF1F6" stroke="${INK}"/><path d="M40 30V100M18 65H62" stroke="${INK}"/><path d="M62 40L120 160H170V170H62Z" fill="#F7E46A" opacity=".3"/>
<rect x="104" y="70" width="6" height="86" fill="#8C9A5A" stroke="${INK}" stroke-width=".8"/>${ML(96,90,.3,'#2E6B3A',1)}${ML(120,118,.28)}<path d="M92 156h30l-4 18h-22z" fill="#E9B98E" stroke="${INK}"/>
${lab('INDOORS',92,12,'middle',INK,9,700)}${lab('1 m from a window',100,192,'middle',SOFT,8)}
<rect x="184" y="16" width="168" height="160" fill="#EAF4E2" stroke="${INK}" stroke-width="1.5"/><circle cx="330" cy="34" r="12" fill="#F7D84A" stroke="${INK}"/><path d="M200 50H340" stroke="#3E4A80" stroke-width="2"/><path d="M200 50h140v6H200z" fill="#6B76A8" opacity=".35"/>${lab('SHADE CLOTH 50–70%',270,46,'middle',INK,7.5,700)}
${[220,250,280,310,340].map(x=>`<path d="M${x} 58l-14 30" stroke="#F7D84A" stroke-width="2" stroke-dasharray="3 4" opacity=".7"/>`).join('')}
<path d="M248 176C246 140 236 120 240 96" stroke="#4F7A2A" stroke-width="4" fill="none"/>${ML(228,112,.34,'#2E6B3A',1)}${ML(258,98,.3)}${ML(232,140,.3)}<path d="M228 176h40" stroke="#7A5634" stroke-width="6"/>
${lab('OUTDOORS (WARM CLIMATES)',268,12,'middle',INK,9,700)}${lab('in the ground or a big pot',268,192,'middle',SOFT,8)}
${tag('DRAWING')}</svg>`;

/* ---------- climate thermometer, any country ---------- */
const THERMO=`<svg viewBox="0 0 360 210" role="img" aria-label="Temperature and humidity ranges"><rect width="360" height="210" fill="${CR}"/>
<rect x="30" y="20" width="18" height="150" rx="9" fill="#fff" stroke="${INK}" stroke-width="1.5"/><circle cx="39" cy="178" r="16" fill="#E2486B" stroke="${INK}" stroke-width="1.5"/><rect x="34" y="72" width="10" height="106" fill="#E2486B" class="mer"/>
${[[40,'40°C','#9E1B32','too hot: scorch'],[30,'30°C','#2E6B3A','ideal top'],[18,'18°C','#2E6B3A','ideal bottom'],[13,'13°C','#C98A00','growth stops'],[10,'10°C','#9E1B32','cold damage']].map(([t,l,c,s])=>{const y=170-(t-5)*4;return `<path d="M48 ${y}h12" stroke="${c}" stroke-width="2"/>${lab(l,64,y+3,'start',c,9,700)}${lab(s,104,y+3,'start',SOFT,8)}`}).join('')}
<rect x="60" y="${170-(30-5)*4}" width="4" height="${12*4}" fill="#79A54D"/>
<g transform="translate(250 30)">${lab('HUMIDITY',40,0,'middle',INK,9,700)}<rect x="22" y="10" width="36" height="140" fill="#fff" stroke="${INK}" stroke-width="1.5"/><rect x="23.5" y="${10+140*0.35}" width="33" height="${140*0.65-1.5}" fill="#CFEAF0"/><rect x="23.5" y="${10+140*0.4}" width="33" height="${140*0.2}" fill="#9FD4E0"/>
${lab('100%',62,14,'start',SOFT,8)}${lab('60–80% ideal',62,10+140*0.45,'start','#2C6E7A',8,700)}${lab('40% min',62,10+140*0.62,'start','#C98A00',8,700)}${lab('0%',62,150,'start',SOFT,8)}</g>
${tag('TYPICAL RANGES')}</svg>`;
const CLIMATES=[['Tropical','Bali, Singapore, Thailand, Florida, Hawaii','Outdoors all year in shade, or indoors anywhere bright. Grows fastest here.','#EAF4E2','🌴'],
['Warm temperate','Mediterranean, Sydney, California','Outdoors in summer in shade; bring in below 13°C.','#FFF4D6','☀'],
['Cool temperate','UK, Northern Europe, Canada, Korea','Houseplant only. Brightest window, a grow light in winter, away from cold glass and radiators.','#E8EEFF','❄'],
['Dry or air-conditioned','Deserts, AC bedrooms, heated flats in winter','Fine, but white edges crisp. Group plants, use a humidifier, keep off vents.','#FFEEEE','💨']];

/* ---------- materials, with real photos ---------- */
const MATS=[
['Hydroton.jpg','LECA (clay balls)','Lucis · CC BY-SA 3.0','Light Expanded Clay Aggregate: clay baked at about 1,200°C until it puffs up like popcorn. Porous, doesn\'t rot, reusable. Used alone for semi-hydro, or mixed into soil for air.'],
['Perlite product.jpg','Perlite','Lusnem · CC BY-SA 4.0','Volcanic glass heated until it pops into white crumbs. Adds air, weighs almost nothing, floats to the top when you water.'],
['A pumice stone.jpg','Pumice (batu apung)','Ebiojo · CC BY-SA 4.0','Light volcanic rock full of tiny holes. Same job as perlite but heavier, so it stays mixed in and steadies tall plants.'],
['Coir fibre medium.jpg','Coir / cocopeat','Vis M · CC BY-SA 4.0','The fibre and dust from coconut husks. Holds water like a sponge. Rinse first: it can be salty.'],
['Dried-out sphagnum moss - geograph.org.uk - 2373019.jpg','Sphagnum moss','Iain A Robertson · CC BY-SA 2.0','A bog moss that holds up to about 20 times its weight in water. Sold dried in bags; soak before use. For rooting cuttings and moss poles.'],
['Stem root and clay.jpg','Roots in LECA','Beeblebrox · CC BY-SA 4.0','How roots look growing through clay balls: white, firm and climbing around the pebbles.']];
const CHUNKY=`<svg viewBox="0 0 360 206" role="img" aria-label="What a chunky airy mix looks like up close"><rect width="360" height="206" fill="${CR}"/>
<path d="M30 40H150L140 180H40Z" fill="#E9B98E" stroke="${INK}" stroke-width="1.5"/><clipPath id="ck4"><path d="M36 48H144L135 176H45Z"/></clipPath><g clip-path="url(#ck4)"><rect x="30" y="48" width="120" height="140" fill="#7A5634"/></g><circle cx="100" cy="110" r="26" fill="none" stroke="${INK}" stroke-width="2"/>
<path d="M118 92L210 40M118 128L210 180" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>
<circle cx="280" cy="114" r="80" fill="#5B3A22" stroke="${INK}" stroke-width="2"/><clipPath id="ck5"><circle cx="280" cy="114" r="79"/></clipPath><g clip-path="url(#ck5)">
${(()=>{let s='',r=11;const R=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<46;i++){const x=200+R()*160,y=30+R()*160,t=R();s+=t<.34?`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(14+R()*12).toFixed(0)}" height="${(8+R()*8).toFixed(0)}" rx="2" fill="#A9783E" stroke="#3B2614" stroke-width=".8" transform="rotate(${(R()*60-30).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`:t<.55?`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(5+R()*4).toFixed(1)}" fill="#E6E6E0" stroke="#8A8A82" stroke-width=".8"/>`:t<.7?`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(6+R()*3).toFixed(1)}" fill="#C9875A" stroke="#7A4A2A" stroke-width=".8"/>`:t<.8?`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="3" fill="#2F2418"/>`:''}return s})()}
<path d="M210 60C240 90 250 130 300 150M240 40C260 80 300 90 340 120" stroke="#F1E6C8" stroke-width="2.4" fill="none"/></g>
${lab('BARK / COCOCHIPS',280,10,'middle','#8A5A2B',8,700)}${lab('PUMICE / PERLITE',280,22,'middle',SOFT,8,700)}${lab('ZOOMED IN',90,30,'middle',INK,8,700)}
${tag('DRAWING')}</svg>`;

/* ---------- poles ---------- */
const POLES=`<svg viewBox="0 0 360 230" role="img" aria-label="Four kinds of climbing pole compared"><rect width="360" height="230" fill="${CR}"/>
${[['SPHAGNUM','MOSS POLE',45,'#7F9A52','moss'],['COIR','(COCONUT) POLE',135,'#9B7144','coir'],['PAKIS','(TREE FERN)',225,'#4A3424','fern'],['PLANK','OR BARK',315,'#A8835A','plank']].map(([a,b,x,c,t],i)=>{let tex='';
 if(t=='moss')for(let j=0;j<40;j++)tex+=`<circle cx="${x-10+(j*7)%20}" cy="${30+j*3.6}" r="3.2" fill="#A4BE6E" opacity=".9"/>`;
 if(t=='coir')for(let j=0;j<22;j++)tex+=`<path d="M${x-10} ${32+j*6.4}l20 4" stroke="#6E4A28" stroke-width="1.4"/>`;
 if(t=='fern')for(let j=0;j<30;j++)tex+=`<path d="M${x-9+(j*5)%18} ${30+j*4.6}v5" stroke="#2A1C12" stroke-width="1.6"/>`;
 if(t=='plank')tex=`<path d="M${x-6} 30v140M${x+4} 30v140" stroke="#86643E" stroke-width="1"/>`;
 const roots=t=='moss'||t=='fern'?`<path d="M${x} 100c8 2 10 10 4 18M${x} 70c-8 2 -10 10 -4 18" stroke="#E9DCB8" stroke-width="2.2" fill="none" class="rin"/>`:`<path d="M${x+11} 100c6 2 6 8 2 12" stroke="#B8935A" stroke-width="2" fill="none"/>`;
 return `<rect x="${x-12}" y="26" width="24" height="148" fill="${c}" stroke="${INK}" stroke-width="1.3"/>${tex}<path d="M${x+14} 170C${x+10} 130 ${x+16} 90 ${x+12} 50" stroke="#4F7A2A" stroke-width="3" fill="none"/>${roots}${lab(a,x,192,'middle',INK,9,700)}${lab(b,x,204,'middle',SOFT,8)}${lab('★'.repeat([5,3,4,2][i])+'☆'.repeat(5-[5,3,4,2][i]),x,220,'middle','#C98A00',10)}`}).join('')}
${tag('DRAWING')}</svg>`;
const POLETXT=[['Sphagnum moss pole','Best','Holds water, so aerial roots grow <b>into</b> it and feed from it. That signal makes bigger, more split leaves. Keep it damp (mist or pour a little water down it weekly). Some poles are mesh tubes you stuff with moss and extend as the plant grows.'],
['Coir (coconut fibre) pole','OK','Cheap, everywhere, lasts years. But it stays dry, so roots only grip the surface and don\'t feed from it. It\'s the "drier" pole people warn about. Fine for support, weaker for leaf size.'],
['Pakis (tree fern) pole','Good','Traditional in Indonesia and for orchids. Fibrous, holds some water, roots grip deep. Downside: cut from wild tree ferns, so less sustainable.'],
['Plank, bark or cedar','Support only','Very stable and looks clean. Roots cling but can\'t take in water. Wrap it in moss to upgrade it.']];

/* ---------- LECA explained ---------- */
const LECA=`<svg viewBox="0 0 360 210" role="img" aria-label="How semi-hydro in LECA works"><rect width="360" height="210" fill="${CR}"/>
<rect x="110" y="40" width="120" height="150" fill="#FFFFF4" stroke="${INK}" stroke-width="1.5"/><rect x="111.5" y="150" width="117" height="38.5" fill="#CFEAF0" class="res"/>
${Array.from({length:60},(_,i)=>`<circle cx="${120+(i%9)*13+(Math.floor(i/9)%2)*6}" cy="${60+Math.floor(i/9)*19}" r="6.5" fill="#C9875A" stroke="#7A4A2A" stroke-width=".8"/>`).join('')}
<path d="M170 20V60" stroke="#4F7A2A" stroke-width="4"/>${ML(150,22,.26,'#2E6B3A',1)}<path d="M170 60C160 100 150 120 140 160M170 60C182 100 196 120 204 160" stroke="#F1E6C8" stroke-width="2.2" fill="none"/>
<path d="M232 150H262" stroke="#2C6E7A" stroke-dasharray="3 2"/>${lab('WATER LINE',266,148,'start','#2C6E7A',8.5,700)}${lab('only the bottom',266,160,'start',SOFT,8)}${lab('third',266,170,'start',SOFT,8)}
<path d="M106 100H70" stroke="${INK}" stroke-width=".8"/>${lab('CLAY BALLS',14,96,'start',INK,8.5,700)}${lab('wick water up',14,108,'start',SOFT,8)}${lab('to the roots',14,118,'start',SOFT,8)}
<path d="M232 80H262" stroke="${INK}" stroke-width=".8"/>${lab('AIR BETWEEN',266,78,'start',INK,8.5,700)}${lab('the balls',266,90,'start',SOFT,8)}
${tag('DRAWING · CLEAR POT TO SHOW')}</svg>`;

/* ---------- mini drawings for each grower question ---------- */
const Q=(inner)=>`<svg viewBox="0 0 90 90" width="90" height="90" aria-hidden="true"><rect width="90" height="90" fill="${CR}"/>${inner}</svg>`;
const QSVG={
io:Q(`<path d="M8 44L28 26L48 44V78H8Z" fill="#E8EEFF" stroke="${INK}"/><rect x="18" y="50" width="14" height="14" fill="#DFF1F6" stroke="${INK}"/>${ML(36,62,.14)}<circle cx="74" cy="18" r="8" fill="#F7D84A" stroke="${INK}"/><path d="M60 80C58 66 60 54 66 46" stroke="#4F7A2A" stroke-width="2.5" fill="none"/>${ML(66,44,.18,'#2E6B3A',1)}<path d="M4 80h84" stroke="${INK}"/>`),
best:Q(`<rect x="14" y="10" width="10" height="56" rx="5" fill="#fff" stroke="${INK}"/><circle cx="19" cy="72" r="9" fill="#E2486B" stroke="${INK}"/><rect x="16.5" y="30" width="5" height="40" fill="#E2486B"/>${lab('18–',30,30,'start',INK,10,700)}${lab('30°C',30,42,'start',INK,10,700)}<path d="M62 52C58 60 54 64 54 70a8 8 0 0 0 16 0c0-6-4-10-8-18z" fill="#CFEAF0" stroke="${INK}"/>${lab('60%+',62,86,'middle','#2C6E7A',9,700)}`),
flex:Q(`${[['TEMP',80],['WATER',50],['LIGHT',18]].map(([t,v],i)=>`${lab(t,6,20+i*26,'start',INK,7.5,700)}<rect x="6" y="${24+i*26}" width="78" height="6" fill="#fff" stroke="${INK}"/><rect x="6" y="${24+i*26}" width="${v*0.78}" height="6" fill="${['#79A54D','#C9D86A','#E2486B'][i]}"/>`).join('')}`),
flower:`<img class="qph" src="${CM('Monstera deliciosa flower and buds.jpg')}240" alt="Monstera flower" loading="lazy">`,
water:Q(`<rect x="28" y="30" width="34" height="54" fill="#fff" stroke="${INK}"/><rect x="29" y="46" width="32" height="37" fill="#CFEAF0"/><path d="M45 8V70" stroke="#4F7A2A" stroke-width="3"/>${ML(38,14,.16)}<path d="M45 70c-5 6-8 9-10 12M45 70c5 6 8 9 10 12" stroke="#C9A46A" stroke-width="1.5" fill="none"/>`),
size:Q(`<path d="M4 84h82" stroke="${INK}"/>${PERSON(28,64).replace(/translate\(28 0\)/,'translate(28 84)')}<rect x="60" y="14" width="4" height="66" fill="#8C9A5A"/>${ML(56,30,.15,'#2E6B3A',1)}${ML(68,52,.15)}<path d="M54 76h16l-2 8h-12z" fill="#E9B98E" stroke="${INK}"/>`),
pole:Q(`<rect x="40" y="8" width="12" height="74" fill="#7F9A52" stroke="${INK}"/>${Array.from({length:14},(_,j)=>`<circle cx="${42+(j*5)%10}" cy="${12+j*5}" r="2.4" fill="#A4BE6E"/>`).join('')}<path d="M58 82C56 60 60 40 56 18" stroke="#4F7A2A" stroke-width="3" fill="none"/><path d="M56 50c-6 2-6 8-2 12" stroke="#E9DCB8" stroke-width="2" fill="none"/>${ML(68,26,.16,'#2E6B3A',1)}`),
pet:Q(`<ellipse cx="45" cy="56" rx="22" ry="18" fill="#F4E6D8" stroke="${INK}"/><path d="M28 44l-4-16 12 8M62 44l4-16-12 8" fill="#F4E6D8" stroke="${INK}"/><circle cx="37" cy="52" r="2.4" fill="${INK}"/><circle cx="53" cy="52" r="2.4" fill="${INK}"/><path d="M41 62q4 4 8 0" stroke="${INK}" fill="none"/>${Array.from({length:6},(_,j)=>`<path d="M${36+j*3} 66l${j%2?2:-2} 7" stroke="#9E1B32" stroke-width="1.2"/>`).join('')}${lab('NEEDLES',45,86,'middle','#9E1B32',8,700)}`),
life:Q(`<path d="M18 46a14 14 0 1 1 27 0a14 14 0 1 0 27 0a14 14 0 1 0-27 0a14 14 0 1 1-27 0" fill="none" stroke="#79A54D" stroke-width="4"/>${lab('CUT · ROOT · GROW',45,82,'middle',INK,7,700)}`),
whiter:Q(`<path d="M45 86V6" stroke="#4F7A2A" stroke-width="4"/>${[64,40].map(y=>`<ellipse cx="45" cy="${y}" rx="6" ry="3" fill="#4F7A2A" stroke="${INK}"/>`).join('')}${ML(60,30,.16,'#2E6B3A')}${ML(30,58,.16,'#2E6B3A',1)}<path d="M28 48h34" stroke="#9E1B32" stroke-width="2" stroke-dasharray="3 2"/><path d="M66 44l8-6M66 52l8 6" stroke="${INK}" stroke-width="2"/><circle cx="64" cy="48" r="3" fill="none" stroke="${INK}"/>`)};
const FAQ4={monvar:[
['io','Indoor or outdoor plant?','Both. Indoors it lives happily anywhere bright. Outdoors only in warm climates (no nights below about 13°C), always in shade: a variegated leaf burns in open sun.'],
['best','What are its best conditions?','18 to 30°C, 60 to 80% humidity, bright light without hours of direct sun, an airy chunky mix, and a moss pole to climb.'],
['flex','How flexible is it?','Very flexible on temperature and humidity in a normal home. Medium on water: it forgives a late watering, not soggy soil. Not flexible on light: too dim makes it go green, too much sun burns the white.'],
['flower','Will it flower?','Rarely indoors. Mature plants make a cream hood (spathe) wrapped around a spike (spadix). The spike becomes a long fruit that takes about a year to ripen; only fully ripe fruit is edible, unripe fruit burns the mouth like the leaves.'],
['water','Can it live in water?','Cuttings root in water and can stay months. Long-term it grows smaller and slower in plain water; move it to a chunky mix or LECA once roots are 3 to 5 cm.'],
['size','How big will it get?','Indoors 1.5 to 2.5 m on a pole, leaves 30 to 60 cm across. In the wild it climbs trees to 10 to 20 m with leaves up to about 90 cm.'],
['pole','Does it need a pole?','It lives without one, but sprawls sideways with smaller leaves. A damp sphagnum moss pole gives the biggest, most split leaves.'],
['pet','Is it safe for pets and kids?','No. Chewing releases needle crystals (calcium oxalate): burning mouth, drooling, swelling. Touching the leaves is harmless.'],
['life','How long does it live?','Decades, and in a sense forever: every cutting is the same plant, so a line can be restarted again and again.'],
['whiter','Can I make it whiter?','No fertiliser or trick adds white. You can only steer: keep it bright, and cut back to a node whose stem shows a good green and white mix so that bud becomes the new top.']]};

window.deep4={
 hero:(id,S,SE)=>{const s=S[0];return s?`<div class="hero4"><img src="/plants/img/${s[1]}-hero.webp" onerror="this.src='/plants/img/${s[1]}.webp'" alt="Your photo of this plant"><span class="pl">Your photo · ${esc(SE[s[2]][0])} · ${esc(s[4]||'')}${s[5]?' '+esc(s[5]):''}</span></div>`:''},
 gallery:(d,S,SE)=>{const L='ABCDEFGH';const extra=[['Monstera deliciosa flower and buds.jpg','The flower: cream spathe around the spike','Avenue · CC BY-SA 3.0'],['Monstera deliciosa fruit.JPG','The fruit: edible only when fully ripe','A9l8e7n · public domain'],['Fruit Salad Plant (Monstera deliciosa) 1.jpg','Ripening fruit with scales lifting','Mokkie · CC BY-SA 3.0']];
  return `<div class="lab">Photos <span class="note">· swipe, tap to enlarge</span></div><div class="swp">${S.map((s,i)=>photo(`/plants/img/${s[1]}.webp`,`/plants/img/${s[1]}.webp`,`${esc(SE[s[2]][0])} · ${esc(s[4]||'')}`,'your screenshot','Yours '+L[i])).join('')}${d.gallery.map(([p,c])=>photo(px(p),px(p,1400),esc(c),'Pexels · free licence')).join('')}${extra.map(([f,c,cr])=>cm(f,c,cr)).join('')}</div>`},
 facts:(p)=>{const T=[['fam','Botanical name','<i>Monstera deliciosa</i> \'Albo Variegata\''],['fam','Family','Araceae, the aroids'],['light','Native to','Southern Mexico to Panama'],['diff','Variegation','Chimera: random, can revert'],['grow','How it grows','Climber: starts on the ground, climbs trees'],['grow','Size indoors','1.5 to 2.5 m on a pole'],['grow','Leaf size','30 to 60 cm across when mature'],['grow','New leaves','6 to 10 a year per stem'],['water','Water','When the top 4 cm is dry'],['pet','Pets','Toxic if chewed']];
  return `<div class="ft">${T.map(([k,a,b])=>`<div>${window.PIC(k,22)}<span><small>${a}</small><b>${b}</b></span></div>`).join('')}</div>`},
 size:()=>fig(SIZE,'Sizes next to a 170 cm person. Most homes see the "young" to "indoors" stage; in the wild the same plant climbs forest trees.'),
 faq:id=>FAQ4[id]?`<div class="dp" id="d-faq" style="--t:#FFFFF4"><h3>${window.PIC('diff',24)}<span>Questions growers ask</span></h3><div class="in"><div class="qa">${FAQ4[id].map(([k,q,a])=>`<div class="qc"><div class="qi">${QSVG[k]}</div><div><b>${q}</b><p>${a}</p></div></div>`).join('')}</div></div></div>`:'',
 where:()=>`${fig(INOUT,'Indoors by a bright window, or outdoors in warm climates under shade cloth or a tree canopy.')}${fig(THERMO,'Keep it between 18 and 30°C and above 40% humidity. Below 10°C leaves get cold damage.')}<div class="clm">${CLIMATES.map(([a,b,c,col])=>`<div style="background:${col}"><b>${a}</b><small>${b}</small><p>${c}</p></div>`).join('')}</div><p class="mini"><b>Bali note:</b> warm, humid and 12-hour days all year, so it grows fast and can live outside in shade. Watch AC rooms and rainy-season fungus.</p>`,
 materials:()=>`<h4>What a chunky airy mix looks like</h4>${fig(CHUNKY,'Up close: chunks of bark or cocochips, white pumice or perlite, clay balls and a little dark peat, with air between them. Roots weave through the gaps.')}<h4>The ingredients, real photos</h4><div class="swp">${MATS.map(([f,n,cr,t])=>`<figure class="rp mat" data-full="${CM(f)}1400"><div class="pw"><img src="${CM(f)}480" alt="${esc(n)}" loading="lazy"><span class="pl">Photo</span></div><figcaption><b>${n}</b>${t}<span class="crd">${cr}</span></figcaption></figure>`).join('')}</div>`,
 leca:()=>`<h4>LECA, explained</h4><p><b>LECA</b> stands for Light Expanded Clay Aggregate, sold as "clay balls", "hydroton" or "pon". It's clay baked in a kiln until it puffs into hard, porous balls. In <b>semi-hydro</b> the plant sits in a pot of LECA with a little water at the bottom; the balls wick water up to the roots while the gaps keep air around them. No soil, so fewer gnats and less rot, but you feed with hydroponic nutrient every watering and the roots need a few weeks to adapt.</p>${fig(LECA,'Semi-hydro: water only in the bottom third, clay balls wick it up, roots breathe in the gaps.')}`,
 poles:()=>`${fig(POLES,'Four supports side by side. Stars = how well the plant does on it.')}<div class="swp">${[['Dried-out sphagnum moss - geograph.org.uk - 2373019.jpg','Sphagnum moss: the material of the best poles','Iain A Robertson · CC BY-SA 2.0'],['Coir fibery.jpg','Coir: coconut husk fibre, the material of coir poles','Fotokannan · CC BY-SA 3.0']].map(([f,c,cr])=>cm(f,c,cr)).join('')}</div><div class="pol">${POLETXT.map(([a,b,c])=>`<div><b>${a}</b><span class="tg ${b=='Best'?'g':b=='Good'?'y':b=='OK'?'b':''}">${b}</span><p>${c}</p></div>`).join('')}</div>`
};
})();
