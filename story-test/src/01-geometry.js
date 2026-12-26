/* ============================================================
   1. GEOMETRY TOOLS
   grid(): any surface you can write as f(u,v)
   sculpt(): turns a distance field into a smooth mesh
   ============================================================ */
function geo(pos,nor,idx,uv,col){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));
  if(uv)g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  if(col)g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  g.setIndex(idx);return g;
}
function gridArr(nu,nv,f,flip){
  const pos=[],nor=[],uv=[],idx=[],e=1e-3;
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
    const u=i/nu,v=j/nv,p=f(u,v),vv=cl(v,.004,.996);
    const a=f(u+e,vv),b=f(u-e,vv),c=f(u,vv+e),d=f(u,vv-e);
    const x1=a[0]-b[0],y1=a[1]-b[1],z1=a[2]-b[2],x2=c[0]-d[0],y2=c[1]-d[1],z2=c[2]-d[2];
    let nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2,l=Math.hypot(nx,ny,nz)||1;if(flip)l=-l;
    pos.push(...p);nor.push(nx/l,ny/l,nz/l);uv.push(u,v);
    if(i<nu&&j<nv){const k=j*(nu+1)+i,m=k+nu+1;flip?idx.push(k,m,k+1,k+1,m,m+1):idx.push(k,k+1,m,k+1,m+1,m)}
  }
  return{pos,nor,uv,idx};
}
const grid=(nu,nv,f,flip)=>{const g=gridArr(nu,nv,f,flip);return geo(g.pos,g.nor,g.idx,g.uv)};
const TAU=Math.PI*2;
// profile: [[radius,y],...] spun around y
const lathe=(prof,seg=28)=>grid(seg,(prof.length-1)*3,(u,v)=>{const t=cl(v)*(prof.length-1),i=Math.min(t|0,prof.length-2),f=t-i,r=mix(prof[i][0],prof[i+1][0],f),y=mix(prof[i][1],prof[i+1][1],f);return[r*Math.sin(u*TAU),y,r*Math.cos(u*TAU)]});
const ball=(rx,ry=rx,rz=rx,n=20)=>grid(n,n>>1,(u,v)=>{const a=(v-.5)*Math.PI;return[rx*Math.cos(a)*Math.sin(u*TAU),ry*Math.sin(a),rz*Math.cos(a)*Math.cos(u*TAU)]});
const cyl=(r1,r2,h,seg=20)=>lathe([[0,0],[r1*.96,0],[r1,h*.01],[r2,h*.99],[r2*.96,h],[0,h]],seg);
function spline(P){return t=>{const n=P.length-1,s=cl(t)*n,i=Math.min(s|0,n-1),f=s-i,g=k=>P[cl(k,0,n)],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2);
  return[0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(3*b[k]-a[k]-3*c[k]+d[k])*f*f*f))}}
// tube along a spline; rad(t) gives [width,depth]; up sets the flat side
function tube(P,rad,nv=24,nu=10,up=[0,1,0]){const S=spline(P);
  return grid(nu,nv,(u,v)=>{v=cl(v);const p=S(v),a=S(v+.01),b=S(v-.01);let d=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],l=Math.hypot(...d)||1;d=d.map(x=>x/l);
    let s=[up[1]*d[2]-up[2]*d[1],up[2]*d[0]-up[0]*d[2],up[0]*d[1]-up[1]*d[0]];l=Math.hypot(...s)||1;s=s.map(x=>x/l);
    const n=[d[1]*s[2]-d[2]*s[1],d[2]*s[0]-d[0]*s[2],d[0]*s[1]-d[1]*s[0]],r=rad(v),c=Math.cos(u*TAU)*r[0],q=Math.sin(u*TAU)*r[1];
    return[0,1,2].map(k=>p[k]+s[k]*c+n[k]*q)})}
function rbox(w,h,d,r=.02,puff=0){
  const H=[w/2,h/2,d/2],pos=[],nor=[],uv=[],idx=[],C=puff||r>.04?[0,.3,.65,1]:r>.012?[0,.5,1]:[0,1];
  const ax=k=>{const a=H[k],i=a-r,o=[];for(const c of C)o.push(-a+r*c*(2-c));const m=puff?8:1;for(let q=1;q<m;q++)o.push(mix(-i,i,q/m));for(const c of[...C].reverse())o.push(a-r*c*(2-c));return o};
  const A=[ax(0),ax(1),ax(2)];
  for(let k=0;k<3;k++)for(const s of[-1,1]){const a=(k+1)%3,b=(k+2)%3,U=A[a],W=A[b],base=pos.length/3;
    W.forEach((w1,j)=>U.forEach((u1,i)=>{const p=[0,0,0];p[k]=s*H[k];p[a]=u1;p[b]=w1;
      const q=p.map((x,m)=>cl(x,-(H[m]-r),H[m]-r));let n=p.map((x,m)=>x-q[m]);const l=Math.hypot(...n)||1;n=n.map(x=>x/l);
      const pf=puff*Math.pow(Math.max(0,1-(u1/H[a])**2)*Math.max(0,1-(w1/H[b])**2),.6);
      if(puff){n[a]+=u1/H[a]*.28;n[b]+=w1/H[b]*.28;const m=Math.hypot(...n);n=n.map(x=>x/m)}
      pos.push(...q.map((x,m)=>x+(p[m]-q[m]?1:0)*0+ (l?((p[m]-q[m])/l*r):0)+(m===k?s*pf:0)));nor.push(...n);uv.push(i/(U.length-1),j/(W.length-1));
      if(i<U.length-1&&j<W.length-1){const e=base+j*U.length+i,f=e+U.length;s>0?idx.push(e,e+1,f,e+1,f+1,f):idx.push(e,f,e+1,e+1,f,f+1)}}))}
  return geo(pos,nor,idx,uv);
}
/* distance field parts. Every part is tagged with the bone that owns it,
   which is what later lets us paint skin weights automatically. */
