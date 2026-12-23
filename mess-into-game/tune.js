/* The Bubble Pop tune, played only while the mini game is on. Copied from the sandwich page. */
window.gameTune=(function(){
/* ---------- music: tune 2, lifted from the listen page at build time ---------- */
const BPM=148,ST=60/BPM/4;
const mf=n=>440*Math.pow(2,(n-69)/12);
/* chords: [bass root, pad voicing, arp tones] */
const CH={
 A:[45,[57,61,64,71],[69,73,76,81]],Eg:[44,[56,59,64,66],[68,71,76,80]],Fm:[42,[54,57,61,64],[66,69,73,76]],
 D:[38,[50,54,57,61],[62,66,69,74]],E:[40,[52,56,59,66],[64,68,71,76]],Es:[40,[52,57,59,62],[64,69,71,74]],Bm:[35,[47,50,54,57],[59,62,66,71]]};
const PROG=["A","Eg","Fm","D","A","E","D","E","Fm","D","A","E","Fm","D","Bm","Es"];
/* lead melody: [step, note, length in steps] for each bar */
const E5=76,Fs5=78,Gs5=80,A5=81,B5=83,Cs6=85,E6=88,D5=74,Cs5=73,B4=71,A4=69,Gs4=68;
const LEAD=[
 [[0,E5,1],[2,E5,1],[4,Cs5,1],[6,E5,2],[8,Fs5,2],[12,E5,2],[14,Cs5,2]],
 [[0,B4,1],[2,B4,1],[4,Gs4,1],[6,B4,2],[8,E5,3],[12,D5,1],[14,B4,2]],
 [[0,Cs5,1],[2,Cs5,1],[4,A4,1],[6,Cs5,2],[8,Fs5,2],[10,E5,2],[12,Cs5,2],[14,A4,2]],
 [[0,D5,2],[3,Fs5,1],[4,A5,3],[8,Fs5,2],[10,E5,1],[11,D5,1],[12,E5,4]],
 [[0,E5,1],[2,E5,1],[4,Cs5,1],[6,E5,2],[8,A5,2],[11,Gs5,1],[12,E5,2],[14,Cs5,2]],
 [[0,B4,1],[2,B4,1],[4,Gs4,1],[6,B4,2],[8,Gs5,2],[10,Fs5,2],[12,E5,2],[14,B4,2]],
 [[0,A5,1],[1,Fs5,1],[2,D5,1],[3,Fs5,1],[4,A5,1],[5,Fs5,1],[6,D5,2],[8,B5,2],[10,A5,2],[12,Fs5,4]],
 [[0,Gs5,2],[2,E5,2],[4,B5,3],[8,E5,1],[9,Fs5,1],[10,Gs5,1],[11,A5,1],[12,B5,4]],
 [[0,Fs5,3],[4,A5,2],[6,Fs5,2],[8,Cs5,4],[14,E5,2]],
 [[0,Fs5,3],[4,A5,2],[6,Fs5,2],[8,D5,4],[12,E5,2],[14,Fs5,2]],
 [[0,E5,3],[4,A5,2],[6,E5,2],[8,Cs5,4],[12,B4,2],[14,A4,2]],
 [[0,B4,2],[2,E5,2],[4,Gs5,2],[6,B5,2],[8,Gs5,2],[10,E5,2],[12,B4,4]],
 [[0,Fs5,1],[1,Fs5,1],[2,A5,2],[4,Fs5,1],[5,Fs5,1],[6,Cs6,2],[8,A5,2],[10,Fs5,2],[12,Cs5,4]],
 [[0,D5,1],[1,D5,1],[2,Fs5,2],[4,D5,1],[5,D5,1],[6,A5,2],[8,Fs5,2],[10,D5,2],[12,A4,4]],
 [[0,B4,2],[2,D5,2],[4,Fs5,2],[6,B5,2],[8,A5,1],[9,Fs5,1],[10,D5,1],[11,Fs5,1],[12,A5,2],[14,B5,2]],
 [[0,B5,4],[4,Gs5,2],[6,E5,2],[8,E5,1],[9,Gs5,1],[10,B5,1],[11,E6,1],[12,E6,2],[14,B5,2]]];
/* counter melody: answers in the gaps, an octave lower, [step, note, length] */
const CTR=[
 [[10,A4,1],[11,Cs5,1],[15,E5,1]],[[11,Gs4,1],[13,E5,1],[15,Gs4,1]],[[9,A4,1],[11,Fs5-12,1],[13,A4,1]],[[7,A4,1],[14,Fs5-12,1],[15,A4,1]],
 [[10,Cs5,1],[13,A4,1],[15,E5-12,1]],[[11,E5,1],[13,Gs4,1],[15,E5-12,1]],[[7,A4,1],[14,D5,1],[15,A4,1]],[[6,Gs4,1],[7,B4,1],[14,Gs4,2]],
 [[3,Cs5,1],[12,A4,1],[13,Cs5,1]],[[3,D5,1],[10,A4,1],[11,Fs5-12,1]],[[3,Cs5,1],[10,E5-12,1],[11,A4,1]],[[14,E5,1],[15,Gs4,1]],
 [[10,Cs5,1],[11,A4,1],[14,Fs5-12,2]],[[10,A4,1],[11,Fs5-12,1],[14,D5-12,2]],[[14,Fs5-12,1],[15,B4,1]],[[2,E5,1],[3,B4,1],[6,Gs4,2]]];
const BASS=[[0,0,2],[2,12,1],[3,0,1],[6,12,2],[8,0,2],[10,7,1],[11,12,1],[12,0,2],[14,-1,2]];   /* step, semitones above the root (-1 = walk to the next root), length */
const HIB=[4,7,13];
const STAB=[[0,3,6,10,12],[2,5,8,11,14]];
const ARP=[[0,1,2,3,2,1,2,3,0,1,2,3,2,3,2,1],[0,2,1,3,2,0,3,1,2,0,3,2,1,3,2,0]];

const S1={CH,PROG,LEAD,CTR,BASS,HIB,
 stab:(b,s)=>STAB[b%2].indexOf(s)>=0,arp:(b,s,ch)=>ch[2][ARP[b>=8?1:0][s]]+((s>=8&&b%2)?12:0),
 kick:(b,s)=>s%4===0||(b%2===1&&s===10)||(b%4===3&&s===15),brk:(b,s)=>b===15&&s>=8&&s<12,
 lv:(m,p)=>{if(m!=="song"){const L=+m;return{k:1,sn:1,hat:L>=1,sh:L>=2,bass:1,hib:L>=1,lead:1,stab:L>=1,arp:L>=2,pad:L>=2,ctr:L>=3,bell:L>=3}}
   const br=p>=24&&p<28;return{k:!br,sn:!br,hat:p>=2,sh:p>=8,bass:!br,hib:p>=4&&!br,lead:1,stab:p>=4,arp:p>=8,pad:p>=8,ctr:p>=16,bell:p>=16||p%4===3}},
 win:[69,73,76,81,85,88],lose:[76,73,71,68,63],winCh:"A"};
/* ===== TUNE 2: from ChatGPT's plan (22 Nov 2026). D major, its chords, its part A melody, bass, stabs, arpeggio, drums, breath and layer order.
   Part B melody and the counter melody notes are ours, written in the same style. ===== */
const S2=(function(){
 const Fs4=66,A4=69,B4=71,Cs5=73,D5=74,E5=76,Fs5=78,G5=79,A5=81,B5=83,Cs6=85,D6=86;
 const CH={
  D9:[38,[50,57,64,66],[74,78,81,88]],Ac:[37,[49,57,61,64],[73,76,81,85]],Bm:[35,[47,54,57,62],[71,74,78,81]],G9:[43,[43,50,57,59],[71,74,79,81]],
  Df:[42,[54,57,62,66],[74,78,81,86]],Em:[40,[52,55,59,62],[71,76,79,83]],As:[45,[45,52,57,62],[74,76,81,86]],A:[45,[45,52,57,61],[73,76,81,85]],Gm:[43,[43,50,54,59],[71,74,78,79]]};
 const PROG=["D9","Ac","Bm","G9","Df","Em","G9",["As","A"],"Bm","Gm","D9","A","Bm","G9","Em","A"];
 const r=(a)=>[[0,a[0],2],[2,a[1],2],[4,a[2],4],[8,a[3],2],[10,a[4],2],[12,a[5],4]];
 const LEAD=[r([A4,B4,D5,Fs5,E5,D5]),r([A4,B4,D5,E5,Fs5,E5]),r([Fs5,E5,D5,B4,D5,Fs5]),[[0,E5,2],[2,D5,2],[4,B4,4],[8,A4,4],[12,Fs4,4]],
  r([A4,D5,Fs5,A5,Fs5,E5]),r([D5,E5,Fs5,E5,D5,B4]),r([B4,D5,G5,Fs5,E5,D5]),r([E5,Fs5,A5,G5,Fs5,A4]),
  [[0,Fs5,3],[3,E5,1],[4,D5,2],[6,B4,2],[10,D5,2],[12,Fs5,4]],[[0,G5,3],[3,Fs5,1],[4,D5,2],[6,B4,2],[10,D5,2],[12,G5,2],[14,Fs5,2]],
  [[0,A5,3],[3,Fs5,1],[4,E5,2],[6,D5,2],[10,E5,2],[12,Fs5,4]],[[0,E5,2],[2,Cs5,2],[4,E5,2],[6,A5,2],[8,G5,1],[9,Fs5,1],[10,E5,2],[12,Cs5,4]],
  [[0,D5,1],[1,D5,1],[2,Fs5,2],[4,D5,1],[5,D5,1],[6,B5,2],[8,A5,2],[10,Fs5,2],[12,D5,4]],[[0,B4,1],[1,B4,1],[2,D5,2],[4,B4,1],[5,B4,1],[6,G5,2],[8,Fs5,2],[10,D5,2],[12,A4,4]],
  [[0,E5,2],[2,G5,2],[4,B5,2],[6,G5,2],[8,E5,1],[9,G5,1],[10,B5,1],[11,D6,1],[12,B5,4]],[[0,A5,4],[4,E5,2],[6,Cs5,2],[8,A4,1],[9,Cs5,1],[10,E5,1],[11,A5,1],[12,Cs6,2],[14,A5,2]]];
 const chAt=(b,s)=>{const q=PROG[b];return CH[Array.isArray(q)?q[s<8?0:1]:q]};
 const CTR=LEAD.map((x,b)=>{const t=chAt(b,0)[2],u=chAt(b,12)[2];return b%2?[[6,t[2],1],[7,t[1],1],[14,u[1],1],[15,u[0],1]]:[[6,t[0],1],[7,t[1],1],[14,u[2],1],[15,u[1],1]]});
 const AP=[0,1,2,3,2,1,-1,1];
 return{CH,PROG,LEAD,CTR,BASS:[[0,0,4],[4,7,2],[6,12,2],[8,7,4],[12,12,2],[14,7,2]],HIB:[3,11],ctrUp:1,
  stab:(b,s)=>s%4===2,arp:(b,s,ch,L)=>{if(s%2&&!L.oct)return null;const k=AP[(s>>1)%8];return s%2?ch[2][(s>>1)%4]+12:k<0?ch[2][3]-12:ch[2][k]},
  kick:(b,s)=>s===0||s===8||(b%2===1&&s===11)||(b%4===3&&s===14),brk:(b,s)=>b%8===7&&s>=8,
  lv:(m,p)=>{const L=m==="song"?(p<4?0:p<8?1:p<16?2:3):+m;return{k:1,sn:1,hat:L>=1,sh:L>=2,bass:1,hib:L>=2,lead:1,stab:L>=2,arp:L>=1,pad:L>=2,ctr:L>=1,bell:L>=3,oct:L>=3,fill:L>=3||m==="song"}},
  win:[74,78,81,86],lose:[81,78,76,74],winCh:"D9"}})();

function Engine(ac,dest,SG){
  const out=ac.createGain();out.gain.value=.62;const comp=ac.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=6;comp.attack.value=.004;comp.release.value=.16;out.connect(comp);comp.connect(dest);
  const duck=ac.createGain();duck.connect(out);                         /* pad, bass and stabs breathe with the kick */
  const dly=ac.createDelay(1);dly.delayTime.value=ST*3;const fb=ac.createGain();fb.gain.value=.28;const dl=ac.createBiquadFilter();dl.type="lowpass";dl.frequency.value=3200;const dw=ac.createGain();dw.gain.value=.3;
  dly.connect(dl);dl.connect(fb);fb.connect(dly);dl.connect(dw);dw.connect(out);
  const nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);{const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  /* a thin 25 percent pulse wave: the chippy voice */
  const pulse=(function(){const n=32,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=2/(k*Math.PI)*Math.sin(k*Math.PI*.25);return ac.createPeriodicWave(re,im)})();
  function pan(p,to){if(ac.createStereoPanner){const n=ac.createStereoPanner();n.pan.value=p;n.connect(to);return n}return to}
  function tone(type,f,t,d,v,to,o){o=o||{};const os=ac.createOscillator(),g=ac.createGain();g.gain.value=0;if(type==="pulse")os.setPeriodicWave(pulse);else os.type=type;os.frequency.setValueAtTime(f,t);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t+(o.gl||d));if(o.det)os.detune.value=o.det;
    if(o.vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=6.2;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.012,t+.12);l.connect(lg);lg.connect(os.frequency);l.start(t);l.stop(t+d+.1)}
    const a=o.a||.004;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.hold)g.gain.setValueAtTime(v,t+d*o.hold);g.gain.exponentialRampToValueAtTime(.0008,t+d);os.connect(g);g.connect(to);os.start(t);os.stop(t+d+.02);return g}
  function noise(t,d,v,ft,fq,q,to){const s=ac.createBufferSource();s.buffer=nb;s.loop=true;const f=ac.createBiquadFilter();f.type=ft;f.frequency.value=fq;f.Q.value=q||.7;const g=ac.createGain();g.gain.value=0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(f);f.connect(g);g.connect(to||out);s.start(t,Math.random()*.5);s.stop(t+d+.02)}
  const lpL=ac.createBiquadFilter();lpL.type="lowpass";lpL.frequency.value=5200;lpL.connect(out);lpL.connect(dly);
  const padF=ac.createBiquadFilter();padF.type="lowpass";padF.frequency.value=1500;padF.Q.value=.6;padF.connect(duck);
  const stF=ac.createBiquadFilter();stF.type="lowpass";stF.frequency.value=3000;stF.connect(duck);stF.connect(dly);
  const bF=ac.createBiquadFilter();bF.type="lowpass";bF.frequency.value=900;bF.Q.value=3;bF.connect(duck);
  const pL=pan(-.55,out),pR=pan(.55,out),pl=pan(-.25,out),pr=pan(.25,out);
  const V={
   kick(t){tone("sine",150,t,.2,.62,out,{to:44,gl:.11});tone("triangle",900,t,.02,.2,out,{to:200});duck.gain.cancelScheduledValues(t);duck.gain.setValueAtTime(.38,t);duck.gain.linearRampToValueAtTime(1,t+.2)},
   snare(t,v){noise(t,.13,.34*(v||1),"bandpass",1900,.8);tone("triangle",210,t,.09,.25*(v||1),out,{to:150})},
   clap(t){for(const d of [0,.011,.023])noise(t+d,.09,.2,"bandpass",1250,1.4,pr)},
   hat(t,v,op){noise(t,op?.13:.03,v,"highpass",op?7000:8500,.7,op?pl:pr)},
   shake(t,v){noise(t,.04,v,"bandpass",5200,1.2,pL)},
   tom(t,n){tone("sine",mf(n),t,.16,.5,out,{to:mf(n-7),gl:.14})},
   bass(t,n,d){tone("sawtooth",mf(n),t,d,.24,bF,{hold:.6});tone("square",mf(n),t,d,.12,bF,{hold:.6});tone("sine",mf(n),t,d,.24,duck,{hold:.7});bF.frequency.cancelScheduledValues(t);bF.frequency.setValueAtTime(1500,t);bF.frequency.exponentialRampToValueAtTime(420,t+Math.min(d,.18))},
   hib(t,n){tone("square",mf(n),t,.07,.09,pl,{})},
   pad(t,ns,d){for(const n of ns){tone("sawtooth",mf(n),t,d,.085,padF,{a:.09,hold:.85,det:-9});tone("sawtooth",mf(n),t,d,.085,padF,{a:.09,hold:.85,det:9})}},
   stab(t,ns){ns.forEach((n,i)=>tone("sawtooth",mf(n+12),t,.11,.1,stF,{det:i%2?7:-7}));tone("square",mf(ns[0]+12),t,.09,.05,stF)},
   arp(t,n,i){tone("pulse",mf(n),t,.085,.12,i%2?pL:pR,{})},
   lead(t,n,d){const dd=Math.max(.09,d*.92);tone("pulse",mf(n),t,dd,.27,lpL,{hold:.7,vib:d>ST*2.5});tone("square",mf(n+12),t,dd*.8,.06,lpL,{hold:.5});tone("triangle",mf(n),t,dd,.16,lpL,{hold:.7})},
   ctr(t,n,d){tone("triangle",mf(n),t,Math.max(.1,d*.95),.24,pl,{hold:.5});tone("square",mf(n+12),t,.05,.05,pl)},
   bell(t,n,v){tone("sine",mf(n),t,.5,(v||.1),pR,{});tone("sine",mf(n)*2.76,t,.18,(v||.1)*.35,pR,{})},
   pop(t){tone("sine",420,t,.07,.3,out,{to:1500,gl:.05});noise(t,.03,.12,"highpass",5000)}
  };
  this.V=V;this.out=out;
  /* which layers play: mode "song" follows the arrangement, 0 to 3 are the combo levels a race would use */
  this.mode="song";
  this.song=SG;
  this.layers=function(barAbs){return this.song.lv(this.mode,barAbs%32)};
  this.speed=1;this.drum2=false;
  this.setSpeed=function(r){this.speed=r===2?2:1;dly.delayTime.setValueAtTime(ST*3/this.speed,ac.currentTime)};
  this.step=function(n,t){const R=this.speed===2?2:1,T=ST/R,TH=R===2,SG=this.song,barAbs=Math.floor(n/16),s=n%16,b=barAbs%16,cq=q=>SG.CH[Array.isArray(q)?q[s<8?0:1]:q],ch=cq(SG.PROG[b]),nx=SG.CH[[].concat(SG.PROG[(b+1)%16])[0]],L=this.layers(barAbs),brk=SG.brk(b,s);
    /* drums */
    const dr=(bb,ss,tt,th)=>{const fl=bb%4===3&&ss>=12&&L.fill!==false,bk=SG.brk(bb,ss);   /* th = thinned: the in-between sixteenths stay out */
      if(L.k&&!bk&&SG.kick(bb,ss))V.kick(tt);
      if(L.sn&&(ss===4||ss===12)){V.clap(tt);V.snare(tt,.8)}
      if(L.sn&&fl&&(!th||ss%2===0)){V.snare(tt,.5+.12*(ss-12));if(ss>=13)V.tom(tt,52+(ss-13)*3)}
      if(L.hat){if(ss%4===2)V.hat(tt,.16,true);else if(ss%2===0)V.hat(tt,.1);else if(!th)V.hat(tt,.045)}
      if(L.sh&&(!th||ss%2===0))V.shake(tt,ss%4===0?.03:ss%2?.07:.045)};
    if(this.drum2&&!TH){const m=2*n;dr(Math.floor(m/16)%16,m%16,t,true);dr(Math.floor((m+1)/16)%16,(m+1)%16,t+ST/2,true)}else dr(b,s,t,TH);
    /* bass */
    if(L.bass&&!brk)for(const q of SG.BASS)if(q[0]===s){const n0=q[1]===-1?(nx[0]>ch[0]?nx[0]-1:nx[0]+2):ch[0]+q[1];V.bass(t,n0,q[2]*T*.9)}
    if(L.hib&&!brk&&!(TH&&s%2)&&SG.HIB.indexOf(s)>=0)V.hib(t,ch[0]+24+(s===7?7:0));
    /* chords */
    if(L.pad&&(s===0||(s===8&&Array.isArray(SG.PROG[b]))))V.pad(t,ch[1],T*(Array.isArray(SG.PROG[b])?8:16));
    if(L.stab&&SG.stab(b,s))V.stab(t,ch[1]);
    if(L.arp&&!(TH&&s%2)){const an=SG.arp(b,s,ch,L);if(an!=null)V.arp(t,an,s>>(SG===S1?0:1))}
    /* tunes */
    if(L.lead&&!this.mute)for(const q of SG.LEAD[b])if(q[0]===s&&!(TH&&s%2&&q[2]===1)){V.lead(t,q[1],q[2]*T);if(L.oct)V.hib(t,q[1]+12)}
    if(L.ctr)for(const q of SG.CTR[b])if(q[0]===s&&!(TH&&s%2)){if(SG.ctrUp)V.bell(t,q[1],.13);else V.ctr(t,q[1],q[2]*T)}
    if(L.bell){if(b%4===3&&s>=8&&s%2===0)V.bell(t,ch[2][(s-8)/2%4]+12,.14);else if(L.ctr&&(s===0||s===6))V.bell(t,ch[2][s?2:0]+12,.1)}
  };
  this.win=function(t){const w=this.song.win,z=w.length-1;w.forEach((n,i)=>{V.lead(t+i*ST*(z<4?2:1),n,ST*(i===z?6:1.6));V.bell(t+i*ST*(z<4?2:1),n+12,.1)});V.kick(t);V.clap(t+ST*4);V.pad(t+ST*(z<4?6:5),this.song.CH[this.song.winCh][1],ST*8)};
  this.lose=function(t){const w=this.song.lose,z=w.length-1;w.forEach((n,i)=>V.ctr(t+i*ST*1.5,n,ST*(i===z?5:1.5)));tone("sine",mf(w[z]),t+z*ST*1.5,.5,.2,out,{to:mf(w[z]-5),gl:.45});V.tom(t+ST*(z*1.5+2.5),45);V.pop(t+ST*(z*1.5+4.5))};
  /* a wrong tap: the lead drops out for a beat, a bubble slides down, then the lead comes back */
  this.oops=function(t){this.mute=true;const me=this;setTimeout(()=>{me.mute=false},ST*6*1000);tone("sine",900,t,.32,.3,out,{to:140,gl:.3});noise(t+.3,.05,.14,"highpass",4000);[0,1,2].forEach(i=>V.bell(t+ST*(4+i),this.song.win[0]+i*2+12,.1))};
}
let AC=null,EN=null,playing=false,nstep=0,nt=0,timer=null,quiet=false
try{quiet=localStorage.getItem('sandwichGameQuiet1')==='1'}catch(e){}
const VOL=.34
function ready(){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();EN=new Engine(AC,AC.destination,S2);EN.mode="0"}if(AC.state==="suspended")AC.resume();EN.out.gain.value=quiet?0:VOL}catch(e){return false}return !!AC}
function tick(){if(!playing||!AC)return;while(nt<AC.currentTime+.14){EN.step(nstep,nt);nstep++;nt+=ST}}
function play(){if(quiet||playing||!ready())return;EN.mode="0";EN.mute=false;playing=true;nstep=0;nt=AC.currentTime+.08;timer=setInterval(tick,25);tick()}
function stop(win){let was=playing;playing=false;clearInterval(timer);if(was&&win&&!quiet)try{EN.win(AC.currentTime+.05)}catch(e){}}
return{play,stop,
 level(n){if(EN)EN.mode=String(Math.max(0,Math.min(3,n)))},
 oops(){if(playing&&!quiet)try{EN.oops(AC.currentTime+.01)}catch(e){}},
 quiet(){return quiet},
 toggle(on){quiet=!quiet;try{localStorage.setItem('sandwichGameQuiet1',quiet?'1':'0')}catch(e){}if(quiet)stop();else if(on)play();return quiet},
 playing(){return playing}}
})()
