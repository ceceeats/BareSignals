/* Plants v9 (2 Dec 2026): Why so many colours (pigments, cell layers drawing, 5 routes a colour reaches shops, stable vs unstable, man-made tricks); Every pothos side by side (18 drawn); Hoya section (numbers, spur rule, care, 12 kinds drawn); colour line on every card; Syngonium and large elephant ear from her garden, the rest from Seller 5. Earlier: Plants v8 (2 Dec 2026): Your questions section (every question from the ChatGPT handover and this chat, answered, cutting and rooting first, 3-step cut drawing, attached-vine experiment); Mine: your Syngonium added (4 species now), 2 Dec photos, incoming Seller 1 order with arrival checklist, Seller 5 Bali price list; Lab: micans rooting case, elephant ears 2 Dec update. Earlier: Plants v6 (1 Dec 2026): Learn tab (propagation, roots and rot, read the leaf, nutrients, Indonesian vs Western fertiliser brands, temperature), Mine tab (walkthrough of Cece's 8 plants with her nicknames, how they relate, and the Lab: annotated cases from her photos), Water culture section with granule calculator; cleaning corrected for 25% Indonesian cuka, family-tree group facts (tap a family or genus). Sources listed at the bottom of Learn. */
(function(){
const INK='#3E4A80',SOFT='#6B76A8',LF='#79A54D',LF2='#2E6B3A',CR='#FFFFF4';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const T=(t,x,y,a='start',c=INK,s=9.5,w=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="JetBrains Mono,monospace" font-size="${s}" font-weight="${w}" fill="${c}">${t}</text>`;
const DR=(w,h)=>T('DRAWING',w-6,h-6,'end',SOFT,7.5);
const fig=(svg,cap)=>`<figure class="dg">${svg}<figcaption>${cap}</figcaption></figure>`;
const cf=c=>`<span class="cf ${c}">${c=='cv'?'verified':c=='cr'?'reported':'inferred'}</span>`;

/* ---------- leaf types ---------- */
const LT={
waxy:{n:'Waxy and thick',c:'#E3F3F6',what:'A shiny wax layer (cuticle) on a thick leaf. Holds water well and sheds dust.',clean:'Wipe with low-mineral water (aquades). Stubborn marks: very weak cuka, see Water culture.',oil:'No leaf shine. A clean leaf already shines.',mist:'Not needed.',sign:'Thirsty leaves go slightly soft and droop.'},
matte:{n:'Soft and matte',c:'#EEF5E6',what:'Thinner, softer and less shiny than waxy leaves. Loses water a little faster.',clean:'Wipe gently with a damp cloth, supporting the leaf from below.',oil:'No leaf shine: it sits on the soft surface and clogs it.',mist:'Not needed in Bali.',sign:'Curls and goes limp when thirsty, perks up within hours of water.'},
velvet:{n:'Velvet',c:'#F3EEFC',what:'Not hairs: the top cells are domed or cone-shaped, which scatters light into that matte, deep shimmer.',clean:'Soft dry brush only, or a gentle rinse. Never rub.',oil:'Never oil or leaf shine. Rubbing or coating flattens the cells and leaves permanent shiny patches.',mist:'Don\'t mist at night; water sitting in velvet invites fungal spots.',sign:'Goes dull and curls when thirsty.'},
thin:{n:'Thin and delicate',c:'#FBEAF3',what:'Paper-thin leaves with little stored water. They react fast to dry air, sun and pests.',clean:'Shower only, no wiping, no vinegar.',oil:'Never.',mist:'Showering the undersides keeps spider mites down.',sign:'Flops within a day of drying out.'},
succ:{n:'Succulent',c:'#F7F3C6',what:'Thick, fleshy leaves that store water like a camel. The plant can go dry for a week or more.',clean:'Damp cloth.',oil:'No.',mist:'Never needed.',sign:'Leaves wrinkle and bend instead of drooping.'},
strap:{n:'Strap and leathery',c:'#F3E7D6',what:'Long, tough, narrow leaves. Very forgiving.',clean:'Run a damp cloth along the strap.',oil:'No.',mist:'No.',sign:'Brown tips mean salts or fluoride in the water, not thirst.'}};
const LEAFOF={monvar:'waxy',monstera:'waxy',adansonii:'thin',epimarble:'waxy',pothos:'waxy',marblequeen:'waxy',njoy:'waxy',heartleaf:'matte',brasil:'matte',lemonlime:'matte',micans:'velvet',ppp:'waxy',anderson:'waxy',burle:'waxy',gloriosum:'velvet',clari:'velvet',crystal:'velvet',amazonica:'waxy',zebrina:'waxy',homalomena:'waxy',siamjade:'waxy',pinksplash:'thin',albo:'thin',maria:'thin',milkconfetti:'thin',cercestis:'matte',dorayaki:'velvet',pixie:'thin',hoya:'succ',kribo:'succ',saberna:'succ',pegagan:'thin',dracaena:'strap',oxalis:'thin'};
window.LT=LT;window.LEAFOF=LEAFOF;
const ltTag=id=>{const k=LEAFOF[id];return k?`<span class="tg" style="background:${LT[k].c}">${LT[k].n}</span>`:''};
window.LTTAG=ltTag;

/* ---------- drawings ---------- */
const dCutting=()=>{const W=340,H=180;return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="A stem cutting labelled: node, internode, aerial root, leaf and where to cut"><rect width="${W}" height="${H}" fill="${CR}"/>
<path d="M30 110H310" stroke="${LF2}" stroke-width="7" stroke-linecap="round"/>
<g fill="#B493E8" stroke="${INK}" stroke-width="1.2"><ellipse cx="120" cy="110" rx="7" ry="9"/><ellipse cx="230" cy="110" rx="7" ry="9"/></g>
<path d="M230 102C226 70 250 40 280 38C292 60 270 92 230 102Z" fill="${LF}" stroke="${INK}" stroke-width="1.2"/>
<path d="M120 118c-3 14-8 24-14 34M122 118c4 12 6 22 6 34" stroke="#8A5A2B" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M80 92v36M270 92v36" stroke="#DB6830" stroke-width="2" stroke-dasharray="4 3"/>
${T('NODE',120,86,'middle')}${T('roots + shoots grow here',120,74,'middle',SOFT,8)}
${T('INTERNODE',175,132,'middle')}${T('no new roots',175,144,'middle',SOFT,8)}
${T('AERIAL ROOT',104,166,'middle',INK,8.5)}${T('LEAF',290,32,'middle')}
${T('CUT',80,86,'middle','#DB6830')}${T('CUT',270,140,'middle','#DB6830')}
${T('~1 cm',62,124,'middle',SOFT,8)}${DR(W,H)}</svg>`};

const dRoots=()=>{const W=340,H=190;const root=(x,c,w,rot)=>{let s='';for(let i=0;i<7;i++){const a=-60+i*20,l=58+(i%3)*14;const x2=x+Math.sin(a*Math.PI/180)*l*.6,y2=78+l;s+=`<path d="M${x} 78C${x+(x2-x)*.3} ${100+i*2} ${x2} ${y2-20} ${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;if(!rot)s+=`<path d="M${x2} ${y2-12}l-7 4M${x2} ${y2-24}l7 3" stroke="${c}" stroke-width="1.2"/>`}return s};
return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="Healthy roots, white and branched, next to rotten roots, brown and mushy"><rect width="${W}" height="${H}" fill="${CR}"/>
<rect x="40" y="62" width="90" height="16" fill="#6B4A2E"/><rect x="210" y="62" width="90" height="16" fill="#6B4A2E"/>
<path d="M85 62C80 40 70 26 60 24M85 62c4-22 16-34 28-36" stroke="${LF}" stroke-width="5" fill="none"/>
<path d="M255 62C252 46 246 40 238 44M255 62c2-14 8-20 16-18" stroke="#B8A04A" stroke-width="5" fill="none"/>
${root(85,'#F2EBD8',3)}${root(85,INK,.6)}${root(255,'#7A4A2A',4,1)}
<g fill="#5B3A22" opacity=".6"><ellipse cx="240" cy="140" rx="8" ry="4"/><ellipse cx="270" cy="160" rx="6" ry="3"/></g>
${T('HEALTHY',85,16,'middle',LF2,10,700)}${T('white or tan, firm',85,182,'middle',SOFT,8.5)}
${T('ROT',255,16,'middle','#9E1B32',10,700)}${T('brown, mushy, smells',255,182,'middle',SOFT,8.5)}${DR(W,H-12)}</svg>`};

const dLeaves=()=>{const W=340,H=170;const col=(x,lab,svg)=>`<g transform="translate(${x} 0)">${svg}${T(lab,40,160,'middle',INK,8.5)}</g>`;
return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="Leaf cross-sections: waxy, matte, velvet with cone cells, thin, succulent"><rect width="${W}" height="${H}" fill="${CR}"/>
${col(0,'WAXY',`<rect x="6" y="70" width="68" height="22" fill="${LF}" stroke="${INK}"/><rect x="6" y="64" width="68" height="6" fill="#CFEAF0" stroke="${INK}"/>${T('wax',40,58,'middle',SOFT,8)}`)}
${col(68,'MATTE',`<rect x="6" y="72" width="68" height="14" fill="#9DBB6E" stroke="${INK}"/>`)}
${col(136,'VELVET',`<rect x="6" y="74" width="68" height="16" fill="#3A3F2A" stroke="${INK}"/>${Array.from({length:8},(_,i)=>`<path d="M${8+i*8.4} 74l4.2-9 4.2 9" fill="#55603A" stroke="${INK}" stroke-width=".8"/>`).join('')}${T('cone cells',40,56,'middle',SOFT,8)}`)}
${col(204,'THIN',`<rect x="6" y="78" width="68" height="5" fill="#6A2E5A" stroke="${INK}"/>`)}
${col(272,'SUCCULENT',`<rect x="2" y="60" width="64" height="40" rx="14" fill="#A9C98A" stroke="${INK}"/>${T('water store',34,84,'middle',INK,7.5)}`)}
${T('cross-section: what the leaf surface looks like if you sliced it',W/2,130,'middle',SOFT,8)}${DR(W,H-14)}</svg>`};

const dNutri=()=>{const W=340,H=210;const lf=(x,y,r,fill,vein,label,lx,ly)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0C14-10 34-8 42 0C34 8 14 10 0 0Z" fill="${fill}" stroke="${INK}" stroke-width="1"/>${vein?`<path d="M2 0H40M12 0l6-5M20 0l6-5M12 0l6 5M20 0l6 5" stroke="${vein}" stroke-width="1.6"/>`:''}</g>${T(label,lx,ly,'start',INK,8.5)}`;
return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="Where deficiencies show: old lower leaves for nitrogen and magnesium, new top leaves for iron and calcium"><rect width="${W}" height="${H}" fill="${CR}"/>
<path d="M110 196V30" stroke="${LF2}" stroke-width="4"/><path d="M90 196H130L126 206H94Z" fill="#E9B98E" stroke="${INK}"/>
${lf(110,40,-20,'#F2E27A','#3F8A4A','NEW: yellow, veins green = IRON',150,40)}
${lf(110,64,200,'#C9D98A','','NEW: small, twisted = CALCIUM',150,70)}
${lf(110,110,-10,'#6FA04A','','middle leaves: normal',150,110)}
${lf(110,150,190,'#E9DE6A','','OLD: evenly pale yellow = NITROGEN',150,150)}
${lf(110,176,-5,'#E9DE6A','#3F8A4A','OLD: yellow between veins = MAGNESIUM',150,180)}
<rect x="6" y="26" width="64" height="58" fill="#EEF5E6" stroke="${INK}" stroke-dasharray="3 2"/>${T('TOP =',38,48,'middle',INK,9,700)}${T('can\'t move',38,62,'middle',SOFT,8)}${T('nutrients',38,74,'middle',SOFT,8)}
<rect x="6" y="136" width="64" height="58" fill="#FFF6D8" stroke="${INK}" stroke-dasharray="3 2"/>${T('BOTTOM =',38,156,'middle',INK,9,700)}${T('mobile',38,170,'middle',SOFT,8)}${T('nutrients',38,182,'middle',SOFT,8)}
${DR(W,H)}</svg>`};

const dTemp=()=>{const W=340,H=200;const y=c=>180-(c-0)*4.2;const band=(a,b,col,lab)=>`<rect x="70" y="${y(b)}" width="38" height="${y(a)-y(b)}" fill="${col}"/><path d="M110 ${y(b)}h6" stroke="${INK}"/>${T(lab,122,(y(a)+y(b))/2+3,'start',INK,8.5)}`;
return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="Thermometer: below 10 C chilling damage for tropical foliage, 18 to 30 C aroid comfort zone, purple shamrock happiest 15 to 24 C"><rect width="${W}" height="${H}" fill="${CR}"/>
<rect x="70" y="${y(40)}" width="38" height="${y(0)-y(40)}" fill="#fff" stroke="${INK}" stroke-width="1.4"/>
${band(0,10,'#CFE3F7','below 10°C: chilling damage')}${band(10,18,'#E3F3F6','10–18°C: slow, sulky')}${band(18,30,'#D8EFC8','18–30°C: aroids grow')}${band(30,40,'#F9D9C2','30°C+: shade + airflow')}
<circle cx="89" cy="${y(0)+14}" r="16" fill="#DB6830" stroke="${INK}" stroke-width="1.4"/>
${[0,10,20,30,40].map(c=>T(c+'°',60,y(c)+3,'end',SOFT,8.5)).join('')}
<path d="M64 ${y(24)}V${y(15)}" stroke="#9B4F96" stroke-width="5"/>${T('SHAMROCK',58,y(19.5)-6,'end','#9B4F96',8,700)}${T('15–24°',58,y(19.5)+6,'end','#9B4F96',8)}
<path d="M250 ${y(27)}h70M250 ${y(32)}h70" stroke="${INK}" stroke-dasharray="3 3"/>${T('BALI DAY',285,y(32)-4,'middle',INK,8,700)}${T('~27–32°C',285,y(27)+12,'middle',SOFT,8)}
${DR(W,H)}</svg>`};

/* ---------- Wonder: the blogger layer (v7) ---------- */
const MEET=[
['pothos','Golden pothos','The one that refuses to die','Stays green in a dim hallway, lives in a glass of water for years, and outdoors in Bali climbs palm trunks with leaves the size of a tray.','It almost never flowers: the switch for its flowering hormone is turned off.',1,'Anyone, especially first plants'],
['micans','Philodendron micans','Velvet you can see from across the room','New leaves open copper-red and darken to a bronze-green shimmer that changes as you walk past.','The velvet is a shape, not a fuzz: domed cells that scatter light. Touch it and you feel it.',2,'People who like soft, tactile things'],
['oxalis','Purple shamrock','A plant that goes to sleep','Its purple butterfly leaves fold down every evening and open every morning, like it keeps its own clock.','Cut it to the soil and it regrows brand-new leaves from underground bulbs within weeks.',2,'Bright windows and people who like rituals'],
['monstera','Monstera deliciosa','The plant that cuts holes in itself','Young leaves are solid hearts. Give it light and a pole, and each new leaf comes out bigger, split and full of windows.','As a seedling it grows toward the darkest spot it can find: that is where the tree trunk it wants to climb usually is.',1,'A statement corner with space'],
['marblequeen','Marble Queen pothos','Every leaf is a one-off','No two leaves are marbled the same, so the plant is literally unrepeatable.','The white parts make no food, so it is slower and needs more light than plain pothos: a bit of patience, a lot of beauty.',2,'People who want pothos with a twist'],
['hoya','Hoya (wax plant)','Flowers that look fake','Clusters of waxy porcelain stars that smell sweet at night and sometimes drip nectar.','It blooms from the same little spurs year after year, so you never cut them off. Pet safe.',2,'Patient people with a sunny window'],
['amazonica','Alocasia amazonica','The drama queen','Dark arrow leaves with silver veins, like a mask. It can drop every leaf and rest, then come back.','At night it can push tiny water drops out of the leaf tips: that is called guttation, and it is a sign the roots are strong.',4,'People who love a challenge'],
['pegagan','Pegagan','The plant in your skincare','Gotu kola: the "cica" in Korean creams, studied for wound healing, eaten as a salad in Indonesia.','Grows happily in a vase of water on your kitchen counter.',1,'Kitchens and the curious']];

const dNight=()=>{const W=340,H=150;const leaf=(x,y,open)=>open?`<g transform="translate(${x} ${y})">${[0,120,240].map(a=>`<path transform="rotate(${a})" d="M0 0C-16-10-18-34 0-36C18-34 16-10 0 0Z" fill="#6A2E5A" stroke="${INK}" stroke-width="1"/>`).join('')}<path d="M0 0V44" stroke="#3E6B38" stroke-width="2.5"/></g>`:`<g transform="translate(${x} ${y})"><path d="M0 4V44" stroke="#3E6B38" stroke-width="2.5"/>${[-1,0,1].map(s=>`<path d="M0 2C${s*6-6} 8 ${s*8-4} 26 ${s*6} 30C${s*8+4} 26 ${s*6+6} 8 0 2Z" fill="#6A2E5A" stroke="${INK}" stroke-width="1"/>`).join('')}</g>`;
return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="Purple shamrock leaves open in the day and folded down at night"><rect width="${W}" height="${H}" fill="${CR}"/><rect x="${W/2}" width="${W/2}" height="${H}" fill="#EEEAF8"/>
<circle cx="40" cy="30" r="12" fill="#F7D35A" stroke="${INK}"/>${T('DAY: OPEN',85,138,'middle')}<path d="M296 22a12 12 0 1 0 12 16a10 10 0 1 1-12-16Z" fill="#C9C0E8" stroke="${INK}"/>${T('NIGHT: FOLDED',255,138,'middle')}
${leaf(85,62,1)}${leaf(255,52,0)}${T('a joint at each leaflet swells and shrinks with water',W/2,16,'middle',SOFT,7.5)}${DR(W,H-14)}</svg>`};

const CURIO=[
['Why does a Monstera cut holes in its own leaves?','Nobody knows for sure. The leading idea: a leaf full of windows catches flecks of sunlight over a wider area for the same amount of leaf, and lets wind and heavy rain pass through instead of tearing it. Holes only come once the plant is mature and getting good light.','cr'],
['Why does my purple shamrock close at night?','It is called nyctinasty. A tiny joint at the base of each leaflet (the pulvinus) pumps water in and out of its cells, which folds the leaf down at dusk and lifts it at dawn. It runs on an internal clock, so it keeps doing it for a while even in constant light.','cv'],
['Why has my pothos never flowered?','Almost nobody has seen a pothos flower. In 2016, researchers found the gene that makes its flowering hormone is switched off, so it stays leafy forever unless sprayed with the hormone.','cv'],
['Is every pothos a clone?','Close to it. Pothos is spread almost entirely by cuttings, because it so rarely flowers and sets seed. Most pothos you can buy are cuttings of cuttings: genetic copies of a few original plants.','ci'],
['Why do my Alocasia leaves drip water at night?','Guttation. At night the roots keep pushing water up while the leaves breathe out less, so the pressure squeezes droplets out of special pores at the leaf tips. It is normal and means the roots are working. The drops can carry minerals, which is one source of white marks.','cv'],
['Do houseplants clean the air?','Not in a real home, sadly. The famous 1989 NASA study used small sealed chambers. A 2019 review worked out you would need roughly 10 to 1,000 plants per square metre to match what normal ventilation already does. Grow plants for joy, not as an air filter.','cv'],
['Why do aroids sting if a pet chews them?','Their cells hold bundles of microscopic crystal needles (raphides) made of calcium oxalate. Chewing fires them into the mouth with irritating proteins. It is a defence, and the instant pain usually stops a pet after one bite.','cv'],
['Why are white and pink plants so expensive?','The colour is usually a chimera: a mix of normal cells and cells that cannot make chlorophyll, in random patches. It cannot be grown true from seed and can revert to green, so each good plant has to be cut from another good plant. Slow growth plus luck equals price.','cv'],
['Why do new leaves come out red on my micans?','Young leaves often make red pigments (anthocyanins) that act like sunscreen while their green machinery is still being built. As the leaf matures it makes more chlorophyll and darkens.','cr'],
['Can a cutting live in water forever?','Pothos and heartleaf philodendron can live in water for years, growing water-type roots. The catch is food: plain water has none, so they need a weak hydroponic feed or they slowly fade.','cr']];

const QZ=[['light','How much light does your spot get?',[['dim','Dim: far from a window'],['medium','Medium: bright room'],['bright','Bright: near a window or covered terrace']]],
['care','How do you water?',[['forget','I forget'],['steady','Once a week, steady'],['fuss','I love checking on them']]],
['pets','Pets or small kids who chew?',[['yes','Yes'],['no','No']]],
['want','What do you want most?',[['easy','Something unkillable'],['wow','A statement piece'],['flower','Flowers'],['water','Plants in glass']]]];
window.matchPlant=function(){const a={};QZ.forEach(([k])=>{const c=document.querySelector(`#qz input[name=${k}]:checked`);a[k]=c&&c.value});
 const out=document.getElementById('qz-out');if(Object.values(a).some(v=>!v)){out.innerHTML='<p class="note">Answer all four to see your match.</p>';return}
 const sc=PL.map(p=>{let s=0;const li=(p.li||'').toLowerCase();
  if(a.light=='dim')s+=/low/.test(li)?3:/medium/.test(li)?0:-3;if(a.light=='medium')s+=/medium|low/.test(li)?2:/bright indirect/.test(li)?0:-1;if(a.light=='bright')s+=/bright|sun/.test(li)?2:1;
  if(a.care=='forget')s+=p.d<=1?3:p.d==2?1:-3;if(a.care=='steady')s+=p.d<=2?2:0;if(a.care=='fuss')s+=p.d>=3?2:1;
  if(a.pets=='yes')s+=/safe/i.test(p.pet)?4:/mild/i.test(p.pet)?0:-6;
  if(a.want=='easy')s+=p.d<=1?3:0;if(a.want=='wow')s+=p.grp.some(g=>['variegated','velvet','pink','fussy'].includes(g))?3:0;if(a.want=='flower')s+=p.grp.includes('flower')||p.id=='oxalis'?5:0;if(a.want=='water')s+=/thrives in water/i.test(p.wa)?5:/water/i.test(p.wa)?1:-2;
  return [s,p]}).sort((x,y)=>y[0]-x[0]).slice(0,3);
 out.innerHTML=`<div class="gl">${sc.map(([s,p],i)=>{const im=SEEN.find(x=>x[0]==p.id);return `<a class="gi2" href="#p-${p.id}">${im?`<img src="/plants/img/${im[1]}.webp" alt="">`:''}<span><b>${i==0?'Best match: ':''}${esc(p.n)}</b><br><small>${esc((KNOW[p.id]||[''])[0])}</small></span></a>`}).join('')}</div>${a.pets=='yes'?'<p class="note">Most aroids sting if chewed, so with pets the list leans to Hoya and Pegagan.</p>':''}`};

const WONDER=()=>`
<div class="hero"><p class="kick">A plant notebook from Canggu, Bali</p><h2>Plants are slow magic.</h2><p>A cutting the length of your finger can become a five-metre vine. A leaf can fold itself to sleep. A plant can drop every leaf and come back from a bulb. This notebook follows one real collection, mistakes included, and explains everything it learns along the way.</p></div>
<div class="jump"><a data-j="w-q">Your questions</a><a data-j="w-col">Why so many colours</a><a data-j="w-pothos">Every pothos</a><a data-j="w-hoya">Hoya</a><a data-j="w-meet">Meet the plants</a><a data-j="w-match">Find your plant</a><a data-j="w-curio">Curiosities</a><a data-j="w-journal">Keep a journal</a><a data-j="l-prop">The basics</a></div>
${YQHTML()}
${COLHTML()}
${POTHOSHTML()}
${HOYAHTML()}
<div id="w-meet"></div><h2>Meet the plants</h2><p class="lead">Each one has a personality. Here's why people fall for them, what makes them special, and how hard they really are.</p>
<div class="meet">${MEET.map(([id,n,tag,why,wow,d,who])=>{const im=(SEEN.find(x=>x[0]==id&&x[2]=='s0')||SEEN.find(x=>x[0]==id)||[])[1];return `<a class="mc" href="#p-${id}">${im?`<img src="/plants/img/${im}.webp" alt="${esc(n)}" loading="lazy">`:''}<span class="mt"><small>${esc(n)}</small><b>${esc(tag)}</b><span>${esc(why)}</span><span class="wow"><b>Wow:</b> ${esc(wow)}</span><span class="mr"><i class="dots">${[1,2,3,4].map(k=>`<i class="${k<=d?'on':''}"></i>`).join('')}</i>${['','Easy','Easy-going','Some care','Challenge'][d]} · ${esc(who)}</span></span></a>`}).join('')}</div>
<div id="w-match"></div><h2>Find your plant</h2><p class="lead">Four questions, three matches from this notebook.</p>
<div class="box" id="qz">${QZ.map(([k,q,os])=>`<fieldset><legend>${q}</legend>${os.map(([v,l])=>`<label><input type="radio" name="${k}" value="${v}">${l}</label>`).join('')}</fieldset>`).join('')}<div id="qz-out"><p class="note">Answer all four to see your match.</p></div></div>
<div id="w-curio"></div><h2>Curiosities</h2><p class="lead">The questions every new plant person ends up asking. Tap one.</p>
${fig(dNight(),'Purple shamrock, day and night. The fold is powered by water moving in and out of a tiny joint at each leaflet.')}
<div class="faq">${CURIO.map(([q,a,c])=>`<details><summary>${esc(q)}</summary><p>${esc(a)} ${cf(c)}</p></details>`).join('')}</div>
<div id="w-journal"></div><h2>Keep a plant journal</h2><p class="lead">Plants change slowly, so memory lies. A journal turns "I think it's getting worse" into proof. This is the format the Lab uses.</p>
<div class="cols"><div class="box"><h3>One entry, six lines</h3><p><b>1. Date and time.</b></p><p><b>2. Photo</b> of the same spot, same angle, same light as last time.</p><p><b>3. What I see:</b> facts only. "Dark streak, 2 cm, firm."</p><p><b>4. What I did:</b> water changed, cut, fed, moved.</p><p><b>5. What I think</b>, marked as a guess or a fact.</p><p><b>6. Check again on:</b> a date.</p></div>
<div class="box"><h3>A real entry</h3><p class="mini"><b>1 Dec 2026 · Ivory, 2-leaf branch</b></p><p><b>See:</b> dark streak along the stem base; rough dark roots next to smooth tan ones; new white root tips.</p><p><b>Did:</b> fresh cut, own glass, plain water.</p><p><b>Think (guess):</b> old scar or slow rot. Firmness will tell.</p><p><b>Check:</b> 3 Dec, same angle, press gently.</p><p><a href="#mine">See the Lab →</a></p></div></div>
<div class="box"><h3>Copy this into your notes app</h3><pre class="cp">Date:
Plant:
Photo: same angle as last time
I see:
I did:
I think (fact or guess):
Check again on:</pre></div>
<div class="sh">The basics</div>`;

/* ---------- Your questions (v8): every question Cece asked ChatGPT and Claude, answered ---------- */
const YQ=[
['cut','Cutting and rooting','The ones you asked most.',[
["Where exactly do I cut?","Find the node: the bump where a leaf meets the stem, often with a little brown nub (that's an aerial root waiting). Cut through the bare stem between nodes, about 1 cm below the node. Never cut through the node itself, because that's where the new roots and shoots come from. Clean, sharp scissors, one snip.",'cv','dcut'],
["How far from the node?","About 1 cm either side is plenty. Extra stem below the node doesn't make roots; in water it's just the first part to go soft. Trim long stubs back to about 1 cm.",'ci'],
["Longer or shorter cuttings?","Short works. Florida growers make heartleaf philodendron from 2.5 to 4 cm pieces with one node and one leaf. Two or three nodes give more roots and a fuller look in the glass, but in trials they didn't root more often or faster.",'cv'],
["Can I root just the node, with no leaf?","Yes. A bare node has sleeping buds and can root and sprout, just slower and smaller, because the leaf is what feeds it sugar and rooting hormone. Your leafless micans nodes are the test.",'cr'],
["Leaf in the water or out?","Out. Node and aerial root under the water, leaves above it. A leaf left underwater softens, rots and clouds the water.",'ci'],
["Tissue box, moss or water?","All three work. Water is easiest for leafy cuttings. Bare nodes like a clear closed box with damp (not dripping) sphagnum or perlite. Tissue works too but stays soggy and grows mould faster, so keep it only just damp and open the box every 2 days.",'ci'],
["Do I need to let the cut dry or callus first?","No, not for aroids. A fresh, clean cut can go straight into clean water. Letting the cut dry first is a succulent and cactus rule.",'cr'],
["My cutting's leaf wilted. Will it come back?","If the leaf is still green, it usually firms up once roots form and can drink again. Parts that turned brown or crispy are dead and stay that way. Keep green leaves on: they're the cutting's food factory.",'cr'],
["How long until I see roots?","In a warm Bali room: leafy pothos and philodendron cuttings 1 to 2 weeks, bare nodes 2 to 4 weeks, the first new leaf 3 to 8 weeks. Your micans in the wine glass had visible roots by 2 Dec.",'ci'],
["Why were the first leaves small, then bigger?","A new plant first spends its stored food on roots, so early leaves come out small and close together. Once roots are feeding it properly, leaves size up and space out. Climbing makes aroid leaves bigger still. That pattern on Ivory is normal establishment, not a disease.",'ci'],
["When do I move it into soil?","When roots are 3 to 5 cm, or never: pothos and philodendrons can stay in water for years. Water roots and soil roots are built differently, so a moved plant often sulks for a week or two.",'ci'],
["Can I root a vine while it's still attached?","Yes: layering. Pin a node onto damp soil or wrap it in damp moss while the vine stays on the mother plant. It roots with the mother still feeding it. Your experiment below tests five versions of this.",'cv']]],
['water','Living in water','Your glass and wine-glass plants.',[
["Can a pothos live completely underwater?","Roots and nodes can live underwater; the leaves need to stay in the air long term. Rinsing the whole plant briefly is fine.",'ci'],
["How often do I change the water?","Soil plant just converted: every 1 to 3 days. Fresh cuttings: 3 to 7 days. Established in water: 7 to 14 days. Change it at once if it's cloudy, slimy or smells. In Bali, never more than 7 days (mosquitoes). Daily isn't needed, and fewer disturbances is better.",'ci','l-water'],
["Which of my plants can be water plants?","All three pothos (Gold, Marble, Ivory), all four heartleaf philodendrons (Jade, Stripe, Lemon, Velvet) and your new Syngonium. Elephant ears: roots under, crown above the waterline. Not the purple shamrock: its rhizomes rot in water.",'cr'],
["Do plants in water need food?","Yes, once rooted. Water has no minerals, so they slowly starve. Use a complete hydroponic feed (AB Mix). Quarter strength every 2 to 3 weeks is a starting point, not a rule: big root systems, warm water and fast growth use more; small glasses that evaporate concentrate it, so top up with plain water and replace fully now and then. No feed for fresh cuttings or anything that might be rotting.",'cr'],
["How much AB Mix?","If the label says 5 ml A + 5 ml B per litre, quarter strength is 1.25 ml of each per litre; half is 2.5 ml. Add A and B to the water separately; never mix the two concentrates together.",'cr'],
["Can I drop blue Mutiara granules in the vase?","Size and water volume decide. One tiny crumb in a 500 ml bottle is low concern for a healthy rooted plant. One whole granule in a 2 to 3 ml vial makes very strong water: dilute or replace it. Mutiara isn't a complete hydroponic feed, and much of its nitrogen is ammonium. Try the calculator.",'cr','l-water']]],
['roots','Roots and worries',"What's normal, what isn't.",[
["My roots look dark and rough. Is that rot?","Not by colour alone. Firm, dark, corky roots are normal mature or aerial roots. Rot is soft and slimy: pull gently, and if the outer skin slides off leaving a thread, that root is rotten.",'cv','l-roots'],
["Is it okay to brush roots with a toothbrush?","Better not. Brushing strips root hairs and scrapes the root skin, which makes entry points for microbes. Your plants survived it. Next time: soak, swish in a bowl, pick loose soil by hand, leave stubborn bits.",'ci'],
["Do root hairs grow back?","A broken root hair doesn't repair itself, but new root tissue grows new hairs and the plant keeps making new roots. New pale root tips are the sign it's recovering.",'cr'],
["The base looks burnt where the aerial roots meet the stem. Rot?","Often it's the old propagation point: scars and old root stubs from when the plant was a cutting. What decides is firmness and change. Press it: firm and unchanged over days is reassuring. Soft, sunken, spreading or black inside a fresh cut means trim back to pale, firm tissue.",'ci'],
["My elephant ear's base is going soft.","Possible corm or base rot; a photo can't confirm it. Keep it apart, keep the crown above water, remove only clearly mushy tissue. Don't cut a dark corm that's still firm: a living corm can regrow even after losing every leaf.",'ci']]],
['products','Hormones and products',"What's in the bottles.",[
["Can I use my vitamin B1 (Liquinox Start)?","Yes, as a soak or spray, not as permanent vase water. Indonesian listings give B1 0.10%, NAA 0.04%, phosphate 2%, iron 0.10%. The NAA (a rooting hormone) is the useful part; B1 itself isn't a rooting hormone. Label rate 1:500 to 1:1000 means 1 to 2 ml per litre.",'cr'],
["Why is the Taiwan one so popular?","No evidence the Taiwan version works better. Likely reasons: it's cheap, it's everywhere on Indonesian marketplaces labelled 'original Taiwan', and it contains a real rooting hormone (NAA), so people see results and recommend it.",'ci'],
["NAA, IBA, IAA, BAP: what's the difference?","IAA is the plant's own root hormone (an auxin). IBA is also natural and also made in factories. NAA is a synthetic auxin, more stable. All three push roots. BAP is a different family (a cytokinin): it wakes buds and makes shoots, not roots.",'cv'],
["Does keiki paste work on pothos?","It's a cytokinin paste: on a dormant bud at a node it can wake a new branch. Hobbyist results on pothos are mixed, and it doesn't make roots.",'cr'],
["What about Rootone-F?","Indonesian rooting powder with auxins (some versions add a fungicide). Dip the cut end once as the label says. Useful for hard woody cuttings outdoors; your vines root fine without it.",'cr']]],
['clean','Cleaning and shine','Water marks, sprays, gloss.',[
["How do I get the white water marks off?","The crust is calcium carbonate from hard water. Step 1: wipe with low-mineral water. Step 2, only on tough, waxy, mature leaves: about 2 ml cuka (Indonesian cuka is about 25% acid) in 500 ml low-mineral water. Test one leaf, wait 48 hours, wipe briefly, rinse. Never acid on micans, shamrock, soft new leaves or white variegation.",'ci','l-water'],
["Where do I buy distilled water in Indonesia?","Search aquades or aquadest, air distilasi, air demineral, air RO. Amidis is distilled drinking water; Cleo sells demineralised. Avoid air zuur and battery water with acid.",'cr'],
["Lemon instead of citric acid?","For glass, lemon works but bottled lemon juice has additives and varies. Food-grade citric acid (5 to 10 g per litre) is cleaner and repeatable. No acid in a glass that has a plant in it.",'ci'],
["Is there a replacement for the peppermint soap and neem spray?","For cleaning you don't need one: low-mineral water is enough. For real pests: unscented castile soap or a labelled insecticidal soap; neem only when pests are confirmed, tested on one leaf, out of the sun. The viral mix is about 6% oil: too much for routine use.",'cr'],
["Can I make my leaves shiny?","Waxy leaves (pothos) shine once clean. Florist leaf shine (Chrysal, FloraLife) adds a gloss coat on hard glossy leaves only. Matte and velvet leaves can't be made shiny safely: the dull look is their surface structure.",'cr','l-leaf']]],
['care','Care','Everyday decisions.',[
["Should I repot new plants?","Not straight away. Give a new plant 2 to 4 weeks to settle unless roots are rotting or bursting out of the pot.",'ci'],
["Indoor or outdoor in Bali?","A covered terrace or bright room is ideal for aroids: bright shade, no direct midday sun. The purple shamrock likes some gentle morning sun.",'ci'],
["My shamrock went bone dry. Is it dead?","Probably not. Water deeply and let it drain. If it collapses, it can go dormant and regrow from its rhizomes in 2 to 4 weeks.",'cr'],
["Why is my velvet one so delicate?","Velvet is a shape: the top cells are domed and scatter light. Rubbing, oil or acid flattens them into permanent shiny patches. Soft dry brush only.",'cv','l-leaf']]]];
const dCut2=()=>{const W=340,H=130;return `<svg viewBox="0 0 ${W} ${H}" class="dv wide" role="img" aria-label="Three steps: find the node, cut 1 cm below it, node in water and leaf out"><rect width="${W}" height="${H}" fill="${CR}"/>
${[0,1,2].map(i=>`<g transform="translate(${8+i*112} 8)"><rect width="104" height="104" fill="#fff" stroke="${INK}" stroke-width="1"/>${T(String(i+1),8,16,'start',INK,10,700)}</g>`).join('')}
<path d="M20 70H104" stroke="${LF2}" stroke-width="5" stroke-linecap="round"/><ellipse cx="62" cy="70" rx="5" ry="7" fill="#B493E8" stroke="${INK}"/><path d="M62 64C60 44 74 30 92 30C96 46 84 60 62 64Z" fill="${LF}" stroke="${INK}"/>${T('find the node',62,102,'middle',INK,8)}
<path d="M132 70H216" stroke="${LF2}" stroke-width="5" stroke-linecap="round"/><ellipse cx="180" cy="70" rx="5" ry="7" fill="#B493E8" stroke="${INK}"/><path d="M166 56v28" stroke="#DB6830" stroke-width="2" stroke-dasharray="3 2"/><path d="M194 56v28" stroke="#DB6830" stroke-width="2" stroke-dasharray="3 2"/>${T('cut ~1 cm',180,102,'middle','#DB6830',8)}${T('each side',180,48,'middle',SOFT,7.5)}
<path d="M256 40v58h56V40" fill="#E3F3F6" stroke="${INK}"/><path d="M256 62h56" stroke="#2C6E7A" stroke-dasharray="3 2"/><path d="M284 92V44" stroke="${LF2}" stroke-width="4"/><ellipse cx="284" cy="80" rx="4" ry="6" fill="#B493E8" stroke="${INK}"/><path d="M284 44C280 28 294 18 310 18C312 32 302 42 284 44Z" fill="${LF}" stroke="${INK}"/>${T('node under, leaf out',284,110,'middle',INK,7.5)}${DR(W,H)}</svg>`};
const YQHTML=()=>`<div id="w-q"></div><h2>Your questions</h2><p class="lead">Every question asked while building this collection, with straight answers. The basic ones are the important ones: start with cutting and rooting.</p>
${fig(dCut2(),'The whole method in three pictures. Works for every pothos and heartleaf philodendron here.')}
<div class="jump">${YQ.map(([k,t])=>`<a data-j="q-${k}">${t}</a>`).join('')}</div>
${YQ.map(([k,t,sub,qs])=>`<div id="q-${k}"></div><h3 class="yqh">${t} <small>${qs.length} questions · ${sub}</small></h3><div class="faq">${qs.map(([q,a,c,l],i)=>`<details${k=='cut'&&i<2?' open':''}><summary>${esc(q)}</summary><p>${esc(a)} ${cf(c)}${l=='dcut'?` <a class="qj" data-j="l-prop">See the cutting drawing →</a>`:l?` <a class="qj" data-j="${l}">More →</a>`:''}</p></details>`).join('')}</div>`).join('')}
<div class="box"><h3>Your experiment: five ways to root an attached vine</h3><p class="note" style="margin-top:0">Same vine, same week, one node per treatment, so the only difference is the treatment.</p><table class="stack"><thead><tr><th>Node</th><th>Treatment</th><th>Tests</th></tr></thead><tbody>
<tr><td>1</td><td>Nothing (control)</td><td>How fast it roots on its own</td></tr><tr><td>2</td><td>Rooting hormone only</td><td>Does hormone alone help?</td></tr><tr><td>3</td><td>Damp moss wrap</td><td>Does moisture alone help?</td></tr><tr><td>4</td><td>Moss + hormone</td><td>Do they add up?</td></tr><tr><td>5</td><td>Keiki paste on the bud</td><td>New branch, not roots</td></tr></tbody></table><p class="note">Label each node with tape, photograph weekly from the same angle, note root length and new growth. ${cf('ci')}</p></div>`;

/* ---------- v9: colours, pothos atlas, hoya ---------- */
const LF_=(...a)=>window.LEAF?window.LEAF(...a):'';
const dLayers=()=>{const W=340,H=162;const dome=(x,cols,lab,sub)=>`<g transform="translate(${x} 0)">${cols.map((c,i)=>`<path d="M${10+i*14} 110A${50-i*14} ${62-i*16} 0 0 1 ${110-i*14} 110Z" fill="${c}" stroke="${INK}" stroke-width="1"/>`).join('')}${T(lab,60,128,'middle',INK,8.5,700)}${T(sub,60,140,'middle',SOFT,7.5)}</g>`;
return `<svg viewBox="0 0 ${W} ${H}" class="dv" role="img" aria-label="The growing tip has three cell layers. All green: plain leaf. One whole layer white: stable variegation. A white patch across layers: unstable variegation."><rect width="${W}" height="${H}" fill="${CR}"/>${T('THE GROWING TIP HAS 3 CELL LAYERS',170,16,'middle',INK,8.5,700)}
${dome(0,['#3F8A4A','#3F8A4A','#3F8A4A'],'All green','plain leaf')}${dome(112,['#3F8A4A','#F3F1E4','#3F8A4A'],'One whole layer','stable pattern')}
<g transform="translate(224 0)"><path d="M10 110A50 62 0 0 1 110 110Z" fill="#3F8A4A" stroke="${INK}"/><path d="M24 110A36 46 0 0 1 96 110Z" fill="#3F8A4A" stroke="${INK}"/><path d="M38 110A22 30 0 0 1 82 110Z" fill="#3F8A4A" stroke="${INK}"/><path d="M60 48L60 110L110 110A50 62 0 0 0 60 48Z" fill="#F3F1E4" stroke="${INK}"/>${T('A patch across',60,128,'middle',INK,8.5,700)}${T('unstable: can revert',60,140,'middle',SOFT,7.5)}</g>${DR(W,H)}</svg>`};
const PIG=[['#3F8A4A','Chlorophyll','Green. Makes the food. Every living leaf needs some.'],['#E8B730','Carotenoids','Yellow and orange. Usually hidden under green; shows when green is missing (Golden, Neon).'],['#C2417A','Anthocyanin','Red, pink, purple. Sunscreen and pest defence: purple shamrock, copper new micans leaves, pink Syngonium.'],['#F3F1E4','No pigment','White or cream: cells with no chlorophyll. They can\'t feed themselves; the green parts feed them.'],['#C9D3DE','Silver','Not a pigment: tiny air pockets in the leaf reflect light (satin pothos, Cercestis).']];
const ROUTES=[['Found: a natural mutation','A branch suddenly grows a different colour. A grower spots it, roots it, and names it. N\'Joy was found in a greenhouse in India in 2002; Jessenia was found on Marble Queen at a Florida nursery in 2014; Neon Joy was found on Golden pothos in Thailand.','cv'],
['Lab-induced mutation','Pothos almost never flowers, so it can\'t be crossed. The University of Florida treated pothos to cause mutations and picked the best: Pearls and Jade came out of Marble Queen. In 2026 they patented Snowy Stream and Green Isle after making Marble Queen flower with a hormone spray.','cv'],
['Tissue culture','Tiny pieces of plant grown on jelly in jars: one plant becomes thousands of copies. It made Monstera Thai Constellation (a lab in Thailand) common and cheaper, and it can throw up new variations by itself.','cr'],
['Crossing (hybrids)','Pollen from one plant onto another, then choosing the best seedlings. Indonesian and Thai breeders made most modern Aglaonema colours this way; your Dorayaki and the Alocasia amazonica are hybrids.','cr'],
['Genetic engineering','Genes added in a lab. The Firefly Petunia glows in the dark with genes from a glowing mushroom; it\'s sold only in the USA. No houseplant in your notebook is engineered.','cv']];
const FAKES=[['Pink Congo philodendron','Sold as a pink philodendron. The pink was chemically induced; new leaves go back to plain green within months.','cv'],['Blue orchids','White moth orchids with dye injected into the flower stem. They rebloom white. Look for a small hole low on the stem.','cv'],['Painted cactus and dyed succulents','Spray paint or glued colour on cacti and coloured sand in the pot. The paint blocks light. New growth comes out plain.','ci'],['Glitter and dyed leaves in markets','Any leaf colour that is perfectly even, neon, or exactly the same on every leaf deserves suspicion.','ci']];
const STAB=[['Stable (pattern holds)','Golden, Neon, Lemon Lime, Global Green, Dorayaki (hybrid), purple shamrock. What you buy is what you keep. Thai Constellation is usually steady too, but how it works at cell level isn\'t published.'],['Mostly stable','Marble Queen, N\'Joy, Pearls and Jade, Brasil, Krimson Queen. Occasionally throws a green shoot: cut it off.'],['Unstable (chimera patches)','Monstera Albo, Syngonium albo, Pink Princess, Red Anderson. Can go all green or all white. Keep them in bright light and cut back to a well-patterned node.']];
const COLHTML=()=>`<div id="w-col"></div><h2>Why so many colours?</h2><p class="lead">Short answer: almost every colour in this notebook is real and natural. People didn't invent the colours; they found them, multiplied them, or crossed plants to combine them. A few on the market are tricks.</p>
<div class="lgrid"><div class="box"><h3>Five things make leaf colour</h3>${PIG.map(([c,n,t])=>`<p class="pig"><span class="sw" style="background:${c}"></span><b>${n}</b> ${t}</p>`).join('')}</div>
<div class="box"><h3>Why patterns are stable or not</h3>${fig(dLayers(),'Every new leaf is built by a growing tip with three layers of cells. A mutation that fills a whole layer gives a steady pattern; a patch across layers can vanish or take over.')}${cf('cv')}</div></div>
<h3 class="yqh">How a new colour gets into a shop <small>Five routes, from oldest to newest</small></h3><div class="routes">${ROUTES.map(([t,d,c],i)=>`<div class="rt"><span class="rn">${i+1}</span><div><b>${t}</b><p>${d} ${cf(c)}</p></div></div>`).join('')}</div>
<div class="lgrid"><div class="box"><h3>Stable or not: your plants</h3>${STAB.map(([a,b])=>`<p><b>${a}:</b> ${b}</p>`).join('')}${cf('cr')}</div>
<div class="box warn"><h3>The tricks: man-made colours</h3>${FAKES.map(([a,b,c])=>`<p><b>${a}.</b> ${b} ${cf(c)}</p>`).join('')}<p class="note">Test: does new growth match the old? A real colour repeats on new leaves; a trick doesn't.</p></div></div>`;
/* pothos atlas: [name, species group, shape, base, pat, pc, note, conf] */
const POTHOS=[
['Golden','aureum','heart','#3F8A4A','splash','#E8D25A','The original. Yellow streaks. Indonesian name: sirih gading.','cv','pothos'],
['Jade','aureum','heart','#2E6B3A','','','Plain dark green, no variegation.','cv'],
['Neon','aureum','heart','#B8D84A','','','Solid chartreuse, glows in a dim corner.','cv'],
['Marble Queen','aureum','heart','#3F8A4A','marble','#F3F1E4','Heavily marbled white. Yours: Marble I and II.','cv','marblequeen'],
['Snow Queen','aureum','heart','#E9EEDC','marble','#3F8A4A','Even whiter than Marble Queen.','cr'],
['N\'Joy','aureum','heart','#3F8A4A','sector','#F3F1E4','Clean white blocks, small leaves. Found in India. Yours: Ivory.','cv','njoy'],
['Pearls and Jade','aureum','heart','#3F8A4A','splash','#E4E6DA','Small leaves, white with grey-green flecks. University of Florida, from Marble Queen.','cv'],
['Manjula','aureum','heart','#3F8A4A','moon','#EFE9CF','Wide, wavy leaves with cream, white and silver. Found in India, patented.','cr'],
['Glacier','aureum','heart','#3F8A4A','splash','#DCE2DE','Small leaves, white and silver-grey speckles.','cr'],
['Jessenia','aureum','heart','#3F8A4A','marble','#B8D84A','Green marbled with chartreuse. Found on Marble Queen in 2014.','cv'],
['Global Green','aureum','heart','#7FB05A','edge','#2E6B3A','Green on green: lighter centre, dark edges. Patented.','cv'],
['Neon Joy','aureum','heart','#B8D84A','edge','#3F8A4A','Neon with medium-green edges, small leaves. Found in Thailand.','cv'],
['Cebu Blue','pinnatum','lance','#8FAAA6','','','Silvery blue-green, narrow leaves; splits when mature.','cr'],
['Marble (pinnatum)','pinnatum','lance','#3F8A4A','marble','#F3F1E4','Marbled cousin. On your list as Epipremnum pinnatum Marble.','cr','epimarble'],
['Dragon Tail','pinnatum','split','#3F8A4A','','','Leaves split deeply as they mature.','cr'],
['Satin (Exotica)','Scindapsus','heart','#2E5E45','splash','#C9D3DE','Not a pothos: Scindapsus pictus. Silver from air pockets in the leaf.','cv'],
['Silvery Ann','Scindapsus','heart','#2E5E45','edge','#C9D3DE','Small dark leaves with silver edges. Not a pothos.','cv'],
['Silver Cloud','Scindapsus','heart','#9FB4B0','splash','#2E5E45','Mostly silver. On Seller 5\'s list at 15k.','cr']];
const POTHOSHTML=()=>`<div id="w-pothos"></div><h2>Every pothos, side by side</h2><p class="lead">"Pothos" in shops means three different plants. True pothos is <i>Epipremnum aureum</i>, one species with many colour forms, all clones of a few lucky mutations. Its cousin <i>Epipremnum pinnatum</i> gives the blue and split-leaf ones. Satin "pothos" is a different genus altogether.</p>
${[['aureum','Epipremnum aureum: true pothos','One species, so one care routine. More white, slower growth, more light.'],['pinnatum','Epipremnum pinnatum: the cousin','Tougher, narrower leaves, can grow huge and split.'],['Scindapsus','Scindapsus pictus: satin "pothos"','Native to Indonesia (Java, Sumatra, Sulawesi, Borneo). Matte, silver, a bit thirstier and slower.']].map(([g,t,s])=>`<h3 class="yqh">${t} <small>${s}</small></h3><div class="atlas">${POTHOS.filter(p=>p[1]==g).map(([n,,sh,b,pt,pc,note,c,id])=>`<div class="at${id?' me':''}">${LF_(n,sh,b,pt,pc)}<div><b>${esc(n)}</b>${id?` <a href="#p-${id}" class="tg g">card</a>`:''}<small>${esc(note)} ${cf(c)}</small></div></div>`).join('')}</div>`).join('')}
<p class="note">Leaves are drawn in one style so the patterns are easy to compare. Why no hybrid pothos: it almost never flowers, so nearly every new kind is a mutation found or induced, not a cross. ${cf('cv')}</p>`;
/* hoya: [name, shape, base, pat, pc, from, note, conf] */
const HOYAS=[
['Hoya carnosa','oval','#3F7A4A','splash','#DCE5D5','East Asia to Australia','The classic wax plant: pink-white star clusters, sweet at night.','cr'],
['Krimson Queen','oval','#3F7A4A','edge','#F2E6EA','carnosa form','White-pink edges. Pink new growth. On your list.','cr','hoya'],
['Krimson Princess','oval','#F2E6CC','edge','#3F7A4A','carnosa form','Cream-pink centre, green edges: the reverse of Queen.','cr'],
['Compacta (Hindu rope)','round','#3F7A4A','','','carnosa form','Twisted, curled leaves packed along the stem. Slow.','cr'],
['Hoya kerrii','heart','#3F7A4A','','','Thailand and nearby','Heart-shaped leaves: the Valentine\'s plant. A single leaf sold in a pot has no node and never grows a vine.','cr'],
['Hoya pubicalyx','lance','#2E5E45','splash','#C9D3DE','Philippines','Silver-splashed leaves, dark red flower balls, blooms often.','cr'],
['Hoya obovata','round','#3F7A4A','splash','#C9D3DE','Southeast Asia','Thick round leaves with silver flecks. Easy.','cr'],
['Hoya linearis','strap','#6E9A5A','','','Himalaya','Thin hanging strings; likes it cooler than Bali.','cr'],
['Hoya lacunosa','lance','#3F7A4A','','','Southeast Asia incl. Indonesia','Small leaves, tiny fragrant cream flowers. Native to your region.','cr'],
['Hoya multiflora','lance','#4E8A4A','','','Southeast Asia','Shooting-star flowers that point backwards.','cr'],
['Hoya imperialis','oval','#3F7A4A','','','Borneo','Some of the biggest Hoya flowers, a wild Indonesian-Malaysian giant.','cr'],
['Hoya callistophylla','lance','#6E9A5A','veins','#2E5E45','Borneo','Pale leaves with dark green veins like a map.','cr']];
const HOYAHTML=()=>`<div id="w-hoya"></div><h2>Hoya: the wax flowers</h2><p class="lead">Hoyas are vines with thick, waxy leaves and flowers so perfect they look fake. They're not aroids at all: they're milkweed relatives, a different branch of the tree. And they're local: Indonesia is predicted to have the most Hoya species of any country.</p>
<div class="lgrid"><div class="box"><h3>The numbers</h3><p><b>350 to 450</b> species worldwide, the largest group in its family in Asia.</p><p><b>About 50 to 60</b> in Indonesia; Borneo alone has 76 recorded species and new ones are still being named from Kalimantan and Sumatra.</p><p>Bogor Botanic Gardens keeps a living Indonesian Hoya collection. ${cf('cv')}</p></div>
<div class="box"><h3>The one rule: never cut the spur</h3><p>Flowers grow from a short stalk called a peduncle (spur). After the flowers drop, the spur stays and blooms again from the same spot, year after year. Cut it and you cut off future flowers. ${cf('cv')}</p><p>Let the flowers fall by themselves. Long leafless tendrils are new growth looking for support: don't trim them either.</p></div></div>
<div class="lgrid"><div class="box"><h3>Care in Bali</h3><p><b>Light:</b> bright, with some gentle morning sun. Light is what makes them flower.</p><p><b>Water:</b> semi-succulent: let the mix dry most of the way, then soak. Rot comes from soggy roots.</p><p><b>Pot:</b> small and airy (bark, pumice). Hoyas flower better slightly root-bound.</p><p><b>Patience:</b> a young plant can take a few years to bloom. ${cf('cr')}</p></div>
<div class="box"><h3>Multiply a Hoya</h3><p>Same rule as pothos: a cutting needs a node. Two or three nodes, lower leaves off, in water or damp moss; roots in 2 to 4 weeks.</p><p>The famous trap: a single heart leaf of Hoya kerrii roots and lives for years but never grows, because it has no node. ${cf('cr')}</p></div></div>
<h3 class="yqh">Kinds to know <small>${HOYAS.length} kinds, from easy to collector</small></h3><div class="atlas">${HOYAS.map(([n,sh,b,pt,pc,from,note,c,id])=>`<div class="at${id?' me':''}">${LF_(n,sh,b,pt,pc)}<div><b>${esc(n)}</b>${id?` <a href="#p-${id}" class="tg g">card</a>`:''}<small><i>${esc(from)}</i> · ${esc(note)} ${cf(c)}</small></div></div>`).join('')}</div>`;

/* ---------- learn content ---------- */
const LEARN=()=>WONDER()+`
<p class="lead">The rules behind every card in this notebook. Learn these once and every new plant is easier.</p>
<div class="jump"><a data-j="l-prop">Propagation</a><a data-j="l-water">Water culture</a><a data-j="l-roots">Roots &amp; rot</a><a data-j="l-leaf">Read the leaf</a><a data-j="l-food">Nutrients</a><a data-j="l-brands">Brands</a><a data-j="l-temp">Temperature</a></div>

<div id="l-prop"></div><h2>Propagation: one plant into many</h2>
<p class="lead">Every new plant starts at a <b>node</b>: the bump where a leaf meets the stem. It holds sleeping cells that can turn into roots or a shoot. No node, no plant.</p>
${fig(dCutting(),'A cutting: cut about 1 cm either side of the node. The stretch between nodes (internode) never makes roots.')}
<div class="cols">
<div class="box"><h3>How long should a cutting be?</h3><p>Short works. Florida growers produce heartleaf philodendron (your heartleaf, Brasil, Lemon Lime and micans species) from <b>2.5 to 4 cm pieces with one node and one leaf</b>. ${cf('cv')}</p><p>Longer cuttings with 2 to 3 nodes grow <b>more roots</b>, but in trials they did not root <b>more often</b> or faster. ${cf('cr')}</p></div>
<div class="box"><h3>Leaf or no leaf?</h3><p>A leaf feeds the node with sugar and rooting hormones, so leafy cuttings root sooner and stronger. ${cf('cr')} A bare node still roots, just slower and smaller.</p><p class="note">A wilted leaf firms up once roots form if it is still green. Brown or crispy parts are dead and stay dead.</p></div>
</div>
<div class="box"><h3>Six ways to multiply</h3><table class="stack"><thead><tr><th>Method</th><th>How</th><th>Best for (yours in bold)</th></tr></thead><tbody>
<tr><td>Water glass</td><td>Node under water, leaf above. Change water every 2 to 3 days in Bali (mosquitoes).</td><td><b>Pothos, heartleaf, Brasil, Lemon Lime, micans</b>, Syngonium</td></tr>
<tr><td>Tissue or moss box</td><td>Bare nodes on damp (not dripping) lint-free tissue or sphagnum in a clear closed box. Air it every 2 days.</td><td><b>Leafless micans nodes</b>, rare nodes</td></tr>
<tr><td>Pin down (layering)</td><td>Lay a long vine on the soil and pin each node with bent wire. It roots while still attached to the mother.</td><td><b>Micans and all trailing vines</b>: makes a fuller pot without cutting</td></tr>
<tr><td>Straight into soil</td><td>Push the node 1 to 2 cm into damp airy mix, keep humid.</td><td>Monstera, Hoya, Callisia</td></tr>
<tr><td>Division</td><td>Split the root ball or the underground storage parts into pieces, each with roots and a shoot.</td><td><b>Purple shamrock (rhizomes)</b>, Aglaonema, Alocasia corms</td></tr>
<tr><td>Air layering</td><td>Wrap wet moss around a node on the plant, cut once roots fill the moss.</td><td>Big Monstera, Dracaena canes</td></tr></tbody></table></div>
<div class="box"><h3>What to expect (warm Bali room)</h3>
<div class="tlbar"><span style="flex:2;background:#E3F3F6">Week 1–2<br><b>leafy cuttings root</b></span><span style="flex:2;background:#EEF5E6">Week 2–4<br><b>bare nodes root</b></span><span style="flex:3;background:#F3EEFC">Week 3–8<br><b>first new leaf</b></span></div>
<p class="note">Plant into soil once roots are 3 to 5 cm. Water roots and soil roots are built differently, so expect a week or two of sulking after the move. ${cf('ci')}</p></div>

<div id="l-water"></div><h2>Water culture: plants that live in glass</h2>
<p class="lead">Pothos and philodendrons can live in water for years. What changes: the roots, the cleaning, and the feeding.</p>
<div class="cols">
<div class="box"><h3>Moving a plant from soil to water</h3><p>1. Soak the root ball for a few minutes so the soil loosens.</p><p>2. Swish it in a bowl and pick loose soil off by hand. <b>Don't scrub roots</b> with a brush: it strips root hairs and scrapes the skin. A bit of stubborn soil is fine; roots don't need to be white and polished. ${cf('ci')}</p><p>3. Keep firm roots and aerial roots, even dark ones. Only remove roots that are mushy.</p><p>4. Roots and nodes under water, leaves above it.</p><p>5. Bright indirect light. Expect a few old leaves to yellow as soil roots switch to water roots.</p></div>
<div class="box"><h3>How often to change the water</h3>
<div class="wbars">${[['Soil plant just converted','1–3 days',90],['Fresh cuttings','3–7 days',60],['Established in water','7–14 days',30]].map(([a,b,w])=>`<div><span>${a}</span><i style="width:${w}%"></i><b>${b}</b></div>`).join('')}</div>
<p class="note">Change it at once if it turns cloudy, slimy or smells, whatever the date. In Bali, every 7 days at most: standing water breeds mosquitoes. Rinse the glass and avoid sudden big changes in what you add. ${cf('ci')}</p></div>
</div>
<div class="box"><h3>Normal or worry? (pothos and philodendron stems and roots)</h3><table class="stack"><thead><tr><th>You see</th><th>Usually</th><th>Worry when</th></tr></thead><tbody>
<tr><td>Brown, dry papery sheath at a leaf base</td><td>Normal: it protected the new leaf</td><td>Never on its own</td></tr>
<tr><td>Dark, rough or corky root, firm</td><td>Normal mature or aerial root</td><td>It turns soft, slimy or the skin slides off</td></tr>
<tr><td>Dark ring or scar at an old node</td><td>Old leaf or root scar</td><td>It grows, sinks in or goes soft</td></tr>
<tr><td>Dark streak along the stem</td><td>Could be an old healed injury</td><td>Soft, sunken, spreading, or black <b>inside</b> when cut</td></tr>
<tr><td>Brown, crispy leaf edges</td><td>Dead tissue (sun, dryness, salts, root stress). It won't turn green again.</td><td>New brown keeps appearing on new leaves</td></tr>
<tr><td>Slimy brown roots, smelly water</td><td>Rot</td><td>Always: cut back to firm tissue, fresh water, keep it apart</td></tr></tbody></table>
<p class="note"><b>The rule:</b> judge by firmness and by whether it changes over days, not by colour. Photograph the same spot every 2 to 3 days and compare. Photos can't name a disease; a lab can. Florida's pothos disease guide is the reference. ${cf('cv')}</p></div>
<div class="cols">
<div class="box"><h3>Feeding plants in water</h3><p>Water has no food. Rooted plants slowly starve without a complete feed.</p><p><b>AB Mix</b> (Goodplant, Jirifarm and others): add A and B to the water separately, never mix the two concentrates together. If the label says 5 ml A + 5 ml B per litre, quarter strength is <b>1.25 ml of each per litre</b>, half is 2.5 ml. Only for rooted, healthy plants. ${cf('cr')}</p><p><b>No feed</b> for fresh cuttings or anything you suspect is rotting: plain clean water first.</p></div>
<div class="box"><h3>Your B1 bottle (Liquinox Start)</h3><p>Indonesian listings give <b>vitamin B1 0.10%, NAA 0.04%, P2O5 2%, iron 0.10%</b> ${cf('cr')}. The useful part for cuttings is the <b>NAA</b>, a synthetic rooting hormone (auxin). B1 itself is not a rooting hormone.</p><p>Labels say 1:500 or 1:1000 for spraying: <b>1 to 2 ml per litre</b>. That's for a soak or spray, not to live in a vase permanently. Pothos and philodendron root fine without it.</p><p class="note"><b>Rootone-F</b> (rooting powder): dip the cut end once, as the label says. Useful for hard woody cuttings outdoors, not needed for your vines.</p></div>
</div>
<div class="box"><h3>Granule calculator: blue NPK Mutiara in a glass</h3><p class="note" style="margin-top:0">A granule dissolving in a small glass can make very strong water. Mutiara 16-16-16 is 16% nitrogen, and about 59% of that nitrogen is ammonium, which can sour the water in excess. It isn't a complete hydroponic feed. ${cf('cr')}</p>
<div class="calc"><label>Granule size<select id="gk-d"><option value="1">1 mm (tiny crumb)</option><option value="2">2 mm</option><option value="3" selected>3 mm (typical)</option><option value="4">4 mm</option><option value="5">5 mm</option></select></label><label>How many<input id="gk-n" type="number" min="1" max="20" value="1" inputmode="numeric"></label><label>Water (ml)<input id="gk-v" type="number" min="1" max="2000" value="500" inputmode="numeric"></label></div>
<div class="gkout" id="gk-out"></div>
<p class="note">Granule weight is estimated as a round ball of about 1.7 g per cm³: an assumption, not a measurement. Doubling the size makes it 8 times heavier. For a real number, weigh 50 to 100 similar granules on a jewellery scale and divide. The zones are a guide I set from hydroponic practice, not a tested limit for houseplants. ${cf('ci')}</p></div>
<div class="cols">
<div class="box"><h3>Water marks: what actually works</h3><p>The white crust is mostly calcium carbonate from hard water. Weak acid dissolves it.</p><p><b>Indonesian cuka (Dixi and similar) is about 25% acid</b>, five times stronger than Western 5% vinegar. ${cf('cr')}</p><p><b>Leaves, step 1:</b> wipe with low-mineral water: <i>aquades</i>, <i>air demineral</i> or RO water (Amidis is distilled drinking water).</p><p><b>Leaves, step 2</b> (only tough, waxy, mature leaves, marks still there): about <b>2 ml cuka in 500 ml low-mineral water</b> (roughly 0.1%). Test one leaf and wait 48 hours, wipe briefly, rinse. There is no tested safe strength for leaves. ${cf('ci')}</p><p><b>Never acid on</b> micans, purple shamrock, soft new leaves or white parts of variegated leaves.</p></div>
<div class="box"><h3>Glass, shine and sprays</h3><p><b>Glass vessels:</b> 1 part cuka 25% to 4 parts water (about 5%), or food-grade citric acid 5 to 10 g per litre. Soak, wipe, rinse well. Add acid to water, wear gloves, never mix with bleach. No acid in a glass with a plant in it.</p><p><b>Leaf shine</b> (Chrysal, FloraLife): a gloss coating, not a mineral remover. Only on hard glossy leaves, never velvet, matte or shamrock. Matte leaves can't be made glossy safely.</p><p><b>Neem + peppermint soap mixes</b>: a pest treatment, too oily for routine cleaning.</p></div>
</div>

<div id="l-roots"></div><h2>Roots &amp; root rot</h2>
<p class="lead">Most houseplants that die, die from the roots. The leaves only show it late, and the first sign often looks like thirst.</p>
${fig(dRoots(),'Healthy: white or tan, firm, lots of fine feeder roots. Rot: brown or reddish, mushy, often smells.')}
<div class="cols">
<div class="box"><h3>Why roots rot</h3><p><b>1. No air.</b> Roots breathe. Soil that stays wet suffocates them, and dying roots invite the rot organisms. ${cf('cv')}</p><p><b>2. Water moulds and fungi.</b> <i>Pythium</i>, <i>Phytophthora</i>, <i>Rhizoctonia</i> and <i>Fusarium</i> live in soil and water and love soggy pots. ${cf('cv')}</p><p><b>3. Too much fertiliser.</b> Salt build-up burns root tips and opens the door to rot. ${cf('cv')}</p></div>
<div class="box"><h3>How to tell</h3><p>Plant wilts or yellows <b>while the soil is wet</b>: check roots before you water again.</p><p><b>The pinch test:</b> pull a brown root gently. If the outer skin slides off and leaves a thin thread, it's rotten. ${cf('cv')}</p><p>In a water jar: slimy, brown roots and cloudy, smelly water.</p></div>
<div class="box"><h3>Rescue, step by step</h3><p>1. Slide the plant out, rinse the roots.</p><p>2. Cut every mushy root back to firm, pale tissue with clean scissors.</p><p>3. Repot in fresh, chunky mix (Mix A) in a pot only just big enough. Never reuse the old soil.</p><p>4. Water once, then wait until the top 3 cm is dry. No fertiliser for a month.</p><p class="note">If almost no roots are left, treat the healthy top as cuttings and start over in water.</p></div>
<div class="box"><h3>Prevent it</h3><p>Airy mix, a drainage hole, an empty saucer, and the finger check before every watering. In water jars: fresh water every 2 to 3 days.</p></div>
</div>

<div id="l-leaf"></div><h2>Read the leaf</h2>
<p class="lead">Touch a leaf and you know how to clean it, whether to mist it and how it will tell you it's thirsty. Six leaf types cover every plant here.</p>
${fig(dLeaves(),'What each surface looks like in cross-section. Velvet is a shape, not a coating: cone-shaped cells scatter light.')}
<div class="lgrid">${Object.entries(LT).map(([k,t])=>`<div class="box" style="background:${t.c}"><h3>${t.n}</h3><p>${t.what}</p><p class="ln"><b>Clean:</b> ${t.clean}</p><p class="ln"><b>Oil / shine:</b> ${t.oil}</p><p class="ln"><b>Mist:</b> ${t.mist}</p><p class="ln"><b>Thirst sign:</b> ${t.sign}</p><p class="mini">Yours: ${(window.PL||[]).filter(p=>LEAFOF[p.id]==k&&p.grp.includes('mine')).map(p=>`<a href="#p-${p.id}">${esc(p.n)}</a>`).join(', ')||'none yet'}</p></div>`).join('')}</div>
<div class="box"><h3>Plus: white and pink parts</h3><p>Variegated (white, cream, pink) areas have little or no chlorophyll, so they make no food and burn first in sun. Variegated plants need <b>brighter light than their green twins but no harsh sun</b>, and they grow slower. That's your Marble Queen and N'Joy versus the green pothos.</p></div>

<div id="l-food"></div><h2>Nutrients: what plants eat</h2>
<p class="lead">Light makes the food. Fertiliser only supplies the minerals to build with. Feed growing plants weakly; never feed a sick, dry or freshly repotted one.</p>
<div class="cols">
<div class="box"><h3>The big three (N-P-K)</h3><p><span class="t" style="background:#EEF5E6">N</span> <b>Nitrogen</b>: leaves and green colour. Leafy plants want the most.</p><p><span class="t" style="background:#F3E7D6">P</span> <b>Phosphorus</b>: part of the plant\'s energy currency (ATP), DNA and cell walls. Needed for roots and flowers, but extra P beyond enough doesn\'t mean more of either.</p><p><span class="t" style="background:#F3EEFC">K</span> <b>Potassium</b>: water control, toughness.</p><p class="note">The numbers on a pack are percentages by weight, always in N-P-K order.</p></div>
<div class="box"><h3>The ratio for leafy plants</h3><p>Florida foliage researchers recommend a <b>3-1-2</b> N-P-K ratio for tropical foliage plants: lots of N, little P, medium K. ${cf('cr')}</p><p>That fits every aroid you own. Flower boosters (high P and K) are for Hoya and flowering plants, not for pothos.</p></div>
</div>
${fig(dNutri(),'Mobile nutrients (N, P, K, Mg) get moved out of old leaves, so shortages show at the bottom first. Immobile ones (iron, calcium, zinc, manganese, boron) show on new leaves.')}
<div class="box"><h3>Symptom finder</h3><table class="stack"><thead><tr><th>You see</th><th>Likely short of</th><th>Fix</th></tr></thead><tbody>
<tr><td>Old leaves evenly pale, then yellow; slow growth</td><td>Nitrogen</td><td>Regular weak feeding</td></tr>
<tr><td>Old leaves yellow between green veins</td><td>Magnesium</td><td>Feed with Mg in it (Gandasil and Mutiara have some)</td></tr>
<tr><td>Old leaves with brown, scorched edges</td><td>Potassium</td><td>Balanced feed</td></tr>
<tr><td>New leaves yellow with green veins</td><td>Iron (often because the mix is too alkaline)</td><td>Feed with trace elements; check the water</td></tr>
<tr><td>New leaves small, twisted or crumpled</td><td>Calcium</td><td>Feed with Ca; keep watering steady</td></tr>
<tr><td>White crust on soil or pot, brown tips</td><td><b>Too much</b> fertiliser or salty water</td><td>Flush the pot with lots of clean water, pause feeding</td></tr></tbody></table>
<p class="note">Many of these look alike, and pests or bad watering can mimic them. Rule out water and roots first. ${cf('cv')}</p></div>

<div id="l-brands"></div><h2>Brands: Indonesia vs the West</h2>
<p class="lead">What you'll find in Indonesian shops and what Western growers use, with the closest swap. Always read the label: a liquid "1-1-1" and a crystal "20-15-15" are wildly different strengths.</p>
<div class="box"><h3>In Indonesia</h3><table class="stack"><thead><tr><th>Product</th><th>N-P-K</th><th>Use it for</th></tr></thead><tbody>
<tr><td><b>Gandasil D</b> (daun)</td><td>20-15-15 + trace elements ${cf('cv')}</td><td>Leafy growth: your aroids. Dissolve and spray or water at half the label dose.</td></tr>
<tr><td><b>Gandasil B</b> (buah/bunga)</td><td>6-20-30 + Mg ${cf('cr')}</td><td>Flowering and fruit. Hoya buds; not for leafy aroids.</td></tr>
<tr><td><b>Growmore</b> (blue crystals)</td><td>32% N leafy formula ${cf('cr')}</td><td>Strong leaf feed; studied on Monstera adansonii and Aglaonema in Indonesia. Use weak.</td></tr>
<tr><td><b>NPK Mutiara</b></td><td>16-16-16 + Mg, Ca ${cf('cr')}</td><td>All-round granules. A few per pot every 6 to 8 weeks, away from the stem.</td></tr>
<tr><td><b>Dekastar Plus</b> (Osmocote-type, made in the Netherlands)</td><td>13-13-13 · 17-11-10 · 6-13-25 ${cf('cr')}</td><td>Slow-release beads: sprinkle once, feeds for months. 13-13-13 or 17-11-10 for foliage.</td></tr>
<tr><td><b>AB Mix</b></td><td>Two-part hydroponic</td><td>Plants living in water: quarter strength every 2 to 3 weeks.</td></tr></tbody></table></div>
<div class="box"><h3>In the West</h3><table class="stack"><thead><tr><th>Product</th><th>N-P-K</th><th>Use it for</th></tr></thead><tbody>
<tr><td><b>Dyna-Gro Foliage-Pro</b> (now sold as Superthrive)</td><td>9-3-6 ${cf('cv')}</td><td>The collectors' favourite for aroids: built on the 3-1-2 foliage ratio, urea-free.</td></tr>
<tr><td><b>Miracle-Gro Indoor Plant Food</b></td><td>1-1-1 ${cf('cv')} · Tropicals 1-0.5-1 ${cf('cv')}</td><td>Pre-diluted, mild liquid for every 2 weeks.</td></tr>
<tr><td><b>Osmocote</b></td><td>14-14-14 type slow release ${cf('cr')}</td><td>Same idea as Dekastar.</td></tr></tbody></table></div>
<div class="box"><h3>The swap</h3><p><b>Foliage-Pro</b> → Gandasil D or Growmore at half strength (both nitrogen-heavy).</p><p><b>Osmocote</b> → Dekastar Plus 13-13-13.</p><p><b>Flower booster</b> → Gandasil B.</p><p><b>Water plants</b> → AB Mix (sold in both).</p><p class="note">The swaps are matched by ratio and purpose, not tested head to head. ${cf('ci')}</p></div>

<div id="l-temp"></div><h2>Temperature &amp; air</h2>
<p class="lead">Most of your plants come from lowland rainforest: warm all year, never cold.</p>
${fig(dTemp(),'Tropical foliage plants are damaged below about 10°C. Purple shamrock is the odd one out: it prefers it cooler.')}
<div class="cols">
<div class="box"><h3>Cold (Europe, AC)</h3><p>Tropical foliage plants can be damaged below about <b>10°C</b>, and the damage grows the longer they sit there. ${cf('cv')} In Europe that means winter windowsills and open doors.</p><p>In Bali the cold comes from <b>AC</b>: a plant in the blast of a vent gets cold, dry air for hours. Keep aroids at least 2 m from vents.</p></div>
<div class="box"><h3>Heat (Bali)</h3><p>Aroids handle Bali heat if they have shade, water and moving air. Heat plus direct sun is what burns leaves.</p><p><b>Purple shamrock</b> prefers about 15 to 24°C; steady heat above about 27°C pushes it into dormancy, so it drops its leaves to rest. ${cf('cr')} On your terrace that can happen. It isn't dead: keep it nearly dry and it regrows.</p></div>
<div class="box"><h3>Humidity</h3><p>Bali air already gives aroids what they want. AC rooms drop humidity fast: thin and velvet leaves crisp first. Grouping plants together helps more than misting.</p></div>
</div>

<div class="box"><h3>Sources</h3><p class="note">UF/IFAS Extension (philodendron cuttings; pothos disease guide; chilling injury in tropical foliage, below about 10°C) · Iowa State, UConn, UW Madison Extension (root rot) · University of Delaware and Univ. of Hawaii CTAHR Extension (mobile vs immobile nutrients) · Indonesian Ministry of Agriculture publication (Gandasil D 20-15-15) · Indonesian journal studies on Growmore (Monstera adansonii, Aglaonema) · retailer listings for Gandasil B, NPK Mutiara, Dekastar · Dyna-Gro/Superthrive and Scotts Miracle-Gro product pages · NYBG and Univ. of Missouri Extension (shamrock temperature) · aroidpedia (velvet leaf cells) · Indonesian listings for Liquinox Start, Dixi cuka, AB Mix (Goodplant, Jirifarm), NPK Mutiara manufacturer notes · your ChatGPT handover (30 Nov to 1 Dec), cross-checked where marked. Confidence marks follow the notebook rules.</p></div>`;

/* ---------- Mine: walkthrough ---------- */
const MINE=[
['pothos','mine-pothos','Gold','Golden pothos (with some plain green Jade-type leaves in the pot)','Gold streaks on thick, waxy leaves. The easiest plant you own.','In soil, okay. Waiting for a glass.'],
['marblequeen','mine-marblequeen','Marble I & II','Marble Queen pothos','Same species as Gold, heavily marbled white. The white makes no food, so it grows slower and wants brighter light.','Two pots, in soil, okay. Brightest shaded spot.'],
['njoy','lab-ivory',"Ivory","N'Joy pothos (likely)","Same species again. White in clean blocks, not speckles, and the smallest leaves of the three.",'Converting to water. Two branches under watch: see the Lab below.'],
['heartleaf','mine-heartleaf','Jade','Heartleaf philodendron (green)','A different genus: Philodendron. Matte, thinner, softer leaves than any pothos.','Heaviest water marks: clean with low-mineral water first.'],
['brasil','mine-brasil','Stripe','Philodendron Brasil','Same species as Jade with a lime stripe down each leaf.','Cut off any vine that comes out all green.'],
['lemonlime','mine-lemonlime','Lemon','Lemon Lime philodendron','Same species as Jade, all chartreuse. Pink papery sheaths on new leaves give it away.','2 Dec: a new leaf with an orange-pink sheath. That sheath dries brown: normal.'],
['micans','mine-micans','Velvet','Philodendron micans','Same species as Jade, the velvet form. Cone-shaped surface cells: never wipe, never oil, no acid.','Cuttings in a wine glass had new roots and a bronze new leaf on 2 Dec: see the Lab.'],
['maria','mine-syngo','New arrowhead','Syngonium (cultivar not confirmed)','A third aroid genus in your collection. Arrow leaves now, split leaves later if it climbs. Pale veins want bright indirect light.','From your own garden, now beside your books. Easy in soil or water.'],
['oxalis','mine-oxalis','Butterfly','Purple shamrock','Not an aroid at all: a wood sorrel from Brazil with rhizomes that folds its leaves at night. Likes it cooler than everything else here.','Was bone dry on 30 Nov; leaves open again in the 2 Dec photo. Check under leaves for mites. Soil only.']];
const ph=id=>{const s=(window.SEEN||[]).find(x=>x[0]==id&&x[2]=='s0');return s?`/plants/img/${s[1]}.webp`:''};
const mapSvg=()=>{const W=340,H=344;const dot=(i,cx,cy,id,n)=>`<a href="#p-${id}"><clipPath id="mc${i}"><circle cx="${cx}" cy="${cy}" r="21"/></clipPath><circle cx="${cx}" cy="${cy}" r="23" fill="${CR}" stroke="${INK}" stroke-width="1.5"/><image href="${ph(id)}" x="${cx-21}" y="${cy-28}" width="42" height="56" preserveAspectRatio="xMidYMid slice" clip-path="url(#mc${i})"/><circle cx="${cx-17}" cy="${cy-17}" r="8" fill="${INK}"/>${T(n,cx-17,cy-14,'middle',CR,9,700)}</a>`;
return `<svg viewBox="0 0 ${W} ${H}" class="dv" style="max-width:520px" role="img" aria-label="Your 9 plants grouped: 3 Epipremnum aureum, 4 Philodendron hederaceum, 1 Syngonium, and purple shamrock in a separate family">
<rect width="${W}" height="${H}" fill="${CR}"/>
<rect x="6" y="6" width="${W-12}" height="252" fill="#EEF5E6" stroke="${INK}" stroke-width="1.4"/>${T('AROIDS · ARACEAE',14,22,'start',INK,9,700)}
<ellipse cx="88" cy="112" rx="72" ry="62" fill="#E3F3F6" stroke="${INK}" stroke-dasharray="4 3"/>${T('Epipremnum aureum',88,34,'middle',INK,9,700)}${T('pothos · 3 looks',88,184,'middle',SOFT,8)}
${dot(1,62,92,'pothos',1)}${dot(2,114,92,'marblequeen',2)}${dot(3,88,140,'njoy',3)}
<ellipse cx="252" cy="112" rx="76" ry="62" fill="#FBF1DC" stroke="${INK}" stroke-dasharray="4 3"/>${T('Philodendron hederaceum',252,34,'middle',INK,9,700)}${T('heartleaf · 4 looks',252,184,'middle',SOFT,8)}
${dot(4,226,92,'heartleaf',4)}<ellipse cx="170" cy="222" rx="110" ry="28" fill="#FBEAF3" stroke="${INK}" stroke-dasharray="4 3"/>${dot(9,112,222,'maria',8)}${T('Syngonium podophyllum',144,219,'start',INK,9,700)}${T('arrowhead · 1 look',144,232,'start',SOFT,8)}${dot(5,278,92,'brasil',5)}${dot(6,226,140,'lemonlime',6)}${dot(7,278,140,'micans',7)}
<rect x="96" y="266" width="148" height="70" fill="#F7F3C6" stroke="${INK}" stroke-width="1.4"/>${T('WOOD SORRELS',104,280,'start',INK,9,700)}${dot(8,128,306,'oxalis',9)}${T('a different',156,302,'start',SOFT,8)}${T('branch of life',156,314,'start',SOFT,8)}
${T('tap a photo',W-8,H-8,'end',SOFT,7.5)}</svg>`};
const MINEHTML=()=>`<p class="lead">A walk through the plants you own, in the order they're related. Tap any photo for its full card.</p>
<div class="box"><h3>Your collection is really 4 species</h3><p>Nine looks, but three are one species of pothos and four are one species of philodendron. Pothos, philodendron and your new Syngonium are cousins in the aroid family; the purple shamrock sits on a different branch entirely. Learn one pothos, one philodendron and one Syngonium and you know eight of your nine.</p>${mapSvg()}</div>
<div class="walk">${MINE.map(([id,img,nick,n,diff,today],i)=>`<article class="stop" id="m-${id}"><a class="sp" href="#p-${id}"><img src="/plants/img/${img}.webp" alt="${esc(nick)}, your photo" loading="lazy"><span class="num">${i+1}</span><span class="pl">Your plant</span></a><div class="si"><h3>${esc(nick)}</h3><p class="mini" style="margin:0 0 6px"><b>${esc(n)}</b> · <i>${esc((window.PL.find(p=>p.id==id)||{}).s||'')}</i></p><p>${ltTag(id)} <span class="tg">${esc(window.GEN[id]||'')}</span></p><p><b>How it's different:</b> ${esc(diff)}</p><p class="today"><b>Now:</b> ${esc(today)}</p><p><a href="#p-${id}">Full card →</a></p></div></article>`).join('')}</div>`;

const NEWPH=[['mine-lemon-sheath','A · Lemon: new leaf, orange-pink sheath','lemonlime'],['mine-gold-vine','B · Gold: the long vine','pothos'],['mine-syngo','C · Your new Syngonium','maria'],['mine-stripe-glass','D · Stripe cuttings in a wine glass','brasil'],['lab-micans-r1','E · Velvet cuttings, rooting','micans'],['mine-micans-door','F · Velvet: the long vine on the door','micans'],['mine-njoy2','G · Ivory, hanging','njoy'],['mine-oxalis2','H · Butterfly, leaves open again','oxalis'],['mine-nook','I · The window nook','']];
const ORDER=[['crystal','Anthurium crystallinum',95],['albo','Syngonium albo',100],['pinksplash','Syngonium Pink Splash',65],['anderson','Philodendron Red Anderson',85],['gloriosum','Philodendron gloriosum',125],['clari','Anthurium clarinervium',85],['milkconfetti','Syngonium Milk Confetti',69],['cercestis','Cercestis mirabilis',85],['dorayaki','Anthurium Dorayaki (silver veins)',99],['ppp','Philodendron Pink Princess',75]];
const MINEXTRA=()=>`<div class="sh">Latest photos · 2 Dec 2026</div><div class="strip">${NEWPH.map(([im,c,id])=>`<figure>${id?`<a href="#p-${id}">`:''}<img src="/plants/img/${im}.webp" alt="${esc(c)}" loading="lazy">${id?'</a>':''}<span class="pl">Your photo</span><figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>
<div class="sh">Incoming · ordered 2 Dec 2026</div><div class="cols"><div class="box"><h3>Seller 1 order: 10 plants</h3><table class="stack ord"><thead><tr><th>Plant</th><th>Leaf</th><th>Price</th></tr></thead><tbody>${ORDER.map(([id,n,p])=>`<tr><td><a href="#p-${id}">${esc(n)}</a></td><td>${ltTag(id)}</td><td>${p}rb</td></tr>`).join('')}<tr><td>Train shipping, display pots</td><td></td><td>116rb</td></tr><tr><td><b>Total</b></td><td></td><td><b>999rb</b></td></tr></tbody></table><p class="note">The seller's sum checks out: 883rb of plants plus 116rb shipping. Five of the ten are velvet or fussy (the three Anthuriums, gloriosum, Pink Princess): those are your step up in difficulty. ${cf('cv')}</p></div>
<div class="box"><h3>When the box arrives</h3><p><b>1. Unbox the same day.</b> Plants in the dark yellow fast. Bright shade, no sun for a week.</p><p><b>2. Quarantine 2 weeks</b> away from your nine. Check leaf undersides for thrips (tiny dark slivers), mites (pale specks, webbing) and mealybugs (white fluff).</p><p><b>3. Don't repot yet.</b> Water only if the mix is dry. Give them 2 to 4 weeks unless roots are rotting.</p><p><b>4. Velvet ones</b> (crystallinum, clarinervium, Dorayaki, gloriosum): never wipe, water at the soil, airy spot, no water on leaves at night.</p><p><b>5. Gloriosum crawls</b>: it grows sideways along the soil, so give it a long, wide pot, not a pole.</p><p><b>6. Photograph each one</b> on day 1 for the journal: you'll want the before picture.</p></div></div>
<div class="sh">Price list · Seller 5 (Bali nursery) · 1 Dec 2026</div><div class="cols"><div class="box"><figure class="dg" style="margin:0"><img src="/plants/img/s5-list.webp" alt="Seller 5's price list" style="width:100%;max-width:340px;display:block;border:1.5px solid var(--ink)" loading="lazy"><figcaption>Your screenshot, cropped to the price list only.</figcaption></figure></div>
<div class="box"><h3>What it tells you</h3><p>Your plants came from this nursery, except the Syngonium and the large elephant ear, which are from your garden. Prices for plants you own: <a href="#p-pothos">golden pothos</a> 25k, <a href="#p-heartleaf">heartleaf</a> 30k, <a href="#p-njoy">N'Joy</a> ('Sirih enjoy') 15k, <a href="#p-marblequeen">Marble Queen</a> 40k (pot 20) or 25k (pot 12), <a href="#p-maria">Syngonium Maria</a> 30k. These are pot prices, so a cutting is worth much less.</p><p>New names on the list: Syngonium liliput (a mini Syngonium) 45k, Scindapsus Silver Cloud 15k, White Princess 35k, Monstera acuminata 35k, Burle Marx variegated 25k, Hoya 20k, 4 neon pothos 55k, 4 string of hearts 80k, Bilitiae (Philodendron billietiae) 70k. 'SOH' 20k isn't decoded yet. ${cf('ci')}</p></div></div>`;


/* ---------- Lab: annotated cases from Cece's photos ---------- */
const CASES=[
{id:'velvet',t:'Velvet: cuttings rooting in a wine glass',st:['Working','#E6F4E6'],plant:'micans',
 log:[['30 Nov','Scorched leaves removed; bare nodes kept for the node experiment. Leafy cuttings into a wine glass of plain water, nodes under, leaves out.'],['2 Dec','Pale new roots several centimetres long from the nodes, and a bronze new leaf opening (E, J, K). Some older leaves hang limp.']],
 ph:[['lab-micans-r1','E · roots and a new leaf',[[45,64,'g'],[62,41,'b'],[86,62,'y']]],['lab-micans-r2','J · second angle',[]],['lab-micans-r3','K · third angle',[]]],
 key:{g:'New pale roots from the nodes: the cuttings are working.',b:'New leaf, bronze-pink: micans leaves open bronze and darken to velvet green over days.',y:'Limp older leaves: normal while roots are short. Green ones firm up as roots grow; brown parts stay brown.'},
 next:['Keep it in this glass; topping up is fine, change the water every 3 to 7 days.','No feed until roots are about 5 cm, then AB Mix at quarter strength.','Keep leaves out of the water and in bright shade, not sun on the glass (it heats the water).','Bare nodes: photograph the box on the same day as this glass to compare leafy vs leafless.']},
{id:'ivory',t:'Ivory: two branches under watch',st:['Watching','#FFF6D8'],plant:'njoy',
 log:[['30 Nov, 23:18','Whole plant photographed in soil before converting to water (A).'],['30 Nov','Two branches taken off: one with 3 leaves (B, C), one with 2 leaves (D, E). Old nodes have dark spots; the 2-leaf branch has a dark streak along its base and rough dark roots next to smooth tan ones.'],['30 Nov','Soft toothbrush used to remove soil, then a fresh cut.'],['1 Dec','No verdict yet. Leaves mostly stay green and white, some with scorched tips.']],
 ph:[['lab-ivory','A · Ivory before converting',[]],
 ['lab-ivory-leaves','B · 3-leaf branch',[[14,57,'w'],[52,22,'w']]],
 ['lab-ivory-nodes','C · 3-leaf branch, old nodes',[[12,13,'n'],[40,32,'n'],[62,57,'n']]],
 ['lab-ivory-lesion','D · 2-leaf branch, dark streak',[[17,22,'x'],[62,47,'n'],[83,77,'g']]],
 ['lab-ivory-roots','E · 2-leaf branch, root network',[[42,30,'n'],[46,78,'g']]]],
 key:{w:'Brown, crispy leaf edge: dead tissue, stays brown. Causes include sun, drying out, salts or root stress.',n:'Dark spot, scar or rough dark root at an old node: often normal if it stays firm.',x:'Dark streak along the stem base: the one to watch. Squeeze gently: firm is reassuring; soft, sunken, spreading or black inside means trim to clean tissue.',g:'Smooth pale roots and new white tips: healthy, working roots.'},
 next:['Keep each branch in its own glass, away from healthy plants.','Plain clean water only: no B1, no granules, no hormone until it is stable.','Every 2 to 3 days photograph the dark streak (D) from the same angle and press it gently.','Clean scissors between plants. Don\'t scrub the roots again; new pale root tips are the good sign.']},
{id:'ears',t:'Elephant ears: one struggling, a group thriving',st:['Mixed','#F3EEFC'],plant:null,
 log:[['1 Dec, 00:45','One plant from the reservoir: two yellow-green leaves, one small wilted leaf, base no longer very firm (F).'],['1 Dec','The group in a clear glass: lots of pale roots, upright green leaves and 4 new rolled leaves coming (G, H).'],['2 Dec','Group photographed again in a tall glass and in a white pot: upright, leaves open, roots pale (L, M). Still growing well.']],
 ph:[['lab-ear-yellow','F · yellowing plant',[[71,43,'y'],[6,12,'y']]],
 ['lab-ear-water','G · group, new leaves and waterline',[[62,13,'g'],[50,73,'l']]],
 ['lab-ear-group','H · group, overall',[]],['lab-ear-dec2a','L · 2 Dec, in a white pot',[]],['lab-ear-dec2b','M · 2 Dec, roots in a tall glass',[]]],
 key:{y:'Yellowing leaves plus a softening base: possible corm or base rot. Can\'t be confirmed from a photo.',g:'New rolled leaves: active growth, a very good sign.',l:'Waterline: keep the crowns and new shoots above it. Lower the water 1 to 2 cm if needed; roots stay under.'},
 next:['Keep the struggling plant apart and out of standing water around its base.','Remove only clearly mushy tissue; don\'t cut a dark corm that is still firm. A living corm can regrow even after losing its leaves.','Don\'t split the healthy group while it is pushing new leaves. It can take a weak complete feed (AB Mix, quarter strength).','The large one is from your garden. Species not confirmed (Alocasia or Colocasia): a close-up of a leaf and its stalk will settle it.']}];
const PIN={b:'#B5651D',w:'#DB6830',n:'#3E4A80',x:'#9E1B32',g:'#2E6B3A',y:'#C9A000',l:'#2C6E7A'};
const LABHTML=()=>`<div class="sh">Lab: open cases</div><p class="lead">Your close-up photos, annotated. Numbered pins match the notes under each case. These are observations, not diagnoses: what decides is whether a spot stays firm and stops changing.</p>
${CASES.map(c=>{let k=0;const pins=[];return `<div class="blk labcase"><h3>${esc(c.t)} <span class="tg" style="background:${c.st[1]};margin-left:6px">${c.st[0]}</span></h3><div class="in">
<div class="strip">${c.ph.map(([img,cap,ps])=>`<figure><div class="lpw"><img src="/plants/img/${img}.webp" alt="${esc(cap)}" loading="lazy">${ps.map(([x,y,t])=>{k++;pins.push([k,t]);return `<span class="pin" style="left:${x}%;top:${y}%;background:${PIN[t]}">${k}</span>`}).join('')}<span class="pl">Your photo</span></div><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>
<div class="pkey">${Object.keys(c.key).filter(t=>pins.some(p=>p[1]==t)).map(t=>`<p><span class="pns">${pins.filter(p=>p[1]==t).map(([n])=>`<span class="pin s" style="background:${PIN[t]}">${n}</span>`).join('')}</span>${esc(c.key[t])}</p>`).join('')}</div>
<p class="mini"><b>Log</b></p><div class="tl">${c.log.map(([d,t])=>`<div><b>${esc(d)}</b><br>${esc(t)}</div>`).join('')}</div>
<p class="mini"><b>Next</b></p><ul class="nx">${c.next.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${c.plant?`<p><a href="#p-${c.plant}">Plant card →</a></p>`:''}</div></div>`}).join('')}`;
window.calcGran=function(){const d=+document.getElementById('gk-d').value,n=Math.max(1,+document.getElementById('gk-n').value||1),v=Math.max(1,+document.getElementById('gk-v').value||1);
 const mg=4/3*Math.PI*Math.pow(d/20,3)*1.7*1000*n,N=mg*0.16*1000/v;
 const z=N<20?['Light','#D8EFC8','Fine for healthy rooted plants; watch them.']:N<100?['Moderate','#F7F3C6','Enough for established plants. Not for cuttings or anything rotting.']:N<200?['Crop strength','#F9D9C2','Like hydroponic vegetables. Too strong for houseplants in a glass: add water.']:['Too strong','#F6C7D2','Change or dilute this water today.'];
 const p=Math.min(100,Math.log10(Math.max(1,N))/Math.log10(5000)*100);
 document.getElementById('gk-out').innerHTML=`<div class="gkr"><div><small>Granule weight (est.)</small><b>${mg<10?mg.toFixed(1):Math.round(mg)} mg</b></div><div><small>Nitrogen in the water</small><b>${N<10?N.toFixed(1):Math.round(N)} mg/L</b></div><div style="background:${z[1]}"><small>Zone</small><b>${z[0]}</b></div></div><div class="gkbar"><span style="width:${Math.log10(20)/Math.log10(5000)*100}%;background:#D8EFC8"></span><span style="width:${(Math.log10(100)-Math.log10(20))/Math.log10(5000)*100}%;background:#F7F3C6"></span><span style="width:${(Math.log10(200)-Math.log10(100))/Math.log10(5000)*100}%;background:#F9D9C2"></span><span style="flex:1;background:#F6C7D2"></span><i style="left:${p}%"></i></div><p class="mini">${z[2]}</p>`};

/* ---------- tree group facts ---------- */
const GF={
'Cercestis':{t:'A small African genus of climbing aroids. Cercestis mirabilis is the one in the hobby: arrow leaves embossed with silver, from the rainforests of West and Central Africa.',d:'Looks like a Syngonium but comes from another continent and another branch of the aroid family.',r:'Give it something to climb; it grows faster once it attaches.'},
'Plants':{t:'Everything green that makes its own food from light. Your 34 plants sit on two big branches of the flowering plants.'},
'Flowering plants':{t:'Plants that make flowers and seeds in a fruit. Even the ones you never see flower (pothos) belong here.'},
'Monocots':{t:'One seed leaf when they sprout, and leaf veins that mostly run side by side. Aroids, spiderworts and Dracaena.',d:'Mostly grow from one point upward or along a vine; they don\'t branch like trees.'},
'Eudicots':{t:'Two seed leaves and net-like veins. Hoya, Pegagan and purple shamrock: the odd ones out in your list.'},
'Aroids':{t:'The arum family (Araceae). Hood-and-spike flowers, sap with needle crystals (toxic if chewed), aerial roots, and leaves that change shape as the plant grows up.',r:'Shared care: airy chunky mix, water when the top dries, bright indirect light, toxic to pets.'},
'Monstera group':{t:'Climbers that hold on with aerial roots and split or hole their leaves as they mature.'},
'Anthurium group':{t:'Mostly velvet or leathery leaves; many grow on trees or rocks, so their roots need lots of air.',r:'Extra-airy mix (Mix B).'},
'Aroid core':{t:'The biggest branch of aroids: Philodendron, Syngonium, Alocasia, Aglaonema, Homalomena.'},
'Monstera':{t:'Holes and splits come with age and light.',d:'Deliciosa grows huge and leathery; adansonii stays a thin-leaved vine; the variegated Albo is the same species with white sectors.'},
'Epipremnum':{t:'Pothos. Thick, waxy leaves, nearly unkillable, root in water within days.',d:'Golden, Jade, Marble Queen and N\'Joy are all <i>Epipremnum aureum</i>: they differ only in how much white or gold the leaf carries. More white = slower and wants more light. E. pinnatum \'Marble\' is a separate species that splits its leaves young.',r:'Wipe-safe leaves. Water when half dry.'},
'Philodendron':{t:'Huge genus with soft new leaves protected by papery sheaths (cataphylls). Your vining ones all share a heart shape.',d:'Heartleaf, Brasil, Lemon Lime and micans are one species (<i>P. hederaceum</i>): green, striped, chartreuse and velvet. The velvet micans is the delicate one: <b>no wiping, no oil, no night misting</b>. Gloriosum is velvet too and crawls instead of climbing. Pink Princess and Red Anderson have unstable pink.',r:'Matte leaves: wipe gently; velvet ones only brush.'},
'Anthurium':{t:'Grown for leaves here, not flowers. Clarinervium is thick as cardboard; crystallinum is thinner and longer.',d:'Both velvet: dry brush only, never oil.',r:'Very airy mix; hate wet roots.'},
'Syngonium':{t:'Arrow-shaped leaves that turn lobed as the plant matures.',d:'Thin leaves: shower, never wipe hard. Pink Splash and albo lose colour in low light.'},
'Alocasia':{t:'Elephant ears from corms (bulb-like stems). Can drop every leaf and rest.',d:'Spider mite magnets: check undersides weekly.'},
'Aglaonema':{t:'Sri rejeki: Southeast Asian, tough, low-light tolerant, sensitive to cold AC.'},
'Homalomena':{t:'Native to Indonesia; crushed leaves smell of anise.'},
'Spiderworts':{t:'Juicy creepers that root wherever a stem touches soil.',d:'Succulent-ish leaves: let them dry between waterings. Mild skin irritant for pets.'},
'Callisia':{t:'Tiny-leaved turtle vine; pink in sun, green in shade.'},
'Tradescantia':{t:'Inch plants. Snap a piece and it roots.'},
'Asparagus family':{t:'Tough, drought-hardy plants: Dracaena, snake plant, agave, asparagus.'},
'Dracaena':{t:'Strap leaves on canes. Brown tips mean salts or fluoride in the water.'},
'Milkweeds':{t:'Milky sap and star-shaped flowers: Hoya, frangipani, Adenium.'},
'Hoya':{t:'Wax plants: succulent leaves, flowers from spurs you must never cut. Pet safe.'},
'Carrot family':{t:'Umbrella-shaped flower clusters: carrots, celery, coriander and Pegagan.'},
'Centella':{t:'Pegagan: an edible marsh plant. The only one here that wants wet feet.'},
'Wood sorrels':{t:'Oxalidaceae: sour-tasting plants (oxalic acid). Belimbing wuluh is a cousin.',d:'Your purple shamrock grows from rhizomes, folds its leaves at night, prefers 15 to 24°C and rests (drops leaves) in heat or drought.'},
'Oxalis':{t:'Wood sorrels and false shamrocks. Thin leaves: shower, no vinegar, no wiping.'}};
window.GF=GF;
const kidsOf=n=>n.c?n.c.flatMap(k=>typeof k=='string'?[k]:kidsOf(k)):[];
window.showGroup=function(name){const host=document.getElementById('tinfo');if(!host||!window.TREE)return;
 let node=null;const find=n=>{if(typeof n=='string')return;if(n.n==name){node=n;return}(n.c||[]).forEach(find)};find(window.TREE);if(!node)return;
 const ids=kidsOf(node),g=GF[name]||{},mine=ids.filter(id=>(PL.find(p=>p.id==id)||{grp:[]}).grp.includes('mine'));
 host.innerHTML=`<div class="blk gpanel"><h3>${esc(node.n)} <span class="tg" style="margin-left:6px">${ids.length} ${ids.length==1?'plant':'plants'}</span></h3><div class="in"><p class="mini" style="margin-top:0">${esc(node.s||'')}</p>${g.t?`<p>${g.t}</p>`:''}${g.d?`<p><b>How they differ:</b> ${g.d}</p>`:''}${g.r?`<p class="note"><b>Care rule:</b> ${g.r}</p>`:''}${mine.length?`<p class="mini"><b>${mine.length} of these are yours.</b></p>`:''}
<div class="gl">${ids.map(id=>{const p=PL.find(x=>x.id==id);if(!p)return '';const s=SEEN.find(x=>x[0]==id);return `<a class="gi2" href="#p-${id}">${s?`<img src="/plants/img/${s[1]}.webp" alt="">`:''}<span><b>${esc(p.n)}</b>${p.grp.includes('mine')?' <span class="tg g">Yours</span>':''}<br>${ltTag(id)}<br><small>${esc((KNOW[id]||[''])[0])}</small></span></a>`}).join('')}</div></div></div>`;
 host.scrollIntoView({behavior:'smooth',block:'start'})};

/* ---------- mount ---------- */
window.mountLearn=function(){const l=document.getElementById('learn'),m=document.getElementById('mine');if(l&&!l.dataset.m){if(window.mountLearn2)window.mountLearn2(LEARN());else l.innerHTML=LEARN();l.dataset.m=1;l.addEventListener('change',e=>{if(e.target.closest('#qz'))window.matchPlant()});
 l.addEventListener('click',e=>{const j=e.target.closest('[data-j]');if(j){const el=document.getElementById(j.dataset.j);el&&el.scrollIntoView({behavior:'smooth'})}})}
 if(m&&!m.dataset.m){m.innerHTML=MINEHTML()+MINEXTRA()+LABHTML();m.dataset.m=1}
 if(document.getElementById('gk-d')&&!window._gk){window._gk=1;['gk-d','gk-n','gk-v'].forEach(i=>document.getElementById(i).addEventListener('input',window.calcGran));window.calcGran()}
 document.querySelectorAll('#learn .stack,#mine .stack').forEach(t=>{const h=[...t.rows[0].cells].map(c=>c.textContent);[...t.tBodies[0].rows].forEach(r=>[...r.cells].forEach((c,i)=>c.dataset.l=h[i]))})};
})();
