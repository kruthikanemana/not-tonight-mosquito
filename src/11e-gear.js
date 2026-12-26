/* ============================================================
   11e. HOUSEHOLD WEAPONS: the slipper and the bug spray
   They lie on the floor. Walk over one to take it, one at a time.
   Slipper: hits one across the room, then has to be fetched.
   Spray: hits all in front of her, then she coughs and cannot swing.
   Never in a race, on level 1 or in the exam.
   ============================================================ */
const GEAR={reach:5.2,cloud:1.55,cough:2,slipFrom:1,sprayFrom:3,sprayWave:3}; // metres, metres, seconds, first level with each (from 0), Endless: a can every so many waves
const gearMesh=build=>{const g=new THREE.Group();build(g);g.updateMatrixWorld(true);const m=merged(g.children.slice(),g,propMat);m.visible=false;m.castShadow=false;scene.add(m);return m};
// a bunny slipper. +z is the toe
const slipM=gearMesh(g=>{const P=0xff9fc4,W=0xfff3f8;put(g,rbox(.088,.018,.235,.009),0xc9688f,[0,.009,0]);put(g,ball(.050,.036,.074,18),P,[0,.036,.050]);put(g,ball(.040,.012,.040,14),W,[0,.024,-.062]);
  for(const s of[-1,1]){put(g,ball(.013,.012,.046,12),P,[s*.023,.074,.030],[.75,s*.25,0]);put(g,ball(.006,.006,.030,10),W,[s*.023,.083,.030],[.75,s*.25,0]);put(g,ball(.0065,.0065,.0065,10),0x23292e,[s*.020,.050,.112])}put(g,ball(.008,.006,.006,10),0xff5f8f,[0,.038,.123])});
const canM=gearMesh(g=>{put(g,cyl(.031,.031,.155,22),0xd8412f,[0,0,0]);put(g,cyl(.0318,.0318,.060,22),0xffd257,[0,.045,0]);put(g,cyl(.029,.016,.018,20),0xd9dde0,[0,.155,0]);put(g,cyl(.012,.012,.022,14),0xf4f1ea,[0,.171,0]);put(g,ball(.005,.005,.005,8),0x23292e,[0,.185,.011]);
  put(g,ball(.011,.017,.003,10),0x23292e,[0,.075,.032]);for(const s of[-1,1])put(g,rbox(.030,.004,.002,.001),0x23292e,[0,.075,.033],[0,0,s*.7])});
const gear={on:false,have:'',arm:0,armFor:1,does:'',cough:0,hitting:'',throws:0,said:{},
  slip:{name:'slipper',m:slipM,st:'off',halo:halo(0xff9fc4,.55,[0,-9,0]),p:V(),v:V()},can:{name:'bug spray',m:canM,st:'off',halo:halo(0xffd257,.55,[0,-9,0]),p:V(),v:V()}};
// the cloud: soft puffs that grow and fade
const mistT=canvasTex(128,128,(g,w)=>{const r=g.createRadialGradient(64,64,0,64,64,64);for(const[k,a]of[[0,.85],[.35,.55],[.7,.16],[1,0]])r.addColorStop(k,`rgba(255,255,255,${a})`);g.fillStyle=r;g.fillRect(0,0,w,w)});
const puffs=Array.from({length:18},()=>{const m=halo(0x9ccf78,1,[0,-9,0],scene,0);m.material.map=mistT;m.material.blending=THREE.NormalBlending;return{m,v:V(),t:9}});

/* ---- where they are ---- */
const heldKey=()=>gear.have?gear[gear.have]:null;
function gearStart(){gear.on=!duel.on&&(jobs()||endless()?!endless()||vigil.gear:night>=GEAR.slipFrom&&night<LAST);gear.have='';gear.arm=gear.cough=0;gear.hitting='';for(const k of['slip','can'])gearHide(gear[k]);if(!gear.on)return;
  if(jobs()){const o=Object.keys(ROOMS);gearDrop('slip',o[0]);if(perk('spray')){gear.have='can';gear.can.st='belt';gear.can.m.visible=true}else if(work.job.h>3)gearDrop('can',o[1+(Math.random()*2|0)]);return}
  gearDrop('slip','Hall');if(!endless()&&night>=GEAR.sprayFrom)gearDrop('can',Math.random()<.5?'Kitchen':'Bedroom')}
