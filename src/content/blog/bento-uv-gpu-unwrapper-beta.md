---
title: "Bento UV: a GPU unwrapper for 20M-tri meshes"
date: 2026-12-10
category: 3D
excerpt: Bento UV runs SLIM and ARAP on the GPU, which is the only way a 20-million-triangle scan relaxes while you watch. Free beta until 15 January 2027.
cover: /img/blog/bento-uv-gpu-unwrapper-beta/video-thumb.jpg
sources:
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/12/08/bento-uv-standalone-gpu-uv-unwrapper-packer-with-a-1-click-blender-bridge-free-open-beta/
  - outlet: Polycount
    url: https://polycount.com/discussion/239616/open-beta-bento-uv-standalone-gpu-uv-unwrapper-packer-live-bridges-blender-maya-3ds-max-zbrush
artistView:
  take: "Putting a parameterisation solver on the GPU is the obvious move that nobody shipped for years, because the hard part was never the maths — it was making an interactive editor survive a mesh that does not fit the assumptions every UV window was written against. Bento is a solo developer betting that the assumption worth breaking is the triangle budget."
  works:
    - "Pipeline: live bridges to Blender, Maya, 3ds Max and ZBrush mean the dense mesh never has to be written to disk as an intermediate, which is where half the time on a scan actually goes."
    - "Scope: it does seams, relax and packing, and stops. A tool that refuses to also be a modeller is a tool that can be fast."
    - "Licensing: commercial use permitted during a free beta is the right call for a tool that has to be proven on real production meshes before anyone trusts it with a deadline."
  misses:
    - "Verification: every performance claim here is the developer's own, measured on the developer's own hardware. As of 10 December nobody outside the project has benchmarked it against RizomUV or Blender's own unwrap."
    - "Risk: an unsigned build from a single developer, which phones home every few days to check a beta expiry date and becomes a paid product at v1.0 on terms nobody has seen yet. That is three separate things a studio's IT department will want to talk about."
    - "Platforms: Windows and Linux, and the beta download that has actually been announced is the Windows one. A Mac-based texturing artist is not in this conversation."
draft: true
---

Only BlenderNation has covered this so far; the specifics below come from the
developer's own announcement and site, and no independent benchmark exists yet.

A UV relax is a solve. That single word is the whole reason the operation falls
apart on a dense mesh, and it is worth sitting with before looking at any tool
that claims to have fixed it.

ARAP and SLIM — two of the standard solvers behind a modern unwrap, and Blender
ships a SLIM-based unwrap mode itself — are iterative optimisers. They look at
the whole sheet at once, measure how badly every triangle is being stretched
against the shape it has in 3D, nudge every vertex to bring the total error
down, and then do the entire thing again. And again, until the error stops
dropping by an amount worth another pass.

So the cost per iteration tracks the vertex count, and a knottier mesh needs
more iterations to settle. Two curves pointing the same direction. On a fifty
thousand triangle game asset the answer arrives while your hand is still on the
mouse. On a twelve million triangle photogrammetry scan you get a progress bar.
On twenty million you get to go and make coffee, assuming the application has
not run out of address space and taken your scene with it.

Every vertex inside one of those iterations can be evaluated without knowing
what happened to any other vertex in the same pass. That is the textbook
description of work that belongs on a GPU, and it has been sitting there,
unclaimed, for about as long as artists have been complaining about UV times.

## What is actually shipping

Bento UV is a standalone UV unwrapper and packer, written in C++20 by Oleksandr
Matviichuk, trading as AlexAGC Tools. One developer. The feature list is
narrow on purpose: GPU-accelerated Live SLIM and ARAP relax, a Live Wire tool
for drawing seams, a Rectify operation for straightening trim strips, and a
packer that handles concave islands rather than hiding them inside their
bounding boxes.

The number in the announcement is twenty million triangles, as a stress test
rather than a hard ceiling, and the ArtStation page for the project frames the
whole thing as built for meshes above ten million. Those are the two figures
the developer has published. Nobody else has measured anything.

<figure>
  <button class="video-embed" data-video="ejWD5uFMV1g" data-title="Bento UV — GPU Accelerated UV Unwrapper & Packer" type="button">
    <img src="/img/blog/bento-uv-gpu-unwrapper-beta/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from the Bento UV demo video" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>The developer's own walkthrough, linked from the Polycount beta announcement. It is a vendor demo on vendor hardware, so read the responsiveness on screen as a best case rather than a benchmark.</figcaption>
</figure>

The bridges are the part a pipeline person will look at first. One click each
to Blender 3.0 and up, Maya, 3ds Max, and ZBrush over GoZ. Sending geometry
across a live bridge instead of writing an FBX, importing it, unwrapping,
exporting, and re-importing is not a convenience on a mesh this size. It is the
difference between a round trip measured in seconds and one measured in
gigabytes written twice to a disk that is already the slowest thing in the room.

Windows and Linux, per the site. The announced beta build is Windows. It is
free to download and free for commercial work until 15 January 2027, after
which the beta expires and v1.0 arrives as a paid product. The build is
unsigned, so SmartScreen will do its unrecognised-app routine, and the
otherwise offline-first app needs a brief connection every few days to check
that expiry date.

## Why this tool exists now

Two things happened to the meshes arriving in pipelines, and neither of them
was anybody deciding to make UV work harder.

Scanning got cheap and sculpting got unbounded. The input to a game or film
asset is now routinely a photogrammetry capture or a multi-million-triangle
sculpt, and the two chores standing between that and something a texture artist
can use are retopology and UVs. The retopology side has had a loud few years —
there is now [an addon that reads the mesh and picks the retopology algorithm
for you](/blog/quadify-ultra-ml-retopology-blender-5/) — while the UV side
mostly got faster packers bolted onto solvers designed when a hero asset was
thirty thousand triangles.

The other thing is Nanite. Virtualised geometry took LOD authoring off the
artist's desk, which means the high-poly mesh is increasingly the shipping mesh
rather than a source file you bake down from and then delete. It did nothing
whatsoever about UVs, because a texture still needs somewhere to live. So the
mesh that used to get decimated to something a UV editor could open now arrives
at the UV editor at full density, and expects to leave that way.

There is a split underneath all of this that the field keeps rediscovering.
Where a seam goes is a judgement — about where a texture artist will be
painting, about what the strap hides, about which face deserves more of the
sheet. Everything downstream of that decision is arithmetic. RizomUV 2027 drew
the same line and ran in the other direction with it, concluding that
[the unwrap-and-pack half of UV work can finally live on a
farm](/blog/rizomuv-2027-headless-mode-python/). Bento's answer is to keep that
half at the desk and make it fast enough to stay interactive.

Both can be right. A farm job is what you want for four hundred props. A
real-time relax is what you want for the one hero asset you are arguing about
with an art director, where the whole value is seeing the stretch move as you
drag the seam.

What would settle it is somebody timing all three — Bento, RizomUV, a plain
Blender unwrap — on the same ten million triangle scan, on hardware they did
not choose. Until then this is a promising solo project with a free licence and
an expiry date, which is a reasonable thing to install on a machine that is not
holding a deadline.
