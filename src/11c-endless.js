/* ============================================================
   11c. ENDLESS NIGHT: they keep coming until she gives up
   The score is how long she lasts. A new wave starts every WAVE seconds
   whether or not the last one is dead, so stalling never helps, and
   everyone meets the same waves at the same moment. That keeps dares fair.
   ============================================================ */
const ENDLESS=NIGHTS.length,WAVE=20;                // its place in NIGHTS, seconds per wave
NIGHTS.push({name:'Endless night',bugs:[[0],[4],[2]],endless:true,intro:'They keep coming. So do I.'});
const CROWD=8,NOISE=6;                              // this many at once is too loud to bear, and each NOISE seconds of it costs a moon. Without this, running laps would last for ever
const vigil={noise:0,ghost:null,done:true,n:0,queue:[],next:0,passed:false,mine:null,panel:false,gear:true}; // gear = this run has the slipper and the spray. Dares from before they existed are played without, and best times are kept apart (save.last, save.lastG)
const bests=()=>vigil.gear?save.lastG:save.last;
const endless=()=>night===ENDLESS;
// how nasty wave n is. Everything creeps up, so nobody lasts for ever
function waveRules(n){const x=n-1;return{pack:Math.min(8,1+(n>>1)),bold:Math.min(1,.5+.06*x),roam:.25,dodge:Math.min(1.5,.4+.1*x),dive:Math.max(.7,2.3-.14*x),circle:Math.max(.8,4.4-.36*x)}}
// what wave n brings: from wave 3 on, each has a theme, in turn
const THEMES=[['quick','Small fast ones.'],['tiger','Thick-skinned ones. Two hits each.'],['cut','Power cut. Listen for them.'],['queen','And here comes the queen.']];
function waveBugs(n){const th=n>2?THEMES[(n-3)%4][0]:'',many=Math.min(24,n<3?3:n+1);return Array.from({length:many},(_,i)=>{const k=(n*7+i*3)%10;return th==='quick'?(k<6?'quick':'plain'):th==='tiger'?(k<5?'tiger':'plain'):n<5?'plain':k<3?'quick':k>7?'tiger':'plain'})}

/* ---- during the night ---- */
function lastStart(){if(!endless())return;Object.assign(vigil,{done:false,n:1,queue:[],next:WAVE,noise:0,passed:false,mine:null,left:false});Object.assign(NIGHTS[ENDLESS],waveRules(1))}
function waveIn(){const n=++vigil.n,th=n>2?THEMES[(n-3)%4]:null;Object.assign(NIGHTS[ENDLESS],waveRules(n));vigil.next+=WAVE;
  // spread over most of the wave. Any still waiting from the last one come at once
  const all=waveBugs(n),gap=WAVE*.7/all.length;for(const q of vigil.queue)q.at=Math.min(q.at,hunt.t);all.forEach((k,i)=>vigil.queue.push({k,at:hunt.t+.4+i*gap}));
  hint(`Wave ${n}. ${th?th[1]:'More of them.'}`,2200);tone(196,.35,.14,'triangle',0,294);gearWave(n);
  if(th&&th[0]==='cut'){hunt.cutT=12;hunt.darkTo=1;sCut();tvOff()}
  if(th&&th[0]==='queen'&&bugs[QUEEN].st==='off'){const r=run;wait(2.3).then(()=>{if(run===r&&hunt.on&&!hunt.over&&bugs[QUEEN].st==='off')queenIn()})}}
// one more, from a room she is not in. Most head straight for her
function comeIn(k){const b=bugs.find((q,i)=>i<QUEEN&&q.st==='off');if(!b)return false;const here=roomAt(pl.x,pl.z),o=Object.keys(PASS[here]),r=o[Math.random()*2|0],f=SPOTS.filter(s=>s.room===r),s=f[Math.random()*f.length|0];
  breed(b,k);b.room=r;b.spot=null;b.warned=false;b.p.copy(s.p).addScaledVector(s.n,.12);b.v.set(0,0,0);b.st='fly';b.t=1+Math.random();b.g.visible=true;if(Math.random()<.8)goRoom(b,here);hud();return true}
function lastTick(dt){if(!endless()||vigil.done)return;if(hunt.t>=vigil.next)waveIn();
  while(vigil.queue.length&&vigil.queue[0].at<=hunt.t){if(!comeIn(vigil.queue[0].k))break;vigil.queue.shift()}
  const was=vigil.noise,loud=alive().length>=CROWD;vigil.noise=loud?was+dt:Math.max(0,was-dt*2);if(loud&&!was)hint(`${CROWD} at once. So loud! Swat some, quick.`,1800);
  if(vigil.noise>=NOISE){vigil.noise=.01;hunt.sleep--;hunt.biter=null;sBite();vitals();if(hunt.sleep<=0){lose();return}hint('All that buzzing cost a moon of sleep.',1700)}
  const g=vigil.ghost;if(g&&!vigil.passed&&hunt.t>g.t){vigil.passed=true;hint(`You outlasted ${g.name}!`,1800);sWin()}}
const lastClock=()=>`Wave ${vigil.n}, ${mmss(hunt.t)}`+(vigil.ghost?vigil.passed?`. ${vigil.ghost.name} is beaten`:`. ${vigil.ghost.name} lasted ${mmss(vigil.ghost.t)}`:'');
function lastEnd(){vigil.done=true;const k=hunt.kind,B=bests(),was=B[k],me=vigil.mine={name:save.name,t:tenth(hunt.t),kills:hunt.kills,kind:k,wave:vigil.n,was,gear:vigil.gear,left:vigil.left,by:hunt.sleep<=0&&hunt.biter&&hunt.biter.name||''};if(me.t>was)B[k]=me.t;const g=vigil.ghost;if(g&&me.t>g.t){const d=tenth(me.t-g.t);save.beat={name:g.name,by:d}}store();
  $('pads').hidden=$('keys').hidden=$('climb').hidden=$('use').hidden=true;if(me.t>was||g&&me.t>g.t)sWin();lastShow(true)}

