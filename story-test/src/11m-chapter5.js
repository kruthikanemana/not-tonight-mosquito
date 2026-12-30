/* ============================================================
   11m. CHAPTER 5: THE DETECTIVE
   Follow the last one, very quietly: walk when it flies, freeze when it
   turns round. It leads her past still water. Then she has to work out
   which water in the hall is the nest. It is her own plant.
   True: they lay eggs in still, old water, and the young live in it.
   ============================================================ */
const TAIL={fly:()=>lv(.62,.72,.86),grace:()=>lv(1.0,.75,.5),turn:()=>lv(5.2,4.2,3.2),stay:()=>lv(1.3,1.5,1.9),bite:()=>lv(4,8,12)};
const water=mat(0x5d5a2c,.12,{transparent:true,opacity:.86}),SAUCER=V(2.30,.0,-1.02);
// a big saucer under the plant. It has been there since chapter 1
add(lathe([[0,0],[.25,0],[.30,.055],[.285,.055],[.24,.012],[0,.012]],36),mat(0xa9552f,.8),[SAUCER.x,.002,SAUCER.z],{to:homeG});const water6=add(grid(36,1,(u,v)=>[.272*v*Math.sin(u*TAU),0,.272*v*Math.cos(u*TAU)],true),water,[SAUCER.x,.040,SAUCER.z],{to:homeG,cast:false});
const WRG=60,wrg=new THREE.InstancedMesh(tube([[0,0,-.010],[.002,0,-.004],[-.002,0,.004],[0,0,.010]],t=>{const r=.0024*Math.sqrt(Math.sin(Math.PI*cl(t*.86+.12)))*(1.2-t*.7);return[r,r]},12,8),mat(0x2a2216,.6),WRG);wrg.castShadow=false;wrg.frustumCulled=false;homeG.add(wrg);
function wriggle(){if(!wrg.visible)return;for(let i=0;i<WRG;i++){const a=i*2.4,r=.165+.095*((i*37%100)/100),t=T*(1.2+(i%5)*.3)+i;swO.position.set(SAUCER.x+r*Math.cos(a)+.012*Math.sin(t*.7),.043+.002*Math.sin(t),SAUCER.z+r*Math.sin(a)+.012*Math.cos(t*.6));swO.rotation.set(0,a+1.1*Math.sin(t*3.1)*((Math.sin(t*.9)>.2)?1:.15),.5*Math.sin(t*5));swO.scale.setScalar(1.5+(i%4)*.3);swO.updateMatrix();wrg.setMatrixAt(i,swO.matrix)}wrg.instanceMatrix.needsUpdate=true}
// her glass of water on a stool at the end of the bed, and the other wet things in the hall
const glassG=new THREE.Group();{const g=glassG,gl=mat(0xcfe8f2,.08,{transparent:true,opacity:.35});add(cyl(.15,.15,.03),oak,[0,.36,0],{to:g});for(let i=0;i<3;i++)add(cyl(.012,.014,.36,8),dark,[.10*Math.cos(i*2.1),0,.10*Math.sin(i*2.1)],{to:g});add(lathe([[0,0],[.028,0],[.034,.11],[.031,.11],[.026,.006],[0,.006]],20),gl,[0,.39,0],{to:g,cast:false});add(cyl(.028,.031,.07),mat(0x9fc8dc,.1,{transparent:true,opacity:.55}),[0,.397,0],{to:g,cast:false});g.position.set(-2.55,0,3.62);g.visible=false;scene.add(g)}
const drip=add(ball(.006,.009,.006,8),mat(0xbfe6ff,.1),[0,-9,0],{cast:false});
// where it flies. stop = what it shows her there
const PATH5=[[.85,1.38,2.0],[1.80,1.38,2.1],[1.82,1.38,3.2],[1.25,1.35,4.0],[1.45,1.25,5.05],{stop:'sink'},[1.1,1.35,4.9],[.55,1.38,3.9],[-.25,1.38,3.82],[-1.2,1.35,3.65],[-2.3,1.0,3.66],{stop:'glass'},[-2.0,1.38,3.3],[-2.0,1.38,2.6],[-1.6,1.35,1.4]];
const STOP5={sink:{at:[1.72,5.12],r:.62,n:'Look in the sink',rest:V(1.98,.93,5.62),cam:[V(1.55,1.38,5.15),V(2.08,.93,5.74),40],say:['My tap drips. Drip. Drip. The water keeps moving.','No. They need water that stands STILL.'],clue:'Still water'},
  glass:{at:[-2.18,3.46],r:.6,n:'Look at the glass',rest:V(-2.52,.52,3.62),cam:[V(-2.15,.86,3.30),V(-2.55,.46,3.62),36],say:['My glass from tonight. Still, but clean and fresh.','No. They want it OLD. Brown. Forgotten.'],clue:'Old water'}};
