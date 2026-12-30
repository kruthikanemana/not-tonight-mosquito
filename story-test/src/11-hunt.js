/* ============================================================
   11. THE HUNT: walk, aim, swing, climb, catch
   Units are metres and seconds. Tune the game from TUNE.
   ============================================================ */
const TUNE={walk:1.25,run:2.7,
  bat:{assist:.75,arm:.95,hit:.27,dodge:.08,wary:.02},     // long reach, but every swing costs a charge. dodge = chance a flying one escapes, wary = a resting one
  hands:{assist:.62,arm:.72,hit:.22,dodge:.14,wary:.06}};  // short reach, never runs out. Nights, kinds and meters: 10b-nights.js
// resting places: position, surface normal, room. Few on purpose: they share these.
const SPOTS=[[-2.71,1.72,.42,1,0,0,'Hall'],[1.05,1.74,-1.44,0,0,1,'Hall'],[1.17,1.72,2.94,0,0,-1,'Hall'],[2.71,1.05,-.45,-1,0,0,'Hall'],[.36,2.54,1.62,0,-1,0,'Hall'],[-1.9,2.54,-.95,0,-1,0,'Hall'],[-1.36,1.6,2.94,0,0,-1,'Hall'],
  [1.95,2.54,4.35,0,-1,0,'Kitchen'],[.17,1.62,5.43,0,0,-1,'Kitchen'],[2.71,1.6,3.6,-1,0,0,'Kitchen'],[-.19,1.75,4.9,1,0,0,'Kitchen'],[.6,1.74,3.06,0,0,1,'Kitchen'],
  [-2.1,2.54,4.75,0,-1,0,'Bedroom'],[-3.29,1.6,3.36,1,0,0,'Bedroom'],[-.31,1.6,3.2,-1,0,0,'Bedroom'],[-.95,1.66,3.06,0,0,1,'Bedroom'],[-2.85,1.68,3.06,0,0,1,'Bedroom']]
  .map(s=>({p:V(s[0],s[1],s[2]),n:V(s[3],s[4],s[5]),room:s[6],by:null}));
const ROOMS={Hall:[0,.9,1.9,1.4],Kitchen:[1.2,4.4,.9,.8],Bedroom:[-1.6,3.9,1.0,.6]};
// the way through each door, from one room to another
const PASS={Hall:{Kitchen:[[1.82,2.65],[1.82,3.4]],Bedroom:[[-2,2.65],[-2,3.4]]},Kitchen:{Hall:[[1.82,3.4],[1.82,2.6]],Bedroom:[[.12,3.82],[-.7,3.82]]},Bedroom:{Hall:[[-2,3.4],[-2,2.6]],Kitchen:[[-.65,3.82],[.2,3.82]]}};
let roomFn=(x,z)=>z<3?'Hall':x>-.25?'Kitchen':'Bedroom',openAir=false;const roomAt=(x,z)=>roomFn(x,z);
// can she see it from where she is? Places without inner walls (openAir) count as one room
const sameRoom=b=>openAir||b.room===roomAt(pl.x,pl.z);
let glide=1,pullDown=9,floatUp=0; // a place can change how she stops, how things fall, and lift her off the floor
let startAt=[-1.0,1.05,.75],queenAt=['Hall',2.45,.9,-1,0]; // where she starts [x,z,yaw], and where the queen comes in [room,x,z,flying to x,z]
const hunt={on:false,kind:'bat',t:0,swings:0,bites:0,over:false,lost:false,blend:1,shake:0,sleep:5,charge:4,chain:0,chainT:0,top:0,healed:false,dark:0,darkTo:0,lit:0,cutAt:0,cutT:0,slow:0,queen:false},pl={x:0,z:0,y:0,vx:0,vz:0,ph:0,surf:null,hop:null,cy:0,cp:.17,aimT:0,dist:2,air:0,lock:null,lockW:0,man:0};
const inp={sx:0,sz:0,ax:0,ay:0,drag:false},K={};let sw=null;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));

/* ---- mosquitoes ---- */
const bugs=[],bugSkin={plain:bugBody.material};for(const[k,c]of[['quick',0x8a2408],['queen',0x7a5200],['tiger',0x5d6b80]]){const m=bugSkin[k]=bugBody.material.clone();m.emissive=new THREE.Color(c);m.emissiveIntensity=.8}
function makeBug(i){const g=new THREE.Group();const b=new THREE.Mesh(bugBody.geometry,bugBody.material);g.add(b);const w=bugWing.map(([m,p,s])=>{const q=new THREE.Group();q.position.copy(p);q.add(new THREE.Mesh(m.geometry,m.material));g.add(q);return[q,s]});const bl=new THREE.Mesh(bellyG,bellyM);bl.position.set(0,-.0012,-.0085);bl.visible=false;g.add(bl);g.visible=false;scene.add(g);return{g,w,bl,full:0,down:false,i,body:b,kind:'plain',hp:1,hurt:0,path:null,p:V(),v:V(),st:'off',t:0,spot:null,seed:i*7.3}}
const breed=(b,k='plain')=>{b.kind=k;b.name='';b.name=newName(k);b.nem=b.bit=b.fed=b.down=false;fill(b,0);b.yw=undefined;b.w.forEach(([w])=>w.visible=true);b.hp=KINDS[k].hp;b.hurt=0;b.path=null;b.body.material=bugSkin[k];b.g.scale.setScalar(KINDS[k].size)};
const QUEEN=10;for(let i=0;i<=QUEEN;i++)bugs.push(makeBug(i)); // the last one is kept for the queen
// the queen wears a very small crown
const crown=add(grid(20,2,(u,v)=>{const a=u*TAU,r=.0030+.0006*v,h=v*(.0022+.0016*Math.abs(Math.cos(a*2.5)));return[r*Math.sin(a),h,r*Math.cos(a)]}),mat(0xffd257,.25,{metalness:.5,emissive:new THREE.Color(0xb87a00),emissiveIntensity:.7,side:THREE.DoubleSide}),[0,.0022,.0078],{to:bugs[QUEEN].g,cast:false});
const ringT=canvasTex(128,128,(g,w)=>{g.strokeStyle='#fff';g.lineWidth=9;g.setLineDash([50,24]);g.beginPath();g.arc(64,64,54,0,7);g.stroke()});
const ring=halo(0xffffff,.17,[0,-9,0],scene,0);ring.material.map=ringT;ring.material.depthTest=false;ring.renderOrder=8;
const flash=halo(0xbfe6ff,.8,[0,-9,0],scene,0);
const spN=26,spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.Float32BufferAttribute(new Array(spN*6).fill(0),3));const spark=new THREE.LineSegments(spG,new THREE.LineBasicMaterial({color:0xcfeaff,transparent:true}));spark.frustumCulled=false;spark.visible=false;scene.add(spark);let spT=0;const spP=V();
const sitQ=n=>{const y=n.clone(),x=Math.abs(n.y)>.5?V(1,0,0):V(0,1,0).cross?V().crossVectors(n,V(0,1,0)).normalize():V(1,0,0),z=V().crossVectors(x,y);return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))};
const letGo=b=>{if(b.spot){b.spot.by=null;b.spot=null}},takeOff=(b,t=3+Math.random()*3)=>{letGo(b);b.st='fly';b.t=t},
  goRoom=(b,r)=>{letGo(b);b.st='move';b.t=9;b.to=r;b.path=PASS[b.room][r].map(q=>V(q[0],1.62,q[1]))};
