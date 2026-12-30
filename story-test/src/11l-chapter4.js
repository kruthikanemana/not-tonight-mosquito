/* ============================================================
   11l. CHAPTER 4: THE TRAP
   2:40 to 3:00: make the hall the only bright place, open the window,
   fetch the fan. Any order. At 3:00 they come in clouds and she blows
   them out. No swatting. True: they follow light, they hate wind.
   ============================================================ */
const TRAP={clouds:()=>lv(3,5,6),time:()=>lv(70,52,40),slow:()=>lv(.28,.46,.62),bite:()=>lv(4,8,12),help:()=>lv(1,.65,.25)};
const WIN4=V(2.62,1.42,.9),FAN0=V(.62,0,4.66);
// the lower half of the hall window. It slides up
const sashG=new THREE.Group();{const g=sashG,w=mat(0xefe8da,.6);for(const[p,s]of[[[0,-.30,0],[.035,.05,1.30]],[[0,.30,0],[.035,.05,1.30]],[[0,0,-.62],[.035,.62,.05]],[[0,0,.62],[.035,.62,.05]]])add(rbox(...s,.008),w,p,{to:g,cast:false});add(plane(1.2,.56),glow(0xbcd4ff,{transparent:true,opacity:.10,depthWrite:false}),[0,0,0],{to:g,r:[0,-Math.PI/2,0],cast:false,recv:false});g.position.set(2.655,1.20,.9);homeG.add(g)}
// two light switches
const swM={kit:add(rbox(.075,.11,.014,.004),mat(0xf4f1ea,.5),[1.08,1.18,3.062],{cast:false,to:homeG}),bed:add(rbox(.075,.11,.014,.004),mat(0xf4f1ea,.5),[-1.28,1.18,3.062],{cast:false,to:homeG})},knobs={};
for(const k in swM)knobs[k]=add(rbox(.03,.045,.018,.004),mat(0xffd257,.5),[0,.012,.010],{to:swM[k],cast:false});
// the fan
const fanG=new THREE.Group(),fanB=new THREE.Group();{const w=mat(0xa9a69c,.6),t=mat(0x17706c,.6);const o={to:fanG,cast:true};
  add(grid(40,8,(u,v)=>{const a=u*TAU,b=v*TAU,R=.165+.011*Math.cos(b);return[R*Math.sin(a),R*Math.cos(a),.055*Math.sin(b)]}),t,[0,0,0],o);
  for(let i=0;i<14;i++){const a=i/14*Math.PI;add(rbox(.004,.32,.004,.0015),w,[0,0,.058],{...o,r:[0,0,a],cast:false})}add(ball(.028,.028,.02),t,[0,0,.05],o);
  add(cyl(.05,.045,.09),w,[0,0,-.10],{...o,r:[Math.PI/2,0,0]});add(cyl(.016,.016,.13),w,[0,-.30,-.03],o);add(cyl(.10,.09,.03,28),t,[0,-.33,-.03],o);
  for(let i=0;i<4;i++){const h=new THREE.Group();h.rotation.z=i*TAU/4;add(grid(6,8,(u,v)=>{const r=.02+.125*v,s=(u-.5)*(.05+.07*Math.sin(Math.PI*v));return[s,r,s*.35]}),mat(0xffd257,.5,{side:THREE.DoubleSide}),[0,0,0],{to:h,cast:false});fanB.add(h)}
  fanG.add(fanB);scene.add(fanG);fanG.visible=false}
