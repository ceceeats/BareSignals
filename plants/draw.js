/* Plants drawing kit v1 (2 Dec 2026). One set of plant parts drawn three ways:
   A Botanical plate (ink line + wash + hatching), B Soft (rounded outline, gradient, highlight),
   C Realistic (no outline, light and shadow, gloss). Leaves sway, roots grow, water shimmers (SMIL, works on iPhone). */
(function(){
const STY={
A:{nm:'Botanical',ink:'#3B3A2E',lw:.9,paper:'#FBF7EA',out:1,hatch:1,wash:1},
B:{nm:'Soft',ink:'#3E4A80',lw:1.7,paper:'#FFFDF0',out:1,hl:1,grad:1},
C:{nm:'Realistic',ink:'none',lw:0,paper:'#F6F7F1',out:0,real:1,grad:1}};
let S='B';try{S=localStorage.getItem('plantStyle')||'B'}catch(e){}
if(!STY[S])S='B';
let U=0;const uid=p=>(p||'k')+(++U);
const R=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const f1=n=>Math.round(n*10)/10;
/* palettes per leaf variant: [light, mid, dark] */
const PAL={plain:['#8FC46A','#4E8F45','#2C5E2E'],gold:['#8FC46A','#4E8F45','#2C5E2E'],marble:['#8FC46A','#4E8F45','#2C5E2E'],njoy:['#8FC46A','#4E8F45','#2C5E2E'],
lime:['#E2F27A','#B8D84A','#7FA331'],velvet:['#6E7A3E','#3F4A26','#232B14'],bronze:['#D98A5A','#A65A3A','#6B3424'],
dark:['#5F7F52','#2F4D33','#18301E'],pink:['#8FC46A','#3B5A3A','#1E3320'],silver:['#7FA06A','#3F6A3E','#22422A'],purple:['#B07AC8','#6E3A8E','#40205A'],
yellow:['#E9D86A','#C9B23A','#8C7A1E'],red:['#E08A7A','#B0473C','#6E2420']};
/* leaf shapes, base at 0,0 pointing up (-y), length ~100 */
const SHP={
heart:{d:'M0 0C-7 7-33 8-44-11C-55-36-33-74 0-100C33-74 55-36 44-11C33 8 7 7 0 0Z',w:44,L:100},
round:{d:'M0 0C-12 5-48 3-50-30C-52-68-22-92 0-94C22-92 52-68 50-30C48 3 12 5 0 0Z',w:48,L:94},
arrow:{d:'M0 0L-24 9C-38 12-44 2-36-8C-30-40-14-76 0-100C14-76 30-40 36-8C44 2 38 12 24 9Z',w:34,L:100},
oval:{d:'M0 0C-24-6-28-62 0-84C28-62 24-6 0 0Z',w:24,L:84},
lance:{d:'M0 0C-15-18-17-72 0-112C17-72 15-18 0 0Z',w:15,L:112},
strap:{d:'M0 0C-8-20-8-110 0-130C8-110 8-20 0 0Z',w:7,L:130},
split:{d:'M0 0C-10 6-46 6-52-26C-58-62-28-96 0-104C28-96 58-62 52-26C46 6 10 6 0 0Z',w:52,L:104},
tri:{d:'M0 0C-14-10-36-30-40-46C-42-56-30-60-20-54C-12-50-6-40 0 0Z',w:40,L:60}};
const leafPath=k=>(SHP[k]||SHP.heart).d;
/* defs collected per svg */
let DEFS=[];const def=s=>{DEFS.push(s)};
const st=()=>STY[S];
function fillFor(p,id){const t=st();
 if(t.real){def(`<radialGradient id="${id}" cx=".38" cy=".45" r=".75"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset="1" stop-color="${p[2]}"/></radialGradient>`);return`url(#${id})`}
 if(t.grad){def(`<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>`);return`url(#${id})`}
 return p[1]}
/* LEAF */
function leaf(o){const t=st(),k=o.k||'heart',sh=SHP[k]||SHP.heart,d=sh.d,v=o.v||'plain',p=PAL[o.young&&v!=='lime'?(o.young===true?'bronze':o.young):v]||PAL.plain;
 const id=uid('l'),cid=uid('c'),r=R((o.seed||'')+k+v+(o.x|0)+(o.y|0));let s='';
 def(`<clipPath id="${cid}"><path d="${d}"/></clipPath>`);
 s+=`<path d="${d}" fill="${fillFor(p,id)}"/>`;
 let inner='';
 if(t.wash)inner+=`<path d="${d}" fill="${p[0]}" opacity=".35" transform="translate(-3 2) scale(.93)"/>`;
 /* variegation */
 if(v==='gold'){for(let i=0;i<7;i++){const y=-(15+r()*72),side=r()<.5?-1:1;inner+=`<path d="M0 ${f1(y)}C${f1(side*12)} ${f1(y-6)} ${f1(side*24)} ${f1(y-4-r()*8)} ${f1(side*(30+r()*12))} ${f1(y+6-r()*10)}" stroke="#EFD86A" stroke-width="${f1(1.2+r()*2.6)}" fill="none" stroke-linecap="round" opacity=".8"/>`}}
 if(v==='marble'){for(let i=0;i<34;i++)inner+=`<ellipse cx="${f1((r()-.5)*86)}" cy="${f1(-8-r()*86)}" rx="${f1(2+r()*6)}" ry="${f1(1.5+r()*4)}" fill="#F7F5E8" transform="rotate(${f1(r()*180)})" opacity=".95"/>`}
 if(v==='njoy'){inner+=`<path d="M-50 -20L-4 -40L-2 -100L-50 -100Z" fill="#F7F5E8"/><path d="M8 -6L50 -18L50 -46L14 -34Z" fill="#F7F5E8"/>`}
 if(v==='pink'){inner+=`<path d="M4 4L60 -10L60 -70L10 -60Z" fill="#F29BB8"/>`}
 if(v==='velvet'){for(let i=0;i<60;i++)inner+=`<circle cx="${f1((r()-.5)*90)}" cy="${f1(-r()*95)}" r=".7" fill="#C9B07A" opacity=".35"/>`}
 /* veins */
 const L=sh.L,W=sh.w,vc=v==='silver'?'#F4F6EE':(t.real?'#CFE8A8':t.wash?'#2F4A2B':'#EAF6D8'),vw=v==='silver'?2.2:(t.out&&!t.hl?.6:.9),vo=v==='silver'?1:(t.real?.55:t.wash?.55:.8);
 let vn=`<path d="M0 -2L0 ${-L*.94}" stroke="${vc}" stroke-width="${vw*1.4}" fill="none" opacity="${vo}"/>`;
 if(k!=='strap'&&k!=='tri')[.18,.32,.46,.6,.74].forEach((f,i)=>{const y=-L*f,w=W*(1-f*.55)*.95;vn+=`<path d="M0 ${f1(y)}Q${f1(-w*.45)} ${f1(y-8)} ${f1(-w)} ${f1(y-20-i*2)}M0 ${f1(y)}Q${f1(w*.45)} ${f1(y-8)} ${f1(w)} ${f1(y-20-i*2)}" stroke="${vc}" stroke-width="${vw}" fill="none" opacity="${vo}"/>`});
 if(o.noVein)vn='';
 /* hatching (A) */
 if(t.hatch){let h='';for(let i=-60;i<70;i+=4)h+=`M${i} 10L${i+40} -110`;inner+=`<path d="${h}" stroke="${t.ink}" stroke-width=".35" opacity=".35" transform="translate(${W*.2} 0)" clip-path="url(#${cid})"/>`}
 /* highlight / gloss */
 if(t.hl)inner+=`<ellipse cx="${f1(-W*.38)}" cy="${f1(-L*.62)}" rx="${f1(W*.16)}" ry="${f1(L*.12)}" fill="#fff" opacity=".45" transform="rotate(20 ${f1(-W*.38)} ${f1(-L*.62)})"/>`;
 if(t.real&&v!=='velvet')inner+=`<ellipse cx="${f1(-W*.3)}" cy="${f1(-L*.58)}" rx="${f1(W*.25)}" ry="${f1(L*.2)}" fill="#fff" opacity=".18" filter="url(#blur)"/>`;
 s+=`<g clip-path="url(#${cid})">${inner}${vn}</g>`;
 if(t.out)s+=`<path d="${d}" fill="none" stroke="${t.ink}" stroke-width="${t.lw}" stroke-linejoin="round"/>`;
 if(o.holes){const pc=t.paper;[[-1,-30],[-1,-52],[-1,-72],[1,-34],[1,-56],[1,-76]].forEach(([sd,y],i)=>{s+=`<path d="M${sd*W*1.05} ${y-6}L${f1(sd*W*.42)} ${y}" stroke="${pc}" stroke-width="4.5" stroke-linecap="round"/>`;if(i%3!=2)s+=`<ellipse cx="${f1(sd*W*.25)}" cy="${y+10}" rx="2.6" ry="5" fill="${pc}" transform="rotate(${sd*25} ${f1(sd*W*.25)} ${y+10})"/>`})}
 else s+=`<path d="${d}" fill="none" stroke="${p[2]}" stroke-width=".6" opacity=".7"/>`;
 const sw=o.sway===false?'':`<animateTransform attributeName="transform" type="rotate" values="0;${f1(2+r()*2)};0;${f1(-1.5-r()*2)};0" dur="${f1(4+r()*2.5)}s" begin="-${f1(r()*4)}s" repeatCount="indefinite" additive="sum"/>`;
 const pe=o.pet?`<path d="M0 0Q${f1(o.pet*.15)} ${f1(-o.pet*.5)} 0 ${-o.pet}" stroke="${t.out?t.ink:'#2F5A2A'}" stroke-width="${t.out?5+t.lw:5}" fill="none" stroke-linecap="round"/><path d="M0 0Q${f1(o.pet*.15)} ${f1(-o.pet*.5)} 0 ${-o.pet}" stroke="${o.pc||'#6FA84E'}" stroke-width="4" fill="none" stroke-linecap="round"/>`:'';
 return `<g transform="translate(${f1(o.x)} ${f1(o.y)}) rotate(${f1(o.rot||0)}) scale(${o.s||1})"><g>${sw}${pe}<g transform="translate(0 ${-(o.pet||0)})">${s}</g></g></g>`}
/* smooth path through points */
function sp(pts){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;d+=`C${f1(p1[0]+(p2[0]-p0[0])/6)} ${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)} ${f1(p2[1]-(p3[1]-p1[1])/6)} ${p2[0]} ${p2[1]}`}return d}
function stem(pts,w,col){const t=st(),c=col||'#5E9A48',d=sp(pts);w=w||5;let s='';
 if(t.out)s+=`<path d="${d}" stroke="${t.ink}" stroke-width="${w+t.lw*2}" fill="none" stroke-linecap="round"/>`;
 else s+=`<path d="${d}" stroke="#2F5A2A" stroke-width="${w+1}" fill="none" stroke-linecap="round"/>`;
 s+=`<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 if(t.real||t.hl)s+=`<path d="${d}" stroke="#fff" stroke-width="${f1(w*.25)}" fill="none" opacity=".35" transform="translate(-${f1(w*.2)} -${f1(w*.2)})"/>`;
 if(t.hatch)s+=`<path d="${d}" stroke="${t.ink}" stroke-width=".4" fill="none" stroke-dasharray="1 2" transform="translate(${f1(w*.25)} ${f1(w*.2)})" opacity=".6"/>`;
 return s}
function node(x,y,o){o=o||{};const t=st();let s=`<ellipse cx="${x}" cy="${y}" rx="${o.rx||5}" ry="${o.ry||3.6}" fill="${o.c||'#9B8A4E'}" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw}"`:''} transform="rotate(${o.rot||0} ${x} ${y})"/>`;
 if(o.nub!==false){const a=o.nubDir||1;s+=`<path d="M${x} ${y+2}q${3*a} 5 ${2*a} 10" stroke="${t.out?t.ink:'#5C4524'}" stroke-width="${t.out?4.6:4}" fill="none" stroke-linecap="round"/><path d="M${x} ${y+2}q${3*a} 5 ${2*a} 10" stroke="#B5946A" stroke-width="3" fill="none" stroke-linecap="round"/>`}
 if(o.glow)s+=`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="#F2A93B" stroke-width="1.6" stroke-dasharray="3 2"><animate attributeName="r" values="9;12;9" dur="2.4s" repeatCount="indefinite"/></circle>`;
 return s}
