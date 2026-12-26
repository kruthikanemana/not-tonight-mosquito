/* ============================================================
   4. THE SKELETON
   name, parent, rest position (T pose, metres)
   ============================================================ */
const REST={},bones={},list=[],WQ={};
function bone(n,parent,x,y,z){const b=new THREE.Bone();b.name=n;REST[n]=[x,y,z];const p=parent?REST[parent]:[0,0,0];b.position.set(x-p[0],y-p[1],z-p[2]);b.userData.base=b.position.clone();b.userData.par=parent;(parent?bones[parent]:scene).add(b);bones[n]=b;list.push(b);return b}
bone('hips',null,0,.92,0);bone('spine','hips',0,1.02,0);bone('chest','spine',0,1.14,0);bone('neck','chest',0,1.355,-.014);bone('head','neck',0,1.45,-.01);
const UP=.24,FO=.22,TH=.40,SH=.40,FZ=[.030,.0095,-.011,-.0305],FL=[.034,.040,.036,.026];
for(const S of['L','R']){const s=S==='L'?1:-1;
  bone('clav'+S,'chest',.03*s,1.305,-.01);bone('uarm'+S,'clav'+S,.150*s,1.315,-.012);bone('fore'+S,'uarm'+S,.390*s,1.315,-.012);bone('hand'+S,'fore'+S,.610*s,1.315,-.012);
  // helper bones turn only half as far as the joint, so elbows and shoulders keep their volume
  bone('hsh'+S,'clav'+S,.150*s,1.315,-.012);bone('hel'+S,'uarm'+S,.390*s,1.315,-.012);bone('hwr'+S,'fore'+S,.610*s,1.315,-.012);
  FZ.forEach((z,i)=>{const bx=.690-(i===3?.010:i===0?.002:0);bone('f'+i+'a'+S,'hand'+S,bx*s,1.314,z-.012);bone('f'+i+'b'+S,'f'+i+'a'+S,(bx+FL[i])*s,1.314,z*1.12-.012)});
  bone('ta'+S,'hand'+S,.628*s,1.308,.008);bone('tb'+S,'ta'+S,.660*s,1.302,.036);
  bone('thigh'+S,'hips',.092*s,.885,0);bone('shin'+S,'thigh'+S,.092*s,.485,0);bone('foot'+S,'shin'+S,.092*s,.085,-.01);
  bone('hhi'+S,'hips',.092*s,.885,0);bone('hkn'+S,'thigh'+S,.092*s,.485,0);
}
const HELP=[];for(const S of['L','R'])HELP.push(['clav'+S,'uarm'+S,'hsh'+S],['uarm'+S,'fore'+S,'hel'+S],['fore'+S,'hand'+S,'hwr'+S],['hips','thigh'+S,'hhi'+S],['thigh'+S,'shin'+S,'hkn'+S]);
scene.updateMatrixWorld(true);
const skeleton=new THREE.Skeleton(list),BI={};list.forEach((b,i)=>BI[b.name]=i);
// skin weights: a vertex follows the bones whose body parts are closest to it
function weigh(P,x,y,z,soft){const W={};let m=9;const D=P.map(p=>{const d=p.side&&p.side*x<-.004?9:dist(p,x,y,z);if(d<m)m=d;return d});
  P.forEach((p,i)=>{const w=Math.exp(-(D[i]-m)/soft);if(w>.004)W[p.bone]=Math.max(W[p.bone]||0,w)});
  for(const[a,b,h]of HELP)if(W[a]&&W[b]){const q=Math.min(W[a],W[b]);W[a]-=q;W[b]-=q;W[h]=(W[h]||0)+2*q}
  const e=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,4),t=e.reduce((a,b)=>a+b[1],0);while(e.length<4)e.push(['hips',0]);
  return[e.map(q=>BI[q[0]]),e.map(q=>q[1]/t)]}
const skins=[];/* after binding, stylise: shorter neck, slightly larger head */
function skinned(m,P,soft,material,paint,mirror){const n=m.pos.length/3,si=[],sw=[],col=paint?[]:null;
  for(let i=0;i<n;i++){const x=m.pos[i*3],y=m.pos[i*3+1],z=m.pos[i*3+2],[a,b]=weigh(P,x,y,z,soft);si.push(...a);sw.push(...b);if(paint)col.push(...paint(x,y,z,m.nor[i*3],m.nor[i*3+1],m.nor[i*3+2]))}
  const make=(pos,nor,idx,si)=>{const g=geo(pos,nor,idx,m.uv||null,col);g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
    const o=new THREE.SkinnedMesh(g,material);o.castShadow=o.receiveShadow=true;o.frustumCulled=false;scene.add(o);o.bind(skeleton,new THREE.Matrix4());skins.push(o);return o};
  const r=make(m.pos,m.nor,m.idx,si);
  if(mirror){const fl=a=>a.map((v,i)=>i%3?v:-v),ix=[];for(let i=0;i<m.idx.length;i+=3)ix.push(m.idx[i],m.idx[i+2],m.idx[i+1]);const sw2=i=>BI[list[i].name.replace(/L$/,'R')];make(fl(m.pos),fl(m.nor),ix,si.map(sw2))}
  return r}

