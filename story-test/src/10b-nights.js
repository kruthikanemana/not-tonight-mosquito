
/* ============================================================
   10b. THE TEN LEVELS: what each one holds, saving, stars,
   sleep, bat charge, chains, the power cut
   ============================================================ */
// Every level adds one new thing. Levels 3, 7 and 10 each earn a rank.
// bugs: [resting place in SPOTS, kind], ten at most. The first one starts in her face.
// roam = chance a flying one changes room, dodge = multiplier on TUNE, dive = seconds of warning before a bite, par = seconds for the time star,
// pack = how many may circle her at once, bold = chance a flying one goes for her, quiet = has the choice after three kills,
// circle = seconds it circles before it dives (4.6), which also makes resting ones wake sooner, cut = mosquitoes left when the power fails, moons / cap / refill = sleep, bat charges and charges per second when not the usual, twist = what is new
const NIGHTS=[
  {name:'First bite',    bugs:[[0],[4],[2]],pack:1,bold:.45,roam:0,dodge:.3,dive:2.5,par:{bat:40,hands:60},twist:'Three mosquitoes, one room',intro:'Three of them. How hard can it be?'},
  {name:'Midnight snack',bugs:[[0],[2],[8],[4],[10]],pack:1,bold:.5,roam:.1,dodge:.4,dive:2.3,par:{bat:60,hands:90},quiet:true,twist:'They found the kitchen',intro:'Now they are in the kitchen too.'},
  {name:'Full house',    bugs:[[0],[2],[8],[13],[4],[15]],pack:1,bold:.5,roam:.15,dodge:.5,dive:2.2,par:{bat:75,hands:110},twist:'All three rooms',intro:'Six of them, in every room.'},
  {name:'Small and fast',bugs:[[0],[4],[2,'quick'],[8],[12,'quick'],[14,'quick']],pack:2,bold:0.6,roam:0.2,dodge:0.8,dive:1.9,circle:4,par:{bat:90,hands:130},twist:'Tiny ones that dart about',intro:'The small ones are fast.'},
  {name:'Low battery',   bugs:[[0],[4],[2],[7],[8],[12],[14,'quick']],pack:2,bold:0.65,roam:0.22,dodge:0.9,dive:1.8,circle:3.6,par:{bat:110,hands:140},cap:2,refill:.5,quiet:true,twist:'The bat holds only two hits',intro:'I forgot to charge the bat. Two hits, then wait.'},
  {name:'Thick skin',    bugs:[[0],[4,'tiger'],[2],[8,'tiger'],[7],[12,'tiger'],[14]],pack:3,bold:0.7,roam:0.25,dodge:1,dive:1.7,circle:3.2,par:{bat:120,hands:170},twist:'Grey ones take two hits',intro:'The grey ones need two hits.'},
  {name:'Power cut',     bugs:[[0],[4],[2,'quick'],[7],[8],[12],[14,'quick']],pack:3,bold:0.75,roam:0.28,dodge:1.1,dive:1.55,circle:2.8,par:{bat:130,hands:180},cut:4,moons:4,twist:'The lights will not last',intro:'Storm outside. The lights look unsure.'},
  {name:'The queen',     bugs:[[0],[4],[2,'quick'],[8],[10],[12]],pack:3,bold:0.8,roam:0.3,dodge:1.2,dive:1.45,circle:2.4,par:{bat:160,hands:230},queen:true,quiet:true,moons:4,twist:'Someone bigger is coming',intro:'Something big is out there.'},
  {name:'The swarm',     bugs:[[0],[1],[2,'quick'],[4],[6],[8,'tiger'],[10,'quick'],[12],[13,'tiger'],[15,'quick']],pack:3,bold:.85,roam:0.35,dodge:1.2,dive:1.35,circle:2.5,par:{bat:150,hands:220},moons:3,twist:'Ten at once, and she is tired',intro:'Ten. And I am so tired.'},
  // the exam: lights out, one bite fails. exam = seconds allowed
  {name:'Lights out',    bugs:[[0],[1],[2],[3],[5],[6],[8],[10],[13],[15]],pack:2,bold:.6,roam:.5,dodge:.6,dive:1.9,par:{bat:45,hands:50},exam:60,twist:'The exam: ten in the dark, 60 seconds, no bites',intro:'Ten mosquitoes. 60 seconds. No bites.'},
  // the three nights of a race against a friend. Dare links count these kills, so changing the bugs here breaks old links
  {name:'Friday',  bugs:[[0],[2],[8],[13],[4]],pack:1,bold:.5,roam:.15,dodge:.5,dive:2.2,par:{bat:75,hands:110},quiet:true,intro:'Five of them. Easy.'},
  {name:'Saturday',bugs:[[0],[4],[2,'quick'],[7],[8],[12],[14,'quick']],pack:2,bold:.5,roam:.28,dodge:.9,dive:1.8,par:{bat:110,hands:160},quiet:true,intro:'The small ones are fast.'},
  {name:'Sunday',  bugs:[[0],[4],[2,'quick'],[8],[10],[12],[14,'quick']],pack:2,bold:.6,roam:.35,dodge:1.2,dive:1.5,par:{bat:170,hands:240},cut:2,queen:true,intro:'Storm outside. The lights look unsure.'}];