function bugStep(b,dt){if(b.st==='off')return;const R=ROOMS[b.room],t=T+b.seed,N=NIGHTS[night],D=KINDS[b.kind];b.t-=dt;b.hurt=Math.max(0,b.hurt-dt);
  if(b.st==='dead'){fallStep(b,dt);if(b.t<0){b.g.visible=false;b.st='off'}return}
  if(chap.on){if(!chap.roam)darkBug(b,dt);return}
  const near=Math.hypot(b.p.x-pl.x,b.p.z-pl.z),here=sameRoom(b),sp=Math.hypot(pl.vx,pl.vz);
  if(b.st==='sit'){sitFx(b,b.spot.n);b.g.quaternion.slerp(sitQ(b.spot.n),1-Math.exp(-dt*9));
    if(here&&near<.7&&sp>2){takeOff(b);b.v.add(V(0,.4,0))}else if(b.t<0)takeOff(b);return}
  b.down=false;let c,k=11;
  if(b.st==='fly'){c=V(R[0]+R[2]*Math.sin(t*.53*D.sp)*Math.cos(t*.21),1.55+.35*Math.sin(t*.8),R[1]+R[3]*Math.sin(t*.44+1));
    if(b.t<0&&!hunt.over){const mine=roomAt(pl.x,pl.z),r=Math.random();
      if(here&&bugs.filter(q=>q.st==='tease').length<N.pack&&r<(b.kind==='queen'?.8:N.bold)){b.st='tease';b.t=(b.kind==='queen'?Math.min(3,N.circle||3):N.circle||4.6)+N.dive;b.warned=false}
      else if(Math.random()<N.roam){const o=Object.keys(PASS[b.room]);goRoom(b,!here&&Math.random()<.6?mine:o[Math.random()*2|0])}
      else{const f=SPOTS.filter(s=>s.room===b.room&&!s.by);if(b.kind!=='queen'&&f.length){b.spot=f[Math.random()*f.length|0];b.spot.by=b;b.st='land';b.t=9}else b.t=2}}}
  else if(b.st==='move'){k=17;c=b.path[0].clone();if(Math.hypot(b.p.x-c.x,b.p.z-c.z)<.24)b.path.shift();if(!b.path.length||b.t<0){b.room=b.path.length?roomAt(b.p.x,b.p.z):b.to;b.st='fly';b.t=1.5+Math.random()*2.5;hud();return}}
  else if(b.st==='tease'){if(!here||hunt.over){takeOff(b);return}
    // circles her face, then dives for the neck from the camera's open side, so it can be seen. A swing during the dive is a perfect hit
    if(b.t<N.dive&&near<1.0){k=30;const q=1-cl(b.t/N.dive);c=body(-mix(.34,.17,q)+.05*(1-q)*Math.sin(t*6),1.43,mix(.44,.20,q));if(!b.warned){b.warned=true;if(night===0&&hunt.t<40)hint(touch?'Now! Tap '+$('bHit').textContent+' before the ring closes.':'Now! Press Space before the ring closes.',1500)}}
    else{k=16;c=body(-.14+.34*Math.sin(t*1.25*D.sp),1.38+.16*Math.sin(t*1.8),.50+.10*Math.sin(t*2.2))}
    if(b.t<0){if(near<.8&&!(sw&&sw.b===b&&!sw.miss&&!sw.dud))bitten(b);takeOff(b,4)}}
  else{c=b.spot.p.clone().addScaledVector(b.spot.n,.024);k=20;if(b.p.distanceTo(c)<.07||b.t<0){b.st='sit';b.p.copy(b.spot.p).addScaledVector(b.spot.n,.024);b.v.set(0,0,0);b.t=((b.spot.n.y<0?5:9)+Math.random()*6)*(N.circle||4.6)/4.6;return}}
  c.add(jink(t,b.st==='land'?.02:.075));b.v.addScaledVector(c.sub(b.p),k*dt).multiplyScalar(Math.exp(-dt*5));const vl=b.v.length(),mx=(b.st==='tease'?1.1:b.st==='move'?1.25:b.st==='land'&&b.p.distanceTo(c)<.35?.5:1.5)*D.sp*mix(1,AIR.full,b.full);if(vl>mx)b.v.multiplyScalar(mx/vl);b.p.addScaledVector(b.v,dt);
  b.g.position.copy(b.p);faceFly(b,dt);wingsDo(b.w,true)}
const diving=b=>b.st==='tease'&&b.t<NIGHTS[night].dive&&b.warned;
const alive=()=>bugs.filter(b=>b.st!=='off'&&b.st!=='dead');
function sZap(){noise(.03,3800,2.4,'highpass');for(let i=1;i<7;i++)setTimeout(()=>noise(.02+Math.random()*.03,2500+Math.random()*3500,1.5,'highpass'),i*24+Math.random()*14);
  if(AC){const n=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type='square';o.frequency.setValueAtTime(150,n);o.frequency.linearRampToValueAtTime(95,n+.17);g.gain.setValueAtTime(.22,n);g.gain.exponentialRampToValueAtTime(.001,n+.19);o.connect(g);g.connect(master);o.start(n);o.stop(n+.2)}}
function zapFx(b){const zap=hunt.kind==='bat'&&!gear.hitting;spP.copy(b.p);if(zap){sZap();smoke(b.p);spT=.30;spark.visible=true;hunt.shake=.028;hunt.lit=1;hunt.charge=Math.min(hunt.cap,hunt.charge+1);try{touch&&navigator.vibrate&&navigator.vibrate(35)}catch(e){}}else{sSlap();hunt.shake=.012}
  flash.position.copy(b.p);flash.material.color.set(zap?0xbfe6ff:0xffe2b0);tween(.32,k=>flash.material.opacity=(1-k)*(zap?1:.35),t=>t)}
