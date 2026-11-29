/* Plants v3 (30 Nov 2026): deep card, Wikipedia-style, for Monstera variegata first (test card). Diagrams drawn here; photos from Pexels (free licence) and Wikimedia Commons. */
(function(){
const INK='#3E4A80',SOFT='#6B76A8',G='#2E6B3A',G2='#79A54D',W='#F6F4E8',CR='#FFFFF4',SAND='#E9B98E',SOIL='#6B4A2E';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const px=(id,w=600)=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const lab=(t,x,y,a='start',c=INK,s=9.5,b=500)=>`<text x="${x}" y="${y}" text-anchor="${a}" font-family="JetBrains Mono,monospace" font-size="${s}" font-weight="${b}" fill="${c}">${t}</text>`;
const tag=t=>`<text x="99%" y="98%" text-anchor="end" font-family="JetBrains Mono" font-size="8" fill="${SOFT}">${t}</text>`;
const fig=(svg,cap)=>`<figure class="dg">${svg}<figcaption>${cap}</figcaption></figure>`;
const sec=(id,ic,title,body,col)=>`<div class="dp" id="d-${id}" style="--t:${col}"><h3>${ic?window.PIC(ic,24):''}<span>${title}</span></h3><div class="in">${body}</div></div>`;
const rule=(ok,t,why)=>`<div class="rl ${ok?'y':'n'}"><b>${ok?'Do':'Don\'t'}</b><span>${t}</span>${why?`<em>${why}</em>`:''}</div>`;
const conf=c=>`<span class="cf ${c}">${c=='cv'?'verified':c=='cr'?'reported':'inferred'}</span>`;

/* a monstera leaf path, reused, scale with transform */
const LEAF="M0 -44C-8 -60 -40 -64 -54 -36C-64 -10 -46 30 0 58C46 30 64 -10 54 -36C40 -64 8 -60 0 -44Z";
const slits=(c='#FFFFF4')=>[[-58,-33,-16,-18],[-61,-2,-16,2],[-44,34,-12,20],[58,-33,16,-18],[61,-2,16,2],[44,34,12,20]].map(([a,b,x,y])=>`<path d="M${a} ${b}L${x} ${y}" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`).join('')+`<ellipse cx="-22" cy="-30" rx="3" ry="6" fill="${c}"/><ellipse cx="22" cy="-30" rx="3" ry="6" fill="${c}"/><ellipse cx="-24" cy="8" rx="3" ry="5" fill="${c}"/><ellipse cx="24" cy="8" rx="3" ry="5" fill="${c}"/>`;
const leafV=(id,pat)=>{let p='';
 if(pat=='half')p=`<rect x="0" y="-70" width="70" height="130" fill="${W}"/>`;
 if(pat=='sector')p=`<path d="M8 -70L70 -70L70 60L4 60Q-6 0 8 -70Z" fill="${W}"/><path d="M-50 -10L-20 -30L-30 10Z" fill="${W}"/>`;
 if(pat=='marble'){let r=7,s='';const R=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<70;i++)s+=`<circle cx="${(R()*100-50).toFixed(1)}" cy="${(R()*110-58).toFixed(1)}" r="${(0.8+R()*2.6).toFixed(1)}" fill="${W}"/>`;p=s}
 if(pat=='splash')p=`<path d="M-40 -40Q-10 -20 -30 10Q-10 0 10 -30Q20 0 40 20L40 -60Z" fill="${W}" opacity=".95"/>`;
 if(pat=='white')p=`<rect x="-70" y="-70" width="140" height="130" fill="${W}"/>`;
 if(pat=='aurea')p=`<path d="M8 -70L70 -70L70 60L4 60Q-6 0 8 -70Z" fill="#EFD86A"/>`;
 if(pat=='mint')p=`<path d="M8 -70L70 -70L70 60L4 60Q-6 0 8 -70Z" fill="#BFE3C4"/>`;
 return `<defs><clipPath id="${id}"><path d="${LEAF}"/></clipPath></defs><g clip-path="url(#${id})"><path d="${LEAF}" fill="${G}"/>${p}<path d="M0 -44L0 54" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/></g><path d="${LEAF}" fill="none" stroke="${INK}" stroke-width="1.3"/>${slits()}`};

/* ---------- diagrams ---------- */
const ANATOMY=`<svg viewBox="0 0 360 330" role="img" aria-label="Labelled drawing of a Monstera on a moss pole"><rect width="360" height="330" fill="${CR}"/>
<path d="M150 300H230L222 250H158Z" fill="${SAND}" stroke="${INK}" stroke-width="1.3"/><path d="M156 256H224" stroke="${SOIL}" stroke-width="6"/>
<rect x="184" y="40" width="14" height="214" fill="#8C9A5A" stroke="${INK}" stroke-width="1.2"/><path d="M186 60h10M186 90h10M186 120h10M186 150h10M186 180h10M186 210h10M186 240h10" stroke="#6E7C40" stroke-width="2"/>
<path d="M190 254C188 220 184 190 186 160C188 130 186 100 190 70" stroke="#4F7A2A" stroke-width="5" fill="none"/>
<g fill="#4F7A2A" stroke="${INK}" stroke-width=".8"><ellipse cx="187" cy="200" rx="5" ry="3"/><ellipse cx="186" cy="150" rx="5" ry="3"/><ellipse cx="188" cy="104" rx="5" ry="3"/></g>
<path d="M187 200C176 214 168 232 166 252" stroke="#B8935A" stroke-width="2.2" fill="none"/><path d="M186 150C200 160 204 170 198 186" stroke="#B8935A" stroke-width="2" fill="none"/>
<path d="M187 200C160 196 130 190 100 170" stroke="#4F7A2A" stroke-width="2.6" fill="none"/>
<g transform="translate(78 150) rotate(-35) scale(.55)">${leafV('an1','')}</g>
<path d="M188 104C214 98 240 92 262 76" stroke="#4F7A2A" stroke-width="2.6" fill="none"/>
<g transform="translate(286 66) rotate(40) scale(.62)">${leafV('an2','sector')}</g>
<path d="M190 70C194 58 196 46 194 36" stroke="#4F7A2A" stroke-width="2.4" fill="none"/><path class="spr" d="M194 36C198 26 204 14 200 4C192 14 190 26 194 36Z" fill="#B9D38A" stroke="${INK}" stroke-width="1"/>
<path d="M190 72C186 62 186 52 190 44" stroke="#C9B07A" stroke-width="3" fill="none" stroke-dasharray="2 2"/>
${[['NEW LEAF (SPEAR)',206,20,'start',194,30],['CATAPHYLL',210,50,'start',190,56],['LEAF BLADE',300,130,'end',286,96],['FENESTRATION',8,100,'start',58,138],['PETIOLE (STALK)',8,212,'start',130,186],['NODE',214,154,'start',188,150],['AERIAL ROOT',210,186,'start',198,178],['MOSS POLE',220,232,'start',198,228],['STEM',122,226,'end',187,222],['ROOTS IN CHUNKY MIX',240,280,'start',224,270]].map(([t,x,y,a,px2,py2])=>`<path d="M${px2} ${py2}L${a=='end'?x+4:x-4} ${y-3}" stroke="${INK}" stroke-width=".8"/>${lab(t,x,y,a)}`).join('')}
${tag('DRAWING')}</svg>`;

const LEAFCYCLE=`<svg viewBox="0 0 360 170" role="img" aria-label="How a new leaf appears over about four weeks"><rect width="360" height="170" fill="${CR}"/>
${[0,1,2,3,4].map(i=>{const x=36+i*72;const st=[
`<path d="M${x} 130V70" stroke="#4F7A2A" stroke-width="4"/><path d="M${x} 70C${x-6} 60 ${x-4} 50 ${x} 44C${x+4} 50 ${x+6} 60 ${x} 70Z" fill="#C9B07A" stroke="${INK}"/>`,
`<path d="M${x} 130V60" stroke="#4F7A2A" stroke-width="4"/><path d="M${x} 60C${x-4} 40 ${x} 26 ${x+4} 20C${x+8} 34 ${x+6} 50 ${x} 60Z" fill="#B9D38A" stroke="${INK}"/><path d="M${x-3} 74C${x-8} 70 ${x-8} 64 ${x-4} 62" stroke="#C9B07A" stroke-width="2" fill="none"/>`,
`<path d="M${x} 130V64" stroke="#4F7A2A" stroke-width="4"/><path d="M${x} 64C${x-16} 54 ${x-18} 30 ${x-4} 18C${x+6} 30 ${x+8} 50 ${x} 64Z" fill="#A8CC78" stroke="${INK}"/>`,
`<path d="M${x} 130V70" stroke="#4F7A2A" stroke-width="4"/><g transform="translate(${x} 48) scale(.36)">${leafV('lc'+i,'sector').replace('#2E6B3A','#8DBE62')}</g>`,
`<path d="M${x} 130V70" stroke="#4F7A2A" stroke-width="4"/><g transform="translate(${x} 46) scale(.4)">${leafV('lc'+i,'sector')}</g>`][i];
return `<g class="st s${i}">`+st+lab(['DAY 0','WEEK 1','WEEK 2','WEEK 3','WEEK 4+'][i],x,148,'middle',INK,8.5,700)+lab(['sheath swells','spear rises','unfurls','soft, pale','hardens, darkens'][i],x,160,'middle',SOFT,8)+'</g>'}).join('')}
${tag('DRAWING')}</svg>`;

const AGES=`<svg viewBox="0 0 360 150" role="img" aria-label="Leaf shape by age"><rect width="360" height="150" fill="${CR}"/>
<g transform="translate(46 70) scale(.28)"><path d="M0 -60C-40 -40 -44 30 0 52C44 30 40 -40 0 -60Z" fill="${G}" stroke="${INK}" stroke-width="3"/></g>
<g transform="translate(130 66) scale(.42)">${leafV('ag1','sector').replace(/<path d="M-?\d+ -?\d+L-?\d+ -?\d+" stroke="#FFFFE2"[^>]*>/g,'').replace(/<ellipse[^>]*>/g,'')}</g>
<g transform="translate(218 64) scale(.52)"><defs><clipPath id="ag2c"><path d="${LEAF}"/></clipPath></defs><path d="${LEAF}" fill="${G}"/>${[[-75,-30,-20,-18],[-78,0,-20,2],[75,-30,20,-18],[78,0,20,2]].map(([a,b,x,y])=>`<path d="M${a} ${b}L${x} ${y}" stroke="#FFFFE2" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="${LEAF}" fill="none" stroke="${INK}" stroke-width="2"/></g>
<g transform="translate(306 62) scale(.62)">${leafV('ag3','sector')}</g>
${[['JUVENILE',46,'heart, no holes'],['YOUNG',130,'first holes'],['TEEN',218,'first splits'],['MATURE',306,'splits + holes']].map(([t,x,s])=>lab(t,x,128,'middle',INK,8.5,700)+lab(s,x,140,'middle',SOFT,8)).join('')}
${tag('DRAWING')}</svg>`;

const LAYERS=`<svg viewBox="0 0 360 200" role="img" aria-label="Three cell layers at the growing tip and how each mix shows on a leaf"><rect width="360" height="200" fill="${CR}"/>
<g transform="translate(90 96)"><path d="M-70 60C-70 -10 -40 -60 0 -70C40 -60 70 -10 70 60Z" fill="#9CC37A" stroke="${INK}" stroke-width="1.3"/><path d="M-56 60C-56 0 -30 -44 0 -52C30 -44 56 0 56 60Z" fill="${W}" stroke="${INK}" stroke-width="1" class="l2p"/><path d="M-40 60C-40 10 -20 -26 0 -32C20 -26 40 10 40 60Z" fill="#4F7A2A" stroke="${INK}" stroke-width="1"/>
${lab('L1 · SKIN',0,-58,'middle',INK,8.5,700)}${lab('L2 · COLOUR',0,-40,'middle',INK,8,700)}${lab('L3 · CORE',0,30,'middle','#fff',8.5,700)}</g>
${lab('GROWING TIP (MERISTEM)',90,186,'middle',SOFT,8.5)}
<path d="M168 96H196" stroke="${INK}" stroke-width="1.2" marker-end="url(#ar)"/><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${INK}"/></marker></defs>
<g transform="translate(272 92) scale(.95)"><g class="lyr">${leafV('ly','sector')}</g></g>
${lab('WHITE = L2 CELLS THAT',272,168,'middle',INK,8.5,700)}${lab('LOST CHLOROPHYLL',272,180,'middle',INK,8.5,700)}
${tag('DRAWING')}</svg>`;

const PATTERNS=[['half','Half moon','One whole side white. The mutated cells took one half of the growing tip, so the line runs down the midrib.','A clean split of the tip into green and white halves.'],
['sector','Sectoral','Big random blocks, like yours. Green and white cells share the tip unevenly; each leaf is a different slice.','Unstable: the mix shifts leaf to leaf.'],
['marble','Marble / speckle','Fine cream flecks all over. In Thai Constellation the change is in every cell (a stable mutation); in Albo marbling it\'s a fine mix of cells.','Thai: stable. Albo marble: can shift.'],
['white','Full white','Every cell lost chlorophyll. Beautiful, but the leaf can\'t feed itself; it browns and dies within weeks. The node above usually fails.','Cut back to the last node with green.'],
['aurea','Aurea (yellow)','Same chimera idea, but the faulty cells still make yellow pigments (carotenoids) without green. Rarer than white.','Unstable like Albo.'],
['mint','Mint','Pale green instead of white: the mutated layer still makes some chlorophyll.','Very rare; unstable.']];
const PATGRID=`<div class="pg">${PATTERNS.map(([k,n,t,s],i)=>`<div><svg viewBox="-60 -66 120 124" width="100%">${leafV('pt'+i,k)}</svg><b>${n}</b><p>${t}</p><small>${s}</small></div>`).join('')}</div>`;

const ROOM=`<svg viewBox="0 0 360 250" role="img" aria-label="Top view of a room: where to put the plant"><rect width="360" height="250" fill="${CR}"/>
<rect x="30" y="30" width="300" height="190" fill="#FFFFF4" stroke="${INK}" stroke-width="2"/>
<rect x="110" y="26" width="140" height="8" fill="#CFEAF0" stroke="${INK}"/>${lab('WINDOW (EAST OR WEST)',180,20,'middle',INK,8.5,700)}
<path d="M110 34L60 200H300L250 34Z" fill="#F7E46A" opacity=".28"/><path d="M130 34L110 110H250L230 34Z" fill="#F7E46A" opacity=".35"/>
${[['A',180,66,'#9E1B32','SUN PATCH','burns the white'],['B',150,120,'#2E6B3A','1 M BACK','best spot'],['C',290,100,'#2E6B3A','BESIDE WINDOW','good'],['D',92,160,'#C98A00','3 M BACK','too dim'],['E',290,164,'#9E1B32','AC VENT','dry, cold']].map(([l,x,y,c,t,s])=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${c}" stroke-width="2.4"/>${lab(l,x,y+3.5,'middle',c,11,700)}${lab(t,x,y+22,'middle',INK,8,700)}${lab(s,x,y+32,'middle',SOFT,7.5)}`).join('')}
<rect x="306" y="214" width="22" height="6" fill="#DDE6F7" stroke="${INK}"/>
${tag('DRAWING · TOP VIEW')}</svg>`;

const POT=`<svg viewBox="0 0 360 290" role="img" aria-label="Cross-section of the right pot set-up"><rect width="360" height="290" fill="${CR}"/>
<path d="M90 70H250L234 250H106Z" fill="${SAND}" stroke="${INK}" stroke-width="1.5"/>
<clipPath id="pc"><path d="M96 80H244L229 244H111Z"/></clipPath>
<g clip-path="url(#pc)"><rect x="90" y="80" width="160" height="170" fill="#7A5634"/>
${(()=>{let s='',r=3;const R=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<120;i++){const x=96+R()*150,y=84+R()*160,t=R();s+=t<.33?`<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(4+R()*6).toFixed(0)}" height="${(3+R()*4).toFixed(0)}" fill="#A9783E" stroke="#5B3A22" stroke-width=".5"/>`:t<.55?`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1.5+R()*2).toFixed(1)}" fill="#E6E6E0" stroke="#9A9A92" stroke-width=".5"/>`:t<.7?`<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="2.5" ry="1" fill="#D8B878"/>`:''}return s})()}
<path d="M150 250C148 200 140 170 146 140M164 250C168 210 178 180 172 140M156 140C150 170 128 190 120 210M168 150C186 170 204 180 214 210" stroke="#F1E6C8" stroke-width="2" fill="none"/></g>
<rect x="160" y="20" width="18" height="200" fill="#8C9A5A" stroke="${INK}" stroke-width="1.2"/><path d="M162 40h14M162 70h14M162 100h14M162 130h14M162 160h14M162 190h14" stroke="#6E7C40" stroke-width="2"/>
<path d="M150 80C152 60 158 40 166 24" stroke="#4F7A2A" stroke-width="4" fill="none"/>
<rect x="160" y="250" width="20" height="4" fill="${CR}" stroke="${INK}"/><path d="M170 254V266" stroke="#5271FF" stroke-width="2" stroke-dasharray="2 2"/>
<path d="M80 266H260" stroke="${INK}" stroke-width="1.5"/><path d="M86 266L92 278H248L254 266" fill="#EFE7D8" stroke="${INK}"/>
${[['MOSS POLE, PUSHED TO THE BOTTOM',186,30,'start',178,40],['CHUNKY MIX',8,104,'start',104,112],['(BARK, PUMICE,',8,116,'start',0,0],['PEAT, KASCING)',8,128,'start',0,0],['ROOTS GRIP',8,196,'start',108,202],['THE CHUNKS',8,208,'start',0,0],['NO GRAVEL',8,236,'start',110,238],['DRAINAGE HOLE',186,262,'start',180,256],['EMPTY SAUCER',262,284,'start',248,276],['2–5 CM WIDER',258,146,'start',236,150],['THAN ROOTS',258,158,'start',0,0]].map(([t,x,y,a,x2,y2])=>(x2?`<path d="M${x2} ${y2}L${a=='end'?x+4:x-4} ${y-3}" stroke="${INK}" stroke-width=".8"/>`:'')+lab(t,x,y,a,INK,8.5,700)).join('')}
${tag('DRAWING · CROSS-SECTION')}</svg>`;

const MEDIA=[['Chunky soil mix','cv','Best everyday choice. Bark or cocochips, pumice, some peat or cocopeat, a handful of kascing. Air pockets let roots breathe.',1],
['Sphagnum moss','cv','Great for rooting cuttings and for a moss pole. As a whole pot it stays wet in the middle: only for experienced waterers.',1],
['LECA / pon (clay balls)','cr','Works as semi-hydro: roots sit in clay balls with a water reservoir at the bottom. Needs hydro nutrient and a few weeks to switch roots. Clean, fewer gnats.',1],
['Water only','cr','Cuttings root and live for months in water, but long-term growth is slow and leaves get smaller. Fine as a phase, not a forever home.',0],
['Gravel layer at the bottom','cv','Don\'t. A gravel layer raises the wet zone higher into the pot instead of draining it ("perched water table"). Use the same airy mix all the way down.',0],
['Garden soil','cv','Don\'t. Packs down, stays wet, suffocates roots. Root rot within weeks.',0]];

const CLIMB=`<svg viewBox="0 0 360 170" role="img" aria-label="Climbing supports compared"><rect width="360" height="170" fill="${CR}"/>
${[['MOSS POLE',60,'#8C9A5A','roots grow in'],['COIR POLE',180,'#B08A5A','good, dries faster'],['PLANK / BARK',300,'#9B7B5A','good, very stable']].map(([t,x,c,s])=>`<rect x="${x-9}" y="16" width="18" height="110" fill="${c}" stroke="${INK}" stroke-width="1.2"/><path d="M${x} 126C${x-2} 100 ${x-4} 80 ${x} 50" stroke="#4F7A2A" stroke-width="4" fill="none"/><path d="M${x} 90C${x+10} 92 ${x+12} 98 ${x+8} 104M${x} 66C${x-10} 68 ${x-12} 74 ${x-8} 80" stroke="#B8935A" stroke-width="2" fill="none"/><path d="M${x-14} 72h28" stroke="#DB6830" stroke-width="2" stroke-dasharray="3 2"/>${lab(t,x,146,'middle',INK,9,700)}${lab(s,x,158,'middle',SOFT,8)}`).join('')}
${lab('TIE (SOFT STRAP)',214,70,'start','#DB6830',8)}
${tag('DRAWING')}</svg>`;

const PROP=`<svg viewBox="0 0 360 200" role="img" aria-label="How to take a cutting"><rect width="360" height="200" fill="${CR}"/>
<path d="M60 180V30" stroke="#4F7A2A" stroke-width="6"/>${[150,100,55].map(y=>`<ellipse cx="60" cy="${y}" rx="8" ry="4" fill="#4F7A2A" stroke="${INK}"/><path d="M60 ${y}C80 ${y-10} 96 ${y-14} 110 ${y-26}" stroke="#4F7A2A" stroke-width="2.4" fill="none"/>`).join('')}
<path d="M40 124H80" stroke="#9E1B32" stroke-width="2" stroke-dasharray="4 3"/>${lab('CUT HERE',84,128,'start','#9E1B32',8.5,700)}${lab('1–2 CM UNDER A NODE',84,140,'start',SOFT,7.5)}
<path d="M66 100C76 108 78 116 74 124" stroke="#B8935A" stroke-width="2" fill="none"/>${lab('AERIAL ROOT = FASTER',84,96,'start',INK,8)}
<g transform="translate(200 0)"><rect x="0" y="80" width="40" height="90" fill="#FFFFF4" stroke="${INK}"/><rect x="1.5" y="104" width="37" height="64" fill="#CFEAF0"/><path d="M20 30V150" stroke="#4F7A2A" stroke-width="4"/><path d="M20 150C12 160 10 166 8 170M20 150C28 160 30 166 32 170" stroke="#B8935A" stroke-width="1.6" fill="none"/>${lab('WATER',20,186,'middle',INK,8,700)}</g>
<g transform="translate(270 0)"><path d="M0 90H40L36 170H4Z" fill="#9CC37A" stroke="${INK}"/><path d="M20 30V140" stroke="#4F7A2A" stroke-width="4"/>${lab('MOSS',20,186,'middle',INK,8,700)}</g>
<g transform="translate(320 0)"><path d="M0 90H34L30 170H4Z" fill="#E8DCCB" stroke="${INK}"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<circle cx="${8+(i%3)*9}" cy="${100+Math.floor(i/3)*22}" r="4.5" fill="#C9875A" stroke="${INK}" stroke-width=".6"/>`).join('')}<path d="M17 30V140" stroke="#4F7A2A" stroke-width="4"/>${lab('LECA',17,186,'middle',INK,8,700)}</g>
${tag('DRAWING')}</svg>`;

const BALI=`<svg viewBox="0 0 360 140" role="img" aria-label="Bali climate in numbers"><rect width="360" height="140" fill="${CR}"/>
${[['24–32°C','air all year','#F7E46A'],['70–85%','humidity','#CFEAF0'],['12 h','daylight','#F3EEFC'],['Nov–Mar','rainy season','#DDE6F7']].map(([a,b,c],i)=>`<rect x="${10+i*87}" y="20" width="80" height="96" fill="${c}" stroke="${INK}" stroke-width="1.2"/>${lab(a,50+i*87,62,'middle',INK,13,700)}${lab(b,50+i*87,82,'middle',SOFT,8)}`).join('')}
${tag('TYPICAL RANGES')}</svg>`;

const PROBLEMS=[['Brown crispy white patches','White tissue can\'t make food or hold water well; it ages first. Normal in moderation. Worse in dry AC air and hot sun.','sector'],
['New leaf all green','Reversion: the green cells took over the growing tip. Cut back to the last node that showed white so a variegated bud takes over.',''],
['New leaf all white','The opposite: that growth point has no green cells left. It usually dies. Cut back to a node with mixed tissue.','white'],
['Small leaves, no splits','Not enough light, or no pole to climb. Move closer to the window and give it a pole.',''],
['Yellow lower leaf','One at a time: old leaf retiring, normal. Several, with wet soil: overwatering. Check the roots.',''],
['Silver streaks, black dots','Thrips. Isolate, shower the leaves, sticky traps, neem weekly for 3 rounds.','']];

/* ---------- the deep card ---------- */
const DEEP={monvar:{
 gallery:[[5084183,'Albo with marbled and sector white, next to a velvet Anthurium'],[26922470,'Aurea: the yellow form, on a moss pole'],[8284916,'Albo plants in bright indirect light'],[30776048,'Variegated leaves in window light'],[38338295,'Variegated Monstera in terracotta pots outdoors'],[34668792,'A big Albo against a rusted metal wall'],[9070073,'Variegated Monstera in a white pot'],[7916562,'Variegated Monstera in a woven basket'],[31798812,'Leaf with water drops after misting'],[4607446,'By a window, among other houseplants']],
 facts:[['Botanical name','Monstera deliciosa \'Albo Variegata\''],['Family','Araceae (aroids)'],['Native range','Southern Mexico to Panama (the species)'],['Type of variegation','Chimera (unstable)'],['Habit','Hemiepiphyte: starts on the ground, climbs trees'],['Indoor height','1.5 to 2.5 m on a pole'],['Leaf size','30 to 60 cm across indoors when mature'],['New leaves a year','About 6 to 10 per growing tip in good light'],['Lifespan of a leaf','Roughly 1 to 3 years; white parts brown first'],['Toxic','Yes, calcium oxalate (mouth, not skin)']],
 rules:[[1,'Give the brightest spot that gets no more than an hour or two of soft direct sun.','White parts make no food, so it needs more light than green Monstera.'],[1,'Give it a moss or coir pole from the start.','Climbing tells it to grow mature, split leaves.'],[1,'Water when the top 4 cm is dry, then water fully.','The roots want air and water in turns.'],[1,'Cut a reverted (all-green) shoot back to the last node with white.','Otherwise green growth wins and the plant goes plain.'],[0,'Don\'t put it in a dark corner to "protect" the white.','Low light makes it revert to green.'],[0,'Don\'t buy a cutting that shows white on the leaf but not at the node/stem.','The next leaf comes from the node, not the leaf.'],[0,'Don\'t use leaf shine or wipe hard.','Pale tissue bruises easily.'],[0,'Don\'t repot into a much bigger pot.','A huge wet zone the roots can\'t reach rots them.']],
 newgrowth:`<p>A Monstera grows from <b>one growing tip</b> per stem, and that tip makes <b>one leaf at a time</b>. Each new leaf grows out of the papery sheath (<b>cataphyll</b>) at the base of the previous leaf's stalk, rises as a rolled-up <b>spear</b>, unfurls over about a week, then spends another 1 to 3 weeks softening into its full colour and stiffness. On a variegated plant the new leaf often opens pale and creamy, and the white areas look brightest in the first weeks.</p><p>"A new leaf every 5 weeks" means a <b>fully opened leaf</b>, counted from one unfurling to the next. Between those you'll see the next spear already swelling in the sheath. A plant with two or three growing tips (stems) makes two or three times as many leaves.</p>`,
 growthnums:[['5 wk','between new leaves in bright light (green Monstera: 2 to 4)'],['6–10','leaves a year per stem'],['3–5 cm','of stem per new leaf'],['×1.2–1.5','each leaf bigger than the last while climbing']],
 why:`<p><b>Why is it white?</b> Every leaf, stem and root grows from a tiny growing tip (the <b>meristem</b>) made of three stacked cell layers. <b>L1</b> becomes the leaf's skin, <b>L2</b> makes most of the green inner tissue, <b>L3</b> fills the core. In an Albo, some L2 cells carry a mutation that stops them making chlorophyll. Wherever those cells end up, the leaf is white. A plant built from two genetically different kinds of cells is called a <b>chimera</b>. ${conf('cv')}</p><p><b>Why is every leaf different?</b> The green and white cells share the growing tip unevenly, and each time the tip divides, the mix shifts. One leaf may get mostly green cells, the next mostly white. That's why no two Albos look alike, and why you can't grow one true from seed: seeds come from the L2 layer of the flower, so a seedling is either all green or all white, never mixed.</p><p><b>Why does it revert?</b> Green cells grow faster because they make food. In low light the green cells win the race and take over the tip, so the plant goes plain green. If the white cells take over instead, you get an all-white shoot that starves. Bright light and cutting back to balanced nodes keep the mix going. ${conf('cv')}</p><p><b>Why is Thai Constellation different?</b> Its cream speckles come from a stable mutation carried in the whole cloned line, mass-produced by tissue culture in Thailand, so it doesn't fully revert. ${conf('cv')}</p>`,
 air:`<p><b>Indoors in Bali</b> is close to its rainforest home: warm, humid, steady light all year. That's why Monstera grows much faster here than in Europe. The risks are different: <b>AC rooms</b> (dry and cold air crisp the white), <b>closed rooms</b> in rainy season (fungus spots on wet leaves), and <b>ants</b> farming mealybugs.</p><p><b>Outdoors in Bali</b> it can live year-round, but a variegated one needs <b>50 to 70% shade cloth</b> (paranet) or a deep roof overhang: bare midday sun bleaches and burns the white within days. Keep it out of the drip line where rain floods the pot, out of strong wind (leaves tear), and watch for snails. A green Monstera tolerates much more sun outside than an Albo.</p>`,
 prop:`<p><b>How:</b> cut 1 to 2 cm below a node with at least one leaf and ideally an aerial root. Pick a node with green and white mixed in the stem. Root it in water, sphagnum moss or LECA. Roots show in 1 to 3 weeks; move to the chunky mix when they're 3 to 5 cm long.</p><p><b>How often:</b> take one cutting per stem at a time, and only once the stem has <b>at least 3 nodes left</b> below the cut. The stump then wakes a dormant bud and makes a new shoot in 1 to 3 months. In practice that's one cut per stem every 3 to 6 months in Bali; more often weakens the mother plant. Collectors also sell <b>wet sticks</b>: a leafless node that will sprout, cheaper but slower and riskier.</p>`,
 sources:[['Wikimedia Commons','Species and cultivar photos'],['Pexels','Interior photos (free licence)'],['UF/IFAS Plant Propagation','Chimera types'],['Grower guides (Foliage Factory, Planta, Rare Plant Fairy)','Variegation stability, Thai Constellation']]
}};


const HOLES=`<svg viewBox="-70 -72 140 140" width="150" role="img" aria-label="A leaf growing its holes"><defs><clipPath id="nh"><path d="${LEAF}"/></clipPath></defs><path d="${LEAF}" fill="${G}"/><path d="M0 -58L0 50" stroke="#fff" stroke-opacity=".4" stroke-width="1.4"/><g class="hl">${slits()}</g><path d="${LEAF}" fill="none" stroke="${INK}" stroke-width="1.3"/></svg>`;
const NAMES={monvar:{parts:[['Monstera','mon-STAIR-a','Latin <i>monstrum</i>: a marvel, something abnormal. Early botanists were struck by leaves full of holes, which no "normal" leaf had.','cr'],['deliciosa','deh-lih-see-OH-sa','Latin for delicious: the ripe fruit is edible and tastes like pineapple and banana.','cv'],['\'Albo Variegata\'','AL-bo vair-ee-eh-GAH-ta','A cultivar name, in quotes. <i>Albo</i> from Latin <i>albus</i>, white. <i>Variegata</i>, variegated: patched with another colour.','cv']],
 story:[['1849','Danish botanist Frederik Liebmann publishes the name <i>Monstera deliciosa</i> from plants collected in Mexico.','cv'],['Earlier names','It was also called <i>Philodendron anatomicum</i>, "the anatomical philodendron": its leaves looked like an anatomy drawing of a skeleton hand. And <i>Monstera borsigiana</i>, now counted as the same species.','cv'],['Indonesia','Janda bolong: "the widow with holes". The name took over the 2020 plant boom.','cr'],['English','Swiss cheese plant (the holes), fruit salad plant (the fruit), split-leaf philodendron (an old mix-up: it is not a Philodendron).','cv']],
 how:'Read it like a person: <b>Monstera</b> is the family name you share with your cousins (the genus), <b>deliciosa</b> is your own first name (the species), <b>\'Albo Variegata\'</b> is a nickname given to one special line of you by people (the cultivar).'}};
const nameSec=id=>{const N=NAMES[id];if(!N)return '';return `<div class="dp nm" id="d-name" style="--t:#F3EEFC"><h3>${window.PIC('fam',24)}<span>The name, decoded</span></h3><div class="in"><div class="nmrow"><div class="nmp">${N.parts.map(([w,s,m,c])=>`<div class="np"><b>${w}</b><small>${s}</small><p>${m} ${conf(c)}</p></div>`).join('')}</div><figure class="dg nmh">${HOLES}<figcaption>Monstera, "the marvel": holes open as the leaf matures.</figcaption></figure></div><p class="mini">${N.how}</p><div class="tl2">${N.story.map(([a,b,c])=>`<div><b>${a}</b><p>${b} ${conf(c)}</p></div>`).join('')}</div></div></div>`};

const FAQ={monvar:[
['Indoor or outdoor?','Both in Bali. Indoors by a bright window is easiest. Outdoors only under 50 to 70% shade cloth or a deep roof overhang: bare sun burns the white.','light'],
['Best conditions?','24 to 30°C, 60%+ humidity, 10,000 to 20,000 lux at the leaves, chunky airy mix, a moss pole. Bali gives you the first two for free.','light'],
['How flexible is it?','Temperature and humidity: very flexible in Bali. Light: not flexible, too dim reverts it, too bright burns it. Water: medium, forgives a late watering, not soggy soil.','diff'],
['Will it flower indoors?','Rarely. Outdoors in the tropics a mature plant makes cream spathes and a fruit that takes about a year to ripen.','grow'],
['Can it live in water?','Cuttings can, for months. Long-term it grows smaller in water; move it to a chunky mix or LECA once rooted.','water'],
['How big will it get?','1.5 to 2.5 m on a pole indoors, leaves 30 to 60 cm across. Much bigger outdoors.','grow'],
['Does it need a pole?','It doesn\'t need one to live, but without one leaves stay smaller and it sprawls sideways.','grow'],
['Is it safe for pets?','No. Chewing causes burning, drooling and swelling (calcium oxalate). Touching it is fine.','pet'],
['How long does it live?','Decades. A plant can be cut and restarted forever, so a well-kept line effectively never dies.','grow'],
['Can I make it whiter?','No feed or trick adds white. Bright light keeps the mix going, and cutting back to the whitest balanced node steers the next shoot.','fam']]};
const faqSec=id=>FAQ[id]?`<div class="dp" id="d-faq" style="--t:#FFFFF4"><h3>${window.PIC('diff',24)}<span>Questions growers ask</span></h3><div class="in"><div class="faq">${FAQ[id].map(([q,a,k])=>`<details><summary>${window.PIC(k,18)}<span>${q}</span></summary><p>${a}</p></details>`).join('')}</div></div></div>`:'';
window.hasDeep=id=>!!DEEP[id];
window.renderDeep=function(id){
 const d=DEEP[id],p=PL.find(x=>x.id==id),n=CN[id],S=SEEN.filter(s=>s[0]==id),SE=window.SELLERS,L='ABCDEFGH';
 const toc=[['name','Name'],['look','Look'],['faq','Questions'],['know','Rules'],['body','Body'],['grow','Growth'],['genes','Why white'],['light','Light & room'],['bali','Bali air'],['soil','Soil & pot'],['climb','Climbing'],['water','Water'],['prop','Multiply'],['probs','Problems'],['vars','Varieties'],['buy','Your finds']];
 return `<div class="toc">${toc.map(([k,t])=>`<a href="#" data-j="d-${k}">${t}</a>`).join('')}</div>
<h2>${esc(p.n)}</h2><p style="margin:0"><i>${esc(p.s)}</i></p><p class="note" style="margin-top:2px">Also called: ${esc(p.aka)}</p>
${nameSec(id)}
<div class="dp" id="d-look" style="--t:#FFFFF4"><div class="hero"><img src="${px(d.gallery[0][0],900)}" alt="${esc(d.gallery[0][1])}"><span class="pl">Pexels · free licence</span></div>
<div class="mas">${d.gallery.slice(1).map(([pid,c])=>`<figure class="rp" data-full="${px(pid,1400)}"><div class="pw"><img src="${px(pid)}" alt="${esc(c)}" loading="lazy"><span class="pl">Photo</span></div><figcaption>${esc(c)}<span class="crd">Pexels</span></figcaption></figure>`).join('')}
${S.map((s,i)=>`<figure class="rp" data-full="/plant/img/${s[1]}.webp"><div class="pw"><img src="/plant/img/${s[1]}.webp" alt="Your screenshot ${L[i]}" loading="lazy"><span class="pl">Yours ${L[i]}</span></div><figcaption>${esc(SE[s[2]][0])} · ${esc(s[4])}<span class="crd">your screenshot</span></figcaption></figure>`).join('')}</div>
<table class="fb">${d.facts.map(([a,b])=>`<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div>
${faqSec(id)}
${sec('know','diff','Rules',`<div class="know" style="margin-top:0"><h3>Know right away</h3><ul>${(KNOW[id]||[]).map(k=>`<li>${esc(k)}</li>`).join('')}</ul></div><div class="rls">${d.rules.map(r=>rule(...r)).join('')}</div>`,'#FFFFF4')}
${sec('body','fam','The plant, part by part',fig(ANATOMY,'Every part you\'ll hear growers talk about. The <b>node</b> is the one that matters most: leaves, roots and new shoots all start there.'),'#E8EEFF')}
${sec('grow','grow','How it grows',`${d.newgrowth}${fig(LEAFCYCLE,'One new leaf, start to finish. The next spear is usually already forming before this one hardens.')}<div class="nums">${d.growthnums.map(([a,b])=>`<div><b>${a}</b><small>${b}</small></div>`).join('')}</div><p>Leaves change shape as the plant ages. Young plants make plain hearts; holes and splits only come once the stem is thick and climbing in good light. A plant that lies flat in a dim corner can stay "teenage" for years.</p>${fig(AGES,'Leaf shape by age. Your 650 to 850rb plants are in the teen to mature stage.')}<p class="mini">Numbers are typical grower reports for bright, warm conditions ${conf('cr')}.</p>`,'#F3EEFC')}
${sec('genes','fam','Why it\'s white: the genetics',`${d.why}${fig(LAYERS,'The growing tip has three layers. In an Albo, part of L2 has lost the ability to make chlorophyll.')}<h4>Every pattern, and why</h4>${PATGRID}`,'#E8EEFF')}
${sec('light','light','Light, and where in the room',`<p>"Bright indirect" means the plant sees a lot of sky but the sun's rays don't land on the leaves for long. In a Bali home that usually means within about a metre of a window, or under a skylight, or on a covered terrace. A soft hour of morning sun is fine; hot midday sun on white tissue burns it.</p>${fig(ROOM,'Top view. <b>B</b> and <b>C</b> are ideal. <b>A</b> is a sun patch (burns the white), <b>D</b> is too dim (new leaves come out greener), <b>E</b> is an AC vent.')}<div class="lx3"><div style="--c:#F7E46A"><b>Too much</b><small>bleached, crispy white, brown edges on the sun side</small></div><div style="--c:#B9D38A"><b>Right</b><small>clear white, firm leaves, a new leaf every ~5 weeks</small></div><div style="--c:#D8DEE8"><b>Too little</b><small>long gaps between leaves, small leaves, white fading to green</small></div></div><p class="mini">About ${n.lx[0].toLocaleString('en')} to ${n.lx[1].toLocaleString('en')} lux at the leaves. A free lux meter app on your phone checks it.</p>`,'#F7F3C6')}
${sec('bali','light','Bali air: inside vs outside',`${fig(BALI,'Why it grows fast here: warm, humid, 12-hour days all year.')}${d.air}`,'#E3F3F6')}
${sec('soil','soil','Soil, pot and what it can grow in',`${fig(POT,'The set-up that works: an airy chunky mix all the way down, a pole pushed to the bottom, a drainage hole, an empty saucer.')}<div class="med">${MEDIA.map(([t,c,s,ok])=>`<div class="${ok?'y':'n'}"><b>${ok?'✓':'✕'} ${t}</b><p>${s}</p></div>`).join('')}</div><p class="mini">The four mixes for your whole collection are under <a href="#c-soil">Care · Soil</a>.</p>`,'#F3E7D6')}
${sec('climb','grow','Can it climb? Yes, and it wants to',`<p>Monstera is a <b>climber</b>. In the wild it creeps toward the darkest trunk nearby, then grabs it with aerial roots and climbs toward the light. Indoors, a pole is what tells it to grow big split leaves. Without one it sprawls sideways and the leaves stay smaller.</p>${fig(CLIMB,'Three supports. Tie the stem loosely at each node and tuck the aerial roots into the pole; keep a moss pole damp so the roots grow in.')}`,'#EEF5E6')}
${sec('water','water','Water','<div id="d-waterslot"></div>','#E3F3F6')}
${sec('prop','mult','Multiply it',`${d.prop}${fig(PROP,'Cut below a node, then root in water, moss or LECA.')}`,'#EEF5E6')}
${sec('probs','pet','Problems, and what they mean',`<div class="pb">${PROBLEMS.map(([t,s,pat],i)=>`<div><svg viewBox="-60 -66 120 124" width="64">${leafV('pb'+i,pat||'')}</svg><span><b>${t}</b><p>${s}</p></span></div>`).join('')}</div>`,'#FFEEEE')}
<div id="d-vars"></div>
<div id="d-buy"></div>
<p class="note">Sources: ${d.sources.map(([a,b])=>`${a} (${b})`).join(' · ')}. Confidence marks follow the key on the Plants tab.</p>`};
})();
