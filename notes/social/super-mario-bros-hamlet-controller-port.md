## LinkedIn

Super Mario Bros. shipped on a 40KB cartridge in 1985. On 29 December a streamer made it stage all five acts of Hamlet — two hours forty-one minutes, 29,440 words, Mario in the title role, with pictures, subtitles and voices. The cartridge was not modified. The entire performance came in through the controller ports while the game was running.

The route is an arbitrary code execution bug in World 1-2, published on Christmas Day by software engineer Mikola Lysenko, who found it while trying to prove a lower bound on Super Mario Bros. speedruns. Play the right inputs on the right frames and the game scrambles enough of its own memory that the NES starts reading button presses as 6502 instructions.

What makes it interesting from a pipeline seat is the arithmetic. 150,646,311 input pairs across 9,660 seconds is 15,595 reads a second. At two bits a read that is roughly 37.7MB — about 919 times the size of the ROM executing it. On a 1.79MHz CPU it comes to around 115 cycles per read and about 259 reads inside one frame, against the single read the game was written to perform in vblank.

So the cartridge stores none of it. It runs a decoder while the data arrives. Anyone who has built a level that streams knows that shape: a tiny resident budget, everything else in flight, and the whole thing standing or falling on whether the loader stays ahead of the consumer. Here the resident budget is brutal — the NES has 2,048 bytes of work RAM, a companion neural-network demo uses 1,797 of them, and the game it lives inside is still writing to the same address space.

One honest caveat: the run was presented through an emulator. The claim that it works on unmodified hardware has not been shown, and 259 reads a frame has to survive real sprite evaluation and real DMA.

The hardware could always have done this. Nobody in 1985 had a way to compute 150 million button presses.

#gamedev #retrocomputing

## X

Super Mario Bros. just performed all five acts of Hamlet. 2h41m, 29,440 words, Mario in the title role. Unmodified 1985 cartridge. Every frame of it arrived through the controller ports.

The way in: an arbitrary code execution bug in World 1-2, published 25 December by Mikola Lysenko, found while working on a speedrun lower-bound proof. Right inputs on the right frames and the NES starts reading button presses as 6502 instructions.

The arithmetic is the good part. 150,646,311 input pairs over 9,660 seconds = 15,595 reads/sec. Two bits each, so ~37.7MB pushed into a machine whose whole cartridge is 40KB. Roughly 919x the ROM running it.

On a 1.79MHz 2A03 that's ~115 cycles per read and ~259 reads inside a single frame. The game itself reads the pad once a frame, in vblank, because eight buttons at 60Hz is all it ever needed.

So nothing is stored. A decoder runs while the data streams in — the same bargain a chunk-streamed level makes, except the resident budget is 2,048 bytes of work RAM shared with a game that is still running.
[image: shot-01.jpg]

Caveat worth stating: it was shown through an emulator. The unmodified-hardware claim is unconfirmed, and timing is the whole proposition. The machine could always have done this; in 1985 nobody had a way to compute 150 million button presses.