function kill(b){if(chap.roam){zapFx(b);roamKill(b);return}const perfect=diving(b)||!!(sw&&sw.perfect);zapFx(b);letGo(b);
  // the queen takes three hits and leaves the room after each one
  if(--b.hp>0&&b.kind!=='queen'){b.hurt=.7;takeOff(b);b.v.set((Math.random()-.5)*2.4,.8,(Math.random()-.5)*2.4);vitals();hud();hint('Tough one. Hit it again!',1300);return}
  if(b.hp>0){b.hurt=1;const o=Object.keys(PASS[b.room]);goRoom(b,o[Math.random()*2|0]);b.v.set((Math.random()-.5)*2,1,(Math.random()-.5)*2);vitals();hud();hint(b.hp===2?'She felt that. She went to the '+b.to.toLowerCase()+'.':'One more hit!',1800);return}
  hunt.kills++;duelKill();count('kills');if(b.kind==='queen')count('queens');hunt.slow=.09;b.st='dead';b.t=3.5;dieFx(b,hunt.kind==='bat'&&!gear.hitting);const left=alive().length,c=chainUp(perfect);hud();
  if(!left&&hunt.queen){hunt.queen=false;hunt.due=true;wait(1.4).then(()=>{hunt.due=false;if(hunt.on&&!hunt.over)queenIn()});hunt.wait=true;killLine(b,left,c);hint('Silence. Wait.',1300)}
  else if(left&&!hunt.rested&&!skipQuiet&&hunt.kills>=QUIET){hunt.rested=true;hunt.wait=true;hint(killLine(b,left,c),900);wait(1.1).then(()=>{if(hunt.due||bugs[QUEEN].st==='fly'&&!hunt.over)return;hunt.wait=false;if(!hunt.on||hunt.over)return;if(alive().length)interlude();else win()})}
  else if(!left&&!hunt.wait&&!endless()){killLine(b,left,c);win()}else hint(killLine(b,left,c),c?1700:1300)}
function queenIn(){const b=bugs[QUEEN];hunt.wait=false;breed(b,'queen');b.room=queenAt[0];b.p.set(queenAt[1],1.7,queenAt[2]);b.v.set(queenAt[3],0,queenAt[4]);b.st='fly';b.t=2.5;b.g.visible=true;hunt.shake=.03;tone(70,1.1,.3,'sawtooth',0,46);hud();hint('The queen. Three hits, and she bites twice as hard.',3000)}

/* ---- striking ---- */
const shoulder=S=>wp(bones['uarm'+S]);
const aimPoint=()=>{const A=aimBase(),k=lockOn();if(!k)return A;const s=hunt.kind==='bat'?shoulder('R'):shoulder('R').lerp(shoulder('L'),.5),d=k.p.clone().sub(s),L=TUNE[hunt.kind].arm*.9;if(d.length()>L)d.setLength(L);return A.lerp(s.add(d),pl.lockW)};
// auto aim: with no aiming input, hands and eyes follow the nearest mosquito in the room
function lockOn(){const b=pl.lock;return b&&!hunt.over&&b.st!=='dead'&&b.st!=='off'?b:null}
function autoAim(dt){if(chap.on&&!chap.roam){pl.lock=null;return}pl.man=Math.max(0,(pl.man||0)-dt);let m=null,md=1.7;if(!pl.man&&!hunt.over)for(const b of alive()){if(b.hurt>0||!sameRoom(b)&&b.st!=='tease')continue;const d=Math.hypot(b.p.x-pl.x,b.p.z-pl.z)-(diving(b)?1:0)-(b===pl.lock?.25:0);if(d<md){md=d;m=b}}
  if(!sw)pl.lock=m;pl.lockW+=((lockOn()?1:0)-pl.lockW)*(1-Math.exp(-dt*9));if(pl.man||hunt.over)return;if(m)pl.aimT=Math.max(pl.aimT,.25);const y=m?m.p.y-pl.y-1.37:0,ay=m?cl(y>0?y/.73:y/.9,-1,1):0,k=1-Math.exp(-dt*6);inp.ay+=(ay-inp.ay)*k;inp.ax+=(0-inp.ax)*k}
const aimBase=()=>{const a=TUNE[hunt.kind],up=Math.max(0,inp.ay),dn=Math.max(0,-inp.ay),bt=hunt.kind==='bat';return body(-inp.ax*(bt?.62:.42)-(bt?.06:0),.05+(inp.ay>=0?mix(1.32,bt?2.10:1.82,up):mix(1.32,.42,dn)),bt?mix(.74,.34,up):mix(.50,.22,up))};
const reachable=(b)=>{const a=TUNE[hunt.kind],s=hunt.kind==='bat'?shoulder('R'):shoulder('R').lerp(shoulder('L'),.5),d=b.p.clone().sub(s),f=bdir(0,0,1);return d.length()<a.arm&&(d.x*f.x+d.z*f.z)>-.05};
function candidate(){const A=aimPoint(),a=TUNE[hunt.kind];let m=null,md=a.assist;for(const b of alive()){if(b.hurt>0)continue;const d=b.p.distanceTo(A)*(diving(b)?.6:1);if(d<md&&reachable(b)){md=d;m=b}}return m}
function strike(type){if(chap.free){if(hunt.on&&!hunt.over&&(!chap.free.cam||chap.free.st==='nose'))chap.free.press?.();return}if(chap.on&&!chap.roam){if(hunt.on)darkHit(type);return}if(!hunt.on||hunt.over||sw||pl.hop||gearBusy())return;pl.aimT=1.4;hunt.swings++;const b=candidate(),bt=hunt.kind==='bat',dud=bt&&hunt.charge<.999;if(bt&&!dud)hunt.charge-=1;sw={type,b,t:0,done:false,C:b?b.p.clone():aimPoint(),clap:!bt&&type==='hit'&&!(b&&b.st==='sit'),dud,perfect:!!b&&diving(b)};
  if(dud){sDud();hunt.hold=1.3;hint('Empty. Stop swinging so it can charge.',1300)}vitals();
  if(chap.roam)roamSwing();sSwish();if(b&&!dud){const c=TUNE[hunt.kind],sit=b.st==='sit';if(Math.random()<Math.min(.6,(sit?c.wary:c.dodge*(sw.perfect?.2:b.st==='tease'?1.8:1))*NIGHTS[night].dodge*KINDS[b.kind].dodge)){const n=sit?b.spot.n.clone().multiplyScalar(1.4):strikeDir().multiplyScalar(1.7);if(sit)takeOff(b);b.v.add(n.add(V((Math.random()-.5)*1.4,.5,(Math.random()-.5)*1.4)));sw.miss=true}}hud()}
const TA=.13,TB=.27,TC=.36,TE=.62;
function phase(){if(!sw)return{off:0,w:0};const t=sw.t,hit=sw.type==='hit';let off;if(t<TA)off=mix(0,-.36,ease(t/TA));else if(t<TB)off=mix(-.36,hit?0:.36,((t-TA)/(TB-TA))**1.4);else if(t<TC)off=hit?0:.36;else off=mix(hit?0:.36,0,ease(cl((t-TC)/(TE-TC))));return{off,w:t<TA?ss(0,TA,t):1-ss(TC,TE,t)}}
const strikeDir=()=>sw?(sw.type==='hit'?bdir(0,-.08,1):bdir(sw.type==='left'?1:-1,0,0)):bdir(0,0,1);
const mixH=(a,b,k)=>{const n=(q,r)=>q.clone().lerp(r,k).normalize(),o=mk(a.p.clone().lerp(b.p,k),n(a.F,b.F),n(a.P,b.P),n(a.pole,b.pole),a.curl.map((c,i)=>mix(c,b.curl[i],k)),mix(a.th,b.th,k));if(a.U&&b.U){o.U=n(a.U,b.U);o.N=n(a.N,b.N)}return o};
// solve a one handed tool: len = palm to striking point
function toolHand(S,len,curl,th){const s=S==='R'?-1:1,{off,w}=phase(),D=strikeDir(),bt=len>.2,sh=shoulder(S),P0=aimPoint().lerp(sw?sw.C:aimPoint(),w).addScaledVector(D,off).addScaledVector(bdir(0,0,1),-(sw&&sw.type!=='hit'?.35*off*off*4*.5:0));
  const U=P0.clone().sub(sh).normalize().multiplyScalar(.75).add(V(0,bt?.45:.6,0)).addScaledVector(D,off*.9).normalize();
  let N=bt?bdir(-s,0,.25):(sw&&sw.type==='hit'?bdir(0,0,1):bdir(-s,0,.35));N.addScaledVector(U,-N.dot(U)).normalize();const F=bt?V().crossVectors(N,U).multiplyScalar(s<0?1:-1).normalize():U.clone();
  const p=bt?P0.clone().addScaledVector(U,-len).addScaledVector(F,-.074).addScaledVector(N,-.026):P0.clone().addScaledVector(F,-len).addScaledVector(N,-.018),d=p.clone().sub(sh);if(d.length()>.452)p.copy(sh).addScaledVector(d.normalize(),.452);
  const h=mk(p,F,N,bdir(s*.8,-.75,-.25),curl,th);if(bt){h.U=U;h.N=D.clone().lerp(bdir(.75,0,.65),1-w).normalize()}return h}