function gearHide(i){i.st='off';i.m.visible=false;i.halo.material.opacity=0}
// put one on a free bit of floor, not right under her
function gearDrop(k,room){const i=gear[k];if(i.st!=='off')return false;const R=ROOMS[room];for(let n=0;n<60;n++){const x=R[0]+(Math.random()*2-1)*(R[2]+.3),z=R[1]+(Math.random()*2-1)*(R[3]+.3);if(roomAt(x,z)!==room||!free(x,z)||Math.hypot(x-pl.x,z-pl.z)<1.1)continue;i.p.set(x,0,z);i.st='floor';i.m.visible=true;return true}return false}
// kept through the quiet moment: anything in the air comes down
function gearPause(on){for(const k of['slip','can']){const i=gear[k];if(on){if(i.st==='fly'||i.st==='fall'||i.st==='back')gearLand(i);i.m.visible=false;i.halo.material.opacity=0}else i.m.visible=i.st!=='off'}gear.arm=gear.cough=0;puffs.forEach(q=>{q.t=9;q.m.material.opacity=0});$('use').hidden=true}
function gearLand(i){const q=V(i.p.x,0,i.p.z);push(q,.22);i.p.set(q.x,0,q.z);i.st='floor';i.m.visible=true}
function gearStop(){gear.on=false;gear.have='';gearPause(true);for(const k of['slip','can'])gearHide(gear[k])}

/* ---- using them ---- */
// the one she means: ahead of the camera and in this room, the nearest first
function throwAt(){const near=pl.lock;let m=null,md=9;for(const b of alive()){if(b.hurt>0||!sameRoom(b))continue;const dx=b.p.x-pl.x,dz=b.p.z-pl.z,d=Math.hypot(dx,dz),a=Math.abs(wrap(Math.atan2(dx,dz)-pl.cy));if(d>GEAR.reach||a>1.25&&b!==near)continue;const s=d+a*1.6;if(s<md){md=s;m=b}}return m}
function useGear(){if(!hunt.on||hunt.over||hunt.replay||!gear.have||gear.arm>0||gear.cough>0||sw||pl.hop)return;const k=gear.have,i=gear[k];pl.aimT=1.2;
  if(k==='slip'){const b=throwAt();gear.tgt=b;if(b){const y=Math.atan2(b.p.x-pl.x,b.p.z-pl.z);P.yaw=y}else P.yaw=pl.cy;gear.yaw=P.yaw;gear.does='throw';gear.arm=gear.armFor=.42;gear.let=false;sSwish()}
  else{const b=throwAt();P.yaw=b?Math.atan2(b.p.x-pl.x,b.p.z-pl.z):pl.cy;gear.yaw=P.yaw;gear.does='spray';gear.arm=gear.armFor=.85;gear.let=false}}
function letFly(){const i=gear.slip,b=gear.tgt;gear.have='';gear.throws++;hunt.swings++;i.st='fly';i.b=b;i.t=0;i.from=hand.L.out.p.clone();i.to=b?b.p.clone():body(0,1.25,2.6);if(!b){const c=camRay(pl.x,pl.z,Math.sin(P.yaw),Math.cos(P.yaw),2.6);i.to=body(0,1.25,Math.max(.4,c-.1))}i.d=.12+.10*i.from.distanceTo(i.to);i.p.copy(i.from);noise(.25,500,.6)}
function slipHit(i){const b=i.b,ok=b&&b.st!=='dead'&&b.st!=='off'&&!b.hurt&&Math.random()<(b.kind==='quick'?.75:.92);noise(.10,260,1.4,'lowpass');smash(i.p);
  if(ok){gear.hitting='slip';kill(b);gear.hitting=''}else if(b&&b.st!=='dead'&&b.st!=='off'){takeOff(b);b.v.y+=1.2;hint(`${b.name} saw that coming.`,1300)}
  if(perk('boom')&&!gear.have){i.st='back';return}i.st='fall';i.v.set((Math.random()-.5)*1.2,.7,(Math.random()-.5)*1.2)}
