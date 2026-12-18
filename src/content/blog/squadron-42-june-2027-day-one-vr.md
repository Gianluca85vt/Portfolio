---
title: "Squadron 42 ships June 2027 with day-one VR"
date: 2026-12-18
category: Games
excerpt: Cloud Imperium dated Squadron 42 for 30 June 2027 and promised full VR at launch. Stereo is the expensive half of that announcement.
cover: /img/blog/squadron-42-june-2027-day-one-vr/shot-01.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/star-citizen-squadron-42-release-date-hollywood-actors
  - outlet: PC Gamer
    url: https://www.pcgamer.com/games/sim/squadron-42-star-citizens-singleplayer-campaign-is-finally-set-to-launch-in-june-2027-15-years-after-it-was-announced/
artistView:
  take: "Dating the game is the easy half. A cinematic single-player campaign authored for a flat screen across fourteen years, retrofitted to stereo for launch day, is a re-staging job on every cutscene and a re-audit of every post effect — and the store page still does not list VR."
  works:
    - "Ship interiors: Star Citizen's ships have been modelled to real metric scale with walkable interiors since the start, which is the one thing VR cannot fake and most flat games get away with eyeballing."
    - "UI: the cockpit readouts are diegetic already — screens inside the ship rather than an overlay — so the HUD does not have to be invented from scratch for a headset."
  misses:
    - "Cinematics: the marketing word for this game is cinematic, and in a headset the player's head is the camera. Every cut, framing and staged performance in the trailers is authored for a director's eye, not a seated one."
    - "Performance: Stereo at a headset's refresh floor means drawing the scene twice with no dropped frames, on top of a simulation that already carries walkable capital ships. The published minimum spec covers the flat build only."
draft: true
---

Cloud Imperium put out a thirty-second trailer on 16 December and ended
fourteen years of people asking. **Squadron 42 lands on 30 June 2027**, on PC,
through Steam and the RSI platform. No console version was mentioned. No price
either.

Every outlet led with the date. The same press material carries a second
commitment that got a line each: full VR support at launch, alongside HDR
output and controller support down to DualSense and DualShock pads. Day one. On
a cinematic single-player campaign that has been in production since 2012.

That is a very large promise. Here is what it asks of the people doing the
work.

## What stereo costs that a monitor does not

<figure>
  <img src="/img/blog/squadron-42-june-2027-day-one-vr/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Cloud Imperium Games, via the official Steam page</figcaption>
</figure>

Rendering twice is the obvious cost. A GPU that can push the scene once at 4K
can usually be talked into pushing it twice at a lower per-eye resolution. The
budget hurts, but it is a budget.

Re-authoring is where the money goes.

Anything screen-space breaks. Screen-space reflections, screen-space shadows,
ambient occlusion computed from the depth buffer, lens dirt, bloom treated as a
camera artefact, vignettes, depth of field, motion blur — all of it is a trick
that works because there is one camera and the viewer accepts it as a lens.
Give the viewer two eyes and the two images disagree. A reflection that sits at
the wrong depth in one eye is not a soft artefact; it is a thing your visual
system fights. Every one of those effects has to be checked, re-derived in
stereo, or switched off and replaced with something that holds up — and a space
sim is exactly the genre that leans on all of them, because glass, metal and
engine glow are what it is made of.

Then the frame rate. A flat game can live at 60, and plenty of them live at 30.
A headset has a refresh floor underneath which people feel unwell, and the floor
is not an average. One dropped frame is a visible judder in a medium where
judder is nausea. Squadron 42's own minimum spec on Steam asks for a quad-core
CPU and 16GB of RAM, which is modest, but the minimum spec is for the flat
build.

Scale is the quiet one. On a monitor, a corridor that is ten per cent too wide
reads as a corridor. In a headset it reads as wrong in a way players cannot
name but do report. This is where Squadron 42 is in better shape than most
games attempting the same thing: Star Citizen's ships have been built to metric
scale with real interiors for over a decade, because the whole conceit was that
you walk around inside them. That discipline is expensive and it has mostly
looked like an indulgence. In stereo it stops being one.

## The cutscenes are the problem

The word Cloud Imperium keeps using about this game is *cinematic*. Mark Hamill
and Gary Oldman are in it. The pitch, since 2012, has been that this is the
directed, performed, shot-like-a-film half of the Star Citizen idea.

A headset is hostile to all of that. The player's head is the camera, and it
does not take direction. You cannot cut, because a cut in VR is a teleport. You
cannot frame, because the player can look at the floor during your close-up.
You cannot stage a performance for a 2.39:1 crop when the viewer has a sphere.
The standard answers are to bolt the player into a seat for every dialogue
scene, to let the cutscenes play on a flat virtual screen floating in front of
them, or to re-stage the whole thing as a room the player stands in. The first
is cheap and reads as a cheat. The third is the right answer and it is a second
production.

Nobody has said which of those Squadron 42 is doing, or which headsets are
supported. The Steam page, live since October, lists Steam Achievements, Steam
Cloud, HDR and a required third-party RSI account. It does not currently list
VR support at all. That may just be a store page lagging an announcement by a
day — pages like that are updated by hand, and often late. Or it may be that
"full VR support at launch" means something narrower than it sounds.

Polyarc knew what the honest version of this costs, and the studio
[shut its doors in September with 29 people out](/blog/polyarc-closes-moss-vr-native-art/)
anyway. Moss was built VR-native from the first blockout: fixed diorama
staging, art authored for a viewer who can lean in, no inherited flat-screen
camera language to undo. That is the approach that works, and it is the
approach you cannot retrofit.

## Fourteen years of drifting standards

The other thing the date does is put a number on the production. Pitched in
2012. Shipping, if it ships, in the middle of 2027.

Art pipelines do not stand still for fourteen years. Texel density targets move.
Shader models get replaced. The tri-budget for a hero asset in 2013 is a LOD2 in
2026. Whatever authoring tools the first ships were built in have been
superseded twice. Every studio that runs long has the same archaeology problem:
assets made to a standard nobody uses any more, sitting next to assets made last
month, and a lighting rig that has to make both look like they belong to the
same film.

Eurogamer's take on the trailer was that the game is struggling to hide its age.
Uneven is the word I would reach for instead. Some of it current, some of it a
generation back, and the seams between them visible to anyone who looks at
environments for a living. The artists did not get worse. The target moved under
them four or five times, and a lighting rig can only do so much reconciling.

Désilets had the same problem on a smaller scale, and what finally reached early
access was [a different-sized game than the one cancelled in 2013](/blog/1666-amsterdam-early-access-thirteen-years/).
Thirteen years is enough time for the thing you are making to stop being the
thing you pitched.

The August delay moved Squadron 42 into Q2 2027, reportedly to get out of GTA 6's
way, and 30 June is the back edge of that window. Cloud Imperium has missed
dates before and the audience knows it. Between now and the summer I would watch for
one thing: a developer describing, in detail, how a single cutscene plays in a
headset. That answer exists inside the building already, and it would say more
about the state of the game than another trailer.