const SUS=[{k:'tea',n:'Cup of tea',at:[.10,1.12],r:.55,cam:[V(-.28,.86,1.12),V(.10,.43,1.55),36],no:'Tea. Still, but only an hour old. Not it.'},{k:'mug',n:'Mug on the desk',at:[-1.62,-.60],r:.5,cam:[V(-1.35,1.18,-.62),V(-1.62,.80,-1.08),34],no:'Coffee from Monday. Old, but no wrigglers. Just mould. Hello, mould.'},{k:'win',n:'Window sill',at:[2.12,.9],r:.6,cam:[V(1.75,1.35,.45),V(2.66,.93,.95),38],no:'Bone dry. And they did not come from outside.'},{k:'pot',n:'Plant',at:[1.92,-.66],r:.62}];
const clue5=F=>chTodo([['Still water',F.clue>0],['Old water',F.clue>1],['Dark and damp',F.clue>2]]);

async function chapFive(){await chCard(5);if(chap.n!==5)return;walkFrom(-.35,2.2,1.75);const N=run;chap.tvOff=true;phoneM.visible=false;glassG.visible=true;wrg.visible=true;
  belly.visible=true;belly.scale.setScalar(1.35);mos.scale.setScalar(1.7);const F=freeOn({step:step5,light:light5,p:V(...PATH5[0]),i:0,st:'gap',t:4.6,clue:0,turn:3,look5:0,spook:0,yaw:0,tried:{},speed:.72});mos.visible=true;mos.position.copy(F.p);clue5(F);chTodo();chap.lock=true;button('Look','look');
  $('fade').style.opacity=1;await fade(0,.5);chGoal('Follow it');hint('There. The last one. It is so full it can hardly fly.',2300);await wait(2.4);if(chap.free!==F)return;hint('It is going home. If I am quiet, it will show me where.',2400);await wait(2.3);if(chap.free!==F)return;chap.lock=false;F.st='tail';F.turn=3.5;tell('Follow it, quietly',touch?'Walk behind it. When it turns round: FREEZE.':'Walk behind it. When it turns round, let go of the keys: FREEZE.',4200)}
function light5(){const F=chap.free;if(!F)return;kitP.intensity*=.10;bedP.intensity=.45;bedP.color.copy(moonCol);lampL.intensity*=.55;lampP.intensity*=.5;amb.intensity*=.55;const f=[Math.sin(pl.cy),Math.cos(pl.cy)];torch.intensity=9;torch.position.set(pl.x+f[0]*.25,1.30,pl.z+f[1]*.25);const L=F.cam?F.cam.l:V(pl.x+f[0]*3,.95,pl.z+f[1]*3);torch.target.position.copy(L)}
function bug5(F,dt,flying){const t=T;mos.position.copy(F.p).add(V(.03*tri(t*3),.045*tri(t*2.1)-.02,.03*tri(t*2.6)).multiplyScalar(flying?1:0));mos.quaternion.slerp(qe(flying?-.12:.05,F.yaw,0),1-Math.exp(-dt*(F.look5?14:5)));wingsDo(wings,flying);
  if(bz&&AC){const d=Math.hypot(F.p.x-pl.x,F.p.z-pl.z),r=[-Math.cos(pl.cy),Math.sin(pl.cy)];F.buzz=[flying?Math.exp(-d*.6)*(F.look5?.05:.17):0,cl(((F.p.x-pl.x)*r[0]+(F.p.z-pl.z)*r[1])/(d+.3),-1,1)*.8,1]}}
function step5(dt){const F=chap.free,sp=Math.hypot(pl.vx,pl.vz);wriggle();
  if(F.st==='tail')tail5(F,dt,sp);
  else if(F.st==='stop'){bug5(F,dt,false);const S=STOP5[F.stop];guide1(F,F.cam?null:S.at,S.n,dt);if(!F.cam&&nearTo(S.at[0],S.at[1],S.r)){hint(touch?'Hold Look.':'Hold Space to look.',300);if(holdHere(F,F.stop,.4,dt))look5(F,S)}else ringBtn(0)}
  else if(F.st==='find')find5(F,dt);
  else{if(F.st!=='lost')bug5(F,dt,F.st==='gap');guide1(F,null,'',dt)}
  if(F.drip){F.drip.t+=dt;const q=F.drip.t%1.1;drip.position.set(2.10,1.15-4.9*q*q,5.86);if(drip.position.y<.92)drip.position.y=-9;if(q<dt)tone(1500,.05,.09,'sine',.18,900)}else drip.position.y=-9}
