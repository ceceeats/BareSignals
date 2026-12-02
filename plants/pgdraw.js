/* Plants v11 botanical leaf engine (2 Dec 2026). Leaf outlines drawn from botanical descriptions, not one generic heart:
   ovate-cordate pothos, deep-cordate philodendron with drip tip, pinnatifid Monstera with oblong perforations and geniculum,
   enclosed-hole adansonii, sagittate scalloped Alocasia, trisect Syngonium, reniform crenate Centella, obtriangular Oxalis.
   Ink line + wash + hatching (Botanical plate). Returns SVG strings plus named anchor points for the ID pins. */
(function(){
const INK='#3B3A2E',PAPER='#FFFFE2';
const f1=n=>Math.round(n*10)/10;
const R=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
/* right half outline, [x, up] from the petiole attachment (0,0) to the tip; length about 100 */
const SH={
ovcord:[[0,0],[5,-5],[18,-8],[32,0],[40,16],[41,36],[36,58],[26,78],[14,92],[5,100],[0,106]],
cord:[[0,0],[4,-8],[14,-16],[28,-14],[37,-2],[39,18],[34,42],[24,64],[13,82],[5,96],[1.5,106],[0,112]],
cordB:[[0,0],[2,-9],[14,-21],[34,-20],[48,-6],[51,16],[46,42],[32,66],[14,84],[4,92],[0,95]],
cordL:[[0,0],[5,-12],[18,-20],[32,-14],[38,4],[37,30],[30,58],[18,82],[7,98],[0,106]],
glor:[[0,0],[6,-12],[24,-18],[40,-8],[46,14],[43,40],[32,64],[18,84],[6,98],[0,104]],
ppp:[[0,0],[4,-6],[14,-10],[24,-4],[29,12],[30,36],[25,62],[16,84],[7,98],[0,106]],
round:[[0,0],[6,-10],[24,-16],[42,-8],[50,12],[49,38],[40,60],[24,74],[8,80],[0,82]],
hast:[[0,0],[4,-4],[14,-14],[22,-16],[24,-8],[20,6],[20,30],[17,58],[11,82],[4,98],[0,106]],
homa:[[0,0],[5,-8],[16,-18],[26,-16],[32,-2],[33,22],[28,50],[18,76],[7,94],[0,102]],
sag:[[0,0],[6,-10],[16,-28],[22,-40],[28,-36],[32,-18],[34,2],[32,26],[25,52],[15,76],[6,94],[0,104]],
syng:[[0,0],[5,-4],[16,-20],[22,-30],[25,-24],[21,-8],[19,10],[17,34],[12,62],[6,86],[0,102]],
cerc:[[0,0],[6,-4],[20,-16],[28,-22],[29,-14],[20,0],[18,22],[15,50],[9,78],[0,100]],
lance:[[0,0],[7,6],[13,22],[16,44],[14,68],[9,88],[4,100],[0,108]],
lanceE:[[0,0],[8,4],[16,18],[19,40],[17,64],[11,86],[4,100],[0,106]],
ellip:[[0,0],[8,4],[15,16],[18,34],[16,54],[10,70],[3,80],[0,82]],
obcord:[[0,0],[8,8],[22,30],[30,52],[30,70],[20,80],[8,78],[0,70]],
ovS:[[0,0],[9,4],[15,16],[15,30],[10,44],[4,54],[0,58]],
lanceT:[[0,0],[8,4],[13,16],[14,34],[11,54],[6,70],[0,80]],
lin:[[0,0],[3,6],[5,30],[5,90],[3,120],[0,132]],
reni:[[0,0],[3,-6],[14,-12],[30,-8],[42,6],[46,22],[42,38],[32,50],[16,56],[0,58]],
mon:[[0,0],[6,-10],[24,-16],[42,-6],[50,14],[50,38],[42,62],[28,82],[12,96],[0,102]],
adan:[[0,0],[8,2],[22,12],[30,30],[30,52],[24,74],[14,90],[5,100],[0,104]],
adanN:[[0,0],[6,2],[15,14],[19,34],[19,58],[15,80],[8,96],[0,106]],
obtri:[[0,0],[5,8],[14,22],[21,32],[18,35],[10,33],[4,30],[0,27]]
};
/* Catmull-Rom sampling */
function cr(pts,closed,n){n=n||8;const out=[],L=pts.length;const g=i=>closed?pts[(i+L)%L]:pts[Math.max(0,Math.min(L-1,i))];
 const segs=closed?L:L-1;for(let i=0;i<segs;i++){const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2);for(let j=0;j<n;j++){const t=j/n,t2=t*t,t3=t2*t;
  out.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),.5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}
 if(!closed)out.push(pts[L-1]);return out}
/* full outline (local x,up), asym shrinks the left half */
function outline(o){const h=SH[o.sh]||SH.ovcord,a=o.asym||0;
 const right=cr(h,false,10),left=right.slice(0,-1).reverse().map(([x,u])=>[-x*(1-a),u+(a?a*6*(u<20?1:0):0)]);
 let pts=right.concat(left.slice(1,-1));
 if(o.scal||o.cren){const A=o.scal||o.cren,N=o.scal?7:16,res=[];const n=pts.length;
  for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],r=pts[(i-1+n)%n];const tx=q[0]-r[0],ty=q[1]-r[1],l=Math.hypot(tx,ty)||1;const nx=ty/l,ny=-tx/l;
   const s=i/n,w=Math.abs(Math.sin(s*Math.PI*N*2));const on=Math.abs(p[0])>3;const d=on?A*(o.scal?(w-.6):(w-.5)):0;
   /* outward normal: flip if pointing inward */
   const sg=(p[0]*nx+(p[1]-40)*ny)>0?1:-1;res.push([p[0]+sg*nx*d,p[1]+sg*ny*d])}pts=res}
 return pts}
