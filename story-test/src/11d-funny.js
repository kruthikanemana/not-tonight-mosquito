/* ============================================================
   11d. THE FUNNY PART: things she breaks and the bill for them,
   mosquitoes with names and grudges, and a replay of the last bite.
   None of this changes the difficulty, so races and dares stay fair.
   ============================================================ */

/* ---- names. Whoever got the last bite comes back next time, with a headband ---- */
const NAMES=['Kevin','Brenda','Gary','Sheila','Nigel','Doris','Trevor','Pam','Keith','Barbara','Colin','Janet','Derek','Susan','Barry','Carol','Norman','Tina','Steve','Gloria','Bunty','Pinky','Raju','Sunita','Carlos','Olga','Hans','Yuki','Bob','Agnes','Dave','Mildred'];
function newName(k){if(k==='queen')return'The queen';const used=bugs.map(b=>b.name).concat(save.grudge),f=NAMES.filter(n=>!used.includes(n));return f[Math.random()*f.length|0]}
const band=new THREE.Mesh(grid(20,2,(u,v)=>{const a=u*TAU,r=.0034;return[r*Math.sin(a),-.0008+v*.0017+.0012*Math.cos(a),r*Math.cos(a)]}),glow(0xff2d2d,{side:THREE.DoubleSide}));band.position.set(0,.0012,.0078);band.visible=false;scene.add(band);
const wear=b=>{b.nem=true;b.g.add(band);band.visible=true;b.g.scale.multiplyScalar(1.25)};
function grudgeIn(){band.visible=false;hunt.biter=null;hunt.broken=[];hunt.cost=0;resetProps();if(!save.grudge||duel.on||chap.on)return;const b=bugs[0],r=run,n=save.grudge;b.name=n;wear(b);wait(3.5).then(()=>{if(run===r&&hunt.on&&!hunt.over&&b.st!=='dead'&&b.st!=='off'&&b.name===n)hint(`Oh no. ${n} is back, with a headband.`,2400)})}
// through the quiet moment they keep who they are
const whoIs=b=>({name:b.name,nem:b.nem,bit:b.bit}),putBack=(b,w)=>{if(!w)return;b.name=w.name;b.bit=w.bit;if(w.nem)wear(b)};
const biteLine=(b,rest)=>`${b.name} bit you. ${rest}`;
function killLine(b,left,c){if(b.nem){band.visible=false;b.nem=false;save.settled=b.name;save.grudge='';count('grudges');return`${b.name} is finally dead. That felt good.`}
  if(gear.hitting==='slip'&&!b.bit)return`Slipper! Goodbye, ${b.name}.`;if(c)return c;if(b.bit)return`${b.name} got what was coming.`;return left===1&&!endless()?`Only ${alive()[0].name} left.`:`Goodbye, ${b.name}.`}
const tagP=V();
function tagStep(rb){const e=$('tag'),nem=!hunt.over&&hunt.dark<.5&&bugs.find(b=>b.nem&&b.st!=='dead'&&b.st!=='off'&&sameRoom(b)&&b.p.distanceTo(P.hip)<3),b=nem||(!hunt.over&&rb&&ring.material.opacity>.5?rb:null);
  if(b){tagP.copy(b.p).project(camera)}if(!b||tagP.z>1||Math.abs(tagP.x)>.95||Math.abs(tagP.y)>.95){if(!e.hidden)e.hidden=true;return}
  e.hidden=false;if(e.textContent!==b.name)e.textContent=b.name;e.classList.toggle('nem',!!b.nem);e.style.transform=`translate(-50%,0) translate(${(tagP.x*.5+.5)*innerWidth}px,${(.5-tagP.y*.5)*innerHeight+24}px)`}

