/* ============================================================
   3. THE ROOM
   She faces +z (the TV). Her right hand side is -x (the door wall).
   ============================================================ */
const SX=-.3, RUG=V(.1,0,1.25), SWITCH=V(-1.0,.98,.06), BAT=V(-2.655,1.02,.80);
const wood=canvasTex(512,512,(g,w,h)=>{for(let i=0;i<8;i++){for(let j=0;j<4;j++){const l=24+((i*37+j*53)%9);g.fillStyle=`hsl(24 34% ${l}%)`;g.fillRect(i*64,j*200-((i*83)%200),63,199);g.fillStyle='#0002';for(let q=0;q<14;q++)g.fillRect(i*64+(q*29)%60,j*200-((i*83)%200)+(q*47)%190,1,40)}}});
wood.wrapS=wood.wrapT=THREE.RepeatWrapping;wood.repeat.set(2.2,2);
const plane=(w,h)=>grid(1,1,(u,v)=>[(u-.5)*w,(v-.5)*h,0]);
const trim=mat(0xd9d2c4,.7),CEIL=2.55,DOOR=2.08;
const solids=[],climbs=[],tall=[[-.2,5.42,.52,6.1],[.75,5.66,2.72,6.1],[-.92,4.38,-.3,5.66]]; // floor boxes [x0,z0,x1,z1] she cannot walk through; tops she can climb; tall things that stop the camera (fridge, wall cabinets, wardrobe)
// h = height, so the camera can rise over it
const solid=(x0,z0,x1,z1,wall=0,h=.86)=>{const b=[x0,z0,x1,z1];b.wall=wall;b.h=wall?0:h;solids.push(b);return b};
const climb=(name,h,x0,z0,x1,z1)=>climbs.push({name,h,x0,z0,x1,z1});
const wmats={},wm=c=>wmats[c]??=mat(c,.95);
// one wall face at x=at (axis 0) or z=at (axis 2), facing dir, from a to b, with door openings
let trimC=null; // colour of skirting and door frames in a place, when not the usual (11g)
function wallFace(ax,at,dir,a,b,c,ops=[]){const seg=(p,q,y0,y1)=>{if(q-p<.01)return;const m=(p+q)/2,w=q-p,G=plane(w,y1-y0);if(c.isMaterial){const u=G.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*w,y0+u.getY(i)*(y1-y0))}add(G,c.isMaterial?c:wm(c),ax?[m,(y0+y1)/2,at]:[at,(y0+y1)/2,m],{r:ax?[0,dir>0?0:Math.PI,0]:[0,dir*Math.PI/2,0],cast:false});
    if(!y0)add(rbox(ax?w:.02,.1,ax?.02:w,.004),(trimC||trim),ax?[m,.05,at+dir*.01]:[at+dir*.01,.05,m],{cast:false})};
  let s=a;for(const[o,e]of ops){seg(s,o,0,CEIL);seg(o,e,DOOR,CEIL);s=e}seg(s,b,0,CEIL)}
