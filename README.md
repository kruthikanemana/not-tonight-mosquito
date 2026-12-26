# Not tonight, mosquito

Play it: https://not-tonight-mosquito.vercel.app

A 3D browser game in one HTML file. A girl is gaming at night, a mosquito will not leave her alone, and you hunt them through her hall, kitchen and bedroom over ten levels.

## How a night works

- The race has three nights. **Friday** is five ordinary mosquitoes. **Saturday** adds small quick ones, and they change rooms. **Sunday** has a power cut halfway through, then the queen: three hits, and she leaves the room after each.
- **The quiet moment** (levels 2, 5 and 8, and the race): after three kills it goes silent and she chooses. *Back to my game*: drive on the TV (A and D, the mouse, or hold a side) while a mosquito lands in front of the picture. Swat it three times with Space, the button, or a tap on it. *Go to sleep*: her bedroom, lights out, eyes closed, then a bite on the neck. Slap the ear it is at (A or D, or tap the side) three times. Then the rest come back and the hunt goes on.
- **Ten levels**, and each adds one new thing. Clear one to open the next.

| Level | Name | What is new |
|---|---|---|
| 1 | First bite | Three mosquitoes, one room |
| 2 | Midnight snack | The kitchen, and the choice after three kills |
| 3 | Full house | All three rooms. Earns **Trainee** |
| 4 | Small and fast | Tiny ones that dart about |
| 5 | Low battery | The bat holds only two hits |
| 6 | Thick skin | Grey ones take two hits |
| 7 | Power cut | The lights fail. Earns **Certified** |
| 8 | The queen | Three hits, and she bites twice as hard |
| 9 | The swarm | Ten at once, with only three moons |
| 10 | Lights out | The exam: ten in the dark, 60 seconds, no bites. Earns **Master** |

