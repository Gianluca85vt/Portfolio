---
title: "Dawn of War IV review: strong RTS, shaky frames"
date: 2026-12-01
category: Games
excerpt: Ten verdicts average 8.5 across a 3.3-point spread, and reviewers cannot agree on how fast it runs. In an RTS, the heaviest frame is one the player builds.
cover: /img/blog/dawn-of-war-iv-review/shot-01.jpg
reviewOf: "Warhammer 40,000: Dawn of War IV"
score: 8.5
verdict: "A full-fat return to the series' base-building roots, with four asymmetric campaigns and over seventy missions. The faction design holds up; map design and performance are where the complaints gather."
scoreSources:
  - outlet: PC Gamer
    score: 9.3
  - outlet: GamesRadar+
    score: 9
  - outlet: Wargamer
    score: 9
  - outlet: COGconnected
    score: 8.5
  - outlet: Game Informer
    score: 8.5
  - outlet: GameWatcher
    score: 8.5
  - outlet: Loot Level Chill
    score: 8.5
  - outlet: CGMagazine
    score: 8
  - outlet: Everyeye.it
    score: 7.8
  - outlet: GRYOnline.pl
    score: 6
sources:
  - outlet: PC Gamer
    url: https://www.pcgamer.com/games/rts/warhammer-40-000-dawn-of-war-4-review/
  - outlet: GameWatcher
    url: https://www.gamewatcher.com/warhammer-40k-dawn-of-war-4/review
  - outlet: Game Informer
    url: https://gameinformer.com/review/warhammer-40000-dawn-of-war-iv/strategically-sound
artistView:
  take: "Reviewers describing the same build disagree about its frame rate by a factor of three, which happens in an RTS because the worst-case frame is assembled by the player rather than placed by a level designer. The faction work looks like the expensive part and it shows; the maps look like the part that ran out of time."
  works:
    - "Art direction: four factions with genuinely separate silhouette languages, down to how a Necron formation reads against an Ork one at the camera's default height. That legibility is what an RTS sells."
    - "Faction design: reviewers report the asymmetry holding across seventy-plus missions, which means four distinct unit rosters, animation sets and VFX vocabularies all had to land. Four art pipelines, not one with recolours."
  misses:
    - "Level design: reviewers describe maps without meaningful environmental interaction, so late fights collapse into one mass. Cover, chokepoints and destructible scenery are what break a blob apart, and their absence shows."
    - "Performance: published figures range from rock solid to sub-30fps at 4K with DLSS on. Upscaling cannot help a frame bound on unit simulation and draw submission, which is where a big RTS battle lives."
draft: true
---

Ten published verdicts, a 3.3-point spread, and the thing reviewers cannot
agree on is how fast the game runs.

PC Gamer measured most missions at 80 to 100fps and watched a couple of the
largest campaign battles fall to 40. FullCleared, running 4K with DLSS on,
reported regular dips under 60 during fights and under 30 in the heaviest ones.
GameWatcher listed "wobbly performance even on hardware above the recommended
specs" among its cons. Analog Stick Gaming called performance rock solid and
said it hit no bugs at all.

Four people, one build.

## The number

Warhammer 40,000: Dawn of War IV arrives on PC on 3 December 2026 at €59.99,
and Commander Edition buyers have been playing since 30 November — which is why
verdicts landed three days before the release date instead of one. Across the
ten scored reviews I could verify on 1 December the mean is 8.31, which rounds
to **8.5**. The range runs from 6.0 to 9.3: PC Gamer at 93, GRYOnline.pl at 60,
and everyone else stacked between 7.8 and 9. Metacritic shows 82 from 21
critics and OpenCritic 83 from 25.

That makes two Warhammer 40,000 games this blog has scored inside a fortnight.
[Boltgun 2's thirteen verdicts averaged 8 across a five-to-nine-and-a-half
spread](/blog/boltgun-2-review/), and the complaint there traced cleanly back
to one pipeline decision. A 3.3-point spread is wide enough to mean something
without being the kind of gap where [critics are arguing about whether the
thing should have been made at all](/blog/sunrise-on-the-reaping-review/).
Here they agree on what Dawn of War IV is. They disagree about what it costs to
run.

