---
title: "Rumba 3.0 can rig characters without Maya"
date: 2026-12-25
category: 3D
excerpt: Rumba's rigs used to be built in Maya and shipped across with mtorba. Version 3.0 builds them in Rumba, and the Unreal link is a geometry cache, not a rig.
cover: /img/blog/rumba-3-0-rigging-leaves-maya/shot-01.jpg
sources:
  - outlet: CG Channel
    url: https://www.cgchannel.com/2026/12/mercenaries-engineering-adds-character-rigging-to-rumba-3-0/
  - outlet: Digital Production
    url: https://digitalproduction.com/2026/12/17/rumba-3-0-procedural-rigging-unreal-live-link/
artistView:
  take: "Rumba spent six years as the fast seat you added to a Maya pipeline, and the rig always arrived from somewhere else. Building rigs in the same application the animators sit in removes the slowest hop in character work, which is the trip a broken control takes back to the department that made it. The Unreal side is less than it sounds, because what crosses is baked geometry."
  works:
    - "Round trips: a rig fix and the animation it breaks now live in one scene. No re-export, no re-sync across every shot that references the character."
    - "Node editor and rig templates: procedural rigging that is readable as a graph is rigging another artist can inherit, which is most of what a studio needs from a rigging framework."
    - "mtorba still growing: maths nodes, colour correction, skinning and curve nodes mean Maya rigs keep coming across. Optional is a better word than replaced."
  misses:
    - "Unreal Live Link, beta: it writes a Geometry Cache. The engine gets deformed meshes, not controls, so there is nothing to adjust on the far side."
    - "Windows and Linux only. Anyone animating on a Mac is still outside this conversation."
    - "A rigging framework with no rig library is a blank node graph. The Ramon Arango partnership exists because of that gap, and it is a Gumroad shop rather than shipped content."
draft: true
---

For six years the sentence that defined Rumba was about Maya. You rigged the
character in Maya, exported it through a plugin called mtorba, and animated it
in Rumba because Rumba's playback was fast and its graph editor did not fight
you. It was a second seat in somebody else's pipeline, and Mercenaries
Engineering never pretended otherwise.

Rumba 3.0 changes which half of that sentence is load-bearing. The release
brings a modular procedural rigging framework into the animation workspace, so
the rig is built where it is used. Digital Production covered it on 17 December
2026, CG Channel on 24 December, and the product listing says available now, on
Windows and Linux.

## Why the rig living somewhere else costs so much

Take the thing that happens on every show. An animator is forty shots deep,
finds that a shoulder control collapses past a certain rotation, and files it.
The fix is not hard. Getting the fix back into the work is.

Somebody opens the rig in Maya. They change the node. They re-export through
mtorba. Then every scene that references that character has to pick up the new
version, and every piece of animation already sitting on the old controls has
to survive the swap. Sometimes it does. When a control's name or hierarchy
moved, it does not, and an animator loses a day re-keying something that
already looked right.

<figure>
  <button class="video-embed" data-video="YaurMIoZD-s" data-title="Rumba 1.0 - Maya to Rumba" type="button">
    <img src="/img/blog/rumba-3-0-rigging-leaves-maya/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Rumba Animation's Maya to Rumba walkthrough" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>Mercenaries Engineering's own Maya-to-Rumba walkthrough, on the Rumba Animation channel. This is the export-and-sync loop that 3.0 is built to make optional.</figcaption>
</figure>

I have unpicked enough of those round trips to know that the cost is almost
never the rigging. It is the distance between the two applications, and the
fact that nobody can see both ends at once. Put the rig graph in the same scene
as the animation and the loop closes. That is the whole argument for 3.0, and
it is a good one.

What is in the framework, as reported from the beta announcement: a visual node
editor, a node library folded into the existing Library panel, layered
reference editing with a viewer of its own, rig templates and examples, and
vertex-level selection for sculpting. Reference editing in layers is the
unglamorous one and probably the one riggers will care about, because it is how
a studio override sits on top of a vendor rig without forking it.

## The Unreal part is smaller than the headline

Rumba 3.0 also ships an Unreal Engine Live Link, labelled beta, and an Unreal
Geometry Cache path. Read what crosses the wire. Per Digital Production's
account, the Unreal side receives geometry — controller animation and
shot-specific deformation baked down into cached meshes — and does not
reproduce the source rig. One way. Look, do not touch.

For layout, lighting and cinematics that is fine; it is what a geometry cache
is for, and it is honest about being a review path rather than an authoring
one. But it is a different thing from a rig that runs in the host application,
and the difference matters if you were hoping to nudge a pose in-engine. Epic's
own RigLogic went the other way: put on GitHub under MIT, and now free Blender
add-ons [evaluate a MetaHuman face the way Unreal does](/blog/metahuman-blender-riglogic-face-rig/),
with the solver itself running on the far side. Rumba is sending frames. For a beta that is a reasonable place to start,
and worth knowing before you plan a shot around it.

Meanwhile mtorba is still being extended — more Maya nodes covered, including
mathematical operations, colour correction, skinning and curve functionality.
Which tells you the plan. Maya rigs keep arriving for the studios whose asset
library is thirty characters deep and is not being rebuilt for anybody.

## The empty library problem

A rigging framework with no rigs in it is a node graph and a tutorial. Every
tool that has tried this hits the same wall: animators will not learn a new
application on a character they have to build first.

So Mercenaries Engineering has partnered with the rigging artist Ramon Arango,
whose M-rigs are to be sold to Rumba users through his Gumroad shop. Sold, and
through a third-party storefront, which is a smaller commitment than shipping a
library. It does at least mean there will be something to animate on in week
one. [The rig is where the money goes](/blog/wow-forever-classic-models-rig/) on
any character show, and a tool asking for the rigging department's time needs an
answer to what they rig first.

## What it costs, as far as anyone will say

Here the reporting thins out. The current coverage describes a free
non-commercial licence alongside commercial plans and perpetual licensing
options. The last figures I can date are from February 2023, when CG Channel
put Rumba on rental only — Freelance at €200 a year, one per facility or
project, Studio at €600 — so perpetual licensing, if that is what it is now,
would be a real change in how the thing is sold. I could not confirm current
commercial pricing from the vendor; both Mercenaries Engineering hosts were
unreachable from here. Treat the 2023 numbers as history rather than as the
price list.

Windows and Linux, no macOS. For feature animation and VFX that is the normal
shape of a farm and nobody will blink. It does draw the boundary of who this
release is for, and it is the same boundary Rumba has always had: studios, with
a Maya pipeline behind them, looking for somewhere faster to put the animators.
The change is that the riggers can now come too.

---

*Release details, the rigging feature list, the Unreal Geometry Cache behaviour
and the Arango partnership as reported by CG Channel and Digital Production;
both were read in syndication and in search, as the publishers' pages and
Mercenaries Engineering's own site are unreachable from the writing
environment. The 2023 licence figures are CG Channel's, from its Rumba 1.2
coverage, and are not confirmed as current. Mercenaries Engineering publishes no
downloadable press kit, so the character-rig artwork here is a stand-in: free-licence
Blender Foundation work from the Sintel open movie, via Wikimedia Commons. None of it
shows Rumba.*
