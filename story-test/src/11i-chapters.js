/* ============================================================
   11i. THE STORY IN CHAPTERS (chapters 2 and 3 are here, 1 in 11j, 4 to 6 in 11l to 11n)
   One rule runs through all of it: buzzing means it is flying,
   silence means it has landed.
   1 see it (drive, and swat when it goes quiet)
   2 hear it (a dark house, a phone light that attracts them, a lever)
   3 use it (you are the mosquito: loud when fast, silent when landed)
   ============================================================ */
const CH=NIGHTS.push({name:'The story',bugs:[],pack:1,bold:0,roam:0,dodge:0,dive:2,par:{bat:99,hands:99},intro:''})-1;
const CHAPS=[null,
  {t:'Just one mosquito',at:'1:30 am',m:450,s:'The biggest interview of her life is at 9:00. She only needs to sleep.'},
  {t:'Lights out',at:'1:45 am',m:435,s:'The power is out. Find the lever in the kitchen and pull it.'},
  {t:'The other side',at:'2:20 am',m:400,s:'You are not the girl any more.'},
  {t:'The trap',at:'2:40 am',m:380,s:'She cannot hit them all. She can outsmart them.'},
  {t:'The detective',at:'3:40 am',m:320,s:'One is left. It knows where they come from.'},
  {t:'The Queen',at:'5:00 am',m:240,s:'The sun is coming. Only one of them stays.'}];
const chap={on:false,n:0,open:1,lost:0,d:null,lock:false,go:false,goHit:false,best:0,diff:1,at:{},free:null,bumps:0};
const CHSAVE='mosq-story-1';
try{const s=JSON.parse(localStorage.getItem(CHSAVE)||'{}');chap.grade=s.v===2&&s.grade||'';chap.open=cl(+s.open||1,1,6);chap.diff=[0,1,2].includes(s.diff)?s.diff:1;chap.at=s.at||{}}catch(e){}
const chStore=()=>{try{localStorage.setItem(CHSAVE,JSON.stringify({v:2,open:chap.open,grade:chap.grade,diff:chap.diff,at:chap.at}))}catch(e){}};
const mins=n=>n>=60?`${n/60|0} h ${n%60?n%60+' min':''}`.trim():n+' min';
const sleepLeft=n=>Math.max(0,CHAPS[n].m-chap.lost);
function chLose(n){chap.lost+=n;$('chLost').textContent='Sleep left: '+mins(sleepLeft(chap.n||1))}
const hp=n=>{$('chHp').textContent=n===undefined?'':'\u2665'.repeat(n)+'\u2661'.repeat(3-n)};
const chGoal=t=>{$('chGoal').textContent=t||''};
const chOuch=()=>{flinch.v+=3.6;hunt.shake=.03;sBite();const e=$('ouch');e.classList.remove('go');void e.offsetWidth;e.classList.add('go')};
// put every bit of chapter screen furniture away
// a story scene: W, Space or the Skip button runs it at speed
function chCut(on){chap.cut=on;chap.cutT=T;ff=1;$('skip').hidden=!on;if(on)$('chKeys').hidden=true}
function chClear(){chCut(false);freeOff();$('chNext').hidden=$('ask2').hidden=true;chExtra();chap.keep=false;roamOff();hp();slipM.visible=canM.visible=false;chap.tvOff=false;for(const i of['chPad','chMeters','chKeys','chWay','ripL','ripR'])$(i).hidden=true;swarmOff();$('chL').firstChild.data='Slap left';$('chR').firstChild.data='Slap right';$('chW').firstChild.data='Walk';chap.hold=false;chap.sx=0;chap.d=null;chGoal('');document.body.classList.remove('ch2','ch3');chap.lock=false;chap.go=chap.goHit=false;torch.intensity=0;phoneM.visible=false;phoneH.material.opacity=0;camera.near=.05;camera.updateProjectionMatrix();mos.visible=true;belly.visible=false;ring.material.opacity=0}
// the black card between chapters. Resolves when it is over; a tap or a key skips the wait
async function chCard(n){const c=CHAPS[n];$('cardN').textContent='Chapter '+n;$('cardT').textContent=c.t;$('cardA').textContent=c.at;$('cardS').textContent=c.s;$('fade').style.transitionDuration='0s';$('fade').style.opacity=1;$('chCard').hidden=false;tone(196,.9,.10,'sine');tone(294,1.2,.08,'sine',.25);
  await new Promise(r=>{chCard.r=r;wait(2.4).then(r)});$('chCard').hidden=true}
$('chCard').onclick=()=>chCard.r&&chCard.r();
function startChap(n){audio();duelOff();chap.on=true;chap.n=n;night=CH;if(n>chap.open){chap.open=n;chStore()}if(n===1)clean();for(const i of['title','choice','win','chEnd','chNext'])$(i).hidden=true;$('top').hidden=false;$('skip').hidden=true;$('chHud').hidden=false;document.body.classList.add('story');
  reset();chClear();ff=1;hunt.sleep=5;chLose(0);[0,chapOne,chapTwo,chapThree,chapFour,chapFive,chapSix][n]()}
function chMenu(){chap.on=false;chap.n=0;clean();night=save.open;reset();chClear();lightStage(0);$('chHud').hidden=true;$('chCard').hidden=true;$('chEnd').hidden=true;document.body.classList.remove('story');$('top').hidden=true;$('title').hidden=false;chRow()}
function chRow(){$('chRow').replaceChildren(...[1,2,3,4,5,6].map(n=>{const b=document.createElement('button'),shut=n>chap.open;b.disabled=shut;const x=document.createElement('b'),y=document.createElement('span');x.textContent='Chapter '+n;y.textContent=shut?'Locked':CHAPS[n].t;b.append(x,y);b.onclick=()=>{chap.lost=n>1&&chap.at[n]||0;startChap(n)};return b}));$('chRow').hidden=chap.open<2}

/* ---- chapter 1 is in 11j. Its last scene, on the sofa, uses these two ---- */
function chKeys(h){$('chKeys').hidden=touch;$('chKeys').innerHTML=h}
// the teaching, called by tvStep whenever the mosquito changes what it is doing
function chTv(a){if(a.told===a.st+a.hits)return;a.told=a.st+a.hits;
  if(a.st==='drift'&&!a.hits)hint('It is buzzing, so it is flying. Wait.',1700);
  else if(a.st==='block'&&!a.hits)hint('Silence. It landed! '+(touch?'Tap it!':'Press Space!'),1700)}
async function chOneEnd(a){a.st='fall';a.done=true;race.cars.length=0;to(face,'frown',0,.3);sWin();$('acts').hidden=$('chKeys').hidden=true;$('tap').hidden=true;chGoal('');hint('Got it.',900);await wait(.9);chCut(true);await fade(1,.25);endAct();seat();paused=1;lamp.on=0;settle();mo.mode='act';mo.loud=0;mo.c=V(-3,2.4,3);mo.p.copy(mo.c);
  look.t.set(-.1,1.0,1.7);face.smile=.8;shot([.34,1.18,1.30],[-.30,1.02,.05],32);shot([.22,1.15,1.12],[-.30,1.05,.05],29,5);await fade(0,.25);say('Silence. Finally. Seven hours of sleep.');await wait(1.7);say('');
  // and then all the others
  for(let i=0;i<4;i++){mo.c=headPt(i%2?-.4:.4,1.6,.25);mo.loud=.35+i*.16;mo.pan=i%2?.8:-.8;mo.p.copy(mo.c);tone(470+i*55,.5,.05,'sawtooth',i*.02,520+i*60);look.t.set(i%2?-1.6:1.4,1.7,1.2);look.speed=9;if(i===0){to(face,'smile',0,.3);say('Zz')}else say('Z'.repeat(2+i*5));await wait(.38)}
  to(face,'frown',1,.3);say('That is not one mosquito.');await wait(1.2);mo.loud=0;sCut();chap.tvOff=true;$('fade').style.transitionDuration='0s';$('fade').style.opacity=1;say('');await wait(.5);cliff(1)}