## The heaviest frame is the one the player builds

In a linear game, the worst frame in the shipped product was placed there by a
person. The big vista, the set-piece collapse, the corridor where four lights
overlap — a level designer put it down, QA found it, somebody profiled it, and
the art team got told to take 3ms out of the scene. The budget holds because
the worst case is knowable.

An RTS has no such luxury. The heaviest frame is assembled at runtime by
whoever is holding the mouse. Two hundred units, each with a skeleton to
animate, a muzzle flash to spawn, a decal to stamp, and pathing to solve
against every other unit on the field. Most of that cost sits on the CPU: the
simulation tick, the collision and avoidance, and the draw calls, if the units
are not batching as tightly as they could.

Which explains why upscaling did not rescue FullCleared's 4K numbers. DLSS buys
you pixels. A frame bound on unit simulation and command submission does not
much care how many pixels it eventually rasterises, so the usual lever does
nothing at the exact moment you want it.

And the factions make the gap worse. PC Gamer describes the Space Marines as
small, expensive and elite — skill over mass. Play them and you may never
assemble the frame that breaks. Play Orks, mass bodies, and you assemble it in
every match. Both reviews are honest. They are measuring different games
because the player authored the workload.

## The blobs and the maps are one problem

GameWatcher's criticism is that the maps lack meaningful environmental
interaction, so late-game fights come down to large unit blobs. Metacritic's
critic consensus cites weak map design and limited tactical depth alongside an
uneven campaign. Loot Level Chill flags several boss encounters as massively
overtuned, plus loading times and unbalanced campaign difficulty.

Set those next to the performance complaint and they stop being two findings.
Cover, chokepoints, verticality and scenery you can shoot through are how a map
breaks a mass army into several smaller engagements. Take them away and the
optimal play is one blob — which is also, precisely, the frame the renderer and
the simulation handle worst. Thin map design does not merely flatten the
tactics. It steers every player toward the most expensive thing the engine can
be asked to draw.

That is the kind of coupling that gets found late, because it only appears once
the balance is settled enough for players to find the dominant strategy. By
then the maps are built.

## The Deck has its own verdict

Steam Deck HQ scored the content 8 out of 10 and the Deck suitability 2 out of
5. I have left that one out of the average above because it is answering a
different question, but it fits the pattern: a 15W CPU budget is the worst
possible hardware for a game whose cost lives in simulation rather than
shading. The resolution drop that saves most ports saves nothing here.

## What the four campaigns cost

Four factions, four separate campaigns, over seventy missions between them.
Space Marines and Orks return; Necrons and the Adeptus Mechanicus are new to
the mainline series. FullCleared put 38 hours into all four. GamesRadar+ liked
being able to skip missions and did not like the interface clutter — which is
what four rosters' worth of abilities does to a HUD designed for two.

Developer KING Art Games and Deep Silver moved the game off 17 September 2026
and into December, saying at the time they saw an opportunity to further
enhance it and deliver the quality of experience they had always envisioned.
Publishers say that about every delay. In this case the scores suggest the
faction work is where the extra months went, and the maps are where they did
not.

<figure>
  <button class="video-embed" data-video="4Aw3ZJ9d8iE" data-title="You NEED to play Dawn of War 4 | 80+ Hour Review" type="button">
    <img src="/img/blog/dawn-of-war-iv-review/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from a Dawn of War 4 video review" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>An independent creator's review, posted as "You NEED to play Dawn of War 4 | 80+ Hour Review" and built on more than eighty hours with the game. Their verdict is not counted in the average above.</figcaption>
</figure>

For anyone waiting to buy: the thing worth watching is not the mean. It is
whether the faction you want to play is the one that builds the expensive
frame.
