---
title: "Jak X PC port: OpenGOAL rebuilt a Lisp engine"
date: 2026-12-27
category: Games
excerpt: A playable Jak X beta landed on 26 December, twenty-one years after the PS2 original. It runs on rebuilt source code rather than emulation.
cover: /img/blog/jak-x-pc-port-opengoal-beta/shot-02.jpg
sources:
  - outlet: PC Gamer
    url: https://www.pcgamer.com/games/racing/the-criminally-overlooked-jak-and-daxter-racing-game-has-joined-the-original-trio-on-pc-with-an-unofficial-port/
  - outlet: OpenGOAL (jak-project releases)
    url: https://github.com/open-goal/jak-project/releases/tag/v0.4.0
artistView:
  take: "A decompilation port ships no art at all, which is the part people miss when they call it a remaster. The code comes back rebuilt and the art has to be coaxed out of the disc you already own, through a renderer written from scratch to behave the way a PlayStation 2 behaved."
  works:
    - "Preservation: the project's own promo shots show the original material untouched — same texture budget, same vertex lighting, no upscaler sitting on top deciding what the art meant."
    - "Pipeline: four tagged releases in a single day, each one a narrow fix to heaps and loaders, is what a team looks like when it has a working test loop rather than a release ceremony."
  misses:
    - "Scope: offline modes and local split-screen only, and Jak X was a game people played against each other. The missing netcode is most of the reason to go back to it."
    - "Provenance: nothing ships without your own disc image, so the thing is unplayable for anyone who sold their PS2 copy — correct legally, awkward as preservation."
draft: true
---

*PC Gamer is so far the only outlet carrying this. Everything else below comes from the project's own release notes and policy files, which I read directly.*

On the day after Christmas the OpenGOAL project tagged four releases in a row — v0.4.0 through v0.4.3 — and the changelogs are almost entirely one game. Kernel work. A loader rework. PC menus, save-file loading, sound extraction. A fix that gets it booting on Apple Silicon. Somewhere in the middle of that list sits a pull request titled "finish jak x decomp".

Jak X: Combat Racing came out in 2005, the kart-combat spin-off that closed out Naughty Dog's run on the PlayStation 2 before the studio went off to make Uncharted. It is now playable on PC, in beta, offline, with local split-screen and no online.

Earlier this year the team had not committed to doing it at all.

## What "port" means here, because it does not mean emulation

<figure>
  <img src="/img/blog/jak-x-pc-port-opengoal-beta/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>OpenGOAL project, via its own jak-project repository</figcaption>
</figure>

The Jak games were written in GOAL — Game Oriented Assembly Lisp, a language Naughty Dog built in-house and used on nothing else. There is no compiler for it. There has not been one outside Naughty Dog's building since the PS2 era, and the company never released it.

So the first thing OpenGOAL had to build was a compiler, before any porting could start. Then a decompiler, to turn the shipped PS2 binaries back into GOAL source that the new compiler could read. The game you run is built from that reconstructed source, compiled fresh for your machine, against a runtime and a renderer written for PC.

That is a different animal from running the disc under [an emulator pushing Demon's Souls from 1fps to 50](/blog/ps5-emulation-demons-souls-50fps/). An emulator pretends to be the hardware and asks the original code to believe it. A decompilation asks what the code was for, writes it out again in a form a human can read, and then compiles it for a machine that never existed when the game shipped. The second approach costs years. It also means the result is a native executable with a debugger attached to it and a mod scene a week later.

The same thing happened to [GoldenEye 007, where six and a half years of reverse engineering produced C that rebuilds the 1997 ROM byte for byte](/blog/goldeneye-007-decompiled-what-it-reveals/). Byte-for-byte matching is the proof that nobody guessed. Jak's situation is less tidy, because GOAL's compiler output is not something you can diff against a reference build the way you can an N64 ROM, and the proof ends up being whether the game plays.

## The art does not come with it

Here is the part that matters from my side of the desk.

None of this ships any assets. The project requires your own copy of the disc, and the installer extracts the textures, geometry, animation and audio out of it onto your drive. That is a licensing position, and it is also a technical one: the assets were authored against the PS2's geometry pipeline, and getting them to read correctly on a PC GPU means reimplementing how that hardware drew things rather than converting the files into something modern.

PS2 geometry reached the screen as a stream of commands fed to the vector units, with transform and lighting work written per-game as microcode. Vertex colours did the job lighting does now. Textures were small, often 64 or 128 pixels square, palettised, and the art direction was built around that limit rather than fighting it. A renderer that is faithful has to reproduce the quirks too — how transparency sorted, how the glow passed, what the depth format allowed. One of the v0.4.0 entries is a fix that preserves the glow depth format to stop occlusion errors, which is exactly the kind of bug that only exists because somebody is matching behaviour rather than approximating it.

Done well, the art reads at exactly the sharpness it had in 2005. That is a harder target than a remaster, where you are allowed to improve things and nobody checks.

## The AI policy shipped in the same release

The v0.4.0 changelog opens somewhere unexpected. Its first entry: add AI policy, contributing guidelines, and a PR template that all cross-reference each other.

The policy is specific in a way these documents usually are not. AI-assisted pull requests are fine if a human has reviewed and edited everything, descriptions included, and can explain how the change fits the wider system without reaching for a model to answer. Undisclosed use is out, and disclosure has to name the tool and the extent. Commits authored or co-authored by AI agents are not merged. AI-generated art, images, video and audio are not accepted at all. LLM translation is out. And `/goal_src/` — the decompiled GOAL source, the whole substance of the project — is closed to AI-generated contributions from new contributors.

That last rule reads as a judgement about where the project's value sits. The renderer can be argued about. The reconstructed source is the archive, and an archive accepts contributions from people who can say why each line is what it is.

Enforcement is blunt. Contributions that are clearly machine-generated and bad get the author blocked, the block list is public, and the project says it may share it with others. Committing game assets by accident is an immediate ban, which tells you how close to the legal line this kind of work runs.

Set that beside the pattern this blog keeps running into, where [three separate products shipped "no AI" labels in one weekend without defining the term](/blog/no-ai-three-products-no-definition/). A volunteer effort on a 2005 kart racer managed a policy with named tools, a named directory and a stated consequence. Nobody needed a standards body for it.

## Where it actually is

Beta. Offline single-player and local split-screen work. Online does not, and for a game whose whole shape was built around shooting your friends off a track, that gap is the headline for anyone deciding whether to install it tonight.

What I would watch over the next weeks is whether the texture-pack scene arrives as fast as it did for Jak 3, and whether it stays as restrained. A native executable with readable source is an open invitation to upscale everything, and 2005 art in a 2026 upscaler generally looks like someone ironed it.

---

*Release contents, the AI policy wording and the `/goal_src/` rule read from the open-goal/jak-project repository on 27 December 2026. The beta's feature state — offline modes, local split-screen, no online — as reported by PC Gamer on 26 December. Jak X's 2005 release predates the project by two decades and is not in dispute; what the "disable code decompilation for Jak X" entry in v0.4.1 changes in practice is not spelled out in the notes and I have not claimed it above.*
