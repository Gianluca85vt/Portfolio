---
title: GPT-Ada fractured 600 objects for Bite Size Town
date: 2026-12-22
category: AI
excerpt: OpenAI's GPT-Ada built two Unreal 5.9 games in two weeks. A wooden duck broken into 53 pieces took four hours, against an estimated week by hand.
cover: /img/blog/gpt-ada-bite-size-town-fracture-unreal/shot-01.jpg
sources:
  - outlet: OpenAI
    url: https://openai.com/index/next-generation-game-development
  - outlet: The Decoder
    url: https://the-decoder.com/openai-unveils-gpt-ada-an-experimental-ai-model-that-can-speed-up-video-game-development/
  - outlet: Inven Global
    url: https://www.invenglobal.com/articles/30311/openai-unveils-another-new-ai-model-gpt-ada-handling-everything-from-characters-to-game-rules
artistView:
  take: "Fracture authoring is the right thing to point a model at — it is volume work with a clear brief and a physics solver that tells you immediately when you got it wrong. The figure OpenAI chose to publish, four hours against a week, measures the model against an artist cutting a prop by hand rather than against the procedural graph that any studio shipping destruction already owns."
  works:
    - "Pipeline fit: chunks, collision and a Geometry Collection per prop is a closed, checkable task, and handing a solver six hundred of them is a sensible use of a model that does not get bored."
    - "Scope choice: a growth game where the player eats the set gives destruction a reason to exist in every room, so the asset work and the design pull in the same direction instead of destruction being a feature bolted onto a level."
  misses:
    - "Interior surfaces: breaking a painted wooden duck exposes faces that did not exist before the cut, and those faces have to read as raw wood. OpenAI says meshes and textures were generated for every piece; nothing published says what the inside of a chunk looks like, and that is the first place cheap destruction gives itself away."
    - "Runtime cost: six hundred Geometry Collections in one level is a budgeting problem rather than an authoring one, and two weeks of production is not long enough to have met it on a target machine."
draft: true
---

The duck came apart into fifty-three pieces.

Sixteen large chunks and thirty-seven smaller fragments, each one a mesh with its
own texture, all of it assembled into a Geometry Collection so Unreal's Chaos
solver could knock it over. OpenAI says GPT-Ada did that in four hours, and that
it repeated the exercise on roughly six hundred objects to fill a game called
Bite Size Town.

That is the clearest number to come out of Monday's announcement, and it is worth
sitting with, because it is a number about asset production rather than about
prompts.

## What was announced

<figure>
  <img src="/img/blog/gpt-ada-bite-size-town-fracture-unreal/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>OpenAI's San Francisco offices, via Wikimedia Commons (CC BY-SA)</figcaption>
</figure>

GPT-Ada is an experimental model, reachable only through OpenAI Voyager, an
early-access programme the company opened the same day for selected companies and
research institutions. OpenAI used it to build two games in about two weeks, both
in Unreal Engine — Bite Size Town in 5.9, and a playable slice of CRITTERZ, the
AI-made animated feature it has been backing since 2025.

Bite Size Town is a growth game. You start as a stapler and keep eating until a
house fits in your jaws, which means the set has to break at every scale the
player passes through. Hence six hundred destructible props. Specialists from Epic
advised across several disciplines, and OpenAI's own account has its team choosing
the ideas, feeding the model design references and refining what came back.

I could not read OpenAI's post from where I work — the site is unreachable behind
this network — so the detail here comes from the company's own summary and from
the write-ups. Those write-ups do not fully agree. One puts the CRITTERZ build at
about 1.8 GB for Mac and Windows; another says a mission map plus instructions
became a playable quest in roughly an hour. Take the second-hand figures as
second-hand.

## Four hours against which week

The comparison OpenAI published is four hours for the duck against an estimated
week for an artist. I believe the four hours. The week is the part that needs
reading.

A week is what it costs to fracture one prop by hand with no setup behind you:
cut it, fix the chunks that came out as slivers, build collision, name everything,
wire the cluster, sim it, discover the cluster falls apart too politely, go back.
Nobody doing destruction for a living works that way twice. They build the graph
once — Fracture Mode in Unreal, or an RBD setup in Houdini, where the blog looked
at [a second fracture that inherits motion a director has already signed
off on](/blog/houdini-layered-rbd-fracture-approved-sim/) in September — and then
six hundred props go through it overnight while the artist sleeps.

What the four hours buys is a result comparable to a procedural setup with nobody
having to author the setup, on a shape that punishes the obvious approach. Uniform
Voronoi across a curved painted object gives you glassy shards, and glassy shards
read as smashed pottery rather than wood splitting along a grain. If GPT-Ada produced chunk shapes that look like broken wood, that
is a result worth more than the four hours.

## The inside of a chunk

Destruction in cheap games looks wrong in a way players notice without being able
to name it, and the cause is almost always the same.

An unbroken prop has one skin. Paint, varnish, a decal of an eye. Break it and you
create surfaces that were never authored: the inside of the duck, which is raw
wood or hollow or a resin void, and which has no UVs because it had no existence
before the cut. Doing this properly means a second material assigned to the
interior faces, a projection that puts grain running the right way through the
chunk, and enough texel density on a surface that spends most of its life hidden
to survive the two seconds it is onscreen filling the frame.

That last constraint is sharper in Bite Size Town than in most games, because the
player changes size. A fragment of duck is three pixels across when you are
house-sized and fills the screen when you are a stapler. The same asset set has to
hold up at both ends, which is an LOD and texel-density problem across six hundred
Geometry Collections rather than a fracture problem at all.

OpenAI says meshes and textures were generated for each piece. Nothing published
says what those interior textures are. That is the thing to look at when the free
download appears.

## The island nobody had built

The CRITTERZ half is a different exercise. GPT-Ada was given footage and concept
art from the film and used it to rebuild the island in Unreal, put together a
playable 3D version of Skye, the lead, and animate her in situations that were
never in the picture.

Read that as a pipeline and something is odd about it. When a conventionally
animated film spins off a game, the film does not hand over footage. It hands over
scene files: the island already exists as geometry, rigged and shaded, because
somebody had to build it to render a frame of it. Reconstructing a location from
video of that location is what you do for a live-action tie-in, where the set was
real wood and plaster and there is nothing to inherit.

Reporting on the film's production describes artists' sketches fed through GPT-5
and image generators, with voice actors and an original script. Whether there are
3D scenes underneath any of it has not been published, and I am not going to
assume either way. If there are not, then the island had to be built in Unreal
because it had never been built anywhere — the film produced pictures of a place
rather than a place. That is a real cost of the image-generation route, paid at
the moment somebody downstream wants to walk around in it, and it sits next to the
argument four days ago that [a world is not a
list](/blog/epic-ai-gta-6-claim-decomposable/) of features to be handed out.

Two weeks and two playable builds is a genuine result, and the fracture work is
the part of it I would defend to anyone who models props for a living. It is also
two research previews, one of which you cannot download yet, built with Epic
engineers in the room. The number that would settle the argument is not four
hours. It is what the second six hundred objects cost, on a project nobody at
OpenAI is watching.
