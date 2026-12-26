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
| 3:00 | 4 The trap (planned) | Fan, lamp, window. No swatting. |
| later | 5 The detective (planned) | The nest is in her own plant. |
| dawn | 6 The Queen (planned) | How the interview goes depends on how much she slept. |

**Clues already planted:** the mosquito that hides in the plant, and "Why is there old water in that pot?" (chapter 1). Chapter 5 must pay this off.

## Every mosquito must behave like a real one
This is how the game stays fresh. A new mosquito needs a new habit, and the habit must be true.
| Habit | Used in | What the player does |
|---|---|---|
| It circles your face, then dives | ch 1, first | Wait, then swing |
| It rests on a wall and feels the wind of a fast approach | ch 1, second | Walk up, do not run |
| It hides in dark, damp places | ch 1, third | Hit the plant to flush it out |
| It smells your breath and comes when you are still | ch 1, fourth | Stand still. Let it land on your arm |
| It goes silent when it lands | ch 1 sofa, ch 2 | Listen for the silence |
| It comes to light and warmth | ch 2 | Choose between seeing and being seen |
| It cannot fly well in wind | free: use for the fan in ch 4 | |
| It lays eggs in still water | free: ch 5 | |

## Rules for anything new
1. **Never the same thing twice in a row.** If two beats in a row have the same verb, change one. The commonest complaint from real players is "it is repetitive".
2. **Real first.** Ask: what would you really do at 1:30 am with a mosquito? Then make that the mechanic.
3. **One new idea at a time**, taught by doing it, with one short sentence on screen.
4. **Story carries on while you play.** No long scenes: about 20 seconds before the player has control, and Skip always works.
5. **Failing costs sleep, not progress.** Sleep left is the score that matters to her.
6. **Funny, not gross.** No blood beyond a red drop.
7. Words: short, plain, spoken. No game jargon.

## Controls (chapter 1 is the pattern. Chapters 2 and 3 still use the older one)
| | Laptop | Phone |
|---|---|---|
| Walk any way | Arrows or W A S D | Left thumb, anywhere on the left half |
| Swing, swat | Space or click | One big button under the right thumb |
| Look round | Drag the mouse | Drag on the right half |
- One hand moves, the other hand hits. Never more than those two jobs at once.
- The view turns to the next thing by itself, so "forward" is nearly always right. Sideways keys and dragging take over.
- A yellow ring on the floor marks the next place. An arrow shows the way when it is off to the side.

## Where it lives
Code: `story-test/src`. Chapter 1 is `11j-chapter1.js` (numbers in `ROAM`), chapters 2 and 3 are `11i-chapters.js` (`DARK`, `FLY`). Technical notes: `story-test/CLAUDE.md`. Test with the `human-tester` skill before publishing. Add every change to `CHANGELOG.md`.
