---
name: mosquito-world
description: The world, story, characters, controls and design rules of the game "Not tonight, mosquito". Read before writing or changing any chapter, scene, line of dialogue, mosquito behaviour, control or level.
---

# The world of "Not tonight, mosquito"

## In one line
She has the biggest interview of her life at 9:00 am, and the mosquitoes have a plan for 3:00 am.

## Who is in it
- **The girl.** Funny, tired, stubborn. Talks to herself in short dry lines ("Okay. That is it."). Never helpless, never cruel. Orange shirt, plaid pyjama trousers, long braid. She loves her racing game and is losing sleep by the minute.
- **The mosquitoes.** Each has an ordinary human name (Kevin, Doris, Sunita). They are not evil, they are organised. Workers have numbers in their own world: Number 47 is the one we play in chapter 3.
- **The Queen.** Lives in the pot plant in the hall. Dry, bossy, disappointed in everyone.

## The place
One flat at night: a hall with sofa, TV, desk, window and plant; a kitchen; a bedroom. Warm lamp, blue night outside. Everything on a shelf can break, and she has a line for each thing.

## What time it is (keep this true)
| Time | Chapter | What happens |
|---|---|---|
| 1:30 | 1 Just one mosquito | The ear, the bat, four mosquitoes, back to the sofa, one before her eyes. Then: "That is not one mosquito." |
| 1:45 | 2 Lights out | Power cut. She hunts by sound. The swarm writes 3:00 in the air. |
| 2:20 | 3 The other side | You are Number 47. Three drops for the Queen. "At three, we ALL go." |
| 2:40 | 4 The trap | Window open, other lights out, fan in hand. At 3:00 they write HI, and she blows them out. One flies deeper into the flat. |
| 3:40 | 5 The detective | She follows the full one. Still, old, dark water: the saucer under her own plant. "I have been FEEDING them." The Queen rises: "You are late with the water." |
| 5:00 | 6 The Queen | Three rounds, a slap on her own nose. 9:00: the interview by video with Mr. Bose of the Quiet Nights Hotel. |
| Monday 9:00 | 7 Floor 47 (planned) | Four hundred beds, no guest has slept since Friday. "It started on Floor 47." She brings her bat. |

**Every chapter ends on a cliffhanger**: a picture, one line and one open question (`CLIFF`).

**Clues already planted:** the mosquito that hides in the plant, and "Why is there old water in that pot?" (chapter 1). Chapter 5 pays this off. Still open: why Floor 47, and Number 47.

## Every mosquito must behave like a real one
This is how the game stays fresh. A new mosquito needs a new habit, and the habit must be true.
| Habit | Used in | What the player does |
|---|---|---|
| It circles your face, then dives | ch 1, first | Wait, then swing |
| It rests on a wall and feels the wind of a fast approach | ch 1, second | Walk up, do not run |
| It hides in dark, damp places | ch 1, third | Hit the plant to flush it out |
| It smells your breath and comes when you are still | ch 1, fourth | Stand still. Let it land on your arm |
| It goes silent when it lands | ch 1 sofa, ch 2 | Listen for the silence |
| It comes to breath and warmth | ch 2 | Choose between seeing and being seen |
| It cannot fly well in wind | ch 4, ch 6 guards | Stand behind the cloud and blow it to the window |
| After a meal it is heavy and flies home | ch 5 | Follow it, freeze when it turns |
| It lays eggs in still, old water in the dark | ch 5, ch 6 | Work out where that is. Pour it away |
| Used up. Free for later: they hate smoke and strong smells, they like dark clothes and feet, only females bite | | |

## How a real one looks and moves (code: `08b-real.js`, use its functions, do not write new flight)
- In the air the wings are a faint blur (450 to 580 beats a second, only about 40 degrees). At rest they fold over the back, back legs up, head up on a wall.
- 0.4 to 1.6 m/s, zigzag with sharp corners, leaning into turns. Full ones are slower and redder.
- Lands at under 0.6 m/s with one or two tiny bounces, then drinks. Nobody feels the bite. The itch comes after.
- Rides the air in front of a hand to escape. A mesh pushes little air, so the bat works better.
- Finds people by breath, skin smell and warmth. Light is a weak clue. Do not say that light is what they love most.
- A meal is about 3 microlitres. A dead one weighs 2 mg and drifts down.
- Made up on purpose: names, writing in the air, and the Queen. Real mosquitoes have no queen. Sizes are bigger than life so players can see them.

## Rules for anything new
1. **Never the same thing twice in a row.** If two beats in a row have the same verb, change one. The commonest complaint from real players is "it is repetitive".
2. **Real first.** Ask: what would you really do at 1:30 am with a mosquito? Then make that the mechanic.
3. **One new idea at a time**, taught by doing it, with one short sentence on screen.
4. **Story carries on while you play.** No long scenes: about 20 seconds before the player has control, and Skip always works.
5. **Failing costs sleep, not progress.** Sleep left is the score that matters to her.
6. **Funny, not gross.** The bat never makes blood: a spark, a thread of smoke, loose wings. A hand leaves one smear the size of a fingertip, and only if that mosquito had been drinking (`smear`). Never on the screen, never over her face. Bites are small bumps.
7. Words: short, plain, spoken. No game jargon.
8. **Three difficulties** (`lv(easy, medium, hard)`): change time, number and cost, never the story or the controls.

## Controls (the same in chapters 1, 2, 4, 5 and 6. In chapter 3 you fly: hold to move, let go to be quiet)
| | Laptop | Phone |
|---|---|---|
| Walk any way | Arrows or W A S D | Left thumb, anywhere on the left half |
| Hit, use, blow, pull | Space or mouse button. Hold it when the button shows a ring | One big button under the right thumb. Its word changes with the job |
| Look round | Drag the mouse | Drag on the right half |
- One hand moves, the other hand hits. Never more than those two jobs at once.
- The view turns to the next thing by itself, so "forward" is nearly always right. Sideways keys and dragging take over.
- A yellow ring on the floor marks the next place. An arrow shows the way when it is off to the side.

## Where it lives
Code: `story-test/src`. Chapter 1 is `11j-chapter1.js` (numbers in `ROAM`), chapters 2 and 3 are `11i-chapters.js` (`DARK`, `FLY`), 4 to 6 are `11l`, `11m`, `11n` (`TRAP`, `SUS`, `BOSS`), and what they share is `11k-tools.js`. Technical notes: `story-test/CLAUDE.md`. Test with the `human-tester` skill before publishing. Add every change to `CHANGELOG.md`.