/* half-width at height u on the right side */
function hwAt(sh,u){const h=cr(SH[sh]||SH.ovcord,false,10);let best=0;for(let i=0;i<h.length-1;i++){const [x1,u1]=h[i],[x2,u2]=h[i+1];if((u1-u)*(u2-u)<=0&&u1!=u2){const x=x1+(x2-x1)*(u-u1)/(u2-u1);if(x>best)best=x}}return best}
function maxU(sh){const h=SH[sh]||SH.ovcord;return h[h.length-1][1]}
function minU(sh){return Math.min(...(SH[sh]||SH.ovcord).map(p=>p[1]))}
/* transform builder: attach point X,Y on screen, scale k, rotation deg (0 = tip up) */
function TF(X,Y,k,rot){const r=(rot||0)*Math.PI/180,c=Math.cos(r),s=Math.sin(r);return(x,u)=>{const vx=x*k,vy=-u*k;return[f1(X+vx*c-vy*s),f1(Y+vx*s+vy*c)]}}
const P=(T,pts)=>pts.map(([x,u],i)=>{const [a,b]=T(x,u);return(i?'L':'M')+a+' '+b}).join('')+'Z';
const PL=(T,pts)=>pts.map(([x,u],i)=>{const [a,b]=T(x,u);return(i?'L':'M')+a+' '+b}).join('');
let U=0;
/* colours */
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=f<0?0:255,p=Math.abs(f);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
/* ONE BLADE. o: {sh,X,Y,k,rot,col,pat,pc,holes,split,veins,vc,rim,velvet,scal,cren,asym,seed,hatch}
   returns {s:svg, a:anchors} */
