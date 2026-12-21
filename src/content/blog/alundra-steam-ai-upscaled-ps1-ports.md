---
title: "Alundra on Steam: upscaled sprites, no AI notice"
date: 2026-12-21
category: Games
excerpt: Two PS1 games hit Steam with upscaled sprites and no AI disclosure. The original studios are gone from the credits and nobody has claimed the ports.
cover: /img/blog/alundra-steam-ai-upscaled-ps1-ports/cover.svg
sources:
  - outlet: PC Gamer
    url: https://www.pcgamer.com/software/ai/ps1-classics-show-up-on-steam-without-mention-of-their-original-creators-players-accuse-them-of-being-low-effort-vibe-coded-ports/
  - outlet: Time Extension
    url: https://timeextension.com/news/2026/12/nobody-should-have-to-worry-about-who-owns-the-rights-dubious-remaster-of-ps1-classic-alundra-has-slopped-up-on-steam
  - outlet: Kotaku
    url: https://kotaku.com/a-ps1-rpg-classic-has-mysteriously-appeared-on-steam-and-everyones-worried-its-a-rogue-ai-port-2001010807
artistView:
  take: "Judged from the screenshots and trailer footage reporters describe, this is upscaling applied to art that was never sampling anything. Alundra's sprites were authored at the resolution they shipped at, by people placing pixels one at a time, and a model trained on photographs has no idea what a dither pattern is for."
  misses:
    - "Texture work: a neural upscaler reads ordered dithering as surface noise, so it either hardens the checkerboard into visible grid or smears it into plastic. Both destroy the gradient the dither existed to fake."
    - "Line weight: the single-pixel outline is what made a 1997 sprite read at 320 pixels wide. Upscaled, it becomes a soft three-pixel edge and the character stops separating from the floor."
    - "Draw order: players report the protagonist standing in front of a fence that should occlude him, which in a 2D game of this vintage is a per-tile priority flag — one bit of data carrying an artist's decision about depth."
    - "Disclosure: Kotaku reports no AI declaration on a store page whose art shows obvious signs of it, which is the one thing Valve's own rules were supposed to make unambiguous."
draft: true
---

Dithering on a PlayStation was a shading technique. With a 4-bit
palette per texture page and composite video on the far end, an artist put a
checkerboard of two colours where a gradient was wanted and let the cable do the
blending. The CRT was part of the pipeline. Shading a 1997 sprite meant knowing
what the television would do to it.

Run that through a model trained on photographs and the model sees noise. It
cleans the noise. What it hands back is a surface the artist never drew, and the
gradient they were faking is gone along with it.

Which brings us to two Steam pages.

## What turned up

