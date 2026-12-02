---
title: "Flo-Dynamics: GPU physics in Blender, Nvidia only"
date: 2026-12-02
category: 3D
excerpt: Nine solvers in one node graph, baked out to USD or OpenVDB so render nodes never need the add-on installed. It wants a CUDA card and Blender 5.2.
cover: /img/blog/flo-dynamics-blender-gpu-multiphysics/cover.svg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/blender-gets-new-node-based-multiphysics-simulation-framework
  - outlet: CG Channel
    url: https://www.cgchannel.com/2026/12/check-out-neat-new-blender-multiphysics-add-on-flo-dynamics/
  - outlet: Superhive (product listing)
    url: https://superhivemarket.com/products/flo-dynamics
artistView:
  take: "Nine solvers behind one node graph is the Houdini-shaped answer to a problem Blender has had for years, and the export list says it was built by someone who has shipped work rather than demos. The hardware requirement is the whole argument against it."
  works:
    - "Pipeline: baking to USD and OpenVDB means the sim leaves as data, so a render node never needs the add-on or a seat of it. This is the step most Blender add-ons skip."
    - "Simulation: one graph covering cloth, rigid bodies, smoke, liquids and granular material is the only way effects get to interact. Blender's own systems cannot see each other."
    - "Workflow: running the solve in a separate process keeps the interface alive while it cooks, which is the difference between a bake you supervise and a bake you wait out."
  misses:
    - "Hardware: CUDA only, Windows and Linux only. Every Mac artist and everyone on AMD is outside this, on a platform whose selling point is that it runs on what you already own."
    - "Scope: MPM sand and snow are the solvers that eat VRAM, and a card at the stated floor will meet that ceiling long before the node graph runs out of ideas."
draft: true
---

**Flo-Dynamics** went on sale on 1 December 2026 — a node-based simulation
add-on for Blender carrying nine solvers, all of them running on the GPU. It
comes from Stx VFX — Theodor Flo-Groeneboom — and before it
was a product it was an in-house tool at the Norwegian studio Rebel Unit.

That origin shows up in the export list, which is where I would look first on
any simulation tool.

## The bake is the part that matters

A finished solve writes out to USD or OpenVDB. Nothing else about the add-on
tells you as much as that one line.

A simulation add-on that keeps its results in its own format
needs itself installed on every machine that renders the shot. Put that on a
farm and you are negotiating licences per node, or building a render image
nobody else maintains, or discovering at 2am that the box which picked up frame
840 does not have the plugin and has quietly rendered an empty volume. Most
Blender physics add-ons live exactly there. They are brilliant on one
workstation and useless past it.

Cache to VDB and the sim stops being a plugin's private business. It becomes
geometry and voxels that Cycles, Karma, Arnold and anything else can read. The
farm needs no add-on, the lighter down the hall needs no add-on, and the thing
survives the project it was made for. You only build that if you have been
burned by not having it.

## Nine solvers, one graph

The solver list, per CG Channel's write-up: XPBD for cloth, soft bodies,
particles and particle-based fluids; a rigid-body solver for destruction; a
sparse grid solver for smoke and fire; FLIP and SPH for liquids; and MPM for
sand and snow.

Take a breath at that last one. Material Point Method is how you get sand that
packs and shears and snow that compresses instead of behaving like wet cement,
and it is not something a Blender artist has had without leaving Blender.

What makes that count useful is that all nine share one graph. Think about what
Blender gives you today. Smoke and fire go through Mantaflow, on the
CPU, with its own cache directory and its own bake button. Cloth is a modifier.
Rigid bodies run through Bullet in a scene-level world. Particles are a third
thing again. Each one has its own panel, its own cache, its own idea of what a
frame range is — and crucially, none of them can see the others. You cannot
have a cloth flag that reacts to the smoke you simulated, because the two
systems have no shared step to talk in.

One graph fixes that by definition. The demo CG Channel embedded makes the
point in the most direct way available: rigid bodies knocking down sand
castles, then water coming in and washing them away. Three solvers, one scene,
each one feeding the next.

## Out of process, which is a working-day decision

The solve runs on the GPU in a separate process, so Blender stays responsive
while it cooks.

Anyone who has baked a Mantaflow
domain of any size knows the pattern — hit bake, watch the progress bar, go and
do something else because the interface has stopped being an interface. A solve
in its own process is a solve you can supervise. You keep scrubbing, keep
adjusting the thing downstream, keep working. Over a week of iteration that is
hours.

It is also the honest architecture for a GPU tool. Blender's own dependency
graph was not built to host a CUDA solver politely, and pretending otherwise is
how add-ons end up crashing the application they live in.

## What it costs, and who it locks out

Nvidia only. CUDA, driver 550 or newer, and CG Channel puts the practical floor
at an RTX 30 series card. Windows and Linux, 64-bit. Blender 5.2 or later.

Read that list again with a studio in mind. Every artist on a Mac is out. Every
artist on AMD is out, which in 2026 is not a rounding error. And the version
floor lands on the LTS most people are sensibly parked on — I went through
[what 5.2 LTS changed and what it did not](/blog/blender-5-2-lts-what-changed/)
in August, and physics did not feature in it. Blender's own answer here
has been simulation zones in Geometry Nodes: a framework for writing your own
solver, which is a generous thing to hand an artist and a slow way to get a
sand sim.

So a hole stayed open, and the market filled it. That is the same shape as
[the free add-on that now runs a MetaHuman face rig inside Blender](/blog/metahuman-blender-riglogic-face-rig/),
which I wrote about yesterday — except that one costs nothing and has a licence
question hanging over it, and this one costs money and has a hardware question
instead. Pick your friction.

Pricing on the Superhive listing runs $99 for one artist, $199 for a team of up
to five, and $999 for a studio licence covering unlimited artists at one
facility, as a one-time purchase. A price field elsewhere on the same page reads 120, which does not
match any of those tiers, so treat the number you see at checkout as the real
one.

There is a free demo with every node, solver and example in it. Reports
disagree on what it will let you do with the result: the listing describes no
size limit, while one write-up says the demo cannot bake to USD or OpenVDB and
hands back geometry only. Given that the bake is the reason to take the tool
seriously, that is the first thing to check before you spend an evening on it.

## Unconfirmed

I have not run it. Everything above is read from the listing, from 80 Level and
CG Channel's coverage, and from the demo footage they published.

Open questions, honestly: how any of the nine solvers behave at production
resolution rather than demo scale, what the VRAM ceiling looks like on an 8GB
or 12GB card once MPM is involved, whether the USD bake round-trips cleanly
into other renderers, and whether a small vendor can keep nine solvers
current against Blender's release cadence. Ask again in six months.
