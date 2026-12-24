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
 [['Picking up from the bottom','Underwater swim'],'Rings lie in a line on the bottom, one for each swimmer. Everyone leaves the wall together: go under first, arms by the ears, glide, grab only one ring, swim back and hold it up.'],
 [['Picking up from the bottom','Glides'],'Rings stand along the bottom past a hoop the instructor holds underwater. Swimmers blast through in a tight streamline and collect with their hands still locked together, like they are too fast to break shape.'],
 [['Picking up from the bottom','Bubbles and going under'],'A pretend soup or cake has sinking toys as ingredients. Swimmers go under to stir, find the secret ingredient, and bring it up to show the cook.'],
 [['Picking up from the bottom','Bubbles and going under'],'The instructor tosses in a sinking toy and says "I spy something red". Everyone looks under with eyes open, stays flat and calm, and comes up to name it.'],
 [['Glides'],'Each swimmer pushes off once, no kicking, and lets a ring drop where the glide ends. Next time they try to glide past their own ring.'],
 [['Glides'],'Swimmers pick a goofy pose and push off in it, then push off in a real streamline. The silly shapes stop dead and the streamline flies, so they feel the difference.'],
 [['Glides'],'Swimmers are torpedoes. The instructor holds a flutter board underwater as the target, a little farther each time, and torpedoes glide to touch it with stacked hands.'],
 [['Glides','Flutter kick'],'A small squad pushes off side by side as a stunt plane team, and kicks to hold the formation all the way to the marker.'],
 [['Glides','Flutter kick'],'Partners leapfrog. One pushes off, glides and kicks, and the other starts from the wall and tries to pass where they stopped, until the pair has crossed the pool.'],
 [['Side glide','Front crawl'],'Swimmers glide on their side with a small floating toy riding on the back of the top hand like a periscope. The hand must stay up or the toy sails away.'],
 [['Flutter kick'],'Everyone is a motorboat holding the wall with long arms. The instructor calls go slow, go fast, step on the gas, and the kicks and bubbles change.'],
 [['Flutter kick'],'Floating toys drift all over, and everybody kicks out on a noodle at once to rescue them one at a time into a bucket at the wall.'],
 [['Flutter kick'],'Each flutter board is a boat with a toy riding on it. Swimmers kick across with smooth kicks. Big wild splashes tip the cargo.'],
 [['Flutter kick'],'Swimmers try tight stretched feet, then flexed feet, then loose floppy feet over the same short distance, and vote on which one worked.'],
 [['Flutter kick'],'Swimmers drive along the black line with their face in. Eyes are the headlights: when they look up, the hips sink and the car stalls.'],
 [['Bubbles and going under'],'A bubble bakery: half the class goes under to blow long, slow bubble cookies, and the other half pops them on top. Then they trade.'],
 [['Bubbles and going under'],'The instructor tells a silly story, and every time the hero’s name is said, everyone goes under. The name comes when they least expect it.'],
 [['Bubbles and going under'],'Partners at the wall bob together, throw rock, paper or scissors underwater, and come up to see who won.'],
 [['Bubbles and going under'],'Everyone makes an animal sound above the water, then the same sound underwater. If there is a sound, air is going out.'],
 [['Bubbles and going under'],'Two partners bob like a teeter-totter: one goes down blowing out as the other comes up breathing in, and nobody holds a breath at the top.'],
 [['Floats'],'The instructor tells a beach story. When a jellyfish, turtle or starfish turns up, everyone becomes that float, then stands or comes back to the wall for the next part.'],
 [['Floats'],'Swimmers pick a silly topic. The instructor makes up a story about it, and everyone floats in the shape of each thing named, using a noodle if they like.'],
 [['Floats'],'Neptune moves around with a noodle and calls a name. That swimmer turns into a starfish on the back at once, until Neptune wakes them to swim again.'],
 [['Floats','Back crawl'],'A cup or small toy sits on the forehead while swimmers float, kick or roll their shoulders. If the head wobbles, the drink spills.'],
 [['Rolling over','Floats'],'Swimmers sing a song without stopping while they log roll. The class guesses the tune from the half they can hear.'],
 [['Rolling over','Floats'],'Otters float on their backs. When the instructor says "breakfast is served", they roll over to look, then roll back to eat.'],
 [['Jump entries','Sideways entry'],'The instructor’s hands or a noodle wait out front. Swimmers jump out and reach forward to smack them, so nobody turns back to the wall.'],
 [['Sideways entry','Forward roll entry'],'Pirates walk to the edge, cover their head with both hands and roll off the plank. Each good roll earns a pretend gold coin.'],
 [['Treading water','Eggbeater'],'Everyone treads in a circle and adds one line to a ridiculous story, passing it on in the middle of a sentence. If they can talk, they are treading calmly.'],
 [['Treading water','Eggbeater'],'Fake news: each swimmer treads and gives a real pool rule with a silly made up reason. The class votes for the silliest.'],
 [['Treading water','Eggbeater'],'Everyone treads with a sticker on the nose. At the end the class checks whose sticker is still sticky, because the face stayed dry.'],
 [['Eggbeater','Whip kick','Treading water'],'Hands come up out of the water to carry, wave, clap or hold a tray, so the legs have to do all the work.'],
 [['Eggbeater','Head-up front crawl'],'A fussy boss keeps changing the order while swimmers hold something steady above the water. The legs stay smooth no matter what the boss says.'],
 [['Whip kick'],'Hanging upright with a noodle under the arms, swimmers whip kick to pop up as high as they can, like a rocket on the launch pad, then lie forward and kick away.'],
 [['Whip kick'],'Swimmers sit back on a noodle like a swing so they can watch their own feet circle. The feet are penguins: toes turned out, always wider than the knees.'],
 [['Whip kick'],'Partners float back to back with a ball between them and whip kick to push each other away. Only the legs can win.'],
 [['Front crawl'],'Swimmers are quiet sharks. The elbow comes up like a fin, freezes, and the hand slides in without a splash so the fish never hear.'],
 [['Front crawl'],'Swimmers post letters: the hand slides in past a flutter board held out front, like a mail slot. Hit the board and the door goes bang.'],
 [['Front crawl'],'Talk to the fish with face in bubbles, then roll and lay one ear in the water to listen while breathing in.'],
 [['Back crawl'],'Swimmers pick a line on the ceiling as their road and never look away. One hand reaches first for the wall.'],
 [['Breaststroke'],'Ice cream arms: hands go forward, take two scoops, bring them together under the chin and shoot forward for seconds.'],
 [['Breaststroke'],'Three pulls to one kick, then three kicks to one pull. The half that is resting must hold a perfect line.'],
 [['Somersaults','Handstands'],'Everyone is laundry in the machine. The instructor calls wash, rinse and spin, and swimmers tuck and turn over a noodle, then without it.'],
 [['Underwater swim','Front crawl'],'The class is a ship’s engine. When the captain yells "hit the deck", everybody swims underwater for a few seconds, then finds a calm breathing rhythm again.'],
 [['Scissor kick','Whip kick'],'Swimmers deliver a package held dry above the water on their side. One good kick, then a long glide, and the count of kicks should go down each trip.'],
 [['Dives','Stride entry','Compact jump'],'Judges hold up fingers for control, not splash. Each entry has one job, such as staying shallow or keeping the hair dry.']]