const cap=(bone,a,b,ra,rb,k=.02,side=0)=>({t:0,bone,a,b,ra,rb,k,side});
const ell=(bone,a,r,k=.02,side=0)=>({t:1,bone,a,r,k,side});
function dist(p,x,y,z){const a=p.a;x-=a[0];y-=a[1];z-=a[2];
  if(p.t){const r=p.r,ax=x/r[0],ay=y/r[1],az=z/r[2],k0=Math.sqrt(ax*ax+ay*ay+az*az),bx=ax/r[0],by=ay/r[1],bz=az/r[2];return k0*(k0-1)/(Math.sqrt(bx*bx+by*by+bz*bz)||1e-6)}
  const b=p.b,u=b[0]-a[0],v=b[1]-a[1],w=b[2]-a[2],h=cl((x*u+y*v+z*w)/(u*u+v*v+w*w));x-=u*h;y-=v*h;z-=w*h;return Math.sqrt(x*x+y*y+z*z)-(p.ra+(p.rb-p.ra)*h)}
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k*.25}, smax=(a,b,k)=>-smin(-a,-b,k);
const field=P=>(x,y,z)=>{let d=9;for(const p of P)d=smin(d,dist(p,x,y,z),p.k);return d};
function sculpt(f,lo,hi,c){
  const n=[0,1,2].map(k=>Math.ceil((hi[k]-lo[k])/c)+1),[nx,ny,nz]=n,val=new Float32Array(nx*ny*nz),at=(i,j,k)=>i+nx*(j+ny*k),B=5;
  for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){
    const m=(B-1)/2,d=f(lo[0]+(i+m)*c,lo[1]+(j+m)*c,lo[2]+(k+m)*c),far=Math.abs(d)>c*B*1.35;
    for(let q=k;q<Math.min(k+B,nz);q++)for(let r=j;r<Math.min(j+B,ny);r++)for(let s=i;s<Math.min(i+B,nx);s++)val[at(s,r,q)]=far?d:f(lo[0]+s*c,lo[1]+r*c,lo[2]+q*c)}
  const id=new Int32Array(nx*ny*nz).fill(-1),pos=[],nor=[],idx=[],e=c*.3;
  const gr=(x,y,z)=>{const a=f(x+e,y,z)-f(x-e,y,z),b=f(x,y+e,z)-f(x,y-e,z),d=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(a,b,d)||1;return[a/l,b/l,d/l]};
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    const g=[];let m=0;for(let q=0;q<8;q++){const w=val[at(i+(q&1),j+(q>>1&1),k+(q>>2))];g.push(w);if(w<0)m|=1<<q}
    if(!m||m===255)continue;let x=0,y=0,z=0,s=0;
    for(let a=0;a<8;a++)for(const bit of[1,2,4]){if(a&bit)continue;const b=a|bit;if((g[a]<0)===(g[b]<0))continue;const t=g[a]/(g[a]-g[b]);
      x+=(a&1)+(bit===1?t:0);y+=(a>>1&1)+(bit===2?t:0);z+=(a>>2)+(bit===4?t:0);s++}
    x=lo[0]+(i+x/s)*c;y=lo[1]+(j+y/s)*c;z=lo[2]+(k+z/s)*c;
    let N;for(let q=0;q<2;q++){N=gr(x,y,z);const d=cl(f(x,y,z),-c*.4,c*.4);x-=N[0]*d;y-=N[1]*d;z-=N[2]*d}
    id[at(i,j,k)]=pos.length/3;pos.push(x,y,z);nor.push(...N)}
  const quad=(a,b,c1,d,f1)=>{if(a<0||b<0||c1<0||d<0)return;f1?idx.push(a,b,c1,a,c1,d):idx.push(a,c1,b,a,d,c1)};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const s=val[at(i,j,k)]<0;
    if(s!==val[at(i+1,j,k)]<0)quad(id[at(i,j-1,k-1)],id[at(i,j,k-1)],id[at(i,j,k)],id[at(i,j-1,k)],s);
    if(s!==val[at(i,j+1,k)]<0)quad(id[at(i-1,j,k-1)],id[at(i-1,j,k)],id[at(i,j,k)],id[at(i,j,k-1)],s);
    if(s!==val[at(i,j,k+1)]<0)quad(id[at(i-1,j-1,k)],id[at(i,j-1,k)],id[at(i,j,k)],id[at(i-1,j,k)],s)}
  return{pos,nor,idx};
}

