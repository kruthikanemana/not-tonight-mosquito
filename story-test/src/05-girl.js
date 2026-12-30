/* ============================================================
   5. THE GIRL, sculpted part by part
   ============================================================ */
const progress=async(t)=>{$('start').textContent='Loading '+Math.round(t*100)+'%';await pause()};
await progress(.05);
await Promise.race([Promise.all([document.fonts.load('400 40px "Lilita One"'),document.fonts.load('800 24px Nunito')]).catch(()=>{}),new Promise(r=>setTimeout(r,1800))]);
const SK=lin(0xe2a37c),BL=lin(0xd9725c),SKD=lin(0xc98660),HAIR=lin(0x2a150c),HAIR2=lin(0x6b3d22);
const skin=paintable(.52);
// arms and hands
{const y=1.315,z=-.012,A=[cap('uarmL',[.150,y,z],[.390,y,z],.040,.0305,.03),cap('foreL',[.390,y,z],[.460,y,z],.0305,.033,.03),cap('foreL',[.460,y,z],[.610,y,z],.032,.0195,.03),
    ell('handL',[.650,1.314,-.012],[.052,.0145,.035],.02),cap('handL',[.628,1.309,.004],[.672,1.312,.012],.0135,.0115,.012)];
  const F=[];FZ.forEach((q,i)=>{const a=REST['f'+i+'aL'],b=REST['f'+i+'bL'],l=FL[i]*.88;F.push(cap('f'+i+'aL',[a[0]-.012,a[1],a[2]],b,.0083,.0074,.008),cap('f'+i+'bL',b,[b[0]+l,b[1]-.001,b[2]+q*.1],.0074,.0058,.004))});
  const T1=REST.taL,T2=REST.tbL;F.push(cap('taL',T1,T2,.0125,.0092,.012),cap('tbL',T2,[.686,1.299,.053],.0092,.0066,.004));
  const pf=field(A),f=(x,y,z)=>{const p=pf(x,y,z);if(x<.6)return p;let d=p;for(let i=0;i<F.length;i+=2)d=Math.min(d,smin(p,smin(dist(F[i],x,y,z),dist(F[i+1],x,y,z),.004),.011));return d};
  const nail=lin(0xe0705f);
  const paint=(x,y,z,nx,ny)=>{let c=mix3(SK,SKD,.25*ss(.62,.58,Math.abs(x-.61)+.55));const tip=F.some((p,i)=>i%2&&Math.hypot(x-p.b[0],z-p.b[2])<.0085&&ny>.45);if(tip)c=nail;return c};
  const S=sculpt(f,[.20,1.262,-.066],[.78,1.362,.074],.0043);skinned(S,[...A,...F],.010,skin,paint,true)}
await progress(.3);
// head, neck
const HP=[ell('head',[0,1.560,-.012],[.081,.096,.094],.02),ell('head',[0,1.500,.018],[.054,.058,.060],.05),ell('head',[0,1.4530,.0545],[.021,.0150,.0165],.04),
  ell('head',[.034,1.501,.046],[.028,.027,.025],.035),ell('head',[-.034,1.501,.046],[.028,.027,.025],.035),
  cap('neck',[0,1.33,-.018],[0,1.47,-.018],.036,.0325,.035),ell('chest',[0,1.293,-.012],[.115,.045,.052],.05)];
const NOSE=[cap('head',[0,1.541,.0765],[0,1.5125,.0880],.0046,.0056,.014),ell('head',[0,1.5095,.0895],[.0068,.0060,.0076],.010),ell('head',[.0066,1.5072,.0825],[.0043,.0038,.0060],.007),ell('head',[-.0066,1.5072,.0825],[.0043,.0038,.0060],.007)];
const EYE=[.0338,1.5330,.0550],ER=.0208;
const ears=[1,-1].map(s=>[ell('head',[.0815*s,1.527,-.006],[.0085,.0265,.0165],.008),ell('head',[.0895*s,1.530,-.001],[.0058,.0170,.0095],.006)]);
const hf=field([...HP,...NOSE]);
const headF=(x,y,z)=>{let d=hf(x,y,z);const ax=Math.abs(x);
  const ey=y-EYE[1],ex=ax-EYE[0];d=smax(d,-(Math.hypot(ex*(ex<0?1.22:.96),ey*(ey<0?1.45:1.12),z-(EYE[2]+.006))-ER*.98),.006);
  if(ax>.06){const e=ears[x>0?0:1];d=smin(d,smax(dist(e[0],x,y,z),-dist(e[1],x,y,z),.006),.008)}
  return Math.max(d,1.262-y)};
