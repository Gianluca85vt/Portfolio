## LinkedIn

On the day after Christmas, a volunteer project shipped a playable PC build of Jak X: Combat Racing — a PlayStation 2 kart-combat game from 2005 that Sony has never re-released.

What makes it worth a technical artist's attention is how it was done. Naughty Dog wrote the Jak games in GOAL, Game Oriented Assembly Lisp, a language they built in-house and used on nothing else. No compiler for it exists outside their building. So the OpenGOAL team built one. Then a decompiler, to turn the shipped PS2 binaries back into GOAL source the new compiler could read. The executable you run is compiled fresh from reconstructed source, against a runtime and renderer written for PC.

That is a different proposition from emulation. An emulator pretends to be the hardware and asks the original code to believe it. A decompilation works out what the code was for, writes it out legibly, and compiles it for a machine that did not exist when the game shipped.

The asset side is the part I find instructive. The project ships no art at all. You supply your own disc image and the installer extracts textures, geometry, animation and audio from it. Those assets were authored against the PS2's vector units, where transform and lighting ran as per-game microcode and vertex colours did the work lighting does now. Making them read correctly means reimplementing how that hardware drew, not converting files to something modern. One of the release's fixes preserves the glow depth format to stop occlusion errors — the kind of bug that only appears when somebody is matching behaviour rather than approximating it.

Four tagged releases landed in a single day, each a narrow fix to heaps and loaders. The changelog opens on an AI contribution policy that names tools, names the one directory closed to machine-generated code, and states the consequence. Plenty of larger organisations have not managed that.

Still beta. Offline and local split-screen only, no online, which for this game is most of what people remember about it.

#gamedev #preservation #3dart

## X

Jak X: Combat Racing is playable on PC as of 26 December, 21 years after the PS2 original. It runs on source reconstructed from the PS2 binaries and compiled fresh for PC. Four tagged releases dropped in one day to get it there.

Naughty Dog wrote the Jak games in GOAL: Game Oriented Assembly Lisp, built in-house, used on nothing else. No compiler exists outside their building. So OpenGOAL wrote one. Then a decompiler to get GOAL source back out of the shipped PS2 binaries.

The art side is the bit artists should care about. The project ships zero assets. You supply your own disc image and the installer pulls textures, geometry, animation and audio out of it.

Those assets were built against the PS2's vector units — transform and lighting as per-game microcode, vertex colours doing the lighting, 64px palettised textures. Reading them correctly on a PC GPU means reimplementing how the hardware drew, not converting files.

One release fix preserves the glow depth format to stop occlusion errors. That bug only exists if you are matching hardware behaviour instead of approximating it. Fidelity work, in a changelog.

The changelog's first entry is an AI policy: named tools, disclosure required, no agent-authored commits, and /goal_src/ closed to machine-generated code from new contributors. The decomp is the archive. [image: shot-01.jpg]