function sprayNow(){gear.have='';gear.can.st='hand';const H=canTip(),F=body(0,1.42,1.05).sub(H).normalize();noise(.75,5200,1.0,'highpass');puffs.forEach((q,n)=>{q.t=-n*.035;q.m.position.copy(H);q.v.copy(F).multiplyScalar(1.2+Math.random()*1.5).add(V((Math.random()-.5)*1.7,(Math.random()-.4)*1.2,(Math.random()-.5)*1.7))})}
function sprayHits(){const C=body(0,1.42,.85),L=alive().filter(b=>!b.hurt&&(sameRoom(b)||b.st==='tease')&&b.p.distanceTo(C)<GEAR.cloud);hunt.swings++;gear.hitting='can';let n=0;for(const b of L){if(!hunt.on||hunt.over)break;const was=hunt.kills;kill(b);n+=hunt.kills-was}gear.hitting='';
  gear.cough=GEAR.cough;gearHide(gear.can);const r=run;if(!hunt.over)wait(.25).then(()=>{if(run===r&&hunt.on&&!hunt.over&&!hunt.wait)hint(n>1?`${n} in one go! *cough*`:n?'Got one! *cough cough*':'*cough* Nobody there. *cough*',1800)})}
const canTip=()=>gear.can.m.position.clone().add(V(0,.18,0));

/* ---- her left arm while she does it ---- */
function gearArm(){if(gear.arm>0){const k=1-gear.arm/gear.armFor;if(gear.does==='throw'){const a=ss(0,.35,k),b=ss(.38,.62,k),p=body(mix(mix(.24,.26,a),.10,b),mix(mix(1.25,1.66,a),1.36,b),mix(mix(.20,-.10,a),.46,b));return mk(p,bdir(-.1*b,mix(.9,.1,b),mix(-.2,1,b)),bdir(0,mix(.1,-1,b),mix(1,.2,b)),bdir(.9,-.5,-.3),[.5,.5,.55,.6],.4)}
    return mk(body(.10,1.36,.40),bdir(-.15,.10,1),bdir(-1,0,.1),bdir(.9,-.8,-.1),[1.2,1.25,1.3,1.35],.8)}
  // coughing into her fist
  return mk(body(.05,1.435+.008*Math.sin(T*22),.19),bdir(-.75,.6,.1),bdir(-.2,-.2,-1),bdir(.8,-1,.2),[1.5,1.6,1.6,1.6],1)}
const gearBusy=()=>gear.arm>0||gear.cough>0;