function roots(x,y,o){o=o||{};const t=st(),r=R('r'+x+y+(o.seed||'')),n=o.n||5,len=o.len||40,c=o.c||'#F3E9CF',ink=o.ink||(t.out?t.ink:'#B9A37A');let s='';
 for(let i=0;i<n;i++){const a=(o.spread||70)*(i/(n-1||1)-.5)+(o.dir||0),l=len*(.6+r()*.5);const pts=[[x,y]];let cx=x,cy=y;for(let j=1;j<=4;j++){const ang=(a+(r()-.5)*24)*Math.PI/180;cx+=Math.sin(ang)*l/4;cy+=Math.cos(ang)*l/4;pts.push([f1(cx),f1(cy)])}
  const d=sp(pts),an=o.grow?`<animate attributeName="stroke-dashoffset" values="1;0;0;1" keyTimes="0;.55;.9;1" dur="${o.dur||6}s" begin="-${f1(r()*1.5)}s" repeatCount="indefinite"/>`:'';
  const da=o.grow?' pathLength="1" stroke-dasharray="1" stroke-dashoffset="0"':'';
  s+=`<path d="${d}"${da} stroke="${ink}" stroke-width="${(o.w||2)+(t.out?t.lw*1.6:1.3)}" fill="none" stroke-linecap="round">${an}</path>`;
  s+=`<path d="${d}"${da} stroke="${o.dark&&i%2?'#6B4E2E':c}" stroke-width="${o.w||2}" fill="none" stroke-linecap="round">${an}</path>`;
  if(o.lat!==false)for(let b=0;b<2;b++){const p=pts[2+b];const bx=p[0]+(r()-.5)*14,by=p[1]+4+r()*6;s+=`<path d="M${p[0]} ${p[1]}Q${f1((p[0]+bx)/2+3)} ${f1((p[1]+by)/2)} ${f1(bx)} ${f1(by)}" stroke="${c}" stroke-width="1" fill="none" opacity=".9"/>`}
  if(o.hairs){const p=pts[3],q=pts[4];for(let h=0;h<10;h++){const u=h/10,hx=p[0]+(q[0]-p[0])*u,hy=p[1]+(q[1]-p[1])*u;s+=`<path d="M${f1(hx)} ${f1(hy)}l${f1((r()-.5)*7)} ${f1(1+r()*2)}" stroke="${c}" stroke-width=".6"/>`}}}
 return s}