const MOUTH=1.4775;
const facePaint=(x,y,z)=>{const ax=Math.abs(x);let c=SK;if(y>1.44){c=mix3(c,BL,.42*Math.exp(-(((ax-.045)/.017)**2+((y-1.5045)/.013)**2)));c=mix3(c,BL,.28*Math.exp(-((x/.011)**2+((y-1.509)/.008)**2)));if(ax>.078)c=mix3(c,BL,.25);
    c=mix3(c,lin(0x8a4a3a),.5*Math.exp(-(((ax-EYE[0])/.019)**2+((y-EYE[1]-.0135)/.0065)**2)));c=mix3(c,SKD,.35*Math.exp(-((x/.013)**2+((y-MOUTH+.0125)/.003)**2)))}
  return mix3(c,SKD,.5*ss(1.45,1.41,y)*ss(-.02,.05,z))};
skinned(sculpt(headF,[-.125,1.255,-.115],[.125,1.665,.108],.0047),[...HP],.012,skin,facePaint);
await progress(.5);
const H=new THREE.Group();H.position.set(-REST.head[0],-REST.head[1],-REST.head[2]);bones.head.add(H); // rest-space attachments
const faceZ=(x,y)=>{let z=.13;for(let i=0;i<40;i++){const d=hf(x,y,z);if(d<.0002)break;z-=d*.9}return z};
// eyes
const iris=canvasTex(256,256,(g,W)=>{g.fillStyle='#f7f1ec';g.fillRect(0,0,W,W);const R=78,c=128;let r=g.createRadialGradient(c,c,4,c,c,R);r.addColorStop(0,'#3a1a0a');r.addColorStop(.45,'#6e3713');r.addColorStop(.78,'#a8602a');r.addColorStop(.93,'#4a220d');r.addColorStop(1,'#241007');g.fillStyle=r;g.beginPath();g.arc(c,c,R,0,7);g.fill();
  g.globalAlpha=.35;for(let i=0;i<70;i++){const a=i/70*TAU;g.strokeStyle=i%2?'#e09a50':'#2a1006';g.lineWidth=2;g.beginPath();g.moveTo(c+34*Math.cos(a),c+34*Math.sin(a));g.lineTo(c+68*Math.cos(a+.05),c+68*Math.sin(a+.05));g.stroke()}g.globalAlpha=1;g.fillStyle='#0c0503';g.beginPath();g.arc(c,c,33,0,7);g.fill()});