const jog=S=>{const s=S==='L'?1:-1,sp=Math.hypot(pl.vx,pl.vz),a=ss(.1,1.2,sp),r=ss(1.5,2.6,sp),q=Math.sin(pl.ph*TAU+(s>0?Math.PI:0)-.4),h=rest(s)();h.p.add(bdir(-s*.05*r,.16*r+a*.03*Math.abs(q)+.09*r*q,a*(.17+.06*r)*q+.10*r));h.F.lerp(bdir(-s*.25,.15,1),r*.8).normalize();h.curl=h.curl.map(c=>mix(c,1.2,r));return h};
const guard=s=>{const h=mk(body(s*.17,1.20+.01*Math.sin(T*2),.27),bdir(-s*.15,.75,.6),bdir(-s,0,.1),bdir(s*.9,-.8,-.1),[.3,.3,.35,.4],.3);return h};
let aimW=0;
function huntHand(S){return()=>{const s=S==='L'?1:-1;if(S==='L'&&gearBusy())return gearArm();
  if(hunt.kind==='bat')return S==='R'?mixH(toolHand('R',.335,[1.25,1.3,1.35,1.4],.9),(()=>{const h=jog('R');h.p.add(bdir(0,.30,.20));h.F=bdir(.1,.1,1);h.P=bdir(1,0,0);h.U=bdir(-.12,1,.35).normalize();h.N=bdir(.8,0,.6);h.curl=[1.25,1.3,1.35,1.4];h.th=.9;return h})(),(1-aimW)*ss(.3,1.4,Math.hypot(pl.vx,pl.vz))):mixH(jog('L'),guard(1),aimW*.55);
  let a;if(sw&&sw.clap){const{w}=phase(),t=sw.t,g=t<TA?mix(.11,.27,ease(t/TA)):t<TB?mix(.27,.002,((t-TA)/(TB-TA))**1.6):t<TC?.002:mix(.002,.11,ease(cl((t-TC)/(TE-TC)))),sh=shoulder(S),C=aimPoint().lerp(sw.C,w),F=C.clone().sub(sh).normalize().multiplyScalar(.8).add(V(0,.5,0)).normalize(),p=C.clone().addScaledVector(F,-.092).addScaledVector(bdir(s,0,0),g+.012),d=p.clone().sub(sh);if(d.length()>.452)p.copy(sh).addScaledVector(d.normalize(),.452);a=mk(p,F,bdir(-s,0,0),bdir(s*.9,-.85,-.1),[.10,.08,.10,.14],.05)}
  else{const act=sw&&(sw.type==='right'?S==='L':S==='R');if(act)a=toolHand(S,.092,[.10,.08,.10,.14],.05);else{const C=aimPoint(),sh=shoulder(S),F=C.clone().sub(sh).normalize().multiplyScalar(.7).add(V(0,.6,0)).normalize(),p=C.addScaledVector(F,-.092).addScaledVector(bdir(s,0,0),.12),d=p.clone().sub(sh);if(d.length()>.45)p.copy(sh).addScaledVector(d.normalize(),.45);a=mk(p,F,bdir(-s,0,0),bdir(s*.9,-.85,-.1),[.12,.10,.12,.16],.08)}}
  return mixH(jog(S),a,Math.max(aimW,1-ss(.2,1.2,Math.hypot(pl.vx,pl.vz))*.9))}}
function tipPoint(){if(hunt.kind==='bat')return V(0,.335,0).applyQuaternion(bat.quaternion).add(bat.position);const f=S=>hand[S].out.p.clone().addScaledVector(hand[S].out.F,.092);return sw.clap?f('L').lerp(f('R'),.5):f(sw.type==='right'?'L':'R')}
function strikeStep(dt){if(!sw)return;sw.t+=dt;if(sw.b&&sw.b.st!=='dead'&&sw.b.st!=='off'&&!sw.miss&&!sw.dud&&sw.t<TB)sw.C.lerp(sw.b.p,1-Math.exp(-dt*30));
  const from=sw.clap||sw.type==='hit'?TB-.02:TA+.03;if(!sw.done&&sw.t>=from&&sw.t<=TB+.05){const p=tipPoint(),r=TUNE[hunt.kind].hit;for(const b of alive())if(!b.hurt&&b.p.distanceTo(p)<r*(b.kind==='queen'?1.25:1)){sw.done=true;if(sw.dud){takeOff(b);b.v.y+=1.2}else kill(b);break}}
  if(!sw.snd&&sw.t>=TB&&!sw.done&&(sw.clap||hunt.kind==='hands'||sw.type==='hit')){sw.snd=1;noise(.08,hunt.kind==='bat'?300:1300,.7)}
  if(!sw.air&&sw.t>TB+.05){sw.air=true;if(!sw.done)airPush(sw.C,hunt.kind==='bat')}
  if(!sw.br&&sw.t>=TB&&!sw.dud){sw.br=true;smash(tipPoint())}
  if(sw.t>=TE){if(!sw.done&&!sw.b&&hunt.chain){hunt.chain=0;hunt.healed=false;vitals()}if(!sw.done)for(const b of alive())if(b.p.distanceTo(sw.C)<.9&&b.st==='sit')takeOff(b);sw=null}}

/* ---- moving ---- */
function push(p,r=.19){for(let k=0;k<2;k++)for(const b of solids){const cx=cl(p.x,b[0],b[2]),cz=cl(p.z,b[1],b[3]),dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);if(d>=r)continue;
    if(d>1e-5){p.x=cx+dx/d*r;p.z=cz+dz/d*r}else{const e=[p.x-b[0],b[2]-p.x,p.z-b[1],b[3]-p.z],i=e.indexOf(Math.min(...e));if(i===0)p.x=b[0]-r;else if(i===1)p.x=b[2]+r;else if(i===2)p.z=b[1]-r;else p.z=b[3]+r}}return p}
