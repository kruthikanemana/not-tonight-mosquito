/* ============================================================
   2. MATERIALS
   ============================================================ */
const mat=(c,rough=.8,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:rough,metalness:0,...o});
const glow=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const paintable=(rough,o={})=>mat(0xffffff,rough,{vertexColors:true,...o});
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const lin=h=>{const c=new THREE.Color(h);return[c.r,c.g,c.b]};
const mix3=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)];
let world=null; // where add() puts things when not told: the scene, or the place being built (11g)
function add(g,m,p=[0,0,0],o={}){const x=new THREE.Mesh(g,m);x.position.set(...p);if(o.r)x.rotation.set(...o.r);x.castShadow=o.cast!==false;x.receiveShadow=o.recv!==false;(o.to||world||scene).add(x);return x}

// merged(): many small meshes become one vertex-coloured mesh, so the GPU gets one draw call, not hundreds
function merged(list,root,material){
  const inv=root?root.matrixWorld.clone().invert():new THREE.Matrix4(),pos=[],nor=[],col=[],idx=[],a=V(),b=V(),M=new THREE.Matrix4();
  for(const m of list){m.updateMatrixWorld(true);M.multiplyMatrices(inv,m.matrixWorld);const g=m.geometry,p=g.attributes.position,n=g.attributes.normal,c=m.material.color,o=pos.length/3;
    for(let i=0;i<p.count;i++){a.set(p.getX(i),p.getY(i),p.getZ(i));b.set(n.getX(i),n.getY(i),n.getZ(i)).add(a).applyMatrix4(M);a.applyMatrix4(M);b.sub(a).normalize();pos.push(a.x,a.y,a.z);nor.push(b.x,b.y,b.z);col.push(c.r,c.g,c.b)}
    const x=g.index.array;for(let i=0;i<x.length;i++)idx.push(x[i]+o)}
  return new THREE.Mesh(geo(pos,nor,idx,null,col),material);
}
// swap a group's plain children for one merged mesh (keep = children to leave alone)
function bakeGroup(g,keep=[],rough=.5){g.updateMatrixWorld(true);const L=g.children.filter(c=>c.geometry&&!c.material.map&&!c.material.transparent&&!keep.includes(c));const m=merged(L,g,paintable(rough));m.castShadow=true;m.receiveShadow=true;for(const c of L)g.remove(c);g.add(m);return m}
function bakeRoom(keep,root=scene){scene.updateMatrixWorld(true);const groups={};
  for(const c of[...root.children]){const m=c.material;if(!c.geometry||c.skeleton||keep.includes(c)||m.map||m.transparent||m.emissiveIntensity===0||m.isMeshBasicMaterial||m.basic)continue;const k=(c.castShadow?1:0)+'_'+m.side;(groups[k]??=[]).push(c)}
  for(const k in groups){const l=groups[k],m=merged(l,null,new THREE.MeshLambertMaterial({vertexColors:true,side:l[0].material.side}));m.castShadow=k[0]==='1';m.receiveShadow=true;for(const c of l)root.remove(c);root.add(m)}}
