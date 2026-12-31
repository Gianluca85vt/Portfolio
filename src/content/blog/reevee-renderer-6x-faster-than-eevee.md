---
title: Reevee renders 6x faster than EEVEE on a Mac
date: 2026-12-31
category: 3D
excerpt: Chris Weiler's Reevee beat EEVEE 6.1x on an 11,242-frame film. Its limitations list shows precisely which features that speed was bought with.
cover: /img/blog/reevee-renderer-6x-faster-than-eevee/shot-01.jpg
sources:
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/12/30/reevee-a-new-renderer-written-in-rust-and-metal/
  - outlet: Reevee project repository (primary)
    url: https://github.com/Lacuno/reevee
artistView:
  take: "A renderer that drops volumes, hair, subsurface and caustics is not a general renderer, and Reevee does not pretend otherwise. What it is instead is an architectural animation renderer with the scope narrowed until the frame time fits in a working day, and the README publishes the bill in full."
  works:
    - "Rendering: 0.24s a frame at 1440p with 16 samples is batch-render territory, and the per-frame figure is the one that matters to anyone who has waited on an 87-shot queue overnight."
    - "Documentation: the limitations list names what breaks and where, down to thin bright edges behind glass flickering as single dots. Honest failure documentation is rarer in commercial renderers than in this one."
  misses:
    - "Lighting: rooms landing 12 to 14% darker than a Cycles reference at three bounces is a matching problem, and anyone cutting Reevee shots against Cycles shots will be grading the difference out by hand."
    - "Shading: point and spot lamps render invisible, where EEVEE and Cycles both draw them as bright balls. Practical lamps in shot are a staple of interior work, so that one is felt immediately."
draft: true
---

*Only BlenderNation has covered this so far. Everything below the first section
is read from the project's own repository and release notes rather than from a
second outlet.*

Chris Weiler put the first release of Reevee out on **24 December 2026** and
shipped three more versions inside the next six days — 0.1.1 on the 26th, 0.1.2
on the 27th, 0.1.3 on the 30th. BlenderNation picked it up on the 30th and
flagged it, correctly, as a non-Blender story: Reevee is an independent renderer
that happens to take Blender scenes, written in Rust and Metal, running only on
Macs with Apple chips.

The headline number is the one everybody has quoted. On his own film — a house
being built, 87 shots, **11,242 frames at 2560x1440, 16 samples a pixel**, on an
M3 Max with a 40-core GPU and 48 GB — EEVEE in Blender 5.2.2 took **4 hours 29
minutes**. Reevee took **44.2 minutes**. That is 1.43 seconds a frame against
0.24, and 6.1x.

Turn on the experimental `--tween 16` flag and it drops to 26.1 minutes, 10.3x.

## What the number is measuring

<figure>
  <img src="/img/blog/reevee-renderer-6x-faster-than-eevee/shot-01.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Chris Weiler, from the Reevee project's own documentation (github.com/Lacuno/reevee, MIT)</figcaption>
</figure>

Weiler is unusually careful about this, and the caveats are in the README rather
than buried in a footnote. Both Reevee runs used `reevee film`, which draws two
shots at once and wants the full 48 GB; EEVEE ran as a single process. Blender's
export step is not counted in the total. The runs happened on 23 and 24 December
2026, EEVEE once and Reevee-without-tween once. Eight of the 87 shots were
slightly older scene versions. On a machine with less memory Reevee falls back to
one shot at a time, which cost 15% more time across eleven shots.

So the comparison is a well-fed Reevee against a single-process EEVEE, on one
film, on one Mac, measured once. Weiler says so. He also offers a per-shot pair
from an earlier build that holds up on its own: 158 seconds in EEVEE against 19
in Reevee, and 225 against 24, with export time pushing those to 35 and 81.

A 6x on one film is a claim about one film. The per-frame figure is the part
worth carrying around, because 0.24 seconds a frame at 1440p is the difference
between an overnight queue and a coffee.

## The limitations list is the interesting document