const free=(x,z)=>!solids.some(b=>x>b[0]-.2&&x<b[2]+.2&&z>b[1]-.2&&z<b[3]+.2);
function nearClimb(){if(chap.on)return null;let m=null,md=.48;for(const c of climbs){const d=Math.hypot(pl.x-cl(pl.x,c.x0,c.x1),pl.z-cl(pl.z,c.z0,c.z1));if(d<md){md=d;m=c}}return m}
function hop(){if(pl.hop||sw||hunt.over)return;let to,surf=null;const M=.17;
  if(!pl.surf){const c=nearClimb();if(!c)return;surf=c;to=V(cl(pl.x,c.x0+M,c.x1-M),c.h,cl(pl.z,c.z0+M,c.z1-M))}
  else{let best=9;for(let a=0;a<24;a++)for(let r=.3;r<1.5;r+=.1){const an=pl.cy+a/24*TAU,x=pl.x+Math.sin(an)*r,z=pl.z+Math.cos(an)*r;if(free(x,z)){const c=r+Math.abs(wrap(an-pl.cy))*.12;if(c<best){best=c;to=V(x,0,z)}break}}if(!to)return}
  pl.hop={t:0,a:V(pl.x,pl.y,pl.z),b:to,surf};pl.vx=pl.vz=0;sCloth()}
const HH=.872;let crouch=0;
function footIdle(F,home,yaw,other,dt){if(F.i){F.i.t+=dt/.24;const k=Math.min(1,F.i.t);F.p.copy(F.i.a).lerp(home,ss(0,1,k));F.p.y+=.05*Math.sin(Math.PI*k);F.y=F.i.y+wrap(yaw-F.i.y)*k;F.pitch=0;if(k>=1){F.i=null;sStep()}}
  else if((F.p.distanceTo(home)>.075||Math.abs(wrap(F.y-yaw))>.45)&&!other.i)F.i={t:0,a:F.p.clone(),y:F.y}}