const eyes=[],lidM=mat(0xdc9c76,.6,{side:THREE.DoubleSide}),lash=mat(0x140806,.7);
for(const s of[1,-1]){const g=new THREE.Group();g.position.set(EYE[0]*s,EYE[1],EYE[2]);g.rotation.y=.20*s;H.add(g);const e=new THREE.Group();g.add(e);
  const eg=grid(28,18,(u,v)=>{const a=v*Math.PI*.62,q=u*TAU;return[ER*Math.sin(a)*Math.cos(q),ER*Math.sin(a)*Math.sin(q),ER*Math.cos(a)]},true),p=eg.attributes.position,t=eg.attributes.uv;for(let i=0;i<p.count;i++)t.setXY(i,.5+p.getX(i)/ER*.5,.5+p.getY(i)/ER*.5);
  // smooth outward normals, whichever way the grid wound
  const nn=eg.attributes.normal;for(let i=0;i<p.count;i++)nn.setXYZ(i,p.getX(i)/ER,p.getY(i)/ER,p.getZ(i)/ER);
  add(eg,mat(0xffffff,.12,{map:iris,side:THREE.DoubleSide}),[0,0,0],{to:e,cast:false,recv:false});
  const dome=(sg,R)=>{const q=grid(24,8,(u,v)=>{const a=v*Math.PI/2,b=u*TAU;return[R*Math.cos(a)*Math.sin(b),sg*R*Math.sin(a),R*Math.cos(a)*Math.cos(b)]},sg<0),P=q.attributes.position,N=q.attributes.normal;for(let i=0;i<P.count;i++)N.setXYZ(i,P.getX(i)/R,P.getY(i)/R,P.getZ(i)/R);return q};
  const up=new THREE.Group(),lo=new THREE.Group();g.add(up,lo);add(dome(1,ER*1.075),lidM,[0,0,0],{to:up,cast:false});add(dome(-1,ER*1.03),lidM,[0,0,0],{to:lo,cast:false});
  const arc=[];for(let i=0;i<=14;i++){const a=(-1+i/7)*1.36,o=s*a;arc.push([Math.sin(a)*ER*1.09*(o>.9?1.05:1),o>.9?(o-.9)*.009:0,Math.cos(a)*ER*1.09])}
  add(tube(arc,t=>{const o=s>0?t:1-t;return[.0024*Math.sin(Math.PI*cl(t,.02,.98))**.5*(.55+.7*o),.0016+.0008*o]},28,8),lash,[0,0,0],{to:up,cast:false});
  for(let i=0;i<5;i++){const a=s*(.55+i*.20),x=Math.sin(a)*ER*1.09,z=Math.cos(a)*ER*1.09;add(tube([[x,0,z],[x*1.10,.0022,z*1.10+.001],[x*1.17+s*.001,.0062,z*1.14+.001]],t=>[.0009*(1.05-t),.0009*(1.05-t)],6,5),lash,[0,0,0],{to:up,cast:false})}
  const gl=[[.0052,.0062,.0030],[-.0045,-.0050,.0015]].map(([x,y,r])=>add(grid(12,1,(u,v)=>[r*v*Math.cos(u*TAU),r*v*Math.sin(u*TAU),0]),glow(0xffffff,{side:THREE.DoubleSide}),[x,y,Math.sqrt(ER*ER-x*x-y*y)+.0007],{to:g,cast:false,recv:false}));
  eyes.push({g,e,up,lo,gl,s})}
