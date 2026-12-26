/* ============================================================
   10. THE STORY
   ============================================================ */
const say=t=>{$('say').textContent=t;$('say').style.opacity=t?1:0};
let tapR=null;
const askTap=(label,timeout)=>{if(ff>1)return wait(.5);$('tap').textContent=label;$('tap').hidden=false;return new Promise(r=>{const done=()=>{if(tapR!==done)return;tapR=null;$('tap').hidden=true;r()};tapR=done;wait(timeout).then(done)})};
$('tap').onclick=()=>tapR&&tapR();
async function swat(){sCloth();to(padT.p,'y',.715,.3);tween(.3,k=>padDip=k);await moveHand('R',nearEar(.13),.34,V(-.10,.02,.06));
  await moveHand('R',nearEar(0),.075,V(),t=>t*t);sSlap();flinch.v+=4.2;tween(.3,k=>face.shut=Math.sin(Math.PI*k)*.95,t=>t);mo.mode='flee';mo.v.add(V(-1.6,.9,.8));await wait(.42);
  tween(.5,k=>padDip=1-k);to(padT.p,'y',.735,.5);await moveHand('R',grip(-1),.62,V(-.10,-.04,.05));mo.mode='away'}
function seat(){Object.assign(P,{yaw:0,pitch:-.17,roll:0,sp:.22,sy:0,sr:0,tilt:0,sit:1});P.hip.set(SX,.53,-.01);feet.L.p.set(SX+.105,.085,.50);feet.R.p.set(SX-.105,.085,.46);feet.L.y=.10;feet.R.y=-.12;feet.L.pitch=feet.R.pitch=0;
  padMode=0;padDip=0;padT.p.set(SX,.735,.315);padT.q.copy(qe(-.5,0,0));pad.position.copy(padT.p);pad.quaternion.copy(padT.q);look.t.set(-.1,1.28,2.87);look.speed=7;face.frown=0;face.shut=0;face.smile=0;paused=0;lamp.on=0;batHeld=0;batTwist=0;clapG=.15;bat.position.copy(BAT);bat.quaternion.copy(qe(0,Math.PI/2,0));cable.visible=true;
  makeHand('L',grip(1));makeHand('R',grip(-1));mo.mode='away';mo.p.set(-1.6,1.9,1.6)}
