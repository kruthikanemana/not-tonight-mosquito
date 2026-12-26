
/* ============================================================
   10c. THE QUIET MOMENT: after three kills it goes silent, and she chooses.
   Back to the game: a mosquito blocks the TV while you drive.
   Off to bed: lights out, eyes closed, and then the neck.
   Either way the rest come back and the hunt goes on.
   ============================================================ */
const ACTS={get swats(){return chap.on?2:3},laneTime:1.25,hover:1.7,dents:4,ear:[1.9,1.7,1.5]}; // swats to win, seconds between cars, seconds to swat, crashes before a moon is lost, seconds per ear
let act=null,skipQuiet=false;
const fade=(v,d=.45)=>{$('fade').style.transitionDuration=d+'s';$('fade').style.opacity=v;return wait(d+.05)};
const bedCol=bedP.color.clone(),warmCol=lampL.color.clone(),moonCol=new THREE.Color(0xc4d2ff),holdBat=()=>mk(body(-.30,1.00+.008*Math.sin(T*1.9),.20),bdir(.05,-.12,1),bdir(1,0,-.05),bdir(-.8,-.8,-.2),[1.25,1.3,1.35,1.4],.9);
// moons can be lost here, but the last one is safe: these scenes should not end a night. free = part of the story, costs nothing
function nip(t,free){if(chap.on){chOuch();chLose(15);if(t)hint(t.replace(' That cost a moon.',''),1600);return}flinch.v+=4.5;hunt.shake=.03;sBite();if(!free&&hunt.sleep>1){hunt.sleep--;hunt.bites++;count('bites')}vitals();const e=$('ouch');e.classList.remove('go');void e.offsetWidth;e.classList.add('go');if(t)hint(t,1600)}
function standAt(x,z,yaw){P.sit=0;Object.assign(P,{yaw,pitch:.02,roll:0,sp:.04,sy:0,sr:0,tilt:0});P.hip.set(x,.872,z);for(const[S,s]of[['L',1],['R',-1]]){const F=feet[S];F.p.set(x,.085,z).add(bdir(s*.10,0,0));F.y=yaw+s*.1;F.pitch=0;F.i=null;F.sw=false}
  const b=hunt.kind==='bat';makeHand('L',rest(1));batHeld=batTwist=b?1:0;cable.visible=!b;makeHand('R',b?holdBat:rest(-1));if(!b){bat.position.copy(BAT);bat.quaternion.copy(qe(0,Math.PI/2,0))}settle()}
// put the braid where the head is now, so it does not fly across the house after a cut
function settle(){pose(.016);for(let i=0;i<=BN;i++){const q=guide[i],p=V(q[0],q[1]-REST.chest[1],q[2]).applyMatrix4(bones.chest.matrixWorld);braid.p[i].copy(p);braid.o[i].copy(p)}}
function endAct(){$('earL').classList.remove('on');$('earR').classList.remove('on');feet.L.pole=feet.R.pole=null;lampL.color.copy(warmCol);bones.head.scale.setScalar(1.13);act=null;cam.free=false;race.on=false;mos.scale.setScalar(1);cover.visible=false;bedP.color.copy(bedCol);bedLamp.color.set(0xffd9a0);$('fork').hidden=$('sides').hidden=$('acts').hidden=true;$('fade').style.opacity=0;$('tap').hidden=true}

/* ---- silence, and a choice ---- */
async function interlude(){gearPause(true);hunt.who=alive().map(whoIs);hunt.stash=alive().map(b=>b.kind);hunt.rested=true;await fade(1);hunt.on=false;sw=null;
  bugs.forEach(b=>{letGo(b);b.st='off';b.g.visible=false});ring.material.opacity=0;spark.visible=false;document.body.classList.remove('hunting');for(const i of['pads','keys','climb','way','chain','hud','tag'])$(i).hidden=true;
  for(const m of[lamp.pole,lamp.shade0,lamp.bulb0,lamp.chain,lamp.knob,lampHalo])m.visible=true;lampL.position.set(-1.06,1.68,.05);lampL.target.position.set(-.75,0,.95);lightStage(0);lamp.on=1;hunt.dark=hunt.darkTo=0;amb.color.copy(ambBase);
  mos.visible=true;mo.mode='away';orbit.tx=orbit.ty=0;standAt(-1.0,1.05,.75);look.t.set(.3,1.35,2.2);look.speed=4;face.frown=0;to(face,'smile',.9,1.2);shot([.42,1.42,2.62],[-.86,1.10,1.05],42);await fade(0);
  shot([.24,1.40,2.40],[-.88,1.12,1.05],40,2.6);say('Listen. Nothing.');await wait(1.9);say('');$('fork').hidden=false;duelFork()}