// brows and lips are rebuilt when her expression changes
const face={frown:0,shut:0,pout:0,smile:0},shown={};
const browM=mat(0x2e170d,.8),lipM=mat(0xc2564c,.38),lineM=mat(0x54201c,.8);
const dyn=[];function dynamic(nu,nv,f,m,fl){const g=grid(nu,nv,f(),fl),x=add(g,m,[0,0,0],{to:H,cast:false});dyn.push(()=>{const a=gridArr(nu,nv,f(),fl);for(const[k,q]of[['position','pos'],['normal','nor']]){g.attributes[k].array.set(a[q]);g.attributes[k].needsUpdate=true}});return x}
const strip=(C,R)=>{const N=16,pts=[];for(let i=0;i<=N;i++){const[x,y]=C(i/N);pts.push([x,y,faceZ(x,y)])}const S=spline(pts);return(u,v)=>{v=cl(v);const p=S(v),r=R(v),a=u*TAU;return[p[0],p[1]+Math.cos(a)*r[0],p[2]+Math.sin(a)*r[1]]}};
for(const s of[1,-1])dynamic(8,18,()=>{const f=face.frown-.22*face.smile;return strip(t=>[s*mix(.0125-.0025*f,.0555,t),1.5640+.0062*Math.sin(Math.PI*Math.pow(t,.72))-.006*t*t-f*(.0150*Math.pow(1-t,1.6)+.0030*Math.sin(Math.PI*t)-.0030*t)],t=>[.0037*Math.pow(1-t,.5)*Math.min(1,.6+t*4)+.0004,.0022])},browM,s<0);
const mood=()=>face.frown-1.15*face.smile,lipY=t=>{const f=mood(),q=Math.abs(2*t-1);return MOUTH+q*q*mix(.0030,-.0046,f)},lipW=()=>mix(.0200,.0165,mood());
dynamic(8,20,()=>strip(t=>{const q=Math.abs(2*t-1);return[(2*t-1)*lipW(),lipY(t)+.0024*(1-q*q)-.0009*Math.exp(-q*q*40)]},t=>{const q=1-Math.abs(2*t-1)**2.2;return[.0030*q+.0003,.0038*q+.0006]}),lipM);
dynamic(8,20,()=>strip(t=>{const q=Math.abs(2*t-1);return[(2*t-1)*lipW()*.92,lipY(t)-.0036*(1-q*q)]},t=>{const q=1-Math.abs(2*t-1)**2.4;return[.0036*q+.0003,.0046*q+.0006]}),lipM);
dynamic(6,16,()=>strip(t=>[(2*t-1)*lipW()*1.04,lipY(t)-.0002],t=>[.0008,.0044*(1-Math.abs(2*t-1)**3)+.0008]),lineM);
function express(){let ch=false;for(const k of['frown','smile'])if(Math.abs((shown[k]??-1)-face[k])>.012){shown[k]=face[k];ch=true}if(ch)dyn.forEach(f=>f())}
await progress(.6);
// hair: cap, loose locks, braid
const hairM=paintable(.56);
const strand=(x,y,z)=>{const ax=[0,.75,.66],px=x,py=y-1.565,pz=z+.03,d=py*ax[1]+pz*ax[2],qy=py-d*ax[1],qz=pz-d*ax[2];return Math.atan2(px,qy*.66-qz*.75)};
const HR=[ell('head',[0,1.5735,-.020],[.0945,.1010,.1000],.02),ell('head',[0,1.500,-.055],[.066,.060,.050],.05),ell('head',[0,1.462,-.082],[.030,.030,.028],.03)];
const hrf=field(HR),hairF=(x,y,z)=>{const a=strand(x,y,z);const q1=(y-1.565)*.66-(z+.03)*.75,fa=ss(.035,.075,Math.hypot(x,q1));let d=hrf(x,y,z)-fa*.0006*Math.sin(a*30);
  const cutT=dist({t:1,a:[0,1.505,.095],r:[.0745,.100,.078]},x,y,z);d=smax(d,-cutT,.010);
  const ear=dist({t:1,a:[Math.sign(x)*.095,1.508,.010],r:[.034,.044,.034]},x,y,z);d=smax(d,-ear,.010);
  d=smin(d,1,.001);return d+.0035*Math.exp(-(((x-.012)/.003)**2))*ss(1.60,1.64,y)};