function blade(o){const T=TF(o.X,o.Y,o.k,o.rot),id='pb'+(++U),sh=o.sh,L=maxU(sh),Wd=Math.max(...(SH[sh]||SH.ovcord).map(p=>p[0])),r=R((o.seed||'s')+sh);
 const pts=outline(o),d=P(T,pts),col=o.col||'#4E8F45',lt=shade(col,.35),dk=shade(col,-.35);
 let defs=`<clipPath id="${id}"><path d="${d}"/></clipPath>`,inn='',top='',A={};
 const ink=`stroke="${INK}" vector-effect="non-scaling-stroke"`;
 inn+=`<path d="${d}" fill="${col}"/>`;
 /* wash: lighter body offset to upper left, darker toward the right edge */
 inn+=`<path d="${P(TF(o.X-o.k*3,o.Y-o.k*1,o.k*.9,o.rot),pts)}" fill="${lt}" opacity=".38"/>`;
 /* pattern */
 const pc=o.pc,pat=o.pat;
 if(pat=='streak'){for(let i=0;i<9;i++){const u=8+r()*L*.85,sd=r()<.5?-1:1,w=hwAt(sh,u)*(.5+r()*.5);const a=T(sd*2,u),b=T(sd*w*.5,u+6+r()*6),c=T(sd*w,u+3+r()*10);inn+=`<path d="M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}" stroke="${pc}" stroke-width="${f1((1+r()*2.6)*o.k*.5)}" fill="none" stroke-linecap="round" opacity=".9"/>`}}
 if(pat=='stripe'){const sp=[];for(let u=0;u<=L*.92;u+=L/12){sp.push([Math.min(hwAt(sh,u),Wd)*.28*(1-u/L*.6),u])}const band=sp.concat(sp.slice().reverse().map(([x,u])=>[-x,u]));inn+=`<path d="${P(T,band)}" fill="${pc}" opacity=".95"/>`}
 if(pat=='edge'){if(sh=='lin')inn+=`<path d="${d}" fill="none" stroke="#F1EBC8" stroke-width="${f1(Wd*o.k*1.3)}"/>`;inn+=`<path d="${d}" fill="none" stroke="${pc}" stroke-width="${f1(Wd*o.k*(sh=='lin'?.7:.32))}"/>`}
 if(pat=='moon'){const q=[[0,minU(sh)-4],[Wd+6,minU(sh)-4],[Wd+6,L+4],[0,L+4]];inn+=`<path d="${P(T,q)}" fill="${pc}"/>`}
 if(pat=='sector'){for(let i=0;i<3;i++){const u0=5+r()*L*.7,u1=u0+8+r()*22,sd=r()<.5?-1:1,q=[[sd*1,u0],[sd*(Wd+6),u0+4],[sd*(Wd+6),u1+6],[sd*1,u1]];inn+=`<path d="${P(T,q)}" fill="${pc}"/>`}}
 if(pat=='marble'){for(let i=0;i<60;i++){const u=minU(sh)+r()*(L-minU(sh)),w=hwAt(sh,Math.max(0,u))||Wd*.5,x=(r()*2-1)*w;const [a,b]=T(x,u);inn+=`<ellipse cx="${a}" cy="${b}" rx="${f1(o.k*(.8+r()*2.2))}" ry="${f1(o.k*(.5+r()*1.2))}" fill="${pc}" transform="rotate(${f1(r()*180)} ${a} ${b})"/>`}}
 if(pat=='splash'){for(let i=0;i<26;i++){const u=r()*L*.95,w=hwAt(sh,u)||Wd*.5,x=(r()*2-1)*w;const [a,b]=T(x,u);inn+=`<circle cx="${a}" cy="${b}" r="${f1(o.k*(.6+r()*1.6))}" fill="${pc}"/>`}}
 if(pat=='blush'){inn+=`<path d="${d}" fill="${pc}" opacity=".55"/>`}
 if(o.velvet){for(let i=0;i<70;i++){const u=r()*L,w=hwAt(sh,u)||Wd*.5,x=(r()*2-1)*w;const [a,b]=T(x,u);inn+=`<circle cx="${a}" cy="${b}" r="${f1(o.k*.35)}" fill="#E8F0D8" opacity=".35"/>`}}
 /* hatching on the shaded (right) half */
 if(o.hatch!==false){let h='';const b0=T(0,minU(sh)-6),span=(Wd+8)*o.k*2,hgt=(L-minU(sh)+12)*o.k;for(let i=-hgt;i<span;i+=Math.max(2.2,o.k*1.6))h+=`M${f1(b0[0]+i)} ${f1(b0[1]+6)}l${f1(hgt*.6)} ${f1(-hgt*1.1)}`;
  const half=[[0,minU(sh)-8],[Wd+8,minU(sh)-8],[Wd+8,L+6],[0,L+6]];defs+=`<clipPath id="${id}h"><path d="${P(T,half)}"/></clipPath>`;inn+=`<g clip-path="url(#${id}h)"><path d="${h}" stroke="${INK}" stroke-width=".35" opacity=".28"/></g>`}
 /* veins */
 const vc=o.vc||(o.veins=='sil'?'#F2F5EC':o.veins=='white'?'#F4F6EE':shade(col,-.45)),vw=o.veins=='sil'||o.veins=='white'?Math.max(1.4,o.k*.9):Math.max(.6,o.k*.28),vo=o.veins=='sil'||o.veins=='white'?1:.75;
 let vn='';const mid=PL(T,[[0,0],[0,L*.93]]);vn+=`<path d="${mid}" stroke="${vc}" stroke-width="${f1(vw*1.5)}" fill="none" opacity="${vo}"/>`;
 A.midrib=T(0,L*.45);A.tip=T(0,L);A.base=T(0,-1);A.leaf=T(-Wd*.45,L*.45);A.margin=T(Wd*.98,L*.4);A.rim=T(-hwAt(sh,L*.5)*.97,L*.5);A.velvet=T(-Wd*.4,L*.6);A.var=T(Wd*.35,L*.55);
 const mu=minU(sh);if(mu<-4){const lob=(SH[sh]||SH.ovcord).reduce((m,p)=>p[1]<m[1]?p:m);A.lobe=T(-lob[0]*(1-(o.asym||0)),lob[1]+2)}
 const lat=(n,from,to,reach)=>{for(let i=0;i<n;i++){const u=from+(to-from)*i/(n-1),w=hwAt(sh,u+6)||Wd*.4;[-1,1].forEach(sd=>{const a=T(0,u),b=T(sd*w*.45,u+w*.18),c=T(sd*w*reach,u+w*.42);vn+=`<path d="M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}" stroke="${vc}" stroke-width="${f1(vw)}" fill="none" opacity="${vo}"/>`;if(i==Math.floor(n/2)&&sd==1)A.vein=T(w*.5,u+w*.25)})}};
 const acro=(pairs)=>{pairs.forEach(f=>{[-1,1].forEach(sd=>{const a=T(0,0),b=T(sd*Wd*f*1.15,L*.35),c=T(sd*Wd*f*.4,L*.82);vn+=`<path d="M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${T(0,L*.94).join(' ')}" stroke="${vc}" stroke-width="${f1(vw)}" fill="none" opacity="${vo}"/>`})});A.vein=T(Wd*pairs[0]*.8,L*.4)};
 const basal=()=>{if(mu<-4){const lob=(SH[sh]||SH.ovcord).reduce((m,p)=>p[1]<m[1]?p:m);[-1,1].forEach(sd=>{const a=T(0,0),b=T(sd*lob[0]*.5,lob[1]*.2),c=T(sd*lob[0]*.9,lob[1]*.85);vn+=`<path d="M${a[0]} ${a[1]}Q${b[0]} ${b[1]} ${c[0]} ${c[1]}" stroke="${vc}" stroke-width="${f1(vw)}" fill="none" opacity="${vo}"/>`})}};
 const v=o.veins||'pin';
 if(v=='pin'){lat(o.nl||6,L*.12,L*.78,.85);basal()}
 if(v=='sil'||v=='acro'){const hv=(d,w)=>{vn+=`<path d="${d}" stroke="${vc}" stroke-width="${f1(w*3)}" fill="none" opacity=".22" stroke-linecap="round"/><path d="${d}" stroke="${vc}" stroke-width="${f1(w)}" fill="none" opacity=".95" stroke-linecap="round"/>`};
  vn='';const w0=Math.max(1,o.k*.75);[[0,.35,1.5],[.35,.7,1.1],[.7,.92,.7]].forEach(([a,b,m])=>hv(PL(T,[[0,L*a],[0,L*b]]),w0*m));
  [-1,1].forEach(sd=>{const a=T(0,1),b=T(sd*Wd*.78,L*.22),c=T(sd*Wd*.5,L*.74),e=T(0,L*.9);hv(`M${a[0]} ${a[1]}C${b[0]} ${b[1]} ${c[0]} ${c[1]} ${e[0]} ${e[1]}`,w0*.9);
   for(let i=0;i<4;i++){const u=L*(.2+i*.16),w=hwAt(sh,u+4)||Wd*.5,p0=T(0,u),p1=T(sd*w*.3,u+w*.05),p2=T(sd*w*.58,u+w*.3);hv(`M${p0[0]} ${p0[1]}Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`,w0*.5)}
   const lob=(SH[sh]||SH.ovcord).reduce((m,p)=>p[1]<m[1]?p:m);if(lob[1]<-4){const q0=T(0,0),q1=T(sd*lob[0]*.55,lob[1]*.15),q2=T(sd*lob[0]*.85,lob[1]*.75);hv(`M${q0[0]} ${q0[1]}Q${q1[0]} ${q1[1]} ${q2[0]} ${q2[1]}`,w0*.6)}});
  A.vein=T(Wd*.55,L*.42)}
 if(v=='white'){lat(o.nl||5,L*.1,L*.75,.9);basal()}
 if(v=='par'){for(let i=-3;i<=3;i++){if(!i)continue;vn+=`<path d="${PL(T,[[i*Wd*.25,L*.03],[i*Wd*.25,L*.85]])}" stroke="${vc}" stroke-width="${f1(vw*.7)}" fill="none" opacity=".5"/>`}}
 if(v=='palm'){for(let i=-3;i<=3;i++){const ang=i*.42;const e=[Math.sin(ang)*Wd*.95,Math.cos(ang)*L*.85+(i?0:0)];vn+=`<path d="${PL(T,[[0,0],e])}" stroke="${vc}" stroke-width="${f1(vw)}" fill="none" opacity="${vo}"/>`}}
 if(v=='none')vn='';
 inn+=vn;
 /* pale rim (gloriosum) or white rim (alocasia) inside the edge */
 if(o.rim)inn+=`<path d="${d}" fill="none" stroke="${o.rim}" stroke-width="${f1(o.k*1.6)}" opacity=".95"/>`;
 let s=`<g clip-path="url(#${id})">${inn}</g><path d="${d}" fill="none" ${ink} stroke-width="1.15" stroke-linejoin="round"/>`;
 /* Monstera-type pinnatifid splits: slits that follow the side veins in from the margin */
 if(o.split){const n=o.split,inner=o.splitIn||.36;let sk='';for(let i=0;i<n;i++){const u=L*(.08+.74*i/(n-1));[-1,1].forEach(sd=>{const w=hwAt(sh,u+8)*(sd<0?1-(o.asym||0):1);const a=[sd*w*inner,u],m=[sd*w*.68,u+w*.2],bu=u+w*.36,wb=hwAt(sh,bu)*(sd<0?1-(o.asym||0):1)||w,g=o.gap||2.2;
  const b1=[sd*(wb+4),bu+g],b2=[sd*(wb+4),bu-g];const poly=[a,[m[0],m[1]+g*.45],b1,b2,[m[0],m[1]-g*.45]];
  s+=`<path d="${P(T,poly)}" fill="${PAPER}"/>`;sk+=`<path d="${PL(T,[a,[m[0],m[1]+g*.45],b1])}" fill="none" ${ink} stroke-width="1"/><path d="${PL(T,[a,[m[0],m[1]-g*.45],b2])}" fill="none" ${ink} stroke-width="1"/>`;if(i==Math.floor(n/2)&&sd<0)A.split=T(m[0],m[1])})}
  s+=`<g clip-path="url(#${id})">${sk}</g>`}
 /* enclosed holes */
 const hole=(x,u,rx,ry,ang,sd)=>{const [a,b]=T(x,u);const rr=(o.rot||0)+ang*sd;s+=`<ellipse cx="${a}" cy="${b}" rx="${f1(rx*o.k)}" ry="${f1(ry*o.k)}" fill="${PAPER}" ${ink} stroke-width="1" transform="rotate(${f1(rr)} ${a} ${b})"/>`;return[a,b]};
 if(o.holes=='mon'){const n=(o.split||7)-1;for(let i=0;i<n;i++){const u=L*(.1+.72*(i+.5)/(n));[-1,1].forEach(sd=>{const w=hwAt(sh,u+6);const p=hole(sd*w*.2,u+w*.08,w*.09,1.6,-28,sd);if(i==Math.floor(n/2)&&sd>0)A.hole=p;if(o.holes2&&i%2==0)hole(sd*w*.52,u+w*.28,w*.07,1.4,-30,sd)})}}
 if(o.holes=='adan'||o.holes=='adanN'){const big=o.holes=='adan',n=big?5:5;for(let i=0;i<n;i++){const u=L*(.16+.62*i/(n-1));[-1,1].forEach(sd=>{const w=hwAt(sh,u)*(sd<0?1-(o.asym||0):1);const p=hole(sd*w*.5,u+w*.16,w*(big?.27:.2),big?3.6:2.4,-32,sd);if(i==2&&sd>0)A.hole=p})}}
 if(o.holes=='epi'){for(let i=0;i<4;i++){const u=L*(.2+.5*i/3);[-1,1].forEach(sd=>{const w=hwAt(sh,u);hole(sd*w*.18,u+w*.06,w*.07,1.2,-25,sd)})}}
 return{s:`<defs>${defs}</defs>${s}`,a:A}}
