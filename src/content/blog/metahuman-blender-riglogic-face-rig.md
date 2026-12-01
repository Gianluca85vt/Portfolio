---
title: "MetaHuman in Blender: the face rig runs live"
date: 2026-12-01
category: 3D
excerpt: Epic put RigLogic on GitHub under MIT, and free Blender add-ons now evaluate a MetaHuman face the way Unreal does. The licence wording has not caught up.
cover: /img/blog/metahuman-blender-riglogic-face-rig/shot-01.jpg
sources:
  - outlet: BlenderNation
    url: https://www.blendernation.com/2026/11/30/metahuman-for-blender-a-free-add-on-with-a-live-metahuman-face-and-body-rig/
  - outlet: Epic Games (OpenRigLogic repository)
    url: https://github.com/EpicGames/OpenRigLogic
  - outlet: MetaHuman for Blender (project repository)
    url: https://github.com/kvriel/MetaHumanForBlender
artistView:
  take: "The MetaHuman face was always a solver problem, and Epic shipping the solver instead of another exporter is the right call. Opening it means an animator's keys in Blender land in Unreal unchanged, which is the only reason a DCC face rig is worth having at all."
  works:
    - "Pipeline: the same RigLogic code evaluating the same DNA at both ends removes the drift that made baked-blendshape MetaHuman rigs useless for real facial work."
    - "Licensing: MIT on the libraries, rather than a source-available carve-out, lets a GPL add-on and a commercial one both exist, which is why more than one Blender rig turned up inside a few months."
  misses:
    - "Round trip: the handoff is a DNA file, an FBX and an import script, so the character is reassembled rather than linked. A change upstream in Creator means doing the assembly again."
    - "Grooms: hair authored in Blender for Unreal's strand renderer gets previewed in Cycles, so the artist is judging a look the target engine will not reproduce."
    - "Maturity: the newer of the two add-ons went up with a single commit and almost no community around it, which is thin ground for a character you have to deliver."
draft: true
---

Import a MetaHuman head into Blender the obvious way and you get a corpse. The
topology is right. The maps are sitting in the folder next to it, correctly
named. Every joint in the facial skeleton is present and accounted for. And the
face does nothing, because the part that makes it move was never in the file.

That has been the situation since MetaHuman existed, and it is the reason every
"MetaHuman in Blender" tutorial for four years ended in a compromise — bake a
set of blendshapes, rebuild a control board by hand, accept that the version
you animate and the version that ships are two different characters.