function play(dt){hunt.t+=hunt.over?0:dt;
  // aim: arrow keys or the hand pad
  const kx=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),ky=(K.ArrowUp?1:0)-(K.ArrowDown?1:0);if((kx||ky)&&!chap.on){inp.ax=cl(inp.ax+kx*dt*2.4,-1,1);inp.ay=cl(inp.ay+ky*dt*2.0,-1,1);pl.aimT=1.4;pl.man=1.6}autoAim(dt);pl.aimT=Math.max(0,pl.aimT-dt);
  let mx=inp.sx+(K.KeyD?1:0)-(K.KeyA?1:0),mz=inp.sz+(K.KeyW?1:0)-(K.KeyS?1:0),ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml;ml=1}if(walking()){mx=cl(mx+(K.ArrowRight?1:0)-(K.ArrowLeft?1:0),-1,1);mz=cl(mz+(K.ArrowUp?1:0)-(K.ArrowDown?1:0),-1,1);ml=Math.hypot(mx,mz);if(ml>1){mx/=ml;mz/=ml;ml=1}}if(chap.lock||chap.free&&chap.free.cam)ml=mx=mz=0;if(hunt.over)ml=mx=mz=0;
  const running=(K.ShiftLeft||K.ShiftRight||!chap.on&&Math.hypot(inp.sx,inp.sz)>.93)&&!pl.surf&&!sw,top=running?TUNE.run*(perk('shoes')?1.2:1):(chap.roam?ROAM.walk:chap.free?ROAM.walk*chap.free.speed:TUNE.walk)*(perk('shoes')?1.2:1)*(pl.surf?.6:1)*(sw?.4:1),f=[Math.sin(pl.cy),Math.cos(pl.cy)],r=[-Math.cos(pl.cy),Math.sin(pl.cy)];
  let floorY=(pl.surf?pl.surf.h:0)+floatUp;
  if(pl.hop){const h=pl.hop;h.t+=dt;const c=.16,j=.36,l=.20,k=cl((h.t-c)/j),dy=h.b.y-h.a.y;crouch=h.t<c?.17*ss(0,c,h.t):h.t<c+j?mix(.17,.05,k):.17*(1-ss(0,l,h.t-c-j));
    pl.x=mix(h.a.x,h.b.x,k);pl.z=mix(h.a.z,h.b.z,k);pl.y=h.a.y+dy*k+(.22+Math.abs(dy)*.35)*4*k*(1-k)*(dy<0?.55:1);const dx=h.b.x-h.a.x,dz=h.b.z-h.a.z;if(Math.hypot(dx,dz)>.08)P.yaw+=wrap(Math.atan2(dx,dz)-P.yaw)*(1-Math.exp(-dt*10));
    const pc=V(pl.x,pl.y,pl.z);for(const[S,s]of[['L',1],['R',-1]]){const F=feet[S];F.i=null;F.sw=false;if(k>0)F.p.copy(pc).add(bdir(s*.10,.085+.13*Math.sin(Math.PI*k),.02));F.y=P.yaw+s*.1;F.pitch=.4*Math.sin(Math.PI*k)}
    if(k>=1&&!h.land){h.land=1;sStep();noise(.10,130,.8,'lowpass');pl.surf=h.surf;if(h.surf)rattle(pl,.5)}if(h.t>c+j+l){pl.hop=null;crouch=0}floorY=pl.y}
  else{const g=1-Math.exp(-dt*(ml?9:12)*(NIGHTS[night].ice?.16:glide));pl.vx+=((f[0]*mz+r[0]*mx)*top-pl.vx)*g;pl.vz+=((f[1]*mz+r[1]*mx)*top-pl.vz)*g;const q=V(pl.x+pl.vx*dt,0,pl.z+pl.vz*dt);
    if(pl.surf){const c=pl.surf,M=.15;q.x=cl(q.x,c.x0+M,c.x1-M);q.z=cl(q.z,c.z0+M,c.z1-M)}else push(q);
    pl.vx=(q.x-pl.x)/dt;pl.vz=(q.z-pl.z)/dt;pl.x=q.x;pl.z=q.z;pl.y=floorY}
  const sp=Math.hypot(pl.vx,pl.vz),vh=Math.atan2(pl.vx,pl.vz),aiming=pl.aimT>0||sw,rn=ss(1.5,2.5,sp),am=ss(.12,.9,sp);aimW+=((aiming?1:0)-aimW)*(1-Math.exp(-dt*10));
  if(!pl.hop){const lk=lockOn(),want=gear.arm>0?gear.yaw:chap.free&&chap.free.on?pl.cy:lk&&lk.st!=='tease'&&!pl.man?Math.atan2(lk.p.x-pl.x,lk.p.z-pl.z):aiming?pl.cy:sp>.15?vh:null;if(want!==null)P.yaw+=wrap(want-P.yaw)*(1-Math.exp(-dt*(aiming?11:9)))}
  if(!inp.drag&&(!aiming||pl.lock)&&sp>.35){const d=wrap(vh-pl.cy);if(Math.abs(d)<2.2)pl.cy+=d*dt*1.15}
  // feet: planted while the body passes over them, then swing to where the body will be
  const st=.80+.42*sp,sf=mix(.42,.60,rn);if(sp>.12&&!pl.hop){pl.ph+=sp*dt/st;for(const[S,s,o]of[['L',1,.5],['R',-1,0]]){const F=feet[S],q=((pl.ph+o)%1+1)%1;F.i=null;
      if(q<sf){const k=q/sf;if(!F.sw){F.sw=true;F.from=F.p.clone();F.fy=F.y}const lead=((1-sf)*.5+(1-k)*sf)*st/sp,h=V(pl.x+pl.vx*lead,floorY+.085,pl.z+pl.vz*lead).add(bdir(s*.08,0,0)),e=ss(0,1,k);F.p.copy(F.from).lerp(h,e);F.p.y=floorY+.085+(.07+.10*rn)*Math.sin(Math.PI*k);F.y=F.fy+wrap(P.yaw-F.fy)*e;F.pitch=(.5+.4*rn)*Math.sin(TAU*k)}
      else if(F.sw){F.sw=false;F.p.y=floorY+.085;F.pitch=0;sStep()}}}
  else if(!pl.hop){for(const[S,s,O]of[['L',1,'R'],['R',-1,'L']]){const F=feet[S];if(F.sw){F.sw=false;F.i={t:.4,a:F.p.clone(),y:F.y}}footIdle(F,V(pl.x,floorY+.085,pl.z).add(bdir(s*.10,0,s*.02)),P.yaw+s*.12,feet[O],dt)}}
  // body follows: bob, lean, twist, look up
  const a=pl.ph*TAU,sm=1-Math.exp(-dt*9),up=Math.max(0,inp.ay)*aimW,dn=Math.max(0,-inp.ay)*aimW,tip=sw&&sw.C.y-pl.y>1.95?.05:.04*ss(.7,1,up);
  const L=(k,v)=>P[k]+=(v-P[k])*sm;P.hip.set(pl.x,pl.y+HH-crouch-.035*rn-.10*dn+tip+am*(.012+.018*rn)*Math.cos(2*a+.6),pl.z);P.hip.add(bdir(.014*am*Math.sin(a+.2),0,-.10*dn));P.sit=0;
  const pw=sw?phase():{off:0,w:0},tw=sw&&sw.type!=='hit'?pw.off*(sw.type==='left'?1.1:-1.1):0;
  L('pitch',.02+.05*am+.12*rn+.42*dn+crouch*1.6);L('sp',.04+.06*rn-.24*up+.34*dn+(sw&&sw.type==='hit'?.10*pw.w:0));L('roll',.03*am*Math.sin(a));L('sr',-.045*am*Math.sin(a));P.sy+=((-inp.ax*.38*aimW+tw-.15*am*Math.sin(a)*(1-aimW))-P.sy)*(1-Math.exp(-dt*18));
  // eyes on the nearest mosquito, if there is one
  let nb=null,nd=chap.roam?6:2.3;for(const b of alive()){const d=b.p.distanceTo(P.hip);if(d<nd&&sameRoom(b)){nd=d;nb=b}}
  look.speed=9;const lt=nb?nb.p:aimW>.3?aimPoint():body(0,1.45,2);look.t.lerp(lt,1-Math.exp(-dt*8));
  strikeStep(dt);if(chap.roam)roamStep(dt);else if(chap.free)freeStep(dt);else if(chap.on)chStep(dt);else{meters(dt);placeStep(dt)}
  for(const b of bugs)bugStep(b,dt);gearStep(dt);propStep(dt);replayStep(dt);
  // target ring: white when close, coral when a swing will reach, red and closing when one dives to bite
  const c=!sw&&candidate(),dv=alive().find(diving),rb=chap.on&&!chap.roam?null:dv||c||nb;if(rb&&!hunt.over){ring.position.copy(rb.p);ring.material.color.set(dv?0xff3a2a:c?0xff7a59:0xffffff);ring.material.opacity+=((dv||c?1:hunt.dark>.5?0:.38)-ring.material.opacity)*.25;const z=(dv?.75+2.0*cl(dv.t/NIGHTS[night].dive):c?1+.10*Math.sin(T*11):.8)*(rb.kind==='queen'?1.5:1);ring.scale.set(z,z,z)}else ring.material.opacity*=.8;
  tagStep(rb);
  if(spT>0){spT-=dt;const A=spG.attributes.position;for(let i=0;i<spN;i++){const q=V(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),l=.03+Math.random()*.15;A.setXYZ(i*2,spP.x+q.x*l*.25,spP.y+q.y*l*.25,spP.z+q.z*l*.25);A.setXYZ(i*2+1,spP.x+q.x*l+.02*(Math.random()-.5),spP.y+q.y*l,spP.z+q.z*l)}A.needsUpdate=true;if(spT<=0)spark.visible=false}
  // buzz gets louder and moves left or right with the nearest flying mosquito
  if(bz&&AC){let v=0,pn=0,hz=1;for(const b of alive()){if(b.st==='sit')continue;const dx=b.p.x-pl.x,dz=b.p.z-pl.z,d=Math.hypot(dx,dz,b.p.y-1.5),q=Math.exp(-d*1.25)*(sameRoom(b)?1:.3);if(q>v){v=q;hz=KINDS[b.kind].hz*(diving(b)?1.5-.5*cl(b.t/NIGHTS[night].dive):1);pn=cl((dx*r[0]+dz*r[1])/(d+.3),-1,1)}}{const q=chap.free&&chap.free.buzz;if(q){v=q[0]*6;pn=q[1];hz=q[2]}}const n=AC.currentTime;bz.g.gain.setTargetAtTime(hunt.over?0:v*(.15+.07*hunt.dark)*(chap.on?chap.ear||1:1),n,.06);bz.o.forEach(([o,m])=>o.frequency.setTargetAtTime((585+60*Math.sin(T*3.1)+30*Math.sin(T*8.3))*m*hz,n,.03));if(bz.pn.pan)bz.pn.pan.setTargetAtTime(pn*.85,n,.05);eng.eg.gain.setTargetAtTime(0,n,.1)}
  const cb=pl.surf?'Get down':(()=>{const c=!pl.hop&&nearClimb();return c?'Climb '+c.name:''})();if(cb!==play.cb&&$('win').hidden){play.cb=cb;$('climb').hidden=!cb;$('climb').textContent=cb}
  wayTo();const sec=hunt.t|0;if(sec!==play.s){play.s=sec;hud()}}
