---
title: "Whalefall VFX: motion-capturing a moving set"
date: 2026-12-30
category: Film & TV
excerpt: Wētā Workshop built a sperm whale's stomach that breathes. Tracking a set that will not hold still meant capturing the walls themselves, in infrared.
cover: /img/blog/whalefall-vfx-motion-capturing-moving-set/shot-01.jpg
sources:
  - outlet: befores & afters
    url: https://beforesandafters.com/2026/12/30/visual-effects-considerations-for-inside-a-whale/
  - outlet: SYFY
    url: https://www.syfy.com/syfy-wire/inside-whalefall-production-design-interview-ramsey-avery-brian-duffield-exclusive
  - outlet: Wētā Workshop
    url: https://www.wetaworkshop.com/projects/whalefall
artistView:
  take: "Building the stomach was the cheap decision and tracking it was the expensive one. A set that deforms breaks the assumption every matchmove rests on, and the fix here was to stop treating the walls as scenery and start treating them as a performer."
  works:
    - "Capture: putting the markers in infrared keeps them out of a plate already carrying practical bioluminescence, which saves a paint-out pass on every frame the set appears in."
    - "Art direction: endoscopy footage as the reference library is the right call, because the uncanny thing about real tissue is the way it moves rather than the way it looks in a still."
    - "Staging: chambers sized for an actor and a squid together mean the contact and the crowding are photographed, not animated, and crowding is the one thing a digital set extension never sells."
  misses:
    - "Lighting: standing LEDs in for bioluminescence buys on-set interaction and hands comp a removal job on the same shots, so the practical glow is paid for twice."
    - "Disclosure: the vendor split across Wētā Workshop, ILM and The Yard is reported by trade sites rather than stated by the production, which leaves the handover between the practical build and the digital tissue undocumented."
draft: true
---

Camera tracking rests on one assumption, and it is load-bearing: the world
holds still. Solve a camera against a scene and what the maths actually
recovers is the relative motion between a lens and a set of fixed points. Move
the lens, keep the points, get a camera. It is the premise under every
matchmove in every facility.

Now build a set that breathes.

That is the problem *Whalefall* handed its crew. Brian Duffield's survival
thriller, from 20th Century Studios and Imagine Entertainment, put Austin
Abrams inside a sperm whale and opened in North American cinemas on
**16 October 2026**. Most of the film happens in a stomach. And on 30 December,
befores & afters published an excerpt from issue #75 of the magazine in which
production visual effects supervisor Guillaume Rocheron describes how the
stomach scenes were shot — including the detail that the sets were
motion-captured with stereo robotics cameras, in infrared.

Read that twice. The capture subject was the set itself.

## What was standing there

Wētā Workshop spent about a year on the build, working with Duffield,
production designer Ramsey Avery and cinematographer Aaron Morton. By the
Workshop's own account of the job the organs were physical and heavily
interactive — a twenty-foot oesophagus, stomach chambers large enough to hold
a person and a giant squid at once, and squid puppets the cast worked inside
and alongside. SYFY's interview with Avery and Duffield covers the same ground
from the production design side.

A group was convened to work out how any of it could be photographed. Rocheron
calls it the Whale Room, and he was in all of it: which builds would happen,
how the filming would be achieved, and where digital work would have to come
in. His description of the central difficulty is the useful part.

"The set is basically a character and is alive and is constantly moving," he
told befores & afters. The puppet Avery and Wētā Workshop made was beautiful,
he says, and it could still read to an audience as a puppet — a real space
that happens to be a puppet. Hence the hybrid.

## Why infrared, and why two of them

Here is where the craft reasoning gets interesting, and I am reading the
reported setup rather than quoting a pipeline document.

If the walls move, you cannot recover them from a camera solve. You have to
measure them. Markers on the set, two witness cameras, and every marker gets a
3D position per frame instead of a fixed place in a point cloud — the
deformation becomes data, and the digital tissue has something to sit on that
agrees with the plate. That is performance capture, aimed at scenery.

The infrared part is the economy. A stomach lit for bioluminescence is already
a difficult plate, and visible tracking markers on every surface would mean
painting them out of every frame the set appears in, which on this film is most
of them. Markers that only exist to an IR sensor never reach the image. The
capture and the photography stop competing for the same surface.

Robotic heads give repeatability, which matters when a deforming set has to be
shot in passes that line up afterwards.

That redirected the digital work rather than shrinking it. Among the jobs
reported on the film is painting out the LED units that stood in for
bioluminescence on set — the practical glow gave the actors something to
play against and gave comp a removal pass on the same shots. Build it, light
it, then take the lights out of the picture.

## The same decision, from three directions

This blog has now watched three productions make a version of the same call
within two months, and the variations are worth lining up. *Godzilla Minus
Zero* [built Ginza as a miniature and photographed it](/blog/godzilla-minus-zero-ginza-miniature/),
feeding those frames into the digital city rather than painting a street over a
car park the way the previous film did. On *Digger*, ILM
[scanned the practical miniature planes and splatted them](/blog/digger-miniatures-gaussian-splats-ilm/),
keeping a handmade surface that a CG rebuild would have quietly smoothed.

*Whalefall* is the awkward case of the three, because its physical object will
not sit still to be measured. Ginza was a static miniature. The planes were
props on a table. A stomach wall contracting around an actor is a moving
target, and the only way to keep the practical advantage was to capture the
movement as well as the shape.

The reference library tells you what they were chasing. Rocheron points at
endoscopy footage — "you see there are very strange ways that things move in
there," he says, membranes doing things you would not invent. You can model
tissue from a photograph. The way it moves has to be observed, and almost
nobody has observed it, which is why the inside of a body reads as fake so
easily and why a crew would go to the trouble of tracking a set that was
trying to swallow somebody.

<figure>
  <button class="video-embed" data-video="ka1o-bi1hp4" data-title="Whalefall | Official Teaser Trailer" type="button">
    <img src="/img/blog/whalefall-vfx-motion-capturing-moving-set/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from the Whalefall teaser trailer" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>20th Century Studios' teaser, the id taken from the embed on Disney's own press release of 10 June 2026. A teaser rather than a breakdown — the Wētā material sits in the disc's "Inside the Creatures" feature, which is not on YouTube.</figcaption>
</figure>

The film reached premium digital on 1 December 2026, with 4K Ultra HD dated
12 January 2027 in the United States and 1 February 2027 for the UK discs.