function tail5(F,dt,sp){const d=Math.hypot(F.p.x-pl.x,F.p.z-pl.z),W=PATH5[F.i];
  if(!W){F.st='lost';lost5(F);return}if(W.stop){F.st='stop';F.stop=W.stop;F.i++;F.look5=0;F.p.copy(STOP5[W.stop].rest);if(W.stop==='sink')F.drip={t:0};chGoal('What did it land on?');hint('Silence. It landed.',1500);sClick();return}
  // now and then it turns round and listens
  if(F.look5>0){F.look5-=dt;F.yaw=Math.atan2(pl.x-F.p.x,pl.z-F.p.z);F.gr-=dt;const e=F.gr>0?0:cl(-F.gr/TAIL.stay());if(F.gr<0&&sp>.28){F.look5=0;F.turn=TAIL.turn();F.bad=(F.bad||0)+1;chOuch();chLose(TAIL.bite());bump(['cheekR','armR','brow','armL'][(chap.bumps||0)%4]);hint(F.bad>1?'It saw her move and bit her. Let go of EVERYTHING when it turns.':'It saw her move. Bitten!',2200);F.i=Math.max(0,F.i-(PATH5[F.i-1]?.stop?0:1))}else if(F.look5<=0){F.turn=TAIL.turn()*(.8+.5*Math.random());hint('It did not see her. Go.',900);sClick()}
    meter('FREEZE!',1-e,true);ring.position.copy(F.p);ring.material.color.set(0xff3a2a);ring.material.opacity=1;ring.scale.setScalar(.9)}
  else{F.turn-=dt;meter();const to3=V(...W).sub(F.p),l=to3.length(),far=d>2.5,v=TAIL.fly()*(far?0:1)*(d<.9?1.35:1);if(l<.12)F.i++;else if(!far){F.p.addScaledVector(to3.normalize(),Math.min(l,v*dt));const y=Math.atan2(to3.x,to3.z);F.yaw+=wrap(y-F.yaw)*(1-Math.exp(-dt*4))}
    if(far&&T-(F.farT||0)>5){F.farT=T;hint('It waits for her. Do not lose it.',1500)}
    if(F.turn<0&&!far&&!inWall5(F.p)){F.gr=TAIL.grace();F.look5=F.gr+TAIL.stay();tone(1250,.12,.16,'square');tone(1650,.16,.14,'square',.10);clearTimeout(say.h);hint('FREEZE!',900+TAIL.stay()*500)}
    ring.position.copy(F.p);ring.material.color.set(0xffffff);ring.material.opacity=.55;ring.scale.setScalar(1.1)}
  bug5(F,dt,true);const fp=push(V(F.p.x,0,F.p.z));guide1(F,d>1.05&&!F.look5?[fp.x,fp.z]:null,'It went this way',dt);goalM.material.opacity=0}
const inWall5=p=>Math.abs(p.z-3)<.55||Math.abs(p.x+.25)<.55&&p.z>3;
async function look5(F,S){F.cam={p:S.cam[0],l:S.cam[1],f:S.cam[2]};chap.lock=true;moveHand('R',()=>mk(body(-.14,1.20,.36),bdir(.1,.1,1),bdir(1,0,0),bdir(-.8,-.8,-.2),[1,1.1,1.1,1.1],.6),.4);await wait(.7);for(const s of S.say){if(chap.free!==F)return;say(s);await wait(2.7)}say('');if(chap.free!==F)return;F.clue++;clue5(F);sChain(F.clue);F.cam=null;moveHand('R',huntHand('R'),.4);F.drip=null;chap.lock=false;F.st='tail';F.turn=2.6;F.p.y+=.25;tell('Follow it, quietly',`Clue: ${S.clue.toLowerCase()}. There it goes again.`,2300)}
async function lost5(F){mos.visible=false;F.buzz=null;meter();goalM.material.opacity=0;hint('It is gone! It is in here somewhere.',2000);await wait(2.1);if(chap.free!==F)return;F.clue=3;clue5(F);sChain(3);F.st='find';F.speed=1;button('Search','search');tell('Where is the nest?','Still. Old. Dark and damp. Think. Where would they live?',4600)}
function find5(F,dt){let m=null,md=9;for(const s of SUS){if(F.tried[s.k])continue;const d=Math.hypot(s.at[0]-pl.x,s.at[1]-pl.z);if(d<md){md=d;m=s}}F.t5=(F.t5||0)+dt;
  // after a while the plant starts to hum, so nobody is stuck
  const hint5=F.t5>lv(14,24,40);if(hint5&&(F.hum=(F.hum||0)-dt)<0){F.hum=1.6;const d=Math.hypot(POT.x-pl.x,POT.z-pl.z);tone(560,.5,.03+.10*Math.exp(-d),'sawtooth',0,620)}
  guide1(Object.assign(F,{noTurn:true}),!F.cam&&hint5?[1.92,-.66]:!F.cam&&md<1.1?m.at:null,hint5?'Something hums':m?.n||'',dt);if(F.cam||!m)return;
  if(md<m.r){hint(`${m.n}. ${touch?'Hold Search.':'Hold Space to search.'}`,300);if(holdHere(F,m.k,m.k==='pot'?1.4:.5,dt,m.k==='pot'?k=>{noise(.1,500+500*k,.5,'bandpass',3);hunt.shake=.006}:null)){F.tried[m.k]=1;m.k==='pot'?nest5(F):wrong5(F,m)}}else ringBtn(0)}
