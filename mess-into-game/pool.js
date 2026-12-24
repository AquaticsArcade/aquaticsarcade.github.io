// What the writer needs to know about a real pool: equipment, depth, and how good games for each skill work.
window.POOL=(function(){
'use strict'
// name, how it is said, what it really does, on most decks
const GEAR=[
 ['sinking rings',/\b(?:dive |diving |sinking )?rings?\b(?! ?leader|ing)/i,'Sinks to the bottom. For picking up, one each, or for marking a spot on the bottom. It never floats or hangs in the water.',1],
 ['sinking toys',/\bsink(?:ing|y|ies)\w*|\bpucks?\b|\bbricks?\b/i,'Sinks to the bottom. For picking up or for looking at with eyes open. Light, bright ones are easiest to find.',1],
 ['flutter boards',/\b(?:flutter ?|kick ?)?boards?\b/i,'Floats. Held at the small curved end, hands close together, arms long. Works as a tray, a boat with a toy on it, or a target. Not used in a streamline.',1],
 ['noodles',/\bnoodles?\b/i,'Floats and drifts away if nobody holds it. For under the arms, for sitting on, for holding out front with long arms, or as a gate the instructor holds. It cannot mark a line or a path.',1],
 ['hoops',/\bhoops?\b/i,'Floats flat on top, or the instructor holds it upright in the water to glide through. A weighted one can stand on the bottom.',1],
 ['lifejackets',/\blife ?jackets?\b|\bPFDs?\b/i,'Holds swimmers up. For deep water, floating, rolling and kicking. Nobody can go to the bottom in one.',1],
 ['floating toys',/\bfloat(?:ing|y|ies)\w*(?: toys?)?\b|\b(?:rubber )?duck(?:y|ies|s)?\b|\bballs?\b|\bcrocs?\b/i,'Floats and drifts. For kicking out to collect, carrying on a board, or balancing. Never found on the bottom.',1],
 ['pull buoys',/\bpull ?-?buoys?\b/i,'Floats. Goes between the thighs so only the arms work, or between the knees for whip kick shape.',1],
 ['swim paddles',/\bpaddles?\b/i,'Sinks slowly. Balances on the head to keep it still, or gives feel on a pull. Not for beginners’ hands.',0],
 ['fins',/\bfins\b/i,'Gives the feeling of a loose ankle. For flutter kick, never breaststroke.',0],
 ['sponges',/\bsponges?\b/i,'Soaks up water, floats, soft. For balancing on the forehead, washing, squeezing out rain.',0],
 ['mats',/\bmats?\b/i,'Big and floating. For crawling onto, log rolls off the side, or a boat. Nobody goes under it and nobody stands on it.',0],
 ['tot dock',/\btot dock\b|\bplatform\b/i,'Gives small swimmers a place to stand and a rail to hold with long arms for kicking and bubbles.',0],
 ['watering can',/\bwatering cans?\b|\bbuckets?\b/i,'For pouring gentle rain on hands, shoulders or heads that are ready for it.',0],
 ['reaching pole',/\bpole\b/i,'Held by the instructor. Swimmers go down it hand over hand to get to the bottom.',0],
 ['cones or kickboard signs',/\bcones?\b|\bpylons?\b/i,'Stands on the deck as a marker or a turning point. Never in the water.',0],
 ['ping-pong balls',/\bping.?pong\b/i,'Floats. For blowing across the water.',0]
].map(([name,re,does,common])=>({name,re,does,common}))
const DEPTH={
 shallow:'Shallow water. Swimmers can stand between tries, hold the wall, reach the bottom with their hands and go again quickly. No head first entries, no treading.',
 deep:'Deep water. Nobody can stand, so every line starts and ends holding the wall or the edge. Good for treading, floats, jump entries and lifejackets. Picking things up from the bottom is only for strong swimmers, in water up to 2 metres deep.',
 '':'Depth was not said. Start and finish at the wall so it works in both.'}
const depthSaid=t=>/\bdeep\b|\bdive tank\b/i.test(t)&&!/\bchest.deep|waist.deep/i.test(t)?'deep':/\bshallow\b|\b(?:chest|waist).deep\b|\bcan (?:stand|touch)\b|\btot dock\b/i.test(t)?'shallow':''
// How good games for each skill work: the idea, what everyone does, and why the skill makes it fun. Own words, from a shared library of pool games.
const G=[
 [['Picking up from the bottom','Underwater swim'],'RING RUSH','Rings lie in a line on the bottom, one for each swimmer. Everyone leaves the wall together: go under first, arms by the ears, glide, grab only one ring, swim back and hold it up.'],
 [['Picking up from the bottom','Glides'],'SUPERSONIC RINGS','Rings stand along the bottom past a hoop the instructor holds underwater. Swimmers blast through in a tight streamline and collect with their hands still locked together, like they are too fast to break shape.'],
 [['Picking up from the bottom','Bubbles and going under'],'SECRET INGREDIENT','A pretend soup or cake has sinking toys as ingredients. Swimmers go under to stir, find the secret ingredient, and bring it up to show the cook.'],
 [['Picking up from the bottom','Bubbles and going under'],'I SPY','The instructor tosses in a sinking toy and says "I spy something red". Everyone looks under with eyes open, stays flat and calm, and comes up to name it.'],
 [['Glides'],'ONE PUSH WONDER','Each swimmer pushes off once, no kicking, and lets a ring drop where the glide ends. Next time they try to glide past their own ring.'],
 [['Glides'],'GOOFY GLIDES','Swimmers pick a goofy pose and push off in it, then push off in a real streamline. The silly shapes stop dead and the streamline flies, so they feel the difference.'],
 [['Glides'],'TORPEDO TARGET','Swimmers are torpedoes. The instructor holds a flutter board underwater as the target, a little farther each time, and torpedoes glide to touch it with stacked hands.'],
 [['Glides','Flutter kick'],'STUNT PLANES','A small squad pushes off side by side as a stunt plane team, and kicks to hold the formation all the way to the marker.'],
 [['Glides','Flutter kick'],'LEAPFROG LANES','Partners leapfrog. One pushes off, glides and kicks, and the other starts from the wall and tries to pass where they stopped, until the pair has crossed the pool.'],
 [['Side glide','Front crawl'],'PERISCOPE','Swimmers glide on their side with a small floating toy riding on the back of the top hand like a periscope. The hand must stay up or the toy sails away.'],
 [['Flutter kick'],'MOTORBOATS','Everyone is a motorboat holding the wall with long arms. The instructor calls go slow, go fast, step on the gas, and the kicks and bubbles change.'],
 [['Flutter kick'],'TOY RESCUE','Floating toys drift all over, and everybody kicks out on a noodle at once to rescue them, bringing one toy back to the bucket at the wall each trip.'],
 [['Flutter kick'],'DON’T TIP THE CARGO','Each flutter board is a boat with a toy riding on it. Swimmers kick across with smooth kicks. Big wild splashes tip the cargo.'],
 [['Flutter kick'],'FLOPPY FOOT LAB','Swimmers try tight stretched feet, then flexed feet, then loose floppy feet over the same short distance, and vote on which one worked.'],
 [['Flutter kick'],'NIGHT DRIVE','Swimmers drive along the black line with their face in. Eyes are the headlights: when they look up, the hips sink and the car stalls.'],
 [['Bubbles and going under'],'BUBBLE BAKERY','A bubble bakery: half the class goes under to blow long, slow bubble cookies, and the other half pops them on top. Then they trade.'],
 [['Bubbles and going under'],'SAY MY NAME','The instructor tells a silly story, and every time the hero’s name is said, everyone goes under. The name comes when they least expect it.'],
 [['Bubbles and going under'],'ROCK PAPER SPLASH','Partners at the wall bob together, throw rock, paper or scissors underwater, and come up to see who won.'],
 [['Bubbles and going under'],'UNDERWATER ZOO','Everyone makes an animal sound above the water, then the same sound underwater. If there is a sound, air is going out.'],
 [['Bubbles and going under'],'TEETER TOTTER','Two partners bob like a teeter-totter: one goes down blowing out as the other comes up breathing in, with no big gulp of air at the top.'],
 [['Floats'],'STORMY BEACH STORY','The instructor tells a beach story. When a jellyfish, turtle or starfish turns up, everyone becomes that float, then comes back to the wall for the next part.'],
 [['Floats'],'FLOAT THE STORY','Swimmers pick a silly topic. The instructor makes up a story about it, and everyone floats in the shape of each thing named, using a noodle if they like.'],
 [['Floats'],'NEPTUNE’S STARFISH','Neptune moves around with a noodle and calls a name. That swimmer turns into a starfish on the back at once, until Neptune wakes them to swim again.'],
 [['Floats','Back crawl'],'DON’T SPILL THE DRINK','A cup or small toy sits on the forehead while swimmers float, kick or roll their shoulders. If the head wobbles, the drink spills.'],
 [['Rolling over','Floats'],'HALF A SONG','Swimmers sing a song without stopping while they log roll. The class guesses the tune from the half they can hear.'],
 [['Rolling over','Floats'],'BREAKFAST IS SERVED','Otters float on their backs. When the instructor says "breakfast is served", they roll over to look, then roll back to eat.'],
 [['Jump entries','Sideways entry'],'SMACK THE HANDS','The instructor’s hands or a noodle wait out front. Swimmers jump out and reach forward to smack them, so nobody turns back to the wall.'],
 [['Sideways entry','Forward roll entry'],'WALK THE PLANK','Pirates walk to the edge, cover their head with both hands and roll off the plank. Each good roll earns a pretend gold coin.'],
 [['Treading water','Eggbeater'],'TREADING TALE','Everyone treads in a circle and adds one line to a ridiculous story, passing it on in the middle of a sentence. If they can talk, they are treading calmly.'],
 [['Treading water','Eggbeater'],'FAKE NEWS','Fake news: each swimmer treads and gives a real pool rule with a silly made up reason. The class votes for the silliest.'],
 [['Treading water','Eggbeater'],'DRY NOSE CLUB','Everyone treads with a sticker on the nose. At the end the class checks whose sticker is still sticky, because the face stayed dry.'],
 [['Eggbeater','Whip kick','Treading water'],'LOOK, NO HANDS','Hands come up out of the water to carry, wave, clap or hold a tray, so the legs have to do all the work.'],
 [['Eggbeater','Head-up front crawl'],'THE FUSSY BOSS','A fussy boss keeps changing the order while swimmers hold something steady above the water. The legs stay smooth no matter what the boss says.'],
 [['Whip kick'],'BLAST OFF','Hanging upright with a noodle under the arms, swimmers whip kick to pop up as high as they can, like a rocket on the launch pad, then lie forward and kick away.'],
 [['Whip kick'],'PENGUIN FEET','Swimmers sit back on a noodle like a swing so they can watch their own feet circle. The feet are penguins: toes turned out, always wider than the knees.'],
 [['Whip kick'],'BACK TO BACK BATTLE','Partners float back to back with a ball between them and whip kick to push each other away. Only the legs can win.'],
 [['Front crawl'],'SNEAKY SHARKS','Swimmers are quiet sharks. The elbow comes up like a fin, freezes, and the hand slides in without a splash so the fish never hear.'],
 [['Front crawl'],'POST THE MAIL','Swimmers post letters: the hand slides in past a flutter board held out front, like a mail slot. Hit the board and the door goes bang.'],
 [['Front crawl'],'TALK TO THE FISH','Talk to the fish with face in bubbles, then roll and lay one ear in the water to listen while breathing in.'],
 [['Back crawl'],'HOLD THE LINE','Swimmers pick a line on the ceiling as their road and never look away. One hand reaches first for the wall.'],
 [['Breaststroke'],'ICE CREAM ARMS','Ice cream arms: hands go forward, take two scoops, bring them together under the chin and shoot forward for seconds.'],
 [['Breaststroke'],'THREE TO ONE','Three pulls to one kick, then three kicks to one pull. The half that is resting must hold a perfect line.'],
 [['Somersaults','Handstands'],'WASHING MACHINE','Everyone is laundry in the machine. The instructor calls wash, rinse and spin, and swimmers tuck and turn over a noodle, then without it.'],
 [['Underwater swim','Front crawl'],'HIT THE DECK','The class is a ship’s engine. When the captain yells "hit the deck", everybody swims underwater for a few seconds, then finds a calm breathing rhythm again.'],
 [['Scissor kick','Whip kick'],'SPECIAL DELIVERY','Swimmers deliver a package held dry above the water on their side. One good kick, then a long glide, and the count of kicks should go down each trip.'],
 [['Dives','Stride entry','Compact jump'],'THE JUDGES','Judges hold up fingers for control, not splash. Each entry has one job, such as going far, not deep, or keeping the hair dry.']]
// Proven for each skill: an easier way, a harder way, and a tip an instructor would not guess.
const WAYS={
 'Bubbles and going under':['Start with just the lips, then the chin, then the whole face, holding the wall.','Hum a tune underwater so the air comes out the whole time, and let a partner guess the song.','If a swimmer rubs their face every time, give the hands a job, such as holding a toy or a friend’s hands.'],
 Floats:['Put a noodle under the arms, or wear a lifejacket, until the body goes soft.','Change shape slowly in the middle of the float without the hips sinking.','A stiff swimmer sinks. Ask for a sleepy jellyfish, not a statue.'],
 Glides:['Hold a flutter board out front at the small curved end, arms long.','Squeeze a small flat toy between the hands and keep it there for the whole glide.','Have them go under before they push. A push from the top turns into a belly flop.'],
 'Rolling over':['Roll in a lifejacket, or with an instructor’s hand ready beside the shoulder.','Roll with the arms long past the ears and keep the legs quiet.','The head starts the roll. If they get stuck halfway, ask them to look at the wall, then the ceiling.'],
 'Flutter kick':['Hold the wall or lie on a noodle so the arms can rest.','Carry a small toy on the flutter board and keep it dry.','Big splashes usually mean bent knees. Ask for a small, bubbly kick with floppy feet.'],
 'Jump entries':['Start sitting on the edge and slide in, with the instructor’s hands out front to reach for.','Jump in, turn into a float before swimming back.','Give them something out front to reach for. It stops them from turning back to grab the wall.'],
 'Side glide':['Lay a noodle under the bottom arm.','Balance a small floating toy on the top hand and keep it above the water.','The ear rests on the arm like a pillow. If the head lifts, the hips sink.'],
 'Picking up from the bottom':['Put the rings on a step or in shallower water, close to the wall, and use the wall to push down.','Set each ring standing up, and pick it up on the way past without stopping the glide.','Let some air out on the way down. Swimmers with a big breath in float back up before they get there.'],
 'Sideways entry':['Sit on the edge first, with an instructor close by, and roll in from there.','Roll in, come up, and turn into a float straight away.','Practise the arms on deck first. The hands cover the head before anything else moves.'],
 'Treading water':['Tuck a noodle under the arms and work on the legs only.','Lift one hand out of the water and wave while the legs keep going.','Narrow knees are the usual trouble. Ask them to sit wide, like they are on an invisible pony.'],
 'Front crawl':['Hold a flutter board out front and swim with one arm at a time.','Leave one hand waiting out front until the other hand comes back to meet it.','Look for one goggle in the water when they breathe. Two goggles out means the head is lifting.'],
 'Back crawl':['Use one arm at a time, with a flutter board hugged to the stomach.','Balance a cup or small toy on the forehead for the whole swim.','Give them a line on the ceiling to follow. It keeps them straight and out of other swimmers’ way.'],
 'Whip kick':['Sit back on a noodle like a swing so they can watch their own feet.','Kick with the hands resting out of the water, so only the legs do the work.','Turn the toes out like a penguin on deck first. The feet learn it faster when they can see it.'],
 'Forward roll entry':['Start low, crouched at the edge, with an instructor in the water.','Roll in, then come up into a float.','Chin to chest and a look back through the legs starts the roll, and it carries them away from the wall.'],
 Handstands:['Hold the instructor’s hand, or start with hands on a step.','Hold the handstand, then come down slowly into a float.','Blow a little air out of the nose so the water stays out.'],
 Somersaults:['Tuck over a noodle at the surface and roll around it.','Finish in a streamline and push straight into a glide.','Chin stays tucked the whole way. If they open up early, they end up on their back.'],
 Dives:['Start sitting or kneeling at the edge, in deep water only.','Glide in a streamline after the dive until the body slows down.','Arms squeeze the ears before they lean. The hands lead and the head follows.'],
 Breaststroke:['Use a pull buoy and work on the arms only.','Take two kicks for every pull and hold the stretch.','Most trouble is a pull that is too big. If they can see their hands the whole time, it is the right size.'],
 'Underwater swim':['Swim just under the surface, beside the wall.','Swim through a hoop held underwater on the way.','A hard push off the wall does most of the work, so start under the water, not on top.'],
 Eggbeater:['Tuck a noodle under the arms, or hold the wall with one hand, and work on one leg at a time.','Lift both hands out of the water so the legs do all the work.','If someone keeps sinking, check which way the feet circle, and that the feet are flexed.'],
 'Head-up front crawl':['Wear fins, or do it for just a few strokes at a time.','Keep the eyes on a target that the instructor moves.','The kick has to work harder when the head is up, so warm up the kick first.'],
 'Scissor kick':['Hold a noodle in the bottom hand for balance.','Carry something dry above the water with the top hand.','The glide is the rest. Ask for one good kick and a long wait.'],
 'Stride entry':['Practise the big step and the arm clap on deck first.','Keep the eyes on a target, and keep the hair dry.','The arms press down as the legs snap together. That is what stops them sinking.'],
 'Compact jump':['Practise the crossed legs and tight arms on deck first.','Hold the shape until the body stops going down, then come up beside the wall.','Protect the airway before the feet leave the edge.']}
// Mechanics that work with any skill.
const ANY=[
 ['THE SECRET WORD','The instructor tells a ridiculous story. Every time one secret word is said, everyone does the skill at once. The word sneaks up on them.'],
 ['PAPARAZZI','Paparazzi: swimmers do the skill to the best freeze pose they can hold, and the instructor is a gushing photographer who only snaps great technique.'],
 ['THE BOSS SAYS','The instructor is a boss who keeps changing the order. Each new order is a different way to do the same skill, sillier every time, and the class has to keep up.'],
 ['BROKEN MACHINE','A pretend machine is broken. Everyone doing the skill together powers it, and it sputters, hums or roars depending on how smooth they are.'],
 ['WRONG ON PURPOSE','Wrong on purpose: the instructor does the skill hilariously badly, swimmers call out the mistake, then show how it is really done.'],
 ['ROLL THE DICE','A dice roll or a number of fingers says how many, and a second one says which character does it. Everyone goes at once.']]
const gearIn=t=>GEAR.filter(g=>g.re.test(t))
// Two or three games that share the skill, turned a little each time so ideas do not repeat.
function like(names,turn,skip){const n=g=>g[0].filter(x=>names.includes(x)).length,at=g=>names.indexOf(g[0].find(x=>names.includes(x))),hit=G.filter(n).sort((a,b)=>n(b)-n(a)||at(a)-at(b)).map(g=>({name:g[1],text:g[2]})).filter(x=>!(skip||[]).includes(x.text)),t=turn||0
 const spin=l=>l.length?[...l.slice(t%l.length),...l.slice(0,t%l.length)]:l
 return [...spin(hit),...(skip?spin(ANY.map(g=>({name:g[0],text:g[1]}))):[])].slice(0,skip?3:2)}
function facts(text,have){const said=gearIn(text),rest=GEAR.filter(g=>have&&have.length?have.includes(g.name):g.common),all=[...new Set([...said,...rest])];return Object.fromEntries(all.map(g=>[g.name,g.does]))}
return {WAYS,GEAR,DEPTH,depthSaid,gearIn,like,facts}
})()
