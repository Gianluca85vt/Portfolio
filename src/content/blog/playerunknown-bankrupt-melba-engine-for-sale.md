---
title: "PlayerUnknown bankrupt, Melba engine for sale"
date: 2026-12-07
category: Games
excerpt: A Dutch court declared Brendan Greene's studio bankrupt on 18 August. Nobody noticed until December, and the Melba engine is now a trustee's asset.
cover: /img/blog/playerunknown-bankrupt-melba-engine-for-sale/shot-01.jpg
sources:
  - outlet: 80 Level
    url: https://80.lv/articles/pubg-creator-s-studio-goes-bankrupt-leaving-its-earth-scale-sandbox-in-limbo/
  - outlet: GamesBeat
    url: https://gamesbeat.com/playerunknown-productions-bankruptcy-discovered/
  - outlet: Video Games Chronicle
    url: https://www.videogameschronicle.com/news/pubg-creator-gives-update-on-prologue-and-artemis-launches-free-tech-demo/
artistView:
  take: "Prologue and Melba were two different pieces of software, and only one of them had to earn the payroll. The game that was supposed to fund an Earth-scale renderer ran on Unreal 5, in a world with almost nothing handmade in it, which is a cheap world to build and a very hard one to sell."
  works:
    - "Terrain: in the Preface footage the horizon curves and the elevation reads as real survey data rather than noise, which is the part of planet-scale rendering most demos fake."
    - "Weather: Prologue's storms do the dressing a props department would normally do, pushing grass and dropping visibility so an empty forest reads as a place with intent."
  misses:
    - "Environment art: reviewers and footage both describe terrain, trees and weather and almost no landmarks, so there is nothing to navigate by and every kilometre reads like the last one."
    - "Pipeline: a generator this good needs an art team layering handmade work on top of it, and a 25-person studio splitting itself between an engine and a survival game was never going to staff that."
draft: true
---

A Dutch court declared PlayerUnknown Productions bankrupt on **18 August
2026**. The industry found out on 5 December.

That gap is not a typo. The filing went through the Amsterdam district court in
mid-August, sat in the public register for most of autumn, and surfaced last
weekend when 80 Level and GamesBeat went looking at the paperwork behind a
studio that had gone quiet. Brendan Greene's Amsterdam outfit — roughly 25
full-time staff, per the reporting — had been gone for nearly four months
before anyone wrote it down.

Some figures in the coverage I would not lean on yet. One outlet gives a
€10.6 million loss, another puts the larger platform at about 30 per cent
complete, and I have seen neither corroborated. The bankruptcy date and the
trustee's asset list are solid across sources. Treat the rest as the first
draft of the story.

## Two codebases, one payroll

Greene announced the plan in December 2024: three releases, each a step up in
scale. **Prologue: Go Wayback!** first, a lo-fi survival game with procedural
weather. Then **Preface: Undiscovered World**, a free tech demo of an
Earth-scale planet. Then **Artemis**, the thing it was all for — a persistent
world at real planetary scale with thousands of players in it.

Here is the part that matters for anyone who has costed a pipeline. Prologue
was built on **Unreal Engine 5**. Melba, the in-house world generator, ran
Preface. The product that had to pay wages and the technology those wages were
building were different software, developed in parallel, by one team of 25.

<figure>
  <button class="video-embed" data-video="v_CkGSUzBOE" data-title="Preface: Undiscovered World Trailer + Demo" type="button">
    <img src="/img/blog/playerunknown-bankrupt-melba-engine-for-sale/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from PLAYERUNKNOWN Productions' Preface: Undiscovered World trailer" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>The studio's own trailer for Preface: Undiscovered World, the free demo built to show Melba generating an Earth-scale planet. A promo cut rather than a technical breakdown, but the terrain is the studio's own footage.</figcaption>
</figure>

Running two engines at once is a tax you pay every day. Different build
systems, different asset formats, different debugging. An artist who learns
Prologue's setup learns nothing transferable to Melba. Every tool written for
one has to be written again for the other, or the second project does without.
Greene made that call for a defensible reason — Unreal got a shippable game out
of the door years before a bespoke engine could — and it still meant the studio
carried double the engineering surface on a single studio's revenue.

Prologue stopped development in June 2026. It went to full release on
17 June and became permanently free on Steam, with refunds offered to early
access buyers. The bankruptcy followed two months later.

## What is actually in the estate

The trustee is reportedly exploring a sale of the Melba software and source
code. No buyer has been confirmed.

I have watched this happen often enough to be pessimistic about it. Two months
ago [Stockholm's court put Liquid Swords' open-city game Samson on the
block](/blog/liquid-swords-bankrupt-samson-city/) the same way, with a bidding
deadline and about thirty unpaid staff, and the pattern is the same: the
in-progress technology is listed as an asset because an administrator has to
list something, not because anybody has established that it works outside the
building.

A planet-scale terrain generator is close to the worst possible thing to sell
this way. What a buyer gets is years of specialist graphics work — quadtree LOD
across a curved surface, floating-point precision that survives being ten
thousand kilometres from the origin, streaming that keeps up with a player
moving faster than any level designer intended — and the working knowledge of
all of it sits with maybe three or four people who are employed somewhere else
now. Buy the repository and you buy a build that compiled on one machine in
Amsterdam in August.

Rights are the other knot. Greene's name is on the company. Continuing Artemis
would mean a new entity, new funding, and the Melba rights bought back out of
his own bankruptcy, which is a negotiation with a trustee whose duty runs to
creditors rather than to the roadmap.

## The bet, and why it keeps getting made

An engine venture of this kind asks investors to fund infrastructure on the
promise of a product that arrives three products later. [Three separate teams
of ex-Epic people are running the same play right now with AI-native
engines](/blog/ai-native-engines-ex-epic-founders/), all pitching small teams
producing the output of fifteen. The pitch is good. The arithmetic underneath
it is brutal, because the demo that proves the technology is free by design —
Preface had to be free, nobody pays for a tech demo — and the thing that
charges money has to be built on top of someone else's finished engine while
you wait.

What I keep coming back to is Prologue's world. Terrain, trees, weather, and
almost nothing a human placed. That is the correct choice when procedural
generation is the whole thesis, and it is also what left players with no reason
to walk in one direction rather than another. Melba could draw a planet. The
studio never had the headcount to put anything on it worth finding.

The demo and the game are both still free on Steam. Download Preface while
that holds — whoever ends up owning the repository will not necessarily keep
the store pages up.