function jamb(ax,at,o,e){const d=.15,t=.05,put=(m,y,w,h)=>add(rbox(ax?w:d,h,ax?d:w,.006),(trimC||trim),ax?[m,y,at]:[at,y,m],{cast:false});put(o+t/2,DOOR/2,t,DOOR);put(e-t/2,DOOR/2,t,DOOR);put((o+e)/2,DOOR-t/2,e-o,t)}
const tile=canvasTex(256,256,(g,w)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#d9cfba':'#8fa79b';g.fillRect(i*64,j*64,63,63)}});tile.wrapS=tile.wrapT=THREE.RepeatWrapping;tile.repeat.set(2.4,2.4);
const HALL=0x4c6b78,KIT=0x93a184,BED=0xa48fd0,floor=(t,x0,z0,x1,z1,r)=>add(plane(x1-x0,z1-z0),mat(0xffffff,r,{map:t}),[(x0+x1)/2,0,(z0+z1)/2],{r:[-Math.PI/2,0,0],cast:false});
const ceil=(x0,z0,x1,z1)=>add(plane(x1-x0,z1-z0),wm(0xb9b4aa),[(x0+x1)/2,CEIL,(z0+z1)/2],{r:[Math.PI/2,0,0],cast:false});
const toKit=[1.30,2.35],toBed=[-2.45,-1.55],inner=[3.35,4.30];
floor(wood,-2.72,-1.45,2.72,3.0,.55);floor(tile,-.25,3.0,2.72,6.1,.5);floor(wood,-3.3,3.0,-.25,6.1,.6);
ceil(-2.72,-1.45,2.72,2.95);ceil(-.2,3.05,2.72,6.1);ceil(-3.3,3.05,-.3,6.1);
wallFace(2,-1.45,1,-2.72,2.72,HALL);wallFace(0,-2.72,1,-1.45,2.95,HALL);wallFace(0,2.72,-1,-1.45,2.95,HALL);wallFace(2,2.95,-1,-2.72,2.72,HALL,[toBed,toKit]);
wallFace(2,3.05,1,-.2,2.72,KIT,[toKit]);wallFace(0,2.72,-1,3.05,6.1,KIT);wallFace(2,6.1,-1,-.2,2.72,KIT);wallFace(0,-.2,1,3.05,6.1,KIT,[inner]);
wallFace(2,3.05,1,-3.3,-.3,BED,[toBed]);wallFace(0,-3.3,1,3.05,6.1,BED);wallFace(2,6.1,-1,-3.3,-.3,BED);wallFace(0,-.3,-1,3.05,6.1,BED,[inner]);
jamb(2,3.0,...toKit);jamb(2,3.0,...toBed);jamb(0,-.25,...inner);
for(const[a,b]of[[-3.4,toBed[0]],[toBed[1],toKit[0]],[toKit[1],2.9]])solid(a,2.95,b,3.05,1);solid(-.3,3.0,-.2,inner[0],1);solid(-.3,inner[1],-.2,6.2,1);
solid(-3.6,-1.8,-2.72,3,1);solid(-3.6,3,-3.3,6.4,1);solid(2.72,-1.8,3.2,6.4,1);solid(-3.6,-1.8,3,-1.45,1);solid(-3.6,6.1,3,6.4,1);
const rugT=canvasTex(512,512,(g,w)=>{g.fillStyle='#d8c7a8';g.fillRect(0,0,w,w);const c=['#b9543f','#d8c7a8','#1f6f70','#d8c7a8','#d99a4e','#d8c7a8'];c.forEach((q,i)=>{g.fillStyle=q;g.beginPath();g.arc(w/2,w/2,w*(.47-i*.07),0,7);g.fill()});for(let i=0;i<5000;i++){g.fillStyle=i%2?'#0001':'#fff1';g.fillRect(Math.random()*w,Math.random()*w,2,2)}});
add(grid(48,3,(u,v)=>{const r=1.08*v,a=u*TAU;return[r*Math.sin(a),.012*(1-Math.pow(v,8)),r*Math.cos(a)]},true).clone(),mat(0xffffff,1,{map:rugT}),[RUG.x,.002,RUG.z],{cast:false});
{const m=scene.children[scene.children.length-1],p=m.geometry.attributes.position,u=m.geometry.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,.5+p.getX(i)/2.16,.5+p.getZ(i)/2.16)}
// L shaped sofa
{const T=mat(0x1b7f7c,.92),D=mat(0x155f60,.95),leg=mat(0x6b4326,.6),b=(s,p,r=.05,puff=0,m=T,rot)=>add(rbox(...s,r,puff),m,p,{r:rot});
  b([2.2,.22,.82],[.37,.21,-.02],.03,0,D);b([.76,.22,.95],[1.09,.21,.80],.03,0,D);
  b([.70,.13,.66],[-.365,.365,.06],.045,.018);b([.72,.13,.66],[.355,.365,.06],.045,.018);b([.74,.13,1.50],[1.09,.365,.48],.045,.018);
  b([2.2,.62,.2],[.37,.47,-.36],.07,0,D);
  b([.72,.40,.16],[-.365,.63,-.245],.07,.03,T,[-.12,0,0]);b([.72,.40,.16],[.355,.63,-.245],.07,.03,T,[-.12,0,0]);b([.72,.40,.16],[1.08,.63,-.245],.07,.03,T,[-.12,0,0]);
  b([.17,.42,.84],[-.80,.42,-.02],.07,0);b([.17,.42,.84],[1.53,.42,-.02],.07,0);
  b([.36,.34,.13],[.62,.60,-.10],.06,.03,mat(0xe8a24c,.95),[-.25,.25,.1]);b([.34,.32,.12],[1.22,.59,-.08],.06,.03,mat(0xc9553f,.95),[-.25,-.3,-.1]);
  for(const[x,z]of[[-.78,-.36],[-.78,.34],[1.5,-.36],[1.4,1.2],[.8,1.2]])add(cyl(.018,.026,.1),leg,[x,0,z]);
}
// popcorn on the chaise
add(lathe([[0,0],[.07,0],[.11,.08],[.105,.082],[.066,.01],[0,.01]]),mat(0xd84f3f,.4),[1.05,.445,.72]);
{const m=mat(0xffe9b0,.9);for(let i=0;i<34;i++){const a=i*2.4,r=.092*Math.sqrt(i/34);add(ball(.017,.014,.017,8),m,[1.05+r*Math.cos(a),.515+.03*(1-r/.1)+(i%3)*.004,.72+r*Math.sin(a)],{cast:false})}}
// TV on the wall and console
const tvC=document.createElement('canvas');tvC.width=640;tvC.height=360;const tvG=tvC.getContext('2d');
const tvT=new THREE.CanvasTexture(tvC);tvT.colorSpace=THREE.SRGBColorSpace;
const black=mat(0x0a0c0e,.35);
add(rbox(2.02,1.16,.05,.015),black,[-.1,1.28,2.90],{cast:false});
add(plane(1.96,1.10),glow(0xffffff,{map:tvT,toneMapped:false}),[-.1,1.28,2.870],{r:[0,Math.PI,0],cast:false,recv:false});
add(rbox(2.2,.34,.34,.02),mat(0x7a5233,.6),[-.1,.27,2.74]);add(rbox(.26,.05,.2,.02),black,[.35,.465,2.72]);add(rbox(.9,.06,.09,.02),black,[-.35,.47,2.72]);
add(ball(.008),glow(0x4fd6ff),[.44,.47,2.617],{cast:false});
// floor lamp
const lamp={on:0};
{const m=mat(0x24282b,.4,{metalness:.6}),x=-1.06,z=-.02;lamp.pole=add(cyl(.011,.011,1.5),m,[x,.02,z]);add(cyl(.15,.14,.025,32),m,[x,0,z]);
  lamp.shade=mat(0xf2dfba,.9,{side:THREE.DoubleSide,emissive:new THREE.Color(0xffb562),emissiveIntensity:0});
  lamp.shade0=add(grid(36,6,(u,v)=>{const r=mix(.21,.14,v);return[r*Math.sin(u*TAU),v*.27,r*Math.cos(u*TAU)]}),lamp.shade,[x,1.40,z],{cast:false});
  lamp.bulb=glow(0x3a3428);lamp.bulb0=add(ball(.036),lamp.bulb,[x,1.50,z],{cast:false});
  lamp.chain=add(cyl(.0025,.0025,.42,6),mat(0xd8b56a,.3,{metalness:.8}),[SWITCH.x+.0,SWITCH.y,SWITCH.z],{cast:false});lamp.knob=add(ball(.012),mat(0xd8b56a,.3,{metalness:.8}),[SWITCH.x,SWITCH.y,SWITCH.z],{cast:false});}