/* ---- things that break. They hang where mosquitoes like to rest, which is the joke ---- */
const props=[],propMat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide}),fm=c=>mat(c,.7);
// what = its name on the bill, line = what she says, at = place, face = [x,z] it looks towards (none = it stands on furniture), cols = colours of the pieces
function prop(what,line,at,face,cols,build,price=8){const g=new THREE.Group();build(g);g.updateMatrixWorld(true);const m=merged(g.children.slice(),g,propMat);m.position.set(...at);m.rotation.y=face?Math.atan2(face[0],face[1]):0;(world||scene).add(m);
  props.push({what,line,price,m,home:m.position.clone(),q:m.quaternion.clone(),face,cols:cols.map(c=>new THREE.Color(c)),st:'ok',n:0,v:V(),spin:V()})}
const put=(g,geom,c,p,r)=>add(geom,fm(c),p,{to:g,r});
const picFrame=(g,w,h,edge,back)=>{put(g,rbox(w,h,.02,.006),edge,[0,0,0]);put(g,plane(w-.035,h-.035),back,[0,0,.0115])};
const person=(g,hair,skin,top,y=0)=>{put(g,ball(.034,.034,.004,14),hair,[0,.022+y,.014]);put(g,ball(.026,.029,.004,14),skin,[0,.012+y,.018]);put(g,ball(.052,.03,.004,14),top,[0,-.05+y,.014])};
const dish=(g,r,a,b)=>{const q=[Math.PI/2,0,0];put(g,lathe([[0,0],[r*.6,0],[r,.016],[r*.98,.02],[r*.58,.006],[0,.006]],26),a,[0,0,0],q);put(g,lathe([[r*.62,.008],[r*.80,.015],[r*.79,.017],[r*.61,.010]],26),b,[0,0,.002],q);put(g,ball(r*.26,r*.26,.004,14),b,[0,0,.009])};
world=homeG;
prop("Grandma's photo",'Sorry, Grandma.',[-2.70,1.98,.50],[1,0],[0xd8b56a,0xbfe0ea,0xf3ead8],g=>{picFrame(g,.20,.25,0xd8b56a,0xf3ead8);person(g,0xd9d9de,0xe8b796,0x8f6fc0)});
prop('Employee of the Month','There goes Employee of the Month.',[1.37,1.80,-1.435],[0,1],[0x2b3a4a,0xffd257,0xbfe0ea],g=>{picFrame(g,.24,.30,0x2b3a4a,0xf7f1e2);person(g,0x5a3220,0xeab08c,0xff7a59,.035);for(let i=0;i<5;i++)put(g,ball(.010,.010,.003,8),0xffd257,[-.052+i*.026,-.095,.014])});
prop('holiday plate','I haggled for that plate!',[1.12,1.99,2.925],[0,-1],[0xf4efe2,0x2f7fb8],g=>dish(g,.105,0xf4efe2,0x2f7fb8));
prop('clock','Well. Time flies.',[-1.33,1.93,2.925],[0,-1],[0x23292e,0xfff6e4,0xbfe0ea],g=>{const q=[Math.PI/2,0,0];put(g,cyl(.115,.115,.022,30),0x23292e,[0,0,0],q);put(g,cyl(.10,.10,.004,30),0xfff6e4,[0,0,.021],q);put(g,rbox(.007,.062,.003,.001),0x23292e,[.012,.024,.028],[0,0,-.45]);put(g,rbox(.006,.084,.003,.001),0xc9553f,[-.034,.018,.029],[0,0,1.1])});
prop('the good plate','Not the good plate!',[2.70,1.86,3.86],[-1,0],[0xf4efe2,0xc9553f],g=>dish(g,.11,0xf4efe2,0xc9553f));
prop('cooking diploma','My cooking diploma. Fair enough.',[.92,1.80,3.07],[0,1],[0x6b4326,0xfff6e4,0xbfe0ea],g=>{picFrame(g,.28,.21,0x6b4326,0xfff6e4);for(let i=0;i<4;i++)put(g,rbox(i?.15:.10,i?.006:.016,.003,.001),0x5b6670,[0,.052-i*.026,.013]);put(g,ball(.017,.017,.004,10),0xc9553f,[.085,-.062,.014])});
prop('mirror','Seven years of bad luck. Great.',[-.18,1.84,4.62],[1,0],[0xdfe6fa,0xc9d8ee,0xe0b862],g=>{put(g,ball(.105,.135,.010,26),0xe0b862,[0,0,0]);put(g,ball(.088,.118,.010,26),0xcfe0f2,[0,0,.004])});
prop("ex's photo",'My ex. No regrets.',[-.68,1.74,3.07],[0,1],[0x3a2c38,0xbfe0ea,0xf3c4d4],g=>{picFrame(g,.18,.23,0x3a2c38,0xf3c4d4);person(g,0x2a211c,0xd99e77,0x3f6f8c)});
prop('gym medal','My gym medal. I went once.',[-2.70,1.93,3.07],[0,1],[0xe0b862,0x7d62b8,0xbfe0ea],g=>{picFrame(g,.18,.24,0x7d62b8,0xf6f1fb);put(g,rbox(.03,.08,.003,.001),0xc9553f,[0,.05,.013]);put(g,cyl(.036,.036,.006,22),0xe0b862,[0,-.02,.012],[Math.PI/2,0,0])});
prop('vase','I never liked that vase.',[.78,.44,2.70],null,[0x4a78c9,0xf4efe2,0xe2574a],g=>{put(g,lathe([[0,0],[.035,0],[.056,.05],[.046,.10],[.022,.13],[.028,.15],[.022,.15],[0,.13]],20),0x4a78c9,[0,0,0]);for(const[x,z,h,c]of[[-.02,0,.21,0xe2574a],[.022,.01,.23,0xffc23d],[0,-.02,.19,0xff8fb0]]){put(g,cyl(.002,.002,h-.12,6),0x3d7a4a,[x*.6,.12,z]);put(g,ball(.017,.013,.017,10),c,[x,h,z])}});
prop('lamp','There goes the mood lighting.',[-1.02,.44,2.70],null,[0xffc7a0,0xfff1dc,0xe0b862],g=>{put(g,cyl(.05,.045,.012,20),0xe0b862,[0,0,0]);put(g,cyl(.012,.012,.10,10),0xe0b862,[0,.01,0]);put(g,lathe([[.085,.10],[.082,.14],[.05,.185],[0,.20]],22),0xffb98a,[0,0,0])});
prop('cup of tea','My tea! It was still warm.',[.10,.41,1.55],null,[0xf4efe2,0x9a5b34],g=>{put(g,lathe([[0,0],[.028,0],[.038,.065],[.034,.065],[.026,.01],[0,.01]],18),0xf4efe2,[0,0,0]);put(g,cyl(.033,.033,.003,18),0x9a5b34,[0,.052,0])});
prop('snow globe','It snowed indoors.',[-2.42,.74,-1.02],null,[0xdff0ff,0xffffff,0x8c4a3e],g=>{put(g,cyl(.05,.044,.028,20),0x8c4a3e,[0,0,0]);put(g,ball(.048),0xdff0ff,[0,.068,0]);put(g,ball(.030,.012,.030,12),0xffffff,[0,.032,.028])});
prop('juice','Sticky floor. Lovely.',[1.70,.748,4.22],null,[0xffa63d,0xdff0ff],g=>{put(g,cyl(.026,.032,.10,16),0xffa63d,[0,0,0]);put(g,cyl(.003,.003,.14,6),0xe2574a,[.01,.03,0],[0,0,-.2])});

