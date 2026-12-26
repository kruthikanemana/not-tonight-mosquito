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

// chapter 2: hold to walk, let go when one is near. walkOn = never stops to listen
window.b2=(o={})=>{const{miss=0,late=.4,walkOn=false,mash=false}=o;let seen=0,cd=0;return dt=>{const G=__g,D=G.chap.d;if(!G.hunt.on||!D||G.chap.n!==2)return;cd-=dt;const L=G.bugs.find(b=>b.ph==='land'),C=G.bugs.filter(b=>b.ph==='come'),near=C.find(b=>b.k>.53);
  G.chap.go=walkOn||!(L||C.some(b=>b.k>.35));if(mash){if(cd<0){cd=.25;G.darkHit(R()<.5?'left':'right')}return}
  const t=D.bat?near||L:L;if(!t){seen=0;return}seen+=dt;if(seen>(D.bat?late*.6:late)&&cd<0){cd=.55;const s=R()<miss?-t.side:t.side;G.darkHit(s<0?'left':'right')}}};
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
