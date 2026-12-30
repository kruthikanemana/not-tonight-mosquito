/* ============================================================
   11f. PAUSE: stop, go on, start again or leave, from anywhere.
   While `halt` is true the frame clock (09) runs no ticks, so every
   timer, mosquito and race clock stands still.
   ============================================================ */
// true while something is running that can be paused: the opening, a hunt or the quiet moment. Never over a menu
const playing=()=>!$('top').hidden&&!hunt.over&&!hunt.replay&&['title','choice','win','duel','cert','work','chCard','chEnd','chNext'].every(i=>$(i).hidden);
const inRun=()=>chap.on||hunt.on||!!act||!!hunt.stash?.length;        // a night has begun (not the opening)
function pauseOn(){if(halt||!playing())return;halt=true;for(const k in K)delete K[k];inp.sx=inp.sz=0;steerIn.held=false;
  const go=inRun(),L=endless()&&go,R=duel.on;
  $('pauD').hidden=!chap.on;$('pauP').textContent=chap.on?`Chapter ${chap.n}: ${CHAPS[chap.n].t}.`:!go?'She will wait right here.':L?`Wave ${vigil.n}, ${mmss(hunt.t)}. Finish now and your time still counts.`:R?'The race clock is stopped. Leaving ends the race.':jobs()?`${PLACES[work.job.place].name}, for ${work.job.who}. Leave now and there is no pay.`:`Level ${night+1}: ${NIGHTS[night].name}. Leave now and you play this one from the start.`;
  $('pauR').hidden=!go;$('pauR').textContent=chap.on?'Restart chapter':R?'Restart race':L?'Start over':jobs()?'Restart job':'Restart level';$('pauQ').textContent=L?'Finish and see my score':R?'Leave the race':jobs()?'Leave the job':'Quit to menu';pauSound();
  $('pause').hidden=false;$('pause').scrollTop=0;$('pauGo').focus({preventScroll:true});if(AC)AC.suspend()}
function pauseOff(){if(!halt)return;halt=false;$('pause').hidden=true;document.activeElement?.blur();if(AC)AC.resume()}
const pauSound=()=>$('pauM').textContent=muted?'Sound on':'Sound off';
// leave: Endless night keeps the time so far, everything else goes back to the menu
function leave(){if(chap.on){pauseOff();chMenu();return}const L=endless()&&inRun()&&!vigil.done;pauseOff();if(L){if(!hunt.on){reset();document.body.classList.remove('hunting')}hunt.over=true;hunt.darkTo=0;vigil.left=true;lastEnd();return}
  $('hud').hidden=$('pads').hidden=$('keys').hidden=$('climb').hidden=$('use').hidden=$('skip').hidden=true;hunt.stash=[];lightStage(0);const j=jobs();$('quick').onclick();if(j)workOpen()}
function again(){if(chap.on){pauseOff();chap.lost=chap.at[chap.n]||0;startChap(chap.n);return}const R=duel.on,L=endless(),k=hunt.kind;pauseOff();hunt.stash=[];lightStage(0);if(R){$('duN').value=save.name;duelBegin()}else if(L)lastBegin(k);else quick(k)}
$('pauseB').onclick=pauseOn;$('pauGo').onclick=pauseOff;$('pauQ').onclick=leave;$('pauR').onclick=again;$('pauM').onclick=()=>{$('mute').onclick();pauSound()};
// first in line for every key, so nothing in the game hears them while it is paused
addEventListener('keydown',e=>{const key=e.code==='Escape'||e.code==='KeyP';
  if(halt){e.stopImmediatePropagation();if(key){e.preventDefault();if(!e.repeat)pauseOff()}else if(e.code==='Tab'){e.preventDefault();const b=[...$('pause').querySelectorAll('button:not([hidden])')],i=b.indexOf(document.activeElement);b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}return}
  if(key&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&e.target.tagName!=='INPUT'&&playing()){e.preventDefault();e.stopImmediatePropagation();pauseOn()}},true);
// a phone call or another tab: wait for her to come back
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseOn()});
// a phone can cut the sound when you leave the app: the next touch brings it back
for(const k of['touchend','click'])addEventListener(k,()=>{if(AC&&!halt&&AC.state!=='running')AC.resume().catch(()=>{})},true);
// inside another app, dragging down can close the page: keep drags in the game
for(const i of['stage','pads'])$(i).addEventListener('touchmove',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