const LAST=9,RACE=10,OPENS=2,ladder=()=>night<=LAST; // the exam, the first race night, and the rank that opens Endless night (11c-endless.js)
// size, speed, dodge multiplier, hits to kill, sleep lost per bite, buzz pitch
const KINDS={plain:{size:1.7,sp:1,dodge:1,hp:1,bite:1,hz:1},quick:{size:1.3,sp:1.45,dodge:1.5,hp:1,bite:1,hz:1.35},tiger:{size:2,sp:.95,dodge:.8,hp:2,bite:1,hz:.82},queen:{size:3.2,sp:1.15,dodge:.7,hp:3,bite:2,hz:.62}};
const SLEEP=5,CHARGE=5,REFILL=.9,CHAIN=12,QUIET=3; // moons, bat charges, charges per second, seconds to keep a chain alive, kills before the quiet moment

/* ---- saving ---- */
const SAVE='mosq-story-levels',none=()=>Array(LAST+1).fill(0),save={open:0,stars:{bat:none(),hands:none()},best:{bat:none(),hands:none()},paths:{bed:false,game:false},stats:{kills:0,bites:0,slaps:0,perfect:0,crashes:0,queens:0,broken:0,grudges:0},grudge:'',settled:'',last:{bat:0,hands:0},lastG:{bat:0,hands:0},work:{n:0,cash:0,earned:0,own:{},hat:'',salt:0},level:0,name:'',no:'',when:{},dare:'',beat:null};
const old=s=>{const o={bat:none(),hands:none()};for(const w of['bat','hands']){const q=s.stars?.[w]||[];[0,0,0,1,1,2,2,2].forEach((n,i)=>o[w][i]=+q[n]||0)}if(s.exam)o.bat[8]=o.bat[9]=3;let n=0;while(n<LAST&&(o.bat[n]||o.hands[n]))n++;return{...s,open:n,stars:o,best:null}}; // a save from when there were three nights
try{let s=JSON.parse(localStorage.getItem(SAVE)||'null');if(!s){s=JSON.parse(localStorage.getItem('mosq-nights-1')||'null');if(s)s=old(s)}if(s){save.open=cl(s.open|0,0,LAST);for(const k of['stars','best'])for(const w of['bat','hands'])for(let i=0;i<=LAST;i++)save[k][w][i]=+s[k]?.[w]?.[i]||0;for(const k in save.paths)save.paths[k]=!!s.paths?.[k];for(const k in save.stats)save.stats[k]=+s.stats?.[k]||0;for(const k in save.last){save.last[k]=+s.last?.[k]||0;save.lastG[k]=+s.lastG?.[k]||0}if(s.work){const w=s.work;for(const k of['n','cash','earned','salt'])save.work[k]=Math.max(0,w[k]|0);save.work.hat=String(w.hat||'');for(const k in w.own||{})if(w.own[k])save.work.own[k]=1}save.level=+s.level||0;save.name=String(s.name||'').slice(0,24);save.no=String(s.no||'');save.grudge=String(s.grudge||'').slice(0,24);save.settled=String(s.settled||'').slice(0,24);save.when=s.when||{};save.dare=String(s.dare||'');if(s.beat&&s.beat.by>0)save.beat={name:String(s.beat.name||'').slice(0,24),by:+s.beat.by}}}catch(e){}
const store=()=>{try{localStorage.setItem(SAVE,JSON.stringify(save))}catch(e){}};
let night=save.open;
const setNight=n=>{night=cl(n|0,0,NIGHTS.length-1);nightRow()},RANKS={2:'Trainee',6:'Certified',9:'Master'};
function nightRow(){workRow();if(!ladder())return;$('nights').replaceChildren(...NIGHTS.slice(0,LAST+1).map((n,i)=>{const b=document.createElement('button'),s=Math.max(save.stars.bat[i],save.stars.hands[i]),shut=i>save.open;b.disabled=shut;b.setAttribute('aria-pressed',i===night);b.className=RANKS[i]?'rank':'';b.setAttribute('aria-label',`Level ${i+1}, ${n.name}, ${shut?'locked':s?s+' of 3 stars':'not cleared yet'}${RANKS[i]?', earns '+RANKS[i]:''}`);
  const t=document.createElement('b'),u=document.createElement('span');t.textContent=i+1;for(let k=0;k<3;k++){const p=document.createElement('i');if(k<s)p.className='on';u.append(p)}if(shut)u.className='shut';b.append(t,u);b.onclick=()=>setNight(i);return b}));
  $('lvN').textContent=`Level ${night+1}: ${NIGHTS[night].name}`;$('lvT').textContent=NIGHTS[night].twist+(RANKS[night]?`. Clear it to be ${night===6?'':'a '}${RANKS[night]}`:'')}