const wind=Array.from({length:16},(_,i)=>{const m=add(rbox(.004,.004,.24,.0015),glow(0xdff3ff,{transparent:true,opacity:0,depthWrite:false}),[0,-9,0],{cast:false,recv:false});return{m,t:i/16,x:0,y:0}});
// smells better than she does
const sockM=new THREE.Group();{const c=mat(0xf3ead8,.95),o=mat(0xf2a65a,.95),t={to:sockM};add(tube([[0,0,-.08],[0,0,-.02],[0,0,.05],[.03,.001,.075],[.07,.002,.088]],()=>[.030,.026],16,10),c,[0,0,0],t);add(ball(.030,.026,.030,12),o,[.066,.002,.088],t);add(cyl(.034,.034,.02,16),o,[0,0,-.085],{...t,r:[Math.PI/2,0,0]});sockM.position.set(2.60,.935,1.16);sockM.visible=false;homeG.add(sockM)}
let fanV=0;
const fanHand=s=>()=>mk(body(s*.155,1.12+.006*Math.sin(T*2),.31),bdir(-s*.15,.15,1),bdir(-s,0,0),bdir(s*.9,-.8,-.1),[.9,.95,1,1.05],.5);
const fanGrab=()=>{moveHand('L',fanHand(1),.35);moveHand('R',fanHand(-1),.35)},fanDrop=()=>{moveHand('L',huntHand('L'),.35);moveHand('R',huntHand('R'),.35)};
// on = blowing. carried = in her hands
function fanStep(dt,on,carried){fanV+=((on?34:0)-fanV)*(1-Math.exp(-dt*5));fanB.rotation.z-=fanV*dt;if(carried){fanG.position.copy(body(0,1.13,.37));fanG.rotation.set(0,P.yaw,0)}
  const f=V(Math.sin(fanG.rotation.y),0,Math.cos(fanG.rotation.y)),r=V(f.z,0,-f.x);for(const w of wind){w.t+=dt*1.7;if(w.t>1){w.t-=1;w.x=(Math.random()-.5)*.24;w.y=(Math.random()-.5)*.24}const q=.15+w.t*2.5;w.m.position.copy(fanG.position).addScaledVector(f,q).addScaledVector(r,w.x*(1+w.t*3));w.m.position.y+=w.y*(1+w.t*2.4);w.m.rotation.y=fanG.rotation.y;w.m.material.opacity+=((on?.42*Math.sin(Math.PI*w.t):0)-w.m.material.opacity)*.4;w.m.visible=w.m.material.opacity>.01}
  if(on&&(fanStep.t=(fanStep.t||0)-dt)<0){fanStep.t=.09;noise(.24,420+fanV*5,.22,'bandpass',.7);noise(.2,1500,.06)}}
// put back everything chapters 4 to 6 move about
function chExtra(){sockM.visible=false;fanG.visible=false;for(const w of wind)w.m.visible=false;sashG.position.y=1.20;bedP.position.set(-1.7,2.15,4.5);for(const k in knobs)knobs[k].rotation.x=0;kitP.color.set(0xfff0d4);chap.tvCall=null;dayM.visible=false;stingM.material.opacity=0;water6.visible=true;water6.scale.setScalar(1);wrg.visible=true;bugs[QUEEN].g.visible=false;moon.intensity=9;for(const b of swarm.b){b.c=null;b.gone=false}glassG.visible=false;leafQ.visible=false}

async function chapFour(){await chCard(4);if(chap.n!==4)return;walkFrom(-2.0,2.2,2.5);const N=run;chCut(true);face.frown=.7;look.t.set(-.6,1.5,2.4);$('fade').style.opacity=1;
  hunt.on=false;act={kind:'cut',step:hall4};mo.mode='act';mo.c=V(0,-5,0);mo.p.copy(mo.c);mo.loud=0;document.body.classList.remove('hunting');shot([-.55,1.55,.75],[-1.98,1.36,2.2],38);shot([-.80,1.52,1.0],[-1.98,1.38,2.2],34,8);await fade(0,.4);
  say('Three o\u2019clock. They are ALL coming. I cannot hit them all.');await wait(2.9);say('Think. They follow smell, warmth and light. They hate wind.');to(face,'frown',.2,.6);await wait(2.7);face.smile=.7;say('One smelly sock. One big fan. Goodbye.');await wait(2.5);say('');if(run!==N)return;
  act=null;face.smile=0;walkFrom(-2.0,2.2,2.5);fanG.visible=true;fanG.position.copy(FAN0).setY(.35);fanG.rotation.set(0,-2.4,0);
  const F=freeOn({step:step4,light:light4,t:TRAP.time(),T:TRAP.time(),win:false,kit:false,bed:false,fan:false,st:'prep',heat:0,g:[]});todo4(F);button('Use','use');tell('Get ready for 3:00',touch?'Go to a yellow ring and hold the button. Any order you like.':'Go to a yellow ring and hold Space. Any order you like.',4200)}
