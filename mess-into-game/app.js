// Turn My Mess Into a Swim Game: the page. Looks, bubbles and mini games match the sandwich page.
;(function(){
'use strict'
const VERSION=3
const $=id=>document.getElementById(id),notes=$('notes'),EMO=window.Emoji3D?Emoji3D.FONT:'sans-serif'
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
const store=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,typeof v==='string'?v:JSON.stringify(v))}catch(e){}}
const load=k=>{try{return localStorage.getItem(k)}catch(e){return null}}
$('version').textContent='Version '+VERSION

/* ---------- small messages ---------- */
let toastT=0
function toast(msg,ms,label,act){const t=$('toast');t.textContent=msg;if(label){const b=el('button','',label);b.onclick=()=>{t.classList.remove('on');act()};t.append(b)}t.classList.add('on');clearTimeout(toastT);if(ms!==0)toastT=setTimeout(()=>t.classList.remove('on'),ms||5000)}

/* ---------- saved games, on this device only ---------- */
let games=[],cur=null,busy=false,run=0
try{const a=JSON.parse(load('messGames1')||'[]');if(Array.isArray(a))games=a.filter(x=>x&&x.id&&x.g&&x.g.title&&Array.isArray(x.g.explanation))}catch(e){}
const keep=()=>{games=games.slice(-40);store('messGames1',games)}
function drawSaved(){const box=$('saved');box.replaceChildren()
 for(const k of games){const t=el('div','tile'+(k===cur?' cur':'')),b=el('button','open'),x=el('button','bin','🗑')
  b.append(el('span','mini',(k.pic||k.g.emoji).split(' ')[0]),k.g.title);b.setAttribute('aria-label','Open '+k.g.title);b.onclick=()=>{if(!busy)open(k,true)}
  x.setAttribute('aria-label','Delete '+k.g.title);x.onclick=()=>remove(k);t.append(b,x);box.append(t)}}
function remove(k){if(busy)return;const i=games.indexOf(k);if(i<0)return;const was=k===cur;games.splice(i,1);keep();if(was)open(null);else drawSaved()
 toast('Deleted '+k.g.title+'.',7000,'Undo',()=>{games.splice(i,0,k);keep();was?open(k):drawSaved()})}

/* ---------- the card: one list of lines feeds the page, copy, print and listen ---------- */
const ageOf=k=>{const l=k?levelsOf(k):[];return l.length?LEVELS.fit(l,'').age.replace(/^./,c=>c.toUpperCase())+'. ':''}
function lines(g,age){const L=[],add=(label,text,path,li)=>{if(String(text||'').trim())L.push({label,text,path,li})},gap=()=>L.push({gap:1})
 L.push({label:'SKILL:',text:g.skill,path:['skill'],after:g.category?'; '+g.category:''})
 if(g.level||age)L.push({label:'LEVEL:',pre:age||'',text:g.level,path:['level']});add('Tools/Equipment:',g.equipment,['equipment']);gap()
 L.push({title:1,text:g.title,path:['title'],after:g.aka?' (AKA “'+g.aka+'”)':''});gap()
 add('',g.point,['point']);add('SETUP:',g.setup,['setup']);gap()
 L.push({label:'Explanation:',text:''});g.explanation.forEach((x,i)=>add('',x,['explanation',i]))
 if(g.demos.length){gap();g.demos.forEach((d,i)=>add(d.move+' demo:',d.how,['demos',i,'how']))}
 gap();add((g.technique_label||'What good looks like')+':',g.technique,['technique']);add(g.goal_type+':',g.goal,['goal']);add('',g.why,['why'])
 if(g.notes.length){gap();L.push({label:'Instructor Notes:',text:''});g.notes.forEach((x,i)=>add('',x,['notes',i],1))}
 const V=[];const had=L.length;add('Easier version:',g.easier,['easier'],1);add('Harder version:',g.harder,['harder'],1)
 for(const k of ['game1','game2'])if(g[k]&&g[k].text)L.push({label:(g[k].name||'GAME')+':',text:g[k].text,path:[k,'text'],li:1,after:g[k].reinforces?' [Reinforces '+g[k].reinforces+']':''})
 if(L.length>had)L.splice(had,0,{gap:1},{label:'Variations:',text:''})
 return L}
const flat=x=>x.gap?'':(x.li?'• ':'')+[x.label,(x.pre||'')+(x.text||'')+(x.after||'')].filter(Boolean).join(' ')
const plain=g=>lines(g,ageOf(cur)).map(flat).join('\n')
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c])
// Size, font and spacing sit on every line, so the card keeps its look when pasted into a Doc.
function html(g){const st='font-family:Arial,sans-serif;color:#000000;line-height:1.15;margin:0;'
 return '<meta charset="utf-8">'+lines(g,ageOf(cur)).map(x=>{if(x.gap)return '<p style="'+st+'font-size:11pt"><span style="font-size:11pt">&nbsp;</span></p>'
  if(x.title)return '<h3 style="'+st+'font-size:13pt;font-weight:bold"><span style="font-family:Arial,sans-serif;font-size:13pt;font-weight:bold;color:#000000">'+esc(x.text+x.after)+'</span></h3>'
  const s='<span style="font-family:Arial,sans-serif;font-size:11pt;color:#000000;font-weight:'
  return '<p style="'+st+'font-size:11pt'+(x.li?';margin-left:18pt;text-indent:-13pt':'')+'">'+(x.li?s+'normal">•&nbsp;&nbsp;</span>':'')+(x.label?s+'bold">'+esc(x.label)+'</span>':'')+s+'normal">'+esc((x.label&&x.text?' ':'')+(x.pre||'')+(x.text||'')+(x.after||''))+'</span></p>'}).join('')}