async function wrong5(F,s){F.cam={p:s.cam[0],l:s.cam[1],f:s.cam[2]};chap.lock=true;await wait(.7);say(s.no);await wait(3);say('');if(chap.free!==F)return;chLose(lv(0,5,10));F.cam=null;chap.lock=false;if(!SUS.some(q=>!F.tried[q.k]&&q.k!=='pot'))F.t5=99}
async function nest5(F){const N=run;chap.lock=true;chCut(true);chTodo();chGoal('');F.cam={p:V(1.86,.62,-.52),l:V(2.22,.05,-.98),f:40};moveHand('R',huntHand('R'),.4);sCloth();await wait(1.2);say('Oh no.');await wait(1.5);F.cam={p:V(2.04,.30,-.74),l:V(2.17,.04,-.90),f:30};F.camK=.45;F.from=cam.p.clone();F.fromL=cam.l.clone();F.fromF=cam.f;say('Wrigglers. Hundreds of baby mosquitoes.');await wait(2.8);say('I water this plant every Sunday.');await wait(2.5);say('I have been FEEDING them.');await wait(2.3);say('');if(run!==N)return;
  // and up she comes
  F.from=cam.p.clone();F.fromL=cam.l.clone();F.fromF=cam.f;F.camK=.01;F.cam={p:V(1.72,1.02,-.40),l:V(2.28,1.06,-1.0),f:42};leafShake(2.4);hunt.shake=.01;const q=bugs[QUEEN];breed(q,'queen');q.name='';q.st='off';q.g.visible=true;q.g.scale.setScalar(6);q.g.rotation.set(-.1,Math.atan2(1.72-2.2,-.40+.92),0);const y={v:.45};tween(1.9,k=>{q.g.position.set(2.18,mix(.62,1.09,k),-.90);y.v=k});tone(62,2.4,.28,'sawtooth',0,48);leafQ.visible=true;await wait(2.3);
  F.q=true;await queenSay('You are late with the water.',2.7);if(run!==N)return;$('fade').style.transitionDuration='0s';$('fade').style.opacity=1;sCut();q.g.visible=false;leafQ.visible=false;await wait(.5);freeOff();mos.visible=true;belly.visible=false;glassG.visible=false;hunt.on=false;document.body.classList.remove('hunting');cliff(5)}
// a few leaves that move, in front of the ones that are part of the house
const leafQ=new THREE.Group();leafQ.visible=false;{const m=mat(0x4f9a5d,.7,{side:THREE.DoubleSide});for(let i=0;i<7;i++){const a=i*.9+2.2,h=new THREE.Group();h.rotation.y=a;add(grid(4,10,(u,v)=>{const w=.055*Math.sin(Math.PI*Math.pow(cl(v),.7))+.002,r=.26*v,y=.52*(v-.35*v*v);return[(u-.5)*2*w,y,r]}),m,[0,0,0],{to:h,cast:false});leafQ.add(h)}leafQ.position.set(2.36,.28,-1.08);scene.add(leafQ)}
function leafShake(s){leafQ.visible=true;for(let i=0;i<s*8;i++)noise(.1+Math.random()*.1,1500+Math.random()*900,.35);tween(s,k=>leafQ.children.forEach((h,i)=>h.rotation.x=.12*Math.sin(k*s*26+i*2)*(1-k)))}
