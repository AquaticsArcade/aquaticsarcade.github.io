// The writer: what is sent to the private helper, and what is checked before a game reaches the page.
// The page holds no keys. The helper adds them and only accepts requests that open with the words below.
window.Writer=(function(){
'use strict'
const HELPER='https://script.google.com/macros/s/AKfycbymZjMMGMOLGn5keWEf2WiUvT2sWD7HGItO4BwWYjk4bvm8sGOk_sXFy2dowqtx8QyV/exec'
const CATEGORIES=['MULTI SKILL / Stroke Anatomy, Safety & Speed','PRESCHOOL and little learners','Parent and Tot','Water Orientation, Controlled Movement, Body position and Balance','Breath Control, Bubbles, Face-in Eyes Open','Floats, ears-in & Recovery rolls and flips','Glides, Streamlines, Starts & Push Offs','Flutter /Freestyle kick','Back Crawl','Front Crawl and Side Breathing','Treading, Eggbeater, Sculling','Whip & Breaststroke KICK','Breaststroke PULL','Breaststroke TIMING breathing and full Breaststroke','Underwater Skills & Swims. Handstands, somersaults etc.','Entries of all kinds, Roll-in, Jumps, & Dives','Watersmart Activities, Swim to Survive & Swim to Survive PLUS, Pool/water Safety','Swim Patrol, Rookie Ranger, Star & higher water safety skills']

const RULES=`Read the ENTIRE transcript before you write. A swim instructor talked out a messy idea for a swim game. Turn it into ONE activity card another instructor can read on deck in 30 seconds and run.

THE SKILL. When main_skill is given, that is what this card teaches: skill and point start with it, and other skills are only how swimmers get there.
WHY IT IS FUN. The skill is the only way to win, and swimmers can see for themselves when it works. keep_this_fun lists what already makes this idea fun. Protect it and let it run the whole game.
STAY TRUE. It is the instructor's game. Keep their theme, moves, equipment, jokes and rules. Fix dictation slips by meaning ("wet kick" is whip kick). Work out the real swim skill under the theme. If they just say "kick", it is flutter kick. skills_this_level_has only shows how hard things should be; never swap in a skill from it that they did not describe. "Me" and "I" in the notes are always the instructor, never a swimmer. Picture each step before you write it: a swimmer in a streamline has empty hands, and equipment appears only at the moment it is used. Do not add equipment, scoring or steps they did not say; anything extra is marked "Optional:". Your own ideas go only in easier, harder, game1 and game2.

KNOW THE POOL. equipment_facts says what each thing really does. Use a thing only for what it does, and use nothing that is not listed there or said by the instructor. No towels, ropes, chalk or paper in the water. Things that sink are on the bottom, things that float are on top. Follow water. Have enough for every swimmer to go at the same time. If they pick up from the bottom, say how: go under first, arms by the ears, look, reach with a hand, push up to the surface.
games_like_this are proven games for this skill. Learn from how they work, but never take equipment or a task from them that the instructor did not say, and the theme and words stay the instructor's.
DO NOT INVENT. Organize, clarify and polish the instructor's idea. List the actions the instructor said, in their order (climb on, jump off, swim back). Each one is a line of the script, and no other action is added. A number the instructor said (a minute, three times) is on the card.
ONE THEME. Use the instructor's pretend world and no other. If they gave none, add none: swimmers are swimmers.
PLAY IT TWICE. One start signal only, said before anyone goes under, because swimmers under the water cannot hear. If things are collected and the game repeats, a line says how they go back to where they started. The goal must be possible to miss, and must match the script. Do not add mechanics, equipment, scoring, characters, consequences or extra steps that were not said or clearly implied. List only equipment the game actually uses.
CLEAR CARD. point says in one sentence what is practised and the pretend reason. goal says how the class knows it is done. explanation is one clear pattern the class repeats: a start signal the instructor says out loud, what everyone does, where they finish, then again. Show the skill once before they go. Every line is a complete sentence an instructor could say or do.
Before you answer, run the game in your head with eight swimmers. Where is each one? What is each one doing right now? Can they reach it, see it and get back to the wall? Fix whatever does not work.

FIELDS
skill: plain words for what swimmers practise, with body position and help level.
level: what a swimmer can already do before trying this, in one human sentence, such as "Swimmers who can put their face in and push off alone." No ages, and never a program level name like Swimmer 2 or Preschool 3.
equipment: what to fetch, plus the space (wall, shallow, deep, deck).
title: short, funny, says what swimmers do. Use the instructor's name for it if they gave one. aka: a nickname they said, or empty.
point: "Practising X: what happens, in one or two sentences. One short hook sentence."
setup: where swimmers are and how they are grouped, one or two lines.
explanation: 6 to 9 short lines, a script to read aloud, in this order: a call to get ready; (the skill shown once, in brackets); the ONE start signal and what to do on it; (what everyone does, in brackets); where they finish; how they get ready to go again, with any equipment put back. Words to say go in quotation marks. Things to do go in (brackets) on their own line. One thing per line, broken where you would take a breath. Include a demo line. Example lines: "Rockets, hands on the launch pad!" / (Hold the wall with both hands.) / "When I say blast off, push and glide to me."
demos: every named move, float, animal or shape in the card, with what the body does. Example: move "Jellyfish", how "front float, arms and legs dangling." Empty list only if nothing is named.
technique_label and technique: name the main technique ("The Launch") and what good looks like, one or two sentences.
goal_type: "Win Condition" only if there is a real way to win, else "Goal". goal: one sentence. why: one sentence on why it matters.
notes: 1 to 3 things an instructor would not guess, such as a safety reason or a trick that makes it work.
easier and harder: change the equipment or the task, never the distance, time or speed.
game1 is playful, game2 is WILDER: a silly story, a surprise role, a ridiculous rule. Each is a real little game made from the same activity in two or three full sentences, with a name in capitals. Never a plain race. reinforces: a different skill for each, in plain words.
category: the one shelf this belongs on, by what swimmers practise, not the theme.
emoji: one emoji for the theme.

ALWAYS
Everyone is moving. All swimmers go together, or in two waves that trade straight away. Never one swimmer while the others wait, watch or cheer. Do not assume swimmers can stand; use the wall or edge.
Beginners stay within arms' reach and are helped in, out and back to the wall. Ask before touching a swimmer and give a no-touch way.
Never use tape. Clip or tie to the lane rope, float it on a flutter board, or put it on the deck or wall.
Kind to animals: no fishing, hunting, catching to eat, selling or killing. Turn it into helping, feeding or finding. Nothing scary.
No swimming under people or through legs. No breath-holding contests. PLAIN WORDS: say what the body does with plain verbs, such as go under, grab the ring, come up. No decorating adverbs such as gently or gracefully. A simple activity stays simple: never add a push off, a glide, a streamline or a kick that the instructor did not ask for. REAL THINGS ONLY: a real object in a game is equipment from equipment_facts or something the instructor said. If a real thing stands in for a story thing, say so plainly (the ring is the pretend fish egg). Never invent equipment (no giant foam shapes, no weighted or inflatable anything, no dice). Anything else is pretend and has no body: the instructor's voice, the wall, the water. No blindfolds, nothing across a face, nothing tied to a swimmer, no tethers or towing each other. No racing or chasing on the back; on the back one hand reaches first for the wall. No diving in shallow water. No whistles, push-ups or elimination. No races or scoring for beginners unless the instructor said so. The adult never looks away, even as a joke.
Technique: when correct_technique or approved_cues is given, use it for technique, demos and script, and say nothing that goes against it. Flutter kick from the hips with relaxed feet. Whip kick feet wider than knees. Treading is wide knees and circle feet, never bicycle. Never say pointy toes, windmill arms, cupped hands, zipper drill, frog kick, or lift your head to breathe.
Match the age and the level: when written_for is given, follow its age_rules in every line, build only from skills that level has, and let look_for shape the technique. later_skills are ahead of that level: the instructor asked for them, so keep them, but teach only the easiest first step. Without written_for, this card is for any swim program: name no age and no level, use words a child understands and jokes an adult enjoys, and let the skill set how hard it is.
Say swimmer, stomach, Parent and Tot. Canadian spelling, practise as the verb. Plain words, full sentences, no dashes, no markdown. Never write about yourself or name a source.

EXAMPLE of the voice and detail wanted. Never reuse its theme or words.
point: "Practising back floats: swimmers are sleepy otters who float on their backs until the tide comes in. Nobody can nap like an otter."
setup: "Swimmers along the wall in pairs. One floats, the other is the tide."
explanation: "Otters, it is nap time!" / "Watch how I nap." / (Show a back float: ears in, stomach up, arms out.) / "Lie back, ears in, look at the ceiling," / "and nap until you feel the tide." / (The partner makes gentle ripples beside them.) / "Tide's in! Roll over and swim home to the wall." / (Trade jobs.)
technique: "Ears are in and the stomach is up. The swimmer is calm enough to breathe normally."
notes: "Ripples stay beside the swimmer, away from the face, so nobody lifts their head."
easier: "Nap with a noodle under the arms." harder: "Hold a floating toy on the stomach like a clam and keep it dry."
game2: "OTTER HOTEL: The instructor is a fussy hotel manager who keeps bringing the wrong pillow. Otters float through every silly delivery, then roll over to ring the front desk bell on the wall."

If current_game and change_request are given, make only that change, fix whatever it affects, and return everything else word for word. If avoid is given, write a clearly different take on the same idea.`

// The games get a request of their own. The small free writer is far more playful when that is its only job, and with
// four to choose from, the page can drop any that break a rule.
const PLAY=`Read the ENTIRE transcript and the finished card. You are the funniest swim instructor on deck. Dream up extras for this exact card. The core skill stays exactly as taught.

games: FOUR twists on THIS SAME game. Each one is the card's game played again with ONE thing changed. The place, the equipment, the formation and what swimmers do with their bodies stay exactly as on the card. Never add equipment the card does not list. Never add a second task. What changes is the fun: a pretend role, the signal, who is in charge, or one fun rule. recipes holds three ways to change it: twist 1 uses the fun_rules of the first, twist 2 the second, twist 3 the third. Borrow only the trick, never the recipe's words, equipment or setting. Twist 4 is your own and obeys surprise_rules. Every twist stays in the pretend world of this card: if the card has penguins, all four have penguins. If the card has no pretend world, the instructor may take one silly role and swimmers stay swimmers. Nothing in a twist flashes, floats, waves or lights up unless it is real equipment on the card.
Each twist is two or three plain, complete sentences in this order: what is different this time, what swimmers do (the same skill as the card, all at once), and how everyone knows it worked. An instructor must be able to run it after one read. If a sentence needs reading twice, make it simpler. Names are short, funny and in capitals.
Nobody waits for a turn. If contests is "yes", points and class against instructor contests are welcome when good technique is what scores. Otherwise no races, relays, points or first one back: the class wins together, or fails in a funny way.
reinforces: another swim skill the game sneaks in, in plain words, different for each game.
Examples of the size and silliness wanted, never reuse them:
SILLY TRAFFIC COP: The instructor directs traffic: "REVERSE!" (kick backwards), "PARALLEL PARK!" (sidestep along the wall), "CAR WASH!" (go under). Make the cop laugh and you get waved through.
OTTER HOTEL: The instructor is a fussy hotel manager who keeps delivering the wrong pillow. Otters float through every silly delivery, then roll over and ring the front desk bell on the wall.
easier: one sentence. Change the equipment or the help, such as a noodle, a flutter board out front, a lifejacket or a partner. Never the distance, time or speed.
harder: one sentence. Change the task or the equipment, never the distance, time or speed.
notes: two things an instructor would not guess: a trick that makes this card run well, or what to look for. Never obvious things like stay close, be safe or use the wall.

Obey equipment_facts and water: use a thing only for what it really does, and use nothing that is not on the card or in that list.  Every new game must change what swimmers DO, not only what the instructor shouts, and its name is never the card's title. Easier and harder must really change this skill: more or less help, floating aid, or a new job for the body. Swimmers may not be able to stand, so nobody walks, hops, jumps over or crawls. A swimmer gliding in a streamline has empty hands. Beginners stay within reach and can always get to the wall. When written_for is given, every game follows its age_rules and uses only skills that level has. Call the instructor "the instructor" and "they", never I or me outside quotation marks. Never tape. No tethers, towing, swimming under people or through legs, breath-holding contests, blindfolds, chasing on the back, diving in shallow water, whistles or elimination. Kind to animals: no hunting, fishing, catching to eat, and food is never fish or meat. Nothing scary. Say swimmer and stomach. Canadian spelling. Plain words, full sentences, no dashes, no markdown.`

const S={type:'string'},obj=p=>({type:'object',properties:p,required:Object.keys(p),additionalProperties:false}),list=i=>({type:'array',items:i})
const mini=obj({name:S,text:S,reinforces:S})
const CORE={title:S,aka:S,skill:S,level:S,equipment:S,point:S,setup:S,explanation:list(S),demos:list(obj({move:S,how:S})),technique_label:S,technique:S,goal_type:{type:'string',enum:['Goal','Win Condition']},goal:S,why:S,category:{type:'string',enum:CATEGORIES},emoji:S}
const FULL=obj({...CORE,notes:list(S),easier:S,harder:S,game1:mini,game2:mini}),EXTRAS=obj({games:list(mini),easier:S,harder:S,notes:list(S)})
const packet=(rules,data,schema,limit)=>({model:'openai/gpt-oss-20b',quality:'best',messages:[{role:'system',content:rules},{role:'user',content:JSON.stringify(data)}],temperature:.2,reasoning_effort:'low',max_completion_tokens:limit,response_format:{type:'json_schema',json_schema:{name:'swimgame',strict:true,schema}}})

// How each skill is done, so the writer never makes up technique. Only the ones that fit the notes are sent.
const HOW=[
 [/\b(?:to|on|off|from) the bottom\b/i,'Picking up from the bottom','Go under first with the arms by the ears, look with eyes open, let a little air out, grab it with a hand, push up off the bottom and swim back to the wall.'],
 [/streamline|glid|push.?off|rocket|torpedo|blast/i,'Streamline','Arms long past the head, hands stacked, arms squeezing behind the ears, face in, body long and still.'],
 [/flutter|\bkick/i,'Flutter kick','Small, quick kicks from the hips, a slight knee bend, loose relaxed feet that stay in the water.'],
 [/whip|breaststroke/i,'Whip kick','Heels draw up and out, feet flexed and wider than the knees, circle around and squeeze the feet together.'],
 [/egg.?beater/i,'Eggbeater','In deep water. Sit wide with wide knees. The legs take turns, one whip kick leg at a time, feet flexed, head stays level.'],
 [/tread/i,'Treading','In deep water. Sit wide in the water, wide knees, circle the feet, hands sweep side to side.'],
 [/front crawl|freestyle|side breath/i,'Front crawl','One arm waits out front. Roll the whole body, breathe to the side with one goggle in the water, pull past the hip.'],
 [/back crawl|backstroke/i,'Back crawl','Arm is straight on top and bent underneath, little finger in first at 11 and 1 on a clock. One hand goes up before the wall.'],
 [/breaststroke/i,'Breaststroke','Pull, breathe, kick, glide. The pull is a small heart shape that ends under the chin, elbows higher than hands.'],
 [/float|on (?:their|your) backs?|starfish|jelly/i,'Back float','Ears in, chin up, stomach up, calm breathing.'],
 [/float|starfish|jelly/i,'Front float','Face in, arms and legs relaxed.'],
 [/bubble|bob|blow|submer|under ?water/i,'Bubbles','Breathe in above the water, breathe out slowly with the face in. No rubbing the face after.'],
 [/\bjump/i,'Jump entry','Jump out from the edge. Do not turn back to grab the wall.'],
 [/\bdiv(?:e|ing)/i,'Dive','Deep water only. Arms tight by the ears, head between the arms.'],
 [/sideways entry/i,'Sideways entry','Arms protect the head the whole way in.'],
 ...FUN.MORE.map(s=>[s.re,s.name,s.how])]
/* ---------- hearing the notes ---------- */
const CORE_RULES=RULES.split('\n').filter(l=>!/^(?:notes: 1 to 3|easier and harder|game1 is playful|notes: "|easier: "|game2: ")/.test(l)).join('\n').replace(' Your own ideas go only in easier, harder, game1 and game2.','')
function hearFix(t){return String(t||'')
 .replace(/\b(swimmers?|adult|preschool|pre)\s+(?:fork|fore)\b/gi,'$1 4').replace(/\b(swimmers?|adult|preschool)\s+(?:too|tu)\b/gi,'$1 2')
 .replace(/\bfront\s+(?:cruel|crow|crawled|call)\b/gi,'front crawl').replace(/\bback\s+(?:cruel|crow|call)\b/gi,'back crawl').replace(/\b(?:wet|wit|web)\s+kick\b/gi,'whip kick').replace(/\bwhipkick\b/gi,'whip kick')}
function levelsIn(text){
 let t=hearFix(text).toLowerCase();['one','two','three','four','five','six'].forEach((w,i)=>{t=t.replace(new RegExp('\\b'+w+'s?\\b','g'),i+1)})
 const names={swimmer:'Swimmer',swimmers:'Swimmer',swim:'Swimmer',preschool:'Preschool',pre:'Preschool','parent and tot':'Parent and Tot',adult:'Adult',adults:'Adult'},out=[]
 for(const m of t.matchAll(/\b(swimmers?|swim|preschool|pre|parent and tot|adults?)\s+(?:(?:like|level|levels|a|uh|um)\s+){0,2}([1-6])\b(?!\s*(?:m\b|met|sec|min|lengths?|laps?))((?:\s*(?:and|or|to|\/|-|,)?\s*[1-6]\b(?!\s*(?:m\b|met|sec|min|swimmers|noodles|rings|kids)))*)/g))
  for(const d of [m[2],...(m[3].match(/[1-6]/g)||[])]){const L=names[m[1]]+' '+d;if(IDEAS.bigIdeas[L]&&!out.includes(L))out.push(L)}
 if(/\bfitness swimmer\b/.test(t))out.push('Fitness Swimmer')
 return out.slice(0,3)}

/* ---------- checks on what comes back ---------- */
const no=/\b(?:no|not|never|without|instead of|rather than|avoid|don.?t|skip)\b/i
const BANNED=[
 [/\binstructor\b[^.!?]*\b(?:turns? (?:around|away)|turns? (?:their|his|her) back|back (?:is )?turned|(?:falls?|is|fast) asleep|(?<!pretend )snor(?:es|ing)\b(?! noise)|looks? away|covers? (?:their|his|her) eyes|hides? (?:their|his|her) (?:eyes|face)|not (?:looking|watching))|\bnobody is watching\b|\bwhen the (?:guard|boss|instructor) (?:turns|is not looking|looks away)/i,'The instructor never looks away from the swimmers, not even as a joke.',0],
 [/\b(?:swim|swims|swimming|go|goes|going|pass|passes|duck|ducks|crawl|crawls|dive|dives)\b (?:right |straight )?(?:under|underneath|beneath) (?:the|a|your|their|each|another|someone)[a-z’' ]{0,14}(?:mat|partner|buddy|board|noodle|legs?|bridge|instructor|friend|swimmer|person|raft|boat)\b/i,'Nobody swims under a mat, a board or another person.',0],
 [/\bstay(?:s|ing)? (?:down|under)\b[^.!?]*\b(?:as long as|until|longest)\b|\bhold(?:s|ing)? (?:your|their) breath\b|\bas long as (?:you|they) can\b[^.!?]*\bunder/i,'No breath-holding. Go under, do the job, come straight up.',0],
 [/\b(?:tie[sd]?|tying|strap(?:s|ped)?|clip(?:s|ped)?|attach(?:es|ed)?|fasten(?:s|ed)?|loop(?:s|ed)?)\b[^.!?]*\b(?:wrists?|ankles?|waists?|necks?|arms?|legs?|swimmers?)\b/i,'Nothing is tied or clipped onto a swimmer.',0],
 [/\b(?:in|between) (?:your|their|his|her|the) (?:teeth|mouths?)\b/i,'Nothing goes in a mouth.',0],
 [/\b(?:close|closes|closing|shut|shuts|cover|covers) (?:your|their) eyes\b|\b(?:with )?eyes (?:closed|shut)\b(?![^.!?]*\b(?:instructor|badly|wrong))|\bblindfold\w*/i,'Eyes stay open. No blindfolds and no closed eyes.',1],
 [/\bpedal\w*\b|\blike (?:riding )?a bi(?:ke|cycle)\b|\bbicycl\w+/i,'Treading and eggbeater are never a bicycle. Wide knees.',1],
 [/\bpoint(?:y|ed|ing|s)? (?:your |their |those |the )?toes\b|\btoes pointed\b/i,'Do not cue pointed toes. Loose, floppy feet for flutter kick, flexed feet for whip kick.',1],
 [/(?<!wide )\bknees together\b/i,'Knees together is not a cue here.',1],
 [/\blegs? (?:perfectly |completely |very )?(?:straight and stiff|stiff|locked)\b|\b(?:lock|locked|locking) (?:your|their|the) (?:hands|knees|legs|elbows)\b|\bhands (?:still )?locked\b/i,'Nothing is locked or stiff. Long and relaxed.',1],
 [/\bhips? (?:high|up)\b|\b(?:lift|raise)s? (?:your|their|the) hips\b/i,'Say body high or stomach up, not hips up, so nobody arches.',1],
 [/\b(?:tape[sd]?|taping)\b(?!\s+measure)/i,'Tape does not hold in a pool. Clip or tie it to the lane rope, float it on a flutter board, or set it on the deck.',1],
 [/\b(?:fishing|hunters?|kill(?:s|ed|ing)?|slaughter|butcher|(?<!(?:treasure|scavenger|toy|ring|colour|egg)\s)hunt(?:s|ed|ing)?|catch(?:es|ing)?\s+(?:a |the |some |more |your )?(?:fish|animals?)|eat(?:s|en|ing)?\s+(?:up\s+)?(?:a |the |all |your )?(?:fish|animals?|swimmers?|minnows?))\b/i,'Keep it kind to animals: no hunting, fishing or eating them. Make it helping, feeding or finding.',0],
 [/\b(?:sushi|seafood|shrimps?|lobsters?|bacon|sausages?|hot ?dogs?|steaks?|chicken (?:nuggets?|dinner)|fish (?:sticks?|and chips|dinner|soup))\b/i,'Food in a game is never an animal. Make it soup, pizza, cake or ice cream.',0],
 [/\b(?:under|through|between)\s+(?:\w+.?s?\s+){0,3}legs\b/i,'No swimming through legs.',1],
 [/\b(?:who can hold|hold(?:ing)?\s+(?:your|their)\s+breath)\b[^.!?]*\b(?:longest|as long as|contest|record)\b/i,'No breath-holding contests.',0],
 [/\b(?:arms?|elbows?)\s+(?:\w+\s+)?tucked\b|\btuck(?:ed|ing)?\s+(?:your\s+|the\s+|their\s+)?(?:arms?|elbows?)\b/i,'In a streamline the arms are long and squeeze behind the ears.',1],[/\b(?:swimmer|partner) is the instructor\b/i,'The instructor plays the instructor.',1],
 [/\bblindfold\w*/i,'Nothing across a face.',1],[/\bwhistles?\b/i,'No whistles. Lifeguards answer to them.',1],[/\bpush-?ups?\b/i,'No push-ups.',1],
 [/\b(?:eliminat\w+|(?:you.re|you are|swimmer is|they are|is) out of the game|last one (?:standing|left))\b/i,'Nobody is eliminated. Everyone keeps moving.',1],
 [/\bpoint(?:y|ed|ing)?\s+(?:your\s+|the\s+)?toes?\b|\bcup(?:ped|ping)?\s+(?:your\s+)?hands?\b|\bwindmill\s+arms?\b|\bzipper drill\b|\bfrog(?:gy)?\s+(?:legs?|kick)\b|\bbicycl\w+\s+(?:legs?|knees?|kick)\b|\blift(?:ing)?\s+(?:your|the)\s+(?:head|chin)\s+to\s+breathe\b/i,'That cue has to be unlearned later. Use relaxed feet, relaxed fingers, or roll to breathe.',1],
 [/\btether\w*|\btow(?:s|ed|ing)?\s+(?:a|the|your|their|each)\s+(?:swimmer|partner|friend|other)/i,'Nothing ties swimmers together, and nobody tows anybody.',1],
 [/\brac(?:e|es|ing)\b[^.!?]{0,40}\bon (?:your|their|the) backs?\b|\bback crawl rac(?:e|es|ing)\b/i,'No racing on the back.',1]]
function canadian(t){return t
 .replace(/\b([Pp])racticing\b/g,'$1ractising').replace(/\b([Pp])racticed\b/g,'$1ractised').replace(/\b(to|can|could|will|should|please|let.s|you|we|then|swimmers|they) practice\b/gi,'$1 practise')
 .replace(/\b([Cc])olor/g,'$1olour').replace(/\b([Ff])avorite/g,'$1avourite').replace(/\b([Cc])enter(s|ed)?\b/g,(m,c,e)=>c+'entre'+(e==='ed'?'d':e||'')).replace(/\b(\d+|[a-z]+) meter(s?)\b/g,'$1 metre$2').replace(/\b([Hh])onor/g,'$1onour').replace(/\b([Bb])ehavior/g,'$1ehaviour')}
function tidy(t){return canadian(String(t==null?'':t).replace(/\\+(?=["'‘’“”])/g,'').replace(/[\u2010\u2011]/g,'-').replace(/[\u202f\u00a0\u2009]/g,' ').replace(/\*\*|__|^#+\s*|^\s*[•●-]\s+/gm,'').replace(/\s*[—–]\s*(?=\d)/g,' to ').replace(/\s*[—–]\s*/g,', ')
 .replace(/\bkids\b(?!-)/g,'swimmers').replace(/\bKids\b(?!-)/g,'Swimmers').replace(/\bkid\b(?!-)/g,'swimmer').replace(/\b(?:children|students)\b/g,'swimmers').replace(/\b(?:Children|Students)\b/g,'Swimmers').replace(/\b(?:child|student)\b/g,'swimmer')
 .replace(/\b(?:tummy|belly)\b/g,'stomach').replace(/\b(?:Tummy|Belly)\b/g,'Stomach').replace(/\b(?:tummies|bellies)\b/g,'stomachs').replace(/\s+/g,' ').trim())}
const stop=t=>t&&!/[.!?)”"]$/.test(t)?t+'.':t
function clean(r){
 const g={};for(const k of ['title','aka','skill','level','equipment','point','setup','technique_label','technique','goal','why','easier','harder','category'])g[k]=tidy(r[k])
 g.category=String(r.category||'');g.goal_type=r.goal_type==='Win Condition'?'Win Condition':'Goal'
 g.title=g.title.replace(/^["“]|["”]$/g,'').toUpperCase();g.aka=g.aka.replace(/^["“]|["”]$/g,'');if(g.aka.toUpperCase()===g.title)g.aka=''
 for(const [k,re] of [['equipment',/^tools?\s*\/?\s*equipment:\s*/i],['skill',/^skills?:\s*/i],['level',/^level:\s*/i],['setup',/^set-?up:\s*/i],['easier',/^easier(?: version)?:\s*/i],['harder',/^harder(?: version)?:\s*/i],['goal',/^(?:goal|win condition):\s*/i],['technique_label',/:$/]])g[k]=g[k].replace(re,'')
 const arr=x=>Array.isArray(x)?x:[]
 for(const k of ['level','equipment','point','setup','technique','goal','why','easier','harder'])g[k]=stop(g[k])
 let open=false;g.level=g.level.replace(/[,;]?\s*\(?about ages[^.]*/i,'').trim();g.explanation=arr(r.explanation).map(tidy).filter(Boolean).slice(0,16).map(x=>{if(!open&&!/^[("“]/.test(x))x='"'+x.replace(/["”]$/,'')+'"';if(!/^\(/.test(x)){const n=(x.match(/["“”]/g)||[]).length;if(n%2)open=!open}return x}).filter((x,i,a)=>!/^\(/.test(x)||a.indexOf(x)===i) // a repeated stage direction is dropped
 // quotation marks inside a spoken line become single ones
 g.explanation=g.explanation.map(x=>/^["“].*["”]$/.test(x)&&(x.match(/["“”]/g)||[]).length===4?x[0]+x.slice(1,-1).replace(/["“]([^"“”]*)["”]/g,'‘$1’')+x.slice(-1):x)
 g.notes=arr(r.notes).map(x=>stop(tidy(x))).filter(Boolean).slice(0,4)
 g.demos=arr(r.demos).map(d=>({move:tidy(d&&d.move).replace(/\s*demo$/i,''),how:tidy(d&&d.how)})).filter(d=>d.move&&d.how).slice(0,6)
 for(const k of ['game1','game2']){const m=r[k]||{};g[k]={name:tidy(m.name).toUpperCase().replace(/:$/,''),text:stop(tidy(m.text)),reinforces:tidy(m.reinforces).replace(/^\[?reinforces:?\s*/i,'').replace(/[\].]+$/,'')}}
 g.emoji=(String(r.emoji||'').match(/\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*/u)||['🫧'])[0]
 return g}
// Every sentence is checked alone, so "never pointy toes" is fine and "pointy toes!" is not.
const KICKS=/\b(?:whip|eggbeater|egg beater|scissor|dolphin|breaststroke)\b/i
const BABY=/\b(?:nap ?time|teddy|nursery rhyme|choo.?choo|lullab\w+|peek.?a.?boo|tickl\w+|duckling\w*|itty.?bitty)\b/i
// Things that go wrong at a real pool. [what it looks like, why, not a problem if the instructor said this]
const SENSE=[
 [/\btowels?\b/i,'A towel soaks and sinks. Use something that belongs in the water.',/towel/i],
 [/\b(?:chalk|mirror|blankets?|balloons?|parachute|posters?|traffic light)\b/i,'That does not work in the water. Use pool equipment.',/chalk|mirror|blanket|balloon|parachute|poster/i],
 [/\bnoodles?\b[^.!?]*\b(?:visual|guide|path|line up|marker|marks?|lane)\b|\b(?:marks?|marking|guide|path|lane|line)\b[^.!?]*\bnoodles?\b/i,'A noodle drifts, so it cannot mark a path. Put it under the arms, or have the instructor hold it as a gate.',/noodle[^.!?]*(?:line|path|mark|lane)/i],
 [/\bfloating\s+(?:dive\s+)?rings?\b[^.!?]*\bbottom\b|\bbottom\b[^.!?]*\bfloating\b/i,'Floating things are never on the bottom. Use sinking rings or toys.',/$^/],
 [/\b(?:one swimmer|a swimmer|one at a time|one by one)\b[^.!?]*\b(?:while|the others?|the rest|others)\b|\b(?:others?|the rest|remaining|waiting)(?: swimmers)?\b[^.!?]*\b(?:waits?|watch(?:es)?|cheers?|holds?|keeps?|stays?)\b|\bone at a time\b|\bwait(?:s|ing)? (?:for )?(?:their|your) turn\b/i,'Everyone moves. All go together, or in two waves that trade right away, with one thing each.',/one at a time|take turns|taking turns/i],
 [/\bdiv(?:e|es|ing)\b(?!\s+(?:rings?|toys?|sticks?|tank))/i,'Say go under. Dive means a head first entry.',/\bdiv(?:e|es|ing)\b/i],
 [/\b(?:noodles?|flutter boards?|boards?|lifejackets?)\b[^.!?]*\bto the bottom\b/i,'Nobody can go to the bottom with something that floats.',/$^/],
 [/\b(?:noodles?|flutter boards?|lifejackets?)\b[^.!?]*\b(?:go(?:es|ing)?|swims?|dips?) under\b/i,'A floating aid stops them going under. Use a shallower spot, a step, or the instructor’s hand.',/$^/],
 [/\b(?:noodles?|(?<!diving )boards?|lifejackets?|floating toys?)\b[^.!?]*\b(?:from|on|at) the bottom\b/i,'Things that float are never on the bottom.',/$^/],
 [/\bhead.?first\b/i,'Nobody goes in head first unless diving is the skill.',/\bdiv(?:e|es|ing)\b|head.?first|\broll/i],
 [/\bfeet on (?:the|a|their) (?:flutter )?board/i,'Hands hold the board, not feet.',/$^/],
 [/\b(?:next|previous) (?:swimmer|person|player|one in line|kid|child)\b|\bready for the next (?!round|go\b|time|try|wave|signal|game|step|skill|part|level|one\b|turn\b|lap|length|song|verse|word|number|clue|question|stage|job|trip)[a-z]+\b|\bwhen the previous\b/i,'Everyone goes together. Nobody waits for the swimmer before them.',/next swimmer/i],
 [/\bone after (?:another|the other)\b|\bone at a time\b|\bsingle file\b|\btak(?:e|es|ing) turns?\b|\bwaits? (?:for )?(?:their|your|a) turn\b/i,'Everyone goes together. Nobody waits for a turn.',/one at a time|take turns|single file/i],
 [/\b(?:weighted|inflatable|oversized)\b|\b(?:giant|huge|enormous) (?:foam|flat|plastic|rubber|floating|sinking)?,? ?(?:foam|hoops?|mats?|balls?|rings?|boards?|noodles?|floats?|icebergs?|blocks?|cubes?|nets?|tubes?|rafts?|dice|die)\b/i,'That equipment does not exist. Use only real pool equipment or what the instructor said.',/giant|weighted|inflatable|enormous/i],
 [/\bfoam (?!noodles?|mats?|boards?|heads?)[a-z]+/i,'That equipment does not exist. Use only real pool equipment or what the instructor said.',/foam/i],
 [/\b(?:one|a|their own) (?:float(?:ing)? |foam )?mat (?:per|for each|for every)\b|\beach (?:swimmer |one )?(?:has|gets|with) (?:a|their own) (?:float(?:ing)? )?mat\b|\b(?:two|three|four|several|many) (?:float(?:ing)? )?mats\b/i,'There is one mat. Everyone shares it.',/\bmats\b/i],
 [/\bhalf (?:of )?the (?:group|class|swimmers)\b[^.!?]*\b(?:rests?|waits?|watch(?:es)?|sits?)\b|\b(?:one|two) goes,? (?:and )?then\b|\blin(?:e|es|ed|ing) up behind\b|\bone.by.one\b|\bwhile the (?:class|others|rest|group)(?: of the class)? (?:watch|wait|cheer)/i,'Everyone goes together. Nobody rests, waits or watches.',/$^/],
 [/\bcountdowns?\b|\btimers?\b|\bstopwatch\w*|\bbefore time runs out\b/i,'No timers or countdowns unless the instructor asked for one.',/count|timer|seconds|minute|stopwatch|time/i],
 [/\bhold(?:s|ing)? (?:on to )?the wall\b[^.!?]*\b(?:as|while) (?:they|you|swimmers) (?:swim|kick|glide|tread|float)/i,'Nobody can hold the wall and swim at the same time.',/$^/],
 [/\bwho (?:held|lasted|stayed|went|got|was|is|can \w+)\b[^.?!]*\b(?:longest|fastest|farthest|furthest|best|first)\b/i,'Do not compare swimmers. The class wins together.',/contest|race|compet|who can/i],
 [/^(?![^]*\b(?:stor(?:y|ies) about|jokes? about|songs? about|pretend\w*|imaginary|invisible)\b)[^]*\b(?:treasure chests?|helmets?|flags?|microphones?|megaphones?|green lights?|red lights?|levers?|ramps?|trampolines?|nets?|ropes?|ladders? (?:made|of))\b/i,'That thing does not exist at the pool. Use real equipment or what the instructor said.',/treasure|helmet|flag|microphone|megaphone|light|lever|ramp|net|rope/i],
 [/\bstand(?:s|ing)? (?:up )?on (?:the|a|your|their) (?:float(?:ing)? |flutter |kick )?(?:mat|board|noodle)s?\b/i,'Nobody stands on a mat, a board or a noodle. Sit, kneel or crawl.',/stand on|jump\w* off|jump\w* from/i],
 [/\b(?:dice|die)\b/i,'There are no dice unless the instructor brought them.',/\bdic?e\b/i],
 [/\b(?:icebergs?|hoops?|mats?|balls?|buckets?|foam|chests?|boats?|islands?)\b[^.!?]*\b(?:sits?|rests?|lies?|waits?|placed|anchored)\b[^.!?]*\bbottom\b|\b(?:sits?|rests?|lies?|waits?|placed|anchored)\b[^.!?]*\bbottom\b[^.!?]*\b(?:icebergs?|hoops?|mats?|balls?|buckets?|foam|chests?)\b/i,'Only sinking rings and sinking toys rest on the bottom.',/$^/],
 [/\brings?\b[^.!?]*\babove the bottom\b/i,'Sinking rings lie on the bottom.',/$^/],
 [/\b(?:keep|hold)(?:s|ing)? (?:their|your|the) (?:head|chin) (?:up|high)\b/i,'Lifting the head sinks the hips. Ears in on the back, face in on the front.',/head.?up|tread|egg/i]]
// Small slips that can be put right on the spot, so a good line is not lost.
function mend(g,said){const same=(from,to)=>(m)=>m[0]===m[0].toUpperCase()?to[0].toUpperCase()+to.slice(1):to
 const fix=t=>{let x=t;if(!/\bdiv(?:e|es|ing)\b/i.test(said))x=x.replace(/\bdiving\b(?!\s+(?:rings?|toys?|sticks?|boards?|tank))/gi,same('','going under')).replace(/\bdives\b/gi,same('','goes under')).replace(/\bdive\b(?!\s+(?:rings?|toys?|sticks?|tank))/gi,same('','go under')).replace(/\b(go(?:es|ing)? under) (?:down )?to the bottom\b/gi,'$1').replace(/\bunder under\b/gi,'under').replace(/\b(go(?:es|ing)? under) down\b/gi,'$1').replace(/\b(the|a|an|to|and|of|in|on|your|their|rings?|is|are) \1\b/gi,'$1')
  if(/\bbottom\b/i.test(said))x=x.replace(/\bfloating (?=(?:dive )?rings?\b)/gi,'sinking ').replace(/\bFloating (?=(?:dive )?rings?\b)/g,'Sinking ')
  x=x.replace(/\b(?:gently|softly|carefully|gracefully|triumphantly|delicately|elegantly|majestically) (?=(?:find|grab|spot|locate|collect|pick|reach|take|lift|go|come|push|swim|kick|bring)\b)/gi,'').replace(/\b(find|grab|spot|collect|pick up) (your|the|their|a) (rings?|toys?) (?:gently|softly|gracefully|delicately)\b/gi,'$1 $2 $3')
  return x}
 const walk=v=>typeof v==='string'?fix(v):Array.isArray(v)?v.map(walk):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,k==='category'||k==='emoji'?x:walk(x)])):v
 const o=walk(g),noun=t=>String(t||'').replace(/\b(next|another|each|every|a|one|first|last|second|the|this|that|per) go under\b/gi,'$1 try').replace(/\bgo(?:es|ing)? under$/i,'Dip').replace(/\bgo(?:es|ing)? under (demo|game|challenge|mission|rescue|party|race|club|show)\b/gi,'dip $1');for(const k of ['title','technique_label','point','goal','setup'])if(typeof o[k]==='string')o[k]=noun(o[k]);if(Array.isArray(o.explanation))o.explanation=o.explanation.map(noun);if(Array.isArray(o.demos))o.demos=o.demos.map(d=>d&&typeof d==='object'?{...d,move:noun(d.move)}:d);if(o.game1&&o.game1.name)o.game1={...o.game1,name:noun(o.game1.name),text:noun(o.game1.text)};o.title=o.title&&o.title.replace(/\bGO(?:ES|ING)? UNDER\b/gi,'DIP').replace(/\bRING DIP\b/,'RING RESCUE').toUpperCase();return o}
const NIL={name:'',text:'',reinforces:''}
// Say penguins, get penguins: the picture on the card follows the instructor's own words.
const PICS=Object.entries({penguin:'🐧',dino:'🦖',pirate:'🏴‍☠️',robot:'🤖','rocket|space|astronaut':'🚀',alien:'👽',superhero:'🦸',dragon:'🐉',unicorn:'🦄',shark:'🦈',otter:'🦦',frog:'🐸',turtle:'🐢',dolphin:'🐬',whale:'🐳','octopus|octopi':'🐙',crab:'🦀',snake:'🐍','cat|kitten':'🐱','dog|pupp':'🐶',monkey:'🐒',banana:'🍌',pizza:'🍕','ice cream':'🍦',ninja:'🥷','spy|spies|detective|secret agent':'🕵️',wizard:'🧙',mermaid:'🧜',seal:'🦭',duck:'🦆',bear:'🐻','bee':'🐝',train:'🚂','race car':'🏎️',zombie:'🧟',ghost:'👻',pumpkin:'🎃',snowm:'⛄','elf|elves':'🧝',santa:'🎅',cowboy:'🤠','king|queen|royal':'👑','chef|cook|soup|kitchen':'🧑‍🍳',lion:'🦁',tiger:'🐯',elephant:'🐘',giraffe:'🦒','crocodile|alligator':'🐊',fish:'🐠',starfish:'⭐',rainbow:'🌈',balloon:'🎈','news|reporter':'📰','movie|director|camera':'🎬',sock:'🧦',sticker:'🏷️',treasure:'💎',volcano:'🌋',jungle:'🌴','bubble':'🫧',dance:'🕺','sing|song|music':'🎵',waiter:'🍽️',firefighter:'🚒'}).map(([k,e])=>[new RegExp('\\b(?:'+k+')','i'),e])
// The shelf comes from the skill, not from the theme.
const SHELF={'Bubbles and going under':4,Floats:5,Glides:6,'Rolling over':5,'Flutter kick':7,'Jump entries':15,'Side glide':6,'Picking up from the bottom':14,'Sideways entry':15,'Treading water':10,'Front crawl':9,'Back crawl':8,'Whip kick':11,'Forward roll entry':15,Handstands:14,Somersaults:14,Dives:15,Breaststroke:13,'Underwater swim':14,Eggbeater:10,'Head-up front crawl':9,'Scissor kick':10,'Stride entry':15,'Compact jump':15,Butterfly:0,Sculling:10,Turns:6,'Surface dives':14,'Rescue skills':16,'Water safety':16,'Stroke stages':0,'Ball skills':10,'Artistic swimming':3,'Water fitness':0,'Listening and names':0,'Body position':3}
// Every skill in the words, and how far along it is. Some have no place on a level chart.
const noGear=t=>String(t||'').replace(/\b(?:float(?:ing|y)? (?:mats?|toys?)|(?:flutter|kick) ?boards?|(?:dive|diving|sinking) (?:rings?|toys?|sticks?)|diving boards?|pull ?buoys?)\b/gi,' thing '),skillsIn=t=>[...new Set([...LEVELS.inText(/\bkick/i.test(t)?t:noGear(t)),...FUN.inText(noGear(t))].map(s=>s.name))],hard=n=>LEVELS.at(n)||({'Body position':.5,'Listening and names':.4,'Water fitness':.6,'Water safety':1})[n]||4
// Older and stronger swimmers love a contest. Set for each game that is written.
let contestOk=false
// REAL THINGS ONLY. Anything a swimmer or the instructor handles has to be real pool equipment, something the
// instructor said, a part of the body or the pool, or openly pretend. Everything else does not exist.
const HANDLE=/\b(?:grab|hold|carr(?:y|ie)|pass|throw|toss|catch|push|pull|flip|collect|fetch|pick|bring|place|put|balanc|wear|rid|stack|drop|deliver|roll|blow|squeez|wring|fill|pour|lift|rescu|shak|wav|spin|steer|load|unload|hand|stand on|sit on|climb|open|clos|slid|slides? down|wav|rais|press|ring|unlock|reach for|touch|tap|hit|kick|chas|follow|find|hid)(?:e|es|s|ing|ed)?\b (?:up |back |down |out |over |along |off |onto |on |into |in |through |across |around )?(?:a|an|the|their|your|each|one|two|three|some|every|its|his|her|that|this)\s+((?:[a-z’'-]+ ){0,3}[a-z’'-]+)/gi
const STOPW=/^(?:to|from|with|and|or|of|in|on|at|while|as|back|up|over|until|before|after|without|so|then|that|who|for|by|above|under|off|through|into|out|down|across|around|is|are|was|when|if|but|like|high|low|still|steady|tight|long|straight|together|again|first|next|away|above|below|behind|beside|between|toward|towards|underwater|begins|higher|lower|onto|along|past|quietly|slowly|safely|home|there|here|they|it|them|you|we|all|each|every|only|just|not|no|can|must|will|gets?|goes|go|comes?|stays?|keeps?)$/i
const REALW=new Set('wall walls edge edges water hand hands arm arms leg legs foot feet knee knees head heads chin chins nose noses ear ears toe toes shoulder shoulders hip hips partner partners buddy buddies instructor swimmer swimmers class bottom surface deck step steps ladder rope ropes lane lanes gutter breath breaths air bubble bubbles splash splashes wave waves pose poses shape shapes position positions float floats glide glides kick kicks turn turns way time line lines circle circles spot spots place places side sides back backs front stomach stomachs body bodies voice voices song songs word words sound sounds noise noises story stories rule rules point points score scores face faces eye eyes finger fingers thumb thumbs elbow elbows wrist wrists heel heels ankle ankles troublemaker shop toy toys tray trays cup cups triangle part parts stretch formation topic package packages laugh smile smiles salute bow signal signals number numbers guess guesses bet bets job jobs role roles name names answer answers question questions joke jokes look breath round rounds game games mission order orders message messages secret secrets five group groups team teams row rows pair pairs wave skill skills move moves stroke strokes pull pulls catch entry jump jumps roll rolls flip flips handstand handstands somersault somersaults streamline scull tread eggbeater count counts beat rhythm tune chorus verse note notes mouth lips tongue teeth neck chest spine hair thigh thighs shin shins palm palms fist fists tummy waist seat bum whole rest others other one ones same next last first second third lap laps length lengths distance trip trips try tries go start finish end middle top corner corners stance balance weight shallow deep end pool pools room space gap sky sun cold warm quiet loud idea ideas plan plans choice vote votes winner prize prizes award awards cheer cheers clap wiggle dance shimmy shake pause freeze statue statues picture pictures photo photos shot shots scene scenes take show act news report forecast headline speech line script fact facts thing things something anything everything nothing bit little lot most half both each few many more less rain storm wind tide current weather hug'.split(' '))
const PRETEND=/\b(?:stor(?:y|ies) about|jokes? about|songs? about|invent\w*|pretend\w*|imaginary|invisible|make.believe|mimes?|miming|air (?:guitar|drum)|as if|acts? like|imagin\w+|called|is now|are now|becomes?|stands? in for|is really|are really|is the|are the)\b/i
const SUBJ=/\b(?:the|a|an|[a-z]+[’']s) ((?:[a-z-]+ ){0,2}[a-z-]+) (?:floats? (?:upright|beside|nearby|next to|above|over)|is waved|are waved|flashes|lights up|tilts|slides off|pops up|is raised|is placed|sits on the|rests on the|stays (?:upright|lit)|turns (?:green|red|on|off)|opens|closes)\b/gi
function unreal(x,said,whole){if(PRETEND.test(x)||PRETEND.test(whole||''))return '';const real=POOL.GEAR.map(g=>g.re),low=said.toLowerCase();
 for(const m of x.replace(/["“][^"”]*["”]/g,' ').matchAll(HANDLE)){const ws=[];for(const w of m[1].split(' ')){if(STOPW.test(w))break;ws.push(w.toLowerCase().replace(/[’']s$/,''))}if(!ws.length)continue;const ph=ws.join(' '),head=ws[ws.length-1],st=head.replace(/(?:ies|es|s)$/,'');if(REALW.has(head)||ws.some(w=>REALW.has(w)&&w===head)||real.some(r=>r.test(ph))||(st.length>2&&low.includes(st))||/ing$|ly$/.test(head))continue;return ph}
 for(const m of x.replace(/["“][^"”]*["”]/g,' ').matchAll(SUBJ)){const ws=m[1].toLowerCase().split(' ').filter(w=>!STOPW.test(w)),head=ws[ws.length-1]||'',st=head.replace(/(?:ies|es|s)$/,'');if(!head||REALW.has(head)||real.some(r=>r.test(ws.join(' ')))||(st.length>2&&low.includes(st))||/ing$|ly$/.test(head))continue;return ws.join(' ')}return ''}
// What floats and what sinks is not up for debate.
const FLOATS=/\b(?:(?:float(?:ing)? |foam |crawl )?mats?|noodles?|(?:flutter ?|kick ?)?boards?(?! game)|life ?jackets?|pull ?buoys?|sponges?|ping.?pong balls?|beach balls?|rubber duck\w*|floating toys?)\b/i,SINKS=/\b(?:(?:dive|diving|sinking) (?:rings?|toys?|sticks?)|rings?(?!leader|ing| ?-?master)|sink(?:ers?|ies)|pucks?|bricks?)\b/i
const GOESDOWN=/\b(?:sinks?|sank|sunk|sinking to|drops? to the bottom|(?:on|at|to|from|off) the bottom|under ?water|under the water|submerged|pool floor)\b/i,STAYSUP=/\b(?:floats?(?! back)|floating|drifts?|drifting|bobs?|bobbing|(?:on|off|from) (?:top of )?the surface|on top of the water)\b/i
function physics(x){for(const c of x.split(/[,;:]|\b(?:and|while|then|but|so|until|because)\b/)){const f=c.match(FLOATS),k=c.match(SINKS);if(f&&!k&&GOESDOWN.test(c)&&!/\b(?:never|not|cannot|can.t|won.t|does not|do not)\b/i.test(c))return 'A '+f[0].replace(/s$/,'')+' floats. It is never on the bottom or under the water.';if(k&&!f&&STAYSUP.test(c.replace(k[0],''))&&!/\b(?:never|not|cannot|can.t|won.t)\b/i.test(c))return 'A '+k[0].replace(/s$/,'').toLowerCase()+' sinks. It lies on the bottom.'}return ''}
const DRIFT=/\bstreamlin\w*|\bglid(?:e|es|ing)\b|\bflutter kick\w*|\bwhip kick\w*|\bfront crawl|\bback crawl|\bbreaststroke|\bpush(?:es|ing)? off the wall\b|\bpush off\b/i
const ACTIONS=[[/\bclimb\w* (?:on|onto|up|out)\b/i,/\bclimb\w*|\bcrawl\w* on/i,'climb on'],[/\bjump\w* (?:off|in|into|from)\b/i,/\bjump\w*|\bleap\w*/i,'jump'],[/\bswim\w* back\b/i,/\bswim\w* (?:back|to the wall|home)|\bback to the wall/i,'swim back'],[/\bpush\w* off\b/i,/\bpush\w*/i,'push off'],[/\bglid\w+/i,/\bglid\w+/i,'glide'],[/\broll\w*/i,/\broll\w*/i,'roll'],[/\bkick\w*/i,/\bkick\w*/i,'kick'],[/\bfloat(?!ing mat| mat|y)\w*/i,/\bfloat\w*/i,'float'],[/\btread\w*/i,/\btread\w*/i,'tread'],[/\bblow\w*/i,/\bblow\w*|\bbubbl\w+/i,'blow bubbles'],[/\b(?:grab|get|pick up|collect)\b/i,/\bgrab\w*|\bpick\w* up|\bcollect\w*|\bget\b/i,'grab'],[/\bthrow\w*|\bpass\w*/i,/\bthrow\w*|\bpass\w*|\btoss\w*/i,'pass'],[/\bspin\w*|\bturn\w* around/i,/\bspin\w*|\bturn\w*/i,'spin']]
const PROPS=/\b(?:stickers?|snakes?|socks?|cups?|balls?|toys?|rings?|hoops?|(?:flutter|kick) ?boards?|noodles?|sponges?|mats?|buckets?|chests?|straws?|dice|cards?|paddles?|goggles|ducks?|bricks?)\b/i,OLDBABY=/\b(?:waddl\w+|penguins?|pirates?|fair(?:y|ies)|unicorns?|bunn(?:y|ies)|mermaids?|kitt(?:y|en|ens|ies)|pupp(?:y|ies)|parade)\b/i
// "I've brought rubber snakes": a prop the instructor says they have is real, and the card must use it
function brought(t){const m=String(t||'').match(/\b(?:I|we)(?:.ve| have)? ?(?:brought|am bringing|are bringing|.m bringing|.re bringing|bring|packed|made|printed)\s+(?:in |along |some |a bunch of |a bag of |a box of |lots of |my |our |the |these |those |a |an )*([a-z][a-z' -]{2,40}?)(?=\s*(?:[,.!?;]|$)|\s+(?:and|so|for|to|today|but|that|which|with|because|as)\b)/i);return m&&!/^(?:nothing|no |them|it|only)\b/i.test(m[1])?m[1].trim().toLowerCase():''}
const stem=w=>w.split(' ').pop().replace(/(?:es|s)$/,'')
function faults(g,said,levels,have){const out=[],LV=levels||[],older=contestOk||LV.length&&LV.every(l=>/S2|S3|A/.test(LEVELS.bandOf(l))),little=LV.length&&LV.every(l=>/[TP]/.test(LEVELS.bandOf(l))),reach=LV.length?LEVELS.far(LV):0
 if(said!=null){const plainKick=/\bkick/i.test(said)&&!KICKS.test(said),raceOk=contestOk||/\brac(?:e|es|ing)\b|first (?:one )?to|\bwins?\b/i.test(said)
  const see=(k,t,i)=>{for(const x of String(t||'').match(/[^.!?]+[.!?]*/g)||[]){const w=i==null?[k]:[k,i]
   if(/tread|egg.?beater/i.test(said)&&/\bshallow\b/i.test(x)&&!no.test(x)&&!/shallow/i.test(said))out.push({where:w,why:'Treading and eggbeater need deep water.',text:x.trim()})
   else if(/tread|egg.?beater/i.test(said)&&/(?<!rings? )\bstand(?:s|ing)?\b/i.test(x)&&!no.test(x)&&!/\bon (?:the )?deck\b/i.test(x))out.push({where:w,why:'Nobody can stand in deep water. They hold the wall or the edge.',text:x.trim()})
   else if(plainKick&&KICKS.test(x))out.push({where:w,why:'The instructor only said kick, so it is flutter kick.',text:x.trim()})
   else if(!raceOk&&/\brac(?:e|es|ing)\b|\brelays?\b|\b(?:first|fastest|quickest)\b[^.!?]*\bwins?\b|\bwins?\b[^.!?]*\b(?:first|fastest|quickest)\b/i.test(x)&&!no.test(x))out.push({where:w,why:'The instructor did not ask for a race. Make it a silly story or role.',text:x.trim()})
   for(const [re,why,okay] of SENSE)if(re.test(x)&&!no.test(x)&&!okay.test(said)){out.push({where:w,why,text:x.trim()});break}
   {const p=physics(x);if(p)out.push({where:w,why:p,text:x.trim()})}
   {const u=said&&!no.test(x)?unreal(x,said,String(t||'')):'';if(u)out.push({where:w,why:'There is no real “'+u+'” at the pool. Use real equipment, something the instructor said, or say plainly that it is pretend.',text:x.trim()})}
   if(have&&have.length&&!no.test(x)&&k!=='easier'&&k!=='harder'&&!(k==='notes'&&Object.values(POOL.WAYS).some(w=>w.includes(x.trim())))){const o=POOL.gearIn(x).find(q=>!have.includes(q.name)&&!q.re.test(said));if(o)out.push({where:w,why:'There are no '+o.name+' at this pool.',text:x.trim()});else if(have[0]==='nothing'&&PROPS.test(x)&&!PROPS.test(said))out.push({where:w,why:'There is no equipment today. Use only the swimmers, the wall and the water.',text:x.trim()})}
   if(LV.length&&!no.test(x)){const s=LEVELS.SKILLS.find(s=>s.re.test(x)&&!s.re.test(said)&&!LV.some(l=>LEVELS.taught(s,l)));if(s)out.push({where:w,why:s.name+' comes later than '+LV.join(' and ')+'. Use a skill this level has.',text:x.trim()})
    const m=[...x.matchAll(/\b(\d{1,3})\s*(?:m\b|metres?\b)/gi)].find(m=>+m[1]>reach&&!said.includes(m[1]));if(m)out.push({where:w,why:'That is farther than '+LV.join(' and ')+' swims.',text:x.trim()})
    if(older&&(BABY.test(x)&&!BABY.test(said)||OLDBABY.test(x)&&!OLDBABY.test(said)))out.push({where:w,why:'Too babyish for this age. Use drier, older humour.',text:x.trim()})
    if(little&&k==='explanation'&&x.split(/\s+/).length>20)out.push({where:w,why:'Too many words at once for this age. Break it into short lines.',text:x.trim()})}}}
  {const ks=skillsIn(said),kinds=ks.map(n=>FUN.kindOf(n));if(ks.length&&!kinds.includes('travel')&&!ks.includes('Underwater swim')&&!DRIFT.test(said)){const chk=(k,t,i)=>{for(const x of String(t||'').match(/[^.!?]+[.!?]*/g)||[])if(DRIFT.test(x)&&!no.test(x))out.push({where:i==null?[k]:[k,i],why:'The instructor asked for '+ks[0].toLowerCase()+'. No push off, glide, streamline or kick. Keep it that simple.',text:x.trim()})};for(const k of ['point','setup','technique','goal'])chk(k,g[k]);g.explanation.forEach((x,i)=>chk('explanation',x,i));(g.notes||[]).forEach((x,i)=>{if(!Object.values(POOL.WAYS).some(w=>w.includes(x)))chk('notes',x,i)});g.demos.forEach((d,i)=>chk('demos',d.how,i))}}
  {const ks=skillsIn(said),kinds=ks.map(n=>FUN.kindOf(n)),extra=x=>skillsIn(x).find(n=>!ks.includes(n)&&!kinds.includes(FUN.kindOf(n))&&n!=='Bubbles and going under'&&n!=='Listening and names'&&n!=='Body position');if(ks.length){const chk=(k,t,i)=>{for(const x of String(t||'').match(/[^.!?]+[.!?]*/g)||[]){const n=!no.test(x)&&extra(x);if(n)out.push({where:i==null?[k]:[k,i],why:'The instructor did not ask for '+n.toLowerCase()+'. Keep to '+ks.join(' and ').toLowerCase()+'.',text:x.trim()})}};for(const k of ['point','goal','why'])chk(k,g[k]);g.explanation.forEach((x,i)=>chk('explanation',x,i))}}
  for(const k of ['skill','equipment','point','setup','technique','goal','why','easier','harder'])see(k,g[k]);for(const k of ['explanation','notes'])g[k].forEach((x,i)=>see(k,x,i));g.demos.forEach((d,i)=>see('demos',d.how,i))
  for(const k of ['game1','game2'])see(k,g[k].name+'. '+g[k].text)
  if(skillsIn(said).some(n=>FUN.kindOf(n)==='under'))for(const k of ['game1','game2'])if(/\bif they hear\b|\bhear the word\b|\bbefore surfacing\b|\bwhile (?:they are |still )?under\b[^.!?]*\b(?:listen|hear|shout|call)/i.test(g[k].text))out.push({where:[k],why:'Swimmers under the water cannot hear. Signals come before they go under.',text:g[k].text})
  {const ks=skillsIn(said);if(ks.length&&!ks.map(n=>FUN.kindOf(n)).includes('travel')&&!ks.includes('Underwater swim')&&!DRIFT.test(said))for(const k of ['game1','game2'])if(DRIFT.test(g[k].text))out.push({where:[k],why:'Stay on '+ks[0].toLowerCase()+'. No glide, streamline or kick.',text:g[k].text})}}
 // DOES IT PLAY? A clear point, a clear objective, one clear pattern, and a start signal said out loud.
 if(said!=null&&Array.isArray(g.explanation)&&g.explanation.length>3){const ex=g.explanation.join(' ');if(!/\bwhen I (?:say|shout|call|yell|clap|blow|sing|point|wave|tap|whisper|hum)|\bon ['“"‘]?go\b|\bready,? (?:set|steady)|[“"]go[!,.”"]|\b3,? 2,? 1\b|\bon my (?:signal|count|clap|whistle)|\bwhen (?:you hear|the music|the song)/i.test(ex))out.push({where:['explanation'],why:'Add one clear start signal the instructor says out loud, such as “When I say go”.',text:'',soft:1});if(!/\((?:demonstrate|show|model)/i.test(ex)&&!(g.demos||[]).length)out.push({where:['explanation'],why:'Show the skill once before they go, as its own line: (Demonstrate ...).',text:'',soft:1});if(!String(g.goal||'').trim())out.push({where:['goal'],why:'Say how the class knows it is done.',text:'',soft:1})}
 if(said!=null&&Array.isArray(g.explanation)&&g.explanation.length>3){const ex=[g.setup,...g.explanation].join(' ');for(const [a,b,name] of ACTIONS)if(a.test(said)&&!b.test(ex))out.push({where:['explanation'],why:'The instructor said “'+name+'”. Add it as its own step, in the order they said it.',text:'',soft:1})
  const th=FUN.worldsIn(said);if(th.length&&!th.some(w=>w.re.test([g.title,g.point,...g.explanation].join(' '))))out.push({where:['explanation'],why:'The instructor asked for '+th[0].cast+'. That pretend world must run the main game: the call to get ready, the start signal and the finish.',text:'',soft:1})}
 {const b=brought(said);if(b&&!new RegExp('\\b'+stem(b),'i').test([g.equipment,g.setup,g.point,...(g.explanation||[])].join(' ')))out.push({where:['equipment'],why:'The instructor brought '+b+'. They are real. The activity must use them, and the equipment line must list them.',text:String(g.equipment||'')})}
 if(/\b(?:swimmer|preschool|adult|parent and tot)\s+[1-6]\b/i.test(g.level))out.push({where:['level'],why:'Describe what they can do. Do not name a program level.',text:'',level:1})
 for(const k of ['easier','harder'])if(/\b(?:shorter|longer|faster|slower)\b/i.test(g[k]))out.push({where:[k],why:'Change the equipment or the task, not the distance, time or speed.',text:g[k]})
 const look=(v,where)=>{for(const x of String(v||'').match(/[^.!?]+[.!?]*/g)||[])for(const [re,why,neg] of BANNED)if(re.test(x)&&!(neg&&no.test(x)))out.push({where,why,text:x.trim()})}
 for(const k in g){const v=g[k];if(k==='category'||k==='emoji'||k==='warn'||k==='fun')continue
  if(Array.isArray(v))v.forEach((x,i)=>look(typeof x==='string'?x:x.move+' '+x.how,[k,i]))
  else if(v&&typeof v==='object')look(v.name+'. '+v.text,[k]);else look(v,[k])}
 for(const k of ['title','skill','setup','goal'])if(!g[k])out.push({where:[k],why:'The '+k+' is missing.',text:''})
 if(g.explanation.length<3)out.push({where:['explanation'],why:'The script to read aloud is too short.',text:''})
 return out}

/* ---------- sending ---------- */
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
async function post(body){
 const r=await fetch(HELPER,{method:'POST',credentials:'omit',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(body),signal:AbortSignal.timeout(90000)})
 return r.json()}
async function ask(rules,data,schema,limit,say,alive){
 const request=packet(rules,data,schema,limit)
 let last=''
 let slips=0;for(const wait of [0,20,40]){
  for(let s=wait;s>0;s--){if(!alive())return null;say('The free writer is busy. Trying again in '+s+' seconds, by itself.');await sleep(1000)}
  if(!alive())return null;if(wait)say('Trying the writer again…')
  let v;do{try{v=await post({request})}catch(e){v={error:e.name==='TimeoutError'?'The writer took too long to answer.':'No connection to the writer.'}}}while(alive()&&v&&/returned [45]\d\d/.test(v.error||'')&&++slips<3) // now and then the writer trips on its own form
  if(v&&v.data)return v.data
  last=String(v&&v.error||'The writer sent back nothing.')
  if(/returned [45]\d\d/.test(last))break
  if(!/busy|too long|No connection/i.test(last))throw Error(last)
  if(/per day|\bRPD\b|\bTPD\b/i.test(last))break}
 if(!alive())return null;say('Trying the backup writer…')
 try{const v=await post({request,fallback:true});if(v&&v.data)return v.data;last=String(v&&v.error||last)}catch(e){}
 throw Error(last)}
// Two requests make a game: the card, then its extras. A third is spent only when something breaks a rule; what still breaks one is cut or flagged.
async function write(job,say,alive){
 const levels=job.levels||[],data={transcript:hearFix(job.notes)}
 // "We only have noodles" is all it takes to say what is in the equipment room
 {const m=[data.transcript,job.said,job.change].filter(Boolean).join('. ').match(/\b(?:(?:only|just)(?: really)? (?:have|got)|have only|all (?:I|we)(?:.ve)? (?:have|got) (?:is|are))\b([^.!?]*)/i),g=m?POOL.gearIn(m[1]).map(x=>x.name):[];const none=/\b(?:no (?:equipment|gear|toys|props)|without (?:any )?(?:equipment|gear|toys|props)|(?:have|got|with|brought) nothing|nothing (?:today|to use|at all))\b/i.test([data.transcript,job.said,job.change].filter(Boolean).join('. '));job={...job,gear:g.length?g:none?['nothing']:undefined};{const b=brought([data.transcript,job.said,job.change].filter(Boolean).join('. '));if(b)data.props_brought='The instructor brought '+b+'. They are real and they are the star: the main activity and at least two of the games use them, and they can be the prize. Use them the way that thing really behaves in water.'}
 if(!g.length&&!none){const all=[data.transcript,job.said,job.change].filter(Boolean).join('. '),s=POOL.gearIn(noGear(all).replace(/thing/g,'')+' '+all).map(x=>x.name),sk=skillsIn(all),need=sk.some(n=>/Picking up|Surface dives|Underwater swim/.test(n))?['sinking rings','sinking toys']:sk.includes('Ball skills')?['floating toys']:[];job={...job,gear:[...new Set([...s,...need])]};if(!job.gear.length)job.gear=['nothing'];data.equipment_rule=job.gear[0]==='nothing'?'The instructor named no equipment, so the card uses none: only the swimmers, the wall and the water.':'The only equipment is what the instructor said: '+job.gear.join(', ')+'. Add nothing else.'}
 if(none&&!g.length)data.equipment_rule='There is NO equipment today. Every game uses only the swimmers, the wall and the water. No props of any kind.'}
 if(levels.length){const f=LEVELS.fit(levels,data.transcript+' '+(job.change||'')+' '+(job.current?job.current.skill:''))
  data.written_for={who:levels.join(' and ')+', '+f.age,age_rules:[...new Set(levels.map(l=>LEVELS.BANDS[LEVELS.bandOf(l)].rules))],skills_this_level_has:f.on.length?f.on.map(o=>o.name):[...new Set(levels.flatMap(l=>IDEAS.bigIdeas[l]))],...(f.on.length?{look_for:f.on.map(o=>o.name+': '+o.look)}:{}),...(f.late.length?{later_skills:f.late.map(o=>o.name)}:{})}
  data.approved_cues=[...new Set(levels.flatMap(l=>IDEAS.smallIdeas[l]||[]))].map(x=>x.replace(/tummy/g,'stomach'))
  {const on=LEVELS.inText(data.transcript+' '+(job.change||'')),fit=data.approved_cues.filter(c=>on.some(s=>s.re.test(c)));if(on.length)data.approved_cues=fit}}
 const words=data.transcript+' '+(job.change||''),known=skillsIn(words),water=POOL.depthFor(words,known),told=levels.length?LEVELS.bandOf(levels[0]):LEVELS.ageSaid(words+' '+(job.said||'')),band=told||LEVELS.sense(words),little=/[TP]/.test(band),recent=job.recent||[],opts={have:job.gear,shallow:water==='shallow',recent}
 // nobody has to say who it is for: the skill and the way it is told say how hard and how grown up it should be
 if(!levels.length&&band)data.written_for={who:told?LEVELS.BANDS[band].age.replace(/,.*/,''):'worked out from the skill, so do not mention an age or a level on the card',age_rules:[LEVELS.BANDS[band].rules]}
 Object.assign(data,{water:POOL.DEPTH[water],equipment_facts:POOL.facts(words,job.gear)})
 contestOk=/S2|S3|A/.test(band)
 const alike=POOL.like(data.main_skill?[data.main_skill]:known,words,[],opts);if(alike.length)data.games_like_this=alike.slice(0,2).map(x=>x.text)
 {const m=known.slice().sort((a,b)=>hard(b)-hard(a)).find(n=>FUN.DO[n]);if(m&&known.length>1)data.main_skill=m}
 const calm=/\b(?:nothing silly|not silly|no silly|not too silly|serious|nervous|anxious|no jokes|not a game|no games?)\b/i.test(words);if(calm)data.tone='Calm, kind and respectful. No pretend world, no jokes, no roles. Plain steps and quiet encouragement.'
 const loved=calm?[]:FUN.heard(data.transcript).filter(f=>!(little&&f.older)).slice(0,3);if(loved.length)data.keep_this_fun=loved.map(f=>f.name+': '+f.rule)
 {const t=words,h=HOW.filter(x=>x[0].test(t)&&!(x[1]==='Flutter kick'&&KICKS.test(t)&&!/flutter/i.test(t)));if(h.length)data.correct_technique=Object.fromEntries(h.map(x=>[x[1],x[2]]))}
 if(job.current){data.current_game=job.current;data.change_request=hearFix(job.change)}
 if(job.avoid)data.avoid=job.avoid
 const said=[data.transcript,data.change_request,job.said].filter(Boolean).join(' ')
 const raw=await ask(job.current?RULES:CORE_RULES,data,job.current?FULL:obj(CORE),job.current?3000:1900,say,alive);if(!raw)return null
 let g=mend(clean(raw),said)
 // the skill this card is mainly about: the one named last among the hardest
 const all=known.length?known:skillsIn(g.skill),top=all.slice().sort((a,b)=>hard(b)-hard(a)),main=top.find(n=>FUN.DO[n]),way=main&&POOL.WAYS[main]
 // one game that is known to suit the skill, and two built from the rules of fun, then a line of spares
 const built=main?FUN.build(main,words,little,recent):[],known1=POOL.like(main?[main]:all,words,data.games_like_this||[],opts).map(m=>({...m,has:FUN.heard(m.text).filter(f=>!(little&&f.older)).map(f=>f.key).slice(0,2)})),deck=[...known1.slice(0,1),...built],recipes=deck.slice(0,3)
 const lucky=FUN.FUN.filter(f=>!(little&&f.older)&&!(f.key==='prize'&&job.gear&&job.gear[0]==='nothing')&&!recipes.some(r=>r.has.includes(f.key))).sort(()=>Math.random()-.5).slice(0,2)
 const world={water:data.water,equipment_facts:data.equipment_facts,contests:contestOk?'yes':'no',recipes:recipes.map(r=>({how_it_plays:r.text,fun_rules:r.has.map(k=>FUN.rule(k).rule)})),surprise_rules:lucky.map(f=>f.rule)}
 {const c=all.map(n=>CATEGORIES[SHELF[n]]).filter(Boolean);if(c.length)g.category=c.includes(g.category)?g.category:CATEGORIES[SHELF[top[0]]]||g.category}
 if(!job.current&&!calm){say('Dreaming up the silly versions…');const {category,emoji,warn,notes,easier,harder,game1,game2,...card}=g
  try{const x=await ask(PLAY,{transcript:data.transcript,card,...world,...(data.written_for?{written_for:{who:data.written_for.who,age_rules:data.written_for.age_rules}}:{}),...(data.correct_technique?{correct_technique:data.correct_technique}:{}),...(job.avoid?{avoid:job.avoid}:{})},EXTRAS,1700,say,alive);if(!x)return null
   const re=[...LEVELS.SKILLS,...FUN.MORE].filter(k=>all.includes(k.name)).map(k=>k.re),theme=FUN.worldsIn(data.transcript),fresh=(Array.isArray(x.games)?x.games:[]).map((m,i)=>{const c=mend(clean({game1:m}),said).game1;return {...c,i,want:(recipes[i]||{has:[]}).has,has:FUN.heard(c.text).map(f=>f.key).slice(0,2)}}).filter(m=>m.name&&m.name!==g.title&&m.text.length>90&&!/\b(?:I|I.m|I.ll|my|me|he|she|his|her)\b/.test(m.text.replace(/["“][^"”]*["”]/g,''))),cardGear=POOL.gearIn(said+' '+g.equipment+' '+g.setup).map(q=>q.name),okay=fresh.filter(m=>!POOL.gearIn(m.text).some(q=>!cardGear.includes(q.name))).filter(m=>!faults({...g,game1:m,game2:{name:'',text:'',reinforces:''}},said,levels,job.gear).some(f=>f.where[0]==='game1')).filter(m=>(!theme.length||theme.some(w=>w.re.test(m.name+' '+m.text)))).filter(m=>{const home=FUN.worldsIn(said+' '+g.title+' '+g.point+' '+g.explanation.join(' '));return !FUN.worldsIn(m.name+' '+m.text).some(w=>!home.includes(w))}).map(m=>({m,s:FUN.score(m.text,re)})).filter(x=>x.s>=4).sort((a,b)=>b.s-a.s).map(x=>x.m),n=okay.length;if(window.WRITER_LOG)WRITER_LOG({all:fresh,recipes:recipes.map(r=>r.name),score:fresh.map(m=>FUN.score(m.text,re)),why:fresh.map(m=>faults({...g,game1:m,game2:NIL},said,levels,job.gear).filter(f=>f.where[0]==='game1').map(f=>f.why)),raw:x.games})
   const e=clean({easier:x.easier,harder:x.harder,notes:x.notes});g.notes=e.notes.filter((x,i)=>!faults({...g,notes:[x],game1:NIL,game2:NIL},said,levels,job.gear).some(f=>f.where[0]==='notes')).slice(0,way?1:2);if(!way)Object.assign(g,{easier:e.easier,harder:e.harder})
   if(n)g.game1=okay[0];if(n>1)g.game2=okay[1]}catch(e){}}
 // a proven game steps in when the writer's own did not pass
 if(!job.current&&!calm){const themed=FUN.worldsIn(said).length,spare=[...built.slice(0,themed?9:1),...(themed?[]:known1),...built.slice(themed?9:1)].filter(m=>![g.game1,g.game2].some(x=>x&&x.name===m.name)&&!faults({...g,game1:{...m,reinforces:''},game2:NIL},said,levels,job.gear).some(f=>f.where[0]==='game1'));for(const k of ['game1','game2'])if(!(g[k]&&g[k].text)&&spare.length){const m=spare.shift();g[k]={name:m.name,text:m.text,reinforces:m.reinforces||'',has:m.has,own:1}}}
 // what makes it fun, for the page, and what was used, so the next games are different
 const fun=job.current?null:{why:[...new Set([...loved.map(f=>f.key),...((g.game1||{}).has||[]),...((g.game2||{}).has||[])])].map(k=>FUN.rule(k).name).slice(0,5),used:[...recipes.flatMap(r=>[r.name,r.has.join('+')]),...[g.game1,g.game2].flatMap(m=>m?[m.name,(m.has||[]).join('+')]:[])]}
 for(const k of ['game1','game2'])if(g[k])g[k]={name:g[k].name,text:g[k].text,reinforces:main&&(!(g[k].reinforces||'').trim()||FUN.kindOf(main)!=='travel'&&!DRIFT.test(said)&&DRIFT.test(g[k].reinforces||''))?FUN.DO[main][1]:g[k].reinforces||''}
 if(way&&!job.current){g.easier=way[0];g.harder=way[1];g.notes=[way[2]]}
 if(/\bmat\b/i.test(said)&&!/\bmats\b/i.test(said)){const one=t=>typeof t==='string'?t.replace(/\b(?:the |their |some )?(?:float(?:ing)? )?mats\b/gi,'the mat').replace(/\b(?:a|one) the mat\b/gi,'the mat'):t;for(const k of ['equipment','setup','point','goal','technique'])g[k]=one(g[k]);g.explanation=g.explanation.map(one)}
 g.level=String(g.level||'').split(/(?<=[.!?])\s+/)[0]
 if(calm)g.title=String(g.title||'').replace(/\b(?:CHALLENGE|BATTLE|SHOWDOWN|RACE|PARTY|DASH|BLAST|MISSION)\b/,'PRACTICE')
 for(const k of ['easier','harder'])g[k]=g[k]||''
 if(known.length&&!job.current)g.skill=[main,...known.filter(n=>n!==main)].filter(Boolean).slice(0,2).join(' and ')
 {const p=PICS.filter(([re])=>re.test(said)).map(x=>x[1]);if(p.length)g.emoji=[...new Set([...p,...String(g.emoji||'').split(' ')])].filter(Boolean).slice(0,4).join(' ')}
 if(main&&!job.current){const h=HOW.find(x=>x[1]===main),other=t=>skillsIn(t).some(n=>!all.includes(n)&&FUN.kindOf(n)!==FUN.kindOf(main)&&n!=='Bubbles and going under');if(h){if(other(g.technique_label+' '+g.technique)||(FUN.kindOf(main)!=='travel'&&!DRIFT.test(said)&&DRIFT.test(g.technique))){g.technique=h[2];if(other(g.technique_label))g.technique_label=main}g.demos=g.demos.filter(d=>!other(d.move+' '+d.how)).map(d=>FUN.kindOf(main)!=='travel'&&!DRIFT.test(said)&&DRIFT.test(d.how)?{...d,how:h[2]}:d);if(!g.demos.length)g.demos=[{move:main,how:h[2]}]}}
 if(!job.current&&main==='Picking up from the bottom'&&!/\b(?:drop|put|toss|place|set|sink|return)\w*\b[^.!?]*\b(?:back|bottom|again)\b/i.test(g.explanation.join(' ')))g.explanation.push('"Drop your ring back in beside the wall, and hold the wall."')
 {const key=t=>new Set(String(t).toLowerCase().match(/[a-z]{4,}/g)||[]),first=g.notes&&g.notes[0];if(first)g.notes=g.notes.filter((n,i)=>{if(!i)return true;const a=key(first),b=[...key(n)];return b.filter(w=>a.has(w)).length<b.length*.4})}
 let bad=faults(g,said,levels,job.gear)
 if(bad.length&&alive()){say('Fixing a detail…')
  try{const r=await post({request:packet(RULES,{transcript:data.transcript,water:data.water,equipment_facts:data.equipment_facts,...(data.written_for?{written_for:data.written_for}:{}),current_game:g,change_request:'Fix only these: '+bad.slice(0,6).map(f=>(f.text?'"'+f.text+'" ':'')+f.why).join(' | ')},FULL,3000)});if(r&&r.data){const g2=mend(clean(r.data),said);if(!job.current&&way)Object.assign(g2,{easier:g.easier,harder:g.harder,notes:g.notes});g2.category=g.category;const b2=faults(g2,said,levels,job.gear);if(b2.length<=bad.length){g=g2;bad=b2}}}catch(e){}}
 const warn=[]
 for(const f of [...bad].reverse()){if(f.soft)continue;const [k,i]=f.where;if(f.level)g.level=g.level.replace(/\b(?:swimmer|preschool|adult|parent and tot)\s+[1-6]\b(?:\s+swimmers)?[,:]?\s*/i,'Swimmers who ').replace(/who\s+(?:who|that)\b/,'who');else if(i!=null&&(k!=='explanation'||g[k].filter(Boolean).length>5))g[k][i]=null;else if(f.text&&typeof g[k]==='string'&&g[k].replace(f.text,'').trim().length>25)g[k]=g[k].replace(f.text,'').replace(/\s+/g,' ').trim();else if(f.text&&/^(?:easier|harder|game1|game2|why|aka)$/.test(k))g[k]=/^game/.test(k)?{name:'',text:'',reinforces:''}:'';else if(!warn.includes(f.why))warn.push(f.why)}
 for(const k of ['explanation','notes','demos'])g[k]=g[k].filter(Boolean)
 for(const k of ['setup','point','technique','goal','why','easier','harder','equipment'])if(((g[k]||'').match(/["“”]/g)||[]).length%2)g[k]=g[k].replace(/^["”]\s*/,'').replace(/\s*["“]$/,'')
 g.warn=warn;if(fun)g.fun=fun;return g}
async function hear(audio,mime,prompt){const v=await post({transcribe:{audio,mime,prompt},fallback:'voice'});if(typeof v.text!=='string')throw Error(v.error||'The voice writer did not answer.');return v.text}
return {write,brought,unreal,physics,skillsIn,hear,hearFix,levelsIn,clean,faults,tidy,RULES}
})()
