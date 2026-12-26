/* ============================================================
   11j. CHAPTER 1: JUST ONE MOSQUITO
   The ear (two slaps that miss), the bat, four mosquitoes that each
   behave differently, then the sofa and the last one before her eyes.
   She walks freely here: arrows, WASD or a thumb. One button swings.
   chap.roam is true while the player walks. chap.r holds the state.
   ============================================================ */
// walking speed, seconds circling before a dive, minutes lost per bite, seconds she must stand still, seconds to hit the one on her arm, metres to reach the plant
const ROAM={walk:1.6,circle:5.5,bite:15,still:1.1,arm:3.4,plant:1.35,nag:11};
const POT=V(2.32,.95,-1.02),SOFA1=[SX-.05,.72],WALLS1=[2,6,3,0]; // resting places in SPOTS, one after another when she misses
// a yellow ring on the floor under the next thing to do
const goalM=new THREE.Mesh(new THREE.RingGeometry(.17,.225,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xffd257,transparent:true,opacity:0,depthWrite:false}));goalM.position.y=.018;scene.add(goalM);
const leaf1=Array.from({length:9},()=>{const m=add(plane(.045,.10),mat(0x4f9a5d,.7,{side:THREE.DoubleSide}),[0,-9,0],{cast:false});m.visible=false;return{m,v:V(),t:9}});

/* ---- the way there: straight if nothing is in between, otherwise round the furniture ---- */
const NODE1=[[1.86,1.6],[1.86,-.60],[1.2,2.22],[-.3,2.2],[-.62,1.1],[-1.45,.9],[-1.5,-.62],[-.35,.8]];
const clear1=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(L/.09);for(let i=1;i<n;i++){const x=mix(a[0],b[0],i/n),z=mix(a[1],b[1],i/n);if(L*(1-i/n)<.45||L*i/n<.25)continue;if(solids.some(s=>x>s[0]-.15&&x<s[2]+.15&&z>s[1]-.15&&z<s[3]+.15))return false}return true};
function way1(a,g){if(clear1(a,g))return g;const P=[g,...NODE1],D=P.map((p,i)=>i?99:0),done=new Set();for(;;){let m=-1;P.forEach((p,i)=>{if(!done.has(i)&&D[i]<99&&(m<0||D[i]<D[m]))m=i});if(m<0)break;done.add(m);P.forEach((p,i)=>{const d=D[m]+Math.hypot(p[0]-P[m][0],p[1]-P[m][1]);if(!done.has(i)&&d<D[i]&&clear1(p,P[m]))D[i]=d})}
  let b=g,bd=99;P.forEach((p,i)=>{const l=Math.hypot(p[0]-a[0],p[1]-a[1]),d=D[i]+l;if(l>.2&&d<bd&&clear1(a,p)){bd=d;b=p}});return b}

