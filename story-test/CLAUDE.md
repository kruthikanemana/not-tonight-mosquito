# Working on this game

Read README.md first: it lists the controls and what each file in `src/` does.

- Edit `src/`, never `index.html`. Run `node build.mjs` after every change, then reload `index.html`.
- All `src/*.js` files are joined into one module and share one scope. Order matters at load time.
- Units are metres and seconds. She faces +z (the TV). Her right hand side is -x.
- `window.__g` exposes the game for testing in the browser console, for example `__g.quick('bat')` jumps straight to a hunt, and `__g.setNight(7)` before it picks level 8. `__g.interlude()` jumps to the choice (only during a hunt), and `__g.skipQuiet=true` turns it off. `__g.tick(dt)` steps the game, but story timers and the queen's entrance are promises, so await between ticks.
- Keep it fast: merge static objects through `bakeRoom`, keep one shadow light during the hunt, no per frame geometry rebuilding.
- No copyrighted characters, logos or game footage. The shirt and the TV game are original art.

## Known gaps

- Not yet played end to end on a phone.
- Difficulty was tuned with a scripted player, not with people. Real players may be bitten more. See `NIGHTS` in `src/10b-nights.js`.
- During the two scenes `hunt.on` is false and `act.step(dt)` runs last in `tick`, so it has the final say on lights and camera. `endAct()` must put back anything a scene changes.
- A race (`duel.on`) runs nights 10 to 12 with the bat. `duelKill()` must be called for every kill, including the two scenes, because the link needs exactly `KILLS` marks. Text from a link is untrusted: use `textContent` only.
- Hosting is Vercel (https://not-tonight-mosquito.vercel.app), static, no build step there. Run `node build.mjs`, then `npx vercel deploy --prod`. `.vercelignore` keeps the source and notes out.
- `night` is an index into `NIGHTS`: 0 to 9 are the levels (9 is the exam), 10 to 12 the race nights. Use `ladder()`, `LAST` and `RACE`, never bare numbers. Ranks come from `level()` in `10d-licence.js`, worked out from the save, never stored as the truth (`save.level` only remembers which certificate was collected). Saves from the three-night version are converted by `old()`.
- Endless night is `NIGHTS[ENDLESS]` (after the race nights, added in `11c-endless.js`). `waveRules(n)` overwrites its numbers each wave. Waves run on the clock, never on kills, so stalling does not pay. It shares the `#duel` panel with the race: `vigil.panel` says which one is showing. A script that only runs laps must lose in about 75 seconds; if it lasts longer, check `CROWD` and `NOISE`.
- `halt` (declared in `09`, driven by `11f-pause.js`) stops the ticks while the pause menu is open. Anything timed must run on `wait`/`tween`/`dt`, not `setTimeout`, or it will run on through a pause. A new full-screen panel has to be added to the list in `playing()`.
- Slipper and spray live in `11e-gear.js` (numbers in `GEAR`). `gear.on` is false in races, level 1 and the exam. An Endless dare link ends in `b`/`h` without gear and `B`/`H` with it: keep reading both. Best Endless times are `save.last` without gear and `save.lastG` with it.
- Breakables are `prop(...)` calls in `11d-funny.js`, hung about 25 cm from the resting places in `SPOTS`. They, the names and the grudge must never change difficulty: a race and a dare have to stay fair. Names go on the bug (`b.name`), and `hunt.who` carries them through the quiet moment.
- Jobs are `NIGHTS[JOB]`, rewritten by `jobNight(j)` for each job; `jobs()` says one is running. `setPlace(id)` swaps the contents of `solids`, `climbs`, `tall`, `SPOTS`, `props`, `ROOMS`, `PASS` and `camWalls` in place, so never keep a copy of them. `reset()` picks the right place, so anything that leaves a job must change `night` first. Inside `build()`, `add()` puts things in the place's own group (`world`). Moving things go in `D.keep` or in a group. Anything new in her house must be added before `homeG` is made at the end of `03`, or it will show up in every place.
- A place can set `glide`, `pull`, `trim`, `skip` (client rules it cannot have) and use `fine(text, each)` for money off the pay (four times at most). `placeDeal()` in `11h` decides which places are offered. Keep room names short: all three must fit beside the Pause button on a phone. Do not leave a gap of about 40 cm between a solid and a wall: she gets wedged in it.
- `perk(k)` is true on jobs only: bought gear must never touch levels, races or Endless night. Offers are made from `save.work.n` and `save.work.salt`, so a reload shows the same three. In `openAir` places there are no inner walls, so use `sameRoom(b)`, not `b.room===roomAt(...)`.
- Flat round things made with `grid` need `flip` = true to face up, or they are invisible from above.
- `licence()` runs while the page loads, so nothing it calls may use a `const` from a file after `10d`.
- A player with good aim never gets bitten, so test difficulty with a slow, clumsy one too.
- Mashing the clap with bare hands still clears a night, though more slowly than aiming.

- `inApp` (10d) is true in the browser inside another app (Twitter, Instagram): no Save button there, the press-and-hold hint shows instead.

## Version 2: the story (this folder)
Live at https://not-tonight-mosquito-2.vercel.app (Vercel project `not-tonight-mosquito-2`). The first game stays in the folder above, at its own address. This folder is in the parent's `.vercelignore`.
To publish: `node build.mjs`, copy `index.html` and `../share.jpg` to a separate folder named `not-tonight-mosquito-2`, change `not-tonight-mosquito.vercel.app` to `not-tonight-mosquito-2.vercel.app` in that copy, then run `npx vercel deploy --prod --yes` from that folder. Never deploy from here directly.
- `src/11i-chapters.js` holds the chapters. `chap.on` is true during the story; other files check it to switch off normal hunting rules.
- Read `.claude/skills/mosquito-world/SKILL.md` before changing the story or controls, test with `.claude/skills/human-tester/SKILL.md`, and add every change to `CHANGELOG.md`.
- Chapter 1 (`src/11j-chapter1.js`) is the pattern for controls: arrows, W A S D or a thumb walk any way, Space, click or one button swings. `chap.roam` is true while she walks freely and turns the normal hunt code back on (`strike`, `autoAim`, camera). `roamStart` lists the four mosquitoes, `roamKill` moves on, `way1` finds the way round furniture, `roamCam` is the front view for the one on her arm. Numbers: `ROAM`.
- Chapters 2, 4, 5 and 6 share `src/11k-tools.js`: `freeOn({step,press,light})` starts a free walk, `guide1` draws the ring and arrow, `holdHere` is hold-the-button-for-some-seconds, `F.cam` is a close view, `cliff(n)` ends a chapter and starts the next. `lv(easy,medium,hard)` picks a number. `freeOff()` and `chExtra()` must put everything back: `chClear` calls both.
- Chapter 3 is the only one with the older rule: hold = fly and be loud, let go = quiet.
- The end of ch 1 on the sofa: `tvAct`, two swats, the second one fakes first, three crashes cost 20 minutes of sleep. A new `shot()` stops the camera move before it. Keep it short: the user found the way to chapter 2 too slow. Story scenes sit between `chCut(true)` and `chCut(false)`, so W or Skip runs them fast. Ch 2: `darkBug`, `darkHit`, `chStep` (she walks freely; `D.gate` = kills needed before the next step), bare hands then bat, three hearts, `quick` (high buzz) and `tiger` (low buzz, two hits). Ch 3: `flyStep`, `thrown`. On the way home: three hearts (`grazed`), at least 1.15 s of warning, and she goes on from where she fell. Test it with human reaction times (0.45 s, sometimes no dodge), not a perfect player: the first version was impossible for a person. The swarm: `swarmOn`, `swarmWrite`, `swarmBurst`. Grade: `chEnd`.
- Numbers to tune: `DARK` (ch 2) and `FLY` (ch 3).
- `src/08b-real.js` is how mosquitoes look and move everywhere: `wingsDo`, `jink`, `faceFly`, `sitFx`, `fill` (belly), `airPush`, `dieFx`, `fallStep`, `scratch`. Its header lists the sources and says which number is a guess.
- Ch 4 `11l` (`TRAP`, `JOBS4`, clouds are `F.g`, each mosquito follows its cloud through `b.c`). Ch 5 `11m` (`PATH5`, `STOP5`, `SUS`). Ch 6 `11n` (`BOSS`, then `morning()`, the video call on the TV is `callTV`, answers are `ask2`). Planned next: ch 7, Floor 47.
