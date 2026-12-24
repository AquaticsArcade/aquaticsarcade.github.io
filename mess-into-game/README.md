# Turn My Mess Into a Swim Game

A swim instructor talks out a messy game idea, and the page turns it into one ready-to-teach card.

- `index.html` is the page, `app.js` runs it, `writer.js` talks to the private helper and checks what comes back.
- `levels.js` is the level and age chart: which level first teaches each skill, what to look for and how to write for each age.
- `pool.js` is what each piece of equipment really does, deep and shallow water, and how good games for each skill work.
- `fun.js` is the rules of fun: what makes a pool game fun, pretend worlds, and little games built from those rules and shuffled so they do not repeat.
- Nobody has to pick a level, an age, a depth or equipment. The rules work those out from what was said.
- `ideas.js`, `tune.js` and `nunito.woff` are built from the sandwich page. The bubbles, the octopus and Stroke Beat load from `../sandwich/`.
- The page holds no keys.
- For each release, raise the number in `version.txt`, `VERSION` in `app.js` and the `?v=` marks in `index.html`.


This is Version 1 of two that are being compared. It keeps the cards of update 76. `guard.js` adds the later safety rules without changing how the cards read. The other one is in `../mess-into-game-2/`.
