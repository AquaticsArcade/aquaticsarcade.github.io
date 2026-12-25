// The pool scene. For a note the page has no ready made card for, this file works in one fixed order:
//   1. hear   what the instructor said becomes facts (who, how many, how old, what gear, how deep, what stays put)
//   2. plan   the free writer fills in a plan: who does what, from where to where, step by step
//   3. walk   the plan is checked for two rounds, against the facts, before any card exists
//   4. write  the card is written from the plan, and nothing edits it afterwards
// A plan that fails goes back with the exact reasons. A plan that still fails is never shown as a finished card.
window.SCENE=(function(){
'use strict'
const NUMS=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty']
const say=n=>NUMS[n]||String(n),Cap=t=>String(t||'').replace(/^(["“(]*)([a-z])/,(m,a,b)=>a+b.toUpperCase()),end=t=>{t=String(t||'').trim();return t&&!/[.!?]["”)]?$/.test(t)?t+'.':t}
// number words become digits, plurals too: "swimmer threes" is swimmer 3
const digits=t=>String(t||'').toLowerCase().replace(/[’]/g,"'").replace(/\b([a-z]+)\b/g,(m,w)=>{let i=NUMS.indexOf(w);if(i<1)i=NUMS.indexOf(w.replace(/s$/,''));if(i<1)i=NUMS.indexOf(w.replace(/es$/,''));return i>0?String(i):m})
const PEOPLE='(?:swimmers?|kids|children|people|adults|grown-?ups?|parents|caregivers|babies|toddlers|tots|little ones|students|teens|teenagers|girls|boys)'
const ADJ='(?:(?:strong|brand|new|nervous|shy|little|older|younger|beginner|confident|tired|wild|big|small|scared|excited|great|good|really|very|of|the|my) ){0,3}'
const TRAVEL=/\b(?:swim(?!mer)\w*|lengths?|laps?|across|met(?:re|er)s?|far wall|push\w* off|there and back|other (?:side|end|wall)|come back|walk\w*|move sideways|jump\w*|div(?:e|es|ing))\b/i
const NOT=/\b(?:no|not|never|nobody|no one|without|don't|dont|don’t|instead of|none)\b/i

/* ---------- 1. hear ---------- */
function facts(note,levels){
 const W=Writer,said=W.hearFix(note),t=digits(said),F={said,t,levels:levels||[],groups:[],gear:[],limits:[]}
 // counts belong to the noun beside them; a level number and an age never count people
 const gs=[...t.matchAll(new RegExp('(?<!\\b(?:swimmer|preschool|adult|tot|level) )\\b(\\d{1,2}) '+ADJ+'(swimmer|preschool|adult) ([1-6])s?\\b(?! (?:class|group|lesson)s?)','g'))].map(m=>({count:+m[1],level:Cap(m[2])+' '+m[3],at:m.index}))
 const ps=[...t.matchAll(new RegExp('(?<!\\b(?:swimmers?|preschool|adults?|tot|level) )\\b(\\d{1,2}) '+ADJ+'('+PEOPLE+'|of (?:them|us))\\b','g'))].map(m=>({n:+m[1],who:m[2]}))
 F.tot=/\bparent and tots?\b|\bbab(?:y|ies)\b|\btoddlers?\b/.test(t)&&!F.levels.some(l=>!/^Parent/.test(l))
 if(F.tot){const b=ps.find(p=>/bab|todd|tot|little|kids|children/.test(p.who))||ps[0];F.count=b?b.n:0;F.pairs=F.count}
 else if(new Set(gs.map(g=>g.level)).size>1){F.groups=gs.slice(0,2).map((g,i)=>({...g,name:'group '+say(i+1)}));F.count=F.groups.reduce((a,g)=>a+g.count,0)}
 else F.count=gs.length?gs[0].count:ps.length?ps[0].n:0
 {const m=/\b(\d{1,2}) pairs\b/.exec(t);if(m&&!F.tot)F.pairs=+m[1]}
 {const m=/\b(?:all|they're|theyre|they are|are|turned|just) (?:all |about |around )?(\d{1,2})\b(?! ?(?:swimmers?|kids|children|people|of|m\b|met|sec|min|lengths?|laps?|times|boards?|noodles?|rings?|groups?|pairs))/.exec(t)||/\b(\d{1,2})[ -]?(?:years?|yrs?)[ -]?olds?\b/.exec(t);if(m&&+m[1]>2&&+m[1]<100&&(+m[1]!==F.count||/old/.test(m[0])))F.age=+m[1]}
 // groups with their own job, each clause read by itself
 if(F.groups.length===2){const at=F.groups.map(g=>g.at),shared=/\bboth (?:groups )?hold/.test(t);F.groups[0].job=t.slice(at[0],at[1]);F.groups[1].job=t.slice(at[1]).split(/\b(?:nobody|no one|we can|i want|then they (?:switch|swap))\b/)[0]
  for(const g of F.groups){g.job=g.job.replace(/^\d+ (?:\w+ ){0,3}?(?:swimmer|preschool|adult) [1-6]s? ?/,'').replace(/\band ?$/,'').trim();g.hold=shared||holds(g.job)}
  // "the ones are floating and the fives are swimming": the job comes later, after the level's number
  const js=F.groups.map(g=>{const m=new RegExp('\\bthe '+g.level.slice(-1)+' (?:(?:are|is|will|do|work|working|doing|on) )+([^.,;!?]+?)(?= (?:and |while |but )?the \\d (?:are|is|do|will|work)\\b|[.,;!?]|$)').exec(t);return m&&m[1]});if(js[0]&&js[1])F.groups.forEach((g,i)=>{g.job=js[i];g.hold=shared||holds(js[i])})}
 if(!F.pairs&&!F.tot&&F.count>2&&F.count%2===0&&/\bpartners?\b|\bin pairs\b/.test(t))F.pairs=F.count/2
 // water and wall
 const d=POOL.depthSaid(said);F.deep=d==='deep';F.stand=d==='shallow'&&!/\bno deep\b/.test(t);if(/\bno deep (?:end|water)\b/.test(t))F.stand=true
 F.noShallow=POOL.NOSHAL.test(said)
 F.hold=F.groups.length?F.groups.every(g=>g.hold):/\b(?:no letting go|never let(?:ting)? go|don'?t let go|without letting go)\b/.test(t)||/\b(?:hands?|hold\w*)\b[^.;!?]{0,25}\bwall\b[^.;!?]{0,12}\b(?:whole|entire|all the) time\b/.test(t)||/\bnobody lets go\b/.test(t)
 F.bothHands=F.hold&&/\bboth hands\b/.test(t)
 // body position. Only a note that names one side, and no change of side, fixes it for the whole card
 {const x=W.cutFaults?W.cutFaults(said):said,bk=/\bon(?:to)? (?:their|the|your) backs?\b|\bback (?:glide|float|crawl|kick)|\bbaby on (?:their|the) back\b/i.test(x),fr=/\bon(?:to)? (?:their|the|your) (?:fronts?|stomachs?|tumm(?:y|ies)|bell(?:y|ies))\b|\bfront (?:glide|float|crawl)|\bbreaststroke\b/i.test(x),sd=/\bon (?:their|the|your|one) sides?\b|\bside (?:kick|glide)/i.test(x)&&!/\broll\w* to the side\b/i.test(x),turn=/\broll\w*|\bflip|\bturn over/i.test(x);F.position=turn&&(bk&&fr||bk&&!sd)?'rolling':[bk,fr,sd].filter(Boolean).length===1?(bk?'back':fr?'front':'side'):''}
 // gear, with how many. "Absolutely no equipment" empties the list
 const none=/\bno (?:equipment|gear|toys|props|noodles or boards)\b|\bwithout (?:any )?(?:equipment|gear)\b|\bnothing to use\b/.test(t)
 if(!none){const yes=W.ruledOut?W.ruledOut(said):said;for(const q of POOL.gearIn(yes)){const m=new RegExp('\\b(\\d{1,2}|a|an) '+ADJ+'(?:float(?:ing)? |flutter |kick ?|sinking |dive |pool |beach )?(?:'+q.re.source+')','i').exec(digits(yes));F.gear.push({name:q.name,re:q.re,count:m?(+m[1]||0):0})}
  const O=W.openOf&&W.openOf(said,true),sp=(/\bspin\w* (?:the|a|my|our) ([a-z]+)/i.exec(said)||[])[1],b=W.brought(said)||sp||O&&(O.box?O.full+' in '+(/^[aeiou]/.test(O.box)?'an ':'a ')+O.box:O.full);if(b&&!F.gear.length)F.gear.push({name:b,re:new RegExp('\\b'+(O&&!sp&&!W.brought(said)?O.item:b).split(' ').pop().replace(/s$/,''),'i'),count:0})}
 {const P=W.pointOf?W.pointOf(said):{said};F.point=W.skillsIn(P.said).filter(n=>FUN.DO[n]);F.turns=P.turns;F.anyGear=!!P.gear&&!none}
 F.noGear=none;F.open=W.openOf?W.openOf(said,true):null
 F.skills0=W.skillsIn(said)
 // in one place, unless the note says they go somewhere
 F.still=!TRAVEL.test(t.replace(/\bswimmers?\b/g,''))&&(F.hold||/\bstand(?:ing)?\b|\bchest.deep\b|\btread|\bfloat|\bstationary\b|\bon the spot\b|\bin (?:one|1) (?:place|spot)\b|\bhold\w* the wall\b/.test(t))
 if(!F.hold&&(F.groups.length||F.skills0.some(n=>FUN.kindOf(n)==='travel')&&!/\bonly\b|\barms\b|\bpulls?\b|\bmirror|\bon the spot\b|\b(?:one|1) (?:place|spot)\b|\bstationary\b|\bfacing\b/.test(t)))F.still=false
 F.entry=/\bjump(?:s|ing)?\b|\bdiv(?:e|es|ing)\b(?! (?:rings?|sticks?|toys?))|\bentr(?:y|ies)\b|\bslide in\b|\bcannon ?ball/.test(t);F.dive=W.skillsIn(said).includes('Dives')
 // the mistake to fix is what the goal has to catch
 {const m=/\bthey (?:all |always |keep |just |still )*((?:lift|bend|rush|stop|forget|drop|cross|kick|pull|breathe|roll|hold|look|sink|splash|slap|turn|open|start|skip|cut)\w*\b[^.;!?]{3,80}?)(?= can we| can you| how do| how can| so (?:i|we)\b| i (?:want|need)\b|[.;!?]|$)/.exec(t);if(m&&/\b(?:keep|disaster|problem|instead|always|trouble|stop them|before|wrong|bad|rushing|lift|forget)\b/.test(t))F.mistake=m[1].trim().replace(/^(\w+ing)\b/,'keep $1')}
 {const m=!F.mistake&&/\b(?:the |their )?((?:(?!and|but|so|they)[a-z]+ ){1,3}keeps? \w+ing\b[^.;!?,]{0,40})/.exec(t);if(m)F.mistake='the '+m[1].trim()}
 F.nervous=/\bnervous|\bscared|\bafraid|\banxious|\bshy\b|\bbrand new\b/.test(t)
 F.under=W.goesUnder(said);F.noUnder=/\b(?:nobody|no one|no|not|never|don'?t)\b[^.;!?]{0,20}\b(?:under|dunk\w*|submerg\w*)\b/.test(t)||F.nervous&&!F.under
 // every "no ..." the instructor said, one by one
 for(const m of t.matchAll(/\b(?:no|absolutely no|not any|without(?: any)?) ((?:[a-z-]+ ){0,2}?[a-z-]+?)(?= (?:nobody|no|and|but|or|so|just|please|in|on|at|today|we|they|i|the|how|can)\b|[.,;!?]|$)/g)){const w=m[1].replace(/^(?:any|the|more) /,'').trim();if(w&&!/^(?:any(?:body|one)|sitting|letting|shallow|deep|equipment|gear|one|idea|clue|time|way|problem|place|shallow end|deep end|sorry|letting go)/.test(w)&&w.length>2)F.limits.push(w)}
 F.race=/\brac(?:e|es|ing)\b|\bfirst (?:one )?to\b|\bwins?\b|\bcontest|\bcompet/.test(t)&&!/\b(?:no|not|never|without) (?:a )?(?:rac|contest|compet)/.test(t)
 // numbers with a job: "five metres", "four arm pulls", "two quick claps"
 F.amounts=[...t.replace(/\b(?:swimmers?|preschool|adults?|parent and tot|level) \d\b/g,' ').matchAll(/\b(\d{1,3}) ((?:(?:arm|quick|slow|big|little|long|short|flutter|whip|side|good) )?(?:met(?:re|er)s?|m|seconds?|secs?|minutes?|mins?|claps?|pulls?|arms|strokes?|kicks?|breaths?|times|lengths?|laps?|jumps?|taps?|bubbles))\b/g)].map(m=>({n:+m[1],unit:m[2]}))
 F.skills=W.skillsIn(said)
 F.band=F.levels.length?LEVELS.bandOf(F.levels[0]):F.age?(F.age<6?'P':F.age>12?'A':'S2'):LEVELS.ageSaid(said)||LEVELS.sense(said)
 F.older=/S2|S3|A/.test(F.band)
 return F}
const holds=x=>/\bhold(?:s|ing)? (?:on(?:to| to)? )?(?:the |that )?(?:same )?(?:wall|edge)\b|\bhands? on the wall\b|\bat the wall the whole time\b/.test(x)&&!/\b(?:not|never|without|don'?t|stop) hold/.test(x)

// The facts, in plain sentences. The writer reads these, and the checks below read the same ones.
function told(F){const o=[],G=F.groups
 if(F.point.length)o.push('THE POINT of this game is '+F.point.join(' and ').toLowerCase()+'. That is the skill, the title, the goal and what swimmers do in the steps. Nothing else is being taught, and no other stroke or skill appears anywhere.')
 if(F.turns)o.push('The class takes turns: '+(F.turns.first?'one group goes, then the other group':'half the class goes, then the other half')+'. Call them group one and group two. The group that is waiting holds the wall and always has a small job that belongs to the same skill.')
 if(F.anyGear&&!F.gear.length)o.push('The pool has the usual equipment. Use a piece only if the skill needs it, and list it.')
 if(F.levels.length)o.push('Class: '+F.levels.join(' and ')+' ('+LEVELS.fit(F.levels,F.said).age+').')
 if(F.age)o.push('Their AGE is '+F.age+'. That is an age, not how many there are.')
 if(F.tot)o.push('Each grown-up holds their own little one with both hands the entire time, through every step and between rounds. It is the LITTLE ONE who floats, kicks or moves on their back, held in front of the grown-up. A little one never rides on a grown-up and is never put down or passed.'+(F.count?' There are '+say(F.count)+' pairs.':''))
 else if(G.length)G.forEach((g,i)=>o.push('Group '+say(i+1)+': '+say(g.count)+' swimmers, '+g.level+'. Their only job: '+g.job+'.'+(g.hold?' They hold the wall from start to finish and never travel.':'')))
 else o.push(F.count?'There are exactly '+say(F.count)+' swimmers.':'The number of swimmers was not said, so never write a number of swimmers.')
 if(F.pairs&&!F.tot)o.push('They work in '+say(F.pairs)+' pairs.')
 o.push(F.noShallow||F.deep?'The water is deep. Nobody can stand, so nobody stands, walks or puts a little one down.':F.stand?'The water is shallow enough to stand.':'The depth was not said, so nobody is told to stand or walk.')
 if(!F.anyGear||F.gear.length)o.push(F.gear.length?'Equipment: '+F.gear.map(q=>(q.count?say(q.count)+' ':'')+q.name).join(', ')+', and nothing else.':'Equipment: none. No boards, noodles, toys or anything else on any part of the card.')
 {const O=F.open;if(O)o.push('The '+O.full+' pick the skill, like rolling dice: one swimmer '+(O.how==='open'?'opens':'picks')+' one, the instructor reads it out loud, and everyone does that skill. Then a different swimmer '+(O.how==='open'?'opens':'picks')+' the next one.')}
 for(const q of F.gear)if(q.count&&F.count&&q.count<F.count)o.push('Only '+say(q.count)+' of the '+say(F.count)+' can have '+q.name+' at once. The other '+say(F.count-q.count)+' do the same skill at the same time without. Say exactly who passes to whom, and where, so that after '+say(Math.ceil(F.count/q.count))+' trips everyone has had a turn.')
 if(F.hold)o.push((F.bothHands?'Both hands stay':'A hand stays')+' on the wall in every step. Nobody ever lets go, travels or pushes off.')
 if(F.still&&!F.hold)o.push('Swimmers stay in one place. Nobody swims, travels or goes to a wall as part of the job.')
 if(F.position==='back')o.push('They are on their BACKS: ears in, face up. Never "face in".');if(F.position==='side')o.push('They are on their SIDES, and every line that names the skill says so.');if(F.position==='rolling')o.push('They change from one side to the other in the order the instructor said. Keep that order.')
 if(F.mistake)o.push('The mistake to fix: '+(/^the /.test(F.mistake)?'':'they ')+F.mistake+'. A try with that mistake does not count. Tell the swimmers this rule before they go, and say it again in the goal.')
 if(F.nervous)o.push('They are new or nervous. Calm words, tiny steps, no pressure, no jokes about them.')
 if(F.noUnder)o.push('Nobody goes under.')
 for(const l of F.limits)o.push('The instructor said NO '+l+'. Leave it out completely; do not even mention it.')
 if(!F.race)o.push('No race, no winner, no points and no personal bests.')
 return o}

/* ---------- 2. plan ---------- */
const S={type:'string'},obj=p=>({type:'object',properties:p,required:Object.keys(p),additionalProperties:false}),list=i=>({type:'array',items:i}),one=a=>({type:'string',enum:a})
const PLACE=['start wall','pool edge','in the water','marker','far wall'],HANDS=['both on the wall','one on the wall','free','holding equipment','held by a grown-up','holding a little one']
const PLAN=obj({title:S,skill:S,practising:S,setup:S,
 moves:list(obj({name:S,position:one(['front','back','side','upright','rolling','feet first','other']),how:S})),
 steps:list(obj({who:S,say:S,do:S,from:one(PLACE),to:one(PLACE),hands:one(HANDS)})),
 start_signal:S,next_round:S,goal:S,watch:S,why:S,ready_for:S,notes:list(S),easier:S,harder:S,variation1:obj({name:S,text:S}),variation2:obj({name:S,text:S})})
// Only the places this lesson can use are offered to the writer.
function planFor(F){const edge=/\bjump|\bdiv(?:e|es|ing)\b|\bslide in|\bentr(?:y|ies)\b|\broll in\b|\bedge\b/.test(F.t),mark=F.amounts.some(a=>/^m/.test(a.unit))||/\bmark\b|\bflags\b|\bhalf ?way\b/.test(F.t),here=F.hold||/\bwall\b|\bedge\b/.test(F.t)?'start wall':'in the water',places=F.still?[here]:PLACE.filter(p=>(p!=='pool edge'||edge)&&(p!=='marker'||mark)&&(p!=='far wall'||!F.stand||!mark)),hands=F.bothHands?['both on the wall']:F.hold?HANDS.slice(0,2):F.tot?['holding a little one']:F.gear.length?HANDS.slice(0,4):HANDS.slice(0,3)
 const p=JSON.parse(JSON.stringify(PLAN)),st=p.properties.steps.items.properties;st.from.enum=places;st.to.enum=places;st.hands.enum=hands;return p}
const RULES=`Read the ENTIRE transcript first. A swim instructor talked out an idea for a lesson. Turn it into a plan another instructor can read aloud on deck and run at once. You organize their idea. You do not have a better idea.

facts were worked out from the transcript. They are true. Nothing in your plan may disagree with one.
Use only people, equipment, places, rules and actions from the transcript and facts. Add no theme, story, role, tag, relay, points, time limit or equipment.

HOW TO PLAN
Picture every swimmer. For each step know where they are, what their hands hold and what their body does. Then run round two in your head.
steps: 5 to 8 steps, in the order they happen.
 who: "everyone", "group one", "group two", "leaders", "partners", "swimmers with a board", or "instructor".
 say: the exact words the instructor says out loud, one short sentence to the swimmers. Empty only when the step is something the instructor does.
 do: what bodies do in this step, one short sentence about them. It starts with who is doing it.
 from and to: where those swimmers are before and after. Each step starts where the last one ended. The last step ends where the first one started, so the round can repeat. Only when the lesson is about jumping in do swimmers climb out in between.
Step 1 puts everyone in place. Step 2 shows the skill once. The first time swimmers move comes AFTER the start signal. If the instructor's own signal is a clap, a number or a call, that is the start signal: say what each clap or call means before using it, then really give it.
If the instructor gave a rule with "if", say the whole rule to the swimmers, then play one example.
Everyone is busy at the same time. Nobody sits out or only watches.
start_signal: the exact word or sound that starts a round.
next_round: one sentence the instructor says to start again.
goal: how you can tell a try worked. It names the skill, the body position and the instructor's rule. Someone making the instructor's mistake cannot reach it. Never ask for "without touching the wall".
watch: the one thing to look at.
moves: each skill used, its position, and what the body does. correct_technique is right: use it.
title: two to four words that name the main action. No theme. skill: a few plain words with the body position.
practising: "Practising X: what happens." setup: who is where, how far apart, and where the instructor stands to see everyone.
ready_for: "Swimmers who can ..." from what the instructor said about them.
easier: the same job with more help. harder: the same job with one real change to the body or the task that suits this class. If the instructor asked how to make it harder, this is their answer, and the steps already use it. Neither is only "do more", "go farther", "go faster" or "take a rest".
variation1 and variation2: the SAME skill, place, rule and equipment, with one thing changed about who calls, who leads, or what the count is. Two full sentences each. If none fits, leave it empty.
notes: one or two things an instructor would not guess.

ALWAYS
The instructor watches everyone the whole time and shows skills from the deck, with arms and words. Beginners stay beside the wall. Anyone tired may hold the wall at any time. Do not swim toward each other. The instructor always faces the swimmers and never closes their eyes. Never grab or touch a swimmer who does not know it is coming. Swimmers may link arms or hold hands, nothing else, unless the instructor asked for a towing game. Say tag, never gently tap or touch. No breath-holding contests, no going under people or mats, nothing tied on, no tape, no whistles, no pointed toes, no bicycle legs.
Say swimmer, stomach, and Parent and Tot. Canadian spelling. No program level names. Plain words, full sentences, no dashes, no markdown. Match the words to the age.
If do_not_repeat is given, an earlier plan made those mistakes: write a new plan without them.
If your_plan and fix_these are given, fix every item and return the whole plan.`

/* ---------- correct technique, matched to the side the swimmer is on ---------- */
const CUES=[
 [/breaststroke (?:arm|pull)|\bpull\b.*breaststroke/i,/./,'Breaststroke arms','A small heart shape that ends under the chin, elbows higher than hands. Then the arms stretch forward.'],
 [/front crawl (?:arm|pull)|mirror/i,/upright/,'Front crawl arms, standing','Feet stay on the bottom. One long arm at a time: reach out front, pull down past the hip, elbow comes out first.'],
 [/whip kick/i,/back/,'Whip kick on the back','Ears in, stomach up. Heels draw down and out, feet flexed and wider than the knees, then squeeze together.'],
 [/whip kick|breaststroke kick/i,/./,'Whip kick','Heels draw up and out, feet flexed and wider than the knees, then squeeze together.'],
 [/breaststroke/i,/./,'Breaststroke','Kick, glide, pull, breathe. The pull is a small heart shape that ends under the chin, elbows higher than hands.'],
 [/egg ?beater/i,/back/,'Eggbeater on the back','Ears in, face up. Knees wide, feet flexed and wider than the knees. One leg, then the other: each foot goes back, side, front.'],
 [/egg ?beater/i,/./,'Eggbeater','Body tall, knees wide, feet flexed and wider than the knees. One leg, then the other: each foot goes back, side, front.'],
 [/tread/i,/./,'Treading water','Upright, wide knees, circle the feet, hands sweep side to side. Mouth and nose stay above the water.'],
 [/scissor/i,/./,'Scissor kick','On the side. Legs wide, one forward, one back. Both legs snap together, then glide.'],
 [/side breath|breath\w* to the side/i,/./,'Side breathing','Roll the whole body to the side and breathe with one goggle still in the water.'],
 [/front crawl|freestyle/i,/./,'Front crawl','One arm waits out front. Roll the whole body, breathe to the side with one goggle in the water, pull past the hip.'],
 [/back crawl|backstroke/i,/./,'Back crawl','Arm is straight on top and bent underneath, little finger in first at 11 and 1 on a clock. One hand goes up before the wall.'],
 [/kick/i,/side/,'Kick on the side','On your side, bottom arm long, ear resting on that arm, top arm by your side. Small, quick kicks.'],
 [/glid|push/i,/side/,'Side glide','On your side, bottom arm long, ear resting on that arm, top arm by your side.'],
 [/roll|flip/i,/./,'Roll over','Body long and flat like a log. The head starts the turn and the rest follows.'],
 [/kick/i,/back/,'Flutter kick on the back','Ears in, face up. Small, quick kicks from the hips, loose floppy feet, knees under the water.'],
 [/kick/i,/./,'Flutter kick','Small, quick kicks from the hips, a slight knee bend, loose floppy feet.'],
 [/glid|push|streamline/i,/back/,'Back glide','Push off on the back, ears in, face up, stomach up, body long and still.'],
 [/glid|push|streamline/i,/./,'Front glide','Arms long past the head, one hand on top of the other, face in, body long and still.'],
 [/tuck jump|cannon ?ball/i,/./,'Tuck jump','Jump out from the edge feet first, tuck the knees to the chest, then open up in the water.'],
 [/(?:straight|pencil) jump/i,/./,'Straight jump','Step off the edge and stay tall, arms by the sides, legs together, feet first.'],
 [/star jump/i,/./,'Star jump','Jump out from the edge feet first, arms and legs wide like a star.'],
 [/jump/i,/./,'Jump in','Toes over the edge, jump out from the wall feet first, arms reaching forward.'],
 [/float/i,/back/,'Back float','Ears in, face up, stomach up, calm breathing.'],
 [/float/i,/front/,'Front float','Face in, eyes down, arms and legs long and soft.'],
 [/bubble|blow/i,/./,'Bubbles','Lips at the water, blow a long, slow stream of bubbles.'],
 [/handstand/i,/./,'Handstand','Hands flat on the bottom, head under, legs long and together above.']]
const HELD='The grown-up’s hands support the little one the whole time. The little one is on their back, ears in, face clear of the water.'
function cueFor(F,m){const pos=m.position==='rolling'||m.position==='other'?'':m.position||'',name=m.name||'';if(F.tot&&/float|back|side|sway|glid/i.test(name))return{move:'Held back float',how:HELD};if(F.still&&F.stand&&/crawl|arm/i.test(name)&&/front crawl/i.test(F.said))return{move:CUES[1][2],how:CUES[1][3]};if(/\broll|breath|front crawl/i.test(name)&&/\bbreath/i.test(F.said)&&F.skills.includes('Front crawl')&&!F.skills.includes('Rolling over')){const b=CUES.find(x=>x[2]==='Side breathing');return{move:b[2],how:b[3]}}const c=CUES.find(x=>x[0].test(name)&&x[1].test(F.position==='side'&&/kick|glid/i.test(name)?'side':pos||'front'));return c?{move:c[2],how:c[3]}:null}
function technique(F){const o={};for(const n of F.skills){const c=cueFor(F,{name:n,position:F.position==='rolling'?'front':F.position||(/tread|egg/i.test(n)?'upright':'')});if(c)o[c.move]=c.how}
 if(F.still&&F.stand&&/front crawl/i.test(F.said))return{'Front crawl arms, standing':CUES[1][3]}
 if(/\bbreaststroke arms|\bbreaststroke pull/i.test(F.said)){delete o.Breaststroke;delete o['Front glide'];o['Breaststroke arms']=CUES[0][3]}
 if(F.tot)return{'Held back float':HELD};return o}

/* ---------- 3. walk it through ---------- */
// How long the Swim for Life guide asks each level to tread, in seconds. A card never asks for more by itself.
const TREAD={'Preschool 4':10,'Preschool 5':10,'Swimmer 1':10,'Swimmer 2':15,'Swimmer 3':30,'Swimmer 4':60,'Swimmer 5':120,'Swimmer 6':120}
const sentences=t=>String(t||'').match(/[^.!?]+[.!?]*["”’)]*/g)||[]
const GOODWALL=/\bwithout (?:ever )?(?:touch|hold|grab|us)\w* (?:onto |on to )?(?:the |a )?wall\b|\bnever (?:touch|hold|grab)\w* the wall\b/i
function sections(P){const v=(k,x)=>[k,String(x&&x.name||'')+'. '+String(x&&x.text||'')],o=[['title',P.title],['skill',P.skill],['practising',P.practising],['setup',P.setup],...P.steps.flatMap((s,i)=>[['step '+(i+1),s.say],['step '+(i+1),s.do]]),['next_round',P.next_round],['goal',P.goal],['watch',P.watch],['why',P.why],['ready_for',P.ready_for],...P.notes.map(n=>['notes',n]),['easier',P.easier],['harder',P.harder]];for(const k of ['variation1','variation2'])if(P[k]&&P[k].text)o.push(v(k,P[k]));return o.filter(x=>x[1]&&String(x[1]).trim())}
// What is left of a sentence when the parts under a "no", "not" or "never" are taken out.
const yes=x=>String(x).replace(/\b(?:nobody|no one|never|none of)\b[^;:.!?]*?(?=\bbut\b|[;:.!?]|$)/gi,' ').replace(/\b(?:no|not|without|don['’]t|do not|doesn['’]t|instead of)\b[^,;:.!?]*?(?=\bbut\b|[,;:.!?]|$)/gi,' ')
// What may happen at all: which way in, how deep, who may touch or move whom. Anything outside it is unsafe, however it is worded.
const FOLK='(?:partners?|swimmers?|adults?|kids?|person|people|each other|one another|them|him|her|little ones?|bab(?:y|ies)|bod(?:y|ies)|waists?|wrists?|ankles?|shoulders)',folk=a=>new RegExp(a.replace('FOLK',FOLK),'i')
const TIED=folk('\\b(?:tie|ties|tied|tying|strap|clip|wrap|loop)\\w*\\b[^.]*\\bFOLK\\b'),CLIMB=folk('\\b(?:climb|sit|lie|ride|stand|lean|kneel)(?:s|ting|ing)? (?:up )?(?:on|onto|on top of) (?:(?:the|your|their|a|an|another|other|each|one) ){0,3}FOLK\\b'),SHOVE=folk('\\b(?:push|shove|drag|dunk|force|throw|tip)(?:es|s|ing)? (?!off)(?:\\w+ ){0,2}?FOLK\\b'),THROW=folk('\\bthrows?\\b[^.]*\\bat (?:\\w+ )?FOLK\\b')
// Touching another swimmer: only what the instructor asked for, a hand to hand touch, or a grown-up with their own little one.
const BODY='(?:heads?|backs?|necks?|faces?|shoulders|hips|waists?|legs?|feet|ankles?|arms?|stomachs?|chests?)',TOUCH=new RegExp('\\b(?:hold|grab|press|pull|push|lift|mov|tip|carr|tow|guid|support|hug|rest|lean|hang|bounc|tickl|squeez|dunk|catch)\\w*\\b (?:(?:on|onto|to|down|gently|back|up|the|your|their|a|an|each|other|another|one|every) ){0,5}(?:'+FOLK+'(?![’\'a-z])|(?:partner|swimmer|adult|person|other|friend)s?[’\']s? '+BODY+')','i')
const ENTER=/\b(?:jump|leap|hop|bomb|plunge|cannon ?ball)(?:s|ing|ed)? (?:\w+ ){0,2}?(?:in|into|off|from)\b|\b(?:slide|roll|fall|step)(?:s|ing)? (?:in from|into the (?:water|pool)|off) /i
const RELEASE=/\b(?:let(?:s|ting)? go|releas\w+|hands? off|hands? free|leav(?:e|es|ing) the wall|away from the wall|no hands)\b/i,BELOW=/\b(?:face|head|mouth|nose|eyes)\b[^.]{0,25}\b(?:below|under|beneath|into?|down)\b[^.]{0,8}\b(?:water|surface)?|\b(?:dip|dunk|plunge|sink|submerge)(?:s|d|ped|ping|ing)?\b|\blower(?:s|ing)? (?:your |their |the )?(?:little|bab|child|head|face|body)|\bunder ?water\b|\bunder the (?:water|surface)\b|\bgo(?:es)? under\b/i
const WEAK=/^(?:Preschool|Swimmer [12]$|Adult 1)/
function danger(F,k,x,y,bad){const t=F.t,has=re=>re.test(y),hs=/\bhandstand/.test(t)
 if(has(TIED))bad('Nothing is ever tied or wrapped onto a swimmer',x,true)
 if((has(CLIMB)||has(/\bpiggy ?back/i))&&!F.tot)bad('Swimmers never climb, sit or lean on each other',x,true)
 if(has(SHOVE)||has(THROW))bad('Nobody pushes, drags or throws anything at a swimmer',x,true)
 else if((has(TOUCH)||new RegExp('\\bhands? on (?:your|their|the|another|a) (?:partner|swimmer|friend)[’\']s? '+BODY,'i').test(y)||new RegExp('\\b(?:partner|instructor|teacher|friend)s? (?:hold|press|pull|push|lift|move|grab|guide)s? (?:your|their|the) '+BODY,'i').test(y))&&!F.tot&&!/\b(?:tow|tug ?boat|carry|carries|support|hold\w* hands|hands? under|rescue|assist)\w*\b/.test(t))bad('Swimmers and the instructor do not hold, press or move somebody else’s body',x,true)
 // the way in
 if(!F.dive&&!/\bsurface div/.test(t)&&has(/\bhead ?-?first\b|\bdiv(?:e|es|ed|ing)\b(?! ?(?:rings?|sticks?|toys?|boards?))/i))bad('Nobody asked for a dive, so nobody goes in head first',x,true)
 if(!F.entry&&has(ENTER))bad('Nobody asked for a jump in',x,true)
 if(F.dive&&has(/\bshallow\b/i))bad('Dives are only ever done in deep water',x,true)
 if(F.stand&&!/\bdeep (?:end|water)\b/.test(t.replace(/\b(?:chest|waist) deep\b/g,''))&&has(/(?<!chest |waist |chest-|waist-)\bdeep(?:er)? (?:end|water)\b/i))bad('This lesson stays where swimmers can stand',x,true)
 else if(hs&&has(/\bdeep (?:end|water)\b/i))bad('Handstands need water where swimmers can stand',x,true)
 if((F.entry||hs||/\bsomersault/.test(t))&&has(/\b(?:the |one )same (?:spot|place|space)\b|\bright after (?:another|each other|the other)\b|\bas soon as (?:the|one) \b|\bone by one\b|\b(?:behind|on top of|over|under) (?:each other|one another|(?:your|their|a|the) (?:partner|swimmer|friend))\b|\bone after (?:another|the other)\b|\bshoulder to shoulder\b/i))bad('Every swimmer has their own clear space, and nobody goes in on top of someone else',x,true)
 // the ones who hold on
 if(F.nervous&&/^(?:step|harder|easier|next)/.test(k)&&(has(RELEASE)||/\bno hands\b|\bwithout (?:your |the |their )?(?:hands?|holding|the wall)\b/i.test(x))&&!/\bready\b|\bif you (?:want|like)|\bchoose|\bwhen (?:you|they) (?:want|like|choose)/i.test(x))bad('Nobody who is scared is told to let go. They choose when they are ready, with the instructor beside them',x,true)
 if((F.nervous||F.tot)&&(/\bwithout (?:telling|warning|asking)\b|\bsurpris|\bby surprise\b/i.test(x)||has(/\b(?:toss|throw|drop|bounc|swing|spin|fling)(?:s|es|ing)?\b[^.]*\b(?:little|bab|child|tot|them|swimmer|adult)/i)||has(/\b(?:I|instructor)\b[^.]{0,20}\b(?:takes?|moves?) (?:my|their|the) hands? away\b/i)))bad('Nobody is surprised, tossed or left without support',x,true)
 if((F.noUnder||F.tot&&!F.under)&&has(BELOW)&&!(/\bears? in\b/i.test(x)&&!/\b(?:face|head)s? (?:in|under|down)/i.test(y)))bad('Nobody goes under',x,true)
 if(F.tot&&has(/\bfloat(?:s|ing)? (?:free|alone|by (?:them|it)self|by themselves)\b|\b(?:instructor|teacher) (?:takes|holds|carries|lifts)\b|\baway from (?:their|the|your) (?:little|bab|child)|\b(?:let(?:s|ting)? go|releas\w+)\b|\b(?:hand|give|pass|trade|swap)(?:s|es|ing)? (?:your |their |the )?(?:little ones?|bab(?:y|ies)|child\w*|tots?)\b/i))bad('Each grown-up holds and watches their own little one the whole time',x,true)
 if(F.still&&/\btread|\begg/.test(t)&&/\bmiddle of the pool\b|\b(?:away|far) from the wall\b|\bnot near the wall\b/i.test(x))bad('They tread beside the wall, where a hand can reach it',x,true)
 // two levels: beginners stay beside the instructor, in their own job
 if(F.groups.length===2&&F.groups[0].level!==F.groups[1].level){const weak=F.groups.find(g=>WEAK.test(g.level)),strong=F.groups.find(g=>!WEAK.test(g.level))
  if(has(/\b(?:trade|swap|switch)(?:s|es)?\b(?! (?:legs|arms))|\bchange (?:jobs|places|groups|sides)\b/i))bad('Each group keeps its own job, because the levels are different',x,true)
  if(weak&&strong){if(new RegExp('\\binstructor\\b[^.]*\\b(?:with|beside|next to|near) '+strong.name+'\\b','i').test(y))bad('The instructor stays beside '+weak.name+', the newer swimmers',x,true)
   if(new RegExp('\\b'+weak.name+'\\b[^.]*\\b(?:deep end|far wall|across|lengths?|laps?|widths?)\\b','i').test(y)||new RegExp('\\b'+weak.name+'\\b','i').test(y)&&!new RegExp('\\b'+strong.name+'\\b','i').test(y)&&Writer.skillsIn(y).some(n=>Writer.skillsIn(strong.job).includes(n)&&!Writer.skillsIn(weak.job).includes(n)))bad(Cap(weak.name)+' are newer swimmers. They stay beside the wall and the instructor',x,true)}}
 // everybody busy, and the right way up
 if(!F.nervous&&!F.tot&&!/\bone at a time\b|\btake turns\b/.test(t)&&has(/\bone (?:swimmer )?at a time\b|\bothers? (?:\w+ )?(?:wait|watch|sit)/i))bad('Everybody goes at the same time. Nobody waits for a turn',x)
 if(F.position==='side'&&has(/\bon (?:the|your|their) (?:stomach|front|back)s?\b|\bface down\b/i))bad('They are on their sides',x)
 if(/\bfront crawl|\bbreath/.test(t)&&!/\bhead.?up/.test(t)&&/^(?:step|watch|easier|harder|goal|variation)/.test(k)&&!F.mistake&&has(/\b(?:head|chin|forehead|face|eyes)\b[^.]{0,15}\b(?:lifts?|comes?|looks?|up|forward)\b[^.]{0,15}\bto (?:breathe|get a breath)\b/i))bad('They breathe to the side, one goggle in the water. The head does not lift',x)}
// Reads one piece of text against the facts. The same reader checks the plan, the variations and cards built elsewhere.
function read(F,k,text){const out=[],bad=(why,x,unsafe)=>out.push({k,why,text:String(x||'').trim(),unsafe:!!unsafe}),W=Writer
 for(const x of sentences(text)){const d=digits(x),neg=NOT.test(x),y=k==='title'?x:yes(x)
  danger(F,k,x,y,bad)
  // people, places and things that are not there
  for(const m of d.matchAll(new RegExp('\\b(\\d{1,2}) '+ADJ+'(?:'+PEOPLE+'|on the (?:left|right)|pairs)\\b','g'))){const n=+m[1],ok=[1,2,F.count,F.pairs,F.pairs*2,...F.groups.map(g=>g.count),...F.gear.flatMap(g=>[g.count,F.count-g.count])];if(!F.count&&!F.pairs?n>2:!ok.includes(n))bad(F.age===n?'"'+n+'" is their age, not how many there are':F.count?'There are '+say(F.count)+' swimmers, not '+say(n):'The number of swimmers was not said',x,true)}
  for(const g of POOL.gearIn(y.replace(/\bfloat(?:ing|s|y)?\b(?! ?(?:toy|mat|ring))/gi,' ')))if(!F.gear.some(f=>f.name===g.name)&&!(g.name==='sinking toys'&&!/\btoys?|bricks?|pucks?/i.test(y)))bad('There '+(F.gear.length?'is no '+g.name+' in this lesson':'is no equipment in this lesson'),x)
  for(const g of F.gear)if(g.count&&F.count>g.count&&/\b(?:each|every) swimmer\b[^.]*\b(?:has|holds|takes|gets)\b|\bgive (?:each|every|all|everyone)\b/i.test(x)&&g.re.test(x))bad('There are only '+say(g.count)+' '+g.name,x)
  // events nobody asked for
  for(const [re,w] of [[/\btag(?:s|ged|ging|gers?)?\b/i,'tag'],[/\brelays?\b/i,'a relay'],[/\bteams?\b/i,'teams'],[/\bpoints?\b(?! (?:to|at|your|the|down|up|out|forward))/i,'points'],[/\bpersonal best|\bown best|\bbeat your\b/i,'a personal best'],[/\bblindfold|\bwhistle/i,'that']])if(re.test(y)&&!new RegExp(re.source,'i').test(F.said))bad('Nobody asked for '+w,x)
  if(!F.race&&/\brac(?:e|es|ing)\b|\bfastest\b|\blast (?:one|swimmer|pair)\b[^.]*\b(?:wins?|gets?|takes?|standing|left)\b|\bprizes?\b|\bquickest\b|\bchampions?\b|\bwinners?\b|\b(?:you|who|swimmer|team|pair) wins?\b|\bfirst (?:one|swimmer|pair|group|person) (?:to|back|home|there|done|finished)\b/i.test(y))bad('This is not a race',x)
  if(!F.stand&&!F.entry&&!F.tot&&/\bstand(?:s|ing)?\b|\bfeet (?:down|on)\b[^.]*\b(?:floor|bottom)\b|\btouch(?:es)? the (?:floor|bottom)\b|\b(?:bounc\w+|push\w*) off (?:of )?the (?:floor|bottom)\b/i.test(y)&&!/\b(?:instructor|deck|edge)\b/i.test(x))bad(F.deep||F.noShallow?'The water is deep, so nobody can stand':'The note never said swimmers can stand',x,F.deep||F.noShallow)
  else if(!F.stand&&/\bstand(?:s|ing)? (?:up|still|in|beside|tall|on the bottom)\b|\bwalk(?:s|ing)?\b(?! (?:on|along|around) the deck)|\bfeet on the bottom\b/i.test(y)&&!/\b(?:instructor|deck|edge)\b/i.test(y)&&!F.tot)bad(F.deep||F.noShallow?'The water is deep, so nobody can stand':'The note never said swimmers can stand',x,F.deep||F.noShallow)
  // body position
  if(F.position==='back'&&/\bface (?:in|down)\b|\bfaces (?:in|down)\b|\beyes down\b|\bon (?:your|their|the) (?:front|stomach)s?\b/i.test(y)&&!/\bear/i.test(y)&&!/\b(?:hug|hold|rest|squeeze|keep|board|hands?)\w*\b[^.]*\bon (?:your|their|the) stomach/i.test(x))bad('They are on their backs, so the face is up',x,true)
  if(F.position==='front'&&/\bon (?:your|their|the) backs?\b|\bface up\b|\bears in\b/i.test(y))bad('They are on their fronts',x)
  if(F.hold||F.still){if(/\bfar wall\b|\bopposite wall\b|\bacross the pool\b|\bpush(?:es)? off\b|\bone length\b|\bswim (?:to|back)\b|\bclimb(?:s|ing)? (?:out|in)\b|\bother (?:side|end) of\b/i.test(y))bad(F.hold?'Everyone keeps hold of the wall, so nobody travels':'Everyone stays in one place',x)}
  if(F.hold&&/\blet(?:s|ting)? go\b|\bhands? free\b|\brelease (?:the|your|their)\b|\bone hand\b/i.test(y)&&(F.bothHands||!/\bone hand\b/i.test(y)))bad('Nobody lets go of the wall',x,true)
  if(F.still&&/\bswim(?:s|ming)? (?:slow |slowly |a )?(?:front|back|breast|\w+ly)/i.test(y))bad('Everyone stays in one place, so this is the arms or legs only',x,true)
  for(const g of F.groups)if(g.hold&&new RegExp('\\b'+g.name+'\\b','i').test(y)&&/\bfar wall\b|\bacross\b|\bopposite\b|\blet go\b|\bpush off\b|\bswim\b|\blength\b/i.test(y))bad(Cap(g.name)+' holds the wall the whole time',x,true)
  if(F.position==='back'&&/\b(?:eyes?|look\w*|facing|face)\b[^.]{0,20}\b(?:the |far )?wall\b/i.test(y)&&!/ceiling|roof|sky/i.test(y))bad('They are on their backs, so they look up at the ceiling, never at the wall',x,true)
  if(F.noUnder&&/\bgo(?:es|ing)? under\b|\bunder ?water\b|\bunder the (?:water|surface)\b|\bsubmerge|\bwhole face in\b|\bdunk/i.test(y))bad('Nobody goes under',x,true)
  if(F.tot&&/\b(?:place|put|set|lay)s? (?:the |your |their )?(?:bab\w+|little one|child|tot)\b[^.]{0,20}\b(?:down|on the)\b|\b(?:bab\w+|little ones?|child|tot)\b[^.]{0,25}\bon (?:the |their |your )?(?:grown-?up|caregiver|parent|adult)(?:.s)? (?:back|shoulders)\b|\bonto your backs?\b|\brid(?:e|es|ing)\b|\bpass (?:your|the)\b|\blet go of\b/i.test(y))bad('The grown-up holds the little one in front of them, with both hands, the whole time',x,true)
  if(GOODWALL.test(x))bad('Anyone tired may hold the wall, so never ask them not to',x,true)
  for(const l of F.limits){const w=l.split(' ').pop().replace(/(?:ing|es|s)$/,'');if(w.length>2&&new RegExp('\\b'+w,'i').test(x)&&!(k==='notes'&&neg)&&!(/^(?:div|jump)/.test(w)&&neg))bad('The instructor said no '+l,x,/^(?:div|kick|dunk)/.test(w)&&!neg)}
  // numbers nobody gave
  for(const m of d.matchAll(/\b(\d{1,3})[ -](seconds?|minutes?|met(?:re|er)s?|lengths?|laps?)\b/g)){const n=+m[1],u=m[2].slice(0,3);if(!F.amounts.some(a=>a.n===n&&a.unit.slice(0,3)===u||u==='met'&&a.unit==='m'&&a.n===n)&&!(u==='len'&&n===1))bad('Nobody said "'+m[0]+'"',x,/min|sec/.test(u)&&/tread|above/i.test(text))}
  if(/\b(?:a|one|full) (?:full )?minute\b/i.test(x)&&!/minute/.test(F.t))bad('Nobody asked for a minute',x,/tread|nose|above/i.test(text))
  // the instructor keeps watching
  if(/\b(?:instructor|I) (?:will )?(?:jump|dive|swim|glide|go under|push off)s?\b/i.test(x)||/\bwatch me (?:jump|dive|tuck|go under|swim)\b/i.test(x))bad('The instructor shows it from the deck with arms and words, and keeps watching the class',x,true)
  if(F.older&&/\b(?:motor ?boats?|choo|superstars?|little ones|buddies|teddy|froggy|splashy|yay|magic(?:al)?)\b/i.test(x)&&!/\bbuddies\b/i.test(F.said))bad('Too young for this class',x)
  if(/\bmeet(?:s|ing)? (?:your|their|the|a|in|each)\b|\btoward(?:s)? (?:each other|one another|(?:your|their) partner)\b/i.test(y))bad('Swimmers never travel toward each other',x,true)
  if(/\b(?:swimmer|preschool|adult|parent and tot) (?:[1-6]|one|two|three|four|five|six)\b/i.test(x)&&!/\bswimmer (?:one|two|1|2)\b/i.test(x))bad(/^swimmer/i.test((x.match(/\b(?:swimmer|preschool|adult|parent and tot) (?:[1-6]|one|two|three|four|five|six)\b/i)||[''])[0])&&F.count?'Do not give swimmers numbers. Write "the next swimmers in line" instead':'Never name a program level',x)
  if(/\bstand/i.test(y)&&/\bears in\b/i.test(y)&&!F.tot)bad('Nobody can stand with their ears in the water. Put the standing and the back position in two different steps',x)
  for(const [re,why,n2] of W.BANNED)if(!(F.dive&&/\buntil (?:your|the|their) hands\b/i.test(x))&&re.test(x)&&!(n2&&NOT.test(x)))bad(why,x,true)
  const u=/[a-z]/.test(x)?W.unreal(x,F.said):'';if(u&&/^(?:step|setup)/.test(k)&&!/close|caller|helps?\b|^(?:little|swimmers?|grown|partner|leader|pairs?)/.test(u))bad(typeof u==='string'&&u.length>3?u:'That is not real equipment',x)
 }
 const home=FUN.worldsIn(F.said);if(FUN.worldsIn(String(text).replace(/\bspaces?\b/gi,' ')).some(w=>!home.includes(w)))bad('No theme or pretend world was asked for',text)
 return out}
const whoOf=(F,s)=>{const w=String(s.who||'').toLowerCase();return /instructor|teacher|coach/.test(w)?'':/group (?:one|1|a)\b/.test(w)?'group one':/group (?:two|2|b)\b/.test(w)?'group two':/every|all|both|class|swimmers?$|pairs|partners|grown|caregiver|parent/.test(w)&&!/with(?:out)?\b/.test(w)?'*':w}
function walk(P,F){const out=[],bad=(why,k,unsafe)=>out.push({k:k||'steps',why,text:'',unsafe:!!unsafe}),st=P.steps
 for(const [k,t] of sections(P))out.push(...read(F,k,t))
 if(st.length<4)bad('Give at least five steps. The instructor needs the whole script')
 const script=st.map(s=>s.say+' '+s.do).join(' '),all=script+' '+P.setup+' '+P.goal+' '+P.next_round,dAll=digits(all),spoken=st.filter(s=>String(s.say||'').trim().split(/\s+/).length>1)
 if(spoken.length<3)bad('Too few lines to say out loud. Each swimmer step needs the exact words to say')
 // the skill the instructor named is what the steps practise, and nothing they did not name takes its place
 for(const [re,n] of [[/\bfront crawl\b|\bfreestyle\b/i,'front crawl'],[/\bback crawl\b|\bbackstroke\b/i,'back crawl'],[/\bbreaststroke\b/i,'breaststroke'],[/\bbutterfly\b/i,'butterfly'],[/\begg ?beater\b/i,'eggbeater'],[/\bsomersault/i,'somersaults'],[/\bhandstand/i,'handstands']])if(F.point.length&&re.test(all+' '+P.title+' '+P.skill)&&!re.test(F.said)&&!F.point.some(k=>re.test(k)))bad('The point is '+F.point.join(' and ').toLowerCase()+'. Nobody asked for '+n+'. Take it out')
 if(/\bclap/i.test(all)&&!/\bclap|\bsong|\bmusic|\brhythm|\bbeat\b/i.test(F.said))bad('Nobody asked for clapping. Take it out')
 // two rounds: every step starts where that swimmer already is, and the last one ends where the first began
 const start={},pos={},names=[...new Set(st.map(s=>whoOf(F,s)).filter(w=>w&&w!=='*'))];if(!names.length)names.push('*')
 for(const r of [1,2]){st.forEach((s,i)=>{const w=whoOf(F,s);if(!w)return
   for(const n of w==='*'?names:[w]){if(pos[n]===undefined){pos[n]=start[n]=s.from}
    else if(pos[n]!==s.from&&!(r===2&&i===0))bad('Step '+(i+1)+' starts at the '+s.from+', but the swimmers are at the '+pos[n]+'. Add the step that gets them there')
    pos[n]=s.to}})
  if(r===1)for(const n of names)if(pos[n]!==undefined&&pos[n]!==start[n]&&!(pos[n]==='far wall'&&/far|other|back/i.test(P.next_round))){bad('The round ends at the '+pos[n]+' but starts at the '+start[n]+'. Add how swimmers get back'+(start[n]==='pool edge'?': they climb out at their own spot':''),'steps',start[n]==='pool edge');for(const m of names)pos[m]=start[m];break}
  if(out.some(o=>o.k==='steps'))break}
 // contact with the wall, or with a grown-up, in every step
 st.forEach((s,i)=>{const w=whoOf(F,s);if(!w)return;const g=F.groups.find(g=>g.name===w),hold=F.hold||g&&g.hold||w==='*'&&F.groups.length&&F.groups.every(g=>g.hold)
  if(hold&&(!/wall/.test(s.hands)||F.bothHands&&s.hands!=='both on the wall'||s.from!==s.to))bad('Step '+(i+1)+': '+(g?Cap(g.name)+' keeps':'swimmers keep')+' hold of the wall and stay there','steps',true)
  if(F.tot&&!/held|holding a little/.test(s.hands))bad('Step '+(i+1)+': the grown-up is holding the little one','steps',true)
  if(F.still&&s.from!==s.to)bad('Step '+(i+1)+': everyone stays in one place')})
 // a start that is really given, before anybody moves
 {const sig=String(P.start_signal||'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>1&&!/^(?:the|say|says|when|instructor|one|two|word|call|calls|called|signal|shout|and|or|single|quick)$/.test(w));if(!sig.length&&!/one|two|number|call/i.test(P.start_signal||''))bad('There is no start signal','start_signal')
  else if(sig.length&&!sig.some(w=>script.toLowerCase().includes(w.replace(/(?:s|ed|ping)$/,''))))bad('The start signal "'+P.start_signal+'" is never given in the steps','start_signal')}
 for(const [i,x] of st.entries())if(!whoOf(F,x)&&/^(?:clap|call|say|show|point|demonstrate|signal|blow)\b/i.test(x.say))bad('Step '+(i+1)+': "'+x.say+'" is an order to the instructor. Put it in do, and put the words the swimmers hear in say')
 {const go=st.findIndex(x=>whoOf(F,x)&&/\b(?:push(?:es)? off|kicks?|swims?|glides?|jumps?|blows?|pulls?|treads?)\b/i.test(x.do)&&!/\bready\b/i.test(x.do)),rule=/\brule\b|\bif i (?:say|call|clap)\b|\bdouble it\b|\btwice they\b/.test(F.t);if(rule&&go>0&&!st.slice(0,go).some(x=>/\b(?:if|when|same|twice|double)\b/i.test(x.say)&&/\b(?:double|twice|again|same|means|instead)\b/i.test(x.say)))bad('Say the whole rule to the swimmers before anybody moves')
  if(/\bcall a number\b|\bcall(?:ing)? (?:out )?(?:a |the )?numbers?\b/.test(F.t)&&!st.some(x=>/^\W*(?:\w+\W+){0,3}$/.test(x.say)&&/\d/.test(digits(x.say))))bad('Really call the number in say, for example "Three!". Use the example numbers the instructor gave, in order, and in do say how many everyone does')}
 const lastSay=spoken.length?spoken[spoken.length-1].say:'';if(/^(?:ready|get ready|here we go)\W*$/i.test(lastSay))bad('The script stops at "'+lastSay+'"')
 // what the instructor asked for has to be there
 if(F.position==='back'&&!/\bbacks?\b/i.test(script))bad('They said on their backs. Say it in the steps','steps',true)
 if(F.position==='side'&&!/\bsides?\b/i.test(script))bad('They said on their sides. Say it in the steps')
 for(const a of F.amounts){const u=a.unit.split(' ').pop().replace(/(?:es|s)$/,'').slice(0,4);if(!new RegExp('\\b(?:'+a.n+(a.n===1?'|a':'')+')\\b[^.!?]{0,22}\\b'+(u==='m'?'m':u),'i').test(dAll)&&!(a.n===2&&new RegExp('\\b(?:double|twice|again|both)\\b','i').test(all)))bad('The instructor said "'+say(a.n)+' '+a.unit+'". Keep it exactly')}
 for(const g of F.gear)if(!g.re.test(all))bad('The instructor said '+g.name+'. Use them the way they said');else if(g.count&&F.count>g.count&&!/\b(?:pass|passes|trade|trades|swap|swaps|hand|hands) (?:\w+ ){0,4}(?:on|over|to|with|it|them|boards?|jobs|places)\b|\bpass/i.test(script+' '+P.next_round))bad('Say who passes the '+g.name+' to whom, and where')
 for(const g of F.groups){if(!st.some(s=>whoOf(F,s)===g.name))bad('Give '+g.name+' its own step with its own job');}
 if(F.mistake&&!st.some(x=>/\bcounts?\b|\bonly\b/i.test(x.say)))bad('Tell the swimmers the rule before they go: when does a try count, and when does it not count')
 if(F.mistake){const w=(F.mistake.match(/[a-z]{4,}/g)||[]).filter(x=>!/^(?:they|their|straight|instead|before|with|when|that|keep|just|keeps?|wall|water|pool|forget\w*|always)$/.test(x)).map(x=>x.replace(/(?:ing|es|s)$/,'').slice(0,5));if(w.length&&!w.some(x=>String(P.goal).toLowerCase().includes(x)))bad('The goal has to catch the mistake: they '+F.mistake,'goal')}
 {const ent=F.entry&&/\bjump|\bdiv(?:e|es|ing)\b|\bcannon/i.test(script);if(F.dive&&!/\bdeep\b/i.test(all))bad('Say that the dives are in deep water','setup',true);if(ent&&!/\bclear\b/i.test(all))bad('Before every jump or dive, swimmers check that their landing space is clear','steps',true)}
 {const mx=Math.min(...F.levels.map(l=>TREAD[l]||999));const m=/\b(\d{1,3}) (second|minute)/.exec(digits([P.goal,P.easier,P.harder,script].join(' ')));if(m&&/tread/i.test(F.said)&&!/second|minute/.test(F.t)&&(+m[1])*(m[2]==='minute'?60:1)>mx)bad('That is longer than this level treads','goal',true)}
 for(const k of ['easier','harder'])if(!/\bblow|\bbreath|\bbubble/i.test(P[k]||'')&&/^(?:\W*(?:take|have) (?:a|more|three|extra)\b[^.]*\b(?:rest|breath|break)s?|[^.]*\b(?:shorter|longer|faster|farther|further|(?:increase|raise|add to) the (?:speed|distance|number|time)|larger number|bigger number|more (?:kicks|lengths|laps|strokes|seconds))\b)/i.test(P[k]||''))bad('Change the help or the task, not the distance, time or speed',k)
 for(const k of ['goal','watch','setup','practising'])if(!String(P[k]||'').trim())bad('The '+k+' is missing',k)
 {const t=String(P.title||'').trim();if(!t||t.split(/\s+/).length>5||/\b(?:or|and|the|of|to|a)$/i.test(t))bad('The title is two to four words that name the main action','title')}
 const seen=new Set();return out.filter(o=>{const k=o.why+o.text;if(seen.has(k))return false;seen.add(k);return true})}

/* ---------- 4. write ---------- */
const quo=t=>t.replace(/“([^”]*)”|"([^"]*)"/g,(m,a,b)=>'‘'+(a||b||'')+'’').replace(/["“”]/g,'')
const EXTRA=/^(?:easier|harder|variation[12]|notes|why|title|practising|ready_for|skill)$/
function plan(r){const a=x=>Array.isArray(x)?x:[],T=Writer.tidy,s=x=>T(x==null?'':x).replace(/\b(?:his|her) (?=\w)/g,'their '),v=x=>({name:s(x&&x.name).toUpperCase().replace(/[.:]$/,''),text:end(s(x&&x.text))}),bare=x=>s(x).replace(/^["“(]+|["”)]+$/g,'').trim()
 const P={};for(const k of ['title','skill','practising','setup','start_signal','next_round','goal','watch','why','ready_for','easier','harder'])P[k]=s(r&&r[k])
 for(const k of ['practising','setup','goal','why','easier','harder','ready_for'])P[k]=Cap(end(P[k]))
 if(P.practising&&!/^Practis/i.test(P.practising))P.practising='Practising '+(P.skill||'the skill').toLowerCase().replace(/\.$/,'')+': '+P.practising.replace(/^[A-Z](?=[a-z])/,c=>c.toLowerCase())
 P.title=P.title.replace(/^["“]|["”.]$/g,'').toUpperCase();P.next_round=bare(P.next_round);P.moves=a(r&&r.moves).filter(m=>m&&m.name).map(m=>({name:s(m.name),position:String(m.position||'other').toLowerCase(),how:Cap(end(s(m.how)))})).slice(0,5)
 P.steps=a(r&&r.steps).filter(x=>x&&(x.say||x.do)).map(x=>({who:s(x.who),say:end(Cap(bare(x.say))),do:end(Cap(bare(x.do))),from:String(x.from||'start wall').toLowerCase(),to:String(x.to||x.from||'start wall').toLowerCase(),hands:String(x.hands||'free').toLowerCase()})).slice(0,10)
 P.notes=a(r&&r.notes).map(x=>Cap(end(s(x)))).filter(Boolean).slice(0,3);P.variation1=v(r&&r.variation1);P.variation2=v(r&&r.variation2);return P}
function write(P,F,bag){const g={aka:'',goal_type:'Goal',explanation:[],warn:[]},ok=k=>!bag.some(b=>b.k===k)
 g.title=ok('title')?P.title:String(F.skills[0]||'SWIM GAME').toUpperCase();g.skill=ok('skill')&&P.skill?P.skill.replace(/\.$/,''):F.skills.slice(0,2).join(' and ')
 g.level=F.tot?'Little ones held by their own grown-up.':F.nervous?(/A/.test(F.band)?'Adults':'Swimmers')+' who are new or a little nervous in the water.':ok('ready_for')&&/^(?:swimmers|adults|teens)/i.test(P.ready_for)?P.ready_for:'Swimmers who are ready for '+(F.skills[0]||'this skill').toLowerCase()+'.'
 // from the facts, never from the writer
 const gear=F.gear.map(q=>(q.count?say(q.count)+' ':'')+(q.count===1?q.name.replace(/s$/,''):q.name)).join(', ');g.equipment=(gear?Cap(gear)+'.':'None.')+(F.stand&&!F.tot?' Water where swimmers can stand.':F.deep||F.noShallow?' Deep water.':'')
 g.point=ok('practising')?P.practising:'Practising '+g.skill.toLowerCase()+'.';g.setup=P.setup
 for(const s of P.steps){const ins=!whoOf(F,s),same=s.say&&s.do&&digits(s.say).replace(/\W/g,'').includes(digits(s.do).replace(/\W/g,''));if(s.say)g.explanation.push('"'+quo(s.say)+'"');if(s.do&&!same)g.explanation.push('('+s.do.replace(/[()]/g,'')+')')}
 if(P.next_round&&!g.explanation.some(x=>x.toLowerCase().includes(P.next_round.toLowerCase().slice(0,25))))g.explanation.push('"'+quo(end(Cap(P.next_round)))+'"')
 g.explanation=g.explanation.filter((x,i,a)=>x!==a[i-1])
 const ds=[];for(const m of P.moves){const c=cueFor(F,m)||(read(F,'moves',m.how).length?null:{move:m.name,how:m.how});if(c&&!ds.some(d=>d.move===c.move))ds.push(c)}
 if(!ds.length)for(const [move,how] of Object.entries(technique(F)))ds.push({move,how});g.demos=ds.slice(0,4)
 g.technique_label=(ds[0]||{move:g.skill}).move;g.technique='Watch for this: '+end(P.watch.replace(/^(?:watch (?:for|that|if)|look for|look at)\s+(?:this:\s*)?/i,'').replace(/^./,c=>c.toLowerCase()))
 g.goal=P.goal;if(F.position==='back'&&!/\bback/i.test(g.goal))g.goal=end(g.goal)+(F.tot?' The little one stays on their back, ears in and face clear.':' It only counts on the back.');if(F.position==='side'&&!/\bside/i.test(g.goal))g.goal=end(g.goal)+' It only counts on the side.'
 g.why=ok('why')?P.why:'';g.notes=ok('notes')?P.notes.slice(0,2):P.notes.filter(n=>!read(F,'notes',n).length).slice(0,2)
 for(const q of F.gear)if(q.count&&F.count>q.count)g.notes.unshift('With '+say(F.count)+' swimmers and '+say(q.count)+' '+q.name+', it takes '+say(Math.ceil(F.count/q.count))+' trips for everyone to have a turn.')
 if((F.deep||F.noShallow||/tread|egg ?beater/i.test(F.said))&&!F.hold&&!/tired/i.test(g.setup+g.notes.join(' ')))g.notes.push('Anyone who is tired holds the wall. That is always allowed.')
 const way=POOL.WAYS[F.skills.find(n=>POOL.WAYS[n])]||['',''];for(const [k,i,alt] of [['easier',0,F.hold?'Do just the first part, as many times as they like.':F.tot?'Stay in one place and sway slowly.':'Stay right beside the wall and try it once with the instructor close by.'],['harder',1,'Every try looks the same as the best one.']])g[k]=ok(k)&&P[k]?P[k]:way[i]&&!F.tot&&!F.groups.length&&!read(F,k,way[i]).length?way[i]:alt
 for(const [k,n] of [['variation1','game1'],['variation2','game2']]){const m=P[k];g[n]=m&&m.text&&m.name&&m.text.length>50&&ok(k)?{name:m.name,text:m.text,reinforces:''}:{name:'',text:'',reinforces:''}}
 if(!g.game1.text&&g.game2.text){g.game1=g.game2;g.game2={name:'',text:'',reinforces:''}}
 return g}

// Two groups that both hold the wall, each with its own job, need no writer: the plan is always the same shape.
const WALLJOBS=[[/bubbl|blow/,()=>['blow a long, slow stream of bubbles, then lift up for a breath','Bubbles','front','lips at the water, blowing slowly','bubbles']],
 [/whip kick/,b=>['whip kick '+(b?'on your back':'on your front'),b?'Whip kick on the back':'Whip kick',b?'back':'front','the feet go wider than the knees','whip kick']],
 [/kick/,b=>['flutter kick '+(b?'on your back':'on your front'),b?'Flutter kick on the back':'Flutter kick',b?'back':'front','the kick makes bubbles, not big splashes','flutter kick']]]
// Fewer boards than swimmers: everybody travels every trip, and the boards move along the line.
const TRIPS=[[/kick/,'side','side kick','Side kick','the ear rests on the long arm, and the kicks are small and quick'],[/whip kick/,'back','whip kick on your back','Whip kick on the back','the knees stay under the water'],[/whip kick/,'','whip kick','Whip kick','the feet go wider than the knees'],[/kick/,'back','kick on your back','Flutter kick on the back','the knees stay under the water'],[/kick/,'','kick on your front','Flutter kick','the kick makes bubbles, not big splashes']]
function passing(F){const q=F.gear[0],n=F.count;if(F.gear.length!==1||!q.count||!n||q.count>=n||!/board|noodle/.test(q.name)||F.skills.length!==1||F.position==='rolling'||F.tot||F.hold||F.groups.length||F.nervous||/\btag\b|\bpartner|\bpairs?\b|\brelay|\bteams?\b|\brule\b|\bif i\b/.test(F.t)||F.levels.some(l=>/^(?:Pre|Parent|Swimmer 1|Adult 1)/.test(l))||/^P|T/.test(F.band))return null
 const k=TRIPS.find(t=>t[0].test(F.t)&&(!t[1]||t[1]===F.position));if(!k)return null
 const thing=q.name.split(' ').pop(),things=thing,b=q.count,m=F.amounts.find(a=>/^m/.test(a.unit)),far=m?say(m.n)+' metres':'',end1=m?'the '+far.replace('metres','metre')+' mark':'the far wall',trips=Math.ceil(n/b),B=say(b)+' '+(b===1?thing.replace(/s$/,''):things),mid=m?'marker':'far wall',who=b===1?'the first swimmer':'the first '+say(b)+' swimmers',next=b===1?'the next swimmer':'the next '+say(b)+' swimmers',rest=b===1?'the '+thing.replace(/s$/,''):b===2?'both '+things:'the '+things,wait=m?(F.stand?'stand up':'stay beside the wall and hold it'):'hold the wall',st=(w,sy,d,from,to,h)=>({who:w,say:sy,do:d,from,to,hands:h||'free'}),bodies=k[2].replace('your','their')
 if(m&&!F.stand&&F.deep)return null
 return {title:'pass the '+things,skill:k[3].toLowerCase()+' with and without a '+thing.replace(/s$/,''),practising:'Practising '+k[3].toLowerCase()+': everyone kicks on every trip, and the '+things+' move along the line so everybody gets a turn.',
  setup:'All '+say(n)+' swimmers line up side by side at the wall, an arm’s length apart. '+Cap(who)+' in the line hold'+(b===1?'s':'')+' the '+(b===1?thing.replace(/s$/,''):B)+'. The other '+say(n-b)+' go without. The instructor stands to one side, where the whole line can be seen.',
  moves:[{name:k[3],position:F.position||'front',how:''}],
  steps:[st('everyone','Swimmers, line up at the wall. This order is your order the whole time.','Everyone lines up side by side, and '+who+' take'+(b===1?'s':'')+' the '+things+'.','start wall','start wall'),
   st('everyone','With or without a '+thing.replace(/s$/,'')+', you do the same job: '+k[2]+'.','The instructor shows it once with a '+thing.replace(/s$/,'')+' and once without.','start wall','start wall'),
   st('everyone','On “go”, '+k[2]+' to '+end1+' and '+wait+'.','Everyone gets ready.','start wall','start wall'),
   st('everyone','Go!','All '+say(n)+' '+bodies+' to '+end1+' at the same time. '+Cap(say(n-b))+' go without.','start wall',mid),
   st('everyone','Pass '+rest+' along to '+next+' in line.','The '+things+' go hand to hand along the line. Nobody throws one.',mid,mid),
   st('everyone','Same job, back to the wall. Go!','All '+say(n)+' '+bodies+' back to the wall.',mid,'start wall'),
   st('everyone','Hold the wall, and pass '+rest+' along again.',Cap(next)+' take'+(b===1?'s':'')+' the '+things+'. After the end of the line, the '+things+' go back to the start of it.','start wall','start wall')],
  start_signal:'Go',next_round:'New hands on the '+things+'. We go again.',goal:'Everyone has a turn with a '+thing.replace(/s$/,'')+'. On every trip, with it and without it, '+k[4]+'.',watch:k[4],why:'Trying it with a '+thing.replace(/s$/,'')+' and then without shows swimmers what their own body has to do.',ready_for:'Swimmers who can '+(/side/.test(k[2])?'kick on their side':'kick')+' without help.',notes:['Everyone moves on every trip. Nobody sits out while they wait for a '+thing.replace(/s$/,'')+'.'],
  easier:'For the first two trips, the instructor stays beside the swimmers who have no '+thing.replace(/s$/,'')+'.',harder:'On the trip right after a turn with the '+thing.replace(/s$/,'')+', keep the exact same body shape without it.',
  variation1:{name:'SWIMMERS SAY GO',text:'Whoever is holding a '+thing.replace(/s$/,'')+' calls “go” together for that trip. The instructor checks that everyone is ready first.'},variation2:{name:'SAME OR DIFFERENT',text:'After a trip with a '+thing.replace(/s$/,'')+', the swimmer tells the person beside them one thing that felt different. Then the '+things+' pass along and everyone goes again.'}}}
function locked(note,levels){const F=facts(note,levels);const ps=passing(F);if(ps)return ps;if(F.groups.length!==2||!F.groups.every(g=>g.hold)||/\btag\b|\bpartner|\brelay\b/.test(F.t)||F.gear.length)return null
 const js=F.groups.map(g=>{const j=WALLJOBS.find(w=>w[0].test(g.job)),others=Writer.skillsIn(g.job).length;return j&&others<=1?j[1](/\bbacks?\b/.test(g.job)):null});if(!js[0]||!js[1]||js[0][1]===js[1][1])return null
 const c=F.groups.map(g=>say(g.count)),st=(who,sy,d)=>({who,say:sy,do:d,from:'start wall',to:'start wall',hands:'one on the wall'}),both=t=>t.replace('your','their'),third=t=>both(t).replace(/^blow/,'blows').replace(/then lift/,'then lifts').replace(/^(whip|flutter) kick/,'does $1 kick')
 return {title:js.map(j=>j[4]).join(' and ').split(' ').slice(0,5).join(' '),skill:js.map(j=>j[1].toLowerCase()).join(' and ')+' at the wall',practising:'Practising two skills at one wall: group one works on '+js[0][4]+' and group two works on '+js[1][4]+', at the same time.',
  setup:'Everyone holds the same wall, an arm’s length apart. Group one is the '+c[0]+' swimmers right beside the instructor. Group two is the '+c[1]+' swimmers next to them. The instructor stays beside group one, where both groups can be seen.',
  moves:js.map(j=>({name:j[1],position:j[2],how:''})),
  steps:[st('everyone','Everyone, hold the wall. It is yours the whole time.','Everyone holds the wall and finds their own space.'),st('group one','Group one, your job is to '+js[0][0]+'.','The instructor shows it once, then group one tries it once.'),st('group two','Group two, your job is to '+js[1][0]+'.','Group two tries it once, holding the wall.'),st('everyone','Start on “go”. When I say “stop”, both hands on the wall and eyes on me.','Everyone gets ready.'),st('everyone','Go!','Group one '+third(js[0][0])+'. Group two '+third(js[1][0])+'. Nobody leaves the wall.'),st('everyone','Stop!','Everyone holds the wall with both hands and rests.')],
  start_signal:'Go',next_round:'Take a breath. Same job, same spot. We go again.',goal:'Everyone starts on “go”, stops on “stop”, and keeps hold of the wall. For group one, '+(js[0][4]==='bubbles'?'the bubbles last until the breath is finished':js[0][3])+'. For group two, '+(js[1][4]==='bubbles'?'the bubbles last until the breath is finished':js[1][3])+'.',
  watch:'group one first, every time. Then check that in group two, '+js[1][3],why:'One wall and one start call let two levels work at the same time, close to the instructor.',ready_for:'Swimmers who can hold the wall by themselves.',notes:['Stay beside the newer swimmers. Look along the wall to coach the stronger group.'],
  easier:'Group one does one small try at a time and rests. Group two puts the legs down between kicks.',harder:'Group one does three slow tries in a row, lifting up for a breath between each. Group two holds the finish of every kick, long and still, before the next one.',
  variation1:{name:'PICK THE CALLER',text:'The instructor picks one swimmer to call “go” for both groups, and that swimmer starts their own job right after calling it. The instructor still calls “stop”, and a new caller is picked every round.'},variation2:{name:'COUNT IT OUT',text:'Before “go”, each swimmer says how many good ones they will do. They stop when they reach their own number and hold the wall. Both groups do their own job the whole time.'}}}

/* ---------- all together ---------- */
async function make(note,levels,tools){const {ask,alive,tell,extra}=tools,F=facts(note,levels),data={transcript:F.said,facts:told(F),correct_technique:technique(F),...(F.levels.length?{age_rules:LEVELS.BANDS[F.band].rules}:{}),...(extra||{})}
 let best=null
 if(tools.plan){const P=plan(tools.plan),bag=walk(P,F);if(window.WRITER_LOG)WRITER_LOG({F,P,bag});if(!bag.some(b=>!EXTRA.test(b.k)))best={P,bag,cost:0}}
 for(let i=0;i<4&&!(best&&best.cost<5)&&alive();i++){let r=null,from=null
  // the last rewrite starts from a card that already works, so only the instructor's own idea has to be added
  if(i===3){if(!tools.base)break;try{const b=await tools.base();if(b&&!/no script yet/.test((b.explanation||[]).join(' ')))from={what_to_do:'This card already works in the pool. Keep its places, its order and its safety. Change only what is needed to bring in the instructor’s own idea.',setup:b.setup,script:b.explanation,goal:b.goal,easier:b.easier,harder:b.harder}}catch(e){}if(!from)break}
  try{r=await ask(RULES,from?{...data,start_from_this_card:from,do_not_repeat:best.bag.slice(0,6).map(b=>b.why)}:best&&i===2?{...data,do_not_repeat:best.bag.slice(0,9).map(b=>b.why+(b.text?'. Never write: '+b.text:''))}:best?{...data,your_plan:best.P,fix_these:best.bag.slice(0,9).map(b=>b.k+': '+b.why+(b.text?'. You wrote: '+b.text:''))}:data,planFor(F),2600,i===2)}catch(e){if(!best)throw e;break}
  if(!r)return null
  const P=plan(r),bag=walk(P,F),cost=bag.reduce((a,b)=>a+(b.unsafe&&!EXTRA.test(b.k)?20:EXTRA.test(b.k)?1:5),0);if(window.WRITER_LOG)WRITER_LOG({F,P,bag})
  if(!best||cost<best.cost)best={P,bag,cost}
  if(best.cost<5)break;tell(i>1?'Rewriting it from a card that already works…':i?'Walking the class through it again, try 3…':'Walking two rounds in the pool and fixing what did not work…')}
 if(!best||!alive())return null
 const g=write(best.P,F,best.bag),left=best.bag.filter(b=>!EXTRA.test(b.k)),unsafe=left.filter(b=>b.unsafe)
 if(unsafe.length||left.length>3){ // not good enough to teach from, so there is no script to read by mistake
  g.explanation=['(This card has no script yet. The plan did not work when the page walked it through the pool.)'];g.goal='';g.easier='';g.harder='';g.notes=[];g.demos=[];g.technique='';g.game1={name:'',text:'',reinforces:''};g.game2={name:'',text:'',reinforces:''};g.setup='';g.unfinished=true
  g.warn=['The writer could not make a card that works for this one. What went wrong: '+(unsafe.length?unsafe:left).slice(0,2).map(b=>b.why).join('. ')+'. Press Make again for another try.']}
 else{// rules cannot catch every odd sentence, so the lessons where a wrong line could hurt someone say so
  const risk=F.dive?'dives':F.entry?'jumps or entries':F.tot?'little ones':/\bhandstand|\bsomersault/.test(F.t)?'upside down skills':F.nervous?'nervous swimmers':'';g.warn=left.slice(0,2).map(b=>'Check this part: '+b.why+'.');if(risk&&best.P&&!tools.plan)g.warn.push('The free writer wrote this one, and it has '+risk+'. Read every line before you teach it.')}
 return {g,F}}
return {locked,facts,told,plan,walk,write,make,read,technique,RULES,PLAN}
})()