const hairPaint=(x,y,z,nx,ny,nz)=>{const a=strand(x,y,z),q1=(y-1.565)*.66-(z+.03)*.75,fa=ss(.035,.075,Math.hypot(x,q1));return mix3(HAIR,HAIR2,cl(.32+fa*(.28*Math.sin(a*30)+.1*Math.sin(a*58+y*30))))};
skinned(sculpt(hairF,[-.105,1.425,-.130],[.105,1.685,.085],.0056),HR,.01,hairM,hairPaint);
const scalp=1;const lockCol=(g,k)=>{const n=g.attributes.position.count,c=[],w=g.attributes.uv;for(let i=0;i<n;i++)c.push(...mix3(HAIR,HAIR2,cl(.35+.35*Math.sin(w.getX(i)*TAU*3+k)+.15*Math.sin(w.getY(i)*8+k))));g.setAttribute('color',new THREE.Float32BufferAttribute(c,3));return g};
const lock=(P,w,d,k,up)=>add(lockCol(tube(P,t=>{const q=Math.min(1,.45+t*3)*Math.pow(1-t,.55)+.02;return[w*q,d*q]},26,12,up),k),hairM,[0,0,0],{to:H});
for(const s of[1,-1]){const p=.012;
  if(s>0){lock([[p+.002,1.666,.055],[-.004,1.642,.086],[-.026,1.606,.0935],[-.050,1.576,.0855],[-.066,1.552,.072]],.0088,.0042,6,[.3,.3,1]);lock([[p,1.664,.058],[.004,1.638,.089],[-.012,1.606,.096],[-.030,1.584,.0925]],.0070,.0038,7,[.3,.3,1])}
  lock([[p,1.672,.035],[p+s*.030,1.655,.068],[s*.066,1.610,.071],[s*.0855,1.555,.047],[s*.0875,1.500,.030],[s*.078,1.445,.032],[s*.069,1.405,.046]],.0125,.0055,1,[s*.4,.2,1]);
  lock([[p,1.674,.022],[p+s*.045,1.660,.050],[s*.080,1.605,.048],[s*.0925,1.545,.022],[s*.092,1.495,.012],[s*.084,1.455,.014]],.0135,.006,2,[s*.6,.2,1]);
  lock([[p,1.671,.045],[p+s*.018,1.652,.077],[s*.050,1.618,.084],[s*.072,1.580,.070],[s*.082,1.548,.052]],.0105,.0045,3,[s*.3,.3,1]);
  lock([[p,1.668,.052],[p+s*.012,1.645,.083],[s*.034,1.612,.0905],[s*.058,1.588,.082],[s*.074,1.566,.066]],.0100,.0045,4,[s*.3,.3,1]);
  lock([[p,1.676,.008],[p+s*.050,1.664,.026],[s*.088,1.610,.022],[s*.0955,1.560,-.004],[s*.088,1.515,-.030]],.0150,.006,5,[s*.6,.2,1]);
}
// braid: three strands woven around a chain of springy bones
const BN=11,braid={p:[],o:[],b:[],len:.050};
const guide=[[0,1.462,-.098],[.050,1.432,-.092],[.086,1.392,-.062],[.108,1.368,-.012],[.111,1.345,.045],[.106,1.302,.089],[.101,1.254,.112],[.097,1.204,.123],[.094,1.154,.128],[.091,1.104,.130],[.088,1.054,.131],[.085,1.004,.131]];
for(let i=0;i<=BN;i++){const b=new THREE.Bone();b.position.set(0,-i*.05,0);scene.add(b);braid.b.push(b);braid.p.push(V(...guide[i]));braid.o.push(V(...guide[i]))}
scene.updateMatrixWorld(true);
{const L=BN*.05,sk=new THREE.Skeleton(braid.b);
  const mk=(f,nu,nv,m,k)=>{const g=grid(nu,nv,f);lockCol(g,k);const P=g.attributes.position,si=[],sw=[];for(let i=0;i<P.count;i++){const t=cl(-P.getY(i)/.05,0,BN-.001),a=t|0;si.push(a,a+1,0,0);sw.push(1-t+a,t-a,0,0)}
    g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));const o=new THREE.SkinnedMesh(g,m);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o);o.bind(sk,new THREE.Matrix4());skins.push(o)};
  const E=L*.86,W=y=>mix(1.12,.62,y/E);
  for(let k=0;k<3;k++){const S=[];for(let i=0;i<=72;i++){const y=i/72*E,a=y/.082*TAU+k*TAU/3,w=W(y);S.push([.0135*w*Math.sin(a),-y,.0068*w*Math.sin(2*a)])}
    mk((()=>{const c=spline(S);return(u,v)=>{v=cl(v);const p=c(v),q=c(v+.006),o=c(v-.006);let d=[q[0]-o[0],q[1]-o[1],q[2]-o[2]],l=Math.hypot(...d);d=d.map(x=>x/l);const w=W(v*E),s=[-d[1],d[0],0],sl=Math.hypot(...s);const a=u*TAU,A=Math.cos(a)*.0125*w,B=Math.sin(a)*.0092*w;return[p[0]+s[0]/sl*A,p[1]+s[1]/sl*A,p[2]+B]}})(),10,110,hairM,k*2)}
  mk((u,v)=>{const a=u*TAU,r=.0125+.0022*Math.sin(v*Math.PI);return[r*Math.cos(a),-E+.004-v*.018,r*Math.sin(a)*.9]},14,4,mat(0xff7a59,.7,{}),0);
  mk((u,v)=>{const a=u*TAU,r=.0135*Math.sin(Math.PI*Math.pow(cl(v,.0,1),.5)*.98+.04)*(1+.12*Math.sin(a*5));return[r*Math.cos(a),-E-.012-v*.062,r*Math.sin(a)]},20,10,hairM,1)}