function hall4(dt){lamp.on=1;kitP.intensity=5;bedP.intensity=4;amb.intensity=1.5;tvL.intensity=0;swarmStep(dt)}
const todo4=F=>chTodo([['Open the window',F.win],['Kitchen light off',F.kit],['Bedroom light off',F.bed],['Get the fan (kitchen)',F.fan]]);
function light4(){const F=chap.free;if(!F)return;if(F.kit)kitP.intensity*=.05;if(F.bed)bedP.intensity=0;if(F.win){phoneH.position.set(2.56,1.02,.9);phoneH.material.opacity=.85+.1*Math.sin(T*5);if(F.bed){bedP.position.set(2.2,1.35,.9);bedP.color.set(0xa8c8ff);bedP.intensity=3.4}}if(F.kit&&F.bed)amb.intensity*=.62}
const JOBS4=[{k:'win',at:[2.12,.9],n:'Window',s:1.3,say:'Window open. My gym sock and a light on the sill. Dinner, everyone!',go(F){const y=sashG.position.y;tween(.5,k=>sashG.position.y=mix(y,1.80,k));phoneM.visible=true;phoneM.position.set(2.62,.90,.9);sockM.visible=true;noise(1.2,300,.5,'lowpass')},snd:k=>{noise(.12,900+k*500,.5,'bandpass',5);sashG.position.y=1.2+.4*k}},
  {k:'kit',at:[1.08,3.42],n:'Light switch',s:.35,say:'Kitchen: dark.',go(){sClick();knobs.kit.rotation.x=.5}},{k:'bed',at:[-1.28,3.42],n:'Light switch',s:.35,say:'Bedroom: dark.',go(){sClick();knobs.bed.rotation.x=.5}},
  {k:'fan',at:[FAN0.x+.12,FAN0.z-.42],n:'Fan',s:.5,say:'My fan. The cord is very long. Do not ask.',go(F){fanGrab();sClick();F.speed=.95}}];
function step4(dt){const F=chap.free;fanStep(dt,F.st!=='prep'&&F.on,F.fan);if(F.st==='prep')return prep4(F,dt);swarmStep(dt);if(F.st==='herd')herd4(F,dt);else if(F.st==='shut'){guide1(F,[2.12,.9],'Shut it!',dt);F.late+=dt;if(F.late>14&&!F.back){F.back=true;hint('Quick, before they come back!',1800);chLose(5)}
    if(nearTo(2.12,.9,.6)){if(holdHere(F,'shut',1,dt,k=>{noise(.12,900-k*400,.6,'bandpass',5);sashG.position.y=1.8-.6*k})){F.st='end';fourEnd()}}else ringBtn(0)}else guide1(F,null,'',dt)}
function prep4(F,dt){F.t-=dt;const L=JOBS4.filter(j=>!F[j.k]);meter('Until 3:00',F.t/F.T,F.t<10);if(F.t<10&&F.t>0&&(F.t|0)!==((F.t+dt)|0))tone(880,.06,.10,'square');
  // too slow: the first ones are early
  if(F.t<0){F.t+=12;F.T=12;chOuch();chLose(TRAP.bite());bump(Math.random()<.5?'armL':'cheekL');hint('One came early and bit her. Hurry!',1700)}
  let m=null,md=99;for(const j of L){const d=Math.hypot(j.at[0]-pl.x,j.at[1]-pl.z)+(roomAt(pl.x,pl.z)===roomAt(...j.at)?0:2);if(d<md-(j===F.job?.6:0)){md=d;m=j}}F.job=m;if(!m){F.st='come';come4(F);return}
  guide1(F,m.at,m.n,dt);if(nearTo(m.at[0],m.at[1],.62)){if(holdHere(F,m.k,m.s,dt,m.snd)){F[m.k]=true;m.go(F);todo4(F);hint(m.say,2300);F.nag=0}else if(!held())hint(touch?'Hold the button.':'Hold Space.',300)}else ringBtn(0)}