/* ---- chase camera: walls and tall furniture stop it, low furniture lifts it ---- */
const camWalls=[...solids.filter(b=>b.wall),...tall],lowTop=(x,z)=>{let h=0;for(const b of solids)if(b.h>h&&x>b[0]-.12&&x<b[2]+.12&&z>b[1]-.12&&z<b[3]+.12)h=b.h;return h};let camUp=0;
function camRay(x,z,dx,dz,D){let m=D;for(const b of camWalls){let a=0,e=m;for(const[o,d,l,h]of[[x,dx,b[0],b[2]],[z,dz,b[1],b[3]]]){if(Math.abs(d)<1e-6){if(o<l||o>h){a=9;break}continue}let p=(l-o)/d,q=(h-o)/d;if(p>q)[p,q]=[q,p];a=Math.max(a,p);e=Math.min(e,q)}if(a<=e&&a>0&&a<m)m=a}return m}
const camSave={p:V(),l:V(),f:40};
// how far back the camera can go with 20 cm of room on both sides, so a door post never fills half the picture
let camSide=0;
function camBack(x,z,f,r,D){let d=camRay(x,z,-f.x,-f.z,D);for(const s of[-1,1]){const q=camRay(x,z,r.x*s,r.z*s,.22)-.02;d=Math.min(d,camRay(x+r.x*s*q,z+r.z*s*q,-f.x,-f.z,D))}return d}
function huntCam(dt){if(chap.roam&&roamCam(dt)||chap.free&&freeCam(dt))return;const up=Math.max(0,inp.ay)*aimW,p=cl(pl.cp-inp.ay*.42*aimW,-.62,.75),f=V(Math.sin(pl.cy),0,Math.cos(pl.cy)),r=V(-f.z,0,f.x),as=camera.aspect,fo=V(pl.x,pl.y+1.30+.22*up,pl.z);fo.addScaledVector(r,camRay(pl.x,pl.z,r.x,r.z,(as<1?.20:.34)+.12)-.12);
  const D=as<1?2.15:1.95,h=Math.cos(p),d=Math.max(.30,Math.min(D,camBack(fo.x,fo.z,f,r,D*h+.15)/h-.15));pl.dist+=(d-pl.dist)*(1-Math.exp(-dt*(d<pl.dist?14:4)));
  const P1=fo.clone().addScaledVector(f,-pl.dist*h);{const R=camRay(P1.x,P1.z,r.x,r.z,.3),L=camRay(P1.x,P1.z,-r.x,-r.z,.3),m=Math.max(.02-L,Math.min(R-.02,(R-L)*(R<.3&&L<.3?.5:1)));camSide+=(m-camSide)*.2;P1.addScaledVector(r,Math.max(.02-L,Math.min(R-.02,camSide)))}const sq=ss(1.15,.35,pl.dist);const lo=lowTop(P1.x,P1.z);camUp+=((lo?lo+.16:.22)-camUp)*.2;P1.y=cl(fo.y+Math.sin(p)*pl.dist+.62*sq,camUp,2.44);const L1=fo.clone().addScaledVector(f,1.0);L1.y-=Math.sin(p)*1.0+.05*sq;
  if(hunt.blend<1){hunt.blend=Math.min(1,hunt.blend+dt/1.2);const k=ease(hunt.blend);cam.p.copy(camSave.p).lerp(P1,k);cam.l.copy(camSave.l).lerp(L1,k);cam.f=mix(camSave.f,54,k)}else{cam.p.copy(P1);cam.l.copy(L1);cam.f=54}
  hunt.shake*=Math.exp(-dt*9);camera.position.copy(cam.p).add(V(Math.sin(T*71),Math.sin(T*83),Math.sin(T*67)).multiplyScalar(calm?0:hunt.shake));camera.lookAt(cam.l);
  const v=Math.tan(cam.f*Math.PI/360)*Math.max(1,Math.min(1.45,.80/as));camera.fov=Math.atan(v)*360/Math.PI;camera.updateProjectionMatrix();
  // hide the floor lamp when it stands between camera and player
  {const a=camera.position,dx=pl.x-a.x,dz=pl.z-a.z,k=cl(((-1.06-a.x)*dx+(-.02-a.z)*dz)/(dx*dx+dz*dz)),v=Math.hypot(a.x+dx*k+1.06,a.z+dz*k+.02)>.42;for(const m of[lamp.pole,lamp.shade0,lamp.bulb0,lamp.chain,lamp.knob,lampHalo])m.visible=v}
  for(const b of bugs)if(b.st!=='off')b.g.visible=b.p.distanceTo(camera.position)>.55;
  // one shadow light rides along near the ceiling, on the camera's side of her
  lampL.position.set(pl.x-f.x*.75+.25,2.48,pl.z-f.z*.75);lampL.target.position.set(pl.x,pl.y,pl.z);replayCam()}

/* ---- start, score, finish ---- */
const mmss=s=>(s/60|0)+':'+String(s%60|0).padStart(2,'0');
function hud(){if(chap.on)return;const n=Object.fromEntries(Object.keys(ROOMS).map(k=>[k,0])),a=alive(),q=!endless()&&a.find(b=>b.kind==='queen');a.forEach(b=>n[b.room]++);$('left').textContent=q?`The queen, ${q.hp} hit${q.hp>1?'s':''} left`:endless()?a.length?a.length+' buzzing':'Quiet, for now':a.length+(a.length===1?' mosquito left':' mosquitoes left');
  $('rooms').textContent=Object.entries(n).filter(e=>e[1]).map(e=>q?e[0]:e[0]+' '+e[1]).join(', ');const X=NIGHTS[night].exam||NIGHTS[night].limit;$('clock').textContent=X?mmss(Math.max(0,Math.ceil(X-hunt.t)))+' left':jobs()?PLACES[work.job.place].name+', '+mmss(hunt.t):endless()?lastClock():(ladder()?'Level '+(night+1):NIGHTS[night].name)+', '+mmss(hunt.t)}
let touch=matchMedia('(pointer:coarse)').matches;addEventListener('touchstart',()=>{if(!touch){touch=true;if(hunt.on)$('pads').hidden=false}},{passive:true});
function startHunt(kind){hunt.kind=kind;const N=NIGHTS[night];Object.assign(hunt,{on:true,over:false,lost:false,t:0,swings:0,bites:0,blend:0,sleep:N.moons||SLEEP,cap:N.cap||CHARGE,refill:N.refill||REFILL,charge:N.cap||CHARGE,chain:0,chainT:0,top:0,hold:0,healed:false,dark:0,darkTo:0,lit:0,cutAt:N.cut||0,cutT:0,slow:0,queen:!!N.queen,wait:false,kills:0,rested:!N.quiet,stash:[],path:'',due:false});takeControl();
  bugs.forEach((b,i)=>{const q=N.bugs[i];if(!q){b.st='off';b.g.visible=false;return}breed(b,q[1]);const s=SPOTS[q[0]];b.room=s.room;b.spot=s;s.by=b;b.st='sit';b.t=(6+i*3)*(N.circle||4.6)/4.6;b.p.copy(s.p).addScaledVector(s.n,.018);b.v.set(0,0,0);b.g.visible=true;b.g.quaternion.copy(sitQ(s.n));if(!i){letGo(b);b.st='tease';b.t=5.5+N.dive;b.warned=false;b.p.copy(mo.p)}});
  if(N.exam){hunt.dark=hunt.darkTo=1;hunt.sleep=1;tvOff()}if(N.dark)hunt.dark=hunt.darkTo=.9;
  grudgeIn();gearStart();duelStart();lastStart();jobStart();hud();vitals();hint(touch&&!night?'Walk close and tap '+$('bHit').textContent+'. She aims by herself.':N.intro,3200)}