const setAt=(g,p,v)=>{let o=g;for(const k of p.slice(0,-1))o=o[k];o[p[p.length-1]]=v}
function paint(host,k,edit){host.replaceChildren()
 for(const x of lines(k.g,ageOf(k))){if(x.gap){host.append(el('div','gapline'));continue}
  const p=el(x.title?'h2':'p',x.li?'li':'');if(x.label)p.append(el('b','',x.label+(x.text||x.pre?' ':'')));if(x.pre)p.append(x.pre)
  if(x.text!==''&&x.path){const s=el('span','',x.text);if(edit){s.contentEditable='plaintext-only';if(s.contentEditable!=='plaintext-only')s.contentEditable='true';s.setAttribute('role','textbox');s.setAttribute('aria-label',(x.label||'line')+' edit');s.spellcheck=true
    s.oninput=()=>{setAt(k.g,x.path,s.textContent.replace(/\s+/g,' ').trim());keep()};s.onblur=()=>{drawSaved()};s.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();s.blur()}}}p.append(s)}
  if(x.after)p.append(x.after);host.append(p)}
 host.classList.toggle('framed',k.pic!==''&&k.frame!=='corners')
 if(k.pic!==''&&k.frame==='corners')
  for(const low of [0,1]){const d=el('div','pics'+(low?' low':''));d.setAttribute('aria-hidden','true');const es=(k.pic||k.g.emoji).split(' '),at=low?'bottom':'top'
   for(const [css,r] of [['right:8px;'+at+':8px',low?-10:14],['right:50px;'+at+':8px;font-size:22px',low?12:-12]]){const s=el('span','',es[(d.childElementCount+low*2)%es.length]);s.style.cssText=css+';transform:rotate('+r+'deg)';d.append(s)}low?host.append(d):host.prepend(d)}}
// Pictures all the way around the card, spaced evenly whatever size it is.
function frame(host,k,W,H,size){const old=host.querySelector('.frame');if(old)old.remove();if(!host.classList.contains('framed')||!W)return
 const box=el('div','frame'),es=(k.pic||k.g.emoji).split(' '),pad=size*.22,step=size*1.65;box.setAttribute('aria-hidden','true');box.style.fontSize=size+'px';let n=0
 const put=(x,y)=>{const s=el('span','',es[n%es.length]);s.style.cssText='left:'+x+'px;top:'+y+'px;transform:rotate('+(n%2?-9:9)+'deg)';n++;box.append(s)}
 const cols=Math.max(2,Math.round((W-2*pad-size*1.22)/step)+1),rows=Math.max(2,Math.round((H-2*pad-size)/step)+1),x=i=>pad+i*(W-2*pad-size*1.22)/(cols-1),y=i=>pad+i*(H-2*pad-size)/(rows-1)
 for(let i=0;i<cols;i++)put(x(i),y(0));for(let i=1;i<rows;i++)put(x(cols-1),y(i));for(let i=cols-2;i>=0;i--)put(x(i),y(rows-1));for(let i=rows-2;i>0;i--)put(x(0),y(i))
 host.append(box)}
const cardFrame=()=>{const c=$('card');if(cur&&c.clientWidth)frame(c,cur,c.clientWidth,c.clientHeight,c.clientWidth<420?17:23)}
if(window.ResizeObserver){let was='';new ResizeObserver(()=>{const c=$('card'),now=c.clientWidth+'x'+c.clientHeight;if(now!==was){was=now;cardFrame()}}).observe($('card'))}
// Who the game is for: the level, the age, what it practises from that level and what to look for.
const LEVEL_NAMES=Object.keys(IDEAS.bigIdeas)
function levelPick(first,on){const s=el('select');s.append(new Option(first,''));for(const l of LEVEL_NAMES)s.append(new Option(l,l));s.onchange=()=>on(s.value);return s}
function whoFor(k){const f=LEVELS.fit(levelsOf(k),[k.notes,...(k.changes||[]),k.g.skill].join(' . '),k.guess&&!Writer.levelsIn([k.notes,...(k.changes||[])].join(' . ')).length),d=el('div','who')
 const top=el('div','whoTop');top.append(el('b','',f?f.age.replace(/^./,c=>c.toUpperCase()):'Any age'));d.append(top)
 if(f&&f.on.length){const p=el('p');p.append(el('b','','Practises: '),f.on.map(o=>o.skill).join(', '));d.append(p);const q=el('p');q.append(el('b','','Look for: '),f.on.map(o=>o.name+' ('+o.look+')').join(', ')+'.');d.append(q)}
 {if(f&&f.guess)d.append(el('p','tip','You didn’t say who it’s for, so this is a best guess from the skills. Pick the right level here.'))
  if(f)for(const o of f.late)d.append(el('p','tip','Heads-up: '+o.name.toLowerCase()+' '+(o.from?'usually comes later than this group. The card keeps to the easiest first step.':'is not part of these lessons.')))
  const s=levelPick(f?'Change level':'Pick a level',v=>{if(v)change(k,'Make this for '+v+'. Rewrite every line, the technique and the games so they fit that level and age.',[v])});s.setAttribute('aria-label','Change the level');top.append(s)}
 return d}