/* petiole with options: geniculum knee, winged sheath, groove, zebra bands, colour */
function petiole(o){const {x1,y1,x2,y2}=o,c=o.c||'#6FA84E',w=o.w||4.2;let s='',A={};const mx=(x1+x2)/2+(o.bend||0),my=(y1+y2)/2;
 const d=`M${x1} ${y1}Q${f1(mx)} ${f1(my)} ${x2} ${y2}`;
 s+=`<path d="${d}" stroke="${INK}" stroke-width="${f1(w+1.8)}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
 if(o.zebra){s+=`<path d="${d}" stroke="#3A2A1E" stroke-width="${w}" fill="none" stroke-dasharray="2.2 3.4 1.2 4" opacity=".85"/>`}
 if(o.groove){s+=`<path d="${d}" stroke="${shade(c,-.45)}" stroke-width=".9" fill="none" transform="translate(-.9 0)"/>`}
 const q=t=>{const a=(1-t)*(1-t),b=2*(1-t)*t,cc=t*t;return[f1(a*x1+b*mx+cc*x2),f1(a*y1+b*my+cc*y2)]};
 A.petiole=q(.55);
 if(o.sheath){/* wing along the lower 45% of the stalk, one side */const pts=[];for(let t=.04;t<=.48;t+=.088){const [px,py]=q(t);pts.push([px,py])}
  const wing=pts.map(([px,py],i)=>[px+(6.5-i*1.1),py]);s+=`<path d="M${pts.map(p=>p.join(' ')).join('L')}L${wing.reverse().map(p=>f1(p[0])+' '+p[1]).join('L')}Z" fill="${shade(c,.25)}" stroke="${INK}" stroke-width=".8"/>`;A.sheath=q(.22);A.sheath=[A.sheath[0]+5,A.sheath[1]]}
 if(o.geni){const [gx,gy]=q(.965);s+=`<ellipse cx="${gx}" cy="${gy}" rx="${f1(w*.9)}" ry="${f1(w*1.7)}" fill="${shade(c,.3)}" stroke="${INK}" stroke-width=".9" transform="rotate(${o.gr||0} ${gx} ${gy})"/>`;if(o.wavy)s+=`<path d="M${gx-3} ${gy-4}q2 2 0 4t0 4" stroke="${INK}" stroke-width=".7" fill="none"/>`;A.geniculum=[gx,gy]}
 return{s,a:A}}
function stemH(x1,x2,y,c,nodes){let s=`<path d="M${x1} ${y}L${x2} ${y}" stroke="${INK}" stroke-width="9.2" stroke-linecap="round"/><path d="M${x1} ${y}L${x2} ${y}" stroke="${c||'#7FA85A'}" stroke-width="7.4" stroke-linecap="round"/><path d="M${x1} ${y-1.8}L${x2} ${y-1.8}" stroke="#fff" stroke-width="1" opacity=".35"/>`;
 (nodes||[]).forEach(x=>{s+=`<path d="M${x-1.5} ${y-5}q3 5 0 10" stroke="${INK}" stroke-width="1.6" fill="none"/><ellipse cx="${x+2}" cy="${y}" rx="2.2" ry="4.6" fill="${shade(c||'#7FA85A',-.15)}" stroke="${INK}" stroke-width=".7"/>`});return s}
function aerial(x,y,len,dir){const d=`M${x} ${y}C${x+dir*6} ${y+len*.35} ${x-dir*4} ${y+len*.7} ${x+dir*8} ${y+len}`;return`<path d="${d}" stroke="${INK}" stroke-width="5.4" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#9C7A4E" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#C9A878" stroke-width="1" fill="none" stroke-dasharray="2 3"/>`}
function cataphyll(x,y,h,rot){return`<g transform="rotate(${rot||0} ${x} ${y})"><path d="M${x} ${y}C${x-5} ${y-h*.4} ${x-3} ${y-h*.8} ${x+1} ${y-h}C${x+4} ${y-h*.7} ${x+5} ${y-h*.35} ${x+3} ${y}Z" fill="#D9BE86" stroke="${INK}" stroke-width=".9"/><path d="M${x} ${y-h*.2}l1 ${-h*.6}" stroke="#A88B54" stroke-width=".7"/></g>`}
window.PGD={SH,INK,PAPER,blade,petiole,stemH,aerial,cataphyll,hwAt,maxU,minU,shade,f1,R};
})();