function reset(){stopHunt();setPlace(jobs()?work.job.place:'home');run++;timers.length=0;tweens.length=0;tapR=null;blink=0;blinkAt=T+1;for(const i of['tap','choice'])$(i).hidden=true;say('');seat();sync();for(let i=0;i<=BN;i++){const q=guide[i],p=V(q[0],q[1]-REST.chest[1],q[2]).applyMatrix4(bones.chest.matrixWorld);braid.p[i].copy(p);braid.o[i].copy(p)}}
async function story(){reset();const me=run;$('skip').hidden=false;
  // the same view over her shoulder every time, so each swat clearly lands her back in the game
  const atTV=()=>{shot([.16,1.62,-1.33],[-.16,1.04,1.9],50);shot([.05,1.50,-1.25],[-.17,1.06,1.9],46,4.5)};
  atTV();await wait(3.2);
  for(let i=0;i<3;i++){
    // it arrives while we are still watching the TV
    mo.mode='ear';await wait(.5);say(['Zzzzzz','Zzzzzzzzzz','ZZZZZZZZZZZZ'][i]);await wait(.9);if(i===2)break;
    // her face, and the swat
    if(i){shot([-1.02,1.12,.72],[-.31,1.05,.03],27);shot([-.90,1.11,.80],[-.31,1.05,.03],25,2.4);to(face,'frown',.35,.4)}else{shot([-.86,1.10,1.02],[-.32,1.03,.02],27);shot([-.76,1.09,1.02],[-.32,1.03,.02],25,2.4)}
    await wait(.8);await askTap('Swat!',3);say('');await swat();await wait(.45);
    // and back to the game
    to(face,'frown',0,.5);atTV();say('Back to the game');await wait(1.4);say('');await wait(i?1.2:1.8)}
  // third time: no swat, only the frown
  shot([-.34,1.13,1.55],[-.30,1.02,.05],30);shot([-.40,1.12,.98],[-.31,1.07,.03],22,2.3);await wait(.5);to(face,'frown',1,.6);to(P,'tilt',-.10,.7);await wait(1.7);say('');look.t.copy(headPt(-.5,1.55,.45));look.speed=9;await wait(.9);say('Okay. That is it.');await wait(1.1);
  // controller aside
  paused=1;mo.mode='away';sClick();shot([.35,1.35,1.95],[-.30,.86,.10],36,1.6);moveHand('R',lap(-1),.7,V(0,.05,.03));look.t.set(SX+.22,.45,.18);to(P,'sr',-.10,.8);to(P,'tilt',0,.6);
  toV(padT.p,V(SX+.29,.475,.20),.95);{const a=padT.q.clone(),b=qe(0,.35,0);tween(.95,k=>padT.q.copy(a).slerp(b,k))}await wait(1.0);say('');
  await moveHand('L',lap(1),.6,V(0,.09,0));to(P,'sr',0,.5);
  // lamp
  look.t.copy(SWITCH);look.speed=7;shot([.05,1.42,2.0],[-.62,.98,.05],38,1.3);to(P,'sr',.24,.8);to(P,'sy',-.30,.8);to(P,'sp',.16,.8);
  const reach=()=>mk(V(SWITCH.x+.125,lamp.knob.position.y+.012,SWITCH.z+.01),V(-1,-.08,0),V(0,-.55,.83),V(-.2,-1,-.35),[.75,.8,1.1,1.2],.75);
  await moveHand('R',reach,.85,V(0,.09,.08));await tween(.14,k=>{lamp.knob.position.y=SWITCH.y-.035*k;lamp.chain.position.y=SWITCH.y-.035*k});sClick();lamp.on=.6;await wait(.06);lamp.on=.15;await wait(.07);tween(.35,k=>lamp.on=mix(.3,1,k));tween(.2,k=>{lamp.knob.position.y=SWITCH.y-.035*(1-k);lamp.chain.position.y=SWITCH.y-.035*(1-k)});await wait(.35);
  to(P,'sr',0,.7);to(P,'sy',-.18,.7);to(P,'sp',.22,.7);moveHand('R',lap(-1),.8,V(0,.05,.06));await wait(.6);
  // she looks right and sees the bat
  look.t.copy(BAT).y+=.15;look.speed=5;to(face,'frown',.55,.6);shot([.42,1.36,1.55],[-.42,.98,.12],32,1.2);await wait(1.5);
  shot([.34,1.30,-.42],[-2.0,1.02,.72],40);shot([-.62,1.30,.30],[-2.66,1.10,.92],34,3);say('The bat. Fully charged.');await wait(2.6);say('');
  shot([.40,1.42,2.15],[-.85,.92,.35],42,1.2);mo.mode='tease';await wait(1.0);if(me!==run)return;ff=1;$('skip').hidden=true;$('choice').hidden=false;nightRow();licence()}
async function stand(yaw=0){sCloth();const a=P.hip.clone();to(P,'pitch',.42,.55);to(P,'sp',.30,.55);to(P,'sy',0,.6);look.t.copy(P.hip).add(V(0,.75,1.6));
  toV(feet.L.p,V(SX+.10,.085,.40),.4);toV(feet.R.p,V(SX-.10,.085,.38),.4);await toV(P.hip,V(a.x,.57,.12),.5);P.sit=0;to(P,'pitch',.02,.8);to(P,'sp',.03,.85);
  moveHand('L',rest(1),.9,V(.05,0,.05));moveHand('R',rest(-1),.9,V(-.05,0,.05));await tween(.85,k=>{P.hip.set(a.x,mix(.57,.872,k),mix(.12,.40,Math.min(1,k*1.15)))});}