/* ---- the opening: the game, the ear, and enough is enough ---- */
// the player slaps. Too slow and it bites her ear first
async function earSwat(i){const t0=T;await askTap('Swat!',i?3.2:5);say('');if(ff===1&&T-t0>(i?3.1:4.9)){chOuch();chLose(5);hint('It bit her ear.',1100)}await swat()}
async function chapOne(){await chCard(1);chap.keep=true;chCut(true);
  const atTV=()=>{shot([.16,1.62,-1.33],[-.16,1.04,1.9],50);shot([.05,1.50,-1.25],[-.17,1.06,1.9],46,4.5)};
  atTV();await fade(0,.6);say('One last race. Then straight to bed.');await wait(1.9);say('');
  for(let i=0;i<2;i++){mo.mode='ear';await wait(.4);say(['Zzzzzz','ZZZZZZZZZZZZ'][i]);await wait(.7);
    if(i){shot([-1.02,1.12,.72],[-.31,1.05,.03],27);shot([-.90,1.11,.80],[-.31,1.05,.03],25,2.4);to(face,'frown',.35,.4)}else{shot([-.86,1.10,1.02],[-.32,1.03,.02],27);shot([-.76,1.09,1.02],[-.32,1.03,.02],25,2.4)}
    await wait(.4);if(!i){clearTimeout(say.h);say(touch?'It is at her ear. Tap!':'It is at her ear. Press Space or click!')}await earSwat(i);await wait(.35);to(face,'frown',0,.5);atTV();say(i?'Missed. Again.':'Missed. Back to the game.');await wait(1.3);say('');await wait(i?.2:.6)}
  // third time: no swat, only the frown
  mo.mode='ear';shot([-.34,1.13,1.55],[-.30,1.02,.05],30);shot([-.40,1.12,.98],[-.31,1.07,.03],22,1.7);await wait(.4);to(face,'frown',1,.5);to(P,'tilt',-.10,.6);await wait(1.1);look.t.copy(headPt(-.5,1.55,.45));look.speed=9;say('Okay. That is it.');await wait(1.3);say('');
  // controller aside, light on, up
  paused=1;mo.mode='away';sClick();shot([.42,1.42,2.45],[-.35,.92,.15],44);moveHand('R',lap(-1),.5,V(0,.05,.03));to(P,'tilt',0,.4);{const a=padT.q.clone(),b=qe(0,.35,0);toV(padT.p,V(SX+.29,.475,.20),.6);tween(.6,k=>padT.q.copy(a).slerp(b,k))}await wait(.45);
  sClick();lamp.on=.6;await wait(.06);lamp.on=.15;await wait(.07);tween(.3,k=>lamp.on=mix(.3,1,k));look.t.copy(BAT);look.speed=6;to(face,'frown',.55,.4);await stand();say('');roamOn()}

/* ---- walking about ---- */
function roamOn(){chCut(false);chap.keep=false;chap.roam=true;document.body.classList.add('ch1');P.hip.z=.62;startHunt('hands');hunt.wait=true;inp.ay=0;const R=chap.r={st:'bat',t:0,nag:0,kills:0,bites:0,spot:0,still:0,look:-9,way:null,wayT:0,help:''};
  $('bHit').textContent='Swing';chKeys('<b>W A S D</b>or<b>arrows</b>walk<b>Space</b>or<b>click</b>swing<b>Drag</b>look');
  R.help=touch?'Left thumb walks. Follow the yellow ring.':'Walk with the arrows or W A S D. Follow the yellow ring.';hint(R.help,4200);chGoal('Get the bat')}
function roamOff(){chap.roam=false;chap.r=null;document.body.classList.remove('ch1');goalM.material.opacity=0;thumbOff();for(const l of leaf1){l.t=9;l.m.visible=false}}
const roamGo=(st,d)=>{const R=chap.r;Object.assign(R,{st:'gap',next:st,t:d,nag:0})};
const roamSay=(goal,help,ms=2600)=>{chGoal(goal);chap.r.help=help;chap.r.nag=0;hint(help,ms)};
function roamBug(i,from){const b=bugs[i];letGo(b);breed(b,'plain');b.room='Hall';b.p.copy(from);b.v.set(0,0,0);b.st='fly';b.warned=false;b.g.visible=true;return b}
// each one has its own habit. All four are things real mosquitoes do
function roamStart(st){const R=chap.r;R.st=st;R.t=0;R.nag=0;
  if(st==='face'){const b=R.b=roamBug(0,body(-.7,1.9,1.5));b.st='tease';b.t=ROAM.circle+2;roamSay('One in your face',touch?'It comes to you. Tap Swing when the ring turns red.':'It comes to you. Swing when the ring turns red.',3600)}
  else if(st==='wall'){const b=R.b=roamBug(1,body(.4,1.8,1.0));R.spot=0;R.sit=false;roamSay('One on the wall','That one is tired. It landed on the wall. Walk up and hit it.',3200)}
  else if(st==='plant'){const b=R.b=roamBug(2,body(.3,1.7,1.0));R.hid=false;roamSay('One in the plant','It is flying into my plant!',2200)}
  else if(st==='bait'){const b=R.b=bugs[3];b.st='off';b.g.visible=false;R.come=false;R.still=0;R.armT=0;roamSay('One is hiding','Gone. But it can smell her breath. Stand still and it will come.',3600)}
  else if(st==='sofa')roamSay('Back to the sofa','Silence! Now sit down and finish that race.',3000)}
