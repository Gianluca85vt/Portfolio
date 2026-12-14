---
title: Helldivers 2 concept art is a Blender blockout
date: 2026-12-14
category: 3D
excerpt: Arrowhead's concept artist models in Blender before he draws anything. The sketch comes after, and the blockout goes straight into an abandoned engine.
cover: /img/blog/helldivers-2-concept-art-blender-blockout/shot-01.jpg
sources:
  - outlet: Blender
    url: https://www.blender.org/user-stories/customised-blender-workflow-for-game-assets-at-arrowhead/
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/12/13/blender-org-user-story-a-customised-blender-workflow-for-game-assets-at-arrowhead/
  - outlet: CG Channel
    url: https://www.cgchannel.com/2026/02/arrowhead-game-studios-backs-the-blender-development-fund/
artistView:
  take: "Concept art at Arrowhead is production geometry with the drawing added afterwards, which is a pipeline decision wearing the costume of a personal preference. On an engine nobody supports any more, every hand-off you delete is one you no longer have to maintain yourself."
  works:
    - "Shape language: settling scale and proportion in a viewport, next to a human reference, catches the errors a drawing is best at hiding. The markings go on once the volumes are already right."
    - "Pipeline: pushing the blockout into Stingray to judge it in real time puts the shipping lighting and camera in charge of the form, instead of a presentation render nobody opens twice."
  misses:
    - "Tooling: a fast path built on one artist's personal hotkeys and Python scripts leaves the studio owning the output and not the method."
draft: true
---

Christian Forsgren is a concept artist at Arrowhead Game Studios, and he mostly
does not draw. The user story Blender published on 7 December 2026 lays out his
approach to the job: open Blender, build the thing, leave the drawing until
there is something to draw on top of. BlenderNation picked it up on 13 December,
which is how most people found it.

That order sounds backwards for a concept role. It is the most sensible thing in
the whole write-up.

## Why the sketch comes second

<figure>
  <img src="/img/blog/helldivers-2-concept-art-blender-blockout/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Arrowhead Game Studios, via the official Steam page</figcaption>
</figure>

Look at what Forsgren is deciding in that first pass: scale reference,
materials, shape language. All three live in space. A drawing can be wrong about every one of them and still look terrific —
that is most of what drawing *is*, a controlled lie about volume that reads
correctly from one chosen angle. Stand a rifle next to a human in a viewport and
the proportions either work or they do not. You find out in four seconds. The
alternative is finding out weeks later, once somebody downstream has already
built the thing twice.

The 2D work arrives after the forms exist: colour, yellow stripes, Helldivers
logos, markings. Forsgren's reason for those is that they are doing a job rather
than decorating — they convey scale and make the object seem functional.
Stencilled text on a crate tells you how big the crate is. Real industrial
hardware is labelled that way for exactly that reason. The trick only lands if
the thing underneath is already the right size.

## The engine at the end of the pipe

Forsgren's blockout does not stop at a nice render. It gets refined —
functionality, materials, finish — and pushed into Arrowhead's engine to be
looked at in real time.

That engine is Autodesk Stingray. Autodesk walked away from it years ago.
Arrowhead has said in public that building Helldivers 2 on Stingray gave the team
trouble early on. Nobody is maintaining the bridge between Blender and that
engine, because there is nobody left to maintain it.

So Arrowhead built the bridge itself: custom exporters and importers, in-house.
Somebody there owns that code. Every studio living on an unsupported engine ends up writing that layer, and the
layer is the most expensive thing in the building to keep breathing, because no
outsider will ever fix it for you. Jagex is in the same position for the same
reason — [rebuilding RuneScape's renderer on Vulkan while refusing to let the
look change](/blog/runescape-vulkan-the-look-must-not-change/) is what happens
when an old engine has accumulated a shape the art now depends on.

Which turns "fewer hand-offs" from a nice phrase into arithmetic. A hand-off is
a place where data crosses a tool boundary, and on an in-house bridge every
crossing is one somebody on payroll has to keep working. Let the concept artist
make the geometry decisions and the drawing-to-model crossing stops existing. One
boundary, gone. That is one less thing to repair the next time an exporter API moves underneath
you. Materials are the usual casualty of these trips, which is why
[materials surviving a re-sync between two packages](/blog/fusion-to-blender-bridge-materials-resync/)
is still something worth writing a piece about.

## The scripts belong to him, not to the studio

The detail I keep turning over is that the setup is personal. Forsgren describes
a workflow running on hotkeys and Python scripts he has built and gathered over
time, and Arrowhead's line is that artists pick their own tools — only the
engine-bridging tools are shared across the team.

I have mixed feelings about that, and I would say so to anyone running an art
department. For the artist it is plainly good. A keymap you built yourself beats
any studio standard for speed, and concept work pays for speed far more than it
pays for consistency. It is also a bus factor with a name attached. When the
fast path through a pipeline lives in one person's scripts folder, the studio
owns the output and not the method.

Worth flagging for anyone who goes looking: the case study attached to the user
story is a mobile oil rig vehicle, not a gun. Creative Bloq's piece from about
six weeks earlier framed the same workflow around hardware from the Scope of
Authority Warbond — the one with the sniper rifles, ghillie armour and mine
grenades. Vehicle or rifle, the method does not change. The vehicle is the
better demonstration, because scale mistakes on something that big cannot be
hidden.

## Paying for the tool

Arrowhead became a **Gold corporate member of the Blender Development Fund in
February 2026**, which commits it to at least €30,000 a year. Blender sits in
its art department alongside Maya, ZBrush and Substance 3D Painter — a line item
among other line items.

Thirty thousand euro is not much money set against a game that sold what
Helldivers 2 sold. It is a great deal of money compared with what most studios
pay for the open-source software holding their pipeline up, which is nothing.