async function walk(pts,speed=.95){const b=t=>{const u=1-t;return V(u*u*pts[0][0]+2*u*t*pts[1][0]+t*t*pts[2][0],0,u*u*pts[0][1]+2*u*t*pts[1][1]+t*t*pts[2][1])},N=60,tab=[0];for(let i=1;i<=N;i++)tab.push(tab[i-1]+b(i/N).distanceTo(b((i-1)/N)));const L=tab[N];
  const at=d=>{d=cl(d,0,L);let i=1;while(i<N&&tab[i]<d)i++;const t=(i-1+(d-tab[i-1])/(tab[i]-tab[i-1]||1))/N,p=b(t),q=b(Math.min(1,t+.02)).sub(b(Math.max(0,t-.02)));return[p,Math.atan2(q.x,q.z)]};
  const ST=.94,start={L:{p:feet.L.p.clone(),y:feet.L.y},R:{p:feet.R.p.clone(),y:feet.R.y}},y0=P.yaw,plant=(k,s,o)=>{if(k+.71-o<.25)return start[s>0?'L':'R'];const[p,y]=at((k+.71-o)*ST);return{p:p.add(V(s*.078,.085,0).applyQuaternion(Q().setFromAxisAngle(Y,y))),y}};
  const D=L/speed;let d=0,hit={L:0,R:0};
  moveHand('L',()=>{const r=rest(1)();r.p.add(bdir(0,.03*amp*Math.abs(Math.sin(ph)),-.17*amp*Math.sin(ph)));r.curl=[.5,.6,.65,.7];return r},.4);moveHand('R',()=>{const r=rest(-1)();r.p.add(bdir(0,.03*amp*Math.abs(Math.sin(ph)),.17*amp*Math.sin(ph)));return r},.4);
  let ph=0,amp=0;await tween(D,k=>{d=k*L;const[p,y]=at(d);amp=ss(0,.18,k)*ss(1,.84,k);const c=d/ST;ph=c*TAU-.3;P.hip.x=p.x;P.hip.z=p.z;P.yaw=mix(y0,y,ss(0,.22,k));const yy=P.yaw;P.hip.y=.872+amp*(.012*Math.cos(2*ph+.6)-.006);P.hip.add(V(.016*amp*Math.sin(ph+.2),0,0).applyQuaternion(Q().setFromAxisAngle(Y,yy)));P.roll=.035*amp*Math.sin(ph);P.sr=-.05*amp*Math.sin(ph);P.sy=-.13*amp*Math.sin(ph);P.pitch=.03+.03*amp;
    for(const[S,s,o]of[['L',1,.5],['R',-1,0]]){const q=c+o-.0,i=Math.floor(q),f=q-i,a=plant(i-1+(0),s,o),e=plant(i,s,o),F=feet[S],g=ss(0,1,cl(f/.42));F.p.copy(a.p).lerp(e.p,g);const l=Math.sin(Math.PI*cl(f/.42));F.p.y=.085+.075*l*(a.p.distanceTo(e.p)>.02?1:0);F.y=a.y+(e.y-a.y)*g;F.pitch=f<.42?.55*Math.sin(TAU*cl(f/.42))*(a.p.distanceTo(e.p)>.02?1:0):0;if(f>.42&&hit[S]!==i&&a.p.distanceTo(e.p)>.05){hit[S]=i;sStep()}}
  },t=>t<.12?t*t/.24*1.136:t>.88?1-(1-t)*(1-t)/.24*1.136:(t-.06)*1.136);P.roll=0;P.pitch=.02;P.sr=0;P.sy=0;for(const[S,s]of[['L',1],['R',-1]]){const F=feet[S],a=F.p.clone(),y=F.y,p=V(P.hip.x,.085,P.hip.z).add(bdir(s*.09,0,s*.02));if(a.distanceTo(p)>.05){await tween(.32,k=>{F.p.copy(a).lerp(p,k);F.p.y=.085+.05*Math.sin(Math.PI*k);F.y=mix(y,P.yaw+s*.1,k);F.pitch=0});sStep()}}}