function roamBit(b){const R=chap.r;R.bites++;chOuch();b.warned=false;const pay=R.bites<4;if(pay)chLose(ROAM.bite);const how=touch?'Tap the big Swing button':'Press Space, or click';hint(R.bites>1?`${b.name} bit her. ${how} when the ring turns red.`:`${b.name} bit her. ${ROAM.bite} minutes of sleep gone.`,R.bites>1?3000:1800)}
// every hit comes through here, from kill() in 11
function roamKill(b){const R=chap.r;if(!R||b.st==='dead'||b.st==='off')return;letGo(b);b.st='dead';b.t=3;b.v.set((Math.random()-.5)*.5,.3,(Math.random()-.5)*.5);hunt.slow=.09;R.kills++;sChain(R.kills);
  const s=R.st;if(R.cam)wait(.9).then(()=>chap.r===R&&baitOff(R));hint(s==='face'?`Got ${b.name}. Hello, bat.`:s==='wall'?`Goodbye, ${b.name}.`:s==='plant'?`Got it. Wait. Why is there old water in that pot?`:s==='arm'?`She zapped her own arm. Worth it.`:`Got ${b.name}.`,s==='plant'?2600:1500);
  roamGo({face:'wall',wall:'plant',plant:'bait',bait:'sofa',arm:'sofa'}[s]||'sofa',s==='plant'?2.7:1.6)}
// called by strike(): the plant and her own arm are not things the normal swing can hit
function roamSwing(){const R=chap.r,b=R.b;if(R.st==='plant'&&R.hid&&Math.hypot(POT.x-pl.x,POT.z-pl.z)<ROAM.plant)wait(.2).then(()=>{if(chap.r!==R||!R.hid)return;R.hid=false;R.out=true;noise(.3,1700,1.1);noise(.2,500,.8);hunt.shake=.015;for(const l of leaf1){l.t=0;l.m.visible=true;l.m.position.copy(POT).add(V((Math.random()-.5)*.4,(Math.random()-.3)*.4,(Math.random()-.5)*.3));l.v.set((Math.random()-.5)*1.6,1+Math.random(),(Math.random()-.2)*1.6)}
      b.st='tease';b.warned=false;b.t=4.2;b.g.visible=true;b.p.copy(POT);b.v.set(-1,1.2,1);roamSay('There it is!','Found it! Swing!',1500)});
  else if(R.st==='arm')wait(.18).then(()=>{if(chap.r===R&&R.st==='arm'&&b.st==='sit'){zapFx(b);flinch.v+=3;roamKill(b)}})}
function roamFly(b,c,k,mx,dt){const t=T+b.seed;c=c.clone().add(V(.06*Math.sin(t*5.1),.05*Math.sin(t*6.7),.06*Math.sin(t*4.3)));b.v.addScaledVector(c.sub(b.p),k*dt).multiplyScalar(Math.exp(-dt*5));const l=b.v.length();if(l>mx)b.v.multiplyScalar(mx/l);b.p.addScaledVector(b.v,dt);b.g.position.copy(b.p);if(l>.03)b.g.quaternion.slerp(qe(-.15,Math.atan2(b.v.x,b.v.z),0),1-Math.exp(-dt*7));b.w.forEach(([w,s])=>w.rotation.z=s*(.35+.75*Math.sin(t*95)))}
// circles her face, then dives at her neck
function roamTease(b,dt){const t=T+b.seed,D=NIGHTS[CH].dive;b.t-=dt;if(b.t<D){const q=1-cl(b.t/D);b.warned=true;roamFly(b,body(-mix(.30,.17,q),1.43,mix(.52,.22,q)),30,1.5,dt)}else roamFly(b,body(-.10+.30*Math.sin(t*1.25),1.42+.13*Math.sin(t*1.8),.56+.08*Math.sin(t*2.2)),18,1.7,dt);
  if(b.t<0&&!(sw&&sw.b===b)){roamBit(b);b.t=ROAM.circle+D;b.v.add(V(0,1,0))}}
