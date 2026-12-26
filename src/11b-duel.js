
/* ============================================================
   11b. RACE A FRIEND: get certified in one run, against a friend's run.
   There is no server. The dare link carries the friend's name, bites
   and the moment of each kill, so their run plays along beside yours.
   ============================================================ */
const PLAY='https://not-tonight-mosquito.vercel.app/';             // where the game lives, for links made inside another page
const BITE=5,KILLS=22;         // seconds a bite costs, kills in a full run (6 + 8 + 8)
const duel={on:false,base:0,marks:[],from:0,picks:{},bites:0,banked:false,lead:0,mine:null};
let ghost=null;                // {name,bites,marks}
const tenth=s=>Math.round(s*10)/10,clockT=s=>{const n=Math.round(s*10);return mmss(n/10)+'.'+n%10},endOf=r=>r.marks[r.marks.length-1];
const duelClock=()=>duel.base+(duel.banked?0:hunt.t+BITE*hunt.bites);
// drops control and direction marks, and half an emoji if the cut lands inside one. Joiners stay: Hindi and Persian names need them
const cleanName=s=>String(s||'').trim().slice(0,24).replace(/[\p{Cc}\p{Cs}\u200b\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/gu,'').trim();

/* ---- the link: #race-<name in hex>-<bites>-<gaps between kills, in tenths> ---- */
const nameHex=s=>[...new TextEncoder().encode(s)].map(b=>b.toString(16).padStart(2,'0')).join(''),hexName=h=>cleanName(new TextDecoder().decode(new Uint8Array(h.match(/../g).map(x=>parseInt(x,16)))));
function packRun(r){let was=0;
  return`race-${nameHex(r.name)}-${Math.min(r.bites,999).toString(36)}-`+r.marks.map(m=>{const n=Math.round(m*10),d=cl(n-was,0,46655);was=n;return d.toString(36).padStart(3,'0')}).join('')}
function readRun(h){const m=/^#?race-((?:[0-9a-f]{2}){1,72})-([0-9a-z]{1,3})-((?:[0-9a-z]{3})+)$/.exec(h||'');if(!m||m[3].length!==KILLS*3)return null;let t=0;
  const name=hexName(m[1]),marks=m[3].match(/.../g).map(x=>(t+=parseInt(x,36))/10);return name&&t>50?{name,bites:parseInt(m[2],36),marks}:null}
const gameURL=()=>framed||!/^http/.test(location.protocol)?PLAY||location.href.split('#')[0]:location.origin+location.pathname,dareLink=()=>gameURL()+'#'+save.dare;

/* ---- during the run ---- */
function duelStart(){if(!duel.on)return;duel.marks.length=duel.from;duel.banked=false;duel.picks[night]='';duel.lead=0;if(night===RACE+2)hunt.rested=true;duelHud()}
function duelBank(){if(!duel.on||duel.banked)return;duel.base=duelClock();duel.bites+=hunt.bites;duel.banked=true;duelHud()}
function duelKill(){if(!duel.on)return;duel.marks.push(tenth(duelClock()));duelHud()}
// one night each for the game and the bed, so everybody runs the same course
function duelFork(){const shut=duel.on&&night===RACE+1?duel.picks[RACE]:'';$('fGame').disabled=shut==='game';$('fBed').disabled=shut==='bed';$(shut==='game'?'fBed':'fGame').focus({preventScroll:true})}
function duelHud(){$('duo').hidden=!duel.on;if(!duel.on)return;const c=duelClock(),n=duel.marks.length;$('duC').textContent='Race '+mmss(c);$('duA').style.transform=`scaleX(${n/KILLS})`;$('duAn').textContent=n;$('duR').hidden=!ghost;if(!ghost)return;
  const g=ghost.marks.filter(m=>m<=c).length,lead=Math.sign(n-g);$('duG').textContent=ghost.name;$('duB').style.transform=`scaleX(${g/KILLS})`;$('duBn').textContent=g;const k=n?tenth(c-ghost.marks[n-1]):0;$('duD').textContent=!n?'':Math.abs(k)<.5?'Level':`${Math.round(Math.abs(k))}s ${k<0?'ahead':'behind'}`;
  if(lead&&lead!==duel.lead){if(duel.lead||lead<0)hint(lead>0?`You passed ${ghost.name}!`:`${ghost.name} is ahead!`,1300);if(lead>0&&duel.lead)tone(784,.2,.12);duel.lead=lead}}
let duelT=0;function duelTick(dt){if(duel.on&&(duelT+=dt)>.2){duelT=0;duelHud()}}
// the end-of-night panel, trimmed for a race
function duelPanel(won){$('swap').hidden=duel.on;$('pick').textContent=duel.on?'Quit race':'Pick a level';if(!duel.on){$('again').hidden=false;return}$('again').hidden=won;$('certB').hidden=true;$('win').classList.remove('fresh');$('stars').hidden=true;$('soon').textContent='';
  $('score').textContent=(won?'':'The clock keeps your time. ')+`Race time ${clockT(duelClock())}, ${duel.bites} bite${duel.bites===1?'':'s'}.`+duelGap()}
function duelGap(){const n=duel.marks.length;if(!ghost||!n)return'';const d=tenth(duelClock()-ghost.marks[n-1]);return d<0?` ${-d} seconds ahead of ${ghost.name}.`:d>0?` ${d} seconds behind ${ghost.name}.`:` Level with ${ghost.name}.`}
function duelOff(){if(!duel.on)return;duel.on=false;setNight(save.open);duelHud();$('swap').hidden=$('again').hidden=false;$('fGame').disabled=$('fBed').disabled=false}
function duelBegin(){save.name=cleanName($('duN').value);if(!save.name){$('duM').textContent='Add your name first, so your friend knows who to blame.';$('duN').focus();return}store();audio();$('title').hidden=true;$('top').hidden=false;$('duel').hidden=true;Object.assign(duel,{on:true,base:0,marks:[],from:0,picks:{},bites:0,banked:false,lead:0,mine:null});setNight(RACE);quick('bat')}
function duelEnd(){const me=duel.mine={name:save.name,bites:duel.bites,marks:duel.marks.slice()};save.dare=packRun(me);
  if(ghost){const d=tenth(endOf(ghost)-endOf(me));if(d>0){save.beat={name:ghost.name,by:d};sWin()}}store();$('pads').hidden=$('keys').hidden=$('climb').hidden=true;duelShow(true)}

/* ---- the panel, before and after ---- */
function card(r,win){const d=document.createElement('div');d.className=win?'on':'';for(const[tag,t]of[['span',win?'Winner':' '],['b',r.name],['strong',clockT(endOf(r))],['span',r.bites+(r.bites===1?' bite':' bites')]]){const e=document.createElement(tag);e.textContent=t;d.append(e)}return d}
function duelShow(done){$('laBill').textContent='';vigil.panel=false;$('laRules').hidden=$('duHands').hidden=true;const me=duel.mine,g=ghost,last=readRun(save.dare),share=!framed&&touch&&!!navigator.share;let t,p,win=false;$('duM').textContent='';
  if(!done){t=g?g.name+' dares you':'Race a friend';p=g?`Three nights in ${clockT(endOf(g))} with ${g.bites} bite${g.bites===1?'':'s'}. Be faster and you win.`:'Clear three nights as fast as you can. Then dare a friend to beat your time.';$('duS').replaceChildren()}
  else if(!g){t='All three nights!';p='That is the time to beat. Now dare someone.';$('duS').replaceChildren(card(me,false))}
  else{const d=tenth(endOf(g)-endOf(me));win=d>0;t=win?'You win!':d<0?g.name+' wins':'A dead heat';p=win?`${d} seconds faster than ${g.name}. Send it back and let them suffer.`:d<0?`You are ${-d} seconds behind. ${d>-20?'So close to glory.':'The mosquitoes send their thanks.'} Go again?`:'The exact same time. Nobody sleeps until this is settled.';$('duS').replaceChildren(card(me,win),card(g,d<0))}
  $('duT').textContent=t;$('duP').textContent=p;$('duRules').hidden=done;$('duL').hidden=done;$('duN').value=save.name;$('duGo').textContent=done?'Race again':g?'Take the dare':'Start the race';
  const can=!!last;$('duSend').hidden=!can||!share;$('duCopy').hidden=!can;$('duSend').textContent=!done?'Send my last dare':g?`Dare ${g.name} back`:'Dare a friend';$('duCopy').textContent=share?'Copy link':done?'Copy dare link':'Copy my last dare';$('duCert').hidden=!done||level()<1;$('duX').textContent=done?'Done':'Not now';
  const first=!done||(g&&!win)?'duGo':share?'duSend':'duCopy';for(const i of['duGo','duSend','duCopy'])$(i).classList.toggle('main',i===first);$('duel').hidden=false;$('duel').scrollTop=0;if(done||!touch)$(!done&&!save.name?'duN':first).focus({preventScroll:true})}
const dareText=()=>{const r=readRun(save.dare);return`I cleared three nights of mosquitoes in ${clockT(endOf(r))} with ${r.bites} bite${r.bites===1?'':'s'}. Beat me:`};
$('duelB').onclick=()=>duelShow(false);$('duGo').onclick=()=>vigil.panel?lastBegin(vigil.ghost?vigil.ghost.kind:vigil.mine&&vigil.done&&!$('duL').hidden?vigil.mine.kind:'bat'):duelBegin();$('duN').onkeydown=e=>{if(e.key==='Enter'&&!vigil.panel)duelBegin()};
// the words and link to send, from whichever panel is open
const dareOut=()=>vigil.panel?lastDare():{text:dareText(),url:dareLink()};
$('duSend').onclick=async()=>{const d=dareOut();if(d)try{await navigator.share(d)}catch(e){}};
$('duCopy').onclick=async()=>{const d=dareOut();if(!d)return;try{await navigator.clipboard.writeText(d.text+' '+d.url);$('duM').textContent='Copied. Paste it to your friend.'}catch(e){$('duM').textContent=d.url}};
$('duCert').onclick=()=>{$('duel').hidden=true;openCert()};$('duX').onclick=()=>{$('duel').hidden=true;$('quick').onclick();};
// a dare can arrive at any time. During a run it waits until the run ends
let waiting=false;
function dareIn(){if(!/^#(race|last)/.test(location.hash))return;const L=/^#last/.test(location.hash),g=L?readLast(location.hash):readRun(location.hash);if((hunt.on&&!hunt.over)||act||duel.on&&duel.mine===null||endless()&&!vigil.done){waiting=true;hint('A new dare is here. It will wait until you finish.',2200);return}
  waiting=false;if(!$('skip').hidden&&!$('top').hidden){reset();ff=1;$('skip').hidden=true} // it came during the opening: stop that first
  $('win').hidden=$('work').hidden=true;if(L){vigil.ghost=g;lastShow(false)}else{if(g)ghost=g;duelShow(false)}if(!g)$('duM').textContent='That dare link is broken or cut short. Ask your friend to send it again.'}
addEventListener('hashchange',dareIn);
// a reload throws the run away, so ask first where the browser allows it
addEventListener('beforeunload',e=>{if(duel.on&&!duel.mine&&duel.marks.length)e.preventDefault()});