function glass(x,y,w,h,lvl,o){o=o||{};const t=st(),id=uid('g'),wl=y+h-lvl;def(`<clipPath id="${id}"><path d="M${x} ${y}V${y+h-8}Q${x} ${y+h} ${x+8} ${y+h}H${x+w-8}Q${x+w} ${y+h} ${x+w} ${y+h-8}V${y}Z"/></clipPath>`);
 const back=`<path d="M${x} ${y}V${y+h-8}Q${x} ${y+h} ${x+8} ${y+h}H${x+w-8}Q${x+w} ${y+h} ${x+w} ${y+h-8}V${y}Z" fill="#EEF6F7" opacity=".7"/><rect x="${x}" y="${wl}" width="${w}" height="${lvl}" fill="${o.cloudy?'#C9D3B0':'#BFE2EC'}" opacity="${t.real?.55:.6}" clip-path="url(#${id})"/>`;
 let front=`<path d="M${x} ${y}V${y+h-8}Q${x} ${y+h} ${x+8} ${y+h}H${x+w-8}Q${x+w} ${y+h} ${x+w} ${y+h-8}V${y}" fill="none" stroke="${t.out?t.ink:'#9DB8BF'}" stroke-width="${t.out?t.lw:1.2}"/><ellipse cx="${x+w/2}" cy="${y}" rx="${w/2}" ry="2.5" fill="none" stroke="${t.out?t.ink:'#9DB8BF'}" stroke-width="${t.out?t.lw*.8:1}"/>`;
 front+=`<path d="M${x} ${wl}H${x+w}" stroke="#7FB6C6" stroke-width="1.2" stroke-dasharray="${o.dash?'3 2':'0'}"><animate attributeName="opacity" values=".5;1;.5" dur="3s" repeatCount="indefinite"/></path>`;
 front+=`<rect x="${x+4}" y="${y+6}" width="3" height="${h-18}" rx="1.5" fill="#fff" opacity=".7"/>`;
 if(o.bubbles!==false){const r=R(id);for(let i=0;i<3;i++){const bx=f1(x+10+r()*(w-20));front+=`<circle cx="${bx}" r="${f1(1+r())}" fill="none" stroke="#fff" stroke-width=".8"><animate attributeName="cy" values="${y+h-6};${wl+3}" dur="${f1(3+r()*3)}s" begin="-${f1(r()*3)}s" repeatCount="indefinite"/></circle>`}}
 return{back,front}}