world=null;
const SHARDS=70,shardM=new THREE.InstancedMesh(rbox(.036,.004,.026,.001),new THREE.MeshLambertMaterial({color:0xffffff}),SHARDS),shards=Array.from({length:SHARDS},()=>({p:V(0,-9,0),v:V(),r:V(),w:V(),s:0,on:false})),shO=new THREE.Object3D();let shardI=0;
shardM.frustumCulled=false;shardM.castShadow=false;for(let i=0;i<SHARDS;i++)shardM.setColorAt(i,new THREE.Color(1,1,1));scene.add(shardM);
const drawShard=i=>{const s=shards[i];shO.position.copy(s.p);shO.rotation.set(s.r.x,s.r.y,s.r.z);shO.scale.setScalar(s.s||.0001);shO.updateMatrix();shardM.setMatrixAt(i,shO.matrix);shardM.instanceMatrix.needsUpdate=true};
function resetProps(){for(const p of props){p.st='ok';p.m.visible=true;p.m.position.copy(p.home);p.m.quaternion.copy(p.q)}shards.forEach((s,i)=>{s.on=false;s.s=0;s.p.set(0,-9,0);drawShard(i)})}
resetProps();
const sCrash=()=>{noise(.35,4200,1.1,'highpass');noise(.12,900,.8);for(let i=0;i<4;i++)tone(1900+Math.random()*1900,.10,.05,'triangle',.03+i*.055)};
function knock(p,from){if(p.st!=='ok')return;p.st='fall';const d=p.face?V(p.face[0]*.9,.5,p.face[1]*.9):p.home.clone().sub(from).setY(0).normalize().multiplyScalar(-.7).setY(.9);p.v.copy(d).add(V((Math.random()-.5)*.5,0,(Math.random()-.5)*.5));p.spin.set(Math.random()*8-4,Math.random()*4-2,Math.random()*8-4);noise(.07,700,.9)}
function shatter(p){p.st='gone';p.n++;p.m.visible=false;hunt.broken.push(p.what);hunt.cost=(hunt.cost||0)+p.price;if(jobs())PLACES[work.job.place].broke?.(p);count('broken');sCrash();for(let i=0;i<12;i++){const k=shardI++%SHARDS,s=shards[k];s.on=true;s.s=.6+Math.random()*.9;s.p.copy(p.m.position).add(V((Math.random()-.5)*.08,.02,(Math.random()-.5)*.08));s.v.set((Math.random()-.5)*2.1,.6+Math.random()*1.3,(Math.random()-.5)*2.1);s.r.set(Math.random()*6,Math.random()*6,0);s.w.set(Math.random()*20-10,0,Math.random()*20-10);shardM.setColorAt(k,p.cols[i%p.cols.length])}shardM.instanceColor.needsUpdate=true;
  const r=run;wait(.55).then(()=>{if(run===r&&hunt.on&&!hunt.over&&!alive().some(diving))hint(p.n>1&&Math.random()<.6?`I only just replaced ${p.what.startsWith('the ')?p.what:'the '+p.what.replace(/^\w+'s /,'')}.`:p.line,1700)})}
