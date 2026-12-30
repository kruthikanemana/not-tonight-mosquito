/* ============================================================
   11k. WHAT CHAPTERS 2, 4, 5 AND 6 SHARE
   chap.free is set while she walks about in one of them. It holds
   step(dt), and if wanted press(), light(dt), cam {p,l,f}, speed.
   One button: a tap calls press(), holding it is held().
   Also here: easy/medium/hard, blood, bite marks, the to-do list and
   the "next chapter" screen.
   ============================================================ */

/* ---- easy, medium, hard ---- */
const DIFF=[['Easy','More time, softer bites.'],['Medium','A real night.'],['Hard','They are quick, and every bite counts.']];
const lv=(a,b,c)=>[a,b,c][chap.diff];
function setDiff(d){chap.diff=d;
  Object.assign(ROAM,{circle:lv(6.5,5.5,4),bite:lv(10,15,20),arm:lv(4.4,3.4,2.2),still:lv(.9,1.1,1.4)});NIGHTS[CH].dive=lv(2.5,2,1.3);
  Object.assign(DARK,{near:lv(4,3.2,2.4),lit:lv(2.7,2.1,1.6),win:lv(1.6,1.1,.8),batWin:lv(1,.65,.5),bite:lv(10,15,20),pull:lv(3,3.5,5)});
  Object.assign(FLY,{slap:lv(.95,.7,.55),run:lv(1.45,1.15,.95),drink:lv(1.9,2.3,2.6),itch:lv(2.1,1.7,1.4),wake:lv(1.2,1.7,2.1),rest:lv(1,.7,.45)});
  for(const r of['chDiff','pauD'])[...$(r).children].forEach((b,i)=>b.setAttribute('aria-pressed',i===d));$('chDiffT').textContent=DIFF[d][1];chStore()}
for(const r of['chDiff','pauD'])$(r).append(...DIFF.map(([t],i)=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>setDiff(i);return b}));

