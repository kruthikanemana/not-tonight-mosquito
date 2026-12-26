/* ============================================================
   0. BOOT
   ============================================================ */
const $=id=>document.getElementById(id);
const VER='0.170.0';
let THREE;
for(const u of [`https://cdn.jsdelivr.net/npm/three@${VER}/build/three.module.min.js`,`https://unpkg.com/three@${VER}/build/three.module.min.js`]){
  try{THREE=await import(u);break}catch(e){}
}
const fail=m=>{$('start').textContent='Cannot start';$('lead').textContent=m};
if(!THREE){fail('The 3D library did not load. Check your connection and reload.');throw new Error('three')}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}
catch(e){fail('This browser has 3D graphics (WebGL) turned off.');throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.75));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
$('stage').appendChild(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color(0x05090d);
const camera=new THREE.PerspectiveCamera(40,1,.05,30);
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x, mix=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const pause=()=>new Promise(r=>setTimeout(r,0));