// a swing breaks what it reaches. Called once, when the swing lands
function smash(at){const r=hunt.kind==='bat'?.36:.30;for(const p of props)if(p.st==='ok'&&p.home.distanceTo(at)<r&&Math.random()<.8)knock(p,at)}
// landing on furniture, or running into it, knocks over what stands on it
function rattle(at,r){for(const p of props)if(p.st==='ok'&&!p.face&&Math.hypot(p.home.x-at.x,p.home.z-at.z)<r&&Math.abs(p.home.y-at.y)<.9)knock(p,at)}
function propStep(dt){if(!hunt.over&&!pl.surf&&!pl.hop&&Math.hypot(pl.vx,pl.vz)>1.9)rattle(pl,.46);
  for(const p of props)if(p.st==='fall'){p.v.y-=pullDown*dt;p.m.position.addScaledVector(p.v,dt);p.m.rotation.x+=p.spin.x*dt;p.m.rotation.z+=p.spin.z*dt;const f=lowTop(p.m.position.x,p.m.position.z);if(p.m.position.y<(f<p.home.y-.2?f:0)+.05)shatter(p)}
  shards.forEach((s,i)=>{if(!s.on)return;s.v.y-=pullDown*dt;s.p.addScaledVector(s.v,dt);s.r.addScaledVector(s.w,dt);const f=lowTop(s.p.x,s.p.z),y=(f<s.p.y+.1?f:0)+.006;if(s.p.y<y){s.p.y=y;if(Math.abs(s.v.y)<.9){s.on=false;s.r.x=s.r.z=0}else{s.v.y*=-.32;s.v.x*=.5;s.v.z*=.5;s.w.multiplyScalar(.5)}}drawShard(i)})}