/* ---- the one button ---- */
const walking=()=>chap.roam||!!chap.free;
const held=()=>!!(chap.btn||chap.mouse||K.Space)&&!halt;
{const b=$('bHit');let x=null;b.addEventListener('pointerdown',e=>{if(!walking())return;chap.btn=true;x=[e.clientX,e.clientY];try{b.setPointerCapture(e.pointerId)}catch(q){}});
  // sliding the thumb on the button turns the view, so she can aim the fan while she holds it
  b.addEventListener('pointermove',e=>{if(!x||!chap.free)return;pl.cy-=(e.clientX-x[0])*.009;chap.free.look=T;x=[e.clientX,e.clientY]});
  for(const k of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(k,()=>{chap.btn=false;x=null})}
const button=(t,key=t.toLowerCase())=>{if($('bHit').textContent===t)return;$('bHit').textContent=t;chKeys(`<b>W A S D</b>or<b>arrows</b>walk<b>Space</b>or<b>mouse</b>${key}<b>Drag</b>look`)};
const ringBtn=k=>$('bHit').style.setProperty('--p',cl(k)*100);
const meter=(name,k,hot=false)=>{$('chMeters').hidden=!name;if(!name)return;if($('chM1').textContent!==name)$('chM1').textContent=name;$('chB1').style.transform=`scaleX(${cl(k)})`;$('chB1').classList.toggle('hot',hot)};

/* ---- starting and stopping a free walk ---- */
function freeOn(o){chCut(false);chap.lock=false;chap.free=Object.assign({look:-9,way:null,wayT:0,nag:0,help:'',hold:0,camK:0,speed:1},o);document.body.classList.add('ch1');chap.btn=chap.mouse=false;$('pads').hidden=!touch;$('chHud').hidden=false;ringBtn(0);return chap.free}
function freeOff(){chap.free=null;chap.btn=chap.mouse=false;document.body.classList.remove('ch1');goalM.material.opacity=0;thumbOff();chArrow(0,'',true);chTodo();meter();ringBtn(0);$('pads').hidden=true;$('chKeys').hidden=true}
// put her somewhere, looking some way, ready to walk
function spawn(x,z,yaw){standAt(x,z,yaw);Object.assign(pl,{x,z,y:0,vx:0,vz:0,cy:yaw,cp:.17,surf:null,hop:null,aimT:0});for(const F of[feet.L,feet.R])F.i=null;hunt.blend=1;pl.dist=1.6}
// from a scene into the walking code, in any room
function walkFrom(x,z,yaw,kind='hands'){chap.tvOff=true;quick(kind);$('chHud').hidden=false;hunt.wait=true;hunt.dark=hunt.darkTo=0;$('hud').hidden=true;$('chain').hidden=true;$('keys').hidden=true;bugs.forEach(b=>{letGo(b);b.ph='';b.st='off';b.g.visible=false});spawn(x,z,yaw)}
const tell=(goal,help,ms=2800)=>{const F=chap.free;chGoal(goal);if(F){F.help=help;F.nag=0}hint(help,ms)};
const nearTo=(x,z,r)=>Math.hypot(x-pl.x,z-pl.z)<r;
// the ring on the floor, the arrow, and a view that turns to the goal by itself. Used by every chapter
function guide1(F,goal,label,dt){const sp=Math.hypot(pl.vx,pl.vz);if(inp.drag)F.look=T;let a=null;
  if(goal){if((F.wayT-=dt)<0||!F.way){F.wayT=.2;F.way=way1([pl.x,pl.z],goal)}const w=F.way;a=wrap(Math.atan2(w[0]-pl.x,w[1]-pl.z)-pl.cy);const side=Math.abs(inp.sx)>.45||K.KeyA||K.KeyD||K.ArrowLeft||K.ArrowRight||K.KeyS||K.ArrowDown||inp.sz<-.3;
    if(!side&&!F.noTurn&&T-F.look>1.6&&Math.hypot(w[0]-pl.x,w[1]-pl.z)>.25)pl.cy+=a*(1-Math.exp(-dt*(sp>.3?2.8:1.5)));goalM.position.x=goal[0];goalM.position.z=goal[1]}else F.way=null;
  goalM.material.opacity+=((goal?.55+.35*Math.sin(T*5):0)-goalM.material.opacity)*(1-Math.exp(-dt*8));goalM.scale.setScalar(1+.10*Math.sin(T*5));chArrow(a||0,label,a===null||Math.abs(a)<.5)}
function freeStep(dt){const F=chap.free;if(!F)return;if(F.help&&!F.cam&&(F.nag+=dt)>12){F.nag=0;hint(F.help,2600)}F.step(dt)}
// hold the button at a place for some seconds. Letting go keeps what is done, so nothing is ever lost
function holdHere(F,key,secs,dt,sound){if(F.key!==key){F.key=key;F.done=0;F.tick=0}const on=held();if(on){F.nag=0;const a=F.done;F.done=Math.min(1,F.done+dt/secs);if((F.tick-=dt)<0){F.tick=.17;sound&&sound(F.done)}if(a<1&&F.done>=1){ringBtn(0);F.key=null;chap.btn=chap.mouse=false;delete K.Space;return true}}ringBtn(F.done);return false}
// a close view that eases in from wherever the camera is
function freeCam(dt){const F=chap.free;if(!F||!F.cam&&F.camK<=0)return false;if(F.cam&&F.camK<=0){F.from=cam.p.clone();F.fromL=cam.l.clone();F.fromF=cam.f;F.cs=F.cam}if(F.cam)F.cs=F.cam;F.camK=cl(F.camK+dt/(F.cam?.55:-.35));if(F.camK<=0){hunt.blend=0;camSave.p.copy(cam.p);camSave.l.copy(cam.l);camSave.f=cam.f;return false}
  const k=ease(F.camK),c=F.cs;cam.p.copy(F.from).lerp(c.p,k);cam.l.copy(F.fromL).lerp(c.l,k);cam.f=mix(F.fromF,c.f||42,k);hunt.shake*=Math.exp(-dt*9);camera.position.copy(cam.p).add(V(Math.sin(T*71),Math.sin(T*83),0).multiplyScalar(calm?0:hunt.shake));camera.lookAt(cam.l);
  camera.fov=Math.atan(Math.tan(cam.f*Math.PI/360)*Math.max(1,Math.min(1.45,.80/camera.aspect)))*360/Math.PI;camera.updateProjectionMatrix();return true}

/* ---- the to-do list on screen ---- */
function chTodo(L){const e=$('chTodo');e.hidden=!L;if(L){const s=L.map(([t,d])=>(d?'1':'0')+t).join('|');if(e.dataset.s!==s){e.dataset.s=s;e.replaceChildren(...L.map(([t,d])=>{const p=document.createElement('p');p.textContent=(d?'\u2713 ':'\u25CB ')+t;p.className=d?'on':'';return p}))}}else e.dataset.s=''}

/* ---- blood, and the marks that bites leave. They stay on her all night ---- */
// what a hand leaves: one thin smear, dragged one way, with a few dark crumbs of mosquito in it. Mostly empty picture, so it stays small
const splatT=canvasTex(128,128,(g,w)=>{g.clearRect(0,0,w,w);const r=g.createRadialGradient(54,64,3,58,64,30);r.addColorStop(0,'#8c0f16e6');r.addColorStop(.55,'#9d161dcc');r.addColorStop(1,'#a51c2200');g.fillStyle=r;g.beginPath();g.ellipse(58,64,30,17,.12,0,7);g.fill();g.lineCap='round';for(let i=0;i<7;i++){g.strokeStyle=`rgba(150,22,28,${.45-.05*i})`;g.lineWidth=3.4-.3*i;const y=54+i*3.4;g.beginPath();g.moveTo(66,y);g.lineTo(88+(i*13)%22,y+2);g.stroke()}g.strokeStyle='#2a1c18';g.lineWidth=1.5;for(const[x,y,u,v]of[[48,58,38,49],[52,70,43,80],[60,57,67,46],[57,66,66,68]]){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.stroke()}g.fillStyle='#2a1c18';g.beginPath();g.ellipse(54,64,6,3,.3,0,7);g.fill()});
const bumpT=canvasTex(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,2,32,32,30);r.addColorStop(0,'#c0303a');r.addColorStop(.09,'#f0b0a6dd');r.addColorStop(.45,'#ea8a84bb');r.addColorStop(1,'#ee7d7d00');g.fillStyle=r;g.fillRect(0,0,w,w)});
// a small curved patch, so it lies on a cheek and not through it
const patchG=grid(8,8,(u,v)=>{const x=u-.5,y=v-.5;return[x,y,-(x*x+y*y)*.30]},false),patchM=[[splatT,.35],[bumpT,.7]].map(([map,r])=>mat(0xffffff,r,{map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6}));
const SKIN={earL:[.078,1.418,.07,1,0,.35],earR:[-.078,1.418,.07,-1,0,.35],cheekL:[.066,1.495,.095,.6,0,1],cheekR:[-.066,1.495,.095,-.6,0,1],nose:[0,1.50,.13,0,0,1],brow:[0,1.575,.11,0,.2,1],handL:[.66,1.335,-.012,0,1,0],armL:[.52,1.35,-.012,0,1,0],armR:[-.52,1.35,-.012,0,1,0]};
const marks=[];let markN=0;
// find the skin nearest to a named spot, once, while she still stands in her first pose
function skinSpot(n){const s=SKIN[n];if(s.b)return s;const m=[];let bd=9;for(const k of skins){if(k.material!==skin)continue;const p=k.geometry.attributes.position,q=k.geometry.attributes.normal,I=k.geometry.attributes.skinIndex,W=k.geometry.attributes.skinWeight;for(let i=0;i<p.count;i++){const nx=q.getX(i)*s[3]+q.getY(i)*s[4]+q.getZ(i)*s[5];if(nx<.2)continue;const d=Math.hypot(p.getX(i)-s[0],p.getY(i)-s[1],p.getZ(i)-s[2]);if(d<bd){bd=d;let w=0;for(let j=1;j<4;j++)if(W.getComponent(i,j)>W.getComponent(i,w))w=j;m[0]=[p.getX(i),p.getY(i),p.getZ(i)];m[1]=[q.getX(i),q.getY(i),q.getZ(i)];m[2]=list[I.getComponent(i,w)]}}}
  const R=REST[m[2].name];s.b=m[2];s.n=V(...m[1]).normalize();s.p=V(...m[0]).sub(V(...R)).addScaledVector(s.n,.0022);return s}
