/* ============================================================
   8b. REAL MOSQUITOES. Every chapter uses these, so they all behave the same.
   Where the numbers come from (sizes are bigger than life, so they can be seen):
   - Wings: 450 to 580 beats a second through only about 40 degrees, so the eye sees a
     faint blur (PMC7820424, JEB 220:3751). At rest they fold over the back, hind legs up.
   - Flight: 0.4 to 1.6 m/s, casting from side to side. Full of blood they weigh about double.
   - Landing: 0.1 to 0.6 m/s with one or two small bounces (Sci Rep 10:15744).
   - Escape: they ride the wave of air a hand pushes in front of it, in a banked turn
     (Cribellier 2024). A mesh pushes far less air. That is why the bat works.
   - A meal is about 3 microlitres. Under a hand: a smear like a fingertip. Under the bat: none.
   - Falling: 2 mg with wings. No measurement found; 1.7 m/s is a guess between an aphid and a fruit fly.
   ============================================================ */
const AIR={top:1.6,full:.7,fall:1.7,hand:1.7,bat:.45};
const wingRest=bugWing.map(([m])=>m.geometry),wingM=bugWing[0][0].material,blurM=glow(0xcfe0f2,{transparent:true,opacity:.085,side:THREE.DoubleSide,depthWrite:false});
// the blur: the same wing at five places in its short stroke, all at once
const wingBlur=wingRest.map(g=>{const P=[],n=g.index?g.toNonIndexed():g;for(let i=0;i<5;i++){const c=n.clone().rotateZ((i-2)*.175);P.push(...c.attributes.position.array)}const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));return o});
function wingsDo(L,fly){L.forEach(([w,s],i)=>{const m=w.children[0],g=fly?wingBlur[i]:wingRest[i];if(m.geometry!==g){m.geometry=g;m.material=fly?blurM:wingM}if(fly)w.rotation.set(0,0,s*(.20+.05*Math.sin(T*43+s)));else w.rotation.set(0,s*1.32,s*.05)})}
// casting: straight bits with sharp corners, not smooth waves
const tri=x=>Math.asin(Math.sin(x))*.6366,jink=(t,a=.075)=>V(a*(tri(t*5.1)+.45*tri(t*11.3)),a*.8*(tri(t*6.7)+.35*tri(t*13.1)),a*(tri(t*4.3)+.45*tri(t*9.1)));
// nose where it flies, leaning into the turn
function faceFly(b,dt){if(b.v.lengthSq()<.0009||!dt)return;const y=Math.atan2(b.v.x,b.v.z),d=wrap(y-(b.yw??y));b.yw=y;b.g.quaternion.slerp(qe(-.15+(b.full||0)*-.2,y,cl(-d/dt*.07,-.8,.8)),1-Math.exp(-dt*9))}
const hopOf=t=>t<0?0:t<.17?.016*Math.sin(Math.PI*t/.17):t<.28?.006*Math.sin(Math.PI*(t-.17)/.11):0;
// sitting on something: two tiny bounces first, then the wings fold
function sitFx(b,n){if(!b.down){b.down=true;b.sat=T}const t=T-b.sat;b.g.position.copy(b.p).addScaledVector(n,hopOf(t));wingsDo(b.w,t<.3)}
// drinking: the belly swells and turns red. k = 0 to 1
function fill(b,k){b.full=k;if(!b.bl)return;b.bl.visible=k>.03;b.bl.scale.setScalar(.4+.95*k)}
const bellyG=ball(.0036,.0032,.0068,12),bellyM=mat(0xb01820,.3,{emissive:new THREE.Color(0x6a060c),emissiveIntensity:.5});
// the air in front of a swing pushes the ones it misses
function airPush(C,bat){for(const b of bugs){if(b.st!=='fly'&&b.st!=='tease'&&b.st!=='land')continue;const d=b.p.clone().sub(C),l=d.length();if(l>.7)continue;b.v.addScaledVector(d.normalize().lerp(strikeDir(),.5),(bat?AIR.bat:AIR.hand)*(1-l/.75));b.v.y+=bat?.05:.3}}
// what is left falls slowly, turning over, and ends on its back
function dieFx(b,zap){b.down=false;b.yw=undefined;const f=strikeDir();b.v.copy(f).multiplyScalar(zap?.5:.3).add(V((Math.random()-.5)*.3,.1,(Math.random()-.5)*.3));if(zap){b.w.forEach(([w])=>{w.visible=false;const q=bits[bitN++%bits.length];q.t=0;q.m.visible=true;q.m.position.copy(b.p);q.v.set((Math.random()-.5)*.5,.25+Math.random()*.2,(Math.random()-.5)*.5)});fill(b,0)}else wingsDo(b.w,false)}
function fallStep(b,dt){if(b.p.y>.012){b.v.y-=9.8*dt;b.v.multiplyScalar(Math.exp(-dt*9.8/AIR.fall));b.p.addScaledVector(b.v,dt);b.p.x+=.10*Math.sin(T*8+b.seed)*dt;b.g.rotation.x+=dt*7;b.g.rotation.z+=dt*4;if(b.p.y<=.012){b.p.y=.012;b.v.set(0,0,0);b.g.rotation.set(Math.PI,b.seed,0)}}b.g.position.copy(b.p)}
// loose wings come down slower still
const bits=Array.from({length:6},(_,i)=>{const m=new THREE.Mesh(wingRest[i%2],wingM);m.visible=false;scene.add(m);return{m,v:V(),t:9}});let bitN=0;
function bitStep(dt){for(const q of bits){if(q.t>4)continue;q.t+=dt;const p=q.m.position;if(p.y>.01){q.v.y-=9.8*dt;q.v.multiplyScalar(Math.exp(-dt*9.8/.45));p.addScaledVector(q.v,dt);p.x+=.25*Math.sin(q.t*7)*dt;q.m.rotation.set(.6*Math.sin(q.t*7),q.t*3,.5*Math.cos(q.t*5))}if(q.t>4)q.m.visible=false}}
// nobody feels the bite. The itch comes after, and then the hand goes there by itself
function scratch(spot){const s=/^(ear|cheek)R/.test(spot)?-1:/^(ear|cheek)L/.test(spot)?1:0;if(!s)return;const S=s>0?'L':'R',n=run,no=()=>run!==n||!hunt.on||hunt.over||sw||chap.lock||chap.cut||S==='R'&&hunt.kind==='bat'||chap.free&&(chap.free.fan||chap.free.cam||chap.free.tool==='fan'||chap.free.fz)||chap.r&&chap.r.cam;
  wait(1.5).then(()=>{if(no())return;const a=nearEar(.004,s);moveHand(S,()=>{const h=a();h.p.y+=.012*Math.sin(T*24);return h},.3);noise(.5,2600,.12);wait(1.1).then(()=>{if(run===n&&hunt.on)moveHand(S,huntHand(S),.35)})})}