// My pool: how deep it is and what is in the equipment room. Remembered on this device, sent with every game.
let pool={water:'',gear:[]};try{const p=JSON.parse(load('messPool1')||'{}');if(p&&Array.isArray(p.gear))pool={water:p.water||'',gear:p.gear.filter(n=>POOL.GEAR.some(g=>g.name===n))}}catch(e){}
function drawPool(){const box=$('poolBox');box.replaceChildren();const chip=(host,text,on,go)=>{const b=el('button','',text);b.setAttribute('aria-pressed',on);b.onclick=()=>{go();store('messPool1',pool);drawPool()};host.append(b)}
 const w=el('div','chips');box.append(el('p','','How deep is it?'),w);for(const [v,n] of [['shallow','We can stand'],['deep','Too deep to stand'],['both','Some of each']])chip(w,n,pool.water===v,()=>{pool.water=pool.water===v?'':v})
 const q=el('div','chips');box.append(el('p','','What can you use? Leave these off for the usual pool toys.'),q);for(const g of POOL.GEAR)chip(q,g.name,pool.gear.includes(g.name),()=>{pool.gear=pool.gear.includes(g.name)?pool.gear.filter(n=>n!==g.name):[...pool.gear,g.name]})
 const n=[{shallow:'can stand',deep:'deep',both:'some of each'}[pool.water],pool.gear.length>2?pool.gear.length+' things to use':pool.gear.join(' and ')].filter(Boolean).join(', ');$('poolSay').textContent=n?'🏊 My pool: '+n:'🏊 My pool: depth and equipment'}
const PICS=['🐠','🐙','🐬','🐢','🐧','🦆','🐊','🦖','🐱','🚀','🏴‍☠️','👑','🌈','⭐','🎈','🎵','❄️','🎃'],PACKS=[['Beach','🐚 🌴 ☀️ 🦀'],['Lifeguard','🛟 🦺 🌊 ⛱️'],['Space','🚀 🪐 ⭐ 🌙'],['Party','🎉 🎈 🌈 ⭐ 🎵']]
function drawPicks(k){const box=$('picks'),now=k.pic===''?'':k.pic||k.g.emoji;box.replaceChildren()
 const add=(text,on,go,words,name)=>{const b=el('button',words?'words':'',text);b.setAttribute('aria-pressed',on);if(name)b.setAttribute('aria-label',name);b.onclick=()=>{go();keep();show()};box.append(b)}
 add('🖼️ Border',now!==''&&k.frame!=='corners',()=>{k.frame='border';if(k.pic==='')delete k.pic},1);add('📐 Corners',now!==''&&k.frame==='corners',()=>{k.frame='corners';if(k.pic==='')delete k.pic},1);add('🗑 No pictures',now==='',()=>{k.pic=''},1)
 for(const [n,set] of PACKS)add(set.split(' ')[0]+' '+n,now===set,()=>{k.pic=set},1)
 for(const e of [...new Set([k.g.emoji,...PICS])])add(e,now===e,()=>{k.pic=e},0,'Decorate with '+e)}
function show(){if(!cur)return;paint($('card'),cur,true);$('who').replaceChildren(whoFor(cur));drawPicks(cur);cardFrame();$('original').textContent=[cur.notes,...(cur.changes||[]).map(x=>'Change: '+x)].join('\n\n')
 const w=cur.g.warn||[];$('heads').hidden=!w.length;$('heads').lastElementChild.textContent=w.length?'Check this one before you teach it. '+w.join(' '):'';drawSaved()}
function closePanels(){$('fixPanel').hidden=$('original').hidden=true;$('viewOriginal').setAttribute('aria-expanded',false);$('viewOriginal').textContent='View original text'}
function open(k,jump){stopReading();cur=k;closePanels();$('results').hidden=!k;$('done').hidden=!k;$('loading').hidden=true;show();drawSaved();if(k&&jump)$('results').scrollIntoView({behavior:'smooth',block:'start'})}

/* ---------- making a game ---------- */
const FISH=[[0,'🐠 Finding the fun…'],[5,'🐟 Swimming through your idea…'],[11,'🐡 Gathering the good stuff…'],[18,'🐳 Your game is taking shape…'],[30,'🐙 Still writing. Thanks for waiting!']]
let sayNow='',startAt=0
setInterval(()=>{if(!busy)return;const s=(Date.now()-startAt)/1000,m=FISH.filter(f=>s>=f[0]).pop()[1];$('loadMsg').firstElementChild.textContent=sayNow||(s<45?m+' '+Math.ceil(45-s):m)},300)
async function make(job,done){
 if(busy)return;stopReading();const my=++run;busy=true;startAt=Date.now();sayNow='';$('warn').textContent=''
 for(const b of ['make','again','fix','bin'])$(b).disabled=true
 $('results').hidden=false;$('done').hidden=true;$('loading').hidden=false;$('loadMsg').firstElementChild.textContent=FISH[0][1];$('results').scrollIntoView({behavior:'smooth',block:'start'})
 let g=null,err=null
 try{g=await Writer.write({...job,water:pool.water,gear:pool.gear,turn:games.length+run},m=>{sayNow=/busy|Trying|Fixing|Dreaming/.test(m)?m:''},()=>my===run)}catch(e){err=e}
 busy=false;for(const b of ['make','again','fix','bin'])$(b).disabled=false
 if(g){done(g);dance()}else{open(cur);const m=String(err&&err.message||'')
  $('warn').textContent=/busy/i.test(m)?'The free writer is full right now. Your words are saved. Wait a few minutes, then tap the yellow button again.':/connection|too long/i.test(m)?m+' Your words are saved. Check your internet and try again.':'Something went wrong, and your words are saved. Please try again. (Code: '+m.slice(0,140)+')'
  $('warn').scrollIntoView({behavior:'smooth',block:'center'})}
 return !!g}