/* ---- the link: #last-<name in hex>-<tenths of a second>-<kills>-<b or h, a capital with slipper and spray> ---- */
const packLast=r=>`last-${nameHex(r.name)}-${Math.round(r.t*10).toString(36)}-${r.kills.toString(36)}-${r.gear?r.kind[0].toUpperCase():r.kind[0]}`;
function readLast(h){const m=/^#?last-((?:[0-9a-f]{2}){1,72})-([0-9a-z]{1,4})-([0-9a-z]{1,3})-([bhBH])$/.exec(h||'');if(!m)return null;const name=hexName(m[1]),t=parseInt(m[2],36)/10;return name&&t>0?{name,t,kills:parseInt(m[3],36),kind:/b/i.test(m[4])?'bat':'hands',gear:/[BH]/.test(m[4])}:null}

/* ---- the panel, before and after. It shares its boxes with the race ---- */
const gapT=d=>d<60?`${d} seconds`:clockT(d),withWhat=k=>k==='bat'?'with the bat':'with bare hands';
function lastCard(r,win,top){const d=document.createElement('div');d.className=win?'on':'';for(const[tag,t]of[['span',top],['b',r.name||'You'],['strong',clockT(r.t)],['span',`${r.kills} swatted`]]){const e=document.createElement(tag);e.textContent=t;d.append(e)}return d}
function lastShow(done){$('laBill').textContent=done?bill():'';vigil.panel=true;const g=vigil.ghost,me=vigil.mine,share=!framed&&touch&&!!navigator.share;let t,p,win=false;$('duM').textContent='';$('duRules').hidden=true;$('laRules').hidden=done;$('laGear').hidden=!!g&&!g.gear;
  if(!done){const b=save.lastG,best=['bat','hands'].filter(k=>b[k]).map(k=>`${mmss(b[k])} ${withWhat(k)}`).join(', ');t=g?g.name+' dares you':'Endless night';p=g?`${g.name} lasted ${clockT(g.t)} ${withWhat(g.kind)}. Last longer and you win.${g.gear?'':' No slipper or spray this time, to keep it fair.'}`:'How long can you last?'+(best?` Your best: ${best}.`:'');$('duS').replaceChildren()}
  else if(!g){const nb=me.t>me.was;t=nb&&me.was?'New best!':`You lasted ${mmss(me.t)}`;p=`${me.was?nb?`Beating your old ${clockT(me.was)}. `:`Your best is ${clockT(me.was)}. `:''}${me.left?'You stopped':`${me.by||'The noise'} got you`} in wave ${me.wave}.`;$('duS').replaceChildren(lastCard(me,nb,withWhat(me.kind)))}
  else{const d=tenth(me.t-g.t);win=d>0;t=win?'You win!':d<0?g.name+' wins':'A dead heat';p=win?`You lasted ${gapT(d)} longer than ${g.name}. Send it back and let them suffer.`:d<0?`${gapT(-d)} short. ${d>-20?'So close to glory.':'The mosquitoes send their thanks.'} Go again?`:'The exact same time. Nobody sleeps until this is settled.';$('duS').replaceChildren(lastCard(me,win,win?'Winner':' '),lastCard(g,d<0,d<0?'Winner':' '))}
  $('duT').textContent=t;$('duP').textContent=p;$('duL').hidden=!done;$('duN').value=save.name;$('duGo').textContent=done?'Go again':g?'Take the dare':'Grab the bat';$('duHands').hidden=done||!!g;
  $('duSend').hidden=!done||!share;$('duCopy').hidden=!done;$('duSend').textContent=g?`Dare ${g.name} back`:'Dare a friend';$('duCopy').textContent=share?'Copy link':'Copy dare link';$('duCert').hidden=!done||level()<1;$('duX').textContent=done?'Done':'Not now';
  const first=!done||g&&!win?'duGo':share?'duSend':'duGo';for(const i of['duGo','duSend','duCopy'])$(i).classList.toggle('main',i===first);$('duel').hidden=false;$('duel').scrollTop=0;$(first).focus({preventScroll:true})}
function lastBegin(kind){audio();$('title').hidden=true;$('top').hidden=false;$('duel').hidden=true;$('win').hidden=true;duelOff();vigil.gear=!vigil.ghost||vigil.ghost.gear;setNight(ENDLESS);quick(kind)}
// what to send. Asks for a name first, and gives nothing back until there is one
function lastDare(){save.name=cleanName($('duN').value);if(!save.name){$('duM').textContent='Add your name first, so your friend knows who to blame.';$('duN').focus();return null}store();const me=vigil.mine;me.name=save.name;
  return{text:`I lasted ${clockT(me.t)} against endless mosquitoes, ${withWhat(me.kind)}. Beat me:`,url:gameURL()+'#'+packLast(me)}}
$('lastB').onclick=()=>{vigil.ghost=null;lastShow(false)};$('duHands').onclick=()=>lastBegin('hands');
function lastRow(){const open=level()>=OPENS,b=Math.max(save.lastG.bat,save.lastG.hands);$('lastB').disabled=!open;$('lastT').textContent=!open?`Clear level ${EARN[OPENS-1]+1} to open`:b?`Your best: ${mmss(b)}`:'How long can you last?'}
