// plays the chapters fast. go(seconds, each-tick) steps the clock by hand; stops when until() is true
window.zz=ms=>new Promise(r=>setTimeout(r,ms));window.LOG=[];
{const s=document.getElementById('say');new MutationObserver(()=>{const t=s.textContent;if(t&&LOG.at(-1)!==t)LOG.push(t)}).observe(s,{childList:true,characterData:true,subtree:true})}
window.go=async(sec,each,until)=>{const G=__g;G.stop=true;const n=sec*60|0;for(let i=0;i<n;i++){if(each)each(1/60);G.tick(1/60);for(let k=0;k<6;k++)await 0;if(i%40===0)await zz(0);if(until&&until())return i/60}return until?-1:sec};
window.show=()=>{__g.render();return 1};
const R=()=>Math.random();
// chapter 1. skill: chance per second of a silly early swat
window.b1=silly=>dt=>{const a=__g.act;if(!a||a.kind!=='tv')return;if(a.st==='block'&&a.t<1.15)a.hit();else if(a.st==='drift'&&R()<silly*dt)a.hit();__g.steerIn.held=true;const c=__g.race.cars.filter(c=>c.d>1).sort((x,y)=>x.d-y.d)[0];if(c&&R()<.2)__g.steerIn.x=c.l===0?1:0};
const PA={HB:[[-1.9,2.5],[-1.9,3.6]]};
const wrap2=a=>Math.atan2(Math.sin(a),Math.cos(a));

// chapters 2, 4, 5 and 6: one player with real keys. react = seconds late, slow = holds the wrong way now and then, mash = presses a second, lazy = never presses
let K6=false;window.nf=(o={})=>{const{react=.45,mash=0,wander=0,lazy=false}=o;let up=false,sp=false,seen=0,cd=0,last='',t=0,w=0,wk=null,fz=0;window.TL=[];const hold=v=>{if(v!==up){key('KeyW',v);up=v}},spc=v=>{if(v!==sp){key('Space',v);sp=v}},tap=()=>{if(cd<0){cd=.7;spc(false);key('Space',true);key('Space',false)}};
  return dt=>{t+=dt;cd-=dt;const G=__g,C=G.chap,F=C.free,D=C.d;if(!$1('ask2').hidden){$1('ask2A').children[Math.random()*3|0].click();return}if(!F){hold(false);spc(false);return}
    const m=C.n+' '+(D?'st'+D.st:F.st+(F.n||'')+(F.clue??''));if(m!==last){last=m;TL.push(t.toFixed(1)+' '+m+' lost'+C.lost)}
    if(mash&&Math.random()<mash*dt&&!sp){key('Space',true);key('Space',false)}
    w-=dt;if(wander&&w<-3&&Math.random()<wander*dt){w=.6;wk=['KeyA','KeyD','KeyS'][Math.random()*3|0];key(wk,true)}if(w<0&&wk){key(wk,false);wk=null}
    const late=c=>{seen=c?seen+dt:0;return c&&seen>react&&!lazy},ringOn=()=>F.way&&Math.hypot(F.way[0]-G.pl.x,F.way[1]-G.pl.z)>.28;
    if(C.n===2){const b=G.bugs.find(b=>b.ph==='land'),c=G.bugs.find(b=>b.ph==='come'&&b.k>.53);if(D.st===4){hold(!F.cam&&ringOn());spc(!lazy&&!ringOn()||!!F.cam);return}hold(!C.lock&&D.st>0&&!b&&!D.gate);if(late(b||D.bat&&c))tap();return}
    if(C.n===4){if(F.st==='prep'){const j=F.job;if(!j)return;const at=Math.hypot(j.at[0]-G.pl.x,j.at[1]-G.pl.z)<.55;hold(!at);spc(at&&!lazy);return}if(F.st==='herd'){const go=F.way&&$1('chWay')&&!F.noTurn;let n=9,q;for(const g of F.g)if(!g.out){const d=Math.hypot(g.c.x-G.pl.x,g.c.z-G.pl.z);if(d<n){n=d;q=g}}hold(go&&ringOn()||!go&&n>1.7);spc(!lazy&&!go&&n<2.6&&!F.hot);return}if(F.st==='shut'){const at=Math.hypot(2.12-G.pl.x,.9-G.pl.z)<.5;hold(!at);spc(at)}else{hold(false);spc(false)}return}
    if(C.n===5){if(F.st==='tail'){fz=F.look5>0?fz+dt:0;const d=Math.hypot(F.p.x-G.pl.x,F.p.z-G.pl.z);hold(!(fz>react)&&d>1.0);spc(false);return}const S=F.st==='stop'?G.STOP5[F.stop]:F.st==='find'?G.SUS.filter(s=>!F.tried[s.k]).sort((a,b)=>Math.hypot(a.at[0]-G.pl.x,a.at[1]-G.pl.z)-Math.hypot(b.at[0]-G.pl.x,b.at[1]-G.pl.z))[0]:null;if(!S||F.cam){hold(false);spc(false);return}const at=Math.hypot(S.at[0]-G.pl.x,S.at[1]-G.pl.z)<S.r-.08;if(F.st==='find'&&!at){const q=G.way1([G.pl.x,G.pl.z],S.at);G.pl.cy=Math.atan2(q[0]-G.pl.x,q[1]-G.pl.z)}hold(!at);spc(at&&!lazy);return}
    if(C.n===6){if(F.st==='guard'){if(F.div){spc(false);hold(false);if(late(F.div.t/F.div.T<.6))tap()}else spc(!lazy);return}spc(F.st==='pour'&&!F.div&&!ringOn()&&Math.hypot(1.92-G.pl.x,-.66-G.pl.z)<.6);if(F.st==='sting'){if(!F.mark){seen=0;fz=0;hold(false);key('KeyS',false);return}const g=late(1);fz+=dt;if(g){const back=fz>react+.35&&Math.hypot(G.pl.vx,G.pl.vz)<.3||K6;K6=back;hold(!back);key('KeyS',back)}else{K6=false}return}key('KeyS',false);if(F.st==='stuck'){const d=Math.hypot(F.q.x-G.pl.x,F.q.z-G.pl.z);hold(d>.95);if(d<1.1&&late(1))tap();return}if(F.st==='pour'){if(F.div){hold(false);if(late(F.div.t/F.div.T<.6))tap()}else hold(Math.hypot(1.92-G.pl.x,-.66-G.pl.z)>.5);return}hold(false);if(F.st==='nose'){if(late(F.ns==='sit'))tap()}}}};
