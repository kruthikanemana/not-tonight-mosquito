/* ============================================================
   6. POSING: inverse kinematics + layered motion
   ============================================================ */
const Q=()=>new THREE.Quaternion(),X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
const qe=(x,y,z)=>Q().setFromAxisAngle(Y,y).multiply(Q().setFromAxisAngle(X,x)).multiply(Q().setFromAxisAngle(Z,z));
const basis=(d,p)=>{const x=d.clone().normalize(),y=p.clone().addScaledVector(x,-p.dot(x)).normalize(),z=V().crossVectors(x,y);return Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,y,z))};
const wq=b=>{const n=b.userData.par;return n?wq(bones[n]).multiply(b.quaternion):b.quaternion.clone()};
const wp=b=>V().setFromMatrixPosition(b.matrixWorld);
const setW=(b,q)=>b.quaternion.copy(wq(bones[b.userData.par]).invert().multiply(q));
const sync=()=>bones.hips.updateMatrixWorld(true);
function limb(u,l,T,pole,l1,l2,b0inv){const S=wp(u),D=T.clone().sub(S),L=cl(D.length(),.12,l1+l2-.003),d=D.normalize(),a=Math.acos(cl((l1*l1+L*L-l2*l2)/(2*l1*L),-1,1));
  const p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize(),n=V().crossVectors(d,p),ud=d.clone().multiplyScalar(Math.cos(a)).addScaledVector(p,Math.sin(a)),E=S.clone().addScaledVector(ud,l1),ld=S.clone().addScaledVector(d,L).sub(E).normalize();
  setW(u,basis(ud,V().crossVectors(n,ud)).multiply(b0inv));setW(l,basis(ld,V().crossVectors(n,ld)).multiply(b0inv))}
const B0={armL:basis(V(1,0,0),V(0,0,-1)).invert(),armR:basis(V(-1,0,0),V(0,0,-1)).invert(),leg:basis(V(0,-1,0),V(0,0,1)).invert(),hL:basis(V(1,0,0),V(0,-1,0)).invert(),hR:basis(V(-1,0,0),V(0,-1,0)).invert()};
// everything the story animates
const P={hip:V(SX,.53,-.01),yaw:0,pitch:-.17,roll:0,sp:.22,sy:0,sr:0,tilt:0,sit:1,breath:1,steer:0};
const flinch={x:0,v:0};
const look={t:V(-.1,1.28,2.87),y:0,p:0,speed:7};
const feet={L:{p:V(SX+.105,.085,.50),y:.10,pitch:0},R:{p:V(SX-.105,.085,.46),y:-.12,pitch:0}};
const body=(x,y,z)=>V(x,y-.92,z).applyQuaternion(Q().setFromAxisAngle(Y,P.yaw)).add(P.hip);
const bdir=(x,y,z)=>V(x,y,z).applyQuaternion(Q().setFromAxisAngle(Y,P.yaw));
const padT={p:V(SX,.735,.315),q:qe(-.5,0,0)};
const hand={};
const mk=(p,F,Pn,pole,curl,th=.4)=>({p,F,P:Pn,pole,curl,th});
// named hand targets
const grip=s=>()=>{const o=(x,y,z)=>V(x,y,z).applyQuaternion(pad.quaternion);return mk(pad.position.clone().add(o(.077*s,-.034,-.100)),o(-.20*s,.16,.95),o(-.80*s,.52,.12),V(s*.75,-.75,-.25),[.75+.12*Math.sin(T*3.1+s),1.25,1.35,1.4],.55+.25*Math.sin(T*(s>0?2.3:3.7))*Math.sin(T*1.3))};
const headPt=(x,y,z)=>V(x-REST.head[0],y-REST.head[1],z-REST.head[2]).applyMatrix4(bones.head.matrixWorld);
const headDir=(x,y,z)=>V(x,y,z).applyQuaternion(wq(bones.head));
const nearEar=(gap,s=-1)=>()=>mk(headPt(s*(.110+gap),1.440-gap*.25,.030+gap*.35),headDir(-s*.10-s*gap*.6,1,-.16),headDir(-s,.02,-.1),bdir(s,-.55,.35),[.12,.10,.12,.18],.1);
const rest=s=>()=>mk(body(s*(.215+.012*Math.sin(T*1.1)),.845+.004*Math.sin(T*1.7),.03+.02*Math.sin(T*.9+s)),bdir(-s*.05,-1,.18),bdir(-s,0,-.1),bdir(s*.35,-.1,-1),[.35,.42,.5,.55],.3);
const lap=s=>()=>mk(V(P.hip.x+s*.10,P.hip.y+.115,P.hip.z+.30),V(-s*.25,-.25,.95),V(0,-1,-.1),V(s*.9,-.3,-.4),[.35,.35,.4,.45],.3);
let clapG=.15;
const ready=s=>()=>mk(body(s*(clapG+.012),1.265+.012*Math.sin(T*2.1),.315+.012*Math.sin(T*1.6)),bdir(-s*.05,.80,.60),bdir(-s,0,0),bdir(s*.9,-.85,-.1),[.10,.08,.10,.14],.05);
function makeHand(S,src){hand[S]={src,from:null,t:1,d:1,arc:V(),out:src()}}
function moveHand(S,src,d,arc=V(),e=ease){const h=hand[S];h.from=h.out;h.src=src;h.t=0;h.d=d;h.arc=arc;h.e=e;return wait(d)}
function stepHand(h,dt){h.t=Math.min(1,h.t+dt/h.d);const a=h.src();if(h.t>=1||!h.from){h.out=a;return a}const k=h.e(h.t),f=h.from,b=Math.sin(Math.PI*k),n=(q,r)=>q.clone().lerp(r,k).normalize();
  h.out=mk(f.p.clone().lerp(a.p,k).addScaledVector(h.arc,b),n(f.F,a.F),n(f.P,a.P),n(f.pole,a.pole),f.curl.map((c,i)=>mix(c,a.curl[i],k)),mix(f.th,a.th,k));if(a.U){h.out.U=a.U;h.out.N=a.N}return h.out}