async function come4(F){meter();chTodo();chGoal('');const early=F.t;if(early>5){chLose(-Math.min(10,early/3|0));hint(`Ready early! ${Math.min(10,early/3|0)} minutes of sleep back.`,1800);await wait(1.9)}if(chap.free!==F)return;
  for(let i=0;i<3;i++){tone(392,1.3,.16,'sine');tone(784,.8,.05,'sine');say(['3','3:0','3:00'][i]);await wait(.6)}if(chap.free!==F)return;
  // they say hello first
  await fade(1,.2);if(chap.free!==F)return;spawn(-.6,1.0,2.5);await fade(0,.25);
  const K=TRAP.clouds(),s=camera.aspect<1,C=body(0,1.62,1.75);C.x=cl(C.x,-1.9,1.9);C.z=cl(C.z,-.9,2.2);const y=pl.cy=Math.atan2(C.x-pl.x,C.z-pl.z),R=V(-Math.cos(y),0,Math.sin(y));swarmOn(V(2.1,1.2,-.9),V(.5,.4,.5),s?1.5:2.0);swarm.face=y+Math.PI;F.cam={p:V(pl.x,1.55,pl.z).addScaledVector(V(Math.sin(y),0,Math.cos(y)),.1),l:C,f:54};mo.loud=1;tone(470,1.6,.08,'sawtooth',0,640);swarmWrite('HI',C,R,s?1.0:2.1);say('');await wait(2.9);if(chap.free!==F)return;
  F.cam=null;F.g=Array.from({length:K},(_,i)=>{const a=i/K*TAU+.6;return{c:V(cl(-.2+1.7*Math.cos(a),-2.2,1.5),1.5,cl(.9+1.5*Math.sin(a),-1,2.4)),v:V(),bite:0,i}});swarm.mode='cloud';swarm.s=1.4;swarm.r.set(.27,.24,.27);swarm.b.forEach(b=>{b.q=.4+.6*Math.random();b.c=F.g[b.i%K].c});
  F.st='herd';F.K=K;F.outT=T;F.speed=1.05;button('Blow','blow');tell(`Blow them out: ${K} clouds`,touch?'Get behind a cloud and hold Blow. Push it to the window.':'Get behind a cloud and hold Space. Push it to the window.',5000);chTodo([['Stand behind a cloud',false],['Blow it to the window',false]])}
function herd4(F,dt){const f=V(Math.sin(pl.cy),0,Math.cos(pl.cy)),L=F.g.filter(g=>!g.out);if(F.hot&&F.heat<.4)F.hot=false;const on=F.on=held()&&!F.hot&&F.fan;F.speed=on?.75:1.05;F.heat=cl(F.heat+(on?dt/lv(8,6,4.5):-dt/1.8));if(F.heat>=1&&!F.hot){F.hot=true;hint('The fan is hot. Let go for a moment.',1400);sDud()}meter('Fan heat',F.heat,F.heat>.7);
  let near=null,nd=99;for(const g of L){const d=Math.hypot(g.c.x-pl.x,g.c.z-pl.z);if(d<nd){nd=d;near=g}}
  for(const g of F.g){if(g.out){g.t+=dt;g.c.x+=dt*1.6;g.c.y+=dt*.15;continue}const t=T+g.i*2.1,her=V(pl.x-g.c.x,0,pl.z-g.c.z),d=her.length(),W=V(WIN4.x-g.c.x,WIN4.y-g.c.y,WIN4.z-g.c.z),wd=W.length();
    g.v.addScaledVector(her.normalize(),dt*2.4*TRAP.slow()*(d<.35?-1:1)).add(V(Math.sin(t*1.3),(1.5-g.c.y)*2+.3*Math.sin(t*2),Math.cos(t*1.1)).multiplyScalar(dt*.45));
    for(const q of F.g)if(q!==g&&!q.out){const e=g.c.clone().sub(q.c),l=e.length()||.1;if(l<.8)g.v.addScaledVector(e,dt*(.8-l)*3/l)}
    // the wind: a cone in front of the fan
    const a=Math.abs(wrap(Math.atan2(g.c.x-pl.x,g.c.z-pl.z)-pl.cy));if(on&&d<3&&(a<.62||d<.55)){const p=6.2*(1-d/3.6),u=W.clone().normalize();g.v.addScaledVector(f,p*dt);if(f.dot(u)>.15)g.v.addScaledVector(u,p*dt*TRAP.help());g.blown=T}
    if(wd<1.25)g.v.addScaledVector(W.normalize(),dt*4.5); // the light on the sill does the rest
    g.v.multiplyScalar(Math.exp(-dt*2.6));g.c.addScaledVector(g.v,dt);g.c.x=cl(g.c.x,-2.4,2.62);g.c.z=cl(g.c.z,-1.15,2.65);g.c.y=cl(g.c.y,1.1,1.95);
    if(wd<.42||g.c.x>2.42&&Math.abs(g.c.z-.9)<.62){g.out=true;g.t=0;F.outT=T;const n=F.g.filter(q=>!q.out).length;sChain(F.K-n);hint(n?['Out you go!','Mind the step.','Do write.','Bye bye.'][(F.K-n)%4]+` ${n} left.`:'ALL OUT! Shut the window!',1700);chGoal(`Blow them out: ${n} left`);chTodo();if(!n){F.st='shut';F.noTurn=false;F.late=0;F.on=false;button('Shut','shut');tell('Shut the window',touch?'Run! Hold the button at the window.':'Run! Hold Space at the window.',2600);meter();return}continue}
    // too close for too long: a bite
    g.bite=d<.62&&!(T-(g.blown||-9)<.4)?g.bite+dt:Math.max(0,g.bite-dt);if(g.bite>lv(1.8,1.2,.9)){g.bite=-1.2;chOuch();chLose(TRAP.bite());bump(['armL','armR','cheekL','cheekR','brow'][(chap.bumps||0)%5]);g.v.addScaledVector(her,-2.6);hint('They got her! Blow them away.',1400)}}
  if(!near){F.buzz=null;return}F.buzz=[.05+.16*Math.exp(-nd*.8),0,1];const c=near.c,W=V(WIN4.x-c.x,0,WIN4.z-c.z).normalize(),sp=push(V(cl(c.x-W.x*1.0,-2.45,2.4),0,cl(c.z-W.z*1.0,-1.2,2.4))),face1=Math.atan2(c.x-pl.x,c.z-pl.z),good=Math.abs(wrap(face1-Math.atan2(W.x,W.z)))<.75;
  ring.position.copy(c);ring.material.color.set(near.bite>.3?0xff3a2a:good?0x8fe3b4:0xffffff);ring.material.opacity=.9;ring.scale.setScalar(2.4);
  // when she stands well, or is blowing, the view goes to the cloud. Otherwise the ring on the floor shows where to stand
  const go=!good&&!on&&(chap.diff<2||T-F.outT>10);guide1(Object.assign(F,{noTurn:!go}),go?[sp.x,sp.z]:null,'Stand here',dt);if(!go&&!inp.drag&&T-F.look>.7)pl.cy+=wrap(face1-pl.cy)*(1-Math.exp(-dt*(on?5:3)));if(good&&nd<2.4&&!on&&!F.hot)hint(touch?'Now! Hold Blow!':'Now! Hold Space!',300)}