Epic has removed the obstacle. Both halves of the MetaHuman face are now on
GitHub, under an MIT licence, in a repository called
[OpenRigLogic](https://github.com/EpicGames/OpenRigLogic).

## What was actually locked

<figure>
  <img src="/img/blog/metahuman-blender-riglogic-face-rig/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>MetaHuman for Blender, via the project's own documentation</figcaption>
</figure>

A MetaHuman face is two things. There is a DNA file, which holds the
calibration for that specific head — the joint positions, the blendshape
targets, the per-character deltas that make this face this face. And there is
RigLogic, which Epic describes as a highly optimised C++ library providing
realtime evaluation of the MetaHuman rig.

RigLogic is the interesting half. The controls an animator touches on the face
board are not the controls the mesh listens to. The board feeds a much larger
set of raw values, and RigLogic turns those into joint transforms, blendshape
weights and animated-map weights — the last of those being what drives the
wrinkle masks — fresh on every frame. It is a solver sitting between the hand
and the geometry.

FBX carries the result of a frame. It cannot carry the thing that computes
frames. So the mesh always travelled fine and the performance never did.

This is the same lesson from a different direction as [Blizzard's two mesh sets
on one skeleton](/blog/wow-forever-classic-models-rig/): geometry is the cheap
part of a character. The rig is where the money and the years are, and it is the
piece that refuses to move between applications.

## What is in the repository

Two C++ libraries, both with Python bindings. The DNA library reads and writes
MetaHuman DNA files. RigLogic does the evaluation. There is a developer guide
for integrating them, and a whitepaper covering the file format and the
evaluation strategy.

Branches are worth noticing: `main` is marked Experimental, and `5.8` is marked
Production-Ready, matching the engine release. Numbered branches are snapshots
except for critical hotfixes, which is a sane arrangement for anyone shipping
against this.

The sample assets and the MetaHuman Faceboard Control Rig are not in the repo.
Those come from Fab under the Fab Standard License. The code is open; the
reference content is licensed separately. Worth knowing before you plan around
it.

## Then the add-ons appeared

Poly Hammer's Character DNA had been pushing at this for a while, and its core
edition is now free and GPL-licensed, with the Rigify-based control rig sold
separately.

The one that landed this week is simpler to describe. **MetaHuman for Blender**,
by a developer going by kvriel, GPL-3.0-or-later — the same licence as Blender
itself, which it has to be. BlenderNation covered it on 30 November. It is an
independent project with no affiliation to Epic or to the Blender Foundation,
and it is upfront about that.

What it does, per its own documentation:

- a Character Assembler that builds head, body, skin and eye textures, LODs and
  rig from your own MetaHumans
- the full face board, driven by live RigLogic, with individual controls, eye
  targets and keyable animation
- an Expression Editor covering neutral pose, expression poses, skin weights and
  joint matching — and it writes a new DNA file out
- a Pose Editor for corrective body poses
- a Groom Exporter that puts hair and eyebrows out as Unreal-ready grooms
- an export path back to Unreal: the DNA, a character FBX, face animation, and a
  script that loads the animation at the other end

You need Blender 4.2 or newer. Characters come out of MetaHuman Creator through
Export to DCC, which wants Unreal Engine 5.6 or newer. Nothing is bundled — no
characters, no DNA, no textures. You bring your own, under Epic's terms.

I will be blunt about its age. When I looked at the repository it had a single
commit and two stars. The release tagging is there, the documentation is
unusually thorough for a one-person add-on, and none of that is the same as a
track record. If a deliverable depends on it, test the whole round trip on a
throwaway character first.

## Why "matches Unreal" is the only claim that matters

Everything useful here rests on one property: the same code evaluating the same
DNA on both ends.

With a baked approximation, an animator works against a face that is close to
the shipping face. Close is where the time goes. The smile reads differently in
the engine, the eyelid interpenetrates on one pose out of forty, and somebody
spends a week finding out why — generally the week before a delivery. When the
solver is identical, that whole class of problem stops existing. The keys mean
the same thing in both places.

That is also why the Expression Editor writing a DNA file matters more than it
sounds from a feature list. Editing the calibration, rather than sculpting
corrections on top of it, means the change belongs to the character instead of
to the Blender scene.

## The part that is still a file hand-off

The round trip is DNA plus FBX plus a script. The character is reassembled at
each end, not linked, so there is no live connection between the Creator version
and the Blender version — change something upstream and you run the assembly
again. For a one-character cinematic that is fine. For a cast of thirty, with
art direction notes coming back weekly, that is somebody's full-time job.

Grooms are the other soft spot. You author hair in Blender, export it as an
Unreal groom, and preview it in Cycles — which is not the renderer that will
draw it. Strand shading, depth of field falloff, the way Unreal's hair reacts to
a key light: none of that is what you are looking at while you make the
decisions. Pipeline tools that end one step short of the target renderer have a
long history. Plan the work around the missing half, because the missing half
will not be filled in by the time you ship.

## And then the licence, which nobody has made clear

Here is where I have to stop being confident.

The question every working artist will ask is whether you may render a MetaHuman
outside Unreal Engine. The answer depends on which Epic page you read. The older
FAQ and licence wording say MetaHumans must be rendered in Unreal, and that
language is still quoted in developer forum threads and still, by at least one
account, sitting on Epic's licence page. The newer MetaHuman FAQ says the
characters may be used across all engines and creative software, subject to
applicable terms. Licensing summaries describe MetaHuman as covered by the
Unreal Engine licence from 5.6 onward, with its output classed as a Non-Engine
Product, and a seat licence required only above one million US dollars in annual
gross revenue if you render outside Unreal.

I could not check Epic's own pages from where I was working — `metahuman.com`
and `dev.epicgames.com` both refused to resolve — so everything in that
paragraph is second-hand and the two readings genuinely conflict. If a client
render depends on it, ask Epic in writing. Do not take the answer from a blog,
this one included.

There is a separate clause worth tracking: the EULA has barred using MetaHuman
characters and rendered output to build or train AI databases. Tim Sweeney said
in October that [Epic is removing the AI training restriction on Unreal and
MetaHuman output](/blog/epic-eula-ai-training-unreal-output/), which would pull
that clause out from under its own exception. Whether it has actually gone yet,
I cannot tell you.

So: the technical lock is off, the tooling is real and free, and the paperwork is
a fortnight behind the code. That is a more familiar position than it sounds.

---

*Library contents, licence and branch structure read from Epic's OpenRigLogic
repository. Add-on features, requirements and licence read from the MetaHuman
for Blender repository and its README. Coverage date from BlenderNation, 30
November 2026. MetaHuman licensing terms are summarised from third-party
licensing references and Epic developer forum threads, not from Epic's own
pages, which were unreachable at the time of writing.*