/* ---- chapter 2: the dark. The phone, then the light, then the lever ---- */
const torch=new THREE.SpotLight(0xe8f0ff,0,9,.50,.55,1.4);scene.add(torch,torch.target);
const PHONE=V(-1.42,.60,4.42),BOX=V(2.70,1.46,3.42);
const phoneM=add(rbox(.075,.012,.15,.008),glow(0xcfe2ff),[PHONE.x,PHONE.y,PHONE.z],{cast:false,r:[0,.5,0]});phoneM.visible=false;const phoneH=halo(0x9fc4ff,.7,[PHONE.x,PHONE.y+.06,PHONE.z],scene,0);
const fuseG=new THREE.Group(),leverG=new THREE.Group();{const g=fuseG;add(rbox(.05,.44,.34,.012),mat(0x8b949c,.5,{metalness:.3}),[0,0,0],{to:g});add(rbox(.02,.37,.27,.008),mat(0x5f6a73,.6),[-.026,0,0],{to:g,cast:false});for(let i=0;i<4;i++)add(rbox(.022,.055,.034,.005),mat([0x23292e,0x23292e,0xc9553f,0x23292e][i],.5),[-.040,-.11,-.09+i*.06],{to:g,cast:false});
  leverG.position.set(-.045,.05,0);g.add(leverG);add(rbox(.030,.15,.035,.010),mat(0xd8412f,.45),[-.02,.055,0],{to:leverG,cast:false});add(rbox(.03,.05,.12,.006),mat(0x3a444c,.5),[0,0,0],{to:leverG,cast:false});add(plane(.09,.07),glow(0xffd257),[-.038,-.03,.10],{to:g,r:[0,-Math.PI/2,0],cast:false});g.position.copy(BOX);scene.add(g)}
const DARK={near:3.2,lit:2.1,win:1.1,bite:15,reach:.5,cells:3,refill:1.05}; // seconds to reach her in the dark and with the light on, seconds to slap, minutes lost per bite, how close the bat can reach (0 far, 1 on her), swings in the bat, seconds to charge one
const BATP=V(-2.2,0,.86);
async function chapTwo(){await chCard(2);chap.tvOff=true;quick('hands');chap.n=2;$('chHud').hidden=false;$('fade').style.opacity=1;hunt.dark=hunt.darkTo=1;hunt.wait=true;document.body.classList.add('ch2');$('pads').hidden=$('hud').hidden=true;
  const D=chap.d={st:0,light:false,kills:0,pull:0,ringT:0,cd:0,cells:DARK.cells,bat:false,said:{},first:true,hp:3};hp(3);chap.lock=true;leverG.rotation.z=0;
  for(let i=0;i<4;i++){const b=bugs[i];breed(b);b.ph='far';b.wait=i?99:.4;b.st='sit';b.g.visible=false;b.p.set(pl.x,1.8,pl.z+2)}
  $('keys').hidden=true;freeOn({step:chStep,press:()=>darkHit('hit'),noTurn:true});chap.lock=true;button('Slap');todo2(D);await fade(0,.4);hint('The power is out. One is coming. Listen.',2800);chGoal('Listen')}
const todo2=D=>chTodo([['Get the bat',D.st>1],['Find your phone, it is a light',D.st>2],['Pull the lever in the kitchen',D.st>4]]);
// where the hand goes to pull the lever
const leverHand=()=>{const a=leverG.rotation.z,p=V(BOX.x-.065-.13*Math.sin(a),BOX.y+.05+.13*Math.cos(a),BOX.z),F=V(.95,.25,-.10).normalize();return mk(p.addScaledVector(F,-.075),F,V(.1,-1,0),V(-.5,-.8,-.5),[1.15,1.2,1.25,1.3],.8)};
const stillNow=()=>Math.hypot(pl.vx,pl.vz)<.2,comers=()=>bugs.filter(b=>b.ph==='come'&&b.st!=='dead'&&b.st!=='off');
// where she has to go next: x, z, room, how close
const chNext=D=>D.st===1?[BATP.x+.12,BATP.z,'Hall',.5]:D.st===2?[PHONE.x,PHONE.z,'Bedroom',.95]:D.st===3?[BOX.x,BOX.z,'Kitchen',.80]:D.st===4?[2.2,3.48,'Kitchen',.80]:null;
const chHeld=()=>chap.go||!!(K.ArrowUp||K.KeyW||K.Space);
// each one: far and silent, then coming (you hear which side), then landed (silence), then the bite
function darkBug(b,dt){const D=chap.d;if(!D||!b.ph||D.out)return;b.room=roomAt(pl.x,pl.z);const f=[Math.sin(pl.cy),Math.cos(pl.cy)],r=[-Math.cos(pl.cy),Math.sin(pl.cy)];
  if(D.st>4){b.st='sit';b.g.visible=false;return}
  if(b.ph==='far'){b.st='sit';b.g.visible=false;if(D.st===4)return;b.wait-=dt;const C=comers();if(b.wait<0&&C.length<(D.st>3?3:D.bat?2:1)&&!bugs.some(q=>q.ph==='land')&&!C.some(q=>q.k<.22)){{const x=Math.random(),k=D.st>2?(x<.3?'quick':x<.58?'tiger':'plain'):D.st===2&&D.kills>1&&x<.4?'quick':'plain';breed(b,k);b.arm=k==='tiger'?2:1;if(k!=='plain'&&!D.said[k]){D.said[k]=1;hint(k==='quick'?'A HIGH buzz. That one is fast!':'A LOW buzz. Tough one: zap it twice.',2200)}}b.ph='come';b.st='fly';b.k=0;b.side=Math.random()<.5?-1:1;b.flip=D.kills>1&&Math.random()<.4?.2+Math.random()*.2:9;b.y=1.7+Math.random()*.4;b.at=b.side}}
  else if(b.ph==='come'){b.k+=dt/(D.first?2.8:D.light?DARK.lit:DARK.near)*(b.kind==='quick'?1.45:b.kind==='tiger'?.85:1)*(1+D.pull*.35);if(b.k>b.flip){b.flip=9;b.side*=-1}b.at+=(b.side-b.at)*(1-Math.exp(-dt*7));const R=mix(2.3,.17,Math.pow(b.k,.8)),q=.35*Math.sin(T*3.1+b.seed)*(1-b.k);b.p.set(pl.x+r[0]*b.at*R+f[0]*(q+.12),mix(b.y,1.45,b.k)+.04*Math.sin(T*9+b.seed),pl.z+r[1]*b.at*R+f[1]*(q+.12));b.g.visible=D.light;b.g.position.copy(b.p);b.g.rotation.set(0,Math.atan2(pl.x-b.p.x,pl.z-b.p.z),0);wingsDo(b.w,true);
    if(b.k>=1){b.ph='land';b.st='sit';b.win=b.win0=D.first?5:D.bat?DARK.batWin:DARK.win;b.deaf=!stillNow();if(D.first)hint(touch?'Silence. It landed on her. Tap Slap!':'Silence. It landed on her. Press Space!',4600)}}
  else if(b.ph==='land'){b.p.copy(headPt(-b.side*.085,1.43,.05));sitFx(b,bdir(-b.side,0,0));b.g.visible=D.light;b.win-=dt;fill(b,cl(1.25*(1-b.win/b.win0)-.25));if(b.win<0){chOuch();D.nb=(D.nb||0)+1;if(D.nb<4)chLose(DARK.bite);bump(b.side<0?'earL':'earR');b.fed=true;b.ph='far';b.wait=D.first?1.5:3+Math.random()*2;if(!D.first){D.hp--;hp(D.hp);if(D.hp<1){darkOut(D);return}}hint(D.nb>2?(touch?'When the buzz stops, tap the big button.':'When the buzz stops, press Space.'):D.first?`${b.name} bit you. Listen again.`:b.deaf?`${b.name} bit you. Stand still to hear better.`:`${b.name} bit you.`,1900)}}}