await progress(.7);
// t-shirt
const teeC=lin(0xe5603f),teeD=lin(0xb8432a);
const TP=[ell('hips',[0,.905,-.004],[.158,.108,.122],.05),ell('spine',[0,1.035,0],[.128,.125,.094],.06),ell('chest',[0,1.185,-.006],[.134,.135,.094],.06),
  ell('chest',[.054,1.196,.052],[.056,.058,.046],.05),ell('chest',[-.054,1.196,.052],[.056,.058,.046],.05)];
for(const s of[1,-1]){const S=s>0?'L':'R';TP.push(cap('clav'+S,[.03*s,1.312,-.012],[.140*s,1.314,-.012],.034,.040,.045,s),cap('uarm'+S,[.150*s,1.312,-.012],[.330*s,1.308,-.012],.0415,.055,.035,s))}
const tb=field(TP),teeF=(x,y,z)=>{const ax=Math.abs(x);let d=tb(x,y,z)-.004-.012*ss(1.0,.90,y);
  d+=.0022*Math.sin(y*78+x*22+Math.sin(z*30)*1.4)*ss(1.12,.92,y)+.0018*Math.sin(ax*120+z*40+y*26)*ss(.17,.27,ax)+.0013*Math.sin((ax*52-y*64)+z*18)*ss(1.10,1.24,y);
  d=smax(d,.868-y+.006*Math.sin(x*20),.008);d=smax(d,ax-.302,.006);
  const arm=Math.hypot(y-1.309,z+.012)-.0405;if(ax>.262)d=smax(d,-arm,.006);
  const neck=Math.hypot(x*.86,(z+.014)*1.04)-.0545;if(y>1.26)d=smax(d,-Math.max(neck,1.285-y),.008);
  const hem=Math.hypot(x/.150,(z)/.112)-1;if(y<.93)d=smax(d,-Math.max(hem*.1,y-.905),.008);return d};
const teePaint=(x,y,z,nx,ny,nz)=>{const ax=Math.abs(x);let c=mix3(teeC,teeD,.25+.25*Math.sin(y*78+x*22)*ss(1.12,.92,y));if(ax>.291)c=mix3(c,teeD,.8);return c};
const teeM=paintable(.92);skinned(sculpt(teeF,[-.33,.84,-.155],[.33,1.385,.16],.0084),TP,.016,teeM,teePaint);
{const ring=(u,v)=>{const a=u*TAU,R=.0565,x=Math.cos(a)*R/.86,z=Math.sin(a)*R/1.04-.014;let y=1.42;for(let i=0;i<50;i++){const d=teeF(x*1.09,y,(z+.014)*1.09-.014);if(d<.0005)break;y-=d*.7}const b=v*TAU,r=1+Math.cos(b)*.105;return[x*r,y-.003+.0062*Math.sin(b),(z+.014)*r-.014]};const m=gridArr(56,8,ring,true);m.uv=null;skinned(m,TP,.016,mat(0x2b2f3a,.9,{side:THREE.DoubleSide}))}
// chest print: an original masked cat ninja, laid on the cloth and skinned with it
{const pt=canvasTex(512,512,(g,W)=>{g.clearRect(0,0,W,W);g.fillStyle='#ffe9c9';g.beginPath();g.arc(256,250,190,0,7);g.fill();g.fillStyle='#22304a';g.beginPath();g.moveTo(118,130);g.lineTo(150,45);g.lineTo(222,108);g.lineTo(290,108);g.lineTo(362,45);g.lineTo(394,130);g.quadraticCurveTo(430,250,370,335);g.quadraticCurveTo(256,420,142,335);g.quadraticCurveTo(82,250,118,130);g.fill();
    g.fillStyle='#ffd9a3';g.beginPath();g.ellipse(256,225,122,46,0,0,7);g.fill();g.fillStyle='#22304a';for(const x of[206,306]){g.beginPath();g.ellipse(x,226,15,27,0,0,7);g.fill()}g.fillStyle='#fff';for(const x of[211,311]){g.beginPath();g.arc(x,214,6,0,7);g.fill()}
    g.strokeStyle='#e5603f';g.lineWidth=15;g.lineCap='round';g.beginPath();g.moveTo(120,152);g.quadraticCurveTo(256,118,392,152);g.stroke();g.beginPath();g.moveTo(392,152);g.lineTo(458,118);g.moveTo(392,152);g.lineTo(462,176);g.stroke();
    g.fillStyle='#ffe9c9';g.font='400 74px "Lilita One",Impact,sans-serif';g.textAlign='center';g.fillText('NIGHT PAW',256,488)});
  const zz=(x,y)=>{let z=.2;for(let i=0;i<60;i++){const d=teeF(x,y,z);if(d<.0004)break;z-=d*.7}return z+.0016};
  const N=26,pos=[],nor=[],uv=[],idx=[],s=.180,cy=1.182;for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const x=(i/N-.5)*s,y=cy+(j/N-.5)*s;const z=zz(x,y),dx=(zz(x+.004,y)-zz(x-.004,y))/.008,dy=(zz(x,y+.004)-zz(x,y-.004))/.008,l=Math.hypot(dx,dy,1);pos.push(x,y,z);nor.push(-dx/l,-dy/l,1/l);uv.push(i/N,j/N);if(i<N&&j<N){const k=j*(N+1)+i,m=k+N+1;idx.push(k,k+1,m,k+1,m+1,m)}}
  const o=skinned({pos,nor,idx,uv},TP,.016,mat(0xffffff,.9,{map:pt,transparent:true,alphaTest:.02}));o.castShadow=false}