function roamStep(dt){const R=chap.r;if(!chap.roam||!R)return;hunt.charge=hunt.cap;R.t-=dt;const b=R.b,sp=Math.hypot(pl.vx,pl.vz);let goal=null,label='';
  for(const l of leaf1)if(l.t<2.5){l.t+=dt;l.v.y-=3*dt;l.v.multiplyScalar(Math.exp(-dt*1.6));l.m.position.addScaledVector(l.v,dt);l.m.rotation.x+=dt*5;l.m.rotation.z+=dt*3;if(l.m.position.y<.03||l.t>=2.5){l.t=9;l.m.visible=false}}
  if(R.st==='gap'){if(R.t<0)roamStart(R.next)}
  else if(R.st==='bat'){goal=[BATP.x+.12,BATP.z];label='Bat';if(Math.hypot(goal[0]-pl.x,goal[1]-pl.z)<.5){hunt.kind='bat';batHeld=batTwist=1;cable.visible=false;batLed.color.set(0x35ff6a);ledHalo.material.color.set(0x35ff6a);moveHand('R',huntHand('R'),.35);moveHand('L',huntHand('L'),.35);sClick();tone(300,.5,.07,'sawtooth',.05,900);hint('The bat. Fully charged.',1300);chGoal('');roamGo('face',1.0)}}
  else if(R.st==='face'){roamTease(b,dt)}
  else if(R.st==='wall'){const s=SPOTS[WALLS1[R.spot%WALLS1.length]];goal=[s.p.x+s.n.x*.72,s.p.z+s.n.z*.72];label='On the wall';
    if(R.sit&&b.st!=='sit'){R.sit=false;letGo(b);R.spot++;b.st='fly';hint('Missed! It moved.',1200)}
    else if(R.sit){b.g.position.copy(b.p);b.g.quaternion.slerp(sitQ(s.n),1-Math.exp(-dt*9));b.w.forEach(([w,q])=>w.rotation.z=q*-.25);if(Math.hypot(b.p.x-pl.x,b.p.z-pl.z)<.9&&sp>2.1){b.st='fly';hint('Too fast. It felt the wind. Walk, do not run.',1800);R.sit=false;letGo(b);R.spot++}}
    else{const c=s.p.clone().addScaledVector(s.n,.024);roamFly(b,c,20,2.1,dt);if(b.p.distanceTo(c)<.12){b.p.copy(s.p).addScaledVector(s.n,.018);b.v.set(0,0,0);b.st='sit';b.spot=s;s.by=b;R.sit=true}}}
  else if(R.st==='plant'){if(b.st==='tease')roamTease(b,dt);else{goal=[1.92,-.66];label='Plant';if(!R.hid){roamFly(b,POT,20,2.2,dt);if(b.p.distanceTo(POT)<.2){R.hid=true;R.rust=.2;b.st='off';b.g.visible=false;noise(.2,1800,.5);roamSay('Hit the plant','They love dark, damp places. Walk over and hit the plant.',3400)}}
      else if((R.rust-=dt)<0){R.rust=1.3+Math.random();const v=.05+.10*Math.exp(-Math.hypot(POT.x-pl.x,POT.z-pl.z));tone(560,.35,v,'sawtooth',0,600);noise(.12,2200,v*2)}}}
  else if(R.st==='bait'){const arm=hand.L.out.p.clone().add(V(0,.035,0));
    if(!R.come){R.still=sp<.2&&!sw?R.still+dt:0;if(R.still>ROAM.still){R.come=true;Object.assign(roamBug(3,body(1.3,1.9,.9)),{seed:3});baitOn(R);chGoal('Do not move');R.help='Do not move. Let it land.';hint('Here it comes. Do not move.',2000)}}
    else if(sp>.45){R.come=false;baitOff(R);R.still=-.4;b.st='off';b.g.visible=false;chGoal('Stand still');hint('She moved. It got scared.',1500)}
    else{roamFly(b,arm,12,.95,dt);if(b.p.distanceTo(arm)<.17){R.st='arm';b.st='sit';b.v.set(0,0,0);R.armT=ROAM.arm;roamSay('On her arm!',touch?'It is on her arm. Swing!':'It is on her arm. Space or click!',2000)}}}
  else if(R.st==='arm'){b.p.copy(hand.L.out.p).add(V(0,.030,0));b.g.position.copy(b.p);b.w.forEach(([w,q])=>w.rotation.z=q*-.25);R.armT-=dt;if(b.st==='sit'&&!sw&&(R.armT<0||sp>.6)){if(R.armT<0)roamBit(b);else hint('She moved. It got scared.',1500);R.st='bait';R.come=false;baitOff(R);R.still=-1;b.st='off';b.g.visible=false;chGoal('Stand still')}}
  else if(R.st==='sofa'){goal=SOFA1;label='Sofa';if(Math.hypot(goal[0]-pl.x,goal[1]-pl.z)<.42){R.st='end';roamEnd();return}}
  if(chap.r!==R||!chap.roam)return;
  // stuck for a while: say it again
  if((R.nag+=dt)>ROAM.nag){R.nag=0;if(R.st!=='gap'&&R.st!=='end')hint(R.help,2600)}
  // the view turns to the next thing by itself, so forward is nearly always right. Dragging, or walking sideways, takes over
  if(inp.drag)R.look=T;let a=null;if(goal){if((R.wayT-=dt)<0||!R.way){R.wayT=.2;R.way=way1([pl.x,pl.z],goal)}const w=R.way;a=wrap(Math.atan2(w[0]-pl.x,w[1]-pl.z)-pl.cy);const side=Math.abs(inp.sx)>.45||K.KeyA||K.KeyD||K.ArrowLeft||K.ArrowRight||K.KeyS||K.ArrowDown||inp.sz<-.3;
    if(!side&&T-R.look>1.6&&Math.hypot(w[0]-pl.x,w[1]-pl.z)>.25)pl.cy+=a*(1-Math.exp(-dt*(sp>.3?2.8:1.5)));
    goalM.position.x=goal[0];goalM.position.z=goal[1]}else R.way=null;
  goalM.material.opacity+=((goal?.55+.35*Math.sin(T*5):0)-goalM.material.opacity)*(1-Math.exp(-dt*8));goalM.scale.setScalar(1+.10*Math.sin(T*5));chArrow(a||0,label,a===null||Math.abs(a)<.5)}

