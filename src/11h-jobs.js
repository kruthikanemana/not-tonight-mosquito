/* ============================================================
   11h. KILLER FOR HIRE: jobs that never run out.
   Three offers at a time, each a place (11g), a client, a rule and a
   difficulty. Offers come from save.work.n (jobs finished) and
   save.work.salt (times she asked for others), so a reload shows the
   same three. Pay buys gear, which works on jobs only: levels, races
   and dares never see it. Hats are only for looks, so they show everywhere.
   ============================================================ */
const JOB=NIGHTS.length;NIGHTS.push({name:'Killer for hire',bugs:[[0]],par:{bat:60,hands:90},intro:''});
const jobs=()=>night===JOB,perk=k=>jobs()&&!!save.work.own[k],money=n=>'$'+Math.round(n).toLocaleString('en-US');
const work={job:null,tab:'jobs',done:null};
// a small random generator, so the same number always gives the same offers
const seeded=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

/* ---- the rules a client can add. from = first difficulty with it, pay = extra, set = what it changes in the night ---- */
const RULES={
  plain:{from:1,tag:'No special wishes',pay:0,say:'Just get rid of them.'},
  care:{from:1,tag:'Break nothing',pay:35,say:'Break nothing. Not one thing.'},
  hands:{from:1,tag:'Bare hands only',pay:25,say:'No bat allowed. Bare hands.'},
  rush:{from:2,tag:'Against the clock',pay:30,say:'They want it done fast.',set:(N,j)=>N.limit=Math.max(45,20+j.n*10)},
  tiny:{from:2,tag:'All tiny and fast',pay:20,say:'Tiny ones. Fast ones.',set:N=>N.bugs.forEach((b,i)=>{if(i)b[1]='quick'})},
  ice:{from:2,tag:'Freshly waxed floor',pay:25,say:'Somebody waxed the floor. Whoa.',set:N=>N.ice=true},
  tough:{from:4,tag:'Thick-skinned ones',pay:30,say:'Tough ones. Two hits each.',set:N=>N.bugs.forEach((b,i)=>{if(i%2)b[1]='tiger'})},
  dark:{from:4,tag:'Lights out',pay:40,say:'No lights. Follow the buzz.',set:N=>{N.dark=true;N.dodge*=.75}},
  tired:{from:5,tag:'Two bites and out',pay:40,say:'I have not slept in days. Two bites and I am done.',set:N=>N.moons=2},
  queen:{from:5,tag:'The queen is there',pay:50,say:'They say something big lives here.',set:N=>{N.queen=true;N.bugs.length=Math.min(N.bugs.length,6)}}};
// places are dealt like cards: every one comes up before any comes back, and one offer never has the same place twice
function placeDeal(at){const out=[];for(let p=at;out.length<3;p++){const L=placeNames.length,R=seeded((p/L|0)*7177+11),d=placeNames.slice();for(let i=L-1;i;i--){const k=R()*(i+1)|0;[d[i],d[k]]=[d[k],d[i]]}const q=d[p%L];if(!out.includes(q))out.push(q)}return out}
function jobMake(n,salt,i){const R=seeded(n*7919+salt*104729+i*1299721+17),any=a=>a[R()*a.length|0],top=1+Math.floor(n*.6),h=i===0?Math.max(1,Math.ceil(top*.5)):i===1?top:top+2;
  // three different places, and the first job of all is an easy one on the train
  const place=n===0&&salt===0?placeNames[i]:placeDeal((n+salt)*3)[i],ok=Object.keys(RULES).filter(k=>RULES[k].from<=h&&!PLACES[place].skip?.includes(k)),rule=n===0&&i===0?'plain':any(ok),[who,line]=any(PLACES[place].who);
  const count=Math.min(10,4+Math.floor(h*.7)+(R()<.4?1:0)),pay=Math.round((30+14*h+RULES[rule].pay)/5)*5;return{place,rule,who,line,h,n:count,pay,seed:R()*1e9|0}}
