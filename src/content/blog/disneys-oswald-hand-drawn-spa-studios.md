---
title: "Disney's Oswald is hand-drawn, by Klaus's studio"
date: 2026-12-31
category: Film & TV
excerpt: Three episodes on Disney+ from 17 February 2027, with the rabbit drawn by hand. SPA Studios built a lighting tool for Klaus. This job is harder than Klaus.
cover: /img/blog/disneys-oswald-hand-drawn-spa-studios/video-thumb.jpg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/jon-favreau-s-oswald-series-revives-a-100-year-old-disney-character-in-hand-drawn-2d/
  - outlet: Creative Bloq
    url: https://www.creativebloq.com/art/animation/disneys-finally-returning-to-2d-animation-for-a-nostalgic-tribute-to-its-oldest-character
  - outlet: befores & afters
    url: https://beforesandafters.com/2019/11/14/heres-what-made-the-2d-animation-in-klaus-look-3d/
artistView:
  take: "Putting a drawn character into a photographed plate is the most expensive way to do this, and Disney has hired the one studio that spent a feature film solving the lighting half of it. The rabbit has no geometry, so every shadow on him is somebody's decision rather than a render."
  works:
    - "Pipeline: SPA Studios is the correct hire. Klaus proved they can put directional light and cast shadow on a drawing without the result looking like an airbrush pass."
    - "Art direction: a 1927 rubber-hose design is the easiest kind of character to integrate, because nobody expects it to obey the plate's physics in the first place."
  misses:
    - "Scope: three episodes is a short run to amortise a bespoke 2D-into-plate pipeline, and the tooling cost lands whether you make three or thirteen."
    - "Unknowns: nothing published says how the contact shadows are generated, and that single choice decides whether the rabbit sits on the floor or floats above it."
draft: true
---

A drawn character has no geometry. Nothing to catch light, nothing to cast a
shadow, no surface for a bounce to land on. Every piece of shading on a 2D
character is a decision an artist made and then redrew on the next frame, and
the next, and the one after that. Put that character into a photographed room
and the problem multiplies: now the shading has to agree with light that
actually existed, measured by a camera, on a day somebody paid for.

That is what Disney has signed up for. *Oswald* is a three-episode special
event, Jon Favreau's, premiering on Disney+ on **17 February 2027**. The
trailer went out over Christmas week — outlets disagree on whether it was the
25th or the 26th — and the thing it confirms is the part worth caring about:
Oswald himself is hand-drawn 2D, dropped into live-action plates, surrounded
by real people.

<figure>
  <button class="video-embed" data-video="RUEoBAXjhls" data-title="Oswald | Official Trailer | Streaming on Disney+ February 17" type="button">
    <img src="/img/blog/disneys-oswald-hand-drawn-spa-studios/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Disney's official Oswald trailer" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>Disney's own trailer for the three-episode event. Everything below is about how the rabbit gets into those shots rather than what happens in them.</figcaption>
</figure>

The animation is going to SPA Studios in Madrid, Sergio Pablos's outfit, with
Pablos shaping Oswald's look. Disney has also brought a number of animators
back for it.

## Why the studio choice is the story

SPA made *Klaus* in 2019, and *Klaus* is the reason anybody in animation
still argues about 2D lighting. The film was hand-drawn and it had volumetric
light, cast shadow, and surfaces that looked like they had texture on them —
none of which traditional cel animation gives you for free.

The way they got there is documented. Marcin Jakubowski, a production
designer at SPA, worked out the lighting recipe. The tooling came from Les
Films du Poisson Rouge in France, whose head of technology Anaël Seghezzi
extended the studio's own texture-tracking software to carry texture across a
drawn character as it moved. The combination became KLaS — Klaus Light and
Shadow.

Texture-tracking is the bit that sounds small and is not. A drawing changes
shape every frame. Pinning a texture or a shadow to it means solving where
that surface went between frame 12 and frame 13, on a thing that has no
surface. Do it badly and the texture swims, which is the single clearest tell
that a 2D character has been treated with a 3D tool.

This blog has been round this corner before, from the opposite direction:
[Honami Yano paints her backgrounds on transparent cel so a shadow in *Eri* is
light a physical sheet actually blocked](/blog/eri-honami-yano-ottawa-cel-shadows/).
Yano gets physically true shadows by making the light physically real. SPA got
there by building software. Both are answers to the same question, which is
how you stop a drawing from looking flat.

## Klaus was the easy version

In *Klaus*, SPA controlled the light. Every lamp in that film was invented,
placed where it flattered the drawing, and consistent because nobody was
fighting a location.

On *Oswald* the light is photographed. The key comes from wherever the DP put
it, the camera moves, the exposure shifts between setups, and there is bounce
coming off walls and floors and a grocery store's worth of product packaging.
The rabbit has to agree with all of it. Reports describe him bringing a
grocery store to life until the food is dancing, and a trip to Disneyland —
which, if accurate, means interiors with practical fluorescents and a
daytime exterior with a sun that moves between shots.

And then there is the floor. A character standing in a real room needs a
contact shadow, the dark patch directly under the feet that tells your eye the
thing has weight. Get it wrong by a few pixels and the character hovers. Nobody
hand-draws a convincing contact shadow for very long, which is why *Who Framed
Roger Rabbit* in 1988 ran extra passes for shadows, highlights and tone on top
of the animation — layers that existed only to make a drawn character sit in a
photographed frame, and a large part of why that film cost what it did.

The lineage runs through live-action VFX too. Lola VFX built
[Skinny Steve by warping the photographed plate instead of modelling a CG
double](/blog/skinny-steve-lola-vfx-2d-compositing/), across more than three
hundred shots, and that work holds up fifteen years later because it kept the
real photograph and bent it. *Oswald* is the inverse operation: keep the real
photograph and draw into it.

## What Disney has not said

Nothing published explains how the shadows are being generated. There is a
wide spread between hand-painted per frame, KLaS-style assisted shading, and a
rough 3D stand-in used purely to produce a shadow pass that the drawing then
matches. All three are legitimate. They produce different-looking rabbits and
cost wildly different amounts, and which one is in use is the most interesting
unanswered question about this production.

Nor is it clear how much of the pipeline is new. KLaS was built for a 2019
feature at a different studio's ownership, with partner tooling that has never
been released publicly as far as I can find. Whether SPA can simply pick it up
for a Disney+ series, or is rebuilding the approach, is unconfirmed.

## The character, briefly

Oswald the Lucky Rabbit was Disney and Ub Iwerks's first recurring star, 26
shorts across 1927 and 1928, lost to the distributor and only brought back to
Disney in 2006. A 2022 short was his first new hand-drawn appearance in about
ninety-five years. The cast around him includes Kathryn Hahn, Albert Brooks
and Al Madrigal, with Steve Martin reported, and the premise has three middle
schoolers finding the rabbit after an earthquake frees him from decades in
hiding.

The nostalgia is the pitch. The reason to watch is that a major studio has
decided, in 2027, that the right way to animate a character is still to draw
him — and has gone looking for the people who know how to light a drawing.