function mark(spot,kind,size){const s=skinSpot(spot);let m=marks[markN%26];if(!m){m=marks[markN%26]=new THREE.Mesh(patchG,patchM[0]);m.receiveShadow=true}markN++;m.material=patchM[kind];const j=()=>(Math.random()-.5)*.016,t=V(j(),j(),j());t.addScaledVector(s.n,-t.dot(s.n));s.b.add(m);m.position.copy(s.p).add(t);m.quaternion.setFromUnitVectors(Z,s.n).multiply(qe(0,0,Math.random()*6));m.renderOrder=2;m.visible=true;tween(kind?5:.12,k=>m.scale.setScalar(size*(.2+.8*k)));return V().setFromMatrixPosition(s.b.matrixWorld).add(s.p.clone().applyQuaternion(wq(s.b)))}
const clean=()=>{for(const m of marks)if(m){m.visible=false;m.removeFromParent()}chap.bumps=0};
const DROPS=46,dropM=new THREE.InstancedMesh(new THREE.SphereGeometry(1,7,5),mat(0xb3101a,.25),DROPS),drops=Array.from({length:DROPS},()=>({p:V(0,-9,0),v:V(),s:0,t:9}));dropM.frustumCulled=false;dropM.castShadow=false;dropM.visible=false;scene.add(dropM);let dropN=0;
function dropStep(dt){if(!dropM.visible)return;let any=false;drops.forEach((d,i)=>{if(d.t<3){any=true;d.t+=dt;if(d.p.y>.012){d.v.y-=6.5*dt;d.p.addScaledVector(d.v,dt);if(d.p.y<=.012){d.p.y=.012;d.v.set(0,0,0);d.flat=1}}}swO.position.copy(d.p);swO.rotation.set(0,0,0);const s=d.t<3?d.s*(d.t>2.5?(3-d.t)*2:1):0;swO.scale.set(s*(d.flat?1.7:1),s*(d.flat?.15:1),s*(d.flat?1.7:1));swO.updateMatrix();dropM.setMatrixAt(i,swO.matrix)});dropM.instanceMatrix.needsUpdate=true;dropM.visible=any}
// a hand on a mosquito that has drunk: a smear about as wide as a fingertip and two or three specks. big = how much she drank (0 to 1).
// Never call this for the bat, and never for one that has not bitten: there is no blood in it
function smear(p,n,big,spot){dropM.visible=true;const c=1+Math.round(big*2);for(let i=0;i<c;i++){const d=drops[dropN++%DROPS];d.p.copy(p);d.flat=0;d.t=1.6+Math.random()*.3;d.s=.0009+Math.random()*.0007;d.v.copy(n).multiplyScalar(.25+Math.random()*.35).add(V((Math.random()-.5)*.5,Math.random()*.3,(Math.random()-.5)*.5))}
  if(spot)mark(spot,0,.024+.012*big);noise(.05,700,.35,'lowpass')}