$('fGame').onclick=()=>{$('fork').hidden=true;hunt.path=duel.picks[night]='game';tvAct()};$('fBed').onclick=()=>{$('fork').hidden=true;hunt.path=duel.picks[night]='bed';bedAct()};
async function backToHunt(x,z,yaw,line){await fade(1);endAct();face.smile=0;face.frown=.55;face.shut=0;paused=1;P.steer=steerT=0;padT.p.set(SX+.29,.475,.20);padT.q.copy(qe(0,.35,0));standAt(x,z,yaw);lamp.on=1;drawTV(0);hunt.charge=hunt.cap;$('fade').style.opacity=1;
  const N=NIGHTS[night],here=roomAt(x,z),used=[];takeControl();hunt.on=true;gearPause(false);
  hunt.stash.forEach((k,i)=>{const b=bugs[i];breed(b,k);putBack(b,hunt.who[i]);b.g.visible=true;b.v.set(0,0,0);if(!i){b.room=here;b.st='tease';b.t=4+N.dive;b.warned=false;b.p.copy(body(.5,1.7,.9));return}
    const f=SPOTS.filter(s=>!s.by&&(i>2||s.room===here||i%2===0)),s=f[Math.random()*f.length|0];b.room=s.room;b.spot=s;s.by=b;b.st='sit';b.t=5+i*3;b.p.copy(s.p).addScaledVector(s.n,.018);b.g.quaternion.copy(sitQ(s.n))});
  hunt.stash=[];hud();vitals();await fade(0);hint(line,2600)}

/* ---- back to the game: drive, while a mosquito gets in the way ---- */
const race={on:false,cars:[],next:0,dents:0,shake:0,lane:0},eyeP=V();
const steerIn={x:0,held:false};
// a spot on the TV picture, in the room
const tvAt=(px,py)=>V(-.1-(px/640-.5)*1.96,1.28-(py/360-.5)*1.10,2.86);
function raceStep(dt){race.shake*=Math.exp(-dt*6);const k=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0);if(k){steerT=cl(steerT+k*dt*4.2,-1.1,1.1);steerIn.held=false;steerIn.key=T}else if(steerIn.held)steerT=cl(steerIn.x,-1.1,1.1);
  if(act.done)return;race.next-=dt;if(race.next<=0){race.next=ACTS.laneTime+Math.random()*.4;let l=(Math.random()*3|0)-1;if(Math.random()<.5)l=Math.round(cl(P.steer,-1,1));race.cars.push({l,d:9,c:['#f3c747','#ff6b5a','#8fd3ff','#c79bff'][Math.random()*4|0]})}
  for(const c of race.cars)c.d-=dt*(1.2+c.d*.55);for(let i=race.cars.length;i--;){const c=race.cars[i];if(c.d<1.36&&c.d>1.0&&!c.hit&&Math.abs(c.l-P.steer)<.60){c.hit=true;race.dents++;count('crashes');race.shake=1;noise(.22,240,1.6,'lowpass');noise(.1,1800,.6);
      if(chap.on&&race.dents>=3){race.dents=0;act.st='gone';act.t=1.2;race.cars.length=0;race.next=2;chOuch();chLose(20);hint('WRECKED. That cost 20 minutes of sleep.',1800);acts();return}if(race.dents>=ACTS.dents){race.dents=0;nip('Wrecked! That cost a moon.')}else hint('Crash!',700);acts()}if(c.d<.8||c.hit)race.cars.splice(i,1)}}