// chapter 3: on = share of time holding in the bedroom; greedy = how far into the itch she drinks; alertOk = lets go when she listens
window.b3=(o={})=>{const{on=.5,greedy=.8,heeds=true,dodge=true}=o;let c=0,rest=0,side=1.2,sl=null;return dt=>{const G=__g,F=G.mozz;if(G.chap.n!==3)return;c+=dt;G.chap.sx=0;const bed=G.roomAt(F.p.x,F.p.z)==='Bedroom';let h=false;
  if(F.st==='fly'){h=F.full||!bed||(c%1)<on;if(!F.full&&heeds&&F.ears)h=false;if(F.slap&&dodge){if(!sl)side=-side;G.chap.sx=side}sl=F.slap}
  else if(F.st==='on'){rest=F.itch>greedy?1:F.itch<.1?0:rest;h=!rest&&!(F.slap&&dodge)}
  G.chap.hold=h}};

// chapter 1 (new). A layman: real key events, reacts after `react` seconds, sometimes presses the wrong thing
window.key=(c,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code:c,bubbles:true,cancelable:true}));
window.n1=(o={})=>{const{react=.45,mash=0,wander=0,lazy=false}=o;let up=false,seen=0,cd=0,wt=0,wk=null,last='';window.TL=[];const hold=v=>{if(v!==up){key('ArrowUp',v);up=v}};let t=0;return dt=>{t+=dt;cd-=dt;const G=__g,C=G.chap,R=C.r;
  if(!$1('tap').hidden&&!C.roam&&!(G.act)){seen+=dt;if(seen>react+.3){seen=0;key('Space',true);key('Space',false)}return}
  if(G.act?.kind==='tv'){hold(false);const a=G.act;if(a.st==='block'){seen+=dt;if(seen>react&&cd<0){cd=.6;key('Space',true);key('Space',false)}}else seen=0;const c=G.race.cars.filter(c=>c.d>1).sort((x,y)=>x.d-y.d)[0],w=c&&c.d<4&&Math.abs(c.l-G.P.steer)<.8?(c.l>0?'KeyA':c.l<0?'KeyD':'KeyD'):null;if(w!==wk){wk&&key(wk,false);w&&key(w,true);wk=w}return}
  if(!C.roam||!R)return;if(R.st+R.kills!==last){last=R.st+R.kills;TL.push(t.toFixed(1)+' '+R.st)}
  const b=R.b,near=b&&b.st!=='off'&&b.st!=='dead'&&Math.hypot(b.p.x-G.pl.x,b.p.z-G.pl.z)<.95;
  wt-=dt;if(wander&&wt<-2&&Math.random()<wander*dt){wt=.7;wk=['ArrowLeft','ArrowRight','ArrowDown'][Math.random()*3|0];key(wk,true)}if(wt<0&&wk&&/Arrow/.test(wk)){key(wk,false);wk=null}
  const go=['bat','wall','plant','sofa'].includes(R.st)&&!(R.st==='wall'&&near)&&!(R.st==='plant'&&(b.st==='tease'||R.hid&&Math.hypot(2.32-G.pl.x,-1.02-G.pl.z)<1));hold(go);
  const want=R.st==='face'?G.cand():R.st==='wall'?R.sit&&near:R.st==='plant'?(b.st==='tease'?G.cand():R.hid&&Math.hypot(2.32-G.pl.x,-1.02-G.pl.z)<1):R.st==='arm';
  if(mash&&Math.random()<mash*dt){key('Space',true);key('Space',false)}
  if(lazy)return;if(want){seen+=dt;if(seen>react&&cd<0){cd=.8;key('Space',true);key('Space',false)}}else seen=0}};
const $1=i=>document.getElementById(i);