await progress(.85);
// pajama trousers and socks
const leg=(s,S)=>[cap('thigh'+S,[.092*s,.880,0],[.092*s,.485,.002],.0830,.0640,.05,s),cap('shin'+S,[.092*s,.485,.002],[.092*s,.140,-.006],.0630,.0560,.04,s)];
const PEL=[ell('hips',[0,.915,-.008],[.142,.090,.108],.04),ell('hips',[.05,.868,-.045],[.085,.080,.075],.05),ell('hips',[-.05,.868,-.045],[.085,.080,.075],.05)],LL=leg(1,'L'),LR=leg(-1,'R');
const fl=field([...PEL,...LL]),fr=field([...PEL,...LR]),pantF=(x,y,z)=>{let d=Math.min(fl(x,y,z),fr(x,y,z));const ax=Math.abs(x);d+=.0025*Math.sin(y*60+z*30+ax*20)*(ss(.56,.48,y)*ss(.36,.44,y)+ss(.26,.14,y));d=smax(d,.118-y,.006);d=smax(d,y-.955,.006);const c=Math.hypot(ax-.092,z+.004)-.041;if(y<.155)d=smax(d,-c,.006);return d};
const p1=lin(0x6f7fc4),p2=lin(0xb9c4f2),p3=lin(0x4c57a0);
const pantPaint=(x,y,z,nx,ny,nz)=>{const st=(q,w,p)=>ss(w,w*.4,Math.abs(((q/p)%1+1)%1-.5)*p);const a=Math.atan2(z,Math.abs(x)-.092)*.07;let c=mix3(p1,p2,.55*st(y,.008,.062));c=mix3(c,p2,.45*st(a,.008,.055));c=mix3(c,p3,.6*st(y+.031,.006,.062));return y<.142?mix3(c,p3,.7):c};
skinned(sculpt(pantF,[-.19,.10,-.14],[.19,1.0,.125],.0112),[...PEL,...LL,...LR],.020,paintable(.95),pantPaint);
{const F=[cap('shinL',[.092,.20,-.008],[.092,.10,-.010],.034,.033,.03),ell('footL',[.092,.048,-.020],[.034,.042,.042],.04),ell('footL',[.094,.034,.050],[.038,.030,.075],.05),ell('footL',[.097,.030,.098],[.038,.024,.040],.04)],f=field(F),a=lin(0xfff0d6),b=lin(0xf2a65a);
  skinned(sculpt((x,y,z)=>smax(smax(f(x,y,z)-.0008*Math.sin(y*500),.006-y,.006),y-.20,.004),[.04,-.002,-.075],[.146,.21,.150],.0078),F,.014,paintable(.98),(x,y,z)=>(z>.088||(z<-.036&&y<.06)||(y>.14&&y<.165))?b:a,true)}