// she holds her arm out as bait, and the view comes round to the front so the landing can be seen
const baitArm=()=>mk(body(.13,1.17+.004*Math.sin(T*1.9),.36),bdir(-.75,.10,.65),V(0,-1,0),bdir(.9,-.8,-.1),[.25,.28,.33,.38],.25);
function baitOn(R){let best=null,bd=0;for(const o of[.75,-.75,.4,-.4,1.1,-1.1,1.5,-1.5,2,-2]){const y=P.yaw+o,d=camRay(pl.x,pl.z,Math.sin(y),Math.cos(y),1.6);if(d>bd+.15){bd=d;best=y}}R.cam={y:best,d:Math.min(1.25,bd-.2)};camSave.p.copy(camera.position);R.camK=0;R.camL=cam.l.clone();moveHand('L',baitArm,.5)}
function baitOff(R){if(!R.cam)return;R.cam=null;hunt.blend=0;camSave.p.copy(cam.p);camSave.l.copy(cam.l);camSave.f=cam.f;moveHand('L',huntHand('L'),.4)}
function roamCam(dt){const R=chap.r;if(!R||!R.cam)return false;R.camK=Math.min(1,R.camK+dt/.9);const k=ease(R.camK),c=R.cam;cam.p.copy(camSave.p).lerp(V(pl.x+Math.sin(c.y)*c.d,1.52,pl.z+Math.cos(c.y)*c.d),k);cam.l.copy(R.camL).lerp(body(.04,1.30,.16),k);cam.f=mix(54,42,k);hunt.shake*=Math.exp(-dt*9);camera.position.copy(cam.p).add(V(Math.sin(T*71),Math.sin(T*83),0).multiplyScalar(calm?0:hunt.shake));camera.lookAt(cam.l);
  camera.fov=Math.atan(Math.tan(cam.f*Math.PI/360)*Math.max(1,Math.min(1.45,.80/camera.aspect)))*360/Math.PI;camera.updateProjectionMatrix();lampL.position.set(pl.x+Math.sin(c.y)*.8,2.48,pl.z+Math.cos(c.y)*.8);lampL.target.position.set(pl.x,pl.y,pl.z);return true}