async function fourEnd(){const N=run;meter();chTodo();chGoal('');sashG.position.y=1.2;sClick();freeOff();fanG.visible=false;fanV=0;for(const w of wind)w.m.visible=false;chCut(true);hint('Shut.',900);await wait(.8);await fade(1,.25);if(run!==N)return;swarmOff();hunt.on=false;bugs.forEach(b=>{b.st='off';b.g.visible=false});document.body.classList.remove('hunting');act={kind:'cut',step:cut4};cam.free=true;fanDrop();standAt(1.75,1.62,1.9);face.frown=0;face.smile=.9;look.t.set(2.7,1.4,.9);look.speed=6;mo.mode='act';mo.loud=0;mo.c=V(.4,1.9,2.6);mo.p.copy(mo.c);mo.v.set(0,0,0);belly.visible=true;belly.scale.setScalar(1.25);mos.scale.setScalar(2.1);mos.visible=true;
  shot([.55,1.60,.55],[1.85,1.36,1.55],42);shot([.72,1.56,.66],[1.85,1.38,1.52],38,5);await fade(0,.3);say('Goodnight, all of you.');await wait(1.9);say('');
  // one of them is not going anywhere
  mo.loud=.75;mo.c=V(1.35,1.50,1.35);await wait(1.0);face.smile=0;look.t.set(1.25,1.5,1.2);face.frown=.4;say('Zzz');await wait(1.0);say('The window is shut. So where are YOU going?');mo.c=V(.1,1.45,.9);look.t.set(-.4,1.4,.4);await wait(1.2);shot([1.9,1.55,2.2],[-.6,1.35,.2],44,1.4);mo.c=V(-1.1,1.35,1.2);await wait(1.5);mo.c=V(-2.0,1.25,2.7);await wait(1.0);mo.loud=.2;mo.c=V(-2.0,1.2,3.6);await wait(.9);say('');mo.loud=0;await fade(1,.35);if(run!==N)return;act=null;belly.visible=false;cam.free=false;cliff(4)}
function cut4(dt){lamp.on=1;kitP.intensity=0;bedP.intensity=1.8;bedP.position.set(2.2,1.35,.9);bedP.color.set(0xa8c8ff);amb.intensity=1.15;tvL.intensity=0}