const offers=()=>[0,1,2].map(i=>jobMake(save.work.n,save.work.salt,i));
// turn a job into the numbers the hunt reads. Everything creeps up with h and then stops, so a hard job stays possible
function jobNight(j){const R=seeded(j.seed),h=j.h,at=Array.from({length:15},(_,i)=>i);for(let i=14;i;i--){const k=R()*(i+1)|0;[at[i],at[k]]=[at[k],at[i]]}
  const N=NIGHTS[JOB];for(const k in N)delete N[k];Object.assign(N,{name:PLACES[j.place].name,intro:RULES[j.rule].say,pack:Math.min(4,1+(h>>2)),bold:Math.min(.9,.45+.04*h),roam:.3,dodge:Math.min(1.3,.35+.08*h),dive:Math.max(1.3,2.4-.09*h),circle:Math.max(2.3,4.5-.2*h),
    bugs:at.slice(0,j.n).map((s,i)=>{const q=R();return[s,i&&h>=3&&q<.12+.02*h?'quick':i&&h>=5&&q>.86?'tiger':'plain']})});RULES[j.rule].set?.(N,j);
  if(save.work.own.moon)N.moons=(N.moons||SLEEP)+1;if(save.work.own.cell){N.cap=CHARGE+2;N.refill=REFILL*1.25}
  const hits=N.bugs.reduce((a,b)=>a+KINDS[b[1]].hp,0)+(N.queen?4:0),t=18+hits*8;N.par={bat:t,hands:Math.round(t*1.3)}}

/* ---- one job, start to finish ---- */
function takeJob(j){audio();duelOff();work.job=j;work.done=null;jobNight(j);night=JOB;$('title').hidden=$('choice').hidden=$('win').hidden=$('duel').hidden=$('work').hidden=true;$('top').hidden=false;quick(j.rule==='hands'?'hands':'bat')}
function jobStart(){bat.visible=true;if(!jobs())return;hunt.blend=1;hunt.woke=false;hunt.fine={text:'',n:0,each:0};pl.dist=1.9;bat.visible=hunt.kind==='bat';PLACES[work.job.place].begin?.(PLACES[work.job.place])}
const REVIEWS={clean:['Five stars. I cried a little.','Silent, deadly, polite. Will bite back again.','My mother wants to adopt her.'],broke:['Mosquitoes gone. So is my deposit.','Two stars. One for the killing, one for the confidence.','I asked for pest control. I got a small earthquake.'],bitten:['She got bitten more than we did. Brave.','Four stars. She said some words my children now know.','Good work. Slightly itchy.'],ok:['Quick and professional. Slightly scary.','Four stars. She talks to them.','No more buzzing. No more questions.'],lost:['The mosquitoes left a review too. Five stars.','She lay down and gave up. Honestly, same.','We are moving house.']};
function jobEnd(won){const j=work.job,w=save.work,b=hunt.broken||[],N=NIGHTS[JOB],L=[],before=level();let sum=0;const put1=(t,n)=>{L.push([t,n]);sum+=n};
  if(won){const care=j.rule==='care'&&b.length;put1('The job',care?j.pay-RULES.care.pay:j.pay);if(!hunt.bites)put1('No bites',15);if(hunt.t<=N.par[hunt.kind])put1('Fast work',10);if(!b.length)put1('Nothing broken',10);if(hunt.top>=4)put1(`Chain of ${hunt.top}`,5);
    if(hunt.woke)put1('Woke Grandma up',-Math.round(j.pay/2));if(hunt.fine.n)put1(hunt.fine.text+(hunt.fine.n>1?`, ${hunt.fine.n} times`:''),-hunt.fine.n*hunt.fine.each);if(b.length){const c=hunt.cost||0,own=w.own.cover;put1(b.length===1?`Broke ${/^(the|a|an) /.test(b[0])||/^[A-Z]/.test(b[0])?b[0]:'the '+b[0]}`:`Broke ${b.length} things`,-c);if(own)put1('Insurance paid half',Math.round(c/2))}
    if(sum<5){L.push(['They felt sorry for you',5-sum]);sum=5}w.n++;w.cash+=sum;w.earned+=sum;w.salt=0;store()}
  const kind=!won?'lost':b.length>1?'broke':hunt.bites>1?'bitten':!b.length&&!hunt.bites?'clean':'ok',P0=REVIEWS[kind];
  work.done={won,job:j,L,sum,text:P0[Math.random()*P0.length|0],left:alive().length,up:JOBRANK(w.n)!==JOBRANK(w.n-(won?1:0))?JOBRANK(w.n):''};
  hunt.over=true;workOpen()}

/* ---- the shop ---- */
const SHOP={
  shoes:{name:'Running shoes',cost:90,text:'Walk and run a fifth faster.'},
  moon:{name:'Strong coffee',cost:140,text:'One more moon of sleep to lose.'},
  cover:{name:'Insurance',cost:180,text:'Pays half of whatever you break.'},
  boom:{name:'Boomerang slipper',cost:240,text:'Throw it and it flies back to you.'},
  cell:{name:'Bigger battery',cost:300,text:'Two more zaps, and it charges faster.'},
  spray:{name:'Spare can',cost:380,text:'Start every job with bug spray.'},
  pot:{name:'Cooking pot',cost:60,hat:1,text:'A hat. It does nothing. It is a pot.'},
  party:{name:'Party hat',cost:120,hat:1,text:'Every night is somebody\'s party.'},
  duck:{name:'Rubber duck',cost:200,hat:1,text:'Sits on her head. Judges everyone.'},
  horns:{name:'Viking helmet',cost:350,hat:1,text:'They will sing about this.'},
  crown:{name:"The queen's crown",cost:1000,hat:1,text:'She will not be needing it any more.'}};
