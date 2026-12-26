/* ============================================================
   9. MOSQUITO, CAMERA, CLOCK
   ============================================================ */
let T=0,ff=1,blink=0,blinkAt=2,steerT=0;
const mo={mode:'away',c:V(),loud:0,pan:0,p:V(-1.6,1.9,1.6),v:V(),vol:0};
function mosquito(dt){let c;const t=T;
  if(mo.mode==='ear')c=headPt(-.150,1.545,.055).add(V(.045*Math.sin(t*4.3)-.02,.040*Math.sin(t*5.7),.055*Math.sin(t*3.6)));
  else if(mo.mode==='tease')c=body(.34*Math.sin(t*1.3),1.42+.13*Math.sin(t*1.9),.46+.10*Math.sin(t*2.3));
  else if(mo.mode==='flee')c=headPt(-.75,1.85,.7);
  else if(mo.mode==='act')c=mo.c.clone();
  else c=V(-1.5+.5*Math.sin(t*.7),1.95+.15*Math.sin(t*1.1),1.5+.5*Math.cos(t*.6));
  c.add(V(.012*Math.sin(t*17),.012*Math.sin(t*23),.012*Math.sin(t*19)));
  const k=mo.mode==='ear'?42:mo.mode==='flee'?60:mo.mode==='act'?46:16;mo.v.addScaledVector(c.sub(mo.p),k*dt).multiplyScalar(Math.exp(-dt*6.5));mo.p.addScaledVector(mo.v,dt);mos.position.copy(mo.p);
  if(mo.v.length()>.02){const y=Math.atan2(mo.v.x,mo.v.z);const q=qe(-.15,y,cl(mo.v.x*.4,-.5,.5));mos.quaternion.slerp(q,1-Math.exp(-dt*7))}
  wings.forEach(([w,s])=>w.rotation.z=s*(.35+.75*Math.sin(t*95)));
  const vt=mo.mode==='act'?mo.loud:mo.mode==='ear'?1:mo.mode==='tease'?.4:mo.mode==='flee'?.3:.0;mo.vol+=(vt-mo.vol)*(1-Math.exp(-dt*5));
  if(bz&&AC){const n=AC.currentTime;bz.g.gain.setTargetAtTime(ff>1?0:mo.vol*.17,n,.03);const f=560+70*Math.sin(t*2.7)+45*Math.sin(t*7.1)+mo.v.length()*60;bz.o.forEach(([o,m])=>o.frequency.setTargetAtTime(f*m,n,.02));if(bz.pn.pan)bz.pn.pan.setTargetAtTime(mo.mode==='act'?mo.pan||0:mo.mode==='ear'?.75:.2*Math.sin(t),n,.05);eng.eg.gain.setTargetAtTime(paused||ff>1?0:.045,n,.1);eng.e.frequency.setTargetAtTime(62+10*Math.sin(t*.7),n,.1)}}
const cam={p:V(.16,1.62,-1.33),l:V(-.16,1.04,1.9),f:50,follow:null},orbit={x:0,y:0,tx:0,ty:0};
function shot(p,l,f,d=0){cam.follow=null;const me=shot.n=(shot.n||0)+1,a=cam.p.clone(),b=cam.l.clone(),c=cam.f;if(!d){cam.p.set(...p);cam.l.set(...l);cam.f=f;return wait(0)}return tween(d,k=>{if(shot.n!==me)return;cam.p.copy(a).lerp(V(...p),k);cam.l.copy(b).lerp(V(...l),k);cam.f=mix(c,f,k)})}
function cameraStep(dt){const k=1-Math.exp(-dt*6);orbit.x+=(orbit.tx-orbit.x)*k;orbit.y+=(orbit.ty-orbit.y)*k;const o=cam.p.clone().sub(cam.l);o.applyQuaternion(Q().setFromAxisAngle(Y,orbit.x));o.y+=orbit.y*o.length();
  camera.position.copy(cam.l).add(o);if(!calm)camera.position.add(V(.008*Math.sin(T*.53),.006*Math.sin(T*.71),.008*Math.sin(T*.47)));
  if(!cam.free)camera.position.x=cl(camera.position.x,-2.55,2.5);if(!cam.free)camera.position.z=cl(camera.position.z,-1.35,2.6);camera.position.y=cl(camera.position.y,.3,2.5);camera.lookAt(cam.l);
  const as=camera.aspect,v=Math.tan(cam.f*Math.PI/360)*Math.max(1,Math.min(1.85,.92/as));camera.fov=Math.atan(v)*360/Math.PI;camera.updateProjectionMatrix()}