// door wall: door, plug point, charging bat
{const d=mat(0x9a6b45,.6),X=-2.70;add(rbox(.05,2.08,.94,.01),trim,[X,1.04,2.0],{cast:false});add(rbox(.05,2.0,.84,.01),d,[X+.012,1.0,2.0],{cast:false});
  const d2=mat(0x87593a,.6);for(const[y,h]of[[1.46,.78],[.52,.72]])add(rbox(.02,h,.60,.012),d2,[X+.035,y,2.0],{cast:false});
  add(ball(.032),mat(0xd8b56a,.3,{metalness:.8}),[X+.08,1.0,1.67]);
  const w=mat(0xf4f1ea,.5);add(rbox(.018,.10,.17,.008),w,[X-.01,1.36,1.13],{cast:false});for(const z of[1.09,1.17])add(rbox(.014,.05,.026,.005),w,[X+.002,1.36,z],{cast:false,r:[0,0,.12]});
  add(rbox(.018,.10,.13,.008),w,[X-.01,.72,1.02],{cast:false});for(const[y,z]of[[.738,1.02],[.705,1.0],[.705,1.04]])add(ball(.006,.006,.006,8),black,[X+.0005,y,z],{cast:false});
  add(rbox(.05,.05,.05,.01),black,[X+.02,.715,1.02],{cast:false});
}
const cable=add(tube([[-2.665,.715,1.0],[-2.62,.60,.95],[-2.64,.62,.84],[-2.655,.86,.80],[-2.655,.90,.80]],()=>[.0035,.0035],30,6),black);
// bat: origin is the grip, +y points to the head, +z is the face
const bat=new THREE.Group(),batLed=glow(0xff2b1c);
{const Y=mat(0xf4c430,.45),K=mat(0x1d2326,.6),o={to:bat};
  add(tube([[0,-.12,0],[0,-.06,0],[0,0,0],[0,.06,0],[0,.13,0]],t=>[.017-.003*Math.sin(t*9),.014],16,14,[0,0,1]),K,[0,0,0],o);add(ball(.0175,.012,.015),Y,[0,-.12,0],o);
  add(tube([[0,.11,0],[0,.16,0],[0,.215,0]],t=>[mix(.016,.034,t*t),.013],10,14,[0,0,1]),Y,[0,0,0],o);
  add(grid(44,10,(u,v)=>{const a=u*TAU,b=v*TAU,R=1+.075*Math.cos(b);return[.098*R*Math.sin(a),.335+.125*R*Math.cos(a),.0095*Math.sin(b)]},true),Y,[0,0,0],o);
  const mesh=canvasTex(256,320,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#dfe8ea';g.lineWidth=2.2;for(let i=-20;i<40;i++){g.beginPath();g.moveTo(i*14,0);g.lineTo(i*14,h);g.stroke();g.beginPath();g.moveTo(0,i*14);g.lineTo(w,i*14);g.stroke()}g.globalCompositeOperation='destination-in';g.beginPath();g.ellipse(w/2,h/2,w/2,h/2,0,0,7);g.fill()});
  add(plane(.196,.25),mat(0xffffff,.35,{map:mesh,transparent:true,side:THREE.DoubleSide,metalness:.4,alphaTest:.25}),[0,.335,0],{...o,cast:false});
  add(ball(.0055),batLed,[0,.165,.0135],{...o,cast:false});bat.position.copy(BAT);bat.rotation.y=Math.PI/2;scene.add(bat)}
add(rbox(.03,.02,.05,.006),mat(0xd9d2c4,.5),[-2.69,1.27,.8],{cast:false});
// small glow halo helper (faces camera)
const haloT=canvasTex(128,128,(g,w)=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.25,'#fff6');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,w,w)});
const halos=[];function halo(c,s,p,to=scene,op=1){const m=add(plane(s,s),glow(c,{map:haloT,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:op}),p,{cast:false,recv:false,to});halos.push(m);return m}
const ledHalo=halo(0xff3a20,.16,[0,.165,.03],bat),lampHalo=halo(0xffb562,1.3,[-1.06,1.53,-.02],scene,0);
// window with a sleeping city on her left, poster, shelf, plant
{const w=canvasTex(512,512,(g,W,H)=>{const s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#0c1c3a');s.addColorStop(1,'#31486b');g.fillStyle=s;g.fillRect(0,0,W,H);g.fillStyle='#fdf6da';g.beginPath();g.arc(370,120,34,0,7);g.fill();g.fillStyle='#132744';g.beginPath();g.arc(384,110,31,0,7);g.fill();for(let i=0;i<14;i++){const x=i*38-8,h=110+((i*71)%170);g.fillStyle='#0a1424';g.fillRect(x,H-h,36,h);for(let q=0;q<h/20;q++)for(let r=0;r<3;r++)if((i*7+q*5+r*3)%4===0){g.fillStyle='#ffd27a';g.fillRect(x+5+r*10,H-h+8+q*20,5,8)}}});
  add(plane(1.3,1.25),glow(0x8a93a8,{map:w}),[2.70,1.5,.9],{r:[0,-Math.PI/2,0],cast:false,recv:false});
  for(const[p,s]of[[[2.69,2.15,.9],[.05,.05,1.4]],[[2.69,.86,.9],[.08,.05,1.44]],[[2.69,1.5,.23],[.05,1.3,.05]],[[2.69,1.5,1.57],[.05,1.3,.05]],[[2.69,1.5,.9],[.04,1.3,.03]]])add(rbox(...s,.008),trim,p,{cast:false});
  const cur=mat(0x8c4a3e,1,{side:THREE.DoubleSide});for(const s of[-1,1])add(grid(40,2,(u,v)=>[Math.sin(u*34)*.03,v*2.1,(u-.5)*.42]),cur,[2.62,.18,.9+s*.88],{cast:false});
  const art=canvasTex(300,400,(g,W,H)=>{g.fillStyle='#f0e2c4';g.fillRect(0,0,W,H);g.fillStyle='#e2674a';g.beginPath();g.arc(150,165,80,0,7);g.fill();g.fillStyle='#1f6f70';g.beginPath();g.moveTo(0,400);g.lineTo(0,270);g.quadraticCurveTo(80,200,160,270);g.quadraticCurveTo(230,320,300,250);g.lineTo(300,400);g.fill();g.fillStyle='#133f45';g.beginPath();g.moveTo(0,400);g.lineTo(0,340);g.quadraticCurveTo(120,290,300,350);g.lineTo(300,400);g.fill()});
  add(rbox(.66,.86,.03,.008),black,[-.1,1.72,-1.43],{cast:false});add(plane(.60,.80),mat(0xffffff,.8,{map:art}),[-.1,1.72,-1.41],{cast:false});
  add(plane(.36,.48),mat(0xffffff,.8,{map:art}),[-2.70,1.62,.02],{r:[0,Math.PI/2,0],cast:false});add(rbox(.02,.52,.40,.006),black,[-2.715,1.62,.02],{cast:false});
  const pot=mat(0xc46a45,.8),leaf=mat(0x3d7a4a,.7,{side:THREE.DoubleSide});add(lathe([[0,0],[.13,0],[.17,.3],[.15,.3],[.14,.26],[0,.26]]),pot,[2.36,0,-1.08]);
  for(let i=0;i<13;i++){const a=i*2.4,l=.55+(i%4)*.13,b=.22+(i%3)*.13;add(grid(4,10,(u,v)=>{const w1=.075*Math.sin(Math.PI*Math.pow(cl(v),.7))+.003,r=l*b*v*1.1,y=l*1.35*(v-.38*v*v*b*1.6),s=(u-.5)*2*w1;return[r*Math.cos(a)-s*Math.sin(a),y,r*Math.sin(a)+s*Math.cos(a)]}),leaf,[2.36,.25,-1.08])}
}
/* ---- workstation beside the floor lamp ---- */
const oak=mat(0xa9774a,.6),dark=mat(0x23292e,.5),cream=mat(0xe9e2d3,.7),steel=mat(0xb9c0c4,.35);
{const x=-1.98,z=-1.13;add(rbox(1.2,.035,.56,.01),oak,[x,.722,z]);for(const s of[-1,1])add(rbox(.04,.70,.5,.006),dark,[x+s*.55,.35,z]);
  add(rbox(.56,.34,.022,.008),dark,[x-.10,1.03,z-.16]);add(plane(.53,.31),glow(0xffffff,{map:canvasTex(320,190,(g,w,h)=>{g.fillStyle='#1b2838';g.fillRect(0,0,w,h);g.fillStyle='#fff1dc';g.font='700 21px sans-serif';g.fillText('To do',20,34);['Roadmap draft','Reply to emails','Buy mosquito bat','Sleep before 1'].forEach((t,i)=>{g.fillStyle=i===2?'#7fe0b0':'#9fb4c8';g.font='18px sans-serif';g.fillRect(20,52+i*32,14,14);g.fillText(t,46,66+i*32)})})}),[x-.10,1.03,z-.147],{cast:false,recv:false});
  add(rbox(.05,.14,.03,.006),dark,[x-.10,.80,z-.18]);add(rbox(.2,.012,.13,.005),dark,[x-.10,.746,z-.16]);add(rbox(.36,.014,.12,.005),cream,[x-.10,.747,z+.10]);
  add(lathe([[0,0],[.034,0],[.036,.085],[.031,.085],[.029,.01],[0,.01]],16),mat(0xff7a59,.5),[x+.36,.74,z+.05]);for(const[i,c]of[0x1f6f70,0xd99a4e,0xb9543f].entries())add(rbox(.19-.01*i,.026,.14,.004),mat(c,.8),[x+.40,.754+.027*i,z-.15],{r:[0,.1*i,0]});
  add(rbox(.42,.05,.40,.02),dark,[x-.55,.46,z+.62],{r:[0,.5,0]});add(rbox(.40,.42,.04,.018),dark,[x-.64,.75,z+.78],{r:[-.1,.5,0]});add(cyl(.025,.025,.42),steel,[x-.55,.03,z+.62]);add(cyl(.20,.16,.03),dark,[x-.55,0,z+.62]);
  solid(-2.6,-1.45,-1.36,-.84);solid(-2.72,-.72,-2.28,-.26);climb('desk',.74,-2.55,-1.18,-1.40,-.86)}
/* ---- coffee table she can climb ---- */
add(rbox(.92,.05,.52,.018),oak,[.36,.385,1.62]);for(const[x,z]of[[-.38,-.2],[.38,-.2],[-.38,.2],[.38,.2]])add(cyl(.02,.028,.365),oak,[.36+x,0,1.62+z]);add(rbox(.20,.012,.27,.003),mat(0xe8a24c,.7),[.62,.417,1.60],{r:[0,.4,0]});
solid(-.10,1.36,.82,1.88,0,.42);climb('table',.41,-.10,1.36,.82,1.88);
solid(-.90,-.48,1.63,.40);solid(.70,.3,1.48,1.29,0,.55);climb('sofa',.43,-.70,-.14,1.44,.40);solid(-1.22,-.18,-.90,.14,0,0);solid(-1.22,2.56,1.02,2.95,0,.5);solid(2.12,-1.4,2.7,-.84);
/* ---- kitchen ---- */
{const cab=mat(0x2f6f6b,.7),top=mat(0xe4dccb,.4);
  add(rbox(.68,1.78,.64,.035),mat(0xe8edec,.35),[.17,.90,5.76]);add(rbox(.655,.012,.01,.003),dark,[.17,1.18,5.437],{cast:false});for(const[y,h]of[[1.42,.34],[.86,.42]])add(rbox(.025,h,.035,.01),steel,[.43,y,5.42]);
  [[.02,1.52,0xff7a59],[.12,1.40,0xffc23d],[-.02,1.30,0x4aa8ff]].forEach(([x,y,c])=>add(rbox(.05,.05,.012,.004),mat(c,.6),[x,y,5.436],{cast:false}));add(rbox(.13,.17,.006,.002),cream,[.18,1.48,5.436],{cast:false});
  add(rbox(2.16,.84,.54,.01),cab,[1.63,.45,5.82]);add(rbox(2.20,.04,.60,.008),top,[1.63,.885,5.79]);for(let i=0;i<4;i++){add(rbox(.50,.62,.016,.008),mat(0x377d78,.65),[.83+i*.535,.49,5.545],{cast:false});add(rbox(.14,.012,.02,.004),steel,[.83+i*.535,.74,5.53],{cast:false})}
  add(rbox(.58,.012,.44,.005),dark,[1.05,.91,5.80]);for(const[x,z]of[[-.14,-.1],[.14,-.1],[-.14,.1],[.14,.1]])add(lathe([[.05,0],[.075,0],[.075,.012],[.05,.012]],20),steel,[1.05+x,.914,5.80+z]);
  add(lathe([[0,0],[.10,0],[.105,.10],[.098,.10],[.094,.01],[0,.01]],20),mat(0xc9553f,.4),[1.19,.925,5.70]);add(rbox(.5,.02,.36,.01),steel,[2.10,.906,5.80]);add(rbox(.42,.012,.28,.01),dark,[2.10,.912,5.80],{cast:false});add(tube([[2.10,.9,6.0],[2.10,1.18,6.0],[2.10,1.22,5.92],[2.10,1.16,5.86]],()=>[.012,.012],16,8),steel);
  add(rbox(1.32,.60,.32,.01),cab,[2.02,1.80,5.93]);for(let i=0;i<3;i++)add(rbox(.41,.55,.014,.008),mat(0x377d78,.65),[1.60+i*.42,1.80,5.765],{cast:false});add(rbox(.60,.12,.42,.02),steel,[1.05,1.62,5.88]);add(rbox(.26,.62,.24,.01),steel,[1.05,1.95,5.96]);
  solid(-.2,5.42,.52,6.1);solid(.52,5.50,2.72,6.1);
  add(rbox(.90,.045,.70,.02),oak,[1.95,.725,4.35]);for(const[x,z]of[[-.38,-.28],[.38,-.28],[-.38,.28],[.38,.28]])add(rbox(.05,.70,.05,.008),oak,[1.95+x,.35,4.35+z]);
  add(lathe([[0,0],[.07,0],[.14,.07],[.134,.074],[.066,.01],[0,.01]],24),cream,[2.18,.748,4.42]);for(const[i,c]of[0xe2574a,0xf2a83b,0x8dbb4a].entries())add(ball(.038),mat(c,.5),[2.14+i*.045,.80,4.41+(i%2)*.05]);
  add(cyl(.16,.16,.035),mat(0xd99a4e,.7),[1.72,.44,3.82]);for(let i=0;i<4;i++)add(cyl(.013,.016,.44,8),dark,[1.72+.11*Math.cos(i*1.57+.78),0,3.82+.11*Math.sin(i*1.57+.78)]);
  solid(1.50,4.0,2.40,4.70);solid(1.58,3.68,1.86,3.96);climb('dining table',.75,1.50,4.0,2.40,4.70)}
/* ---- bedroom: lavender, a queen bed, tall cupboards and a window full of city ---- */
const bedLamp=glow(0xffd9a0,{side:THREE.DoubleSide}),LAV=0xb9a2ea,cityT=canvasTex(1024,900,(g,W,H)=>{const s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#0b1236');s.addColorStop(.55,'#3b2f73');s.addColorStop(1,'#b0648f');g.fillStyle=s;g.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.25+(i%5)*.12})`;g.fillRect((i*197)%W,(i*89)%(H*.42),2.5,2.5)}g.fillStyle='#fff3d6';g.beginPath();g.arc(790,150,52,0,7);g.fill();
  for(const[n,w,h0,h1,c,on]of[[16,74,300,250,'#2a2660',4],[13,92,190,240,'#1a1846',3],[10,124,90,190,'#0f0f30',2]])for(let i=0;i<n;i++){const h=h0+((i*137+n*31)%h1),x=i*w-20;g.fillStyle=c;g.fillRect(x,H-h,w-6,h);if(i%4===1)g.fillRect(x+w/2-3,H-h-46,5,48);
    for(let y=H-h+14;y<H-8;y+=19)for(let q=0;q<(w-20)/15;q++){const k=(i*7+q*5+(y|0)*3+n)%11;if(k<on+3){g.fillStyle=k%4===0?'#9fe3ff':k%3===0?'#ffb27a':'#ffd98a';g.fillRect(x+8+q*15,y,8,10)}}}});
{const white=mat(0xf6f1fb,.95),lav=mat(LAV,.95),deep=mat(0x7d62b8,.95),pale=mat(0xeee6fa,.6),panel=mat(0xd9cbf3,.6),brass=mat(0xe0b862,.3,{metalness:.7}),cx=-2.10;
  add(rbox(1.70,.24,2.02,.04),deep,[cx,.17,5.04]);add(rbox(1.62,.20,1.94,.08,.015),white,[cx,.38,5.04]);
  for(let i=0;i<6;i++)add(rbox(.292,1.12,.10,.045,.022),lav,[cx-.71+i*.284,.72,6.03]);
  add(rbox(1.72,.15,1.26,.07,.028),lav,[cx,.43,4.70]);add(rbox(1.74,.10,.30,.045,.02),white,[cx,.475,5.24]);add(rbox(1.75,.06,.50,.028,.016),deep,[cx,.495,4.34]);
  for(const x of[-.40,.40]){add(rbox(.70,.20,.42,.09,.05),white,[cx+x,.57,5.76],{r:[.42,0,0]});add(rbox(.60,.18,.36,.08,.05),mat(0xcdbbf2,.95),[cx+x,.60,5.62],{r:[.30,0,0]})}
  add(rbox(.34,.28,.13,.06,.045),deep,[cx,.66,5.44],{r:[.45,0,0]});
  solid(-2.96,4.02,-1.24,6.1,0,.55);climb('bed',.50,-2.88,4.08,-1.32,5.45);
  // bedside table, lamp, book
  add(rbox(.36,.44,.36,.03),pale,[-1.02,.24,5.88]);add(rbox(.30,.15,.012,.006),panel,[-1.02,.34,5.695],{cast:false});add(ball(.012),brass,[-1.02,.34,5.685],{cast:false});
  add(ball(.055,.05,.055),lav,[-1.02,.51,5.90]);add(cyl(.008,.008,.10,8),brass,[-1.02,.55,5.90]);add(grid(28,4,(u,v)=>{const r=mix(.13,.085,v);return[r*Math.sin(u*TAU),v*.17,r*Math.cos(u*TAU)]}),bedLamp,[-1.02,.63,5.90],{cast:false});solid(-1.21,5.68,-.83,6.1,0,.8);
  // cupboards: arched panels, brass handles, crown moulding
  add(rbox(.56,2.12,1.22,.014),pale,[-.60,1.12,5.02]);add(rbox(.54,.09,1.18,.006),deep,[-.60,.045,5.02]);add(rbox(.62,.07,1.30,.025),pale,[-.61,2.21,5.02]);
  for(let i=0;i<3;i++){const z=5.02+(i-1)*.40;add(rbox(.022,1.94,.375,.012),pale,[-.888,1.12,z],{cast:false});add(rbox(.014,.50,.27,.03),panel,[-.902,.48,z],{cast:false});add(rbox(.014,.92,.27,.03),panel,[-.902,1.32,z],{cast:false});add(cyl(.135,.135,.014,28),panel,[-.895,1.76,z],{r:[0,0,Math.PI/2],cast:false});add(rbox(.022,.17,.016,.006),brass,[-.918,1.05,z+(i===1?-.14:.14)],{cast:false})}
  solid(-.92,4.38,-.3,5.66);
  // the window beside the bed
  const X=-3.285,Z=4.82;add(plane(1.36,1.30),glow(0xffffff,{map:cityT}),[X,1.52,Z],{r:[0,Math.PI/2,0],cast:false,recv:false});
  for(const[p,q]of[[[0,2.19,0],[.05,.06,1.48]],[[.03,.85,0],[.12,.05,1.52]],[[0,1.52,-.70],[.05,1.36,.05]],[[0,1.52,.70],[.05,1.36,.05]],[[0,1.52,0],[.03,1.32,.028]],[[0,1.86,0],[.03,.028,1.38]]])add(rbox(...q,.008),pale,[X+p[0],p[1],Z+p[2]],{cast:false});
  const sheer=mat(0xe6dafa,1,{side:THREE.DoubleSide});for(const s of[-1,1])add(grid(44,3,(u,v)=>[Math.sin(u*40)*.022*(1.1-v*.3),v*1.98,(u-.5)*mix(.24,.30,v)]),sheer,[X+.07,.30,Z+s*.72],{cast:false});add(tube([[X+.07,2.30,Z-.92],[X+.07,2.30,Z],[X+.07,2.30,Z+.92]],()=>[.011,.011],4,8,[1,0,0]),brass,[0,0,0],{cast:false});
  // fairy lights over the headboard, one mesh
  {const L=[];for(let i=0;i<22;i++){const t=i/21,x=cx-1.0+2.0*t,y=1.86-.16*Math.abs(Math.sin(t*Math.PI*3));L.push(new THREE.Mesh(ball(.013,.016,.013,8),glow(i%3?0xffe2a8:0xf3c4ff)));L[i].position.set(x,y,6.075)}const m=merged(L,null,glow(0xffffff,{vertexColors:true}));scene.add(m)}
  add(rbox(.02,.92,.40,.01),pale,[-3.28,1.35,3.55],{cast:false});add(plane(.34,.86),mat(0xdfe6fa,.12,{metalness:.3}),[-3.265,1.35,3.55],{r:[0,Math.PI/2,0],cast:false});
  add(grid(48,4,(u,v)=>{const r=1+.03*Math.sin(u*TAU*18);return[.80*v*r*Math.sin(u*TAU),.022*(1-v**8),.42*v*r*Math.cos(u*TAU)]}),mat(0xf1e9fc,1),[-1.75,.002,3.56],{cast:false})}
// the duvet over her when she lies down. Hidden until then
const BX=-1.72,cover=add(grid(44,40,(u,v)=>{const x=(u-.5)*1.78,z=v*1.30,h=.355*Math.exp(-(((x-(BX+2.10))/.29)**4))*mix(.80,1,ss(0,.6,v)),e=ss(.80,.89,Math.abs(x));return[-2.10+x,.525+h+.010*Math.sin(x*17+z*5)*Math.sin(z*9)-e*.26-ss(.04,0,v)*.2,4.06+z]},true),mat(LAV,.95,{side:THREE.DoubleSide}));cover.visible=false;
/* soft contact shade under furniture: far cheaper than real shadows */
const shadeT=canvasTex(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,4,32,32,32);r.addColorStop(0,'#000c');r.addColorStop(.6,'#0006');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(0,0,w,w)}),shades=[];
function shadeUnder(list,to){const pos=[],nor=[],uv=[],idx=[];for(const[x0,z0,x1,z1]of list.filter(s=>!s.wall)){const m=.17,k=pos.length/3;pos.push(x0-m,.008,z1+m,x1+m,.008,z1+m,x0-m,.008,z0-m,x1+m,.008,z0-m);for(let i=0;i<4;i++)nor.push(0,1,0);uv.push(0,0,1,0,0,1,1,1);idx.push(k,k+1,k+2,k+1,k+3,k+2)}
  const m=new THREE.Mesh(geo(pos,nor,idx,uv),glow(0x000000,{map:shadeT,transparent:true,depthWrite:false,opacity:.75}));to.add(m)}