const acts=()=>{$('actT').textContent=act?.kind==='tv'?'Swat it '+(ACTS.swats-act.hits)+' more':act?.kind==='bed'?'Slap it '+(ACTS.swats-act.hits)+' more':'';pips('actP',act?act.hits:0,ACTS.swats);$('actD').textContent=act?.kind==='tv'?`Crashes ${race.dents} of ${ACTS.dents}`:''};
async function tvAct(){const b=hunt.kind;await fade(1);seat();hunt.kind=b;face.smile=.9;lightStage(0);padT.p.set(SX,1.035,.475);padT.q.copy(qe(.10,0,0));bones.head.scale.setScalar(.01);P.pitch=-.06;P.sp=.10;pad.position.copy(padT.p);pad.quaternion.copy(padT.q);makeHand('L',grip(1));makeHand('R',grip(-1));settle();
  Object.assign(race,{on:true,cars:[],next:2.2,dents:0,shake:0});steerT=0;P.steer=0;steerIn.held=false;cam.free=true;mo.mode='act';mo.c=V(.6,1.9,1.6);mo.p.copy(mo.c);mo.loud=0;mos.scale.setScalar(2.6);
  act={kind:'tv',hits:0,st:'gone',t:chap.on?1.8:3.2,done:false,step:tvStep,hit:tvSwat};$('acts').hidden=false;acts();await fade(0);hint(chap.on?touch?'Slide your finger to steer.':'Steer with the arrows, or A and D.':touch?'Hold left or right to steer. Dodge the cars.':'A and D, or the mouse, to steer. Dodge the cars.',3000)}
function tvStep(dt){eyeP.set(SX,1.27,.0);amb.intensity=1.15;const as=camera.aspect,h=1.04/2.86;camera.position.copy(eyeP).add(V(Math.sin(T*63),Math.sin(T*71),0).multiplyScalar(calm?0:.012*race.shake));camera.lookAt(-.15,1.00,2.87);camera.fov=Math.atan(Math.max(h/as,.44))*360/Math.PI;camera.updateProjectionMatrix();
  raceStep(dt);const a=act;a.t-=dt;look.t.set(-.1,1.28,2.87);
  // a point on the line from her eyes to the picture, near enough to be in the way
  const near=(px,py,k=.56)=>{const p=tvAt(px,py);return eyeP.clone().add(p.sub(eyeP).setLength(k))};
  if(a.st==='gone'){mo.c.copy(near(320+560*Math.sin(T*.7),-60,.95));mo.loud=.12;if(a.t<0&&!a.done){a.st='drift';a.t=(chap.on?1:1.5)+Math.random()*(chap.on?.6:1);if(!a.said&&!chap.on){a.said=1;to(face,'smile',0,.3);to(face,'frown',.7,.4);hint('Oh, come on. Move!',1500)}}}
  else if(a.st==='drift'){mo.c.copy(near(320+230*Math.sin(T*1.9),180+110*Math.sin(T*2.7)));mo.loud=.6;if(a.t<0){a.st='block';a.t=chap.on?[2.6,2.0][a.hits]:ACTS.hover;a.fake=chap.on&&a.hits===1&&a.faked!==a.hits;if(a.fake){a.faked=a.hits;a.t=.42}const c=race.cars.find(c=>c.d>2);a.at=[320+(c?c.l*60:P.steer*110),c?190:250]}}
  else if(a.st==='block'){mo.c.copy(near(a.at[0]+14*Math.sin(T*5),a.at[1]+10*Math.sin(T*6)));mo.loud=chap.on?0:1;if(a.t<0){a.st='drift';a.t=(a.fake?.6:chap.on?.8:1.3)+Math.random()*(chap.on?.5:1);if(a.fake)hint('It tricked me! It only pretended.',1500)}}
  else if(a.st==='fall'){mo.c.copy(mo.p).add(V(0,-.5,0));mo.loud=0}
  if(chap.on){chTv(a);if(a.st==='drift')mo.loud=1}$('tap').hidden=chap.on&&a.hits?a.done:a.st!=='block';$('tap').textContent='Swat!';ringAt(mo.p,a.st==='block'?a.t/ACTS.hover:-1,.42)}
