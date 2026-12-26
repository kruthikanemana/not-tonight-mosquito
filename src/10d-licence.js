
/* ============================================================
   10d. THE LICENCE: Trainee, Certified, Master, and the certificate
   Trainee: clear level 3. Certified: clear level 7. Master: clear
   level 10, the exam. RANKS in 10b-nights.js says which level earns what.
   ============================================================ */
const LEVELS=['','Trainee','Certified','Master'],EARN=[2,6,9]; // the last level each rank needs, counted from 0
const cleared=i=>save.stars.bat[i]>0||save.stars.hands[i]>0;
function level(){let n=0;while(n<=LAST&&cleared(n))n++;return EARN.filter(e=>n>e).length}
function todo(){const L=level();return L===3?'All ten levels cleared. Now, how long can you last?':`Clear level ${EARN[L]+1} to become ${L===1?'':'a '}${LEVELS[L+1]}.`}
const count=(k,n=1)=>{save.stats[k]=(save.stats[k]||0)+n;store()};
function licence(){const L=level(),fresh=L>save.level;for(const id of['lic','licW']){const e=$(id);e.replaceChildren(...LEVELS.slice(1).map((w,i)=>{const s=document.createElement('span');s.textContent=w;s.className=i<L?'on':'';s.setAttribute('aria-label',w+(i<L?', earned':', not yet'));return s}))}
  $('todo').textContent=$('todoW').textContent=todo();$('certB').hidden=$('certC').hidden=L<1;$('certB').textContent=fresh?(L===1?'Collect your Trainee card':'Collect your certificate'):'See certificate';$('win').classList.toggle('fresh',fresh);lastRow();return fresh}

/* ---- funny titles, earned by how you play ---- */
function titles(){const s=save.stats,o=[];if(save.beat)o.push(`Beat ${save.beat.name} by ${save.beat.by} Seconds`);{const b=Math.max(save.last.bat,save.last.hands,save.lastG.bat,save.lastG.hands);if(b>=60)o.push(`Lasted ${mmss(b)} in the Endless Night`)}if(level()===3)o.push('Terror of the Dark');if(save.work.n>=3)o.push(`Finished ${save.work.n} Jobs for Money`);if(save.settled)o.push(`Finally Got ${save.settled}`);if(s.broken>=12)o.push(`Broke ${s.broken} Household Items`);if(s.slaps>=3)o.push(`Slapped Own Face ${s.slaps} Times`);if(s.crashes>=4)o.push('Bad Driver, Great Swatter');if(s.perfect>=8)o.push('Last-Second Legend');
  if(save.stars.hands.some(n=>n>0))o.push('Bare-Handed Menace');if(s.queens>=1)o.push('Queen Slayer');if(s.bites>=15)o.push('Human Buffet');if(s.kills>=100)o.push(`Silencer of ${s.kills}`);o.push('The Neck Avenger');return o}
let titleI=0,photo=null;
// a portrait of her with the bat, taken with the game's own camera
function takePhoto(){const k=hunt.kind;reset();ff=1;paused=1;drawTV(0);hunt.kind='bat';standAt(-1.0,1.05,.75);hunt.kind=k;batLed.color.set(0x35ff6a);ledHalo.material.color.set(0x35ff6a);padT.p.set(SX+.29,.475,.20);padT.q.copy(qe(0,.35,0));lamp.on=1;face.smile=1;face.frown=0;look.t.set(.24,1.42,2.4);look.speed=60;mo.mode='away';mos.visible=false;shot([.42,1.42,2.62],[-.86,1.10,1.05],42);
  for(let i=0;i<30;i++)tick(.02);blink=0;const W=940,H=620;renderer.setPixelRatio(1);renderer.setSize(W,H,false);camera.aspect=W/H;camera.position.set(.02,1.42,2.30);camera.lookAt(-.98,1.27,1.05);camera.fov=33;camera.updateProjectionMatrix();renderer.render(scene,camera);
  photo=document.createElement('canvas');photo.width=W;photo.height=H;photo.getContext('2d').drawImage(renderer.domElement,0,0);renderer.setPixelRatio(pr);size();mos.visible=true}
