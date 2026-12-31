---
title: "Super Mario Bros. plays Hamlet via its gamepad"
date: 2026-12-31
category: Games
excerpt: "A streamer staged all five acts inside the unmodified 1985 cartridge. The script arrived as 150 million button presses: about 37MB down a two-bit port."
cover: /img/blog/super-mario-bros-hamlet-controller-port/shot-01.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/video-games/retro-gaming/streamer-stages-all-29-440-words-of-hamlet-inside-an-unmodified-40kb-super-mario-bros-cartridge-ace-glitch-feeds-audio-and-visuals-through-controller-ports-at-15-700-checks-per-second
  - outlet: HWBusters
    url: https://hwbusters.com/news/a-super-mario-bros-exploit-loads-a-neural-network-into-the-nes-using-only-button-presses/
artistView:
  take: "Watching a controller port used as a data bus is watching a streaming pipeline with the lid off — a few hundred bytes resident, everything else in flight, no margin anywhere. It is the same constraint a chunk-streamed level lives under, with four decades and several zeroes taken off."
  works:
    - "Performance: 259 controller reads inside one frame, on a 1.79MHz CPU that still has a game running on it, is a scheduling result more than a glitch."
    - "Pipeline: pushing the assets in from outside the ROM is the right answer to a 40KB budget, and it is the answer a modern engine gives to a 100GB one."
  misses:
    - "Presentation: the Hamlet run was shown through an emulator, so the claim about original hardware is the one part nobody has watched being tested."
draft: true
---

Forty kilobytes of cartridge. Something near thirty-seven megabytes of play.

Super Mario Bros. shipped in 1985 with 32KB of program ROM and 8KB of character ROM, and on 29 December a streamer going by Lazy Chill Zone made it stage all five acts of Hamlet — two hours and forty-one minutes, 29,440 words, Mario in the title role, with pictures, subtitles and voices. The cartridge was not modified. None of the performance was on it. All of it arrived through the controller ports while the game was running.

## The hole opened on Christmas Day

<figure>
  <img src="/img/blog/super-mario-bros-hamlet-controller-port/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Evan-Amos, Vanamo Online Game Museum, via Wikimedia Commons (public domain)</figcaption>
</figure>

Mikola Lysenko, a software engineer, had been working on a mathematical lower bound for Super Mario Bros. speedruns — a proof that no run can ever beat a certain time — and found a memory corruption bug in World 1-2 along the way. Played with the right inputs on the right frames, the game scrambles enough of its own memory that the console starts reading button presses as 6502 instructions, the native language of its CPU. Speedrunners call that arbitrary code execution. Lysenko published it on 25 December with a 3,416-frame tool-assisted run that finishes the game in 56.839 seconds, and the demos started almost immediately: Doom, a small neural network, and now a Shakespeare production.

Forty kilobytes is not a lot of room, and the people who worked inside numbers like that were ruthless about it. The GoldenEye 007 decompilation finished this August after six and a half years, and what it exposed was [a 4KB texture budget and the tricks built to live inside it](/blog/goldeneye-007-decompiled-what-it-reveals/) — cartridge-era engineering is mostly a record of what had to be thrown away. ACE inverts that. The budget stops being the limit on what you can show, because you are no longer shipping anything.

## Two bits at a time, 259 times a frame

The NES reads its pads through two memory-mapped registers, one bit per read, shifted out of each controller in turn. The game does this once a frame, in vblank, because once a frame is all it needs: eight buttons, sixty times a second, and back to drawing. A program with nothing else to do can sit in a loop and read both ports far harder than that.

Run the numbers Lazy Chill Zone posted. 150,646,311 input pairs, one for each controller, across 9,660 seconds of runtime. That is 15,595 pairs a second, which lines up with the 15,700 reads per second quoted in the coverage. At two bits a pair it comes to just over 301 million bits — call it 37.7MB — fed into a machine whose entire cartridge is forty kilobytes. Something like 919 times the ROM it runs on. On a 1.79MHz 2A03 that works out to roughly 115 CPU cycles per read, and around 259 reads inside the span of a single frame, against the one read the game was written to do.

So the cartridge holds a decoder and little else. The performance arrives from outside, two bits at a time, while the decoder runs. Anyone who has built a level that streams will recognise the shape of that: a tiny resident budget, the data in flight, and everything riding on whether the loader stays ahead of whatever is consuming it. Here the consumer is the picture unit and the loader is a couple of hundred bytes.

## And there are only 2,048 of them

The NES has two kilobytes of work RAM. Two thousand and forty-eight bytes, for everything the console is holding in its head at once. The neural network demo — a quantized perceptron reading live game state, built by a researcher going by Echols — occupies 1,797 of those bytes, leaving 251 for everything else, and the game it is living inside is still running in the same address space. Sprite table, scroll values, Mario's velocity, all of it still there and still being written to.

That is the part of these demos worth looking at as a piece of work. The payload has to be small enough to fit in the gaps of a program it did not write and cannot change, and it has to keep accepting data at fifteen thousand reads a second without ever stalling long enough for the frame to come apart. Writing code is the easy half.

There is another way at an old game, and the blog covered it four days ago: [OpenGOAL rebuilt Jak X's Lisp engine](/blog/jak-x-pc-port-opengoal-beta/) from the outside until the PS2 original ran natively on a PC. That approach wants to understand everything and replace it. This one wants to understand one bad frame and then ignore everything else. Both end up in the same place, which is a very precise map of what the original machine was actually doing.

## Whether it survives real hardware

Here the coverage disagrees, and it matters. The Hamlet post claims the run works on an unmodified console with standard controllers, but it was presented through an emulator. Write-ups of the neural network demo do not say it has been confirmed on hardware either. Timing is the entire proposition — 259 reads a frame has to survive real sprite evaluation, real DMA, and a real controller's shift register, none of which an emulator is obliged to model to the cycle. Until someone films a grey box doing it, treat the hardware claim as unconfirmed.

Lazy Chill Zone's post says it was theoretically doable in the 80s. That is true, and slightly unsettling to sit with. The machine was always capable of this. What did not exist in 1985 was a way to compute a hundred and fifty million button presses, or any reason to want to.