// three bites: she loses half an hour, and goes on from the same place
async function darkOut(D){chap.lock=true;D.out=true;const n=run;await fade(1,.3);chLose(30);D.outs=(D.outs||0)+1;say(D.outs>1&&chap.diff?'Three bites. Too hard? Pause and pick Easy.':'Three bites. She lost half an hour.');bugs.forEach((b,i)=>{if(b.ph){b.ph='far';b.st='sit';b.g.visible=false;b.wait=1.6+i*1.4}});await wait(1.9);if(run!==n)return;say('');D.hp=3;hp(3);D.cells=DARK.cells;D.pull*=.5;D.out=false;chap.lock=false;await fade(0,.4);hint('Again, from here.',1200)}
function darkPop(L){const D=chap.d,M=L.filter(b=>--b.arm>0&&b.ph==='come');for(const b of M){b.k=.16;b.side*=-1;zapFx(b)}L=L.filter(b=>!M.includes(b));if(!L.length){hint('It is still alive. Again!',900);return}const nm=L[0].name;for(const b of L){const on=b.ph==='land';if(!D.bat&&on&&b.full>.3)smear(b.p.clone(),bdir(0,.5,1),b.full*.6,b.side<0?'earL':'earR');b.fed=false;b.ph='dead';b.st='dead';b.t=2.2;b.g.visible=true;dieFx(b,D.bat);D.kills++;if(D.bat)zapFx(b);else{flash.position.copy(b.p);flash.material.color.set(0xffe2b0);tween(.3,k=>flash.material.opacity=(1-k)*.6,t=>t)}
    const n=run;wait(2.6).then(()=>{if(run!==n||chap.d!==D)return;breed(b);b.ph='far';b.st='sit';b.wait=D.first?9:D.bat?1.8+Math.random()*2.6:2+Math.random()*2})}
  sChain(Math.min(5,D.kills));if(D.first)return;hint(L.length>1?(L.length>2?'THREE in one swing!':'Two in one swing!'):D.bat?['Zap.','Goodbye, '+nm+'.','Crispy.','Goodnight, '+nm+'.'][D.kills%4]:'Got '+nm+'.',1000)}
function darkHit(type){if(chap.d)chap.d.nb=0;const D=chap.d;if(!D||hunt.over||D.out||D.st>4||D.cd>0)return;if(D.st===4){hint(touch?'Hold the button down.':'Hold Space down.',1200);return}
  // one button: she slaps the side that needs it
  let side=type==='left'?-1:1;if(type==='hit'){const t=bugs.find(b=>b.ph==='land')||comers().sort((x,y)=>y.k-x.k)[0];side=t?t.side:D.last===1?-1:1;D.last=side}
  if(D.bat){if(D.cells<1){sDud();hint('Empty. Give it a second.',900);return}D.cells--;D.cd=.46;const aim=bugs.find(q=>q.side===side&&(q.ph==='land'||q.ph==='come'&&q.k>.3));sSwish();sw={type,b:null,t:0,done:true,br:true,C:aim?aim.p.clone():body(-side*.45,1.5,.30),clap:false,dud:false,perfect:false};pl.aimT=.8;
    wait(.17).then(()=>{if(chap.d!==D||D.st>4)return;const L=bugs.filter(q=>q.side===side&&(q.ph==='land'||q.ph==='come'&&q.k>DARK.reach-.06));if(L.length)darkPop(L);else if(comers().some(q=>q.side===side))hint('Too early. Let it come closer.',1000);else if(comers().length)hint('Other side!',800)});return}
  D.cd=.42;const S=side<0?'L':'R';sSwish();moveHand(S,nearEar(.005,-side),.10).then(()=>{sSlap();flinch.v+=side*2.0;moveHand(S,huntHand(S),.35)});
  const L=bugs.filter(b=>b.ph==='land'),b=L.find(q=>q.side===side);
  if(b){const one=D.first;darkPop([b]);if(one){D.first=false;chap.lock=false;chap.free.noTurn=false;D.st=1;todo2(D);bugs[1].wait=2.2;bugs[2].wait=3.4;hint('Got it. There are more. I need my bat.',2400);chGoal('Get the bat');wait(1.6).then(()=>{if(D.st===1&&chap.d===D)tell('Get the bat',touch?'Left thumb walks, any way you like. Follow the yellow ring.':'Walk with the arrows or W A S D. Follow the yellow ring.',3600)})}}
  else if(L.length)hint('Wrong side!',900);
  else{const c=comers()[0];if(c){c.k=Math.max(0,c.k-(D.first?.06:.2));hint('Too early. Wait for the silence.',1200)}else hint('You slapped yourself. For nothing.',1200)}}
