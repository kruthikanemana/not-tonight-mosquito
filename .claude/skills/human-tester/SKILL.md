---
name: human-tester
description: How to test "Not tonight, mosquito" like a real person instead of a perfect robot. Covers the types of player, the limits a human has, how hard a level may be, and what makes it comfortable on a laptop and a phone. Use before publishing any change to a chapter, level or control.
---

# Test like a human

The worst mistakes in this game came from testing with a perfect player. The flight home in chapter 3 passed every test and was impossible for people: they died 6 to 11 times in 25 seconds.

## What a person can do
| | Fair | Never |
|---|---|---|
| Time to react to something expected | 0.45 s, slow players 0.6 to 1.1 s | Under 0.35 s |
| Warning before anything that hurts | At least 1.15 s, first time 2.5 s or more | 0.5 s |
| Reading a line on screen | 3 words a second, plus 1 s to notice it | A line that must be read while dodging |
| New things to learn at once | 1 | 2 |
| Things to do at once | Move with one hand, hit with the other | Three jobs |
| Time until the player is in control | About 20 s | 60 s |

## The players. Run all of them
1. **The layman.** Has not read anything. Does what the last line on screen said, 0.45 s late.
2. **The slow one.** Reacts after 1.1 s and sometimes walks the wrong way.
3. **The masher.** Presses the button four times a second.
4. **The frozen one.** Never works out how to swing. Must not be punished for ever, and must be told the button again.
5. **The gamer.** Quick and bored. Ask after every minute: what is new? If nothing, it fails.

## Pass marks
- Players 1 to 3 finish every chapter without help. Nobody is stuck in one spot for more than 30 s.
- The layman loses at most 30 minutes of sleep in chapter 1, and dies at most twice in any later chapter.
- After a death you go on from the same place, and the next try is a little easier.
- The frozen one sees the control explained again after the second bite, and stops losing sleep after the third.
- No two beats in a row use the same verb.
- No script errors, and 50 or more frames a second.

## Comfortable on a laptop
- Arrows and W A S D both walk, in every direction. Space and click both hit.
- Never needs the mouse and keyboard together with precision: walking close is enough, she aims by herself.
- The page never scrolls when an arrow or Space is pressed.
- A key still held when a scene ends must not skip the next scene.

## Comfortable on a phone
- Works upright and sideways, with two thumbs. Buttons at least 48 px, the main one over 100 px.
- The stick appears under the thumb. Nothing important is hidden behind the thumbs or the notch.
- Text says "tap", never "press Space". Test inside a small screen (390 x 844 and 844 x 390).
- The same things must be visible with the sound off.

## How to run it
1. `cd story-test && node build.mjs`, then serve `index.html` on a local address.
2. In the browser console load `test/bots.js`. It has:
   - `n1({react,wander,mash,lazy})` for chapter 1, using real key events
   - `nf({react,wander,mash,lazy})` for chapters 2, 4, 5 and 6, and `b3(...)` for chapter 3
   - Run each on all three: `__g.setDiff(0)` easy, `1` medium, `2` hard
   - `go(seconds, bot, until)` which runs the clock fast
   - Example: `__g.startChap(1); await go(200, n1({react:1.1,wander:.5}), () => __g.chap.n===2)`
3. Then play it once in real time with real keys, and once with touch. A fast run cannot show how it feels.
4. Take a picture of each beat and look at it: can you see the mosquito? Can you read the line? Do you know where to go?
5. A bot passing is not proof that it is fun. Write down that no person has tried it until one has.

6. Check that what the player must aim at is where the marker is. In chapter 4 the ring and the mosquitoes were 3 m apart and every bot still passed, because bots read numbers. Only a picture showed it.

## Real feedback so far (newest first)
- The blood looked like a murder. None for the bat, a little for a hand. The physics and the mosquitoes did not feel real: study the real thing first, then build.
- Version 2 is interesting and should go on. One Walk button in chapter 2 is not enough on a phone. Pulling the lever seemed to do nothing for a long time: say that the lights are off, show progress, give it a sound, 3 to 5 seconds. Wants cliffhangers, blood when a biting mosquito is hit, and easy, medium and hard.
- Two casual players: controls hard, did not know which way to go. One button to walk is strange, people expect arrows.
- Several people: the game is repetitive. It should feel like a real night with a real mosquito.
- Playtest: dying again and again on the flight home. Too long from the TV to the first kill.
- A player who plays a lot: no story, nothing new to learn after level 1.
