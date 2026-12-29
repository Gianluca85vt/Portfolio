---
title: "Final Fantasy VI HD-2D: 8 years of handmade sets"
date: 2026-12-29
category: 3D
excerpt: A fan renderer wraps an SNES emulator in 3D dioramas built from tile identities, with the set pieces surveyed by hand. Development started in September 2018.
cover: /img/blog/final-fantasy-vi-hd-2d-fan-renderer/shot-01.jpg
sources:
  - outlet: Notebookcheck
    url: https://www.notebookcheck.net/Free-fan-remaster-gives-Final-Fantasy-VI-HD-2D-graphics-on-Windows-and-Linux.1489316.0.html
  - outlet: Inven Global
    url: https://www.invenglobal.com/articles/30505/final-fantasy-vi-gets-a-fan-made-hd-2d-makeover-for-windows-and-linux
  - outlet: DSOGaming
    url: https://www.dsogaming.com/pc-ports/classic-final-fantasy-6-got-an-hd-2d-fan-remaster-on-pc/
artistView:
  take: "The giveaway is the fallback. When the renderer cannot identify a room it hands the frame back to the SNES rather than inventing geometry, which tells you the 3D sets are authored against known scenes instead of generated from whatever is on screen."
  works:
    - "Environment: splitting roofs, walls, ground and props by tile identity is a kit, and kits are how you make a hundred rooms affordable."
    - "Pipeline: hero locations surveyed individually — the Serpent Trench from seabed heights, the factory from floor plans — is the correct place to spend the hand labour."
    - "Lighting: street lamps and water reflections are doing the work that sells depth in screenshots, which is what HD-2D has always traded on."
  misses:
    - "Coverage: full support on exactly one ROM revision means the authored data is tied to addresses, and every variant degrades to flat sprites in the rooms nobody surveyed."
    - "Maintenance: development is private and the engine source is unpublished, so an eight-year single-author pipeline has no second pair of hands."
draft: true
---

Press F1 in saieno's Final Fantasy VI HD-2D and the picture drops back to the
SNES. Not a restart, not a menu — the game keeps running underneath, because the
game was always running underneath. An emulator core called LakeSnes has your
ROM. Movement, dialogue and battles are the 1994 code doing what it always did.
What changed is only what you look at.

The project went up on 26 December 2026 for Windows and Linux, free, with a
1.0.0a patch the next day for a bug that hit AMD cards. By 29 December the
repository had a little over six hundred stars. Development history in the
repo puts the first prototype at around 15 September 2018, which makes this
eight years of somebody's evenings.

## How you get a 3D set out of a tilemap

<figure>
  <img src="/img/blog/final-fantasy-vi-hd-2d-fan-renderer/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Square Enix, via the official FINAL FANTASY VI store page</figcaption>
</figure>

The README's own description is "uses the original pixel art to build a
miniature 3D set", and the development log says how. Town geometry is sorted
**by tile identity** — roofs, walls, ground and props each recognised as a
class, then handed to shared builders that know how to make stairs, railings,
trees, fences and props. One builder for every fence in the game. One for every
staircase.

Anyone who has assembled an environment will recognise that. It is a kit. You
write the rules for the repeatable thing once and let the tilemap tell you
where the instances go, and a few hundred rooms stop being a few hundred
modelling jobs. That is the whole saving.

Then there are the rooms where that does not hold, and those were surveyed. The
Serpent Trench was built from the seabed heights. The factory interiors were
rebuilt from floor plans. Cave chambers came from measured floor and wall
heights. Those are hand work, one room at a time, and the log reads them off like a
shot list. Slow, and unavoidable.

Two methods, split along exactly the line a production would split them: kit the
repeatable, hand-build the hero. Nobody taught this person that, as far as I can
tell. They arrived at it because it is what the work demands when the work is
large and you are one person. The scale teaches you.

## The fallback is the honest part

Full HD-2D support exists for one ROM revision — the US 1.0 release. US 1.1, the
Japanese 1.0, and a couple of ROM hacks including Revised Old Style Edition are
listed as partial. Partial means something specific here: "unrecognised scenes
fall back to the original picture". The development log even records an
ambiguous case where a ROM check matched more than one candidate for a ride's
course data, and the renderer kept the SNES frame rather than pick.

So the 3D is keyed to scenes it knows. Change the addresses and it stops
knowing them, and in those rooms you get sprites. Nothing gets invented.

I like that behaviour more than I expected to. A system that falls back is
telling you where its knowledge ends. Compare the two PS1 ports that
[arrived on Steam with upscaled sprites and no AI disclosure](/blog/alundra-steam-ai-upscaled-ps1-ports/)
a week ago: an upscaler never declines. It produces a confident result for every
frame, including the frames where it has guessed wrong about what a thing was.
This renderer draws a town or it draws the town's pixels, and you can always see
which one you got. That is a kindness.

Per Notebookcheck, the developer states on YouTube that no AI was used and that
the work began in 2018. The second half matches the repo's own history. The
first I have not been able to verify from the project's files, so take it as
the developer's claim rather than something I checked.

## What it needs, and what it is not

An x86-64 machine, a driver with OpenGL 4.5, Windows 10 or 11 or a Linux box
with SDL3, libepoxy and FreeType. The Linux build was tested on a Radeon 880M,
which is an integrated part. A modest target, and the right one for a renderer
whose geometry budget is a diorama.

You bring your own ROM. The player does not touch your game file. Development is
private and the engine source is not published, which is worth saying plainly:
this is a binary from one author with eight years of undocumented decisions in
it, shipped as an unofficial, non-commercial fan project with no Square Enix
involvement of any kind.

The method is the opposite of the other fan project that landed this same week.
[OpenGOAL's Jak X beta](/blog/jak-x-pc-port-opengoal-beta/) threw the emulator
away and rebuilt the engine in order to get at the game. Saieno kept the
emulator and rebuilt only the picture. Both are reverse engineering; they just
chose different halves of the machine to replace. The engine route gets you
modding, widescreen and frame rate. The renderer route gets you lighting, and
leaves the game's behaviour untouched, which is also why pressing F1 can be
instant.

Square Enix has made HD-2D a product line since Octopath Traveler in 2018 — the
same year this started — and has talked about a Final Fantasy VI in that style
without committing to one. Eight years is a long time to wait for a company to
decide. Somebody surveyed the seabed instead.
