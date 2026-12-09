---
title: "Metro 2039 gameplay: one level, 3-4 hours"
date: 2026-12-03
category: Games
excerpt: IGN's 18 minutes is a slice of one level that runs three to four hours. For a series built on tunnels, that length changes what the renderer owes.
cover: /img/blog/metro-2039-ign-first-18-minutes/shot-01.jpg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/18-minutes-of-exclusive-metro-2039-gameplay-revealed/
  - outlet: Gamereactor
    url: https://www.gamereactor.eu/metro-2039-ign-first-18-minutes-gameplay/
  - outlet: GamesHub
    url: https://www.gameshub.com/news/article/metro-2039-ign-first-18-minutes-gameplay-2938058/
artistView:
  take: "Metro bought its atmosphere for years with tight geometry and short sightlines, which is also how it paid for its lighting. A level you can be inside for three or four hours moves that problem from the corridor to the streaming system, and that is where the ray-traced 60fps mode promised in September gets its real test."
  works:
    - "Pipeline: handing an outlet 18 unbroken minutes out of a beta build is close to the opposite of a sizzle reel, because continuous play is where streaming hitches, LOD swaps and shadow cascade transitions have nowhere to hide."
  misses:
    - "Capture: a beta build grabbed on PC answers nothing about the console target, which is the only place the interesting promise lives."
    - "Scale: a level running three to four hours sits a long way from the tunnels this renderer was tuned in, and 4A has not said what that costs the 60fps mode."
draft: true
---

IGN put 18 minutes of Metro 2039 on its channel on 2 December 2026, opening a
month of IGN First coverage of the game. Stealth through an underground
settlement, a bench for modifying weapons, the first proper look at the
interface, and a boss fight against something large and crustacean. The game is
dated **4 February 2027** on PC, PlayStation 5 and Xbox Series X|S, published by
Deep Silver.

The detail I keep going back to has nothing to do with the crab. IGN describes
those 18 minutes as a fraction of a single level that takes **three to four
hours** to finish.

This is written from the write-ups rather than from a frame-by-frame of the
video, which is a limit worth stating up front. What follows is about what those
numbers imply for the people building the thing.

## Three hours is a different renderer

<figure>
  <img src="/img/blog/metro-2039-ign-first-18-minutes/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>4A Games and Deep Silver, via the official Steam page</figcaption>
</figure>

Metro made its name underground, and the tunnels were never only a mood
decision. A corridor is a gift to whoever has to make the frame: a doorway is a
free portal cull, a bend in the tunnel means everything behind it can be thrown
away, and a lighting artist working in a space four metres wide can hand-place
every bounce and know exactly what the player will see it from. Anyone who has
spent a week cutting occlusion geometry into a level knows the feeling of a
layout that culls itself.

A space you can be inside for three or four hours does not do that for you.
Either it is a very long corridor, which nobody describes as sandbox level
design, or it opens up — and once it opens up the sightlines get long, more of
the world sits inside the frustum at once, and the cost of lighting it stops
being something you can solve per-room. The visibility problem moves out of the
geometry and into the streaming system.

4A has shipped open Metro before. Exodus went to the surface in 2019 and its
levels were large. The difference in 2039 is what the studio has promised to run
on top of them.

## The promise this has to meet

In September the studio said 2039 would offer ray tracing at 60fps, and the
platform list for that mode read PS5, PS5 Pro and Series X — [60fps with ray
tracing on a base PS5](/blog/metro-2039-ray-tracing-60fps-base-ps5/), with
Series S missing from the list. That claim came with a receipt behind it, since
Metro Exodus Enhanced Edition went back into a shipped game in 2021 and relit
the whole thing with ray-traced global illumination at 4K60.

Hold the two facts next to each other. A ray-traced lighting solution at 60
frames a second on five-year-old console hardware, running in a level big enough
to hold someone for an afternoon. Both of those are achievable. Together they
are a budget, and 4A has not said anywhere public what the trade is — resolution,
ray count, the distance at which the traced solution hands over to something
cheaper.

## A PC beta answers none of it

IGN is clear that the footage comes from a beta build captured on PC and does
not represent final quality. That disclaimer is doing real work. Eighteen
continuous minutes is the most revealing format a publisher can hand out,
because a curated reel can cut away from a streaming hitch and a long take
cannot. The blog has been through this exercise before, on [telling in-engine
footage from a target render](/blog/gamescom-onl-2026-what-to-watch-for/), and
the same rule applies: what the capture runs on decides what the capture can
tell you.

A PC build says the level holds together and the systems work. It says nothing
about whether the machine most people will play this on holds 60 frames with the
tracer on, in the widest part of a level that takes three hours to cross.

So the useful question for the rest of this month is narrow. IGN has an
interview with Dmitry Glukhovsky coming, plus character profiles and more
gameplay. Somewhere in there, someone should ask which box the next capture ran
on.

---

*Runtime, release date, platforms and the beta-build wording from the coverage
published on 2 and 3 December 2026 by 80 Level, Gamereactor and GamesHub, which
is in turn drawn from IGN's own video and its framing of it. The ray tracing and
60fps claim dates from the September announcement, and the trade-offs behind it
remain unstated by 4A Games.*