function pot(x,y,w,h,o){o=o||{};const t=st(),c=o.c||'#D2885A';let s=`<path d="M${x} ${y}L${x+w*.08} ${y+h}H${x+w*.92}L${x+w} ${y}Z" fill="${c}" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw}"`:''}/>`;
 s+=`<rect x="${x-3}" y="${y-8}" width="${w+6}" height="10" rx="2" fill="${c}" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw}"`:''}/><ellipse cx="${x+w/2}" cy="${y-7}" rx="${w/2}" ry="3.5" fill="${o.soil||'#5A3E2A'}"/>`;
 if(t.real)s+=`<path d="M${x+w*.6} ${y}L${x+w*.68} ${y+h}H${x+w*.92}L${x+w} ${y}Z" fill="#000" opacity=".12"/>`;
 if(t.hatch){let hh='';for(let i=0;i<w*.4;i+=3)hh+=`M${f1(x+w*.62+i)} ${y+2}l2 ${h-4}`;s+=`<path d="${hh}" stroke="${t.ink}" stroke-width=".35" opacity=".5"/>`}
 return s}
function scissors(x,y,rot,o){o=o||{};const t=st(),ink=t.out?t.ink:'#3A3F4A';return`<g transform="translate(${x} ${y}) rotate(${rot||0})"><g><path d="M0 0L34 -3" stroke="#B9C2CC" stroke-width="3.4" stroke-linecap="round"/><circle cx="-8" cy="-6" r="6" fill="none" stroke="#E0574F" stroke-width="3"/></g><g>${o.anim===false?'':'<animateTransform attributeName="transform" type="rotate" values="0;-14;0;0" dur="2.4s" repeatCount="indefinite"/>'}<path d="M0 0L34 3" stroke="#D4DBE2" stroke-width="3.4" stroke-linecap="round"/><circle cx="-8" cy="6" r="6" fill="none" stroke="#E0574F" stroke-width="3"/></g><circle r="1.6" fill="${ink}"/></g>`}
function cut(x,y,len,rot){return`<g transform="translate(${x} ${y}) rotate(${rot||0})"><path d="M0 ${-len/2}V${len/2}" stroke="#E0574F" stroke-width="1.8" stroke-dasharray="3 2"><animate attributeName="stroke-dashoffset" values="0;10" dur="1s" repeatCount="indefinite"/></path></g>`}
function lbl(x,y,t,o){o=o||{};const s=st(),c=o.c||(s.out?s.ink:'#2F3A2F');let l='';if(o.to)l=`<path d="M${o.to[0]} ${o.to[1]}L${x} ${y+(o.dy||-3)}" stroke="${c}" stroke-width=".7" opacity=".8"/><circle cx="${o.to[0]}" cy="${o.to[1]}" r="1.6" fill="${c}"/>`;
 return l+`<text x="${x}" y="${y}" font-size="${o.size||9}" font-weight="${o.b?700:500}" fill="${c}" text-anchor="${o.a||'start'}" font-family="ui-sans-serif,system-ui,-apple-system,sans-serif" paint-order="stroke" stroke="${s.paper}" stroke-width="3">${t}</text>`}