function chStep(dt){if(!chap.on||chap.n!==2)return;const D=chap.d,F=chap.free;if(!D||!F||D.st>4)return;if(D.out){guide1(F,null,'',dt);return}D.cd-=dt;F.speed=D.light?.66:.5;const still=stillNow();
  if(still&&!sw&&D.st<5)P.yaw+=wrap(pl.cy-P.yaw)*(1-Math.exp(-dt*5));
  // the glow on each side of the picture: the same thing the ears hear, for a phone with one speaker. It burns red when the bat can reach
  let a=0,b=0,ha=false,hb=false;if(D.st<5)for(const q of bugs){if(q.ph==='land'&&D.bat){if(q.side<0)ha=true;else hb=true}if(q.ph!=='come')continue;const v=cl(.25+.85*q.k)*(still?1:.3)*(.72+.28*Math.sin(T*26)),h=D.bat&&q.k>DARK.reach;if(q.at<0){a=Math.max(a,v*cl(-q.at*1.6));ha=ha||h}else{b=Math.max(b,v*cl(q.at*1.6));hb=hb||h}}
  $('ripL').style.opacity=ha?1:a;$('ripR').style.opacity=hb?1:b;for(const[e,h]of[['ripL',ha],['ripR',hb],['chL',ha],['chR',hb]])$(e).classList.toggle('now',h);$('ripL').hidden=$('ripR').hidden=false;chap.ear=still?1.5:.35;
  const g=chNext(D),there=g&&roomAt(pl.x,pl.z)===g[2]&&Math.hypot(g[0]-pl.x,g[1]-pl.z)<g[3];
  if(D.bat){D.cells=Math.min(DARK.cells,D.cells+dt/DARK.refill)}
  if(D.gate){D.gate-=0;if(D.kills>=D.gate){D.gate=0;tell(D.st===2?'Find your phone':'Go to the lever',D.st===2?'Now a light. My phone is ringing in the bedroom.':'Quiet, for a second. Pull the lever!',2600)}else chGoal(`${D.st===2?'Try the bat':'They follow the light'}: ${D.gate-D.kills} to zap`)}
  if(D.st===1&&there){D.st=2;D.gate=D.kills+lv(1,2,2);D.bat=true;D.cells=DARK.cells;hunt.kind='bat';batHeld=batTwist=1;cable.visible=false;batLed.color.set(0x35ff6a);ledHalo.material.color.set(0x35ff6a);moveHand('R',huntHand('R'),.35);moveHand('L',huntHand('L'),.35);button('Zap');todo2(D);sClick();tone(300,.5,.07,'sawtooth',.05,900);hunt.lit=.8;bugs.forEach(q=>{if(q.ph==='far')q.wait=Math.min(q.wait,.5+Math.random()*2)});tell('Try the bat','MY BAT! Now I can hit them in the air. Zap when it glows red.',3400)}
  else if(D.st===2&&!D.gate){phoneM.visible=true;D.ringT-=dt;const on=D.ringT>1.1;phoneH.material.opacity=on?.75+.25*Math.sin(T*30):.25;if(D.ringT<0){D.ringT=2.2;const d=Math.hypot(PHONE.x-pl.x,PHONE.z-pl.z),v=.10*Math.exp(-d*.28)+.012;for(let i=0;i<6;i++)tone(i%2?784:988,.09,v,'square',i*.11)}
    if(there){D.st=3;phoneM.visible=false;phoneH.material.opacity=0;sClick();D.light=true;todo2(D);tell('Go to the lever','A light! Now to the kitchen. The lever is on the wall.',3000)}}
  else if(D.st===3&&there&&!D.guard){D.guard=1;D.gate=D.kills+lv(2,3,4);hint('They followed her breath! Zap them first.',2200);bugs.forEach((q,i)=>{if(q.ph==='far'&&q.st!=='dead')q.wait=.3+i*.8})}
  else if(D.st===3&&there&&!D.gate){D.st=4;for(const q of bugs)if(q.ph&&q.st!=='dead'){q.ph='far';q.st='sit';q.g.visible=false;q.wait=99}button('Pull','pull');tell('Pull the lever',touch?'Press Pull and keep holding.':'Press Space and keep holding.',5000)}
  guide1(F,g&&D.st&&!F.cam&&!D.gate?[g[0],g[1]]:null,D.st===4?'Lever':D.st===3?'To the lever':D.st===2?'Phone':'Bat',dt);
  meter(D.st===4?'Lever':D.bat?'Bat':'',D.st===4?F.done||0:D.cells/DARK.cells,D.st<4&&D.cells<1);
  // the lever: some seconds of holding, and every bit of it can be heard, seen and felt
  if(D.st===4&&(there||F.cam)){const on=held();if(on&&!F.cam){F.cam={p:V(1.80,1.70,3.17),l:V(2.52,1.42,3.50),f:46};moveHand('L',leverHand,.3)}
    if(F.cam){const k=1-Math.exp(-dt*7);pl.x+=(2.24-pl.x)*k;pl.z+=(3.66-pl.z)*k;pl.cy=P.yaw+=wrap(Math.PI/2-P.yaw)*k;pl.vx=pl.vz=0}
    const n0=Math.ceil(DARK.pull*(1-(F.done||0)));if(holdHere(F,'lever',DARK.pull,dt,k=>{noise(.06,700+1500*k,1.3,'bandpass',4);noise(.05,190,1.2,'lowpass');tone(70+170*k,.19,.07+.05*k,'sawtooth');if(Math.random()<.5)noise(.03,4200,.35+.5*k,'highpass');hunt.shake=.004+.012*k;try{touch&&navigator.vibrate&&navigator.vibrate(12)}catch(e){}})){leverG.rotation.z=2.3;D.st=5;todo2(D);chTwoEnd();return}
    leverG.rotation.z=(F.done||0)*2.3+(on?.03*Math.sin(T*40):0);
    // the closer it gets, the louder they are
    if(on){D.pull=F.done;clearTimeout(say.h);say(n0>1?`Keep holding. ${n0}`:'Almost!');const v=.25+.6*F.done;for(const e of['ripL','ripR'])$(e).style.opacity=v*(.6+.4*Math.sin(T*22+(e==='ripL'?0:2)));hunt.lit=Math.random()<.06?.5*F.done:hunt.lit;D.told=0}else if(F.cam&&!D.told){D.told=1;hint(touch?'Do not let go. Hold Pull!':'Do not let go. Hold Space!',4000)}}}
// an arrow round the middle of the picture, to the next thing to find
function chArrow(yawTo,label,hide){const e=$('chWay');if(hide){e.hidden=true;return}e.hidden=false;const s=-Math.sin(yawTo),c=Math.cos(yawTo),R=Math.min(innerWidth*.36,300);e.style.transform=`translate(-50%,-50%) translate(${s*R}px,${-c*R*.55}px)`;$('chWayA').style.transform=`rotate(${-yawTo}rad)`;if($('chWayT').textContent!==label)$('chWayT').textContent=label}
const doorTo=(x,z,to,tx,tz)=>{const h=roomAt(x,z);if(h===to)return[tx,tz];const p=PASS[h][to];return p[Math.hypot(p[0][0]-x,p[0][1]-z)<.55?1:0]};
function chLight(){if(!chap.on||chap.n!==2)return;const D=chap.d;if(!D||D.st>4)return;const f=[Math.sin(pl.cy),Math.cos(pl.cy)];amb.intensity=.36+hunt.lit*2.4;lampL.intensity*=.4;kitP.intensity=.0;bedP.intensity=D.st<3?.38:.12;bedP.color.copy(moonCol);torch.intensity=D.light?13:0;torch.position.set(pl.x+f[0]*.25,1.30,pl.z+f[1]*.25);torch.target.position.set(pl.x+f[0]*3,.95,pl.z+f[1]*3);if(chap.free&&chap.free.cam){torch.position.set(1.7,2.0,3.12);torch.target.position.copy(BOX);torch.intensity=7;amb.intensity+=.35}}