/* ---- words and sounds ---- */
const hint=(t,ms=1300)=>{say(t);clearTimeout(say.h);say.h=setTimeout(()=>say(''),ms)};
function tone(f,d,v,type='triangle',at=0,f2=f){if(!AC||ff>1)return;const n=AC.currentTime+at,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f2,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+.012);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(master);o.start(n);o.stop(n+d+.02)}
const NOTE=[392,494,587,784,988];
const sChain=n=>tone(NOTE[Math.min(n,5)-1],.28,.16),sBite=()=>{tone(320,.30,.22,'sawtooth',0,120);noise(.06,2200,.5)},sDud=()=>{tone(130,.10,.16,'square');noise(.05,500,.8)},
  sWin=()=>[392,494,587,784].forEach((f,i)=>tone(f,.5,.14,'triangle',i*.13)),sLose=()=>[392,330,262,196].forEach((f,i)=>tone(f,.6,.14,'triangle',i*.22)),sCut=()=>{noise(.5,90,1.6,'lowpass');tone(110,.7,.2,'sawtooth',0,30)};

/* ---- sleep, charge, chain ---- */
const pips=(id,n,max,full=n)=>{const e=$(id);while(e.children.length<max)e.append(document.createElement('i'));[...e.children].forEach((c,i)=>{c.classList.toggle('on',i<full);c.hidden=i>=max});e.setAttribute('aria-label',`${full} of ${max}`)};
function vitals(){pips('sleep',hunt.sleep,Math.max(SLEEP,hunt.sleep));const b=hunt.kind==='bat',CHARGE=hunt.cap;$('chargeRow').hidden=!b;if(b){const f=Math.floor(hunt.charge+.001);pips('charge',f,CHARGE);const c=f?0x35ff6a:0xff2b1c;batLed.color.set(c);ledHalo.material.color.set(c)}
  $('chain').hidden=hunt.chain<2||hunt.over;if(hunt.chain>0)$('chainN').textContent='Chain of '+hunt.chain}
function chainUp(perfect){hunt.chain+=perfect?2:1;hunt.chainT=CHAIN;hunt.top=Math.max(hunt.top,hunt.chain);sChain(hunt.chain);
  if(perfect)count('perfect');if(hunt.chain>=3&&hunt.sleep<SLEEP&&!hunt.healed&&!NIGHTS[night].exam){hunt.sleep++;hunt.healed=true;vitals();return'Chain of three. One moon back.'}vitals();return perfect?'Perfect! Right before the bite.':['','','Double!','Triple!','Four in a row!','Unstoppable!'][Math.min(hunt.chain,5)]}