shadeUnder(solids,scene);
/* lights */
const tvL=new THREE.SpotLight(0xbfd4ff,26,8,1.0,.8,2);tvL.position.set(-.1,1.22,2.72);tvL.target.position.set(SX,.95,0);
const lampL=new THREE.SpotLight(0xffc68c,0,8,1.42,.6,2);lampL.position.set(-1.06,1.68,.05);lampL.target.position.set(-.75,0,.95);
for(const l of[tvL,lampL]){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.0006;l.shadow.normalBias=.018;l.shadow.radius=5;l.shadow.camera.near=.08;l.shadow.camera.far=7;scene.add(l,l.target)}
const lampP=new THREE.PointLight(0xffc68c,0,7,2);lampP.position.set(-1.0,1.75,.25);scene.add(lampP);
const moon=new THREE.SpotLight(0x86a9ff,9,8,.8,1,2);moon.position.set(2.1,2.2,-.9);moon.target.position.set(SX,1,0);scene.add(moon,moon.target);
const kitP=new THREE.PointLight(0xfff0d4,0,6.5,2),bedP=new THREE.PointLight(0xffd2a0,0,6.5,2);kitP.position.set(1.2,2.25,4.5);bedP.position.set(-1.7,2.15,4.5);scene.add(kitP,bedP);
const amb=new THREE.HemisphereLight(0x6f8fc0,0x3a2c38,.55);scene.add(amb);


/* Fewer lights and only one shadow while playing. Intro: TV, lamp, moon. Hunt: rooms lit, moon off. */
function lightStage(h){moon.visible=!h;kitP.visible=bedP.visible=!!h;tvL.castShadow=!h;lampL.angle=h?1.0:1.42;kitP.intensity=5;bedP.intensity=4}
bat.updateMatrixWorld(true);bakeGroup(bat,[bat.children.find(c=>c.material===batLed)],.5);
bakeRoom([lamp.pole,cable,lamp.chain,lamp.knob,cover]);
// everything that is only in her own house, so it can be hidden when she works somewhere else (11g)
const homeG=new THREE.Group();for(const c of[...scene.children])if((c.isMesh||c.isGroup)&&c!==bat)homeG.add(c);scene.add(homeG);
// how bright each lamp is while hunting. A place changes these
const LIT={tv:1,lamp:3.3,k:5,b:4,ride:15,amb:1.7};