$('make').onclick=async()=>{if(active){after=()=>$('make').click();active.stop();return}
 const text=notes.value.trim();if(!text){$('status').textContent='Tell me your swim game idea first.';notes.focus();return}if(busy)return
 store('messPending1',text);$('captured').textContent='✔ We captured your words. They are saved while the writer works.';$('captured').hidden=false
 const picked=$('level').value,heard=Writer.levelsIn(text),g0=picked||heard.length?'':LEVELS.guess(text),levels=picked?[picked]:heard.length?heard:g0?[g0]:[]
 const ok=await make({notes:text,levels},g=>{const k={id:Date.now()+'',notes:text,g,levels,guess:!!g0};$('level').value='';games.push(k);keep();if(notes.value.trim()===text)notes.value='';store('messPending1',null);open(k,true);$('status').textContent='Tap the microphone to make another one.'})
 $('captured').hidden=!!ok;if(!ok)$('captured').textContent='✔ Your words are saved and still in the box.'}
$('again').onclick=()=>{const k=cur;if(!k)return;const old=k.g;make({notes:[k.notes,...(k.changes||[])].join('\n'),levels:levelsOf(k),avoid:[old.point,old.game1&&old.game1.name,old.game2&&old.game2.name].filter(Boolean).join(' / ')},g=>{k.g=g;keep();open(k,true);toast('Here is another try.',9000,'Undo',()=>{k.g=old;keep();open(k)})})}
$('bin').onclick=()=>cur&&remove(cur)
$('example').onclick=()=>{const ex=['So this is for Swimmer 2. They pretend they’re rockets, they start all curled up on the wall with their feet on it, and we count down three two one blast off, and they push off in a streamline and glide to me, and then they kick back home. I’ve got noodles and a few hoops.','Preschool 3, they’re little seeds. They sit on the edge and they’re planted, and it rains, I sprinkle the watering can on them, and then they grow and jump in and I catch them. I want them to be trees at the end, floating on their backs with their branches out.','Swimmer 5 eggbeater. They’re waiters in a restaurant and they have to carry a flutter board like a tray with a ring on top and not drop it, and I’m the picky customer.'],i=ex.indexOf(notes.value);notes.value=ex[(i+1)%ex.length];notes.dispatchEvent(new Event('input'))}
{const old=load('messPending1');if(old){notes.value=old;$('captured').textContent='✔ Your last idea was saved before the writer finished. It is back in the box.';$('captured').hidden=false}}
notes.oninput=()=>{if(!notes.value.trim())$('captured').hidden=true;grow()}
// The level box above the yellow button says what was heard, or what the skills suggest.
{const s=levelPick('',()=>{});s.id='level';s.setAttribute('aria-label','Who is this for?');$('levelRow').append(s)
 setInterval(()=>{const t=notes.value,h=Writer.levelsIn(t),g=h.length?'':LEVELS.guess(t),w=h.length?h.join(' and ')+' (from your words)':g?g+' (best guess)':'Say it, or pick one';if(s.options[0].text!==w)s.options[0].text=w},500)}
function grow(){if(notes.scrollHeight>notes.clientHeight+2)notes.style.height=Math.min(notes.scrollHeight+6,innerHeight*.6)+'px'}

/* ---------- edit by voice, original text ---------- */
$('fix').onclick=()=>{if(active){active.stop();return}$('fixPanel').hidden=false;$('fixText').value='';$('fixMsg').textContent='';dictate($('fixText'),$('fixMsg'),()=>applyFix())}
$('fixNo').onclick=()=>{after=null;if(active){active.quiet=true;active.stop()}$('fixPanel').hidden=true}
$('fixGo').onclick=()=>{if(active){after=applyFix;active.stop()}else applyFix()}
function applyFix(){const k=cur,t=$('fixText').value.trim();if(!k||!t||$('fixPanel').hidden)return
 const lv=Writer.levelsIn(t);change(k,t,lv.length?lv:levelsOf(k)).then(ok=>{if(!ok){$('fixPanel').hidden=false;$('fixText').value=t}})}
function change(k,t,levels){if(busy)return Promise.resolve(false)
 const old=k.g,was=k.changes||[],wl=k.levels,wg=k.guess;return make({notes:k.notes,levels,current:{...old,warn:undefined},change:t,said:was.join(' ')},g=>{Object.assign(k,{g,levels,guess:wg&&levels===wl,changes:[...was,t]});keep();open(k,true);toast('Changed.',9000,'Undo',()=>{Object.assign(k,{g:old,changes:was,levels:wl,guess:wg});keep();open(k)})})}
$('viewOriginal').onclick=()=>{const o=$('original');o.hidden=!o.hidden;$('viewOriginal').setAttribute('aria-expanded',!o.hidden);$('viewOriginal').textContent=o.hidden?'View original text':'Hide original text'}

/* ---------- microphone: the browser's own speech-to-text, or a recording the helper writes down ---------- */
let active=null,after=null,forceRec=false
const SR=window.SpeechRecognition||window.webkitSpeechRecognition,canRec=()=>!!(window.MediaRecorder&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)
$('mic').onclick=()=>{if(active){active.stop();return}if(!busy)dictate(notes,$('status'))}
// Some phones send each piece as "everything so far". A piece that starts with the one before it replaces it, so words never double.
function joinHeard(list){const out=[];for(let t of list){t=t.trim();if(!t)continue;const p=out[out.length-1];if(p&&t.toLowerCase().startsWith(p.toLowerCase()))out[out.length-1]=t;else out.push(t)}return out.join(' ')}
function ended(target,st,heard,done){active=null;$('mic').classList.remove('on');grow();const a=after;after=null
 if(heard&&target===notes)st.textContent='Got it. Tap to keep talking, or fix the words in the box.'
 if(a&&target.value.trim())a();else if(heard&&done)done()}
