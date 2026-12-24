---
title: "Crimson Desert Switch 2: the engine goes first"
date: 2026-12-24
category: Games
excerpt: Pearl Abyss is targeting the first half of 2027 for a Switch 2 build of Crimson Desert, and its CEO says it is not a simple port. The engine is why.
cover: /img/blog/crimson-desert-switch-2-engine-port/shot-01.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/crimson-desert-switch-2-pearl-abyss-new-mmo
  - outlet: Video Games Chronicle
    url: https://www.videogameschronicle.com/news/a-switch-2-port-of-crimson-desert-is-being-planned-for-the-first-half-of-2027/
artistView:
  take: "Nothing of the Switch 2 build has been shown, so the only thing to judge is the game that shipped in March and what a 12GB machine would do to it. Crimson Desert's look rests on long sightlines and heavy set-dressing in the near field, and those are the two things a port gives up first."
  works:
    - "Art direction: the creature and boss work carries the game's identity more than the landscape does, and a close-quarters fight against a clockwork dragon survives a resolution cut in a way a vista does not."
    - "Rendering: the weather and time-of-day passes do a lot of concealment work in the shipped footage, which is exactly the kind of lighting that lets a smaller machine hide a shortened draw distance."
  misses:
    - "Performance: reviewers at launch described frame pacing and stutter on hardware several times the power of a Switch 2, and fifteen months of patches on the parent platforms do not transfer to a new back-end."
    - "Pipeline: an in-house renderer means every platform feature is built once by one team, and Pearl Abyss is about to ask that team for a handheld back-end and a new MMO out of the same codebase."
draft: true
---

Pearl Abyss put a window on the Switch 2 version of Crimson Desert this week:
the first half of 2027. The build has been described as playable since the
studio's August earnings letter, and CEO Heo Jin-young has been careful about
the framing every time it comes up — this is not a straight port of a finished
game.

Fifteen months after launch, for a conversion. That number makes sense the
moment you look at what the game runs on.

## The in-house engine is the hard case

Crimson Desert is not an Unreal game. Pearl Abyss built the renderer itself,
and the name is spelled BlackSpace in some write-ups and Backspace in others,
which tells you how rarely anyone outside the company has had to type it.

When a UE5 title heads for Switch 2, a large share of the platform work already
exists. Epic maintains the back-end against Nintendo's graphics API, the shader
pipeline, the DLSS hookup, the streaming defaults. The art team still faces an
enormous amount of cutting, but it starts from a renderer that boots.

An in-house engine starts from nothing on that machine. Somebody writes the
graphics back-end. Somebody gets the shader compiler emitting the right
binaries. The memory allocator gets rebuilt around a unified pool a fraction of
the size, and the streaming layer has to behave reading from a cartridge rather
than an NVMe drive. None of that is visible in a screenshot. All of it has to
exist before an artist is asked to thin a single tree.

CD Projekt went through the same sequence with REDengine, and the result was a
machine-specific set of trades — [720p docked, to keep the lighting
intact](/blog/witcher-3-remastered-switch-2-720p-lighting-budget/). That was a
2015 game. Crimson Desert shipped in March 2026 against PS5 and Series X.

## Memory is the wall

A PS5 has 16GB of GDDR6 and hands a game roughly twelve and a half of it.
Switch 2 has 12GB of LPDDR5X total, shared between system and game, and
Nintendo has never published the split, so the figure everyone quotes for games
is an estimate from people who have measured rather than a spec.

In an open world that budget comes out of the same places every time: draw
distance, foliage density, shadow cascades, texture mips, how many people are
alive in a street. Crimson Desert's near field is busy — cloth, props, scattered
debris, animated detail at knee height — and near-field density is expensive in
a way a distant mountain is not, because you cannot thin it with distance.

## Upscaling, and a choice nobody has explained

Switch 2 supports DLSS. It also runs **NDSR**, Nintendo's own upscaler, which a
dataminer found in shipped first-party code in December. The design matters here
more than the branding: [NDSR takes a single frame and no motion
vectors](/blog/switch-2-ndsr-upscaler-one-frame/), which means it asks almost
nothing of the engine feeding it.

DLSS wants the opposite. Jittered projection, per-pixel motion vectors, a clean
depth buffer, a history buffer that behaves. Plumbing all of that through a
renderer that was not designed around temporal upscaling is weeks of work before
anyone sees a sharper pixel, and it is the kind of work that breaks transparent
surfaces and particle effects on the way through.

Nintendo has said nothing about NDSR, before the find or since. So a third-party
team with its own engine is picking between two upscaling paths with no public
picture of what first-party actually does. Pearl Abyss is that team.

## Why Japan is in the answer

The commercial reason Heo gives is narrow and believable. Crimson Desert sold
below the studio's expectations in Japan, and Japan is where Nintendo hardware
is the default rather than the third console in the house. Six million copies in
under three months — a record for a Korean single-player game, announced in June
— with one conspicuous gap on the map.

Two million of those sold inside a day of the Steam unlock, against a launch
that reviewed mixed and got patched hard for months afterwards. The Switch 2
version arrives on a game that has already been through its repair period, which
is the one genuine advantage of being late.

## The other half of the week's news

The same interview carried a new project: an MMO in the Desert series, in
full-scale planning, with no title, no platforms and no window, and separate
from the three or four other unannounced games on the slate. It uses the same
in-house engine.

That is the line worth holding onto. One renderer, maintained by one studio, is
now expected to deliver a handheld back-end and an MMO at the same time. Scale
work and platform work landing on a single codebase in the same stretch is how
engine teams end up fixing each other's regressions for a year.

<figure>
  <button class="video-embed" data-video="VWIw_f8e9Pg" data-title="Crimson Desert Launch Trailer" type="button">
    <img src="/img/blog/crimson-desert-switch-2-engine-port/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Pearl Abyss's Crimson Desert launch trailer" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>Pearl Abyss's own launch trailer, from the publisher's March press release — a trailer, not a review. It is the closest thing to a reference for what the Switch 2 build is being asked to approximate.</figcaption>
</figure>

## Not confirmed

Resolution. Frame target. Whether there are modes at all. Which upscaler. A date
more precise than a half-year. Whether the DLC the studio has talked about
arrives on Switch 2 alongside everything else, or later.

The engine's name, for that matter.

---

*Release date, sales milestones and the Switch 2 window are from Pearl Abyss's
own announcements and earnings material as reported; the CEO's comments come
from an interview published around 22 December 2026. Switch 2's per-game memory
split is unpublished and the figure in circulation is measured, not official.*
