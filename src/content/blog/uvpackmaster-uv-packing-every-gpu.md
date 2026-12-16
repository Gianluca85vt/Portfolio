---
title: "UVPackmaster: UV packing on every GPU at once"
date: 2026-12-16
category: 3D
excerpt: UVPackmaster packs UVs on the CPU and all your GPUs at the same time. Packing is a search, which is why extra hardware buys a tighter sheet.
cover: /img/blog/uvpackmaster-uv-packing-every-gpu/video-thumb.jpg
sources:
  - outlet: CG Channel
    url: https://www.cgchannel.com/2026/01/uvpackmaster-4-for-blender-is-out/
  - outlet: Digital Production
    url: https://digitalproduction.com/2026/01/23/uvpackmaster-4-unwraps-a-smarter-way-to-pack/
  - outlet: 80 Level
    url: https://80.lv/articles/uvpackmaster-4-for-blender-released
artistView:
  take: "Packing is the one step in a UV workflow that scales with hardware, because every candidate layout is independent of every other one. Spending a second GPU on it does not make the pack finish sooner so much as make the sheet it finishes on tighter, and that difference is where the texture memory lives."
  works:
    - "Pipeline: texel density as a first-class operation rather than a measurement you take afterwards is the right place for it, since mismatched density across a set is the fault nobody sees until lighting."
    - "Performance: using the CPU and every GPU together is honest about what packing is — a brute-force search with nothing shared between attempts, so the devices never have to agree on anything."
  misses:
    - "Workflow: Dynamic Tiles choosing your UDIM count suits film, where tiles are cheap, and fights games work, where tile count is the budget somebody already signed off."
    - "Documentation: packing efficiency is quoted as a percentage with no stated margin or texture size, and margin is the setting that decides whether a tight sheet survives mipping at all."
draft: true
---

There is a point in a modelling day, usually late, where the geometry is done
and what is left is a UV editor with four hundred islands in it and a square to
fit them into. Nobody enjoys this part. It is also one of the few steps where
a computer will do a straight-up better job than you will, given enough
attempts at it — which is the whole reason UVPackmaster exists, and the reason
its headline feature is a list of devices rather than a list of tools.

The add-on packs using the CPU and all the GPUs in the machine simultaneously.
80 Level put that back in front of people [this week](https://80.lv/articles/pack-thousands-of-uv-islands-in-seconds-with-this-engine-accelerated-blender-add-on/),
which is worth stopping on, because the reason it can do that says something
about what packing actually is.

## Packing is a search

Unwrapping and packing get said in the same breath and they are not the same
kind of problem. Unwrapping is a solve: a connected mesh, an energy function
to minimise, every vertex pulling on its neighbours. You cannot split that
across two cards and have them ignore each other, which is why
[Bento UV's GPU unwrapper](/blog/bento-uv-gpu-unwrapper-beta/) had to port the
solver itself — SLIM and ARAP, running on the GPU — to get a twenty-million
triangle scan to relax while you watch.

Packing is a search. Here is a box, here are four hundred shapes, here is a
margin you must respect and a rotation step you are allowed. Try an
arrangement. Score it. Try another. Nothing in attempt number 9,000 depends on
anything that happened in attempt 8,999, so there is no shared state, no
synchronisation, nothing for two devices to argue about. UVPackmaster's
heuristic search iterates across the CPU and every GPU it can see and keeps the
best layout any of them found. Acceleration goes through CUDA or Vulkan; the
Vulkan path arrived back in version 3.3, which is what opened it up beyond
Nvidia.

What a second GPU buys, then, is density. In the same twenty seconds of wall
clock the search gets through more candidates, so the layout it settles on is
tighter. On a 4K sheet, thirteen points of packing efficiency is about 2.18
million pixels of recovered area — a 1477-pixel square of texture you were
otherwise shipping as empty space, in every memory budget the asset appears in.
That is the number to care about, and it is not the one that gets demoed.

## What version 4 changed

Version 4 for Blender landed on **19 January 2026**, per CG Channel's report at
the time. The headline items were Dynamic Tiles, which lets the packer decide
how many UV tiles the islands need instead of being told; a group layout mode
aimed at texture atlases; and a set of texel density operations. Underneath,
the codebase was refactored, which the developer framed as unblocking features
the 3.x architecture could not carry. A 4.0.2 update followed with an Align To
Unselected operation, and a Maya build was signposted. It supports Blender 2.83
and up on Windows, Linux and macOS, though I would check the GPU path on a Mac
before assuming it, since that is the platform where the acceleration story
usually gets an asterisk.

The price is the one place my sources disagree. CG Channel reported a
single-user licence at $53, up nine dollars from version 3. The storefronts
list $55, with studio tiers above it. Neither figure is wrong exactly — a
January write-up and a December listing are allowed to differ — but if you are
budgeting, trust the storefront on the day.

<figure>
  <button class="video-embed" data-video="VDpJG3wAYBk" data-title="UVPackmaster 4 Blender tutorial - texel density tools" type="button">
    <img src="/img/blog/uvpackmaster-uv-packing-every-gpu/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from the official UVPackmaster 4 tutorial on texel density tools" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>The developer's own walkthrough of the version 4 texel density operations, Show TD and Set TD. It is a tutorial rather than a review, and it is the clearest look at the part of the release that changes how a set of assets is checked.</figcaption>
</figure>

## The part that matters at review time

Texel density is the quiet one on that feature list and the one I would reach
for first. A character at 10.24 px/cm next to a prop at 5 px/cm reads as a
mistake long before anyone can name it — the prop looks soft, and the usual
diagnosis is "the texture is low res", which sends somebody off to make a 4K
map of a thing that did not need one. Having Show TD and Set TD as operations
in the packing tool, rather than as a measurement you take in a separate pass,
puts the check where the decision is.

Margin is where I would push back. Packing efficiency gets quoted as a
percentage, and a percentage with no stated margin and no stated texture
resolution is a number about nothing. Islands packed to within a hair of each
other on a 4K sheet are packed to within less than nothing at 1K, which is
where that asset lives three mip levels down — and the blog has already watched
[a 2px gutter stop protecting its colours at mip level 2](/blog/blender-palette-atlas-2px-gutters/).
Set the margin in pixels, state the resolution you set it for, and let the
packer win back whatever is left. In that order.

And then there is Dynamic Tiles, which I like and would turn off. Letting the
packer choose the UDIM count is obviously right for film, where another tile is
another file and the pipeline shrugs. In games, tile count is not a result. It
is a budget somebody committed to in a technical design document, and a tool
that quietly makes it four is a tool that quietly made a decision above its pay
grade.

It has been the best packer in Blender for years and I would still buy it.
I would just read the device list as what it is: a line that ends in a slightly
smaller texture bill, paid by whoever ships the asset.
