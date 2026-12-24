// The rules of fun. What the games that get the biggest laughs keep doing, the pretend worlds instructors talk about, and how to put the two together
// with a real skill. All of it is worked out here by plain rules, so the free writer only has to fill in the details.
window.FUN=(function(){
'use strict'
// key, name, the rule the writer must follow, how it sounds in the notes or in a game, too tricky for little ones
const FUN=[
 ['role','Everyone is somebody','Swimmers are a character, and the skill is how that character moves.',/\bpretend|\bthey(?:'|’)?re (?:all )?(?:little |tiny )?\w+s\b|\bcharacter|\beveryone is\b|\bswimmers are\b/i],
 ['boss','The silly boss','The instructor is a ridiculous boss who is never satisfied and wants it a sillier way each time.',/\b(?:boss|king|queen|captain|chef|manager|picky|fussy|bossy|grumpy|director|customer|judge)\b/i],
 ['word','The surprise call','Swimmers never know when it is coming. One word, sound or signal makes everyone do the skill at once.',/\bwhen(?:ever)? (?:I|they|the instructor) (?:say|yell|call|shout)s?\b|\bevery time\b|\bsuddenly\b|\bsecret word\b|\byells?\b|\bfreeze\b|\bblast off\b/i],
 ['mission','The mission','There is a real job to finish: rescue it, deliver it, find it or fix it. The skill is the only way to do it.',/\brescu\w*|\bsave\b|\bdeliver\w*|\bmission\b|\btreasure\b|\bfind\b|\bfix\b|\bcollect\w*|\bbring\w* back\b/i],
 ['tell','The tattletale','Something shows right away if the skill slips: a toy that tips, a sticker that gets wet, a hat that falls. Nobody has to be told.',/\bbalanc\w*|\bspill\w*|\btips?\b|\bdon(?:'|’)?t drop\b|\bwithout dropping\b|\bdry\b|\bsteady\b/i,1],
 ['own','Beat yourself','Swimmers mark what they did, then try to pass their own mark. They never have to beat each other.',/\b(?:beat|pass|past) (?:their|your) own\b|\bfewer\b|\bcount\b|\bhow (?:far|many|long)\b|\brecord\b/i,1],
 ['guess','The mystery','Somebody has a secret, and the others watch or listen closely to guess it.',/\bguess\w*|\bsecret\b|\bmystery\b|\bhidden\b|\bclues?\b|\bspy\b|\bdetective/i,1],
 ['wrong','Wrong on purpose','Do it terribly first, laugh, then do it properly and feel the difference.',/\bwrong\b|\bterribl\w*|\bbad(?:ly)?\b|\bgoofy\b|\bsilly way\b|\bmistake/i],
 ['trick','The fake-out','A trick call sounds almost right. Swimmers who are really listening do not fall for it.',/\bfake\b|\btrick\w*|\bsays\b|\bfool\w*|\balmost\b/i,1],
 ['chance','Luck decides','Dice, a coin or a number of fingers picks what happens next, so not even the instructor knows.',/\bdice\b|\bcoin\b|\broll a\b|\bpick a (?:card|number)\b|\brandom\w*|\bfingers\b/i,1],
 ['story','The running story','A ridiculous story runs through the whole game and gets worse. Swimmers act out each part with the skill.',/\bstory\b|\badventure\b|\bonce upon\b|\bsoup\b|\bstorm\b/i],
 ['buddy','Two jobs','Partners both have a job at the same moment, then trade.',/\bpartners?\b|\bpairs?\b|\bbudd(?:y|ies)\b|\bin twos\b/i],
 ['lead','Swimmers in charge','Swimmers invent the next one, and everybody copies it, instructor too.',/\bthey (?:pick|choose|decide|invent)\b|\btheir turn to lead\b|\bcopy\w*|\bswimmers pick\b/i],
 ['grow','It keeps changing','Every round is a little different: smaller, slower, quieter, farther or stranger. The change is announced with great drama.',/\beach (?:time|round)\b|\bsmaller\b|\bbigger\b|\bfarther\b|\bfaster and faster\b|\blevel up\b/i],
 ['sound','Sound and rhythm','A song, a beat or a silly noise runs the timing.',/\bsong\b|\bsing\w*|\bmusic\b|\brhythm\b|\bbeat\b|\bnoises?\b|\bsounds?\b|\bdanc\w*/i],
 ['literal','Taken literally','Somebody does exactly what they are told, word for word, and gets it hilariously wrong until the words are clear.',/\brobots?\b|\bexactly what\b|\bliteral\w*/i],
 ['few','Only a few words','There is a tiny number of words to explain it with, so everyone listens hard and fills in the rest.',/\b(?:one|two|three|six) words?\b|\bno talking\b|\bwithout (?:talking|words)\b|\bcharades\b/i,1],
 ['straight','No laughing','Swimmers stay completely serious while somebody tries everything to make them laugh.',/\blaugh\w*|\bgiggl\w*|\bstraight face\b|\bserious\w*/i,1],
 ['bet','Place your bets','Everyone guesses a number first, then tries it. Guessing makes them care how it turns out.',/\bbets?\b|\bguess how many\b|\bgame ?show\b/i,1],
 ['sneak','Sneak past','Something pretend is asleep, and the instructor, who never stops watching, listens for splashes. The skill has to be so smooth that it stays asleep.',/\bsneak\w*|\basleep\b|\bsleeping\b|\btip ?toe\w*|\bquiet\w*|\bguards?\b/i],
 ['verdict','The instant verdict','One loud, silly word goes off the moment the skill slips, and everybody fixes it on the spot.',/\bbusted\b|\bcaught\b|\balarm\b|\bbuzzer\b|\bchomp\w*/i],
 ['plant','The secret troublemaker','One player is secretly getting it a little bit wrong, so everyone has to know exactly what right looks like.',/\btraitor\b|\bimpost\w*|\bsabot\w*|\btroublemaker\b|\bwerewol\w*/i,1],
 ['steal','Steal the glory','There is something pretend to win, and the instructor keeps shamelessly trying to steal it back.',/\bsteal\w*|\btroph\w*|\bchampions?\b/i,1],
 ['talk','Say it while you do it','They talk, sing or answer while they do the skill. A swimmer who can say a whole sentence is calm.',/\bwhile (?:talking|singing|telling)\b|\bconversation\b|\btrivia\b|\bquestions?\b/i],
 ['wobble','It might all fall down','Something ridiculous is wobbling, and everyone can see it is about to go.',/\bwobbl\w*|\btower\b|\bstack\w*|\btopple\w*/i,1],
 ['known','A game they already know','It is a game everybody already knows, such as Simon Says, tag, limbo, hot potato or rock paper scissors, with one twist that makes it about the skill. Nobody needs the rules explained.',/\bsimon says\b|\btag\b|\blimbo\b|\bhot potato\b|\brock paper\b|\bred light\b|\bhide and seek\b|\bfollow the leader\b|\bcharades\b|\bmusical\b|\bcaptain.s coming\b/i],
 ['jobs','Everyone has a job','Nobody waits. While some swim, the rest have a real job, such as making waves, judging, counting or building, and then they trade.',/\bjobs?\b|\bjudges?\b|\bmak(?:e|ing) waves\b|\bbuilders?\b|\bcrew\b|\bhelpers?\b/i],
 ['prize','The prop is the prize','The thing they play with is the thing they are trying to earn or keep, such as a sock, a sticker, a rubber snake or a tiny toy.',/\bprizes?\b|\bkeep it\b|\bstickers?\b|\bsocks?\b|\bsnakes?\b|\btake (?:it )?home\b/i],
 ['points','Put points on it','The class scores a point for every good one, against the instructor or against their own last total. Points turn the dullest practice into a contest.',/\bpoints?\b|\bscores?\b|\bcontest\b|\btournament\b|\bchampionship\b/i,1],
 ['easier','It gets easier as it goes','Something is taken away each round, so the tired swimmers at the end still finish strong.',/\bone (?:less|fewer)\b|\btake one away\b|\bgets easier\b/i],
 ['team','All in it together','The whole class powers one thing. It works, wobbles or breaks depending on everyone.',/\bwhole class\b|\ball together\b|\bteam\b|\bcrew\b|\bmachine\b|\bengine\b/i]
].map(([key,name,rule,re,older])=>({key,name,rule,re,older:!!older}))
const REINFORCES={role:'body control',boss:'doing the skill more than one way',word:'listening and quick starts',mission:'swimming with a purpose',tell:'a calm, steady body',own:'better technique, not more effort',guess:'watching closely',wrong:'knowing what good looks like',trick:'careful listening',chance:'getting used to surprises',story:'listening while they swim',buddy:'working with a partner',lead:'knowing the skill well enough to teach it',grow:'keeping good form when things change',sound:'a steady rhythm',team:'working as a team',literal:'explaining the skill clearly',few:'listening hard',straight:'staying calm and in control',bet:'knowing their own swimming',sneak:'smooth movement with no splash',verdict:'fixing it right away',plant:'spotting what good looks like',steal:'pride in good technique',talk:'calm breathing',wobble:'a steady body',known:'following rules they already know',jobs:'watching and helping each other',prize:'careful, controlled movement',points:'doing it well every time',easier:'finishing strong'}
// Pretend worlds: how they are said, who swimmers are, who the instructor is, what is going wrong, the word that sneaks up on them, and what has broken down.
const WORLDS=[
 [/\bgame ?shows?\b|\bquiz\w*\b|\bcontestants?\b|\btv show\b/i,'contestants','a game show host in a very loud jacket','the prize wheel that only ever lands on broccoli','buzzer','the prize wheel'],
 [/\bpirates?\b|\btreasure\b|\bplank\b|\bparrot/i,'pirates','a pirate captain who has lost the map again','the treasure map that keeps wandering off','parrot','the pirate ship'],
 [/\brockets?\b|\bspace\w*\b|\bastronauts?\b|\baliens?\b|\bplanets?\b|\bmoon\b|\bblast/i,'astronauts','mission control, who spilled juice on the buttons','a rocket that only flies sideways','moon','the rocket'],
 [/\bpenguins?\b|\bicebergs?\b|\bpolar\b|\bantarctic\w*|\bseals?\b/i,'penguins','a very fancy penguin who hates cold feet','the iceberg hotel that has run out of ice','iceberg','the snow machine'],
 [/\bchefs?\b|\brestaurant\b|\bwaiters?\b|\bpizza\b|\bcook\w*|\bbak(?:e|ing|ery)\b|\bsoup\b|\bkitchen\b|\bcookies?\b/i,'kitchen helpers','a chef who tastes everything and hates all of it','a soup that will not stop growing','spicy','the giant mixer'],
 [/\bmermaids?\b|\bmermen\b|\bmerfolk\b|\bneptune\b|\bocean\b|\bunder the sea\b|\bcoral\b/i,'merfolk','the ruler of the sea, who has misplaced the crown','a coral palace that is much too noisy','seaweed','the wave machine'],
 [/\bsuperhero\w*|\bheroes?\b|\bvillains?\b|\bcape\b/i,'superheroes','the mayor, who panics about everything','a city where all the ice cream is floating away','emergency','the hero signal'],
 [/\bprincess\w*|\bprinces?\b|\bknights?\b|\bcastle\b|\bkings?\b|\bqueens?\b|\broyal\w*|\bdragons?\b/i,'royal helpers','a very fussy monarch on a tiny throne','a castle with a sneezing dragon','tea','the drawbridge'],
 [/\bdinosaurs?\b|\bdinos?\b|\bt.?rex\b|\bfossils?\b/i,'dinosaurs','a museum guide who gets every dinosaur name wrong','a dinosaur egg that rolled into the gift shop','volcano','the time machine'],
 [/\bmonsters?\b|\bghosts?\b|\bhalloween\b|\bwitch\w*|\bzombies?\b|\bvampires?\b|\bpotions?\b/i,'friendly monsters','a monster teacher who is scared of everything','a haunted house that gives everyone the giggles','boo','the potion machine'],
 [/\bcars?\b|\bdriv(?:e|ing|ers?)\b|\btraffic\b|\btrucks?\b|\bmotor ?boats?\b|\btaxis?\b|\bmechanics?\b/i,'drivers','a traffic director who points both ways at once','a traffic jam caused by one very slow duck','honk','the car wash'],
 [/\btrains?\b|\bbus(?:es)?\b|\bplanes?\b|\bairplanes?\b|\bairport\b|\bpilots?\b/i,'the travel crew','a conductor who announces the wrong stop every time','a suitcase full of jellybeans that burst open','delay','the engine'],
 [/\bseeds?\b|\bflowers?\b|\btrees?\b|\bgarden\w*|\bplants?\b|\bgrow(?:s|ing)?\b/i,'garden plants','a gardener who talks to every single leaf','a sunflower that thinks it is the boss','sunshine','the sprinkler'],
 [/\bsnow\w*|\bwinter\b|\bsanta\b|\bel(?:f|ves)\b|\breindeer\b|\bskat(?:e|ing)\b|\bhockey\b|\bchristmas\b|\bholidays?\b/i,'the winter crew','a workshop boss who lost the list','a snowman who booked a beach holiday','mitten','the present machine'],
 [/\bcircus\b|\bclowns?\b|\bacrobats?\b|\bjuggl\w*/i,'circus performers','a ringmaster who keeps forgetting the names of the acts','a circus tent that is full of soap bubbles','ta-da','the popcorn machine'],
 [/\bmovies?\b|\bactors?\b|\bfilm\w*|\bpaparazzi\b|\bcelebrit\w*|\bfashion\b|\brunway\b|\bfamous\b/i,'movie stars','a director who wants more feeling in every take','a film where the script got wet','action','the camera'],
 [/\bspy\b|\bspies\b|\bdetectives?\b|\bsecret agents?\b|\bmystery\b|\bclues?\b/i,'secret agents','a detective who suspects the wrong thing every time','the case of the missing goggles','suspicious','the gadget machine'],
 [/\bscien\w*|\blab\b|\brobots?\b|\binvent\w*|\bexperiment\w*/i,'robots','an inventor whose robots all do the wrong job','a robot that only knows how to dance','oops','the invention'],
 [/\bbirthdays?\b|\bpart(?:y|ies)\b|\bcakes?\b|\bballoons?\b/i,'party guests','a party planner who is planning far too much','a cake that is taller than the lifeguard chair','surprise','the bubble machine'],
 [/\bjungle\b|\bmonkeys?\b|\bcrocodiles?\b|\bsafari\b|\bzoo\b|\blions?\b|\belephants?\b/i,'zoo animals','a zookeeper who mixes up every animal','a monkey who has the keys to everything','banana','the zoo train'],
 [/\bfrogs?\b|\bducks?\b|\bturtles?\b|\botters?\b|\bbeavers?\b|\bpond\b|\bswamp\b/i,'pond animals','a grumpy old frog who wants some quiet','a pond party that is getting out of hand','ribbit','the lily pad'],
 [/\bsharks?\b|\bdolphins?\b(?! ?kick)|\bfish(?:es|ies)?\b|\bwhales?\b|\bocto\w*|\bcrabs?\b|\bjelly ?fish\b|\bstarfish\b/i,'sea creatures','an octopus with eight jobs and no time','a whale who sings the same song all day','splash','the bubble engine'],
 [/\bmail\b|\bletters?\b|\bparcels?\b|\bpackages?\b|\bdeliver\w*|\bpost office\b/i,'letter carriers','a post office boss who stamps everything, even the snacks','a parcel that keeps giggling','fragile','the sorting machine'],
 [/\bspa\b|\bhotel\b|\bhair\b|\bsalon\b|\bshop\w*|\bstore\b|\bcustomers?\b|\bmanager\b/i,'the staff','the pickiest customer in the world','a hotel where every pillow is made of jelly','refund','the elevator'],
 [/\bconcert\b|\bband\b|\brock ?stars?\b|\borchestra\b|\bdanc\w*|\bdisco\b|\bmusic\w*/i,'the band','a conductor who gets carried away','a band whose drums float away','encore','the speaker'],
 [/\bcamp\w*|\bforest\b|\bbears?\b|\bcanoe\w*|\bhik\w*/i,'campers','a camp leader who is lost and will not admit it','a tent that keeps folding itself up','mosquito','the canoe motor'],
 [/\bconstruct\w*|\bbuild(?:ers?|ing)\b|\bbulldozers?\b|\bdiggers?\b/i,'builders','a site boss with the plans upside down','a tower that leans when anyone sneezes','timber','the bulldozer'],
 [/\blaundry\b|\bwashing\b|\bsocks?\b|\bcar wash\b/i,'socks in the wash','the owner of a very messy laundry','a sock that has lost its twin','rinse','the washing machine']
].map(([re,cast,boss,trouble,word,machine])=>({re,cast,boss,trouble,word,machine}))
const PLAIN=[{re:/$^/,plain:1,cast:'swimmers',boss:'§',trouble:'§',word:'§',machine:'§'}] // when no world was said
// Skills any program may teach, on top of the level chart. [name, how it is said, how it is done]
const MORE=[
 ['Sculling',/\bscull\w*/i,'Hands stay flat and firm, just under the surface, and sweep out and in like smoothing sand. The elbows stay still.'],
 ['Turns',/\b(?:flip|tumble|open|spin) ?-?turns?\b|\bturns? at the wall\b/i,'Come in with speed, get the feet on the wall fast, go under, and push off in a streamline.'],
 ['Surface dives',/\bsurface div\w*|\b(?:tuck|pike|feet.first|foot.first|head.first) (?:surface )?div\w*/i,'For strong swimmers in deep water. Hips go up, the body points straight down and the weight of the legs does the pushing. Look first, and come up with a hand first.'],
 ['Rescue skills',/\brescu(?:e|es|ing) (?:skills?|a person|a swimmer|someone|the victim|technique)|\blifeguard\w* (?:skills?|training|class)|\breach(?:ing)? (?:assist|rescue)|\bthrow(?:ing)? (?:assist|rescue|bag)|\bthrow(?:ing)? a buoyant\b|\bvictims?\b/i,'Call for help first. Talk, then reach or throw from low down on the deck. Stay out of reach of a person in trouble.'],
 ['Water safety',/\bwater ?(?:smart|safety)\b|\bpool rules\b|\bsafety rules\b|\bsurviv\w*|\bhuddle\b/i,'Look before going in, stay with a buddy, wear a lifejacket in a boat, and call for help.'],
 ['Stroke stages',/\bstroke (?:stages?|phases?|parts?|anatomy)\b|\bparts of the stroke\b/i,'Glide, catch, pull, exit, recover, enter. Each one has a shape the body can freeze in.'],
 ['Ball skills',/\bwater ?polo\b|\bpass(?:ing)? (?:a|the) ball\b|\bball (?:handling|skills?)\b|\bdribbl\w*/i,'Eyes up, legs working underneath, relaxed fingers on the ball, and look before the throw.'],
 ['Artistic swimming',/\b(?:synchro\w*|artistic swim\w*)\b|\bballet legs?\b/i,'A long, firm body, small steady hands underneath, and everyone counts together.'],
 ['Water fitness',/\baqua ?(?:fit\w*|size|robics|aerobics)\b|\bwater (?:fitness|aerobics|exercise)\b|\binterval\w*|\bendurance\b/i,'Tall posture, whole movements pushed against the water, and a pace where they can still talk.'],
 ['Listening and names',/\bice ?breaker\b|\blearn\w* (?:their |each other.?s? |everyone.?s? )?names\b|\bget\w* to know\b|\bfirst day\b/i,'Look at the person, say the name, then move.'],
 ['Body position',/\bbody position\b|\bposture\b|\bhorizontal\b|\bcore\b/i,'Long and flat on the water, looking at the bottom, hips near the top.']
].map(([name,re,how])=>({name,re,how}))
// What everyone does, and the detail that makes it count. "They ..., and it only counts when ..."
const DO={
 'Bubbles and going under':['blow a long stream of bubbles','the bubbles last for the whole breath'],
 Floats:['float calmly','the ears are in and the body is soft'],
 Glides:['push off and glide in a streamline','the arms stay behind the ears'],
 'Rolling over':['roll from front to back and settle','the roll stays long and flat'],
 'Flutter kick':['kick with small, quick kicks','the kick makes bubbles, not big splashes'],
 'Jump entries':['jump in and reach forward','the jump goes out and away from the wall'],
 'Side glide':['glide on their side','the ear rests on the long arm'],
 'Picking up from the bottom':['go under and bring a ring up from the bottom','the ring is in their hand when they come up'],
 'Sideways entry':['roll in sideways from the edge','both hands stay over the head'],
 'Treading water':['tread with wide knees','the chin stays above the water'],
 'Front crawl':['swim front crawl','one goggle stays in the water when they breathe'],
 'Back crawl':['swim back crawl','the head stays still'],
 'Whip kick':['whip kick','the feet stay wider than the knees'],
 'Forward roll entry':['roll in forward from a crouch','the chin stays tucked to the chest'],
 Handstands:['do a handstand','the legs are long and together'],
 Somersaults:['do a somersault','the chin stays tucked the whole way'],
 Dives:['dive in from the edge in deep water','the arms squeeze the ears'],
 Breaststroke:['swim breaststroke','there is a long stretch after every kick'],
 'Underwater swim':['swim a short way under the water','they start with a strong push off the wall'],
 Eggbeater:['do eggbeater','the shoulders stay level'],
 'Head-up front crawl':['swim front crawl with their eyes up','the kick keeps the hips near the top'],
 'Scissor kick':['kick once with a scissor kick and glide','the glide is longer than the kick'],
 'Stride entry':['step in with a big stride','the hair stays dry'],
 'Compact jump':['jump in with a tight, straight body','the legs stay crossed'],
 Butterfly:['dolphin kick from the chest down','both feet stay together'],
 Sculling:['scull with flat hands','only the hands do the moving'],
 Turns:['swim in, turn and push off in a streamline','both feet land flat on the wall'],
 'Surface dives':['surface dive in deep water','the legs go straight up before they slide under'],
 'Rescue skills':['call for help and act out the rescue from the edge','they get low before they reach'],
 'Water safety':['show the safe choice with their whole body','they can say why it is safe'],
 'Stroke stages':['freeze in the right stage of the stroke','the shape is clear enough to name'],
 'Ball skills':['pass the ball while their legs keep working','everyone touches the ball'],
 'Artistic swimming':['make the shape together on the count','everyone moves at the same moment'],
 'Water fitness':['do the move against the water','they can still say a full sentence'],
 'Listening and names':['call out a name and swim to a new spot','the name is said before anyone moves'],
 'Body position':['stretch out long and flat on the water','the hips stay near the top']}
const inText=t=>MORE.filter(s=>s.re.test(t))
const worldsIn=t=>WORLDS.filter(w=>w.re.test(t))
const heard=t=>FUN.filter(f=>f.re.test(t))
const rule=k=>FUN.find(f=>f.key===k)
const a=s=>s.replace(/^the /,''),cap=s=>s.replace(/^./,c=>c.toUpperCase())
// What kind of skill it is, so a game is only used where it works.
// A fixed start, middle and finish for every skill, so a card always plays the same clear way.
const FRAME={
 travel:{start:'hold the wall with one hand',go:'{do} to the far wall',finish:'Touch the far wall and hold it.',again:'Turn around. Same thing back home.'},
 under:{start:'hold the wall',go:'{do}',finish:'Come up and hold the wall.',again:'Take a breath. We go again.'},
 still:{start:'hold the wall with one hand',go:'let go and {do}',finish:'Reach for the wall and hold it.',again:'Shake it out. We go again.'},
 entry:{start:'stand at the edge with your toes over',go:'{do}',finish:'Swim back to the wall and hold it.',again:'Climb out and line up along the edge.'},
 talk:{start:'hold the wall',go:'{do}',finish:'Come back to the wall.',again:'We go again.'},
 'Picking up from the bottom':{go:'go under, grab your ring and come up',finish:'Hold your ring up high at the wall.',again:'Drop your ring back in beside the wall, and hold the wall.',setup:'One ring for each swimmer lies on the bottom, right in front of them.',goal:'Every swimmer comes up with a ring.'},
 Floats:{start:'hold the wall with both hands',go:'lie back with your ears in, and let your legs come up',does:'Everyone floats for three slow breaths.',finish:'After three slow breaths, bring your knees up and hold the wall.',again:'Hold the wall. We go again.',goal:'Everyone floats for three slow breaths with the ears in, and gets back to the wall.'},
 'Rolling over':{start:'hold the wall',go:'lie on your front with your face in, roll over onto your back like a log, and float',finish:'Ears in, stomach up. Then reach for the wall.',again:'Next time, roll the other way.',goal:'Everyone rolls from front to back and finishes in a calm back float.'},
 'Treading water':{go:'let go and tread with wide knees',does:'Everyone treads for about fifteen seconds.',finish:'Grab the wall and take a breath.',again:'We go again.'},
 'Flutter kick':{again:'Turn around. This time, kick home.'},
 Dives:{start:'stand at the edge in the deep end, toes curled over'},
 'Jump entries':{start:'stand at the edge with your toes over'}}
const frame=n=>({...FRAME[kindOf(n)],...(FRAME[n]||{})})
const KIND={still:['Floats','Treading water','Eggbeater','Sculling','Artistic swimming','Body position','Stroke stages','Water fitness'],under:['Bubbles and going under','Picking up from the bottom','Handstands','Somersaults','Underwater swim','Surface dives'],entry:['Jump entries','Sideways entry','Forward roll entry','Dives','Stride entry','Compact jump'],talk:['Rescue skills','Water safety','Listening and names','Ball skills']}
const kindOf=n=>Object.keys(KIND).find(k=>KIND[k].includes(n))||'travel'
// Finished little games made only from rules: what makes it fun, one pretend world, one real skill. Each says which kinds of skill it suits.
const BUILD=[
 {has:['word','story'],make:(w,d)=>['THE WORD IS '+w.word.toUpperCase(),`The instructor is ${w.boss}, telling a long, ridiculous story about ${w.trouble}. Every time the word “${w.word}” sneaks in, all the ${a(w.cast)} ${d[0]} at once. The story gets worse and worse, and the word turns up when they least expect it.`]},
 {has:['team','sound'],young:1,make:(w,d)=>['POWER FOR '+w.machine.toUpperCase(),`${cap(w.machine)} has broken down, and only ${w.cast} can power it. They all ${d[0]} at the same time, while the instructor makes the engine noises. When ${d[1]}, it purrs. When things get wobbly, it coughs and sputters, and the instructor begs for more power.`]},
 {has:['boss','grow'],not:['entry'],make:(w,d)=>['NEVER GOOD ENOUGH',`The instructor is ${w.boss}. All the ${a(w.cast)} ${d[0]} together, and the instructor sighs, “No, no, sneakier!” Next it has to be fancier, then more like a robot. The instructor only claps when ${d[1]}, and then asks for something even stranger.`]},
 {has:['wrong','role'],plain:1,wild:1,not:['entry'],make:(w,d)=>['THE WORST ONE EVER',`At the wall, the instructor shows the skill badly on purpose. Swimmers call out what went wrong, then all ${d[0]} to show how it is really done. It counts when ${d[1]}.`]},
 {has:['guess','role'],not:['entry'],make:(w,d)=>['WHO ARE YOU SUPPOSED TO BE?',`Each swimmer secretly picks somebody from the story of ${w.trouble}. They all ${d[0]} as that character at the same time, and the instructor makes terrible guesses about who is who. It only counts when ${d[1]}.`]},
 {has:['chance','lead'],not:['entry'],make:(w,d)=>['PICK A NUMBER',`Swimmers call out a number from one to four, but only the instructor knows what it means: sneaky, royal, robot or rock star. All the ${a(w.cast)} ${d[0]} that way together. After one round of each, swimmers invent what the numbers mean, and the instructor has to copy.`]},
 {has:['literal','lead'],not:['entry'],make:(w,d)=>['THE ROBOT DOES WHAT YOU SAY',`The instructor is a brand new robot that obeys every word exactly. Swimmers tell it how to do the skill, and it gets everything hilariously wrong until the words are clear. Then everyone shows the robot, and they all ${d[0]} the way they described. The robot gives two thumbs up when ${d[1]}.`]},
 {has:['few','guess'],not:['entry'],make:(w,d)=>['THREE WORDS ONLY',`The instructor is ${w.boss}, and has only three words left today, such as “sneaky, giant, ${w.word}.” Everyone has to work out what that means and ${d[0]} that way, all at once. Then swimmers choose three words, and the instructor has to do it.`]},
 {has:['straight','role'],not:['under'],make:(w,d)=>['THE VERY SERIOUS CLUB',`Swimmers are the most serious ${a(w.cast)} in the world. They keep a perfectly straight face while they all ${d[0]}, and the instructor tells terrible jokes about ${w.trouble}. If anybody giggles, the whole club bows, says “How embarrassing,” and starts again.`]},
 {has:['bet','own'],not:['entry','talk','under','still'],make:(w,d)=>['PLACE YOUR BETS',`The instructor is a very loud game show host. Swimmers show a number on their fingers: how many slow counts will it take, or how long can they keep it tidy? Then they all ${d[0]}, counting their own. The closest guess earns a ridiculous pretend prize, and it only counts when ${d[1]}.`]},
 {has:['sneak','sound'],not:['talk','entry'],young:1,make:(w,d)=>['DON’T WAKE IT UP',`Somebody pretend is fast asleep in the middle of the pool: ${w.boss}. The instructor is the nervous babysitter, watching every swimmer and whispering “shhh!”. All the ${a(w.cast)} ${d[0]} as quietly as they can. One big splash and the instructor gasps, everyone holds perfectly still at the wall, and the instructor does the pretend snoring until it is safe to go again.`]},
 {has:['verdict','grow'],not:['entry'],young:1,make:(w,d)=>['THE '+w.word.toUpperCase()+' ALARM',`The instructor is an alarm that goes off, “${cap(w.word)}, ${w.word}, ${w.word}!”, the second the skill slips. Swimmers all ${d[0]}, and try to keep the alarm quiet. It stays silent when ${d[1]}. Then swimmers get to be the alarm while the instructor has a very wobbly turn.`]},
 {has:['plant','guess'],plain:1,wild:1,only:['still'],skip:/^(?:Floats|Treading water|Eggbeater)$/,make:(w,d)=>['THE SECRET TROUBLEMAKER',`One of the ${a(w.cast)} is secretly told to do the skill a tiny bit wrong. Everyone does it together: they ${d[0]}, and look around. Then the whole class points at who they suspect. To catch the troublemaker, they need to know what right looks like: ${d[1]}.`]},
 {has:['steal','boss'],not:['entry'],make:(w,d)=>['HANDS OFF MY TROPHY',`The class owns a pretend golden trophy, and the instructor is desperate to steal it. First the instructor shows off at the wall and does it badly. Then swimmers all ${d[0]}, and the instructor watches every one. Swimmers keep the trophy when ${d[1]}. The instructor is a terrible loser and demands another round.`]},
 {has:['sound','role'],make:(w,d)=>['LIVE FROM THE POOL',`The instructor is a breathless sports announcer covering the world championships of ${a(w.cast)}. Swimmers all ${d[0]} at once, and the announcer goes wild over tiny details. “Unbelievable! Did you see that?” The crowd roars when ${d[1]}. Next round, swimmers announce and the instructor competes.`]},
 {has:['trick','word'],not:['entry'],young:1,make:(w,d)=>['THE BOSS CANNOT COUNT',`The instructor is ${w.boss} and cannot count. “Three, two, eleven, ${w.word}, two again...” Everyone waits, ready to go, and only on a real “go!” do they all ${d[0]}. Anybody who falls for a fake one takes a silly bow and joins the next round.`]},
 {has:['wrong','own'],not:['entry','talk'],make:(w,d)=>['THE LAB TEST',`Swimmers are scientists with a very silly question: what is the worst way to do this? They try it much too big, then much too small, then just right, when they ${d[0]} properly. The instructor writes pretend notes and gets them mixed up. Swimmers prove which one works best: it is when ${d[1]}.`]},
 {has:['talk','story'],make:(w,d)=>['FAKE FACTS',`Swimmers all ${d[0]} together. Back at the wall, each swimmer invents a ridiculous fake reason why it matters, such as “because of ${w.trouble}.” The instructor believes every single one, and then lets slip the real reason: it works best when ${d[1]}.`]},
 {has:['lead','grow'],not:['entry','talk'],make:(w,d)=>['THE CONTROL PANEL',`Swimmers invent three buttons for ${w.machine}, such as whisper, party and turbo wobble. The instructor pushes one, usually by accident, and everyone has to ${d[0]} in that way at once. New buttons get stranger, but the machine only works when ${d[1]}.`]},
 {has:['boss','story'],not:['entry'],make:(w,d)=>['CUT! DO IT AGAIN!',`Everybody is in the movie about ${w.trouble}. On “action!” the whole cast has to ${d[0]}, and the director wants a new feeling in every take: terrified, very fancy, in love with pizza. The perfect take is the one where ${d[1]}, and of course the camera was off.`]},
 {has:['team','own'],plain:1,make:(w,d)=>['THE CLASS RECORD',`The whole class has one record to beat. Swimmers all ${d[0]} at the same time, and every good one adds a point to a single class total. It counts when ${d[1]}. The instructor announces the total${w.plain?'':' like world news about '+w.trouble}, and they try to beat it together.`]},
 {has:['known','trick'],not:['entry'],make:(w,d)=>['THE BOSS SAYS',`It is Simon Says, and the boss is ${w.boss}. “The boss says: ${a(w.cast)}, go!” and they all ${d[0]}. Without “the boss says”, nobody moves a muscle. The boss gets sneakier every round, and anyone who is fooled shouts “${cap(w.word)}!” and carries on.`]},
 {has:['points','boss'],plain:1,wild:1,not:['entry'],make:(w,d)=>['CLASS VERSUS THE INSTRUCTOR',`It is the class against the instructor. Swimmers all ${d[0]} at the same time, and the class gets a point for every one where ${d[1]}. The instructor gets a point for every one that misses, argues about the score, and loses anyway.`]},
 {has:['lead','own'],plain:1,not:['entry','talk'],make:(w,d)=>['THE SWIMMERS SAY GO',`One swimmer gives the start signal. The instructor checks that everyone is up and ready, then points to the caller, who says go. Everyone, the caller too, will ${d[0]} together. A new swimmer gives the signal each time. It counts when ${d[1]}.`]},
 {has:['lead','grow'],plain:1,wild:1,noLittle:1,not:['talk'],make:(w,d)=>['SAY IT, THEN DO IT',`Before each turn, every swimmer says out loud the one thing they will get right. Then, on go, they all ${d[0]}. It counts when ${d[1]}, the way they said it.`]},
 {has:['lead','team'],plain:1,not:['talk'],make:(w,d)=>['HIGH FIVE FINISH',`Swimmers all ${d[0]}. Each one finishes at the wall with a high five for the swimmer beside them. It counts when ${d[1]}.`]},
 {has:['grow','team'],plain:1,not:['talk'],make:(w,d)=>['TWO IN A ROW',`Swimmers all ${d[0]}. They hold the wall and take a few easy breaths, then do it once more. The class is looking for two good ones in a row. It counts when ${d[1]} both times.`]},
 {has:['own','grow'],plain:1,not:['entry','still','under','talk'],skip:/^(?:Glides|Side glide|Rolling over|Scissor kick|Flutter kick)$/,make:(w,d)=>['ONE FEWER',`Swimmers all ${d[0]} and count their own kicks or arms on the way. Next time, they try to get there in one fewer. It only counts when ${d[1]}.`]},
 {has:['buddy','own'],plain:1,not:['entry','talk','still','under'],skip:/^(?:Glides|Side glide|Rolling over|Back crawl)$/,make:(w,d)=>['MATCH YOUR PARTNER',`Partners start side by side with space between them. They ${d[0]} in exactly the same rhythm as each other. If one gets ahead, they slow down until they match again. Both partners have to do it: ${d[1]}.`]},
 {has:['jobs','lead'],plain:1,noLittle:1,not:['entry','talk'],make:(w,d)=>['COACH FOR A TURN',`Half the class are coaches, kicking gently at the wall, and the other half ${d[0]}. Each coach watches one swimmer for one thing only: ${d[1]}. Coaches give a thumbs up or show what to fix, and then they trade jobs right away.`]},
 {has:['grow','own'],plain:1,not:['entry','talk','under'],skip:/^(?:Floats|Glides|Side glide)$/,make:(w,d)=>['SLOW MOTION, THEN REAL SPEED',`First, swimmers all ${d[0]} in slow motion, as slowly as they can while it still works. Then they do it again at real speed and keep what they felt. It counts both times when ${d[1]}.`]},
 {has:['jobs','buddy'],plain:1,wild:1,bigOnly:1,not:['entry','talk','under'],names:/^(?:Whip kick|Front crawl|Back crawl|Breaststroke|Eggbeater|Treading water|Head-up front crawl)$/,make:(w,d)=>['THE WAVE MAKERS',`Half of the ${a(w.cast)} hold the wall and make waves with their hands. Agree on the stop signal first: the instructor’s arm straight up, because it gets loud. The other half ${d[0]} through the rough water. The wave makers watch their partner and give a thumbs up at the wall when ${d[1]}. Then they trade jobs right away.`]},
 {has:['known','sound'],only:['still','under'],young:1,make:(w,d)=>['FREEZE DANCE',`It is freeze dance. The instructor hums a terrible song about ${w.trouble}, and swimmers splash and wiggle at the wall. When the song stops, all the ${a(w.cast)} ${d[0]} and hold it until the humming starts again. The song stops at the silliest moments.`]},
 {has:['buddy','lead'],only:['still','under'],make:(w,d)=>['THE NAUGHTY REFLECTION',`Partners face each other near the wall, and one is the other’s reflection. The first starts to ${d[0]}, and the reflection copies everything, silly face included. They trade when the instructor, ${w.boss}, comes by to check their hair and picks the wrong one every time.`]},
 {has:['story','talk'],only:['still'],make:(w,d)=>['ONE WORD EACH',`Swimmers make a loose circle and ${d[0]}. They tell the story of ${w.trouble} together, one word each, and keep going when it stops making sense. If they can talk and laugh, they are calm. The instructor adds the word “${w.word}” whenever things get too sensible.`]}]
// The two or three fun elements a game should use: first what the instructor already hinted at, then what the game is built on.
function pick(keys,text,little){const h=heard(text).filter(f=>!(little&&f.older)).map(f=>f.key);return [...new Set([...keys.filter(k=>h.includes(k)),...keys,...h])].slice(0,2)}
// Every game this skill, these words and this age could use, shuffled. Games used lately go to the back, and what the instructor hinted at comes first.
const inTextAll=t=>[...(typeof LEVELS!=='undefined'?LEVELS.inText(String(t||'')):[]),...inText(String(t||''))].map(x=>x.name)
function build(name,text,little,recent,rand,dd,big,own){const d=dd||DO[name];if(!d)return [];const r=rand||Math.random,hints=heard(text).map(f=>f.key),kind=kindOf(name),w=worldsIn(text),worlds=w.length?w.map(x=>({...PLAIN[0],cast:x.cast||'swimmers'})):PLAIN,old=recent||[],low=/\b(?:swimmers?|level|adults?)\s*(?:1|2|ones?|twos?|to|too)\b|\bnew (?:swimmers?|to (?:swimming|the water|lessons))\b|\bfirst (?:lesson|time)\b/i.test(text||''),shy=low||/\b(?:can.?t|cannot|not (?:ready|able) to) (?:swim|tread|go (?:in(?:to)? )?(?:the )?deep)\b/i.test(text||'')||/\b(?:scared|nervous|afraid|anxious|fearful|new adults?|beginners?)\b/i.test(text||'')
 const goesIn=kind!=='entry'&&(/\b(?:dive|jump|roll) in\b|\bbig stride\b/i.test(d[0])||inTextAll(text).some(n=>kindOf(n)==='entry'));return BUILD.filter(b=>!(b.not||[]).includes(kind)&&!(goesIn&&((b.not||[]).includes('entry')||/^(?:TWO IN A ROW)$/.test(b.make(PLAIN[0],d)[0])))&&(!b.only||b.only.includes(kind))&&!(little&&b.has.some(k=>rule(k).older))&&!(big&&b.young)&&b.plain&&!(b.skip&&b.skip.test(name))&&!(b.names&&!own&&!b.names.test(name))&&!(b.bigOnly&&(!big||little||shy))&&!(b.noLittle&&little))
  .map(b=>({b,at:r()+(b.has.some(k=>hints.includes(k))?.45:0)-(old.includes(b.has.join('+'))?2:0)})).sort((x,y)=>y.at-x.at)
  .map(({b},i)=>{let [n,t]=b.make(worlds[(i+Math.floor(r()*worlds.length))%worlds.length],d);if(kind==='entry')t=t.replace('They hold the wall and take a few easy breaths, then do it once more.','They climb out, line up, and wait for a clear space, then do it once more.');return {name:n,text:t,has:b.has,wild:b.wild,reinforces:REINFORCES[b.has[0]]}}).filter(m=>!(m.name+m.text).includes('§'))}
// How much of a game is there. Someone to be, something the instructor does, something said out loud, a surprise, and the real skill.
function score(t,skillRe){let n=heard(t).length;if(/\binstructor\b/i.test(t))n+=2;if(/["“][^"”]{2,}["”]/.test(t))n+=1;if(/\b(?:every time|each time|suddenly|until|when|but)\b/i.test(t))n+=1;if(skillRe&&skillRe.some(r=>r.test(t)))n+=2;return n}
// A position or part word beside a skill changes what the card does: front float, back to front, on the side, arms only.
const ORIG={DO:JSON.parse(JSON.stringify(DO)),FRAME:JSON.parse(JSON.stringify(FRAME))}
function note(said,o){const t=String(said||'').toLowerCase(),set=(n,d,fr)=>{if(d)DO[n]=d;if(fr)FRAME[n]={...(FRAME[n]||{}),...fr}}
 for(const k of Object.keys(DO))if(ORIG.DO[k])DO[k]=ORIG.DO[k].slice();for(const k of Object.keys(FRAME)){if(ORIG.FRAME[k])FRAME[k]={...ORIG.FRAME[k]};else delete FRAME[k]}
 o=o||{}
 const front=/\b(?:front|prone)(?: star| starfish)? floats?\b|\bfloat\w*(?: \w+){0,3} on (?:their |the |your |its )?(?:fronts?|tumm(?:y|ies)|stomachs?|bell(?:y|ies))\b|\b(?:tummy|stomach|face ?down|jellyfish|turtle|mushroom) floats?\b|\bfront and back floats?\b/.test(t),back=/\bback floats?\b|\bfloat\w*(?: \w+){0,3} on (?:their |the |your )?backs?\b|\bfront and back floats?\b/.test(t),jelly=/\bjellyfish\b/.test(t)
 note.sw={eyes:!!(o&&o.under)&&/\b(?:open (?:their |your |the )?eyes|eyes open)\b/.test(t),backsom:/\bback(?:ward|wards)? (?:somersault|flip|roll)s?\b/.test(t),side:/\bkick\w*(?: \w+){0,2} on (?:the|their|your|one) sides?\b|\bside kick/.test(t),front,back,arms:/\bbreaststroke (?:arms|pull)\b/.test(t)&&!/\bkick\b/.test(t)}
 if(front&&back)set('Floats',['do a front float, then a back float','the body is soft in both floats'],{go:'take a breath, put your face in, and stretch out on your front. Then stand up, lie back with your ears in, and float on your back',does:'Everyone does a front float, then a back float.',finish:'After the back float, bring your knees up and hold the wall.',goal:'Everyone does a front float and a back float, and gets back to the wall.'})
 else if(front)set('Floats',[jelly?'float face down with arms and legs dangling':'do a front float','the face is in and the body is soft'],{go:jelly?'take a breath, put your face in, and let your arms and legs dangle':'take a breath, put your face in, and stretch out on your front',does:'Everyone floats on their front for a slow count of three.',finish:'After the count of three, bring your knees up and hold the wall.',goal:'Everyone floats on their front for a slow count of three, and gets back to the wall.'})
 if(/\bback to (?:their |the |your )?(?:fronts?|tumm(?:y|ies)|stomachs?)\b/.test(t)&&!/\bfront to (?:their |the |your )?backs?\b/.test(t))set('Rolling over',['roll from back to front and settle','the roll stays long and flat'],{go:'lie on your back with your ears in, roll over onto your front like a log, and float',finish:'Face in, stretch out long. Then reach for the wall.',goal:'Everyone rolls from back to front and finishes in a calm front float.'})
 if(/\bkick\w*(?: \w+){0,2} on (?:the|their|your|one) sides?\b|\bside kick/.test(t))set('Flutter kick',['kick on one side with small, quick kicks','the bottom ear rests on the arm'])
 if(/\bbreaststroke (?:arms|pull)\b|\barms (?:of|for) (?:the )?breaststroke\b/.test(t)&&!/\bkick\b/.test(t))set('Breaststroke',['do breaststroke arms only','the hands stay in front of the shoulders'])
 const onback=/\bon (?:the|their|your) backs?\b|\bback (?:flutter|whip) ?kick/.test(t)
 if(/\bback glid/.test(t)||(onback&&/\bglid/.test(t)&&!/\bkick/.test(t)))set('Glides',['glide on the back','the stomach stays up at the top'])
 if(onback&&/\bflutter kick|\bkick/.test(t)&&!/\bwhip|\bfrog/.test(t)&&!/\bkick\w*(?: \w+){0,2} on (?:the|their|your|one) sides?\b/.test(t)){set('Flutter kick',['kick on the back with small, quick kicks','the knees stay under the water']);note.sw.fback=true}
 if(onback&&/\bwhip kick/.test(t)){set('Whip kick',['whip kick on the back','the knees stay under the water']);note.sw.wback=true}
 if(/\bkneeling dive|\bdiv\w+ from (?:one knee|kneeling|their knees)|\bkneel\w* (?:and )?div/.test(t))set('Dives',['dive in from one knee','the arms squeeze the ears'])
 if(/\bback(?:ward|wards)? (?:somersault|flip|roll)s?\b/.test(t))set('Somersaults',['do a back somersault','the knees stay tucked the whole way'])
 const B='Bubbles and going under',times=(t.match(/\b(?:two|three|four|five|six|seven|eight|ten|\d+) times\b/)||[''])[0]
 if(o.under&&/\b(?:open (?:their |your |the )?eyes|eyes open)\b/.test(t))set(B,['go under with eyes open','the eyes stay open under the water'])
 else if(o.under)set(B,['go under and blow a long stream of bubbles','the bubbles last for the whole breath'])
 if(times&&DO[B])DO[B]=[DO[B][0].replace(' a long stream of bubbles',' out')+', '+times,DO[B][1]]
}
return {FRAME,frame,FUN,WORLDS,MORE,DO,REINFORCES,inText,worldsIn,heard,rule,pick,build,kindOf,BUILD,score,note,get swap(){return note.sw||{}}}
})()