const timers=[],tweens=[];let run=0;
const wait=s=>new Promise(r=>timers.push({t:T+s,r}));
const tween=(d,f,e=ease)=>new Promise(r=>tweens.push({s:T,d,f,e,r}));
const to=(o,k,v,d,e)=>{const a=o[k];return tween(d,q=>o[k]=mix(a,v,q),e)};
const toV=(o,v,d,e)=>{const a=o.clone();return tween(d,q=>o.copy(a).lerp(v,q),e)};
function tick(dt){T+=dt;
  for(let i=tweens.length;i--;){const w=tweens[i],k=cl((T-w.s)/w.d);w.f(w.e(k));if(k>=1){tweens.splice(i,1);w.r()}}
  for(let i=timers.length;i--;)if(T>=timers[i].t){const q=timers.splice(i,1)[0];q.r()}
  if(T>blinkAt){blinkAt=T+2+Math.random()*3.2;tween(.17,k=>blink=Math.sin(Math.PI*k),t=>t)}
  if(!race.on&&Math.random()<dt*.9)steerT=(Math.random()*2-1)*(paused?0:1);P.steer+=((paused?0:steerT)-P.steer)*(1-Math.exp(-dt*(race.on?11:3)));
  if(padMode===0){pad.position.copy(padT.p).add(V(P.steer*.012,.003*Math.sin(T*2.2),0));pad.quaternion.copy(padT.q).multiply(qe(0,0,-P.steer*.16+padDip*.22))}
  if(hunt.on)play(dt);pose(dt);if(hunt.on)huntCam(dt);else{mosquito(dt);cameraStep(dt)}
  const f=.86+.10*Math.sin(T*2.7)+.07*Math.sin(T*7.3)+.05*Math.sin(T*13.1);const w=.5+.5*Math.sin(T*.9)*Math.sin(T*.37);tvCol.setRGB(mix(.62,1,w),mix(.62,.66,w),mix(1,.78,w));tvL.color.copy(tvCol);tvL.intensity=(paused?11:29)*f*LIT.tv;
  lampL.intensity=(hunt.on?LIT.ride:11)*lamp.on;lampP.intensity=LIT.lamp*lamp.on;lamp.shade.emissiveIntensity=1.15*lamp.on;lampHalo.material.opacity=.42*lamp.on;lamp.bulb.color.setRGB(mix(.05,1,lamp.on),mix(.045,.8,lamp.on),mix(.03,.5,lamp.on));amb.intensity=mix(.55,hunt.on?LIT.amb:1.0,lamp.on);if(hunt.on){nightLight(dt);chLight()}else if(act)act.step(dt);
  const l=.55+.45*Math.sin(T*3);ledHalo.material.opacity=batHeld?.35:l;
  for(const h of halos){const pq=h.parent===bat?bat.quaternion.clone().invert():Q();h.quaternion.copy(pq.multiply(camera.quaternion))}
}
let padMode=0,padDip=0,last=0,tvAcc=0,pr=Math.min(devicePixelRatio||1,1.75),slow=0,seen=0;
let halt=false; // true while the pause menu is open (11f)
function frame(now){requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000||.016);{const ms=now-last;if(ms<250){slow+=ms;if(++seen===45){if(slow/45>29&&pr>.8){pr=Math.max(.8,pr*.8);renderer.setPixelRatio(pr);size()}slow=seen=0}}}last=now;const n=halt?0:ff;$('pauseB').hidden=!playing();let sl=1;if(hunt.slow>0&&!halt){hunt.slow-=dt;sl=calm?1:.3}for(let i=0;i<n;i++)tick(dt*sl);if(!halt)tvAcc+=dt;if(tvAcc>.045&&!hunt.on){drawTV(tvAcc);tvAcc=0}if(rigOn)rigDraw();renderer.render(scene,camera)}
const size=()=>{const w=$('stage').clientWidth||innerWidth,h=$('stage').clientHeight||innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};addEventListener('resize',size);size();