/* ---- the arrow: which way to the nearest mosquito, when it is off to the side or in another room ---- */
function wayTo(){if(chap.on){$('way').hidden=true;return}const here=roomAt(pl.x,pl.z),e=$('way');let m=null,md=99;for(const b of alive()){const d=Math.hypot(b.p.x-pl.x,b.p.z-pl.z)+(sameRoom(b)?0:9);if(d<md){md=d;m=b}}
  if(!m||hunt.over){e.hidden=true;return}const far=!sameRoom(m),q=far?PASS[here][m.room][Math.hypot(PASS[here][m.room][0][0]-pl.x,PASS[here][m.room][0][1]-pl.z)<.5?1:0]:[m.p.x,m.p.z],a=wrap(Math.atan2(q[0]-pl.x,q[1]-pl.z)-pl.cy);
  if(!far&&(Math.abs(a)<.42||md<.7)){e.hidden=true;return}e.hidden=false;const s=-Math.sin(a),c=Math.cos(a),R=Math.min(innerWidth*.36,300);e.style.transform=`translate(-50%,-50%) translate(${s*R}px,${-c*R*.55}px)`;$('wayA').style.transform=`rotate(${-a}rad)`;$('wayT').textContent=far?m.room:''}
function bitten(b){b.bit=true;hunt.biter=b;const n=KINDS[b.kind].bite;hunt.bites++;count('bites');hunt.sleep=Math.max(0,hunt.sleep-n);hunt.chain=0;hunt.healed=false;flinch.v+=3.4;hunt.shake=.03;sBite();tween(.4,q=>face.shut=Math.sin(Math.PI*q),q=>q);
  const e=$('ouch');e.classList.remove('go');void e.offsetWidth;e.classList.add('go');vitals();hud();if(hunt.sleep<=0)lose();else hint(biteLine(b,duel.on?`${BITE} seconds added.`:hunt.sleep===1?'One more and I give up.':n>1?'That cost two moons of sleep.':'That cost a moon of sleep.'),1700)}
function meters(dt){if(hunt.over)return;duelTick(dt);lastTick(dt);if(hunt.over)return;{const X=NIGHTS[night].exam||NIGHTS[night].limit;if(X&&hunt.t>=X){lose();return}}const f=Math.floor(hunt.charge+.001);if(hunt.hold>0)hunt.hold-=dt;else hunt.charge=Math.min(hunt.cap,hunt.charge+hunt.refill*dt);if(Math.floor(hunt.charge+.001)!==f)vitals();
  if(hunt.chain>0){hunt.chainT-=dt;$('chainBar').style.transform=`scaleX(${cl(hunt.chainT/CHAIN)})`;if(hunt.chainT<=0){hunt.chain=0;hunt.healed=false;vitals()}}
  if(hunt.cutAt&&alive().length<=hunt.cutAt){hunt.cutAt=0;hunt.cutT=18;hunt.darkTo=1;sCut();tvOff();hint('Power cut. Listen for them.',2600)}
  if(hunt.cutT>0){hunt.cutT-=dt;if(hunt.cutT<=0){hunt.darkTo=0;sClick();drawTV(0);hint('And we are back.')}}}

/* ---- the power cut: every lamp fades together, a zap lights the room for a moment ---- */
function tvOff(){tvG.fillStyle='#020304';tvG.fillRect(0,0,640,360);tvT.needsUpdate=true}
const ambBase=amb.color.clone(),ambNight=new THREE.Color(0x7fa4ff);
function nightLight(dt){hunt.dark+=(hunt.darkTo-hunt.dark)*(1-Math.exp(-dt*9));hunt.lit*=Math.exp(-dt*7);const d=hunt.dark,wob=!calm&&d>.03&&d<.97?(Math.sin(T*61)>0?1:.35):1,on=(1-d)*wob;
  lamp.on=on;kitP.intensity=LIT.k*on;bedP.intensity=LIT.b*on;tvL.intensity*=on;lampL.intensity=LIT.ride*Math.max(on,.05);
  amb.color.copy(ambBase).lerp(ambNight,d);amb.intensity=mix(LIT.amb,Math.min(.85,LIT.amb),d)+hunt.lit*2.6}