// ring that closes as time runs out. k below 0 hides it
function ringAt(p,k,s=1){ring.position.copy(p);ring.material.color.set(0xff3a2a);ring.material.opacity=k<0?ring.material.opacity*.7:1;const z=(.8+1.6*cl(k))*s;ring.scale.set(z,z,z)}
function tvSwat(direct){const a=act;if(a.done||a.st==='fall'||a.busy)return;const ok=a.st==='block'||direct;a.busy=true;wait(.38).then(()=>{if(act===a)a.busy=false});sSwish();
  moveHand('R',()=>mk(mo.p.clone().add(V(-.03,-.09,.02)),V(.15,.9,.25),V(.2,0,.95),V(-.8,-.6,-.1),[.10,.08,.10,.14],.05),.10).then(()=>{if(act===a)moveHand('R',grip(-1),.35)});
  if(!ok){hint(chap.on?'Too soon. It was still buzzing.':'Too soon. Wait for the ring.',900);a.t=Math.max(a.t,.5);return}
  a.hits++;sSlap();sChain(a.hits);flash.position.copy(mo.p);flash.material.color.set(0xffe2b0);tween(.3,k=>flash.material.opacity=(1-k)*.5,t=>t);acts();
  if(a.hits<ACTS.swats){mo.v.set((Math.random()-.5)*5,2.5,2);a.st='gone';a.t=chap.on?.7:2+Math.random();hint((chap.on?['','Got it! No. It is still moving. Do not trust it.']:['','Got it! It is still moving.','Once more!'])[a.hits],1100)}
  else if(chap.on)chOneEnd(a);else{a.st='fall';a.done=true;race.cars.length=0;tvDone(a)}}
async function tvDone(a){hunt.kills++;duelKill();save.paths.game=true;count('kills');to(face,'frown',0,.3);to(face,'smile',1,.4);sWin();hint('Got it! Clear road at last.',1900);await wait(3.2);if(act!==a)return;mo.loud=0;const n=hunt.stash.length;a.st='gone';a.t=99;mo.p.set(-.9,1.5,.6);mo.loud=1;say('Zzzzzzz');await wait(1.1);if(act!==a)return;say('');
  backToHunt(-1.0,1.05,.75,n===1?'One more was hiding. Finish it.':n+' more were hiding. Finish this.')}

/* ---- off to bed ---- */
const earSign={L:1,R:-1};
function lieDown(){P.sit=0;Object.assign(P,{yaw:Math.PI,pitch:-Math.PI/2+.02,roll:0,sp:.12,sy:0,sr:0,tilt:0});P.hip.set(BX,.695,4.98);feet.L.p.set(BX-.09,.62,4.15);feet.R.p.set(BX+.09,.62,4.15);feet.L.pole=feet.R.pole=V(0,1,0);feet.L.y=feet.R.y=Math.PI;feet.L.pitch=feet.R.pitch=-1.2;
  batHeld=batTwist=0;bat.position.set(-1.02,.10,5.45);bat.quaternion.copy(qe(0,.4,1.35));makeHand('L',rested(1));makeHand('R',rested(-1));cover.visible=true;settle()}
