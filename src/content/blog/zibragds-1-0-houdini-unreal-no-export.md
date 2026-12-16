---
title: "ZibraGDS 1.0: no export from Houdini to Unreal"
date: 2026-12-15
category: 3D
excerpt: Zibra's 1.0 adds Compress and Decompress nodes inside Houdini, so a .gdsm cache plays in Unreal with no export step. Rigid bodies now store as transforms.
cover: /img/blog/zibragds-1-0-houdini-unreal-no-export/shot-01.jpg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/zibragds-1-0-tackles-the-handoff-between-houdini-and-unreal-engine/
  - outlet: CG Channel
    url: https://www.cgchannel.com/2026/12/film-quality-simulation-in-real-time-zibragds-1-0-debuts-at-siggraph-asia/
artistView:
  take: "Storing a rigid-body cache as transforms instead of re-written geometry is the fix everyone hand-rolls once and then maintains forever, and putting it behind two Houdini nodes is a better idea than the compression ratio on the box. The engine-version ceiling is where I would hesitate."
  works:
    - "Pipeline: the compress step lives in the Houdini graph, so the cache is a node output rather than a folder somebody exported on a Tuesday and named v3_final."
    - "Data model: rigid pieces as transforms is the honest description of what an RBD sim is — the geometry never deforms, only its matrices change."
  misses:
    - "Platform: Windows only, which writes off Linux farms, and farms are where sims are cached."
    - "Compatibility: a plugin pinned to Unreal 5.3 through 5.8 is buying into a branch Epic is already reworking underneath."
draft: true
---

A fractured building is cheap to simulate and expensive to keep. The sim runs
overnight, somebody signs it off, and then you look at what came out of it: a
geometry sequence in which every frame on disk carries a fresh copy of every
chunk of concrete, because the format has no notion that the chunks are the
same chunks in new positions. Four hundred pieces across three hundred frames
and the cache is holding a hundred and twenty thousand meshes that are, between
them, four hundred meshes and a pile of matrices.

That is the hole Zibra AI has been digging at for a couple of years, first with
ZibraVDB for volumes and then with ZibraGDS for animated geometry. ZibraGDS
1.0 is the first release they are calling long-term support, and the headline
change is that the compression step now lives inside Houdini rather than beside
it.

## What 1.0 puts in the graph

<figure>
  <img src="/img/blog/zibragds-1-0-houdini-unreal-no-export/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Creative Commons photographs of controlled demolition, via Wikimedia Commons</figcaption>
</figure>

Two new nodes, Compress and Decompress, reading and writing Zibra's `.gdsm`
format. A sequence compressed in Houdini plays back in Unreal Engine without a
separate export, which means the cache stops being a folder on a share and
becomes an output of the graph that produced it. Anyone who has chased a
destruction shot through three rounds of notes knows which of those two things
breaks.

The numbers Zibra is quoting against version 0.7 are up to five times faster
compression and up to three times faster decompression, and up to 92% off
animated geometry, a figure the company has used since the October 2025 alpha.
Those are all vendor figures. The Unreal plugin covers 5.3 to 5.8, the Houdini
side covers Houdini 20 to 22, and both are Windows only. Licensing is per seat.
Zibra also says files written by 1.0 will open in later releases, which is what
"long-term support" is meant to buy and is a promise rather than a property.

Even the release date has two answers. CG Channel's December piece puts the
Windows launch at 4 December 2026 and ties the debut to SIGGRAPH Asia; Zibra's
own announcement went out on 11 December calling it out now. I have not found
anywhere that reconciles the two, and the December CG Channel article is marked
as written by Zibra AI rather than by its own staff, so treat the specifics in
it as the company speaking.

## The transform thing is worth more than the ratio

Buried in the feature list is the change that will matter on a Monday: rigid
pieces can be stored as transforms instead of repeated geometry.

This is what an RBD sim is. A fracture solve does not deform anything — it
decides where each shard goes and how it is oriented, and the shard itself is
the same triangles it was at frame one. Every studio works this out eventually
and writes its own exporter that bakes the pieces once and streams a transform
track per piece, and that exporter then becomes somebody's unpaid second job for
five years. Having it as a node is a small thing that removes a recurring one.

It also stacks neatly with the other half of the problem, which is getting
detail into a sim you are no longer allowed to re-run. Jae Jun Yi's multi-layered
RBD workflow was about [adding a second fracture that inherits motion a director
has already approved](/blog/houdini-layered-rbd-fracture-approved-sim/) — more
pieces, same signed-off motion. More pieces is exactly the direction that makes
a geometry cache unshippable. One technique argues for raising the piece count;
this one argues the count no longer has to be paid for frame by frame.

## Where I would hold off

The Unreal range is the thing I keep looking at. 5.3 to 5.8 is a generous
window across the 5.x branch, and it is also a branch whose successor is being
rebuilt in public: [Unreal Engine 6 drops Blueprints and the Actor Gameplay
Framework](/blog/unreal-engine-6-drops-blueprints/), Early Access included.
A plugin whose value is that your cache keeps opening is making a long promise
about a format while sitting on a runtime that has a cliff in front of it. The
format outliving the plugin is the useful outcome; nothing in the announcement
says what the plugin's UE6 story is.

Windows only is the other one. Compression is a batch job, batch jobs run on the
farm, and a lot of farms are Linux. If the compress node has to run on an
artist's box, the saving on disk is partly paid back in somebody's afternoon.

Volumes went this way already, with ZibraVDB quoting up to 98% off OpenVDB, and
animated geometry was always going to follow. What 1.0 adds is the part a pipeline person cares about:
the compression is in the graph, and the thing crossing the boundary between
Houdini and Unreal is a file somebody's node wrote rather than a file somebody
remembered to write.