/* ---- the swarm: one mosquito, drawn many times ---- */
const SWN=170,swBody=new THREE.InstancedMesh(bugBody.geometry,bugBody.material,SWN),swWing=wingBlur.map(g=>new THREE.InstancedMesh(g,blurM,SWN)),swarm={on:false,mode:'cloud',t:0,s:2.2,c:V(),r:V(.6,.4,.6),face:0,b:Array.from({length:SWN},(_,i)=>({p:V(),v:V(),g:V(),y:0,a:Math.random()*TAU,h:Math.random()*2-1,q:.4+.6*Math.random(),d:Math.random()*.7,i}))},swO=new THREE.Object3D(),swW=new THREE.Matrix4();
for(const m of[swBody,...swWing]){m.frustumCulled=false;m.castShadow=false;m.visible=false;scene.add(m)}
function swarmOn(c,r,s,mode='cloud'){Object.assign(swarm,{on:true,mode,t:0,s});swarm.c.copy(c);swarm.r.copy(r);for(const b of swarm.b){swarmAt(b,0);b.p.copy(b.g);b.v.set(0,0,0)}for(const m of[swBody,...swWing])m.visible=true}
function swarmOff(){swarm.on=false;for(const m of[swBody,...swWing])m.visible=false}
function swarmAt(b,t){const a=b.a+t*(.5+b.q*.9),k=Math.sqrt(1-b.h*b.h*.8)*b.q;b.g.set(Math.cos(a)*k*swarm.r.x,b.h*swarm.r.y+.05*Math.sin(t*2+b.i),Math.sin(a)*k*swarm.r.z).add(b.c||swarm.c)}
// fly into the shape of some words. right = the way the words run
function swarmWrite(txt,c,right,w){const W=150,H=56,k=canvasTex(W,H,g=>{g.clearRect(0,0,W,H);g.fillStyle='#fff';g.font='900 54px Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt,W/2,H/2+2)}).image,D=k.getContext('2d').getImageData(0,0,W,H).data,P0=[];for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(D[(y*W+x)*4+3]>128)P0.push([x,y]);
  swarm.mode='write';swarm.t=0;swarm.b.forEach((b,i)=>{const q=P0[(i*P0.length/SWN)|0];b.g.copy(c).addScaledVector(right,(q[0]/W-.5)*w+(Math.random()-.5)*.012);b.g.y+=(.5-q[1]/H)*w*H/W+(Math.random()-.5)*.012})}
function swarmBurst(to){swarm.mode='burst';swarm.t=0;for(const b of swarm.b)b.v.copy(to).sub(b.p).normalize().multiplyScalar(1.6+Math.random()*1.6).add(V((Math.random()-.5)*1.5,(Math.random()-.5)*1.2,(Math.random()-.5)*1.5))}
function swarmStep(dt){if(!swarm.on)return;swarm.t+=dt;const w=swarm.mode;for(const b of swarm.b){if(w==='cloud')swarmAt(b,T);if(w!=='burst'&&(w!=='write'||swarm.t>b.d)){b.v.addScaledVector(V().copy(b.g).sub(b.p),dt*(w==='write'?26:16)).multiplyScalar(Math.exp(-dt*(w==='write'?6.5:4)))}b.p.addScaledVector(b.v,dt);const sp=Math.hypot(b.v.x,b.v.z),y=sp>.12?Math.atan2(b.v.x,b.v.z):swarm.face;b.y+=wrap(y-b.y)*(1-Math.exp(-dt*7));
    swO.position.copy(b.p);swO.position.y+=.004*Math.sin(T*9+b.i);swO.rotation.set(-.15,b.y,0);swO.scale.setScalar(w==='cloud'?swarm.s*(b.c?.0001+ss(.8,1.7,b.p.distanceTo(camera.position)):b.p.distanceTo(camera.position)<.26?.0001:1):swarm.s);swO.updateMatrix();swBody.setMatrixAt(b.i,swO.matrix);bugWing.forEach(([,p,s],j)=>{swW.makeRotationZ(s*(.20+.05*Math.sin(T*43+b.i)));swW.setPosition(p);swWing[j].setMatrixAt(b.i,swW.premultiply(swO.matrix))})}
  for(const m of[swBody,...swWing])m.instanceMatrix.needsUpdate=true}

async function chTwoEnd(){say('');chap.free.cam=null;freeOff();hunt.blend=1;moveHand('L',huntHand('L'),.5);chCut(true);sClick();noise(.25,140,2.2,'lowpass');for(const i of['chPad','chMeters'])$(i).hidden=true;chGoal('');say('');chap.lock=true;chap.go=false;torch.intensity=0;noise(.12,900,1.6);await wait(.15);hunt.darkTo=0;hunt.dark=.2;bedP.color.copy(bedCol);tone(110,.5,.14,'square',0,220);await wait(.9);hint('YES! Light!',1000);await wait(1.2);say('Interview at nine. Bed. Now.');await wait(1.5);say('');
  // they are not flying around any more. They are writing
  await fade(1,.25);hunt.on=false;bugs.forEach(b=>{b.ph='';b.st='off';b.g.visible=false});document.body.classList.remove('hunting');act={kind:'cut',step:cutStep};cam.free=true;orbit.x=orbit.y=0;hunt.kind='bat';standAt(.95,3.55,1.15);face.frown=.3;look.t.set(2.3,1.55,4.35);
  const C=V(2.2,1.52,4.35);swarm.face=-Math.PI/2;const tall=camera.aspect<1;swarmOn(C,V(.35,.45,tall?.45:.75),tall?1.15:1.9);hp();mo.loud=.5;mo.p.copy(C);mo.c=C.clone();shot([.98,1.46,4.18],[2.4,1.50,4.35],50);shot([1.12,1.48,4.24],[2.4,1.52,4.35],47,6);await fade(0,.25);say('What are they doing?');await wait(1.6);say('');swarmWrite('3:00',C,V(0,0,1),tall?.70:1.16);await wait(3.0);say('Three o’clock?');await wait(1.8);say('');
  face.frown=.9;look.speed=9;shot([1.95,1.52,4.16],[1.0,1.42,3.58],34);await wait(.4);say('What happens at three o’clock?');await wait(2.2);say('');shot([1.02,1.48,4.24],[2.4,1.52,4.35],47);await wait(.25);tone(520,1.2,.12,'sawtooth',0,760);tone(610,1.2,.10,'sawtooth',.05,860);mo.loud=1;swarmBurst(V(.9,1.5,4.2));await wait(.55);await fade(1,.3);mo.loud=0;swarmOff();await wait(.3);cliff(2)}
function cutStep(dt){lamp.on=1;kitP.intensity=5;bedP.intensity=4;lampL.intensity=9;lampL.position.set(.6,2.4,4.2);lampL.target.position.set(2.4,1.3,4.3);amb.intensity=1.35;tvL.intensity=0;swarmStep(dt)}

/* ---- chapter 3: you are the mosquito ---- */
const FLY={fast:1.15,drink:2.3,itch:1.7,calm:.42,wake:1.7,hush:.35,ears:1.25,heard:1.5,slap:.7,run:1.15,rest:.7}; // m/s, seconds to empty one spot, seconds of drinking before she feels it, itch lost per second, how fast noise wakes her, how fast she settles, seconds she listens, how fast moving then wakes her, seconds of warning, seconds of warning on the way home, seconds between throws there
const NEST=V(2.12,.96,-.80);
const belly=add(ball(.0036,.0032,.0068,14),mat(0xd8202a,.25,{emissive:new THREE.Color(0x8a0a10),emissiveIntensity:.9}),[0,-.0012,-.0075],{to:mos,cast:false});belly.visible=false;
const mozz={p:V(),yaw:0,pitch:0,v:V(),sp:0,st:'cut',spot:0,blood:[0,0,0],alert:0,itch:0,slap:null,no:47,full:false,drag:false,cam:null,cp:V(),cl:V(),on:-1,said:{}};
const SPOT3=[{n:'Hand',at:()=>hand.L.out.p.clone().add(V(0,.030,.01)),S:'R'},{n:'Cheek',at:()=>headPt(.066,1.495,.082),S:'L'},{n:'Neck',at:()=>headPt(.078,1.418,.070),S:'L'}];
const queenSay=async(t,s=2.4)=>{say(t);for(let i=0;i<4;i++)tone(92+Math.random()*30,.13,.09,'sawtooth',i*.14,80);await wait(s);say('')};
async function chapThree(){await chCard(3);chCut(true);chap.tvOff=true;lightStage(1);lamp.on=1;act={kind:'fly',step:flyStep};mo.mode='act';mo.loud=0;cam.free=true;document.body.classList.add('ch3');lieDown();face.shut=1;face.smile=.3;face.frown=0;
  Object.assign(mozz,{st:'cut',spot:0,blood:[0,0,0],alert:0,itch:0,slap:null,ears:0,stir:3,free:0,no:47,full:false,on:-1,said:{},fell:0,yaw:-.9,pitch:.05,sp:0});mozz.p.copy(NEST);mozz.v.set(0,0,0);mos.scale.setScalar(2.4);mos.visible=true;camera.near=.008;
  const q=bugs[QUEEN];breed(q,'queen');q.ph='';q.st='sit';q.g.visible=true;q.g.scale.setScalar(5.2);q.p.copy(NEST).add(V(.16,.07,-.10));q.g.position.copy(q.p);q.g.rotation.set(0,-.95,0);
  mozz.cam=[NEST.clone().add(V(-.30,.075,.17)),NEST.clone().add(V(.09,.045,-.05)),40];await fade(0,.8);await wait(.6);
  await queenSay('Wake up, Number 47.',2.2);await queenSay('Numbers 1 to 46 met the girl. They were brave. They were flat.',3.6);await queenSay('She is asleep. Bring me three drops.',2.6);await queenSay('Hold is loud. Let go is silent. Now go.',2.8);
  mozz.cam=null;mozz.st='fly';mozz.yaw=-.75;fly3();chGoal('Fly to the bedroom');hint(touch?'Press and hold anywhere to fly.':'Hold W to fly. A and D to steer.',3200)}
function fly3(){chCut(false);chKeys('<b>Hold W</b>fly, drink<b>Let go</b>be quiet<b>A</b><b>D</b>dodge');$('chMeters').hidden=false;$('chM1').textContent='She wakes up';chap.hold=false;chap.sx=0}
const runT=()=>FLY.run+.2*Math.min(3,mozz.fell||0),flyHp=()=>{mozz.hp=3;hp(3)};
const flyRoom=()=>roomAt(mozz.p.x,mozz.p.z);
function flyPush(p){p.y=cl(p.y,.12,2.46);p.x=cl(p.x,-3.22,2.64);p.z=cl(p.z,-1.38,6.02);for(const b of solids){if(!b.wall)continue;const r=.07,cx=cl(p.x,b[0],b[2]),cz=cl(p.z,b[1],b[3]),dx=p.x-cx,dz=p.z-cz,d=Math.hypot(dx,dz);if(d>=r)continue;if(d>1e-5){p.x=cx+dx/d*r;p.z=cz+dz/d*r}else{const e=[p.x-b[0],b[2]-p.x,p.z-b[1],b[3]-p.z],i=e.indexOf(Math.min(...e));if(i===0)p.x=b[0]-r;else if(i===1)p.x=b[2]+r;else if(i===2)p.z=b[1]-r;else p.z=b[3]+r}}
  if(Math.abs(p.z-3)<.16||Math.abs(p.x+.25)<.14&&p.z>3)p.y=Math.min(p.y,1.92);
  if(p.x>-2.96&&p.x<-1.24&&p.z>4.0)p.y=Math.max(p.y,Math.abs(p.x-BX)<.34&&p.z<5.35?.93:.62);return p}
function airSlap(S,at,why){const d0=why==='run'?runT():FLY.slap;mozz.slap={S,at:at.clone(),t:d0,T:d0,why,on:mozz.on};const s=S==='L'?1:-1;noise(.25,900,.25);
  moveHand(S,()=>{const a=mozz.slap?mozz.slap.at:at,sh=wp(bones['uarm'+S]),d=a.clone().sub(sh);if(d.length()>.46)d.setLength(.46);const c=sh.add(d),up=mozz.slap?cl(mozz.slap.t/FLY.slap):0;c.y+=.16*up+.02;return mk(c,V(-s*.7,.1,.6),V(0,-1,0),V(s*.9,-.1,.3),[.08,.06,.08,.12],.05)},.28)}
// out of reach, she throws things: slipper, spray can, slipper
function thrown(at){const m=(mozz.toyN=(mozz.toyN||0)+1)%2?slipM:canM,a=V(-1.75,1.25,flyRoom()==='Bedroom'?4.7:2.95),d=runT();mozz.slap={S:'R',at:at.clone(),t:d,T:d,why:'run',on:-1,m};m.visible=true;m.scale.setScalar(1);m.position.copy(a);mozz.toy={m,a,b:at.clone(),t:0,T:d,v:0};noise(.18,700,.3);if(!mozz.said.toy){mozz.said.toy=1;hint('She is throwing things!',1300)}}
// a hit on the way home: she is knocked about, but she is still flying
function grazed(){hp(mozz.hp);sSlap();noise(.15,300,1.2,'lowpass');const o=$('ouch');o.classList.remove('go');void o.offsetWidth;o.classList.add('go');mozz.v.multiplyScalar(.2).add(V((Math.random()-.5)*1.2,-.5,(Math.random()-.5)*1.2));mozz.next=1.5;hint(mozz.hp>1?'Ouch! Two lives left.':'Last life! Watch for the ring.',1500)}
function squash(){const at3=mozz.on;sSlap();noise(.2,200,1.6,'lowpass');mozz.st='dead';mozz.on=-1;hunt.shake=0;chArrow(0,'',true);flinch.v+=2;const n=mozz.no,o=$('ouch');o.classList.remove('go');void o.offsetWidth;o.classList.add('go');(async()=>{if(at3>=0){const p=SPOT3[at3].at();mos.visible=false;mozz.cam=[p.clone().add(V(at3?.40:-.34,.40,-.36)),p.clone(),46];smear(p,V(0,1,-.2),Math.max(mozz.blood[at3],mozz.blood.reduce((a,b)=>a+b,0)/3),['handL','cheekL','earL'][at3]);await wait(1.25)}$('fade').style.transitionDuration='.12s';$('fade').style.opacity=1;await wait(at3>=0?.3:.8);mozz.cam=null;mos.visible=true;await queenSay(['Number '+n+' was brave. Number '+(n+1)+', you are up.','Flat. Number '+(n+1)+'.','I had such hopes for '+n+'. Next.','Number '+(n+1)+', please learn from '+n+'.'][(n-47)%4],2.5);mozz.no++;mozz.alert=0;mozz.itch=0;mozz.slap=null;mozz.ears=0;mozz.stir=3;const F=mozz.full;if(F){mozz.next=2.2;mozz.fell=(mozz.fell||0)+1;flyHp();mozz.p.y=1.4;flyPush(mozz.p)}else mozz.p.set(-1.95,1.55,2.75);{const d=F&&(flyRoom()==='Hall'?[NEST.x,NEST.z]:doorTo(mozz.p.x,mozz.p.z,'Hall',NEST.x,NEST.z));mozz.yaw=F?Math.atan2(d[0]-mozz.p.x,d[1]-mozz.p.z):.05}mozz.pitch=0;mozz.sp=0;mozz.v.set(0,0,0);moveHand('L',rested(1),.3);moveHand('R',rested(-1),.3);mozz.cp.set(0,0,0);mozz.st='fly';await fade(0,.35);if(!mozz.said['d'+n]){mozz.said['d'+n]=1;hint(mozz.lastWhy==='itch'?'Stop drinking when she stirs.':mozz.lastWhy==='run'?'Watch the red ring. Dodge it.':'Let go to glide. Holding is loud.',2300)}})()}
// one button. Hold: fly, and get louder the longer you hold. Let go: glide, silent. She finds the way by herself
function flyStep(dt){const night3=mozz.full&&mozz.lampOn;amb.color.copy(ambBase).lerp(ambNight,night3?.15:.55);amb.intensity=night3?1.1:.72;lamp.on=1;lampP.intensity=0;lampL.color.copy(night3?warmCol:moonCol);tvL.intensity=0;kitP.intensity=.5;kitP.color.copy(moonCol);bedP.color.copy(night3?bedCol:moonCol);bedP.intensity=night3?4.2:1.5;bedLamp.color.set(0xffd9a0).multiplyScalar(night3?1:.1);
  const inBed=flyRoom()==='Bedroom';lampL.intensity=inBed?(night3?15:8):7;if(inBed){lampL.position.set(-2.9,2.2,4.5);lampL.target.position.set(-1.9,.5,5.3)}else{lampL.position.set(1.2,2.35,.9);lampL.target.position.set(1.9,.6,-.7)}
  swarmStep(dt);const q=bugs[QUEEN];if(q.g.visible)q.w.forEach(([w,s])=>w.rotation.z=s*(-.2+.08*Math.sin(T*3)));
  const w=mozz.st==='on'||mozz.st==='cut';wingsDo(wings,!w);
  const play3=mozz.st==='fly'||mozz.st==='on',hold=play3&&(chap.hold||chHeld()),key=(K.KeyD||K.ArrowRight?1:0)-(K.KeyA||K.ArrowLeft?1:0),sd=Math.sign(chap.sx||0)*Math.max(0,Math.abs(chap.sx||0)-.2),turn=play3?cl(key+(chap.hold?sd:0),-1,1):0;
  const ear=headPt(0,1.50,.04),spot=mozz.full?null:SPOT3[mozz.spot],sp=spot?spot.at():NEST.clone(),room=spot?'Bedroom':'Hall';let aim=null,label='';
  if(mozz.st==='fly'){mozz.free=turn&&!mozz.full?.7:Math.max(0,(mozz.free||0)-dt);if(!mozz.full)mozz.yaw-=turn*dt*2.1;
    const g=flyRoom()===room?sp.clone().add(V(0,.02,0)):(()=>{const d=doorTo(mozz.p.x,mozz.p.z,room,sp.x,sp.z);return V(d[0],1.45,d[1])})(),to3=g.clone().sub(mozz.p),h=Math.hypot(to3.x,to3.z),wy=wrap(Math.atan2(to3.x,to3.z)-mozz.yaw);
    mozz.pitch+=(cl(Math.atan2(to3.y,h),-.9,.9)-mozz.pitch)*(1-Math.exp(-dt*2.6));if(!mozz.free)mozz.yaw+=wy*(1-Math.exp(-dt*(hold?3:1)));
    // a dodge is one quick dart. Holding the key on only leans a little, so she still gets home
    if(mozz.full){const s=Math.abs(turn)>.3?Math.sign(turn):0;mozz.dashT=Math.max(0,(mozz.dashT||0)-dt);const dart=s&&s!==mozz.dash&&!mozz.dashT;if(dart){mozz.dashT=.3;sSwish()}if(!s||dart)mozz.dash=s;if(s)mozz.v.add(V(-Math.cos(mozz.yaw),0,Math.sin(mozz.yaw)).multiplyScalar(s*((dart?1.7:0)+dt*1.2)))}const go=hold?Math.max(.15,Math.cos(wrap(mozz.free?0:wy))):0,d=V(Math.sin(mozz.yaw)*Math.cos(mozz.pitch),Math.sin(mozz.pitch),Math.cos(mozz.yaw)*Math.cos(mozz.pitch)).multiplyScalar(go*FLY.fast);mozz.v.lerp(d,1-Math.exp(-dt*(hold?(inBed&&!mozz.full?1.5:3.2):2.6)));const o=mozz.p.clone();mozz.p.addScaledVector(mozz.v,dt);flyPush(mozz.p);mozz.sp=mozz.p.distanceTo(o)/dt;
    const de=mozz.p.distanceTo(ear),loud=Math.pow(cl(mozz.sp/FLY.fast),2);
    if(inBed&&!mozz.full){if(!mozz.said.bed){mozz.said.bed=1;mozz.stir=3.2;hint('There she is. Hold to fly. Let go to glide quietly.',3000);chGoal('Land on her hand')}
      // now and then she half wakes and listens. Anything that moves then is heard
      mozz.stir-=dt;if(mozz.stir<0&&!mozz.ears&&!mozz.slap){mozz.ears=FLY.ears+.75;tone(170,.5,.09,'triangle',0,130);hint('She heard something. LET GO!',1500)}
      const was=mozz.ears;mozz.ears=Math.max(0,(mozz.ears||0)-dt);if(was&&!mozz.ears)mozz.stir=2.6+Math.random()*2.4;const listen=mozz.ears>0&&mozz.ears<FLY.ears;face.shut+=((mozz.ears?.45:1)-face.shut)*(1-Math.exp(-dt*7));
      mozz.alert=cl(mozz.alert+(listen&&mozz.sp>.3?FLY.heard:loud*ss(2.1,.4,de)*FLY.wake-(hold?0:FLY.hush))*dt)}
    if(spot&&mozz.p.distanceTo(sp)<.27&&!mozz.slap){mozz.st='on';mozz.on=mozz.spot;mozz.itch=0;mozz.ears=0;mozz.stir=3;mozz.wet=0;face.shut=1;sClick();if(!mozz.said.land){mozz.said.land=1;hint('Landed. Hold to drink. Let go when she stirs.',3000)}}
    else{const lead=(t=FLY.slap*.95)=>flyPush(mozz.p.clone().addScaledVector(mozz.v,t));
      if(mozz.alert>=1&&!mozz.slap){mozz.lastWhy='noise';mozz.alert=.45;airSlap(ear.x>mozz.p.x?'R':'L',lead(),'noise')}
      if(night3&&!mozz.slap&&(mozz.next-=dt)<0&&mozz.sp>.25&&mozz.p.distanceTo(NEST)>1.25){mozz.next=FLY.rest+.3*Math.min(3,mozz.fell||0);mozz.lastWhy='run';if(!mozz.said.dodge){mozz.said.dodge=1;hint(touch?'Slide left or right to dodge!':'A or D to dodge!',1500)}if(de<.9)airSlap(mozz.p.x>BX?'R':'L',lead(runT()),'run');else thrown(lead(runT()))}}
    if(mozz.full&&mozz.p.distanceTo(NEST)<.42){chThreeEnd();return}aim=wy;label=spot?spot.n:'The Queen'}
  else if(mozz.st==='on'){const s=SPOT3[mozz.on],a=s.at();mozz.p.copy(a);mozz.v.set(0,0,0);mozz.sp=0;mozz.wet=hold?mozz.wet+dt:1;const dr=hold&&mozz.wet>.45&&mozz.blood[mozz.on]<1&&!mozz.slap;
    if(dr){mozz.blood[mozz.on]=Math.min(1,mozz.blood[mozz.on]+dt/FLY.drink);mozz.itch+=dt/FLY.itch;if((T*7|0)!==((T-dt)*7|0))tone(300+mozz.blood[mozz.on]*260,.06,.06,'sine')}else if(!mozz.slap)mozz.itch=Math.max(0,mozz.itch-FLY.calm*dt);
    const e=mozz.itch;if(e>.6){flinch.v+=(Math.random()-.5)*dt*60*e;if(!mozz.said.st&&e>.62){mozz.said.st=1;hint('She feels it. Let go!',1300)}}face.frown=e*.8;
    if(e>=1&&!mozz.slap){mozz.lastWhy='itch';airSlap(s.S,a,'itch')}
    const off=(up=.5)=>{mozz.st='fly';mozz.on=-1;mozz.v.set(0,up,0);mozz.p.y+=.05;mozz.pitch=.35;mozz.alert=0;face.frown=0};
    // her hand is coming: letting go is what saves you
    if(mozz.slap&&!hold)off(1.4);
    else if(mozz.blood[mozz.on]>=1){bump(['handL','cheekL','earL'][mozz.on]);sChain(2+mozz.on);hint(['One drop. Now her cheek.','Two. The neck is last, right by her ear.','Three!'][mozz.on],1900);mozz.spot=mozz.on+1;if(mozz.spot<3)chGoal('Land on her '+SPOT3[mozz.spot].n.toLowerCase());else chFull();off()}}
  if(mozz.slap){const s=mozz.slap;s.t-=dt;if(s.t<=0){const S=s.S,hit=s.on>=0?mozz.st==='on'&&mozz.on===s.on:mozz.st==='fly'&&mozz.p.distanceTo(s.at)<.14;mozz.slap=null;if(hit&&s.why==='run'&&--mozz.hp>0)grazed();else if(hit)squash();else if(mozz.st!=='dead'){sSlap();hint(s.on>=0?'She slapped herself. Beautiful.':'Missed!',1100);mozz.itch=0}if(!s.m)wait(.25).then(()=>moveHand(S,rested(S==='L'?1:-1),.7,V(0,.06,0)))}}
  if(mozz.toy){const o=mozz.toy;o.t+=dt;if(o.t<o.T)o.m.position.lerpVectors(o.a,o.b,o.t/o.T).y+=.22*Math.sin(Math.PI*o.t/o.T);else{o.v-=6*dt;o.m.position.y+=o.v*dt;if(o.m.position.y<.03||o.t>o.T+1.2)o.m.visible=false}o.m.rotation.x+=dt*9;o.m.rotation.y+=dt*5}
  // the spot where her hand will land
  const sl=mozz.slap;ringAt(sl?sl.at:ring.position,sl&&sl.on<0?sl.t/sl.T:-1,.75);chArrow(aim||0,label,aim===null||Math.abs(aim)<.6);
  const m=mozz.st==='on'?mozz.itch:mozz.ears?Math.max(.62,mozz.alert):mozz.alert,lb=sl?'MOVE!':mozz.ears?'She is listening':'She wakes up';if($('chM1').textContent!==lb)$('chM1').textContent=lb;$('chB1').style.transform=`scaleX(${cl(m)})`;$('chB1').classList.toggle('hot',m>.6||!!sl);pips('chDrops',0,3,mozz.blood.filter(b=>b>=1).length);
  // the body, the belly and the buzz
  mos.position.copy(mozz.p);mos.quaternion.slerp(qe(mozz.st==='on'?.42:-.12-mozz.pitch*.6,mozz.yaw,-turn*.5),1-Math.exp(-dt*9));const B=mozz.blood.reduce((a,b)=>a+b,0)/3;belly.visible=B>.02;belly.scale.setScalar(.45+B*1.0);
  mo.p.copy(mozz.p);mo.c.copy(mozz.p);mo.v.set(0,0,0);mo.pan=0;mo.loud=swarm.on?mo.loud:mozz.st==='fly'?.06+.70*Math.pow(cl(mozz.sp/FLY.fast),1.5):0;
  // the camera: just behind, or where a scene puts it
  let cp,cq,f=62;if(mozz.cam){cp=mozz.cam[0].clone();cq=mozz.cam[1];f=mozz.cam[2]}else{const y=mozz.yaw,on=mozz.st==='on',b=on?.24:.27,pi=on?(mozz.on===2?-1.0:-.6):mozz.pitch*.55;cp=mozz.p.clone().add(V(-Math.sin(y)*b*Math.cos(pi),.065-Math.sin(pi)*b,-Math.cos(y)*b*Math.cos(pi)));const fw=on&&mozz.on===2?.06:.30;cq=mozz.p.clone().add(V(Math.sin(y)*fw,on?.0:.02+Math.sin(mozz.pitch)*.25,Math.cos(y)*fw));
    if(cp.x>-2.96&&cp.x<-1.24&&cp.z>4&&cp.y<.75)cp.y=.75}
  if(mozz.cp.lengthSq()<1e-6||mozz.cam){mozz.cp.copy(cp);mozz.cl.copy(cq)}else{mozz.cp.lerp(cp,1-Math.exp(-dt*12));mozz.cl.lerp(cq,1-Math.exp(-dt*14))}
  camera.position.copy(mozz.cp);if(mozz.slap&&!calm)camera.position.add(V(Math.sin(T*71),Math.sin(T*83),0).multiplyScalar(.004));camera.lookAt(mozz.cl);const as=camera.aspect;camera.fov=Math.atan(Math.tan(f*Math.PI/360)*Math.max(1,Math.min(1.5,.85/as)))*360/Math.PI;camera.updateProjectionMatrix()}
async function chFull(){mozz.full=true;mozz.lampOn=false;mozz.alert=0;chGoal('Bring it to the Queen');await wait(.5);mozz.lampOn=true;mozz.next=1.6;flyHp();sClick();face.shut=0;face.frown=1;say('MY NECK!');tone(520,.5,.10,'square',0,380);await wait(1.5);say('');hint('She is awake. Go, go, go!',1600)}
async function chThreeEnd(){mozz.st='cut';mozz.slap=null;for(const i of['chMeters','chKeys','chWay'])$(i).hidden=true;chGoal('');await fade(1,.35);mozz.p.copy(NEST);mozz.yaw=2.2;mozz.pitch=0;
  // everybody is here
  swarm.face=2.2;swarmOn(NEST.clone().add(V(.10,.02,-.04)),V(.46,.34,.46),1.35);mo.loud=.25;
  mozz.cam=[NEST.clone().add(V(-.34,.10,.30)),NEST.clone().add(V(.10,.03,-.04)),44];await fade(0,.5);await wait(.5);await queenSay(`Three drops. Well done, Number ${mozz.no}.`,2.6);await queenSay('Now we know where she sleeps.',2.5);await queenSay('At three o’clock, we ALL go.',2.4);mo.loud=1;tone(520,1.2,.12,'sawtooth',0,760);swarmBurst(NEST.clone().add(V(-.5,.12,.44)));await wait(.6);
  await fade(1,.35);swarmOff();mo.loud=0;act=null;cliff(3)}
function chEnd(){chCut(false);$('chHud').hidden=true;$('chEnd').hidden=false;const s=chap.lost+Math.min(60,(mozz.no-47)*8),g=s<40?'S':s<95?'A':s<170?'B':s<260?'C':'D',o='SABCD',b=chap.grade||'';if(!b||o.indexOf(g)<o.indexOf(b))chap.grade=g;chap.open=6;chStore();$('chGrade').textContent=g;$('chBest').textContent=g==='S'?'A perfect night.':`Your best: ${chap.grade}. An S needs almost no bites.`;$('chEndS').textContent=`Played on ${DIFF[chap.diff][0]}. She slept ${mins(sleepLeft(6))} and went to work with ${chap.bumps||0} bite${chap.bumps===1?'':'s'}.`;$('chEndA').focus({preventScroll:true})}
$('chEndA').onclick=()=>{chap.lost=0;startChap(1)};$('chEndM').onclick=chMenu;

/* ---- controls. Three keys or three buttons in the dark, one in the air ---- */
for(const[i,d]of[['chL',()=>darkHit('left')],['chR',()=>darkHit('right')],['chW',()=>chap.go=true]]){const e=$(i),up=()=>{if(i==='chW')chap.go=false};e.addEventListener('pointerdown',q=>{q.preventDefault();try{e.setPointerCapture(q.pointerId)}catch(x){}d()});e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);e.addEventListener('contextmenu',q=>q.preventDefault())}
addEventListener('blur',()=>{chap.go=chap.hold=false});
addEventListener('keydown',e=>{if(!chap.on)return;if(chap.cut&&$('chCard').hidden&&!e.repeat&&/KeyW|ArrowUp|Space/.test(e.code)){e.preventDefault();if(!chap.keep&&T-chap.cutT>1.2)ff=7;return}if(!$('chCard').hidden){if(/Space|Enter|KeyW/.test(e.code)&&!e.repeat)chCard.r&&chCard.r();return}if(/^Arrow|Space/.test(e.code)&&$('chEnd').hidden)e.preventDefault();});
// in the air: press anywhere to fly, slide sideways to steer
{let d=null;$('stage').addEventListener('pointerdown',e=>{if(act?.kind==='fly'&&!d){d=[e.clientX,e.pointerId];chap.hold=true;chap.sx=0}});addEventListener('pointermove',e=>{if(d&&e.pointerId===d[1])chap.sx=cl((e.clientX-d[0])/110,-1.2,1.2)});const up=e=>{if(d&&e.pointerId===d[1]){d=null;chap.hold=false;chap.sx=0}};addEventListener('pointerup',up);addEventListener('pointercancel',up)}