Read the unsupported list and the shape of the thing comes clear. No volumes. No
hair. No subsurface scattering. No caustics. No displacement. No motion blur on
moving objects — the camera gets it, nothing else does. Point and spot lamps
render invisible where EEVEE and Cycles draw them as bright balls. Material nodes
it does not recognise stop the render outright with an error naming the material
and the node, as do materials reading more than four attributes.

That is a renderer for buildings. Hair, skin and smoke are the three expensive
things in character and effects work, and all three are gone. Weiler makes
animated films about houses going up, and he has written the renderer those
films need, which is a reasonable thing to do and a very specific thing to ship.

Speed in rendering is nearly always bought by narrowing what the renderer has to
be correct about. What is unusual here is that the bill is itemised. The README
runs to a long list of partial behaviours, and they are the sort of thing most
vendors would call a known issue and leave at that: flat panes of glass show what
is behind them straight through rather than bending it, procedural noise matches
Blender's character but puts the spots in different places, trees with many
leaves can come out with white crowns, a very bright edge thinner than a pixel
behind glass can flicker as single bright dots.

## Rooms, guessed

My favourite entry is the room handling, because it is the kind of shortcut you
only find by having one specific job.

Reevee works out which meshes are rooms and lights their interiors accordingly. A
closed mesh gets interior light only if a camera stands inside it, or if one of
its faces is glass, transparent or single-sided. Any other closed shell gets no
interior light at all. The log names every mesh it decided to treat as a room, so
when a hallway comes back black you can at least see what the renderer thought it
was looking at.

Set against a Cycles reference at the default three bounces, rooms come out 12 to
14% darker. `--bounces` raises that at a cost. Rooms lit only by small glowing
objects look mottled and darker again; lamps placed in the scene give smooth
light.

None of that would survive in a renderer meant for everyone. In a pipeline where
every shot is an interior or an exterior of a building you modelled yourself, it
is a sensible guess with a log line attached.

## The tween flag

`--tween 16` is the one I would want to test before trusting. It fully draws
every sixteenth frame and fills the fifteen in between from their neighbours —
temporal interpolation moved down into the renderer rather than bolted on in
comp. Against the same film rendered without it, Weiler reports that edges and
soft shadows on moving objects can differ slightly, and that a few frames lose a
thin line or a small piece of a reflection. Objects moving behind two or more
panes of glass, or behind a half-clear surface, can lose pieces or show patches.

It is off by default, and it is labelled experimental in the README, which is
where it belongs. Sixteen is a large stride. On a slow architectural pan it is
probably invisible; on anything with a fast object crossing frame it is a
grading problem waiting to happen. That said, the whole point of a 10.3x is that
you can render it both ways and look.

## Where it sits

Reevee needs [Blender 5.2, the LTS release from August](/blog/blender-5-2-lts-what-changed/),
macOS 15 or later and an Apple chip. Weiler has tested on exactly one machine, an
M3 Max; M1 and M2 should work with slower ray tracing and nobody has confirmed
it. Memory is the real gate — one shot peaks as high as 16 GB and two at once up
to 32 GB, so a 16 GB Mac cannot do the largest shots at 1440p. Version 0.1.1 cut
memory use by up to 40% in large scenes, which suggests there is more to come
from that direction.

The code is MIT, except the exporter and add-on folders, which touch Blender's
Python API and are therefore GPL-3.0-or-later. He calls it a drop-in replacement
for EEVEE on Hacker News, which is true in the narrow sense that you install an
add-on, pick Reevee in Render properties and press F12 — though the 3D viewport
still shows you EEVEE's output while Reevee writes the real frames to disk.

This is the second small tool in a fortnight to take a slice out of a large
application's job and do that slice properly. [Rumba 3.0 moved procedural
rigging out of Maya](/blog/rumba-3-0-rigging-leaves-maya/) and into the
animation application a fortnight ago, on the same logic: pick one part of the
pipeline, understand it better than the generalist does, accept that you are not
replacing the generalist. Reevee goes further, because one person wrote it over a
Christmas week and the version number is still 0.1.

Four releases in seven days is a cadence nobody sustains. It is also what the
first week of a renderer looks like when the person writing it is the person
waiting on the frames.
