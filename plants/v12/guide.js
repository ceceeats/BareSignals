/* Plant guide v1 (2 Dec 2026): the Bare Signals Guide, for plants. Pick a plant, switch its life stage
   (cutting, young, climbing), tap numbered parts for anatomy, tap lettered scissors for the cut options,
   then read the routes timeline and how big it gets. Pothos and Monstera are the full template; the rest show their family. */
(function(){
const P=window.PZ;const {leaf,stem,node,roots,glass,pot,lbl}=P;const f1=P.f1;
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const PARTS={
node:['Node','The bump where a leaf joins the stem. Holds the sleeping buds: every new root and shoot starts here. No node, no new plant.'],
aerial:['Aerial root','A root that grows in the air from a node. Some are short anchor roots that grip bark; others are long feeder roots that reach down for water. Guided into water or soil, it does not just switch: new branches grow adapted to the new place, while the old part may keep working or slowly fade.'],
cata:['Cataphyll','The papery sheath wrapped around a new leaf. It protects the spear, then dries brown and falls off. Normal, not disease.'],
grv:['New leaf, no cataphyll','Pothos has no cataphyll. Each new leaf pushes out of the grooved stalk (petiole) of the leaf before it. A brown papery sheath means you are looking at a philodendron.'],
shth:['Leaf sheath','The winged base of the leaf stalk wraps the next leaf like a sleeve, then dries and falls off. Monstera has this sheath, not a philodendron-style cataphyll.'],
pet:['Petiole','The leaf stalk. It bends the leaf toward light. A petiole alone never grows a new plant.'],
inter:['Internode','The bare stem between two nodes. Long internodes = reaching for light. It never makes roots.'],
tip:['Growing tip','Where new leaves come from. Cut it off and a bud lower down wakes up: the plant branches.'],
leaf:['Leaf blade','The solar panel. White and yellow parts make less food, so variegated plants grow slower.']};
const G={
pothos:{n:'Golden pothos',s:'Epipremnum aureum',k:'heart',v:'gold',fam:'Vining aroids',ready:1,
 size:[['Indoors','vines 3 m and more'],['Wild','climbs trees to about 15 m, leaves up to about 90 cm'],['Speed','about 30 cm of vine a month when warm and bright']],
 cuts:[['A','Tip cutting','Top 2 to 3 nodes with their leaves. Looks like a plant fastest.'],['B','One-node chop','Cut the vine into pieces of one node and one leaf. Most plants per vine: this is how growers do it.'],['C','Layer it','Pin a node into a second pot while still attached. Cut free once rooted.']],
 routes:[['Water',[[2,'roots'],[4,'1st leaf'],[8,'pot']]],['Damp moss',[[2,'roots'],[5,'1st leaf'],[8,'pot']]],['Soil',[[3,'roots'],[5,'1st leaf']]],['Layering',[[2,'roots'],[4,'cut free']]]],
 res:['Growers cut pothos into 2.5 to 4 cm one-node pieces; buds break in 2 to 3 weeks, roots in 3 to 4. Wild vines reach about 15 m.','UF/IFAS EP151','https://edis.ifas.ufl.edu/publication/EP151']},
monstera:{n:'Monstera deliciosa',s:'Monstera deliciosa',k:'split',v:'plain',fam:'Vining aroids',ready:1,holes:1,big:1,
 size:[['Indoors','2 to 3 m on a pole'],['Wild','vines past 15 m'],['Speed','about 8 cm of stem a month; each leaf bigger, more holes']],
 cuts:[['A','Top cutting','Growing tip, 1 to 2 leaves and an aerial root. The fastest full plant.'],['B','Stem chunk','A leafless piece of stem with a node. Slow, but it sprouts.'],['C','Air layer first','Wrap damp moss around a node with an aerial root. Cut once roots fill the moss.'],['D','The stump','Leave the base in the pot: a node below the cut sprouts again.']],
 routes:[['Water',[[3,'roots'],[8,'1st leaf'],[10,'pot']]],['Moss (stem chunk)',[[4,'roots'],[10,'1st leaf']]],['Air layer',[[5,'roots'],[6,'cut free']]],['Stump',[[4,'new shoot']]]],
 res:['Only a piece with a node grows; a leaf or stalk alone rots. Cut 7 to 12 cm below a node with as many aerial roots as possible.','UMN Extension · UConn','https://extension.umn.edu/houseplants/propagating-monstera-deliciosa']}};
const LIST=[
['Vining aroids',['pothos','monstera',['heartleaf','Heartleaf philodendron'],['micans','Micans'],['syngo','Syngonium'],['satin','Satin pothos'],['cercestis','Cercestis']]],
['Clumping aroids',[['alocasia','Alocasia'],['anthurium','Anthurium'],['aglaonema','Aglaonema'],['homalomena','Homalomena']]],
['Hoya',[['hoya','Hoya carnosa'],['kerrii','Hoya kerrii']]],
['Spiderworts',[['kribo','Callisia Kribo'],['tradescantia','Tradescantia']]],
['Dracaena',[['dracaena','Dracaena']]],
['Wood sorrels',[['oxalis','Purple shamrock']]],
['Herbs',[['pegagan','Pegagan']]]];
let cur='pothos',stage='grown',sel=null;
const HS=(x,y,n,key,kind)=>`<g class="hs${sel==key?' on':''}" data-${kind}="${key}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="9.5" fill="${kind=='c'?'#E0574F':'#3E4A80'}" opacity=".92"><animate attributeName="r" values="9;10.5;9" dur="2.6s" repeatCount="indefinite"/></circle><text x="${x}" y="${y+3.6}" font-size="10" font-weight="700" fill="#fff" text-anchor="middle" font-family="ui-sans-serif,system-ui,sans-serif">${n}</text></g>`;
function fig(){const g=G[cur],k=g.k,v=g.v,t=P.STY[P.S];let b='';
 if(stage=='cutting'){const gl=glass(130,170,100,150,110,{});b+=gl.back;b+=roots(180,286,{n:6,len:40,grow:1});b+=stem([[180,290],[180,200]],7);b+=node(180,284,{nub:false});b+=leaf({x:180,y:200,rot:8,k,v,s:g.big?.85:.95,pet:20,holes:0});b+=gl.front;
  b+=HS(204,284,1,'node','p');b+=HS(150,200,7,'leaf','p');b+=lbl(180,345,'one node + one leaf',{a:'middle',b:1})}
 else if(stage=='young'){b+=pot(120,300,120,70);const pts=[[170,292],[150,250],[170,215],[205,240],[236,284],[262,320],[280,350]];b+=stem(pts,6);
  [[150,250,-40],[170,215,-6],[205,240,30],[236,284,60],[262,320,80]].forEach(([x,y,r],i)=>{b+=leaf({x,y,rot:r,k:g.big&&i>1?'heart':k,v,s:g.big?.55:.52,pet:18,seed:'y'+i,holes:0});b+=node(x,y,{nubDir:i%2?1:-1})});
  b+=HS(178,252,1,'node','p');b+=HS(248,302,5,'inter','p');b+=HS(122,212,7,'leaf','p');b+=lbl(180,392,'young: small leaves, trails',{a:'middle',b:1})}
 else{/* grown, climbing a pole */b+=pot(110,330,140,64);b+=`<rect x="172" y="70" width="16" height="262" rx="5" fill="#B49A72"/><path d="M172 80h16M172 120h16M172 160h16M172 200h16M172 240h16M172 280h16" stroke="#8C7350" stroke-width="1"/>`;
  const ns=[[178,318],[186,272],[176,226],[186,180],[176,134],[184,96]];b+=stem(ns.concat([[180,70]]),g.big?9:6);
  ns.forEach(([x,y],i)=>{const left=i%2==0,last=i==ns.length-1;if(!last)b+=leaf({x,y,rot:left?-55:55,k,v,s:(g.big?.75:.6)*(0.8+i*.08),pet:g.big?60:30,seed:'g'+i,holes:g.holes&&i>0});
   b+=node(x,y,{nub:!g.big,nubDir:left?1:-1});if(g.big)b+=`<path d="M${x} ${y+3}C${x+(left?14:-14)} ${y+30} ${x+(left?8:-8)} ${y+60} ${x+(left?18:-18)} ${y+90}" stroke="${t.out?t.ink:'#5C4524'}" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M${x} ${y+3}C${x+(left?14:-14)} ${y+30} ${x+(left?8:-8)} ${y+60} ${x+(left?18:-18)} ${y+90}" stroke="#B5946A" stroke-width="3" fill="none" stroke-linecap="round"/>`});
  /* cataphyll + spear at the top */
  b+=`<path d="M180 70C176 52 180 36 186 26C190 40 188 56 184 70Z" fill="#9BCB70" stroke="${t.out?t.ink:'#5A8A3A'}" stroke-width="${t.out?t.lw:.8}"/>${g.s=='Epipremnum aureum'?`<path d="M182 72C176 62 176 50 178 42" stroke="#7FB45A" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="2 2"/>`:`<path d="M182 72C172 60 174 44 178 36" stroke="#C8A86A" stroke-width="4" fill="none" stroke-linecap="round"/>`}`;
  b+=HS(204,180,1,'node','p');b+=HS(160,246,2,'aerial','p');b+=HS(206,46,3,g.s=='Epipremnum aureum'?'grv':/Monstera/.test(g.s)?'shth':'cata','p');b+=HS(150,160,4,'pet','p');b+=HS(202,250,5,'inter','p');b+=HS(166,30,6,'tip','p');b+=HS(92,120,7,'leaf','p');
  /* cut options */
  const C=g.cuts.map(c=>c[0]);const cp={A:[214,116],B:[214,206],C:[146,296],D:[214,330]};C.forEach(c=>{const [x,y]=cp[c];b+=`<path d="M${x-26} ${y}h18" stroke="#E0574F" stroke-width="1.6" stroke-dasharray="3 2"/>`;b+=HS(x,y,c,c,'c')});
  b+=lbl(180,408,'tap a number or a letter',{a:'middle',size:8})}
 return P.svg(360,420,b,null,g.n+' diagram').replace('class="pz"','class="pz gfig"')}
function info(){const g=G[cur];if(sel&&PARTS[sel])return`<div class="ginfo"><b>${PARTS[sel][0]}</b><p>${PARTS[sel][1]}</p></div>`;
 const c=g.cuts.find(x=>x[0]==sel);if(c)return`<div class="ginfo cut"><b>${c[0]} · ${c[1]}</b><p>${c[2]}</p></div>`;
 return`<div class="ginfo"><b>${g.n}</b><p>Tap a blue number for the part, a red letter for a cut.</p></div>`}
function routes(){const g=G[cur],W=12;return`<div class="groutes"><p class="gh">Routes · weeks after the cut</p><div class="gax">${Array.from({length:W+1},(_,i)=>`<span style="left:${i/W*100}%">${i%2?'':i}</span>`).join('')}</div>${g.routes.map(([n,ms])=>{const end=Math.max(...ms.map(m=>m[0]));return`<div class="grt"><span class="grn">${n}</span><div class="grb"><i style="width:${end/W*100}%"></i>${ms.map(([w,l])=>`<em style="left:${w/W*100}%"><u></u><s>${l}</s></em>`).join('')}</div></div>`}).join('')}</div>`}
function size(){const g=G[cur];return`<div class="gsize">${g.size.map(([a,b])=>`<p><span>${a}</span>${esc(b)}</p>`).join('')}<p class="res"><span>Research</span> ${esc(g.res[0])} <a href="${g.res[2]}" target="_blank" rel="noopener">${esc(g.res[1])}</a></p></div>`}
function famNote(id,name,famName){const F=(window.L2&&window.L2.FAMS)||[];const fm={ 'Vining aroids':'vine','Clumping aroids':'clump','Hoya':'hoya','Spiderworts':'spider','Dracaena':'dracaena','Wood sorrels':'oxalis','Herbs':'runner'}[famName];const f=F.find(x=>x[0]==fm);
 return`<div class="ginfo"><b>${esc(name)}</b><p>Full guide coming. Family: <b>${esc(famName)}</b>.</p>${f?f[4].map(([a,b])=>`<p class="fr"><span>${a}</span>${esc(b)}</p>`).join(''):''}</div>`}
function chips(){return LIST.map(([fam,items])=>`<div class="gfam"><p class="gft">${fam}</p>${items.map(it=>{const id=typeof it=='string'?it:it[0],nm=typeof it=='string'?G[it].n:it[1],ready=G[id]&&G[id].ready;return`<button class="gch${ready?' rd':''}${cur==id?' on':''}" data-gp="${id}" data-gf="${esc(fam)}" data-gn="${esc(nm)}">${esc(nm)}${ready?'':' <small>soon</small>'}</button>`}).join('')}</div>`).join('')}
function body(extra){const g=G[cur];return`<div class="gwrap"><div class="gleft"><div class="gtop"><p class="gname"><b>${g.n}</b> <i>${g.s}</i></p><div class="gstage">${[['cutting','Cutting'],['young','Young'],['grown','Grown']].map(([s,n])=>`<button data-gs="${s}" class="${stage==s?'on':''}">${n}</button>`).join('')}</div></div>${fig()}<div class="gpanel">${extra||info()}</div></div><div class="gright">${routes()}${size()}<p class="gh">Plants</p>${chips()}</div></div>`}
window.mountGuide=function(el){if(!el)return;const draw=x=>{el.innerHTML=body(x)};draw();
 el.addEventListener('click',e=>{const h=e.target.closest('[data-p],[data-c]');if(h){sel=h.dataset.p||h.dataset.c;draw();return}
  const s=e.target.closest('[data-gs]');if(s){stage=s.dataset.gs;sel=null;draw();return}
  const c=e.target.closest('[data-gp]');if(c){const id=c.dataset.gp;if(G[id]){cur=id;sel=null;draw()}else draw(famNote(id,c.dataset.gn,c.dataset.gf))}});
 el._redraw=()=>draw()};
window.PG={G,PARTS};
})();