// the bill, for the end of a night
function bill(){const b=hunt.broken||[],L=b.slice(0,3),more=b.length-L.length;if(more>0)L.push(`${more} more thing${more===1?'':'s'}`);const d=cl(Math.round(100-9*b.length-7*hunt.bites-2*Math.max(0,hunt.swings-hunt.kills)),0,100),list=L.length>1?L.slice(0,-1).join(', ')+' and '+L.at(-1):L[0];
  return(b.length?`The bill: ${list}. `:'Nothing broken, somehow. ')+`Dignity left: ${d}%.`}

/* ---- the last bite again, slowly ---- */
// at the end of a lost night. Resolves when it is over, or when skipped
function replay(b){if(!b||calm)return Promise.resolve();return new Promise(done=>{const H=V(P.hip.x,0,P.hip.z);let best=null;
  for(const a of[.55,.3,.85,0,1.15,-.35,1.5,-.8]){const d=bdir(-Math.sin(a),0,Math.cos(a)),c=camRay(H.x,H.z,d.x,d.z,1.1);if(!best||c>best.c+.02)best={d,c};if(c>.95)break}
  hunt.replay={b,t:0,hit:false,done,d:best.d,far:Math.max(.42,Math.min(.82,best.c-.12))};b.st='fly';hunt.slow=9;hunt.shake=0;pl.aimT=0;pl.man=0;inp.ay=0;face.shut=0;$('repN').textContent='';$('rep').hidden=false;document.body.classList.add('replaying')})}
function endReplay(){const r=hunt.replay;$('rep').hidden=true;document.body.classList.remove('replaying');if(!r)return;hunt.replay=null;hunt.slow=0;r.b.g.visible=false;r.b.st='off';r.done()}
const BITEAT=.52,REPLAY=1.0;
function replayStep(dt){const r=hunt.replay;if(!r)return;r.t+=dt;hunt.slow=Math.max(hunt.slow,1);hunt.lit=Math.max(hunt.lit,hunt.dark*1.2);pl.aimT=0;const b=r.b,k=ss(.08,BITEAT,r.t),A=headPt(-.30,1.60,.36),B=headPt(-.082,1.432,.070);
  b.p.copy(A).lerp(B,k);b.p.y+=.05*Math.sin(k*Math.PI)+.006*Math.sin(r.t*40)*(1-k);b.v.set(0,0,0);b.g.position.copy(b.p);const d=B.clone().sub(A);b.g.quaternion.copy(qe(.35*k,Math.atan2(d.x,d.z),0));look.t.copy(k<.75?b.p:body(-.34,1.56,.42));look.t.y=Math.max(look.t.y,P.hip.y+.60);look.speed=16;face.frown=mix(.2,1,k);
  if(!r.hit&&r.t>=BITEAT){r.hit=true;flinch.v+=3.6;sBite();tween(.34,q=>face.shut=Math.min(1,q*4),t=>t);const e=$('ouch');e.classList.remove('go');void e.offsetWidth;e.classList.add('go');$('repN').textContent=b.kind==='queen'?'The queen sends her regards.':`${b.name}. Remember that name.`}
  if(r.t>=REPLAY)endReplay()}
function replayCam(){const r=hunt.replay;if(!r)return;const L=headPt(-.05,1.50,.03),p=L.clone().addScaledVector(r.d,r.far-.10*ss(0,REPLAY,r.t));p.y+=.03;camera.position.copy(p);camera.lookAt(L);const as=camera.aspect,v=Math.tan(17*Math.PI/180)*Math.max(1,Math.min(1.7,.95/as));camera.fov=Math.atan(v)*360/Math.PI;camera.updateProjectionMatrix();r.b.g.visible=true;
  for(const q of bugs)if(q!==r.b)q.g.visible=false;lampL.position.set(p.x+r.d.x*.2,2.3,p.z+r.d.z*.2);lampL.target.position.copy(L)}
$('rep').addEventListener('pointerdown',endReplay);addEventListener('keydown',e=>{if(hunt.replay&&/Space|Enter|Escape/.test(e.code)){e.preventDefault();endReplay()}});
