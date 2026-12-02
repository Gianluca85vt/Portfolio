---
title: "DromEd: the editor Thief fans petitioned for"
date: 2026-12-02
category: Games
excerpt: Looking Glass built DromEd on the Dark Engine, then shipped it with Thief Gold in 1999 after fans asked. Hundreds of missions have come out of it since.
cover: /img/blog/dromed-thief-level-editor-fan-petition/shot-01.jpg
sources:
  - outlet: Game Developer
    url: https://www.gamedeveloper.com/programming/behind-dromed-and-shocked-the-tools-that-made-thief-and-system-shock
  - outlet: TechRaptor
    url: https://techraptor.net/gaming/features/20-years-of-thief-ii-fan-missions
artistView:
  take: "An editor built on top of the shipping runtime is the single biggest quality-of-life decision a tools team can make, and Looking Glass made it in 1997 with a fraction of the headcount a modern tools group gets. What the studio then did with that editor — hand it to the people who asked for it — is why Thief has a mission list and Ultima Underworld does not."
  works:
    - "Tooling: building the editor on the engine means a designer judges light and sound in the same code the player runs, which is what in-editor play is still being sold as in 2026."
    - "Level design: Thief's spaces read as acoustic volumes before they read as geometry, and that only happens when the tool makes a designer think about sound while the walls are going up."
  misses:
    - "Pipeline: the editor build on the Thief II retail discs was already out of date when it shipped, so maintenance landed on volunteers who had no access to the source."
draft: true
---

Game Developer's Classic Tools Retrospective got to DromEd yesterday, 1 December
2026, with Marc LeBlanc going back over the editor Looking Glass built for the
Dark Engine and ShockEd, the version that came out the other side of System
Shock 2. The series has already done TEd and the Deus Ex toolchain. DromEd
belongs in that company for a reason that has nothing to do with nostalgia: the
tool is still in use.

The engine ran three games — Thief: The Dark Project in 1998, System Shock 2 in
1999, Thief II: The Metal Age in 2000 — and the studio was gone by the middle of
that last year. Twenty-six years later people are still building levels in its
editor. That is a strange afterlife.

## The editor ran the game

<figure>
  <img src="/img/blog/dromed-thief-level-editor-fan-petition/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Thief Gold, Looking Glass Studios, via the official Steam page</figcaption>
</figure>

DromEd sits on the Dark Engine rather than beside it. That sounds like an
implementation note and it is the whole reason the Thief levels feel the way
they do.

Think about what Thief asks a level designer to control. The light gem on
Garrett's HUD reads the lighting at his feet, so a pool of shadow is not
decoration, it is a traversal route with a value attached. Guards hear what you
walk on, which makes a floor material a difficulty setting. Stone is loud. Neither of those
things can be judged from a wireframe or a flat-shaded viewport. You have to
stand in the lit space, in the engine, with the engine's own falloff, and look
at the number the player will see.

I have opened enough in-house editors to know how rare that was in 1997 and how
rare it still is in places. The usual arrangement is a modelling tool that
exports, a bake that takes an hour, and a designer who finds out at the end of
the day that the corridor they spent it on is four shades too bright. Collapsing
the editor and the runtime into one executable removes that whole loop. Unreal
charges nothing for Play In Editor now and it is the first thing anybody
demonstrates about it.

Who typed which part of DromEd I cannot tell you. Chris Norden, in Game Developer's earlier entry on the
Deus Ex toolchain, remembered working on the Dark Engine alongside LeBlanc and
Doug Church, which is about as far as the public record goes on authorship.

## Then they gave it away

Fans asked for the editor after the first game, and Looking Glass released it —
it went out with Thief Gold in 1999, and later versions followed. The System
Shock 2 build picked up the ShockEd name.

The part that interests me is what shipping a tool actually costs. The DromEd 2
build sitting on the Thief II retail discs was not the current one. Community
archives went round for years with updated binaries and a note telling you to
patch the game to 1.18 before you started, because the editor and the engine
version had to agree. Nobody at Looking Glass was going to fix that after May
2000. No patch was coming.

So the tool survived on volunteers reverse-engineering their own
incompatibilities. That pattern has not changed. Every studio that ships mod
tools and then moves the team off them creates the same situation, and the only
variable is whether the community is big enough to carry it. Nightdive's
remaster work is the other route to the same place: [three new missions built on
a 1998 engine](/blog/thief-remastered-tarnished-mirror-dark-engine/) required
somebody with the source and a payroll.

## Seven hundred missions, or a thousand

Counts disagree, and the disagreement is worth printing rather than averaging.
One tally has upward of 700 fan missions across Thief and Thief II. Fanlore puts
it above a thousand for the original trilogy. A PC Gamer feature from a few
years back said almost a thousand. TechRaptor's twenty-year retrospective on
Thief II missions is the best read of the lot on what those authors were
attempting.

Whichever number you take, the shape is the same: an unsupported editor for a
dead studio's engine produced more levels than the games it was built for, by an
order of magnitude. That is the case for shipping tools. ShockEd's output is far smaller — a handful of missions —
which tells you something about how much harder System Shock 2's systems were to
author than a mansion with guards in it.

## The copy that surfaced

In 2009 a complete copy of the Dark Engine turned up online, and reportedly a
second one later. That is not how anyone wants their source code preserved, and
it is the only reason some of it exists outside a defunct company's dead file
server. I wrote last week about [work that only reached the public through a
leak](/blog/orca-leak-ea-star-wars-asset-chain/) and the argument holds here
too, minus the anger, because at least Looking Glass's tools had already been
handed to the people who wanted them.

What I could not confirm: LeBlanc's own account of who built what, which I have
not read in full, and the exact fan mission totals, which no two sources agree
on. The dates, the three shipped games and
the Thief Gold release of the editor are solid.