// Mechanics that work with any skill.
const ANY=[
 'The instructor tells a ridiculous story. Every time one secret word is said, everyone does the skill at once. The word sneaks up on them.',
 'Paparazzi: swimmers do the skill to the best freeze pose they can hold, and the instructor is a gushing photographer who only snaps great technique.',
 'The instructor is a boss who keeps changing the order. Each new order is a different way to do the same skill, sillier every time, and the class has to keep up.',
 'A pretend machine is broken. Everyone doing the skill together powers it, and it sputters, hums or roars depending on how smooth they are.',
 'Wrong on purpose: the instructor does the skill hilariously badly, swimmers call out the mistake, then show how it is really done.',
 'A dice roll or a number of fingers says how many, and a second one says which character does it. Everyone goes at once.']
const gearIn=t=>GEAR.filter(g=>g.re.test(t))
// Two or three games that share the skill, turned a little each time so ideas do not repeat.
function like(names,turn,skip){const n=g=>g[0].filter(x=>names.includes(x)).length,at=g=>names.indexOf(g[0].find(x=>names.includes(x))),hit=G.filter(n).sort((a,b)=>n(b)-n(a)||at(a)-at(b)).map(g=>g[1]).filter(x=>!(skip||[]).includes(x)),t=turn||0
 const spin=l=>l.length?[...l.slice(t%l.length),...l.slice(0,t%l.length)]:l
 return [...spin(hit),...(skip?spin(ANY):[])].slice(0,skip?3:2)}
function facts(text,have){const said=gearIn(text),rest=GEAR.filter(g=>have&&have.length?have.includes(g.name):g.common),all=[...new Set([...said,...rest])];return Object.fromEntries(all.map(g=>[g.name,g.does]))}
return {GEAR,DEPTH,depthSaid,gearIn,like,facts}
})()
