---
title: "Vávra's solo AI RPG: 64 km² is the cheap part"
date: 2027-01-01
category: AI
excerpt: Daniel Vávra built a 64 km² open world alone in three weeks with Claude and Unreal. Terrain area was never the thing that made Kingdom Come take years.
cover: /img/blog/vavra-solo-ai-rpg-prototype/shot-01.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/kingdom-come-deliverance-2-daniel-vavra-ai-open-world-rpg
  - outlet: Dexerto
    url: https://www.dexerto.com/gaming/kingdom-come-director-is-making-an-ai-slop-rpg-all-by-himself-in-three-weeks-3439945
artistView:
  take: "A 64 square kilometre landscape is the part of an open world that one person has been able to build alone since roughly 2015, and Unreal's own tooling is why. The interesting claim in Vávra's thread is not the area, it is that a director who does not write engine code got an AI to do the tools-programming underneath it."
  works:
    - "Pipeline: using a model as a tools programmer rather than an asset generator is the version of this that survives contact with production, and it is the half nobody screenshots."
    - "Assets: he says the objects are bought, not generated, which means the shots read well because human environment artists authored the rocks and the trees and shipped them to a marketplace."
  misses:
    - "Roadmap order: monumental buildings first and NPCs later puts the cheap work in front of the expensive work. Schedules, pathing, interiors and barks are where the years actually go."
    - "Density: area without interiors is a heightfield with a skybox. Nobody has seen a building you can walk into yet."
draft: true
---

Daniel Vávra posted screenshots of a new open world on 27 December 2026, and by
the 28th he was quoting a number: 64 square kilometres. Built alone. Roughly
three weeks of work, in Unreal, with Claude doing a good deal of the labour
inside the editor. "Now I am the studio," he wrote. He also called the result
"the sloppiest AI slop", which is the kind of joke you make when you know what
is coming.

What came was the argument you would expect. Half the replies were excited and
half wrote it off as slop, and both halves fixed on the same figure, because the
figure is the thing that sounds impossible.

It is not the impossible part.

## The landscape was never the expensive bit

<figure>
  <img src="/img/blog/vavra-solo-ai-rpg-prototype/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Warhorse Studios, via the official Kingdom Come: Deliverance II Steam page</figcaption>
</figure>

Take 64 km² on its own. That is a heightfield, a handful of layer blends, a
foliage scatter and World Partition streaming the cells in and out. Unreal has
shipped that toolset for years, precisely so that one person can rough in an
enormous space without a team. Hobby projects have been doing exactly this since
the middle of the last decade, and the reason nobody wrote articles about them
is that a big empty terrain has never been hard. Landscape area is the cheapest
number in open-world production. It scales with a slider.

Here is the awkward supporting evidence. Ask how large Kingdom Come:
Deliverance II is and the press estimates run from about 11.5 km² to about
32 km², and Warhorse never published an official figure at all. A game that many
people spent years on, and the industry cannot agree on its area to within a
factor of three. That is how little the measurement carries. What Warhorse was
actually buying with those years was Kuttenberg: interiors you walk into, a
population with beds and jobs and routes between them, collision that holds up
when a horse is involved at speed, and a frame budget that survives all of it on
a console.

None of that comes out of a slider.

## What the AI is probably doing

The detail worth holding onto is that the objects are bought. Reports say part
of the set dressing came from marketplace assets made by human artists rather
than being generated — so the screenshots look like a game because environment
artists, paid at some point by someone, modelled and textured the rocks and the
trees and the fences. The model assembled them.

Assembling bought assets into a convincing landscape is a real skill. It is also
a different claim from the one the headlines are making.

And the genuinely new capability here is quieter. A director who has spent his
career describing what he wants to engineers can now get a model to write the
editor utility that scatters buildings along a spline, or the Blueprint that
wires a door, without waiting for a programmer's sprint. That is a shift, and it
is the unglamorous half — tools, glue, the thousand small scripts an environment
team normally queues up for. It does not photograph well, so it is not what
anyone posted.

This blog has argued the same thing from the other end before, when Epic
suggested a world like GTA 6's could be decomposed into generative steps: [a
world is not a list of the things in
it](/blog/epic-ai-gta-6-claim-decomposable/). The relationships are the content.
A tavern matters because someone sleeps there and someone else has a reason to
walk in.

## The test he has set himself

Vávra said buildings next, then "some NPCs". Read that ordering carefully,
because it is the experiment's whole result. Monumental architecture is the easy
half — kitbash, place, light, move on. NPCs are the expensive half: schedules,
navmesh, interaction volumes, dialogue, animation sets, the barks, the save
system that has to remember all of it. Warhorse's reputation rests on that layer
specifically, and Vávra knows better than anyone what it cost to build.

So the honest framing is not whether he made 64 km² in three weeks. He did.
Plenty of people could. The question is what the same method produces when it
reaches the part that took his old studio a decade to get good at, and he will
answer it himself within a few months, in public, which is more than most of this
year's AI pipeline claims managed.

For the comparison that makes the labour visible, there is [a twelve-person
studio building an open world while refusing generative AI
entirely](/blog/join-us-wolf-haus-12-person-no-generative-ai/). Twelve people.
Not because twelve is the right number, but because that is what it takes to get
past the terrain.

One more thing, flagged because it is not confirmed: the reporting says Vávra
stepped down from Warhorse in February, and none of the coverage I can reach
carries a primary statement from him beyond the X posts it quotes. There is no
release, no publisher and no date attached to any of this. It is a prototype a
man is building over Christmas, and it would be reported as nothing at all if his
name were different.
