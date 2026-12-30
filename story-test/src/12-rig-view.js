/* ============================================================
   12. RIG VIEW: see the structure under the skin
   ============================================================ */
let rigOn=false;const rigPairs=list.filter(b=>b.userData.par&&!/^h(sh|el|wr|hi|kn)/.test(b.name)).map(b=>[bones[b.userData.par],b]);for(let i=1;i<=BN;i++)rigPairs.push([braid.b[i-1],braid.b[i]]);
const rigG=new THREE.BufferGeometry();rigG.setAttribute('position',new THREE.Float32BufferAttribute(new Array(rigPairs.length*6).fill(0),3));
const rigL=new THREE.LineSegments(rigG,new THREE.LineBasicMaterial({color:0xffe08a,depthTest:false,transparent:true}));rigL.frustumCulled=false;rigL.renderOrder=9;rigL.visible=false;scene.add(rigL);
const dots=rigPairs.map(()=>{const m=add(ball(.0075,.0075,.0075,8),glow(0xff7a59,{depthTest:false,transparent:true}),[0,0,0],{cast:false,recv:false});m.visible=false;m.renderOrder=10;return m});
function rigDraw(){const a=rigG.attributes.position;rigPairs.forEach(([p,b],i)=>{const u=wp(p),v=wp(b);a.setXYZ(i*2,u.x,u.y,u.z);a.setXYZ(i*2+1,v.x,v.y,v.z);dots[i].position.copy(v);if(/^(f\d|t)[ab]/.test(b.name))dots[i].scale.setScalar(.5)});a.needsUpdate=true}
$('rigb').onclick=()=>{rigOn=!rigOn;$('rigb').setAttribute('aria-pressed',rigOn);rigL.visible=rigOn;dots.forEach(d=>d.visible=rigOn);skins.forEach(s=>s.material.wireframe=rigOn);$('rig').hidden=!rigOn;$('rig').textContent=`${list.length+braid.b.length} bones, ${Math.round(skins.reduce((a,s)=>a+s.geometry.index.count/3,0)/1000)}k triangles. Hands and feet are placed by targets, and the bones solve themselves to reach them.`};

/* go: build both lighting set-ups now, so nothing stutters later */
for(const h of[1,0]){lightStage(h);renderer.compile(scene,camera)}
reset();drawTV(0);chClear();setDiff(chap.diff);
nightRow();window.__g={get bossy(){return bugs[QUEEN]},setDiff,smear,smoke,mark,bump,clean,marks,cliff,held,sleepLeft,PATH5,SUS,STOP5,JOBS4,leverG,way1,ROAM,POT,get bz(){return bz},get AC(){return AC},get near(){return camera.near},chap,mozz,hearts3:()=>flyHp(),startChap,chMenu,SPOT3,NEST,PHONE,BOX,swarm,darkHit,work,PLACES,setPlace,workOpen,takeJob,jobEnd,offers,ROOMS,PASS,roomAt,camWalls,pauseOn,pauseOff,playing,get halt(){return halt},gear,useGear,gearDrop,props,knock,smash,bill,vigil,lastShow,lastBegin,packLast,readLast,waveRules,waveBugs,duel,duelBegin,duelShow,packRun,readRun,dareIn,get ghost(){return ghost},openCert,licence,level,todo,titles,photoOf:()=>photo,interlude,tvAct,bedAct,steerIn,race,get act(){return act},set skipQuiet(v){skipQuiet=v},setNight,save,NIGHTS,win,lose,queenIn,ls:lightStage,hunt,pl,inp,K,bugs,strike,hop,quick,alive,cand:()=>candidate(),aimPoint,solids,SPOTS,climbs,free,P,cam,face,look,hand,feet,mo,lamp,shot,tick,drawTV,renderer,scene,camera,story,goBat,goHands,bones,orbit,get T(){return T},stop:false,render:()=>{drawTV(.05);if(rigOn)rigDraw();renderer.render(scene,camera)}};
if(!window.__manual)requestAnimationFrame(t=>{last=t;requestAnimationFrame(frame)});
$('start').disabled=false;$('start').textContent='Start the story';$('quick').hidden=false;chRow();
$('start').onclick=()=>{chap.lost=0;startChap(1)};