const rested=s=>()=>mk(V(BX-s*.13,.945+.006*Math.sin(T*1.55),5.12),V(s*.75,.05,-.5),V(0,-1,0),V(-s*.9,-.1,.3),[.35,.4,.45,.5],.3);
// screen side is world side here: the camera looks from her feet, so her left ear is on the right of the picture
const earPt=(side,gap)=>headPt(side*(.115+gap),1.50,.04+gap*.3);
async function bedAct(){const a={kind:'walk',hits:0,step:bedLight,dark:0};await fade(1);act=a;cam.free=true;lightStage(1);mo.mode='act';mo.c=V(-2.4,2.2,1.0);mo.p.copy(mo.c);mo.loud=0;standAt(-2.0,2.25,0);face.smile=.8;look.t.set(-2.1,1.0,6);look.speed=5;
  shot([-1.78,1.62,.95],[-2.02,1.0,3.6],46);await fade(0);say('Bed. Finally.');shot([-1.95,1.60,2.55],[-2.12,.95,5.2],54,3.0);await wait(.25);await walk([[-2.0,2.25],[-1.98,3.2],[-1.42,3.72]],.95);say('');
  // she takes in the room
  look.t.set(-3.2,1.5,4.9);look.speed=3;shot([-.62,1.72,3.30],[-2.45,.88,5.15],56,2.6);await wait(2.7);
  look.t.set(-1.25,1.40,5.0);shot([-1.12,1.46,5.02],[-1.42,1.34,3.72],30);await tween(.5,k=>face.smile=mix(.8,1.05,k));sCloth();await wait(1.5);
  await fade(1,.35);if(act!==a)return;lieDown();look.t.set(BX,2.2,5.3);look.speed=6;shot([-.98,1.52,4.30],[-2.02,.72,5.34],48);sCloth();await fade(0,.35);
  shot([-1.02,1.40,4.46],[-1.98,.74,5.40],43,3.4);say('So soft.');await wait(2.0);say('');look.t.set(-1.05,.9,5.9);
  await moveHand('R',()=>mk(V(-1.32,.70,5.60),V(.8,.2,.5),V(0,-.6,.6),V(.8,-.2,-.6),[.4,.7,.9,1.0],.6),.8,V(0,.08,0));sClick();tween(.25,k=>a.dark=k);await wait(.35);moveHand('R',rested(-1),.9,V(0,.08,0));look.t.set(BX,2.2,5.3);await wait(1.0);
  // eyes close
  shot([BX+.12,1.52,4.92],[BX,.84,5.56],38);shot([BX+.07,1.42,5.02],[BX,.84,5.57],34,3.6);await tween(1.4,k=>face.shut=k);face.smile=.6;say('Goodnight.');await wait(1.7);say('');await wait(1.1);
  // and then
  mo.c.copy(headPt(.28,1.62,.30));mo.p.copy(mo.c);mos.scale.setScalar(1.5);mo.loud=.5;await wait(.7);mo.loud=1;mo.c.copy(headPt(.075,1.415,.075));await wait(.75);if(act!==a)return;
  mo.loud=0;tone(60,.5,.5,'sine',0,32);nip('',true);face.shut=0;face.smile=0;face.frown=1;say('MY NECK!');mo.v.set(-2,1.6,-1);mo.c.set(BX-.6,1.6,4.9);await wait(1.7);if(act!==a)return;say('');
  shot([BX,1.60,4.86],[BX,.84,5.50],42,.8);Object.assign(a,{kind:'bed',st:'gap',t:1.6,side:'L',n:0,hit:bedSlap});$('acts').hidden=false;$('sides').hidden=false;acts();hint(touch?'Which ear? Tap the side that lights up.':'Which ear? Left is A, right is D. Watch which side lights up.',3200)}
function bedLight(dt){const a=act,d=a.dark||0;lamp.on=1;bedP.intensity=mix(4.6,.9,d);bedP.color.copy(bedCol).lerp(moonCol,d);kitP.intensity=5*(1-d);lampL.intensity=mix(15,6.5,d);lampL.color.copy(warmCol).lerp(moonCol,d);lampL.position.set(mix(-1.3,-2.9,d),2.2,mix(4.1,4.5,d));lampL.target.position.set(-1.9,.5,5.3);lampP.intensity=3.3*(1-d);tvL.intensity=0;amb.color.copy(ambBase).lerp(ambNight,d*.45);amb.intensity=mix(1.5,.55,d);bedLamp.color.set(0xffd9a0).multiplyScalar(1-.9*d);
  hunt.shake*=Math.exp(-dt*9);if(!calm)camera.position.add(V(Math.sin(T*71),Math.sin(T*83),0).multiplyScalar(hunt.shake));
  if(a.kind!=='bed')return;a.t-=dt;const s=earSign[a.side],lim=ACTS.ear[Math.min(a.hits,2)];
  if(a.st==='gap'){mo.c.set(BX+.5*Math.sin(T*1.1),1.25,5.2);mo.loud=.35;if(a.t<0&&!a.done){a.side=a.n&&Math.random()<.4?a.side:a.side==='L'?'R':'L';a.n++;a.st='ear';a.t=lim;earGlow()}}
  else if(a.st==='ear'){mo.c.copy(earPt(s,.05+.09*cl(a.t/lim))).add(V(0,.012*Math.sin(T*9),0));mo.loud=1;look.t.lerp(V(BX-s*.55,1.9,5.35),1-Math.exp(-dt*6));if(a.t<0){a.st='gap';a.t=1.5;earGlow();nip('Bitten. Watch which side lights up.');acts()}}
  else if(a.st==='fall'){mo.c.copy(mo.p).add(V(0,-.6,0));mo.loud=0}
  mo.pan=a.st==='ear'?s*.95:0;ringAt(mo.p,a.st==='ear'?a.t/lim:-1,.62)}
