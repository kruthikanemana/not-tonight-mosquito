/* ============================================================
   8. SOUND (all synthesised)
   ============================================================ */
let AC,bz,muted=false,master,eng;
function audio(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=muted?0:.9;master.connect(AC.destination);
  const g=AC.createGain(),pn=AC.createStereoPanner?AC.createStereoPanner():AC.createGain(),f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=1100;f.Q.value=.8;g.gain.value=0;const o=[1,1.008,2.01].map((m,i)=>{const q=AC.createOscillator();q.type='sawtooth';q.frequency.value=560*m;q.connect(f);q.start();return[q,m]});f.connect(g);g.connect(pn);pn.connect(master);bz={g,pn,o};
  const e=AC.createOscillator(),ef=AC.createBiquadFilter(),eg=AC.createGain();e.type='sawtooth';e.frequency.value=62;ef.type='lowpass';ef.frequency.value=210;eg.gain.value=.045;e.connect(ef);ef.connect(eg);eg.connect(master);e.start();eng={e,eg}}catch(e){AC=null}}
function noise(d,f,v,type='bandpass',q=1){if(!AC||ff>1)return;const n=AC.sampleRate*d|0,b=AC.createBuffer(1,n,AC.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/n,3);const s=AC.createBufferSource(),fl=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=v;s.connect(fl);fl.connect(g);g.connect(master);s.start()}
const sSlap=()=>{noise(.14,1500,1.5);noise(.09,380,1.2)},sClick=()=>noise(.03,2600,1,'bandpass',3),sStep=()=>noise(.09,190,.5,'lowpass'),sCloth=()=>noise(.35,900,.16),sSwish=()=>noise(.22,700,.5);