const hatG=new THREE.Group();H.add(hatG);
const HATS={
  pot:g=>{put(g,lathe([[.118,0],[.122,.004],[.116,.085],[.108,.098],[0,.100]],30),0x9aa3a8);put(g,lathe([[.112,.004],[.122,-.002],[.126,.004],[.120,.010]],30),0xc3cacd);put(g,tube([[.115,.07,0],[.19,.082,0],[.27,.078,0]],()=>[.011,.008],10,10),0x23292e);put(g,ball(.012,.006,.012,8),0x23292e,[-.123,.07,0])},
  party:g=>{put(g,lathe([[.072,0],[.0,.19]],26),0xff7a59);for(let i=0;i<14;i++){const t=(i*.37)%1*.8,a=i*2.4,r=.072*(1-t)+.002;put(g,ball(.010,.010,.010,8),[0xffd257,0x8fd3ff,0xffffff][i%3],[r*Math.sin(a),.19*t,r*Math.cos(a)])}for(let i=0;i<9;i++){const a=i/9*TAU;put(g,ball(.016,.016,.016,8),0xffffff,[.018*Math.sin(a),.19+.010*Math.cos(i*2),.018*Math.cos(a)])}},
  duck:g=>{const Yl=0xffd23d;put(g,ball(.062,.044,.076,20),Yl,[0,.030,-.010]);put(g,ball(.038,.038,.038,18),Yl,[0,.092,.030]);put(g,ball(.020,.008,.022,12),0xff8a2e,[0,.086,.070]);put(g,ball(.022,.018,.030,12),Yl,[0,.052,-.080],[.7,0,0]);for(const s of[-1,1]){put(g,ball(.014,.022,.040,12),0xf2bd1f,[s*.056,.036,-.012]);put(g,ball(.0065),0x1d1612,[s*.020,.102,.060])}},
  horns:g=>{put(g,lathe([[.118,0],[.116,.045],[.085,.098],[.03,.122],[0,.125]],30),0x8f979c);put(g,lathe([[.116,.0],[.125,.006],[.124,.026],[.114,.030]],30),0xd8a441);put(g,rbox(.022,.13,.012,.005),0xd8a441,[0,.065,.103],[-.55,0,0]);for(const s of[-1,1]){put(g,tube([[s*.105,.045,0],[s*.175,.06,0],[s*.205,.12,.005],[s*.195,.185,.012]],t=>[.026*(1-t)+.003,.026*(1-t)+.003],16,12),0xf4ead2);put(g,ball(.030,.030,.030,14),0xd8a441,[s*.108,.045,0])}for(let i=0;i<10;i++){const a=i/10*TAU;put(g,ball(.007),0xfff0c0,[.126*Math.sin(a),.016,.126*Math.cos(a)])}},
  crown:g=>{put(g,grid(60,3,(u,v)=>{const a=u*TAU,r=.082+.014*v;return[r*Math.sin(a),v*(.045+.045*Math.abs(Math.cos(a*3))),r*Math.cos(a)]}),0xffcf4a);put(g,lathe([[.080,-.004],[.088,-.002],[.089,.016],[.082,.018]],30),0xe0a92e);for(let i=0;i<6;i++){const a=i/6*TAU;put(g,ball(.011),0xffffff,[.097*Math.sin(a),.094,.097*Math.cos(a)]);put(g,ball(.009,.011,.005,10),[0xe2435a,0x3f8fe0,0x3fae6a][i%3],[.090*Math.sin(a+.52),.020,.090*Math.cos(a+.52)],[0,a+.52,0])}}};
const hatY={pot:-.055,party:-.005,duck:.0,horns:-.06,crown:-.035};
function wearHat(){for(const c of[...hatG.children]){hatG.remove(c);c.geometry.dispose()}const k=save.work.hat;if(!HATS[k]||!save.work.own[k])return;const g=new THREE.Group();HATS[k](g);const m=merged(g.children.slice(),g,propMat);m.castShadow=true;m.position.y=hatY[k];hatG.add(m)}
hatG.position.set(0,1.655,-.012);hatG.rotation.x=.02;wearHat();
function buy(k){const w=save.work,s=SHOP[k];if(w.own[k]){if(!s.hat)return;w.hat=w.hat===k?'':k}else{if(w.cash<s.cost)return;w.cash-=s.cost;w.own[k]=1;if(s.hat)w.hat=k;tone(880,.10,.12);tone(1320,.22,.12,'triangle',.09)}store();wearHat();workShow();[...$('wkShop').children].find(b=>b.dataset.k===k)?.focus({preventScroll:true})}