async function turn(yaw){const c=P.hip.clone(),st=(S,s,d)=>{const F=feet[S],a=F.p.clone(),y=F.y,p=V(c.x,.085,c.z).add(V(s*.10,0,0).applyQuaternion(Q().setFromAxisAngle(Y,yaw)));return tween(d,k=>{F.p.copy(a).lerp(p,k);F.p.y=.085+.05*Math.sin(Math.PI*k);F.y=mix(y,yaw+s*.12,k)}).then(sStep)};to(P,'yaw',yaw,1.0);await st('L',1,.5);await st('R',-1,.5)}
async function goBat(){$('choice').hidden=true;mo.mode='away';shot([.55,1.45,2.35],[-.75,.88,.40],46,1.0);await stand();look.t.copy(BAT).y+=.25;look.speed=5;
  cam.follow=1;const c0=cam.p.clone(),l0=cam.l.clone();tween(2.0,k=>{cam.p.copy(c0).lerp(V(-1.0,1.42,2.45),k);cam.l.copy(l0).lerp(V(-1.95,1.0,.80),k)});await walk([[SX,.40],[-1.05,1.10],[-2.18,.86]]);to(face,'frown',.35,.4);
  shot([-1.42,1.42,-.42],[-2.40,1.10,.72],40);moveHand('L',rest(1),.4);to(P,'sp',.08,.6);to(P,'sy',.16,.6);await moveHand('R',()=>mk(V(BAT.x+.078,BAT.y,BAT.z-.028),V(-1,.05,0),V(0,0,1),V(.2,-1,-.6),[1.25,1.3,1.35,1.4],.9),.8,V(.06,-.03,-.02));sClick();cable.visible=false;await wait(.25);
  batHeld=.35;const hold=()=>mk(body(-.23,1.20+.008*Math.sin(T*1.9),.27),bdir(.35,.05,.92),bdir(.92,0,-.35),bdir(-.8,-.8,-.2),[1.25,1.3,1.35,1.4],.9);
  moveHand('R',hold,.7,bdir(0,.03,-.04));await wait(.2);batHeld=1;tween(.6,k=>batTwist=k);to(P,'sy',0,.6);to(P,'sp',.04,.6);await wait(.5);
  look.t.set(-.7,1.4,1.8);shot([-.68,1.40,1.82],[-2.08,1.06,.86],42,1.5);await turn(.98);to(face,'frown',.5,.3);mo.mode='tease';batLed.color.set(0x35ff6a);ledHalo.material.color.set(0x35ff6a);
  startHunt('bat')}
async function goHands(){$('choice').hidden=true;shot([-.55,1.36,2.5],[-.30,1.02,.40],42,1.4);await stand();to(P,'sp',.10,.4);look.speed=12;mo.mode='tease';moveHand('L',ready(1),.7,V(.08,.05,.05));await moveHand('R',ready(-1),.7,V(-.08,.05,.05));to(face,'frown',.6,.3);
  startHunt('hands')}
// one weapon only, however fast the clicks come
$('cBat').onclick=()=>{if(!$('choice').hidden)goBat()};$('cHands').onclick=()=>{if(!$('choice').hidden)goHands()};
$('skip').onclick=()=>{ff=7;tapR&&tapR()};
$('mute').onclick=()=>{muted=!muted;$('mute').setAttribute('aria-pressed',muted);if(master)master.gain.value=muted?0:.9};
// keyboard and drag
addEventListener('keydown',e=>{if(!hunt.on&&e.code==='Space'&&!/BUTTON|INPUT/.test(e.target.tagName)){e.preventDefault();if(tapR)tapR()}});
{let d=null;const s=$('stage');s.addEventListener('pointerdown',e=>{if(hunt.on)return;d=[e.clientX,e.clientY];if(tapR)tapR()});addEventListener('pointermove',e=>{if(!d)return;orbit.tx=cl((d[0]-e.clientX)/innerWidth*2.4,-1.1,1.1);orbit.ty=cl((e.clientY-d[1])/innerHeight*.9,-.25,.4)});const up=()=>{d=null;orbit.tx=orbit.ty=0};addEventListener('pointerup',up);addEventListener('pointercancel',up)}