/* ---- every frame of a hunt ---- */
const beltQ=Q();
function gearStep(dt){const use=$('use');if(!gear.on){if(!use.hidden)use.hidden=true;return}
  if(hunt.over){use.hidden=true}
  for(const k of['slip','can']){const i=gear[k],m=i.m;
    if(i.st==='floor'){m.position.set(i.p.x,.012+.02*(1+Math.sin(T*3)),i.p.z);m.rotation.set(0,T*.9,0);i.halo.position.set(i.p.x,.42,i.p.z);i.halo.scale.set(1,2.7,1);i.halo.material.opacity=.62+.22*Math.sin(T*4);
      if(!hunt.over&&!pl.surf&&!pl.hop&&Math.hypot(i.p.x-pl.x,i.p.z-pl.z)<.50){if(!gear.have&&!gearBusy()){gear.have=k;i.st='belt';sCloth();tone(660,.12,.10);hint(gear.said[k]?`Got the ${i.name}.`:k==='slip'?`My bunny slipper! ${touch?'Tap Throw':'Press R'} to throw it.`:`Bug spray! ${touch?'Tap Spray':'Press R'} when they crowd you.`,gear.said[k]?1000:2400);gear.said[k]=1}
        else if(gear.have&&gear.full!==k){gear.full=k;hint(`Use the ${heldKey().name} first.`,1200)}}else if(gear.full===k)gear.full=''}
    else i.halo.material.opacity=0;
    if(i.st==='belt'||i.st==='hand'){if(gear.arm>0&&(gear.have===k||i.st==='hand')){const o=hand.L.out;m.position.copy(o.p).addScaledVector(o.F,k==='slip'?.09:.075);if(k==='slip')m.quaternion.copy(qe(.3,P.yaw,0));else{m.position.y-=.09;m.quaternion.copy(qe(0,P.yaw,0))}}
      // tucked into the back of her trousers, where the camera can see it
      else{m.position.copy(V(-.055,.075,-.135).applyMatrix4(bones.hips.matrixWorld));beltQ.setFromRotationMatrix(bones.hips.matrixWorld);m.quaternion.copy(beltQ).multiply(k==='slip'?qe(-1.45,0,.15):qe(.1,Math.PI,.12));if(k==='can')m.position.y-=.06}}
    if(i.st==='fly'){i.t+=dt;const q=cl(i.t/i.d);if(i.b&&i.b.st!=='dead'&&i.b.st!=='off')i.to.copy(i.b.p);i.p.copy(i.from).lerp(i.to,q);i.p.y+=.18*Math.sin(Math.PI*q);m.position.copy(i.p);m.rotation.set(T*17,P.yaw,0);if(q>=1)slipHit(i)}
    else if(i.st==='back'){const q=body(.1,1.1,.2),d=q.sub(i.p),l=d.length();i.p.addScaledVector(d,Math.min(1,dt*7/l));m.position.copy(i.p);m.rotation.y+=dt*22;if(l<.25){if(gear.have)gearLand(i);else{gear.have='slip';i.st='belt';sCloth()}}}
    else if(i.st==='fall'){i.v.y-=9*dt;i.p.addScaledVector(i.v,dt);m.position.copy(i.p);m.rotation.x+=dt*9;if(i.p.y<.03){sStep();gearLand(i);if(!gear.fetch&&!hunt.over){gear.fetch=1;const r=run;wait(1.2).then(()=>{if(run===r&&hunt.on&&!hunt.over&&!hunt.wait)hint('Now go and get it back.',1500)})}}}}
  if(gear.arm>0){gear.arm-=dt;const k=1-gear.arm/gear.armFor;if(gear.does==='throw'&&!gear.let&&k>=.52){gear.let=true;letFly()}if(gear.does==='spray'){if(!gear.let&&k>=.22){gear.let=true;sprayNow()}if(gear.arm<=0)sprayHits()}}
  else if(gear.cough>0){gear.cough-=dt;gear.hack=(gear.hack||0)-dt;if(gear.hack<=0){gear.hack=.48;flinch.v+=2.2;hunt.shake=calm?0:.008;noise(.13,420,1.1);noise(.09,900,.6);tween(.3,q=>face.shut=Math.sin(Math.PI*q),q=>q)}}
  for(const q of puffs)if(q.t<1.7){q.t+=dt;if(q.t<0)continue;q.v.multiplyScalar(Math.exp(-dt*2.2));q.m.position.addScaledVector(q.v,dt);const s=.14+.85*ss(0,1.1,q.t);q.m.scale.setScalar(s);q.m.material.opacity=.46*ss(0,.10,q.t)*(1-ss(.5,1.7,q.t))}
  const show=!!gear.have&&!hunt.over&&!hunt.replay;if(use.hidden===show)use.hidden=!show;if(show){const w=(gear.have==='slip'?'Throw':'Spray')+(touch?'':' (R)');if(use.textContent!==w)use.textContent=w}}
$('use').addEventListener('pointerdown',e=>{e.preventDefault();useGear()});$('use').addEventListener('click',e=>{if(!e.detail)useGear()});
addEventListener('keydown',e=>{if(e.code==='KeyR'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&hunt.on&&$('duel').hidden&&$('win').hidden)useGear()});
// Endless: a new can every few waves, if the last one is used up
function gearWave(n){if(gear.on&&n%GEAR.sprayWave===0){const o=Object.keys(PASS[roomAt(pl.x,pl.z)]),r=o[Math.random()*2|0];if(gearDrop('can',r)){const q=run;wait(4.6).then(()=>{if(run===q&&hunt.on&&!hunt.over&&gear.can.st==='floor')hint(`Bug spray in the ${r.toLowerCase()}!`,1700)})}}}
