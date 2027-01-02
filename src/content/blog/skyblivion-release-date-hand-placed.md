---
title: "Skyblivion dated: every shrub placed by hand"
date: 2027-01-02
category: Games
excerpt: Skyblivion is dated 20 March 2027, fifteen years in. The team says nothing in Cyrodiil is procedurally generated, and that bill was paid in schedule.
cover: /img/blog/skyblivion-release-date-hand-placed/video-thumb.jpg
sources:
  - outlet: PC Gamer
    url: https://www.pcgamer.com/games/the-elder-scrolls/its-happening-skyblivion-finally-has-a-release-date/
  - outlet: KeenGamer
    url: https://www.keengamer.com/articles/news/skyblivion-launches-march-20-2027-with-a-massive-gameplay-showcase/
  - outlet: gagadget
    url: https://gagadget.com/en/740629-free-oblivion-remake-skyblivion-gets-a-march-20-2027-release-date/
artistView:
  take: "Fifteen years of unpaid hours bought one thing a generator cannot sell you, which is a world with landmarks in it. The footage reads as a place somebody walked through before the player did, and the cost of that reading is written on the calendar."
  works:
    - "Environment art: in the diary footage the Imperial City districts have silhouette separation the 2006 original never had, which is what hand placement buys over density rules."
    - "Art direction: they kept Oblivion's palette rather than pushing it towards Skyrim's desaturated north, which is the harder discipline when your toolset is Skyrim's."
  misses:
    - "Pipeline: hand placing a 40 km² province is a choice that only a volunteer schedule can absorb, and the fifteen years are the invoice for it."
    - "Scope: shipping without Shivering Isles means the expansion's art is still ahead of them, on a team that has already spent a decade and a half."
draft: true
---

Skyblivion has a landscaping department. Fifteen years of volunteers rebuilding
The Elder Scrolls IV inside Skyrim's engine, and one of the things that got
built along the way was an org chart.

The project has a date now: **20 March 2027**, free, PC only. It was announced
on 31 December in what the team billed as its final developer diary, the
Skyblivion Summit — a little over half an hour, weighted towards the Imperial
City, with stops in Anvil and Leyawiin. The date was picked for the calendar:
Oblivion launched on 20 March 2006, so the mod arrives on the original's
twenty-first birthday.

<figure>
  <button class="video-embed" data-video="axN2y-pwBOY" data-title="Skyblivion Summit" type="button">
    <img src="/img/blog/skyblivion-release-date-hand-placed/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from the Skyblivion Summit developer diary" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>The Skyblivion Summit, the team's own final developer diary and the video the date was announced in. Everything below is read off footage and the coverage, not off a playthrough.</figcaption>
</figure>

The line worth sitting with came from the project lead, quoted by PC Gamer:
nothing in Skyblivion is procedurally generated, meaning every flower, shrub,
stone, mudcrab and bandit was put where it is by a person in the landscaping
department.

## What that sentence costs

Work in the Creation Kit for an afternoon and you learn what hand placement
means there. The world is a grid of cells. You open one, you drag objects into
it from a list, you nudge them until the rock sits on the ground instead of
through it, you bake the distant LOD for that cell, you draw the navmesh so the
bandit can walk around the rock you just moved. Then you open the next cell.

Cyrodiil is roughly forty square kilometres of that.

A modern pipeline would not do this, and for good reasons. Scatter tools exist
because placement is the most repetitive task in environment art and the one
most amenable to rules: slope under fifteen degrees gets grass, above it gets
scree, keep a two-metre exclusion radius around anything the player can collide
with, done, forty square kilometres populated before lunch. Every engine ships
some version of it. Most open worlds you have played are largely that, with a
team of artists going back over the parts the camera spends time in.

What the rules cannot give you is a landmark. A generator distributes; it does
not compose. It will happily drop a boulder in a gorgeous spot and then drop
nine more around it until none of them mean anything, because meaning comes
from a person deciding that *this* rock is the one you navigate by, and then
clearing space around it so the decision survives. That is the whole argument
for doing it by hand, and it is why the best bits of most generated worlds are
the bits somebody went back and fixed.

Skyblivion's team decided to do the fixing pass first and never stop. Fifteen
years is what that schedule looks like from the outside.

## Where the hours actually went

Grass, in Skyrim's toolset, comes off the ground texture. You paint a texture
into a cell, the engine grows whatever grass record that texture is wired to,
and the density lives in an ini setting. "Every flower and shrub" therefore
means the static flora: the harvestable, collidable, individually named objects
that sit in a cell's object list and have to be selected, dropped, rotated and
checked against the terrain.

Which is the expensive set anyway. Nobody has ever lost a month to grass.

Worth noting that Oblivion's own Construction Set had that same
grass-from-ground-texture system, so on one axis the remake is doing more
manual work than the game it remakes. The difference shows up where you would
expect — town approaches, roadsides, the ground in front of a door.

## Fifteen years, and who can pay for them

This is the second fan project in a fortnight to land on the same point. The
Final Fantasy VI HD-2D renderer reached a playable state after
[eight years of sets surveyed and built by hand](/blog/final-fantasy-vi-hd-2d-fan-renderer/),
with the tile work done by eye rather than by script. Jak X turned up on PC in
December because volunteers
[rebuilt a Lisp engine from the ground up](/blog/jak-x-pc-port-opengoal-beta/)
twenty-one years after the PS2 original. Neither is a schedule a studio could
sign off. A publisher pricing fifteen years of environment art against a
generator that does the same square kilometres in a sprint has one answer, and
it is not the answer Skyblivion gave.

What these projects share is permission. The slow version of the job — place
it, look at it, move it, look again — survives in the places where nobody is
billing for the hours. Sometimes that produces better craft and sometimes it
produces a decade of polishing a rock. It is the only remaining venue for
finding out.

## The state of it

Confirmed: 20 March 2027, free, PC, announced in the team's own diary on
31 December 2026. You need Skyrim Special Edition and Oblivion Game of the Year
Deluxe on your account, on Steam or GOG, because this is a mod and not a
redistribution. Launch covers the base game, with Shivering Isles not included.

Not confirmed: system requirements, how the thing performs once a province's
worth of hand-placed static objects is loaded at Skyrim's streaming distances,
or when the Isles arrive. Fifteen-year projects have moved a date before. This
one has moved three.