/* ---- end of a night ---- */
const starRow=(got,words)=>$('stars').replaceChildren(...words.map((w,i)=>{const d=document.createElement('div'),s=document.createElement('i'),t=document.createElement('span');s.className=got[i]?'on':'';t.textContent=w;d.setAttribute('aria-label',`${w}: ${got[i]?'earned':'missed'}`);d.append(s,t);return d}));
function panel(title,text,won){$('endT').textContent=title;$('score').textContent=text;$('stars').hidden=!won;licence();const end=ladder()?LAST:RACE+2,more=night<end,after=won&&night===LAST;$('next').hidden=!won||!(more||after);if(after)$('next').textContent='Endless night';if(more)$('next').textContent=ladder()?`Level ${night+2}: ${NIGHTS[night+1].name}`:'Go to '+NIGHTS[night+1].name;$('soon').textContent=after?'Now, how long can you last?':won&&more&&ladder()?(night===EARN[OPENS-1]?'Endless night is open. ':'')+'Next: '+NIGHTS[night+1].twist.toLowerCase()+'.':'';$('again').textContent=won?'Play again':'Try again';$('win').classList.toggle('won',won&&more);
  $('bill').textContent=duel.on?'':bill();$('swap').textContent=hunt.kind==='bat'?'Try bare hands':'Try the bat';duelPanel(won);$('win').hidden=false;$('pads').hidden=$('keys').hidden=$('climb').hidden=true;$($('win').classList.contains('fresh')?'certB':won&&more?'next':'again').focus({preventScroll:true})}
function win(){const run0=run;hunt.over=true;$('chain').hidden=true;hunt.darkTo=0;hunt.cutT=0;hunt.slow=1.1;drawTV(0);to(face,'frown',0,.6);sWin();
  const N=NIGHTS[night],w=hunt.kind,got=[true,hunt.bites<=(N.exam?0:1),hunt.t<=N.par[w]],n=got.filter(Boolean).length,best=ladder()?save.best[w][night]:0;
  if(ladder()){save.stars[w][night]=Math.max(save.stars[w][night],n);if(!best||hunt.t<best)save.best[w][night]=hunt.t;save.open=Math.max(save.open,Math.min(LAST,night+1))}store();nightRow();duelBank();duel.from=duel.marks.length;
  starRow(got,['Cleared',N.exam?'No bites':'1 bite or fewer','Under '+mmss(N.par[w])]);
  const text=`Cleared in ${mmss(hunt.t)}, ${hunt.swings} swing${hunt.swings===1?'':'s'}, ${hunt.bites} bite${hunt.bites===1?'':'s'}.`+(best?hunt.t<best?` New best, beating ${mmss(best)}.`:` Your best is ${mmss(best)}.`:'');
  hunt.end=hunt.path==='game'?' You went back to the game. What happens if she goes to bed?':hunt.path==='bed'?' You went to bed. What happens if she keeps playing?':'';
  say(N.exam?'Every. Single. One.':'Silence. Finally.');clearTimeout(say.h);wait(.5).then(()=>{if(run===run0){inp.ay=.9;pl.aimT=2.2}});wait(2.2).then(()=>{if(run!==run0)return;say('');if(jobs()){jobEnd(true);return}if(duel.on&&night===RACE+2){duelEnd();return}panel(duel.on?N.name+' done':N.exam?'You passed':`Level ${night+1} cleared`,text+hunt.end,true)})}
function lose(){const run0=run;duelBank();hunt.over=true;hunt.lost=true;hunt.cutT=0;sLose();to(face,'frown',1,.5);inp.ay=-.55;pl.aimT=9;const n=alive().length,by=hunt.sleep<=0&&hunt.biter&&hunt.biter.st!=='dead'?hunt.biter:null;if(by&&by.kind!=='queen'&&!duel.on){save.grudge=by.name;store()}clearTimeout(say.h);say('');const over=wait(.35).then(()=>replay(by)).then(()=>{if(run===run0){inp.ay=-.55;pl.aimT=9}});over.then(()=>wait(.3)).then(()=>{if(run===run0){say('Fine. You win.');hunt.darkTo=.85;tvOff()}});
  over.then(()=>wait(2.1)).then(()=>{if(run!==run0)return;say('');if(endless()){lastEnd();return}if(jobs()){jobEnd(false);return}NIGHTS[night].exam?panel(hunt.bites?'One bite. Failed':'Time is up',`${10-n} of 10 down. Even masters fail the first time.`,false):panel('They win tonight',`${by?by.name+' got the last bite, with ':''}${n} still buzzing after ${mmss(hunt.t)}. Hit one just as its ring closes and it cannot bite.`,false)})}