// side is a side of the picture: -1 left, 1 right
function earGlow(){const a=act,s=a&&a.st==='ear'?a.side:'';$('earL').classList.toggle('on',s==='R');$('earR').classList.toggle('on',s==='L')} // her right ear is on the left of the picture
function bedSlap(side){const a=act;if(a.kind!=='bed'||a.done||a.busy)return;const S=side>0?'L':'R',s=earSign[S],ok=(count('slaps'),0)||a.st==='ear'&&a.side===S;a.busy=true;wait(.4).then(()=>{if(act===a)a.busy=false});sSwish();
  moveHand(S,nearEar(.02,s),.11).then(()=>{if(act===a)moveHand(S,rested(s),.45,V(0,.1,0))});flinch.v+=-s*2.2;
  if(!ok){sSlap();hint(a.st==='ear'?'Wrong ear!':'Too soon.',800);return}
  a.hits++;sSlap();sChain(a.hits);flash.position.copy(mo.p);flash.material.color.set(0xffe2b0);tween(.3,k=>flash.material.opacity=(1-k)*.5,t=>t);acts();a.st='gap';a.t=1.1;earGlow();mo.v.set(-s*2,2.2,-1);
  if(a.hits<ACTS.swats)hint(['','Got it! Still buzzing.','One more slap!'][a.hits],1000);else{a.done=true;a.st='fall';bedDone(a)}}
async function bedDone(a){hunt.kills++;duelKill();save.paths.bed=true;count('kills');$('sides').hidden=true;sWin();hint('Got it. With my own face.',1900);await wait(2.0);if(act!==a)return;sClick();tween(.3,k=>a.dark=1-k);await wait(.8);say('Nobody sleeps until they are ALL gone.');await wait(1.9);say('');if(act!==a)return;
  const n=hunt.stash.length;backToHunt(-1.45,3.72,2.6,n===1?'One left. Then sleep.':n+' left. Then sleep.')}

/* ---- controls for both scenes ---- */
addEventListener('keydown',e=>{if(!act||e.repeat)return;if(/^Arrow|Space/.test(e.code))e.preventDefault();if(act.kind==='tv'&&(e.code==='Space'||chap.on&&/KeyW|ArrowUp/.test(e.code)))act.hit();else if(act.kind==='bed'){if(e.code==='KeyA'||e.code==='ArrowLeft')act.hit(-1);if(e.code==='KeyD'||e.code==='ArrowRight')act.hit(1)}});
$('tap').onclick=()=>act?.kind==='tv'?act.hit():tapR&&tapR();
for(const[i,s]of[['earL',-1],['earR',1]])$(i).addEventListener('pointerdown',e=>{e.preventDefault();act?.kind==='bed'&&act.hit(s)});
{const st=$('stage'),aim=e=>steerIn.x=(e.clientX/innerWidth-.5)*2.8;st.addEventListener('pointerdown',e=>{if(act?.kind!=='tv')return;const p=mo.p.clone().project(camera),x=(p.x+1)/2*innerWidth,y=(1-p.y)/2*innerHeight;if(chap.on){if(act.st==='block'||act.st==='drift'&&e.pointerType==='mouse'){act.hit();return}}else if(act.st!=='gone'&&Math.hypot(e.clientX-x,e.clientY-y)<80){act.hit(true);return}aim(e);steerIn.held=true});
  addEventListener('pointermove',e=>{if(act?.kind==='tv'&&!(e.pointerType==='mouse'&&T-(steerIn.key??-9)<2)&&(steerIn.held||e.pointerType==='mouse')){aim(e);if(e.pointerType==='mouse')steerIn.held=true}});addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')steerIn.held=false})}