let batHeld=0,batTwist=0;
function pose(dt){
  // spine: posture + breathing + follow through
  const br=Math.sin(T*1.55),st=P.steer*P.sit;
  flinch.v+=(-flinch.x*170-flinch.v*17)*dt;flinch.x+=flinch.v*dt;
  bones.hips.position.copy(P.hip);bones.hips.position.y+=.0025*br;
  bones.hips.quaternion.copy(qe(P.pitch,P.yaw,P.roll+st*.02));
  const s=qe(P.sp*.5+.010*br,P.sy*.5+st*.02,P.sr*.5+st*.045+flinch.x*.12);bones.spine.quaternion.copy(s);bones.chest.quaternion.copy(qe(P.sp*.5-.016*br,P.sy*.5,P.sr*.5+st*.03+flinch.x*.12));
  sync();
  // head: look at a target, shared between neck, head and eyes
  const c=wp(bones.head),cq=wq(bones.chest),d=look.t.clone().sub(c).applyQuaternion(cq.clone().invert());
  const ty=cl(Math.atan2(d.x,d.z),-1.15,1.15),tp=cl(-Math.atan2(d.y-.08,Math.hypot(d.x,d.z)),-.65,.45),k=1-Math.exp(-dt*look.speed);
  look.y+=(ty-look.y)*k;look.p+=(tp-look.p)*k;
  const w=.018*Math.sin(T*.83)+.010*Math.sin(T*2.1);
  bones.neck.quaternion.copy(qe(look.p*.4+.04,look.y*.42+w,P.tilt*.4+flinch.x*.35));bones.head.quaternion.copy(qe(look.p*.6-.02+.012*Math.sin(T*1.21),look.y*.58,P.tilt*.6+st*.05+flinch.x*.65+.012*Math.sin(T*.7)));
  sync();
  const hq=wq(bones.head).invert();
  for(const e of eyes){const o=V().setFromMatrixPosition(e.g.matrixWorld),v=look.t.clone().sub(o).applyQuaternion(hq);const y=cl(Math.atan2(v.x,v.z),-.6,.6),p=cl(-Math.atan2(v.y,Math.hypot(v.x,v.z)),-.4,.4);const j=.02*Math.sin(T*5.3)*Math.sin(T*1.9);
    e.e.quaternion.copy(qe(p,y-e.g.rotation.y*.85+j,0));const f=face.frown,sh=Math.max(face.shut,blink);
    e.up.rotation.x=mix(-.60+p*.55+f*.17,.20,sh);e.up.rotation.z=e.s*f*.20+e.s*.05*(1-f);e.lo.rotation.x=mix(.44-f*.12-face.smile*.14+p*.3,.20,sh);e.gl.forEach(g=>g.visible=sh<.45)}
  // shoulders rise with the arm, then arms by IK
  for(const S of['L','R']){const s=S==='L'?1:-1,h=stepHand(hand[S],dt),r=cl((h.p.y-wp(bones.chest).y-.10)/.4,0,1);bones['clav'+S].quaternion.copy(qe(0,-s*.10*(1-r),s*(.34*r-.06)));}
  sync();
  for(const S of['L','R']){const s=S==='L'?1:-1,h=hand[S].out;limb(bones['uarm'+S],bones['fore'+S],h.p,h.pole,UP,FO,B0['arm'+S]);setW(bones['hand'+S],basis(h.F,h.P).multiply(B0['h'+S]));
    h.curl.forEach((c,i)=>{bones['f'+i+'a'+S].quaternion.copy(qe(0,0,-s*c*.85));bones['f'+i+'b'+S].quaternion.copy(qe(0,0,-s*c*1.15))});bones['ta'+S].quaternion.copy(qe(h.th*.7,s*h.th*.55,0));bones['tb'+S].quaternion.copy(qe(h.th*.2,s*h.th*.8,0));
    const f=feet[S],fq=Q().setFromAxisAngle(Y,f.y),kp=f.pole||V(s*.10,.15,1).applyQuaternion(fq);limb(bones['thigh'+S],bones['shin'+S],f.p,kp,TH,SH,B0.leg);setW(bones['foot'+S],qe(f.pitch,f.y,0))}
  // helper bones take half the bend
  for(const[a,b,h]of HELP)bones[h].quaternion.identity().slerp(bones[b].quaternion,.5);
  sync();
  // braid: springs toward a resting curve, keeps length, swings with speed
  const cm=bones.chest.matrixWorld,g=braid.p,n=Math.max(1,Math.min(4,Math.ceil(dt/.012))),sd=dt/n;
  const tg=guide.map((q,i)=>i<3?headPt(...q).lerp(V(q[0],q[1]-REST.chest[1],q[2]).applyMatrix4(cm),i*.42):V(q[0],q[1]-REST.chest[1],q[2]).applyMatrix4(cm));
  for(let it=0;it<n;it++){for(let i=0;i<=BN;i++){if(i<1){g[i].copy(tg[i]);braid.o[i].copy(tg[i]);continue}const v=g[i].clone().sub(braid.o[i]).multiplyScalar(Math.exp(-sd*5));braid.o[i].copy(g[i]);g[i].add(v);g[i].y-=1.6*sd*sd;const st=1-Math.exp(-sd*mix(40,9,i/BN));g[i].lerp(tg[i],st)}
    for(let q=0;q<3;q++)for(let i=1;i<=BN;i++){const e=g[i].clone().sub(g[i-1]),l=e.length()||1;g[i].addScaledVector(e,(.05/l-1)*(i>1?.6:1));if(i>1)g[i-1].addScaledVector(e,-(.05/l-1)*.4)}}
  let nx=V(1,0,0).applyQuaternion(wq(bones.chest));for(let i=0;i<=BN;i++){const a=g[Math.max(0,i-1)],b=g[Math.min(BN,i+1)],dn=a.clone().sub(b).normalize();const m=ss(4,1,i);const side=nx.clone().lerp(V(0,0,1).applyQuaternion(wq(bones.chest)),m*.8);side.addScaledVector(dn,-side.dot(dn)).normalize();braid.b[i].position.copy(g[i]);braid.b[i].quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side,dn,V().crossVectors(side,dn)))}
  if(batHeld&&hand.R.out.U){const h=hand.R.out,U=h.U.clone().normalize(),N=h.N.clone().addScaledVector(U,-h.N.dot(U)).normalize(),p=wp(bones.handR).addScaledVector(h.F,.074).addScaledVector(h.P,.026);bat.position.copy(p);bat.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(U,N),U,N))}
  else if(batHeld){const h=hand.R.out,F=h.F.clone().normalize(),N=h.P.clone().addScaledVector(F,-h.P.dot(F)).normalize(),U=V().crossVectors(F,N),nrm=F.clone().multiplyScalar(-1).lerp(N,batTwist).addScaledVector(U,0).normalize();
    const lean=U.clone().addScaledVector(F,.35*batTwist).normalize();nrm.addScaledVector(lean,-nrm.dot(lean)).normalize();const p=h.p.clone().addScaledVector(F,.074).addScaledVector(N,.026);
    bat.position.lerp(p,batHeld);bat.quaternion.slerp(Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V().crossVectors(lean,nrm),lean,nrm)),batHeld)}
  express();
}

bones.head.userData.stylise=(bones.head.position.y-=.016,bones.head.scale.setScalar(1.13));
