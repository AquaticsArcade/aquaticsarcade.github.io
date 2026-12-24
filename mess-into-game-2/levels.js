// The level and age chart. Each skill lists the first level that teaches it, and what to look for at that level.
// Built from the Swim for Life guide, in our own words. T is Parent and Tot, P is Preschool, S is Swimmer, A is Adult.
window.LEVELS=(function(){
'use strict'
const BANDS={
 T:{age:'babies and toddlers with a caregiver',rules:'A caregiver holds each little one the whole time, face to face. Speak to the caregivers. Use songs, splashing, reaching and gentle surprises. One tiny step at a time. Nobody goes under without being ready.'},
 P:{age:'about ages 3 to 5',rules:'Ages 3 to 5. One short instruction at a time, words a three year old knows, script lines of about ten words or fewer. Lots of pretend. Change something often, keep them moving because they get cold and tired quickly. Floppy arms and small hands, so no fiddly equipment and nothing to balance. No scores, no counting past five, no rules to remember.'},
 S1:{age:'about ages 5 to 8, new swimmers',rules:'School age beginners. Action packed, with simple rules of two steps at most. Short attention, so everyone starts quickly and goes often. A class can win together.'},
 S2:{age:'about ages 7 to 10, building strokes',rules:'School age swimmers who are learning strokes. Small challenges with a real technique job in them. Nothing babyish: no nap time, nursery rhymes or teddy bears.'},
 S3:{age:'about ages 8 and up, strong swimmers',rules:'Strong, older swimmers. Plain sport words and a real physical challenge that technique solves. No pretend shows or roles unless the instructor says one. Never babyish: no nap time, nursery rhymes, teddy bears or little animals.'},
 A:{age:'teens and adults',rules:'Teens and adults. Say why the skill matters. Playful and funny, never childish or embarrassing. Nobody has to perform alone. Nothing babyish.'}}
const bandOf=l=>/^Parent/.test(l)?'T':/^Pre/.test(l)?'P':/^(?:Adult|Fitness)/.test(l)?'A':/[12]$/.test(l)?'S1':/[34]$/.test(l)?'S2':'S3'
const track=l=>/^Parent/.test(l)?'T':/^Pre/.test(l)?'P':/^(?:Adult|Fitness)/.test(l)?'A':'S',num=l=>+(/\d/.exec(l)||[3])[0]
const NAME={T:'Parent and Tot ',P:'Preschool ',S:'Swimmer ',A:'Adult '}
// name, how it is said, first level in each track, what to look for, words that find it in the level's skill list
const SKILLS=[
 ['Bubbles and going under',/\bbubbles?\b|\bbobs?\b|\bbobbing\b|\bblow(?:s|ing)?\b|\bsubmerg\w*|\bface in\b|\bgo(?:es|ing)? under\b|\bopen (?:their|your|his|her) eyes\b|\beyes (?:open )?under ?water/i,{T:1,P:1,S:1,A:1},'the face goes right in and the air comes out underwater, calmly',/bubbles|bobs|under$|face/i],
 ['Floats',/\bfloat(?:s|ing)?\b(?! toy| ring| object)|\bstarfish\b|\bjellyfish\b/i,{T:1,P:1,S:1,A:1},'face in on the front, ears in on the back, relaxed, and they recover by themselves',/float/i],
 ['Glides',/\bstreamlin\w*|(?<!side )\bglid(?:e|es|ing)\b|\bpush(?:es|ing)? off\b|\btorpedo\w*/i,{P:1,S:1,A:1},'long body, arms past the head, face in on the front or ears in on the back, and they travel before they kick',/glide/i],
 ['Rolling over',/\broll(?:s|ing)? ?-?(?:overs?|to|onto|from)\b|\bpancake flip|\bflip over\b/i,{P:2,S:1,A:1},'a calm roll that stays flat on the water, front to back and back to front',/^roll|, roll/i],
 ['Flutter kick',/\bflutter kick\w*|\bflutter\b(?! ?board)/i,{T:2,P:2,S:1,A:1},'legs take turns, a steady rhythm from the hips, relaxed feet',/flutter|kick sets|kicking/i],
 ['Jump entries',/\bjump(?:s|ing)? (?:in|off|into|from)\b|\bjump entr\w*/i,{T:3,P:1,S:1,A:1},'feet go first and they come back up in control',/jump/i],
 ['Side glide',/\bside glid\w*/i,{P:4,S:1,A:1},'on the side, bottom arm long, top arm along the body, head resting on the arm',/side glide|glides/i],
 ['Picking up from the bottom',/\b(?:pick\w*|grab\w*|collect\w*|get\w*|fetch\w*)[^.!?]{0,30}(?:off|from) the bottom\b|\b(?:to|on) the bottom\b/i,{T:3,P:3,S:2,A:1},'face in, hands do the grabbing, and it comes up to the surface',/bottom|pick up/i],
 ['Sideways entry',/\bsideways entr\w*/i,{P:3,S:2,A:1},'arms protect the head and they come back up in control',/sideways/i],
 ['Treading water',/\btread\w*/i,{P:4,S:1,A:1},'upright, mouth and nose above the water, sweeping hands and a kick that never stops',/tread/i],
 ['Front crawl',/\bfront crawl\b|\bfreestyle\b|\bside breath\w*|\bbreath\w* to the side\b/i,{P:4,S:1,A:1},'on the front, arms take turns, steady flutter kick, and air goes out underwater',/front crawl|front and back crawl|^crawl/i],
 ['Back crawl',/\bback crawl\b|(?<!elementary )\bbackstroke\b/i,{P:5,S:2,A:1},'on the back, arms take turns, steady flutter kick near the top, relaxed breathing',/back crawl|^crawl/i],
 ['Whip kick',/\bwhip kick\w*/i,{P:5,S:2,A:1},'both legs do the same thing together, heels come up, feet wider than knees',/whip/i],
 ['Forward roll entry',/\bforward roll\w*/i,{P:5,S:3,A:2},'a controlled roll in and back up to the surface',/forward roll/i],
 ['Handstands',/\bhand ?stand\w*/i,{S:3,A:2},'hands on the bottom, feet off the bottom, head all the way under',/handstand/i],
 ['Somersaults',/\bsomersault\w*/i,{S:3,A:2},'a full head over heels turn',/somersault/i],
 ['Dives',/\b(?:kneeling|standing|shallow) div\w*|\bdiv(?:e|es|ing) (?:in|entry|off)\b|(?<!\b(?:surface|duck|dolphin|porpoise|first|scuba|free|no) )\b(?:div(?:es|ing)|(?:to|a|their) dive)\b(?= *(?:$|[,.;]|with\b|then\b|for (?:my |a )?(?:swimmer|adult|preschool)|(?:and|or) (?!(?:pick|grab|get|collect|fetch|find|bring|rings?|touch))))/i,{S:3,A:2},'a controlled head first entry in deep water, and back up to the surface',/dive/i],
 ['Breaststroke',/\bbreast ?stroke\b/i,{S:4,A:2},'elbows higher than hands, both sides match, then kick, stretch, pull and breathe',/breaststroke/i],
 ['Underwater swim',/\bswim\w* under ?water\b|\bunderwater swim\w*/i,{S:4,A:2},'the whole body stays under the whole way',/underwater/i],
 ['Eggbeater',/\begg ?beat\w*/i,{S:5,A:3},'knees apart, feet wider than knees, and the legs take turns: back, side, front',/eggbeater|legs-only/i],
 ['Head-up front crawl',/(?<!\b(?:lift|pick|pok|pull|bring|rais|pop|com)\w* (?:\w+ ){0,2})\bheads?[- ]up\b[^.!?]{0,20}\b(?:crawl|swim(?!mers?\b))/i,{S:5,A:3},'eyes stay above the water',/head-up/i],
 ['Scissor kick',/\bscissors? kick\w*/i,{S:6,A:3},'on the side, one leg forward and one back, then squeeze together',/scissor/i],
 ['Stride entry',/\bstride (?:entr|jump)\w*/i,{S:6,A:3},'feet first, and the head stays above the water',/stride/i],
 ['Compact jump',/\bcompact jump\w*/i,{S:6,A:3},'straight up and down, legs crossed, arms tight, airway protected',/compact/i],
 ['Butterfly',/\bbutterfly (?:stroke|kick|arms?)\b|\bdolphin kick\w*|\bswim\w* butterfly\b/i,{},'',/^$/]
].map(([name,re,at,look,find])=>({name,re,at,look,find}))
// The farthest one swim goes at each level, in metres.
const FAR={P:[3,5,5,7,10],S:[5,15,25,50,75,100],A:[15,50,100],T:[3,3,3]}
const inText=t=>SKILLS.filter(s=>s.re.test(t)||(s.name==='Flutter kick'&&/(?<!\b(?:whip|scissors?|dolphin|butterfly|breaststroke|egg ?beater) )\bkick(?!board)/i.test(t)))
const taught=(s,l)=>s.at[track(l)]!=null&&s.at[track(l)]<=num(l)
const first=(s,l)=>{const t=track(l),k=s.at[t]!=null?t:s.at.S!=null?'S':null;return k?NAME[k]+s.at[k]:''}
// An age only counts when somebody says one. Gives the band to write for, or nothing.
function ageSaid(t){const n=[...String(t).toLowerCase().replace(/\b(three|four|five|six|seven|eight|nine|ten)\b/g,w=>({three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10})[w]).matchAll(/\b(\d{1,2})(?:\s*(?:to|and|or|-|\/)\s*\d{1,2})?[ -]?(?:years?[ -]olds?|yrs?\b)|\bages?\s+(\d{1,2})\b/g)].map(m=>+(m[1]||m[2]))[0]
 if(/\b(?:parent and tot|babies|baby class|toddlers?)\b/i.test(t)||n<3)return 'T';if(/\bpre-?school\w*|\blittle ones\b/i.test(t)||n<6)return 'P';if(/\b(?:adults?|grown-?ups?|seniors?|teens?|teenagers?)\b/i.test(t)||n>12)return 'A';return n?'S2':''}
// Nobody said an age or a level: the hardest skill says how far along they are, and very little-kid words say they are small.
function sense(t){if(/\b(?:nap ?time|nursery|teddy|itsy|tot dock|twinkle|wheels on the bus)\b/i.test(t)&&!SKILLS.some(s=>s.at.S>2&&s.re.test(t)))return 'P';const n=Math.max(0,...inText(t).map(s=>s.at.S||0));return !n?'':n<=2?'S1':n<=4?'S2':'S3'}
// What the card says about its level: age, the skills from the level's own list, what to look for, and a heads-up when it does not fit.
function fit(levels,text){if(!levels.length)return null
 const mine=inText(text),low=levels[0],list=levels.flatMap(l=>(IDEAS.bigIdeas[l]||[])),on=[],late=[]
 for(const s of mine){const ok=levels.filter(l=>taught(s,l));if(ok.length){const hit=list.find(x=>s.find.test(x)&&!on.some(o=>o.skill===x));on.push({name:s.name,skill:hit||s.name,look:s.look})}
  else late.push({name:s.name,from:first(s,low)})}
 return {levels,age:[...new Set(levels.map(l=>BANDS[bandOf(l)].age))].join('; '),on:on.slice(0,3),late}}
const far=levels=>Math.max(...levels.map(l=>l==='Fitness Swimmer'?300:(FAR[track(l)]||[])[num(l)-1]||400))
const at=n=>{const s=SKILLS.find(x=>x.name===n);return s&&s.at.S||0}
return {at,BANDS,SKILLS,bandOf,track,inText,taught,first,ageSaid,sense,fit,far}
})()