function dictate(target,st,done){
 if((!SR||forceRec)&&canRec())return record(target,st,done)
 if(!SR){st.textContent='This browser has no voice typing. Use the microphone on your keyboard, or type.';target.focus();return}
 const rec=new SR,pre=target.value.trim();let failed='',heard=''
 rec.lang='en-CA';rec.continuous=true;rec.interimResults=true
 rec.onstart=()=>{st.textContent='Listening… tap again to stop.';if(target===notes)$('mic').classList.add('on')}
 rec.onresult=e=>{heard=joinHeard(Array.from(e.results,r=>r[0].transcript));target.value=[pre,heard].filter(Boolean).join(' ');if(target===notes)grow();target.scrollTop=target.scrollHeight}
 rec.onerror=e=>{failed=e.error}
 rec.onend=()=>{const q=active&&active.quiet
  if(!heard&&failed&&failed!=='aborted'){st.textContent=failed==='not-allowed'?'The microphone is blocked. Allow it for this page, then tap again.':failed==='no-speech'?'No words were heard. Tap the microphone and try again.':canRec()?'Tap the microphone again. It will record your voice this time.':'The microphone did not start. Please type.';if(!/not-allowed|no-speech/.test(failed))forceRec=true}
  else if(!heard)st.textContent='No words were heard. Tap the microphone and try again.'
  ended(target,st,!!heard&&!q,done)}
 active={stop:()=>{try{rec.stop()}catch(e){}}}
 try{rec.start()}catch(e){active=null;st.textContent='The microphone did not start. Please type.'}}
async function record(target,st,done){
 let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){st.textContent='The microphone is blocked. Allow it for this page, then tap again.';return}
 const pre=target.value.trim(),parts=[],jobs=[],t0=Date.now();let stopped=false,rec=null,cut=0,err=''
 const heard=()=>parts.filter(x=>x.trim()).join(' '),showIt=()=>{target.value=[pre,heard()].filter(Boolean).join(' ')+(stopped?'':' …');if(target===notes)grow();target.scrollTop=target.scrollHeight}
 async function send(blob,type,i){try{const b64=await new Promise((ok,no)=>{const f=new FileReader;f.onload=()=>ok(String(f.result).split(',')[1]||'');f.onerror=no;f.readAsDataURL(blob)})
   parts[i]=(await Writer.hear(b64,type,'A Canadian swim instructor describing a swim game. Swimmer 1, Preschool, Parent and Tot, whip kick, flutter kick, eggbeater, breaststroke, front crawl, back crawl, tread water, streamline, noodle, flutter board, metres. '+heard().slice(-200))).trim().replace(/^(?:thank you\.?|you|\.)$/i,'')}catch(e){err=/Unexpected/.test(e.message)?'Voice on this browser needs a helper update first. Please type for now.':e.message}showIt()}
 function piece(){const chunks=[],i=parts.length;parts.push('');const r=rec=new MediaRecorder(stream);r.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)}
  r.onstop=()=>{const type=r.mimeType||'audio/webm',b=new Blob(chunks,{type});if(b.size>800)jobs.push(send(b,type,i));if(!stopped&&Date.now()-t0<600000)piece();else finish()}
  r.start();cut=setTimeout(()=>{if(r.state!=='inactive')r.stop()},6000)}
 async function finish(){if(finish.did)return;finish.did=1;stopped=true;clearTimeout(cut);clearInterval(tick);stream.getTracks().forEach(t=>t.stop());const q=active&&active.quiet;$('mic').classList.remove('on');st.textContent='Writing down the last words…';await Promise.all(jobs);showIt();const h=heard();if(!h)st.textContent=err||'No words were heard. Tap the microphone and try again.';ended(target,st,!!h&&!q,done)}
 const tick=setInterval(()=>{const s=Math.floor((Date.now()-t0)/1000);st.textContent='Recording… tap again to stop. '+Math.floor(s/60)+':'+String(s%60).padStart(2,'0')},500)
 if(target===notes)$('mic').classList.add('on')
 active={stop:()=>{stopped=true;clearTimeout(cut);if(rec&&rec.state!=='inactive')rec.stop();else finish()}};piece()}