function badge(x,y,ok){return`<g transform="translate(${x} ${y})"><circle r="9" fill="${ok?'#3F8A4A':'#D8463C'}"/><path d="${ok?'M-4 0l3 3 5-6':'M-3.5 -3.5l7 7M3.5 -3.5l-7 7'}" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`}
function arrow(x1,y1,x2,y2,c){c=c||'#E0574F';const a=Math.atan2(y2-y1,x2-x1);return`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="1.6"/><path d="M${x2} ${y2}l${f1(-7*Math.cos(a-.4))} ${f1(-7*Math.sin(a-.4))}M${x2} ${y2}l${f1(-7*Math.cos(a+.4))} ${f1(-7*Math.sin(a+.4))}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`}
function zoom(cx,cy,r,fx,fy,inner){const t=st(),id=uid('z');def(`<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath>`);return`<path d="M${fx} ${fy}L${cx-r*.7} ${cy+r*.7}" stroke="${t.out?t.ink:'#556'}" stroke-width=".8" stroke-dasharray="2 2"/><circle cx="${fx}" cy="${fy}" r="5" fill="none" stroke="${t.out?t.ink:'#556'}" stroke-width=".8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFDF5"/><g clip-path="url(#${id})">${inner}</g><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${t.out?t.ink:'#556'}" stroke-width="${t.out?1.4:1.2}"/>`}
function ruler(x,y,len,cm){let s=`<rect x="${x}" y="${y}" width="${len}" height="8" fill="#F7E7A6" stroke="#8C7A3E" stroke-width=".6"/>`;for(let i=0;i<=cm;i++){const xx=f1(x+len*i/cm);s+=`<path d="M${xx} ${y}v${i%5?3:5}" stroke="#5C4E22" stroke-width=".6"/>`}return s}
function drop(x,y,c){return`<path d="M${x} ${y-7}C${x+5} ${y-1} ${x+5} ${y+4} ${x} ${y+4}C${x-5} ${y+4} ${x-5} ${y-1} ${x} ${y-7}Z" fill="${c||'#7FC4DC'}" ${st().out?`stroke="${st().ink}" stroke-width="${st().lw*.8}"`:''}/>`}
function bottle(x,y,c,lab){const t=st();return`<g transform="translate(${x} ${y})"><rect x="-9" y="-30" width="18" height="34" rx="4" fill="${c||'#E9F1F5'}" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw}"`:''}/><rect x="-4" y="-38" width="8" height="8" rx="1.5" fill="#E0574F"/>${lab?`<rect x="-8" y="-20" width="16" height="12" fill="#fff" opacity=".85"/><text x="0" y="-11" font-size="5.5" text-anchor="middle" font-weight="700" fill="#333" font-family="ui-sans-serif,system-ui,sans-serif">${lab}</text>`:''}</g>`}
function sun(x,y){return`<g transform="translate(${x} ${y})"><circle r="9" fill="#F6C945"/><g stroke="#F6C945" stroke-width="2" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="24s" repeatCount="indefinite"/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M0 -13V-17" transform="rotate(${a})"/>`).join('')}</g></g>`}
function corm(x,y,o){o=o||{};const t=st();return`<ellipse cx="${x}" cy="${y}" rx="${o.rx||16}" ry="${o.ry||12}" fill="${o.soft?'#A88A5A':'#C9A56A'}" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw}"`:''}/>${o.soft?`<ellipse cx="${x+5}" cy="${y+3}" rx="7" ry="5" fill="#5A3E1E" opacity=".75"/>`:''}<path d="M${x-10} ${y-4}q10 -4 20 0M${x-11} ${y+3}q11 -3 22 0" stroke="#8C6A3A" stroke-width=".7" fill="none"/>`}
function hoyaUmbel(x,y,o){o=o||{};let s='';const n=o.n||9;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,px=f1(x+Math.cos(a)*11),py=f1(y+Math.sin(a)*7-4);s+=`<path d="M${x} ${y+8}L${px} ${py}" stroke="#8C6A5A" stroke-width=".7"/><g transform="translate(${px} ${py})">${[0,72,144,216,288].map(r=>`<path d="M0 0L-2 -5L0 -6L2 -5Z" fill="#F7E3EA" stroke="#C9879C" stroke-width=".4" transform="rotate(${r})"/>`).join('')}<circle r="1.3" fill="#B0475C"/></g>`}return s}
function cane(x,y,h,o){o=o||{};const t=st();let s=`<rect x="${x-6}" y="${y}" width="12" height="${h}" rx="3" fill="#B59A6E" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw}"`:''}/>`;for(let i=8;i<h;i+=12)s+=`<path d="M${x-6} ${y+i}h12" stroke="#7A6440" stroke-width=".9"/>`;return s}
function rhizome(x,y){const t=st();let s='';[[0,0],[12,4],[-12,5],[4,10]].forEach(([dx,dy],i)=>s+=`<path d="M${x+dx} ${y+dy}c4 -6 8 -6 9 0c1 6 -4 9 -9 6z" fill="#E8C9C8" ${t.out?`stroke="${t.ink}" stroke-width="${t.lw*.8}"`:''}/>`);return s}
function shamrock(x,y,s,o){o=o||{};const t=st();let g='';[0,120,240].forEach(a=>g+=leaf({x:0,y:0,rot:a,k:'tri',v:'purple',s:1,sway:false,noVein:true}));return`<g transform="translate(${x} ${y}) scale(${s||1})">${o.folded?'<g transform="scale(.6 1)">':'<g>'}<animateTransform attributeName="transform" type="scale" values="1 1;.92 1;1 1" dur="5s" repeatCount="indefinite"/>${g}</g></g>`}
/* frame */
function svg(w,h,body,lab,alt){const t=st();const d=DEFS.join('');DEFS=[];
 return`<svg viewBox="0 0 ${w} ${h}" class="pz" role="img" aria-label="${alt||''}"><defs><filter id="blur"><feGaussianBlur stdDeviation="3"/></filter><filter id="shd" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="1.5" dy="3" stdDeviation="2.5" flood-opacity=".22"/></filter>${d}</defs><rect width="${w}" height="${h}" fill="${t.paper}"/>${t.hatch?`<rect x="3" y="3" width="${w-6}" height="${h-6}" fill="none" stroke="${t.ink}" stroke-width=".5" opacity=".5"/>`:''}<g ${t.real?'filter="url(#shd)"':''}>${body}</g><text x="${w-6}" y="${h-6}" text-anchor="end" font-size="7" letter-spacing=".8" fill="${t.out?t.ink:'#556'}" opacity=".75" font-family="ui-monospace,monospace">${lab||('DRAWING · '+S)}</text></svg>`}
/* a standard pothos-style vine segment with nodes; returns {s, nodes} */
function vine(pts,o){o=o||{};let s=stem(pts,o.w||5,o.c);return s}
window.PZ={STY,get S(){return S},set S(v){S=v;try{localStorage.setItem('plantStyle',v)}catch(e){}},leaf,stem,node,roots,glass,pot,scissors,cut,lbl,badge,arrow,zoom,ruler,drop,bottle,sun,corm,hoyaUmbel,cane,rhizome,shamrock,svg,sp,R,f1,PAL,SHP};
})();