function drawCert(){const c=$('certV'),g=c.getContext('2d'),W=1080,H=1350,L=Math.max(1,level()),t=titles(),name=(save.name||'').trim()||'Your name here',s=save.stats,ink='#12303a',col=['','#1f8a86','#e8603c','#6a45b8'][L];c.width=W;c.height=H;
  const fit=(txt,font,px,max)=>{do g.font=font.replace('#',px--);while(g.measureText(txt).width>max&&px>20)},mid=(txt,y,fill)=>{g.fillStyle=fill;g.fillText(txt,W/2,y)},LO='400 #px "Lilita One",Impact,sans-serif',NU='800 #px Nunito,system-ui,sans-serif';
  g.fillStyle='#fff4e0';g.fillRect(0,0,W,H);g.strokeStyle=col;g.lineWidth=18;g.strokeRect(34,34,W-68,H-68);g.lineWidth=3;g.strokeRect(56,56,W-112,H-112);g.textAlign='center';
  fit('Not tonight, mosquito',NU,30,800);mid('Not tonight, mosquito',118,ink);
  const head=L===1?'Trainee':L===2?'Certified':'Master';fit(head,LO,118,900);mid(head,226,col);fit('Mosquito Killer',LO,74,900);mid('Mosquito Killer',300,ink);
  if(photo){g.save();g.beginPath();g.roundRect(110,336,860,500,26);g.clip();const k=Math.max(860/photo.width,500/photo.height),w=photo.width*k,h=photo.height*k;g.drawImage(photo,110+(860-w)/2,336+(500-h)/2,w,h);g.restore();g.strokeStyle=ink;g.lineWidth=5;g.beginPath();g.roundRect(110,336,860,500,26);g.stroke()}
  fit(name,LO,84,860);mid(name,934,ink);const ti=t[titleI%t.length];fit(ti,NU,42,840);mid(ti,992,col);
  // the numbers
  const li=EARN[L-1],lb=[save.best.bat[li],save.best.hands[li]].filter(Boolean),last=[`Level ${li+1} best`,lb.length?mmss(Math.min(...lb)):'Cleared'];
  [['Mosquitoes',s.kills||0],['Bites taken',s.bites||0],last].forEach(([w,v],i)=>{const x=[235,540,845][i];g.fillStyle=ink;g.font=LO.replace('#',66);g.fillText(v,x,1098);g.font=NU.replace('#',27);g.fillText(w,x,1138)});
  g.fillStyle=ink;g.font=NU.replace('#',26);g.textAlign='left';g.fillText('Licence no. '+save.no,110,1246);g.fillText(new Date(save.when[L]||Date.now()).toLocaleDateString(undefined,{day:'numeric',month:'long',year:'numeric'}),110,1210);
  // seal: a swatted mosquito
  g.save();g.translate(890,1221);g.scale(.74,.74);g.fillStyle=col;g.beginPath();for(let i=0;i<40;i++){const a=i/40*TAU,r=i%2?74:84;g.lineTo(r*Math.cos(a),r*Math.sin(a))}g.fill();g.rotate(-.5);g.strokeStyle=g.fillStyle='#fff4e0';g.lineWidth=5;g.lineCap='round';g.beginPath();g.ellipse(0,14,9,30,0,0,7);g.fill();g.beginPath();g.arc(0,-24,11,0,7);g.fill();for(const q of[-1,1]){g.globalAlpha=.75;g.beginPath();g.ellipse(q*26,4,28,9,q*.5,0,7);g.fill();g.globalAlpha=1;for(let i=0;i<3;i++){g.beginPath();g.moveTo(q*6,-6+i*13);g.lineTo(q*28,-24+i*24);g.lineTo(q*36,-6+i*24);g.stroke()}}g.beginPath();g.moveTo(0,-34);g.lineTo(0,-54);g.stroke();g.restore();
  $('certI').alt=(`${head} Mosquito Killer certificate for ${name}. ${ti}. ${s.kills||0} mosquitoes, ${s.bites||0} bites.`);clearTimeout(drawCert.h);drawCert.h=setTimeout(()=>{$('certI').src=c.toDataURL('image/png')},$('certI').src?200:0)}
// inside another page (the online link) downloads and sharing are blocked, so people press and hold the picture
let framed=true;try{framed=self!==top}catch(e){}
// the browser inside another app (Twitter, Instagram): a download goes nowhere there, so no Save button
const inApp=/Twitter|Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent)||(/iPhone|iPad/.test(navigator.userAgent)&&!/Safari\//.test(navigator.userAgent));
function openCert(){$('certI').removeAttribute('src');$('certP').textContent=touch||inApp?'Press and hold the certificate to save it, or take a screenshot.':'Right-click the certificate to save it, or take a screenshot.';const L=level();if(L<1)return;for(let i=1;i<=L;i++)save.when[i]??=Date.now();if(!save.no)save.no='NTM-'+String(1000+Math.random()*9000|0);save.level=L;store();titleI=0;takePhoto();licence();$('certName').value=save.name||'';drawCert();$('certT').hidden=titles().length<2;$('cert').hidden=false;
  $('certN').textContent=L<3?todo():'You passed the exam. Nobody can take this from you.';sWin();if(!save.name&&!touch)$('certName').focus({preventScroll:true})}
$('certB').onclick=$('certC').onclick=openCert;$('certX').onclick=()=>{$('cert').hidden=true;setNight(save.open);$('quick').onclick()};
$('certName').oninput=e=>{save.name=e.target.value.slice(0,24);store();drawCert()};$('certT').onclick=()=>{titleI++;drawCert()};
const certBlob=()=>new Promise(r=>$('certV').toBlob(r,'image/png'));
$('certS').onclick=async()=>{const a=document.createElement('a'),u=URL.createObjectURL(await certBlob());a.href=u;a.download='mosquito-killer-certificate.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),4000)};
// the share button only shows where the browser can share a picture
$('certS').hidden=framed||inApp;$('certP').hidden=!framed&&!inApp;
try{$('certH').hidden=framed||!(navigator.canShare&&navigator.canShare({files:[new File([''],'a.png',{type:'image/png'})]}))}catch(e){$('certH').hidden=true}
$('certH').onclick=async()=>{try{await navigator.share({files:[new File([await certBlob()],'mosquito-killer-certificate.png',{type:'image/png'})],text:`I am a ${['','Trainee','Certified','Master'][level()]} Mosquito Killer. Can you beat me?`})}catch(e){}};
licence();