function takeControl(){hunt.blend=0;camSave.p.copy(camera.position);camSave.l.copy(cam.l);camSave.f=cam.f;orbit.x=orbit.y=orbit.tx=orbit.ty=0;
  Object.assign(pl,{x:P.hip.x,z:P.hip.z,y:0,vx:0,vz:0,ph:0,surf:null,hop:null,cy:P.yaw,cp:.17,aimT:0,dist:1.4,lock:null,lockW:0,man:0});sw=null;crouch=0;inp.ax=inp.ay=inp.sx=inp.sz=0;for(const k in K)delete K[k];play.cb=play.s=null;
  // start looking whichever way leaves the camera room behind her
  for(const o of[0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2.2,-2.2]){const y=P.yaw+o;if(camRay(pl.x,pl.z,-Math.sin(y),-Math.cos(y),2.2)>2.0){pl.cy=y;break}}
  for(const S of['L','R']){feet[S].i=null;feet[S].sw=false;moveHand(S,huntHand(S),.5)}
  lightStage(1);mos.visible=false;SPOTS.forEach(s=>s.by=null);
  document.body.classList.add('hunting');$('hud').hidden=false;$('pads').hidden=!touch;$('keys').hidden=touch;$('skip').hidden=true;const cb=hunt.kind==='bat';$('bHit').textContent=cb?'Smack':'Clap';$('bL').textContent=cb?'Swing left':'Clap left';$('bR').textContent=cb?'Swing right':'Clap right'}
function stopHunt(){gearStop();hunt.replay=null;endReplay();$('tag').hidden=true;endAct();document.body.classList.remove('hunting');hunt.dark=hunt.darkTo=hunt.lit=hunt.slow=0;amb.color.copy(ambBase);$('chain').hidden=true;for(const m of[lamp.pole,lamp.shade0,lamp.bulb0,lamp.chain,lamp.knob,lampHalo])m.visible=true;hunt.on=false;sw=null;mos.visible=true;$('way').hidden=true;bugs.forEach(b=>{letGo(b);b.st='off';b.g.visible=false});ring.material.opacity=0;spark.visible=false;lampL.position.set(-1.06,1.68,.05);lampL.target.position.set(-.75,0,.95);for(const i of['hud','pads','keys','win','climb'])$(i).hidden=true;lightStage(0)}
// jump straight into a hunt (skip the story, replay, or swap weapon)
function quick(kind){reset();ff=1;paused=1;drawTV(0);lamp.on=1;face.frown=.5;P.sit=0;const[sx,sz,sy]=startAt;Object.assign(P,{yaw:sy,pitch:.02,sp:.04});P.hip.set(sx,HH,sz);feet.L.p.set(sx+.1,.085,sz);feet.R.p.set(sx-.1,.085,sz);feet.L.y=feet.R.y=sy;padMode=0;padT.p.set(SX+.29,.475,.20);padT.q.copy(qe(0,.35,0));
  if(kind==='bat'){batHeld=1;batTwist=1;cable.visible=false;batLed.color.set(0x35ff6a);ledHalo.material.color.set(0x35ff6a)}makeHand('L',rest(1));makeHand('R',rest(-1));if(jobs()){settle();const c=body(.35,1.5,1.0);shot([c.x,c.y,c.z],[sx,1.2,sz],46);mo.p.copy(body(-.4,1.6,1.0))}else shot([-1.6,1.6,2.4],[-.9,1.05,1.0],46);startHunt(kind)}

/* ---- controls ---- */
addEventListener('keydown',e=>{K[e.code]=true;if(!hunt.on||!$('duel').hidden||!$('work').hidden)return;if(/^Arrow|Space/.test(e.code)&&$('win').hidden)e.preventDefault();if(e.repeat||!$('win').hidden)return;if(e.code==='Space')strike('hit');else if(e.code==='KeyQ')strike('left');else if(e.code==='KeyE')strike('right');else if(e.code==='KeyF')hop()});
addEventListener('keyup',e=>{delete K[e.code]});addEventListener('blur',()=>{for(const k in K)delete K[k];inp.sx=inp.sz=0});
function stick(id,move,end){const el=$(id),n=el.querySelector('i');let pid=null;const go=e=>{const r=el.getBoundingClientRect(),R=r.width/2;let x=(e.clientX-r.left-R)/(R*.78),y=(e.clientY-r.top-R)/(R*.78);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}n.style.transform=`translate(${x*R*.55}px,${y*R*.55}px)`;move(x,-y)};
  el.addEventListener('pointerdown',e=>{e.preventDefault();pid=e.pointerId;try{el.setPointerCapture(pid)}catch(q){}go(e)});el.addEventListener('pointermove',e=>{if(e.pointerId===pid)go(e)});const up=e=>{if(e.pointerId!==pid)return;pid=null;end(n)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)}
stick('walk',(x,y)=>{inp.sx=x;inp.sz=y},n=>{inp.sx=inp.sz=0;n.style.transform=''});
stick('aim',(x,y)=>{inp.ax=x;inp.ay=y;pl.aimT=1.4;pl.man=1.6},()=>{pl.aimT=1.6});
setInterval(()=>{if(hunt.on&&hunt.over===false&&$('aim').matches(':active'))pl.aimT=1.4},200);
for(const[i,t]of[['bL','left'],['bHit','hit'],['bR','right']])$(i).addEventListener('pointerdown',e=>{e.preventDefault();strike(t)});
$('climb').addEventListener('click',()=>hop());
{const s=$('stage');let d=null;s.addEventListener('pointerdown',e=>{if(hunt.on&&(!chap.on||walking()&&(e.pointerType==='mouse'||e.clientX>innerWidth*.5))){d=[e.clientX,e.clientY,e.pointerId];inp.drag=true}});addEventListener('pointermove',e=>{if(!d||e.pointerId!==d[2])return;const k=touch?.0075:.0055;pl.cy-=(e.clientX-d[0])*k;pl.cp=cl(pl.cp+(e.clientY-d[1])*k*.7,-.5,.7);d[0]=e.clientX;d[1]=e.clientY});const up=e=>{if(d&&e.pointerId===d[2]){d=null;inp.drag=false}};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
$('again').onclick=()=>quick(hunt.kind);$('swap').onclick=()=>quick(hunt.kind==='bat'?'hands':'bat');$('next').onclick=()=>{if(night===LAST){vigil.ghost=null;lastShow(false);return}setNight(night+1);quick(hunt.kind)};$('pick').onclick=()=>$('quick').onclick();$('intro').onclick=()=>{ff=1;story()};
$('quick').onclick=()=>{audio();duelOff();if(!ladder())setNight(save.open);$('title').hidden=true;$('top').hidden=false;reset();ff=1;paused=1;lamp.on=1;face.frown=.55;padT.p.set(SX+.29,.475,.20);padT.q.copy(qe(0,.35,0));makeHand('L',lap(1));makeHand('R',lap(-1));shot([.40,1.42,2.15],[-.85,.92,.35],42);mo.mode='tease';$('skip').hidden=true;$('choice').hidden=false;nightRow();licence();if(waiting)dareIn()};