- **Certificates**: each rank gives one, with a photo, the player's name, their numbers and a funny title. It can be saved as a picture, or shared where the browser allows it.
- **Race a friend**: three nights in one run, against the clock. Each bite adds 5 seconds, and a lost night is replayed while the clock keeps its time. At the end the player gets a dare link. A friend who opens it races that recorded run, kill by kill, and the faster one wins. Nothing is stored on a server: the run is inside the link, so someone determined could fake one.
- **Endless night** opens at level 7 (Certified). A new wave comes every 20 seconds, each nastier than the last: small fast ones, thick-skinned ones, a power cut and the queen take turns. It ends when her moons run out, and the score is how long she lasted. Eight or more at once is too loud, and costs a moon every six seconds. The result makes a dare link, and a friend can take it whatever level they are on, with the same weapon.
- **Killer for hire** opens after level 1 and never runs out. Clients offer three jobs at a time (easy, normal, hard), each in one of eight places, dealt like cards so every one comes up before any repeats: a night train that lurches, a wedding tent with a cake to mind, Grandma's house where the third crash wakes her and halves the pay, a campsite where the fire dies unless she fetches logs, a space station where the gravity switches off, a museum with lasers across the doors (each alarm costs money and wakes everybody), a haunted castle where the ghost blows out the candles, and an old cinema where the audience throws popcorn if she stands in front of the film. Each job adds a rule, such as break nothing, bare hands only, lights out, a waxed floor or the queen, and jobs get harder and pay more as she finishes them. Broken things come off the pay. The money buys gear that works on jobs only, and hats that do nothing at all. A lost job pays nothing and can be tried again.
- **Things break.** Fourteen things around the house (Grandma's photo, a clock, a vase) fall and shatter when a swing catches them, or when she runs into the furniture or jumps on it. The end of the night shows the bill, and how much dignity is left. It costs nothing in the game.
- **Mosquitoes have names.** Whoever lands the last bite of a lost night comes back next time in a red headband, until she gets it.
- **The last bite is replayed** in slow motion. Tap or press Space to skip. It is left out when the device asks for reduced motion.
- **The slipper and the bug spray** lie on the floor, in a glow. Walk over one to take it, one at a time, then press R or tap the yellow button. The slipper (from level 2) hits one mosquito across the room and has to be fetched. The spray (from level 4) gets everything right in front of her, once, but then she coughs for 2 seconds and cannot swing. Endless night brings a new can every third wave. Races, level 1 and the exam have neither. Endless dares made before they existed are played without them, and best times are kept apart.
- **Pause** with the button, Esc or P. From there: keep playing, restart, sound, or quit to the menu. Leaving Endless night early still counts the time. It pauses by itself when you switch tab or app.
- **The arrow** points to the nearest mosquito, or to the door of its room.
- **Sleep** (moons): each bite costs one, the queen's costs two. At zero, they win.
- **The dive**: a circling mosquito dodges well. When its ring turns red and starts closing it is about to bite. Hit it then for a perfect, which counts double in a chain.
- **Charge**: every bat swing uses one bar, a zap gives one back. Swinging an empty bat stops it recharging. Bare hands never run out but reach less.
- **Chain**: hit another within twelve seconds. A chain of three gives back one moon. A swing at nothing ends it.
- **Stars**: clear it, take one bite or fewer, beat the time. Progress is saved in the browser.

## Play

Open `index.html` in a browser (it needs internet once, to load Three.js and two fonts). To host it for free: repository **Settings > Pages > Deploy from a branch > main > / (root)**.

| | Keyboard | Touch |
|---|---|---|
| Walk, run | W A S D, hold Shift | Left pad, push far to run |
| Aim | She aims by herself. Arrow keys to override | Right pad to override |
| Clap or smack | Space | Middle button |
| Swing left, right | Q, E | Side buttons |
| Climb, get down | F | Climb button |
| Look around | Drag | Drag |

## Build

Edit the files in `src/`, then run:

    node build.mjs

That joins them into `index.html`. There is nothing to install. Commit both `src/` and `index.html`.

The files share one scope and are joined in filename order, so a `const` must be defined in an earlier file than the code that runs it at load time.

| File | What lives there |
|---|---|
| `page.html` | Markup, styles, buttons |
| `00-boot.js` | Loads Three.js, renderer, small maths helpers |
| `01-geometry.js` | Shape builders and `sculpt()`, which turns a distance field into a smooth mesh |
| `02-materials.js` | Materials, and `merged()`, which joins meshes to save draw calls |
| `03-house.js` | Rooms, furniture, lights, `solid()` (blocks walking) and `climb()` (can be stood on) |
| `04-skeleton.js` | Bones and automatic skin weights |
| `05-girl.js` | Body, face, hair, clothes, controller, mosquito model |
| `06-posing.js` | Inverse kinematics, breathing, head and eyes, braid physics |
| `07-tv.js` | The driving game on her TV |
| `08-sound.js` | All sound, made in code |
| `09-camera-clock.js` | Story camera, tweens, main loop |
| `10-story.js` | The opening scene and the weapon choice |
| `11f-pause.js` | The pause menu, and leaving a run |
| `11e-gear.js` | The slipper and the bug spray |
| `11d-funny.js` | Breakable things and the bill, names and grudges, the replay |
| `11c-endless.js` | Endless night: waves, noise, score, dare link and its panels |
| `10b-nights.js` | The ten levels and the race nights, mosquito kinds, sleep, charge, chains, power cut, saving, win and lose |
| `10c-acts.js` | The quiet moment: the choice, the TV race, the bedtime scene |
| `10d-licence.js` | Levels, funny titles, the certificate and its photo |
| `11g-places.js` | Places for jobs: the builders, the swap from her house, and the train, wedding, Grandma's house and campsite |
| `11g2-more-places.js` | The space station, museum, castle and cinema, and `shell()`, which makes a three-room building |
| `11h-jobs.js` | Killer for hire: job offers, rules, pay, the shop and the hats |
| `11-hunt.js` | Player movement, swinging, mosquito behaviour, scoring, touch controls |
| `11b-duel.js` | Racing a friend: the dare link, the live comparison, the result |
| `12-rig-view.js` | The skeleton viewer, and start up |

## Good first changes

- Difficulty: `NIGHTS` at the top of `10b-nights.js` for each night, `TUNE` at the top of `11-hunt.js` for each weapon.
- The two scenes: `ACTS` at the top of `10c-acts.js`. When they start: `QUIET` in `10b-nights.js`.
- Levels: `NIGHTS` in `10b-nights.js`, first ten entries. The last three are the race. `RANKS` there and `EARN` in `10d-licence.js` say which level earns what. Titles: `titles()` in `10d-licence.js`.
- Racing: `BITE` (seconds per bite) in `11b-duel.js`. If the number of mosquitoes changes, `KILLS` must change with it, and old dare links stop working.
- More mosquitoes: `bugs` in `NIGHTS` (seven at most, the eighth is the queen). New hiding places: `SPOTS` in `11-hunt.js`.
- A new place for jobs: copy one entry in `11g2-more-places.js`. It needs three zones that all connect, fifteen or more `spot()`s, and it joins the offers by itself. A new client rule: add a line to `RULES` in `11h-jobs.js`. New gear or hats: `SHOP` and `HATS`.
- New furniture: add shapes in `03-house.js`, then a `solid()` so she cannot walk through it. If it is taller than her shoulders, add it to `tall` too, so the camera stops at it.

## Keeping it fast

- Static things made with `add()` in `03-house.js` are merged into a few meshes. Moving things must be listed in the `bakeRoom([...])` call.
- Only one light casts a shadow during the hunt.
- Picture quality drops by itself if frames take longer than about 29 ms.