/* ---- back to the race, and the last one lands before her eyes ---- */
async function roamEnd(){hunt.over=true;chArrow(0,'',true);chGoal('');await fade(1,.35);roamOff();hunt.over=false;hunt.on=false;sw=null;bugs.forEach(b=>{letGo(b);b.st='off';b.g.visible=false});ring.material.opacity=0;spark.visible=false;document.body.classList.remove('hunting');for(const i of['pads','keys','climb','way','chWay','chKeys'])$(i).hidden=true;
  for(const m of[lamp.pole,lamp.shade0,lamp.bulb0,lamp.chain,lamp.knob,lampHalo])m.visible=true;lampL.position.set(-1.06,1.68,.05);lampL.target.position.set(-.75,0,.95);lightStage(0);hunt.dark=hunt.darkTo=0;amb.color.copy(ambBase);mos.visible=true;
  await tvAct();chGoal('Finish the race');chKeys('<b>A</b><b>D</b>or<b>arrows</b>steer<b>Space</b>or<b>click</b>swat')}

/* ---- the thumb: touch anywhere on the left half and the stick appears there ---- */
let thumb=null;const thumbOff=()=>{thumb=null;inp.sx=inp.sz=0;const e=$('walk');e.style.left=e.style.top=e.style.bottom='';e.querySelector('i').style.transform=''};
$('stage').addEventListener('pointerdown',e=>{if(!chap.roam||halt)return;
  if(e.pointerType==='mouse'){thumb&&thumbOff();chap.clk=e.button===0?[e.clientX,e.clientY,performance.now()]:null;return}
  if(thumb||e.clientX>innerWidth*.5)return;const el=$('walk'),r=el.offsetWidth/2;thumb=[e.clientX,e.clientY,e.pointerId];Object.assign(el.style,{left:Math.max(4,e.clientX-r)+'px',top:Math.min(innerHeight-2*r-4,e.clientY-r)+'px',bottom:'auto'})});
addEventListener('pointermove',e=>{if(!thumb||e.pointerId!==thumb[2])return;let x=(e.clientX-thumb[0])/46,y=(e.clientY-thumb[1])/46;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}inp.sx=l<.18?0:x;inp.sz=l<.18?0:-y;$('walk').querySelector('i').style.transform=`translate(${x*36}px,${y*36}px)`});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>{if(thumb&&e.pointerId===thumb[2])thumbOff();if(chap.clk&&e.pointerType==='mouse'){const c=chap.clk;chap.clk=null;if(chap.roam&&k==='pointerup'&&Math.hypot(e.clientX-c[0],e.clientY-c[1])<10&&performance.now()-c[2]<450)strike('hit')}});