// the bat: a crack, a thread of smoke, and what is left falls down. No blood
const smokes=Array.from({length:7},()=>({m:halo(0xb9c0c8,.05,[0,-9,0],scene,0),t:9,v:V()}));let smokeN=0;
function smoke(p){for(let i=0;i<4;i++){const q=smokes[smokeN++%7];q.t=-i*.07;q.m.position.copy(p);q.v.set((Math.random()-.5)*.06,.10+Math.random()*.08,(Math.random()-.5)*.06)}}
function smokeStep(dt){for(const q of smokes){if(q.t>1.2)continue;q.t+=dt;if(q.t<0)continue;const k=q.t/1.1;q.m.position.addScaledVector(q.v,dt);q.m.scale.setScalar(.5+1.6*k);q.m.material.opacity=k<1?.20*Math.sin(Math.PI*Math.sqrt(k)):0}}
// a bite leaves a red bump
function bump(spot){chap.bumps=(chap.bumps||0)+1;mark(spot,1,.026);scratch(spot)}

/* ---- the screen between chapters: one question, and the next one starts by itself ---- */
const CLIFF=[null,['That was not one mosquito.','How many are there?'],['They wrote 3:00 in the air.','What happens at three o\u2019clock?'],['The Queen sends everyone.','It is 2:40. She has twenty minutes, and no idea.'],['The window is shut. One is still inside.','So where do they come from?'],['She has been feeding them all along.','And the Queen is awake.']];
async function cliff(n){chap.open=Math.max(chap.open,n+1);chap.at[n+1]=chap.lost;chStore();const me=run;chGoal('');say('');$('chHud').hidden=true;$('fade').style.transitionDuration='0s';$('fade').style.opacity=1;$('skip').hidden=true;ff=1;chap.cut=false;
  $('cliN').textContent=`Chapter ${n} done. Sleep left: ${mins(sleepLeft(n+1))}`;$('cliA').textContent=CLIFF[n][0];$('cliB').textContent=CLIFF[n][1];$('cliGo').textContent='Next: '+CHAPS[n+1].t;$('chNext').hidden=false;$('cliGo').style.animation='none';void $('cliGo').offsetWidth;$('cliGo').style.animation='';tone(98,1.4,.16,'sine');tone(104,1.6,.12,'sine',.5);tone(65,2,.2,'sine',1.1);
  await new Promise(r=>{cliff.r=r;wait(8).then(r)});if(run!==me||!chap.on)return;$('chNext').hidden=true;startChap(n+1)}
$('cliGo').onclick=()=>cliff.r&&cliff.r();$('cliX').onclick=()=>{$('chNext').hidden=true;chMenu()};
addEventListener('keydown',e=>{if(!$('chNext').hidden&&!e.repeat&&/Space|Enter/.test(e.code)&&T-(cliff.t||0)>.6){e.preventDefault();e.stopImmediatePropagation();cliff.r&&cliff.r()}},true);