/* ---- the office: offers, the last receipt and the shop in one panel ---- */
const JOBRANKS=[[0,'Nobody has heard of you'],[1,'One happy client'],[3,'Known on your street'],[6,'Known all over town'],[10,'They ask for you by name'],[16,'Mosquitoes whisper your name'],[25,'A legend with a bat'],[40,'There are songs about you'],[60,'Mosquitoes have moved abroad'],[100,'Nothing buzzes any more']];
const JOBRANK=n=>JOBRANKS.filter(r=>r[0]<=n).at(-1)[1];
const el=(tag,t,cls)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;if(cls)e.className=cls;return e};
function workOpen(){work.tab='jobs';for(const i of['pads','keys','climb','use','hud','win','choice','duel','title'])$(i).hidden=true;$('top').hidden=false;workShow();$('work').hidden=false;$('work').scrollTop=0;$('wkJobs').children[0].focus({preventScroll:true})}
function workShow(){const w=save.work,d=work.done,shop=work.tab==='shop';
  $('wkT').textContent=shop?'The shop':d?d.won?'Paid':'No pay this time':'Killer for hire';$('wkS').textContent=`${money(w.cash)} saved. ${w.n} job${w.n===1?'':'s'} done. ${JOBRANK(w.n)}.`;
  $('wkR').hidden=shop||!d;if(d&&!shop){const r=[el('p',`“${d.text}” ${d.job.who}`)];for(const[t,n]of d.L){const q=el('div');q.append(el('span',t),el('b',(n<0?'-':'')+money(Math.abs(n))));r.push(q)}
    if(d.won){const q=el('div',undefined,'sum');q.append(el('span','You earned'),el('b',money(d.sum)));r.push(q);if(d.up)r.push(el('p',`New reputation: ${d.up}.`))}else r.push(el('p',`${d.left} still buzzing. The same jobs are waiting if you want another go.`));$('wkR').replaceChildren(...r)}
  $('wkJobs').hidden=shop;$('wkShop').hidden=!shop;$('wkB').hidden=shop;$('wkA').textContent=shop?'Back to the jobs':'Shop';
  if(shop)$('wkShop').replaceChildren(...Object.entries(SHOP).map(([k,s])=>{const own=!!w.own[k],on=own&&(!s.hat||w.hat===k),b=el('button',undefined,on?'on':'');b.dataset.k=k;b.append(el('b',s.name),el('i',own?s.hat?on?'Wearing it':'Put it on':'Yours':money(s.cost)),el('span',!own&&w.cash<s.cost?`${s.text} ${money(s.cost-w.cash)} to go.`:s.text));b.disabled=own?!s.hat:w.cash<s.cost;b.onclick=()=>buy(k);return b}));
  else $('wkJobs').replaceChildren(...offers().map((j,i)=>{const p=PLACES[j.place],b=el('button'),h=el('div',undefined,'hd'),c=el('div',undefined,'bd'),t=el('div',undefined,'tags');h.style.background=p.col;h.append(el('span',p.name),el('span',money(j.pay)));t.append(el('span',`${j.n} mosquitoes`),el('span',RULES[j.rule].tag),el('span',p.quirk));if(i===2)t.append(el('span','Hard','hot'));else if(!i)t.append(el('span','Easy'));c.append(el('span',`“${j.line}”`),el('em',j.who),t);b.append(h,c);b.onclick=()=>takeJob(j);return b}))}
$('wkA').onclick=()=>{work.tab=work.tab==='shop'?'jobs':'shop';workShow();$('work').scrollTop=0;$('wkA').focus({preventScroll:true})};
$('wkB').onclick=()=>{save.work.salt++;store();work.done=null;workShow();$('work').scrollTop=0};
$('wkX').onclick=()=>{$('work').hidden=true;work.done=null;$('quick').onclick()};
$('workB').onclick=()=>{audio();work.done=null;workOpen()};
function workRow(){const w=save.work,open=save.open>0||w.n>0;$('workB').disabled=!open;$('workT').textContent=!open?'Clear level 1 to open':w.n?`${money(w.cash)} saved. ${JOBRANK(w.n)}.`:'Strange places, strange clients, real money. It never ends.'}