Team Buddies — a 2000 Psygnosis game, PS1-exclusive, never ported — appeared on
Steam some weeks ago. The store lists Kaeru Interactive as developer and
publisher, alongside a Hiroshi Shimizu. Psygnosis is not mentioned. Neither is
Sony, which holds what is left of Psygnosis. [PC Gamer reports](https://www.pcgamer.com/software/ai/ps1-classics-show-up-on-steam-without-mention-of-their-original-creators-players-accuse-them-of-being-low-effort-vibe-coded-ports/)
that players found upscaled textures, cutscenes replaced with generated video,
and leftovers from the original build still sitting in the menus, including the
screen that asks you to adjust your television.

Then Alundra. Matrix Software's 1997 action-RPG, also PS1-only, also never
ported, with a Steam page dated December. The same account is behind it.
According to PC Gamer, SteamDB's history shows Matrix Software listed as the
developer until a couple of days before the story ran, at which point the
original studio stopped being mentioned at all.

The trailer reuses footage from a handful of rooms. Screenshots show the
protagonist drawn over a fence he should be standing behind. Forum posts call it
a low-effort recompilation and tell people to go and find an emulator instead.

## The reports do not agree, and that matters

[Time Extension](https://timeextension.com/news/2026/12/nobody-should-have-to-worry-about-who-owns-the-rights-dubious-remaster-of-ps1-classic-alundra-has-slopped-up-on-steam)
has a since-removed trailer crediting a Kawasaki Studios, which it says has no
connection to Matrix Software or to anyone holding the rights, and which it
links to an earlier unofficial Team Buddies port. [Kotaku](https://kotaku.com/a-ps1-rpg-classic-has-mysteriously-appeared-on-steam-and-everyones-worried-its-a-rogue-ai-port-2001010807)
describes poorly upscaled sprites and no AI declaration on a page that plainly
has AI in it. Matrix Software's own site does not list Alundra; the copyright
sits with Sony.

So the developer name on the store has been at least three different things
depending on who looked and when. Sony has said nothing. Matrix has said
nothing. Nobody has produced a licence.

I am writing this from reporting rather than from the games, and the reporting
is a fortnight old in places. If a rights holder turns up with paperwork this
reads differently.

## What the upscaler does to a sprite

Here is the part that keeps bothering me, and it has nothing to do with who owns
what.

Alundra is a 2D game. Every frame of it is hand-authored: sprites, tile sets,
palette ramps chosen so that four greys could stand in for twelve. There was no
source resolution to recover, because 320 pixels across *was* the artwork. When
you upscale a photograph you are approximating information the lens recorded and
the sensor threw away. When you upscale a sprite there is nothing underneath.
The pixel is the mark itself.

I have spent enough hours rebuilding low-resolution texture work to know how
fast that falls apart. Push a 64-pixel diffuse through anything clever and the
dither goes first, then the outline, then the read. You end up with something
smoother and worse — detail where the artist chose flatness, softness where they
chose a hard edge. The fix is always to redraw, which is slow, which is the
whole reason nobody does it.

The fence is the detail I would check first. In a top-down game with no depth
buffer, standing behind scenery is a priority flag on the tile — one bit, set by
hand, encoding where the floor stops and the foreground starts. A
reimplementation that redraws the scene without carrying those flags across
loses every one of those decisions at once. It is cheap to get right if you know
it is there. It is invisible until a player walks into a fence.

## This has a legitimate version

Reverse-engineering a game you cannot get the sources for is real work, and it
ships. SNEG put Pool of Radiance on Steam in November having [rebuilt a 2001 D&D
RPG off retail discs with no source code](/blog/pool-of-radiance-remaster-no-source-code/),
with a new interface and FSR grafted onto the binary. That is the same technical
problem as a PS1 recomp — no sources, no engine, a dead target platform — solved
by people who put their name on it and credited the people whose game it was.

The method is the same either way. One of them is a port and the other is a
scrape.

And the credit half is the bit that follows artists around. A studio's name
vanishing from a store listing is not a formality when the industry has spent
the year shedding jobs and the people who made Alundra are competing for work
against their own portfolio. The blog has been here before: MobyGames now
[charges developers $14.99 a month to claim credits their studio left
off](/blog/mobygames-professional-claim-your-credits/), which is the market
answering a problem nobody wants to fund the solution to. A removed developer
field on SteamDB is the same problem at machine speed.

## Confirmed, and not

Confirmed across the reporting: both games are PS1-exclusives that never had an
official PC release; both Steam pages trace to the same operator; there is no AI
disclosure on either; no rights holder has commented.

Not confirmed: who built them, what tooling was used beyond the
upscaling, whether Valve has been asked to act, and whether the separate
"Team Buddies Returns" listing I found while checking app IDs is the same
release under another name or an unrelated page. I could not establish that one
either way.

Valve's AI disclosure rule has been in place since 2024 and it is self-reported.
That is the mechanism being tested here, and so far the test is going badly.

---

*Store listing details, SteamDB history and player reports via PC Gamer, 21
December 2026. Trailer credits and the Kawasaki Studios link via Time Extension.
AI assessment and the missing disclosure via Kotaku. Nothing in this piece comes
from playing either release, and no rights holder had commented at the time of
writing.*
