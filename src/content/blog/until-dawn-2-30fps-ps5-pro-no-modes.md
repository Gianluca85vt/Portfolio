---
title: Until Dawn 2 targets 30fps on PS5 Pro, no modes
date: 2026-12-17
category: Games
excerpt: Sony's store FAQ gives Until Dawn 2 a 30fps target on every PS5, Pro included, and no graphics modes at all. The Pro's budget goes to PSSR and ray tracing.
cover: /img/blog/until-dawn-2-30fps-ps5-pro-no-modes/video-thumb.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/until-dawn-2-frame-rate-graphics-modes-ps5-pro
  - outlet: Insider Gaming
    url: https://insider-gaming.com/until-dawn-2-locked-to-30-fps-on-ps5-and-ps5-pro-consoles/
  - outlet: Gematsu
    url: https://www.gematsu.com/2026/09/until-dawn-2-launches-january-28-2027
artistView:
  take: "A horror game built on performance capture spends its frame on faces, and faces are the one thing a resolution slider cannot make cheaper. What stands out is not the 30fps target but the absence of any toggle at all, on a machine Sony sells partly on having a toggle."
  works:
    - "Lighting: the trailers lean on ray-traced bounce in corridors lit by one practical source, which is where RT earns its cost rather than showing off reflections in a puddle."
    - "Art direction: a sanatorium and a tropical island in the same game is a wide brief, and the material work in the footage reads as one film rather than two levels."
  misses:
    - "Performance: listing PSSR and Advanced Ray Tracing as the Pro enhancements, with the frame target unchanged, tells Pro owners their extra silicon buys pixels and nothing else."
    - "Pipeline: shipping with no mode options at all suggests one tuned render path and no appetite to validate a second before January, which is a schedule answer dressed as a design one."
draft: true
---

Sony put the answer in a FAQ rather than a trailer. The PlayStation Store page
for Until Dawn 2 says there are no graphic mode options, that the PS5 Pro
version adds PlayStation Spectral Super Resolution and Advanced Ray Tracing,
and that the target frame rate for all PS5 consoles is 30 frames per second.
Eurogamer and Insider Gaming both picked it up on 15 and 16 December 2026. The
game is dated **28 January 2027**, PS5 only, developed by Firesprite with AdHoc
Studio on the story — not Supermassive, who made the 2015 original.

So the Pro gets a better picture at the same speed. That is a legitimate way to
spend the hardware. It is also the second PlayStation tentpole in two months to
tell Pro owners the number does not move, after [GTA 6 shipped at native 1440p
on both machines](/blog/gta-6-30fps-ps5-pro-same-1440p/) with no 60fps mode
behind it.

<figure>
  <a class="video-embed" data-external href="https://www.youtube.com/watch?v=k6mwjL7YY3A" target="_blank" rel="noreferrer">
    <img src="/img/blog/until-dawn-2-30fps-ps5-pro-no-modes/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Sony's Until Dawn 2 pre-order trailer" />
    <span class="play" aria-hidden="true"></span>
  </a>
  <figcaption>Sony's Choice &amp; Consequence pre-order trailer, which carries the January date. It opens on YouTube rather than playing here: the Until Dawn trailers are age-gated, and an age-restricted video renders an error inside any embed.</figcaption>
</figure>

## Where 33 milliseconds go in a game about faces

The missing toggle is the part worth sitting with. A performance mode is
usually cheap to offer when a game is GPU-bound: drop the internal resolution,
cut a shadow cascade, let the upscaler cover the difference, ship it. The Pro
exists for exactly that trade. Firesprite is not offering it.

Which points at a frame whose cost is not shaped like pixels.

Until Dawn's whole proposition is actors you recognise, lit in the dark, holding
a close-up while you decide something. That means facial rigs with joint counts
an environment artist would find absurd, subsurface skin, eyes with their own
shaders, hair, cloth, and animation evaluation running on characters who are on
screen large and often. None of that scales with render resolution. Halve the
pixels and you have halved the cheap half of the frame. The rig still ticks, the
blend shapes still solve, the cloth still steps.

Ray tracing is the other half of it. Advanced Ray Tracing sits in the Pro's
feature list beside PSSR, which reads like RT lighting is part of the base look
rather than a quality-mode extra. If the bounce light in a corridor is what makes
the dark read, it is art direction, and you do not turn art direction down by
half. Authoring a 60fps path then means authoring a second lighting model and
checking every scene in the game against it. That is an art pass, not a slider.

None of which makes 30 inevitable. Insomniac put [ray tracing and 60fps together
on a base PS5](/blog/marvels-wolverine-ray-tracing-60fps-base-ps5/) this year,
on a machine weaker than the Pro, so RT is not a sentence on its own. The
difference is what else is in the frame. Wolverine renders a city and a man
moving through it fast. Until Dawn 2 renders six people standing still, close,
in bad light, and every one of them has to survive being looked at.

## The modes that turned up late before

The 2024 Until Dawn remake launched at 30 too, and got Performance and Fidelity
modes in a patch that November. Rebel Wolves said The Blood of Dawnwalker's
ceiling was fixed and then [put a 60fps mode in the day-one
patch](/blog/blood-of-dawnwalker-60fps-mode-reversal/) days later. Pre-launch
store copy is written early and it is written by marketing, which is not where
the final tuning pass lives.

Store FAQs are also, in fairness, written to describe what is in the box in
January rather than what might arrive in March.

What is confirmed: 28 January 2027, PS5 exclusive, 30fps target on every model,
no mode options, PSSR and Advanced Ray Tracing on Pro. Reported install size
around 66GB. What is not: the engine, whether the budget is spent on the GPU or
the CPU side, and whether a performance mode follows the way it did for the
remake. Sony has announced nothing either way, and until somebody puts a capture
card on a retail copy the breakdown above is reasoning from a feature list.