// controller
const pad=new THREE.Group();{const w=mat(0xeef0f2,.35),k=mat(0x20262b,.5),o={to:pad};const P=[ell('',[0,0,0],[.058,.013,.030],.02),cap('',[.048,-.002,.004],[.068,-.014,-.044],.021,.0145,.03),cap('',[-.048,-.002,.004],[-.068,-.014,-.044],.021,.0145,.03)];
  const m=sculpt(field(P),[-.1,-.04,-.07],[.1,.03,.045],.005);add(geo(m.pos,m.nor,m.idx),w,[0,0,0],o);
  for(const[x,z]of[[-.026,-.010],[.026,-.010]]){add(cyl(.0085,.0085,.008,14),k,[x,.010,z],o);add(cyl(.0095,.0085,.004,14),k,[x,.017,z],o)}
  [[.055,.018,0xff6b5a],[.064,.009,0xffc23d],[.046,.009,0x4aa8ff],[.055,0,0x5fd07a]].forEach(([x,z,c])=>add(ball(.0042,.003,.0042,10),glow(c),[x,.0145,z],{...o,cast:false}));
  add(rbox(.024,.004,.007,.0015),k,[-.055,.0145,.009],o);add(rbox(.007,.004,.024,.0015),k,[-.055,.0145,.009],o);add(ball(.004,.002,.004,10),glow(0x6ee7ff),[0,.013,.004],{...o,cast:false});scene.add(pad);bakeGroup(pad)}
// mosquito
const mos=new THREE.Group();const wings=[];{const b=mat(0x4b3a34,.6),st=mat(0xe8dccb,.7),o={to:mos,cast:false};
  add(ball(.0052,.0056,.0058,12),b,[0,0,0],o);add(ball(.0032,.0034,.0034,10),b,[0,-.001,.0078],o);add(tube([[0,0,-.004],[0,-.003,-.011],[0,-.0075,-.020]],t=>[.0032*(1.1-t*.6),.0032*(1.1-t*.6)],8,8),b,[0,0,0],o);for(let i=0;i<3;i++)add(ball(.0034-.0004*i,.0034-.0004*i,.0011,8),st,[0,-.0022-.0018*i,-.009-.0035*i],o);
  add(tube([[0,-.002,.010],[0,-.006,.015],[0,-.012,.019]],()=>[.0005,.0005],5,5),b,[0,0,0],o);for(const s of[1,-1]){add(ball(.0015,.0015,.0015,8),glow(0xff5a3c),[.0022*s,.0004,.0096],o);
    for(let i=0;i<3;i++)add(tube(i>1?[[.002*s,-.003,-.005],[.012*s,.006,-.012],[.015*s,-.001,-.022],[.017*s,.010,-.031]]:[[.002*s,-.003,.003-.004*i],[.011*s,.004,.006-.007*i],[.016*s,-.012,.009-.010*i],[.020*s,-.021,.010-.012*i]],()=>[.0005,.0005],10,4),b,[0,0,0],o);
    const w=new THREE.Group();w.position.set(.002*s,.004,-.001);mos.add(w);add(grid(4,8,(u,v)=>[s*.021*v,0,-.004*v+(u-.5)*.010*Math.sin(Math.PI*Math.pow(cl(v),.6))-.004*v]),glow(0xcfe6ff,{transparent:true,opacity:.42,side:THREE.DoubleSide,depthWrite:false}),[0,0,0],{to:w,cast:false});wings.push([w,s])}
  scene.add(mos)}
const bugBody=bakeGroup(mos,[],.6),bugWing=wings.map(([w,s])=>[w.children[0],w.position,s]);bugBody.castShadow=false;
await progress(.95);