/* ---------- listen ---------- */
let reading=0
if(!('speechSynthesis' in window))$('listen').hidden=true
function stopReading(){reading++;try{speechSynthesis.cancel()}catch(e){}$('listen').setAttribute('aria-pressed',false);$('listen').textContent='🔊 Listen';for(const e of document.querySelectorAll('#card .reading'))e.classList.remove('reading')}
$('listen').onclick=async()=>{if($('listen').getAttribute('aria-pressed')==='true'){stopReading();return}stopReading();const my=reading;$('listen').setAttribute('aria-pressed',true);$('listen').textContent='■ Stop'
 const vs=speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)),sc=v=>(/natural|neural/i.test(v.name)?8:0)+(/en[-_]CA/i.test(v.lang)?4:0),v=vs.sort((a,b)=>sc(b)-sc(a))[0]
 for(const p of $('card').querySelectorAll('h2,p')){if(my!==reading)return;p.classList.add('reading');p.scrollIntoView({block:'nearest',behavior:'smooth'})
  await new Promise(ok=>{const u=new SpeechSynthesisUtterance(p.textContent.replace(/[“”"()\[\]•]/g,' '));if(v)u.voice=v;u.lang=v?v.lang:'en-CA';u.onend=u.onerror=ok;speechSynthesis.speak(u)});p.classList.remove('reading')}
 if(my===reading)stopReading()}
addEventListener('pagehide',()=>{try{speechSynthesis.cancel()}catch(e){}})

/* ---------- copy, email, print ---------- */
function copyNow(){const h=html(cur.g),t=plain(cur.g);let ok=false;const on=e=>{e.clipboardData.setData('text/html',h);e.clipboardData.setData('text/plain',t);e.preventDefault();ok=true}
 document.addEventListener('copy',on,true);const a=el('textarea');a.value=t;a.style.cssText='position:fixed;left:-99px;top:0;opacity:0';document.body.append(a);a.select();try{document.execCommand('copy')}catch(e){}a.remove();document.removeEventListener('copy',on,true)
 if(!ok&&navigator.clipboard){navigator.clipboard.writeText(t).catch(()=>{});ok=true}return ok}
$('copy').onclick=()=>toast(copyNow()?'Copied. Paste it into a Doc or a message.':'Could not copy. Select the words and copy by hand.')
$('email').onclick=async()=>{const t=plain(cur.g),title='Swim game: '+cur.g.title
 if(navigator.share){try{await navigator.share({title,text:t});return}catch(e){if(e&&e.name==='AbortError')return}}
 copyNow();const a=el('a');a.href='mailto:?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(t.slice(0,1800)+(t.length>1800?'\n\n(The rest is copied. Paste it here.)':''));document.body.append(a);a.click();a.remove();toast('Opening your mail app. The game is copied too, so you can paste it into any email.',9000)}
// One letter page: 12 point if it fits, then smaller, never under 9.
function buildPrint(){const p=$('printCard');if(!cur)return;p.className='';paint(p,cur,false);p.style.cssText='display:block;visibility:hidden;position:absolute;left:0;top:0;width:8.1in;height:auto'
 let pt=12;for(;pt>=9;pt-=.5){p.style.fontSize=pt+'pt';if(p.getBoundingClientRect().height<=10.5*96)break}
 const long=pt<9;p.style.cssText='font-size:'+(long?9:pt)+'pt';if(long)p.className='long';else frame(p,cur,8.1*96,10.5*96,23)}
addEventListener('beforeprint',buildPrint)
$('print').onclick=$('pdf').onclick=e=>{toast(e.currentTarget.id==='pdf'?'Pick “Save as PDF” as the printer. Choose Letter, Scale 100.':'Opening print. Choose Letter, Scale 100.',8000);setTimeout(()=>window.print(),80)}

/* ---------- bubbles in the background, with ideas on them ---------- */
let bub=null,freeLevel=''
try{bub=window.bub=Bubbles.create($('bubbles'),{background:false,sound:true,volume:.2,maxBubbles:30,tapToPop:false});bub.warm(20)
 addEventListener('pointerdown',e=>{const t=e.target;if(t.closest&&t.closest('button,a,input,textarea,.panel,#gameBar,#beatWrap,#toast,[contenteditable]'))return;bub.unlockAudio();popped(bub.popAt(e.clientX,e.clientY))})}catch(e){}
const levelsOf=k=>{if(k.levels)return k.levels;for(const t of [k.notes,...(k.changes||[])].reverse()){const l=Writer.levelsIn(t);if(l.length)return l}return []}
function ideaLevels(){let o=$('level').value?[$('level').value]:Writer.levelsIn(notes.value);if(!o.length&&cur)o=levelsOf(cur);if(!o.length&&gameOn&&freeLevel)o=[freeLevel];return o}
let turn=0
setInterval(()=>{if(!bub||document.hidden)return;const levels=ideaLevels()
 for(const x of bub.bubbles){if(!levels.length){if(x.idea&&!x.bad)x.idea='';continue}
  if(x.k==='sm'||x.k==='blorp'||x.r<34||x.bad||(x.idea&&levels.includes(x.ideaLevel)))continue
  const shown=new Set(bub.bubbles.map(y=>y.idea).filter(Boolean));x.idea=''
  for(let n=0;n<12&&!x.idea;n++){const L=levels[Math.floor(turn/2)%levels.length],small=IDEAS.smallIdeas[L]||[],us=small.length&&turn%2===1,list=us?small:IDEAS.bigIdeas[L]||[],w=list[Math.floor(turn/(2*levels.length))%list.length];turn++;if(w&&!shown.has(w)){x.idea=w;x.ideaSmall=!!us;x.ideaLevel=L}}}},600)
const els=new Map(),fs=x=>Math.max(8,x.r*(x.idea.length>22?.2:.24))
function ideaDraw(){requestAnimationFrame(ideaDraw);if(!bub||document.hidden)return;const live=new Set(),layer=$('ideaLayer')
 for(const x of bub.bubbles){if(!x.idea||x.k==='blorp')continue;live.add(x);let d=els.get(x);if(!d){d=el('div');layer.append(d);els.set(x,d)}
  if(d.textContent!==x.idea)d.textContent=x.idea;const w=x.r*1.5;d.style.width=d.style.height=w+'px';d.style.fontSize=fs(x)+'px';d.style.transform='translate('+(x.x-w/2)+'px,'+(x.y-w/2)+'px)';d.style.opacity=x.ideaSmall?Math.min(.75,x.a*1.3):x.a}
 for(const [x,d] of els)if(!live.has(x)){d.remove();els.delete(x)}
 if($('loading').hidden||$('results').hidden)return
 // the game being written is a window: the real background shows through it
 const w=$('windowC'),r=w.getBoundingClientRect(),cv=$('bubbles'),sx=cv.width/(cv.clientWidth||1),dpr=Math.min(2,devicePixelRatio||1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(!W)return
 if(w.width!==W||w.height!==H){w.width=W;w.height=H}const g=w.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);try{g.drawImage(cv,r.left*sx,r.top*sx,r.width*sx,r.height*sx,0,0,W,H)}catch(e){}
 g.setTransform(dpr,0,0,dpr,0,0);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.shadowColor='#023a5c';g.shadowBlur=4
 for(const x of live){const f=fs(x),max=x.r*1.5,out=[];let l='';g.font='800 '+f+'px N,Arial,sans-serif';for(const q of x.idea.split(' ')){const t=l?l+' '+q:q;if(l&&g.measureText(t).width>max){out.push(l);l=q}else l=t}out.push(l);g.globalAlpha=x.ideaSmall?.75*x.a:x.a;out.forEach((t,i)=>g.fillText(t,x.x-r.left,x.y-r.top+(i-(out.length-1)/2)*f*1.08))}g.globalAlpha=1}
requestAnimationFrame(ideaDraw)

/* ---------- the octopus writes the game, and dances when it is done ---------- */
const oct=window.Emoji3D?Emoji3D.friend('🐙'):null;let octT=0,spin=0,spot=null
;(function(){const cv=$('octo');if(!oct)return
 requestAnimationFrame(function f(t){requestAnimationFrame(f);const dt=Math.min(.05,(t-octT)/1000||0);octT=t;if($('loading').hidden||$('results').hidden||document.hidden){spot=null;return}
  const r=cv.getBoundingClientRect(),dpr=window.devicePixelRatio||1,W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);if(!W)return;if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
  const g=cv.getContext('2d'),w=r.width,h=r.height-36,size=62,e=(Date.now()-startAt)/1000,rows=[.34,.64,.94],per=3.4,k=Math.floor(e/per)%4,u=(e%per)/per,x0=w*.06,x1=w*.94-size*1.2,wig=(x,y)=>y-size*.07+Math.sin(x*.33)*size*.06+Math.sin(x*.9)*size*.03
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,W,H);g.setTransform(dpr,0,0,dpr,0,0);g.lineWidth=2;g.lineCap='round';g.strokeStyle='#ffffffd0'
  rows.forEach((y,i)=>{const end=i<k?x1:i===k?x0+(x1-x0)*u:x0;if(end<=x0+1)return;g.globalAlpha=k===3?1-u:1;g.beginPath();for(let x=x0;x<=end;x+=2)g.lineTo(x,wig(x,h*y));g.stroke()});g.globalAlpha=1
  const back=k===3,tx=back?x1-(x1-x0)*u:x0+(x1-x0)*u,by=h*rows[back?Math.round(2*(1-u)):k],ox=tx+size*.62,oy=by+size*.12
  oct.tick(dt,e*2.4,'none');spin=Math.max(0,spin-dt*7);oct.extraSpin=spin;oct.draw(g,ox,oy,size,size/1.1,{ink:1.6})
  g.setTransform(dpr,0,0,dpr,0,0);g.font=Math.round(size*.46)+'px '+EMO;g.textAlign='left';g.fillText('✏️',tx-1,wig(tx,by)+2+(back?0:Math.sin(e*21)*1.2)-(oct.up||0)*size/1.1);spot={x:r.left+ox,y:r.top+oy-size*.5}})
 $('loading').addEventListener('pointerdown',e=>{if(spot&&Math.hypot(e.clientX-spot.x,e.clientY-spot.y)<50){oct.hop(1);spin=Math.PI*2}})})()
function octoShow(cv,until){const o=Emoji3D.friend('🐙');let last=0,hop=0;(function f(t){if(!until()){cv.getContext('2d').clearRect(0,0,260,240);return}requestAnimationFrame(f);const dt=Math.min(.05,(t-last)/1000||0);last=t;const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,260,240);if(t>hop){o.hop(1);hop=t+1300}o.tick(dt,t/1000*3.2,'roof');o.draw(g,130,214,112,102,{ink:1.6});g.setTransform(1,0,0,1,0,0);g.font='44px '+EMO;g.textAlign='center';g.fillText('✨',224,60+Math.cos(t/110)*8);g.fillText('✨',36,80+Math.sin(t/120)*8)})(performance.now())}
function dance(){if(!oct||$('beatWrap').classList.contains('on'))return;const c=el('canvas');c.width=260;c.height=240;c.style.cssText='position:absolute;left:50%;top:40px;width:120px;margin-left:-60px;pointer-events:none;z-index:3';$('results').style.position='relative';$('results').append(c);const end=Date.now()+1900;octoShow(c,()=>Date.now()<end);setTimeout(()=>c.remove(),2000)}

/* ---------- Bubble Pop: pop the wrong cues, leave the good ones ---------- */
let gameOn=false,free=false,good=0,oops=0,said='',asked=false,nope=false
const bar=$('gameBar'),spinEl=bar.querySelector('.spin')
function barSet(msg,ask){$('gameMsg').textContent=msg;$('gameYes').hidden=$('gameBeat').hidden=!ask;$('gameNo').hidden=!ask&&!gameOn;$('gameNo').textContent=gameOn?'Stop':'No';$('gameSnd').hidden=!gameOn;$('gameSnd').textContent=gameTune.quiet()?'🔇':'🔊';spinEl.hidden=!busy;bar.classList.add('on')}
const score=()=>barSet((busy?'Still writing. ':'')+(said||'Pop the BAD cues, leave the good ones.')+' Score: '+(good-oops),false)
function startGame(){if(gameOn||!bub)return;free=!busy;gameOn=true;good=oops=0;said='';const all=Object.keys(IDEAS.smallIdeas);freeLevel=all[Math.floor(Math.random()*all.length)];document.body.classList.add('gaming');try{bub.unlockAudio();gameTune.play()}catch(e){}score()}
function endGame(win){if(!gameOn)return;gameOn=false;document.body.classList.remove('gaming');try{gameTune.stop(win)}catch(e){}
 bub.bubbles.filter(x=>x.bad).forEach((x,i)=>setTimeout(()=>{x.bad=false;x.idea='';bub.pop(x)},90*i))
 if(win){barSet('Your game is ready! Score: '+(good-oops)+'.',false);setTimeout(()=>{if(!gameOn&&!busy)bar.classList.remove('on')},3500)}else bar.classList.remove('on')}
function popped(x){if(!gameOn||!x||!x.idea)return;if(x.bad){good++;said='“'+x.idea+'” is out. '+(IDEAS.badFix[x.idea]||'')}else{oops++;said='“'+x.idea+'” was a good one.';gameTune.oops()}gameTune.level(Math.floor(Math.max(0,good-oops)/3));score()}
$('gameYes').onclick=$('playPop').onclick=startGame
$('gameNo').onclick=()=>{nope=true;if(gameOn)endGame(false);else bar.classList.remove('on')}
$('gameSnd').onclick=()=>{gameTune.toggle(gameOn);score()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)gameTune.stop();else if(gameOn)gameTune.play()})
let badTurn=0
setInterval(()=>{const beat=$('beatWrap').classList.contains('on')
 if(!busy){asked=nope=false;if(gameOn&&!free)endGame(true);else if(!gameOn&&!$('gameYes').hidden)bar.classList.remove('on')}
 else if(!gameOn&&!nope&&!asked&&!beat&&Date.now()-startAt>3000){asked=true;barSet('Waiting on the writer. Play a mini game while you wait?',true)}
 if(!gameOn)return;if(free&&busy)free=false
 const L=ideaLevels(),pool=[...new Set(L.flatMap(l=>IDEAS.bad[l]||[]))],big=bub.bubbles.filter(x=>x.k!=='sm'&&x.k!=='blorp'&&x.r>=34),bad=big.filter(x=>x.bad);if(!pool.length||bad.length>=Math.max(2,Math.ceil(big.length*.4)))return
 const shown=new Set(bub.bubbles.map(x=>x.idea)),rest=big.filter(x=>!x.bad),x=rest[Math.floor(Math.random()*rest.length)];for(let t=0;x&&t<pool.length;t++){const c=pool[(badTurn+t)%pool.length];if(!shown.has(c)){Object.assign(x,{idea:c,bad:true,ideaSmall:false,ideaLevel:L[0],a:1});badTurn+=t+1;break}}},700)
setInterval(()=>{if(!gameOn)return;const m=Math.min(78,Math.max(58,innerWidth*.15));for(const x of bub.bubbles)if(x.idea&&x.r<m)x.r=Math.min(m,x.r+1.5)},100)

/* ---------- Stroke Beat, over the page ---------- */
let beatBox=null,wasBusy=false
function beatOpen(){if(gameOn)endGame(false);asked=nope=true;bar.classList.remove('on');stopReading();if(!beatBox){beatBox=el('iframe');beatBox.title='Stroke Beat';beatBox.allow='autoplay';beatBox.src='../sandwich/strokebeat.html?v=1';$('beatWrap').prepend(beatBox)}
 wasBusy=busy;$('beatWrap').classList.add('on');document.body.classList.add('gaming');document.body.style.overflow='hidden';beatTick()}
function beatClose(){$('beatWrap').classList.remove('on');$('beatDone').classList.remove('on');document.body.classList.remove('gaming');document.body.style.overflow='';if(beatBox){beatBox.remove();beatBox=null}}
function beatTick(){if(!$('beatWrap').classList.contains('on'))return;$('beatTop').querySelector('.spin').hidden=!busy;$('beatMsg').textContent=busy?'Still writing your game…':wasBusy?($('warn').textContent?'The writer needs another try':'Your game is ready!'):'Stroke Beat'
 if(busy){wasBusy=true;$('beatDone').classList.remove('on')}else if(wasBusy&&!$('warn').textContent&&!$('beatDone').classList.contains('on')&&oct){$('beatDone').classList.add('on');octoShow($('beatDone').querySelector('canvas'),()=>$('beatDone').classList.contains('on'))}}
setInterval(beatTick,500);$('playBeat').onclick=$('gameBeat').onclick=beatOpen;$('beatClose').onclick=$('beatDone').onclick=beatClose

/* ---------- the page notices when a newer version is out ---------- */
async function check(){try{const r=await fetch('version.txt?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const n=parseInt(await r.text(),10);if(!(n>VERSION))return
  const go=()=>location.replace(location.pathname+'?v='+n);if(!cur&&!notes.value.trim()&&!busy&&!gameOn&&!active&&new URLSearchParams(location.search).get('v')!==String(n))go();else if(!busy&&!gameOn)toast('A newer version is ready.',0,'Update now',()=>{if(notes.value.trim())store('messPending1',notes.value);go()})}catch(e){}}
setTimeout(check,1500);setInterval(()=>{if(!document.hidden)check()},60000)
drawPool();drawSaved();grow()
})()
