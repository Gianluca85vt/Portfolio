---
title: "Galactic Racer: 75 in-house, 1,100 in the credits"
date: 2026-12-29
category: Games
excerpt: Fuse Games kept its core team near 75 and shipped a Star Wars racer with roughly 1,100 credited roles. Three tiers of outside help, and Unreal drew the seams.
cover: /img/blog/galactic-racer-distributed-development-credits/shot-01.jpg
sources:
  - outlet: Game Developer
    url: https://www.gamedeveloper.com/production/fuse-games-ceo-breaks-down-codev-framework-for-star-wars-galactic-racer
  - outlet: GamesIndustry.biz
    url: https://www.gamesindustry.biz/fuse-games-head-matt-webster-on-how-star-wars-galactic-racer-was-made-using-distributed-development-best-of-2026
  - outlet: Aftermath
    url: https://aftermath.site/star-wars-galactic-racer-developers-75-fuse/
artistView:
  take: "Distributed development is a pipeline architecture before it is a staffing plan. What decides whether it works is whether somebody wrote the standards down early enough that a stranger's asset arrives usable, and that document is the least glamorous thing a technical artist ever makes."
  works:
    - "Asset standards: a rock kit built by people you have never met only lands if the grid, the texel density and the material library were agreed before the first brief went out. Shipping on time with this many partners implies that groundwork existed in year one."
    - "Vehicle handling: the system reviewers single out as the best thing in the game is the one that never left the building. Tuning is conversational and iterative, and it does not survive being specified in a document and mailed away."
  misses:
    - "Onboarding: every partner has to learn the project before they are worth anything, and on a three-year production that ramp is paid again with each new contract. The early partners end up subsidised by whoever arrives late and inherits a working standard."
    - "Set variety: outsourcing scales asset production and changes nothing upstream of it. A run-based campaign that sends you to the same handful of planets dozens of times is a track-count decision made in year one, and no number of partner studios reaches back that far."
draft: true
---

Sit through the credits on Star Wars: Galactic Racer and you will be there a
while. Somebody did, and counted. Aftermath put the number of professional
roles listed at roughly 1,100, against a studio that the coverage of the game
has spent all year describing as a core team of about 75.

Both numbers are real. The space between them is the production model, and
Matt Webster has spent most of 2026 explaining it on the record — GamesIndustry.biz
put its interview with him back up on 28 December as one of its features of the
year. For once there is a studio head willing to say out loud how the work was
actually divided, with examples, which makes it worth reading properly rather
than reading as a headcount scandal.

## Three kinds of outside

<figure>
  <img src="/img/blog/galactic-racer-distributed-development-credits/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Fuse Games / Secret Mode, via the official Steam page</figcaption>
</figure>

Fuse calls it distributed development, and the structure sorts partners by how
far they sit from the core team.

Furthest out is **outsourcing** in the ordinary sense: specific assets built to
a brief. A vehicle, a rock kit, a set of decals. The brief goes out, the asset
comes back, somebody in-house checks it against the standard and puts it in the
build.

In the middle sits external development — a whole self-contained feature handed
to another studio. Webster's example is Galactic Racer's photo mode, built
elsewhere and, in his telling, slotted in because the game is an Unreal
project.

Closest in are the co-development partners, who behave like an extension of the
team: in the stand-ups, in the Slack, working the same board. What separates that
tier is information. A co-dev partner sits inside the conversation where
decisions get made; an outsourcer is downstream of it.

Coverage differs a little on the ordering and on the 75 itself — some reports
describe it as a ceiling held through most of production, others as a peak. I
would not build an argument on the exact figure. The shape is what is
interesting.

## Why photo mode and not a track

The question a technical artist asks about any of this is simple. What can you
cut off the game and hand to strangers?

Photo mode is close to the perfect answer. It reaches into the camera, the
renderer and whatever is currently in the scene, and it gives nothing back that
the rest of the game relies on. No other system queries it. Nothing waits on
it. Ship it late, ship it broken, ship it not at all — the game underneath is
unchanged. A feature with that shape can be specified in a document, built four
thousand miles away over three months, and integrated in an afternoon.

Now try the same with a race track. A track is handling tuning, collision,
lighting, LOD budgets, the AI racing line, the streaming plan, and an art pass
that has to agree with five other planets about what rock looks like in this
galaxy. Every one of those touches something owned by somebody else. You cannot
write that brief, because half of it is decisions nobody has made yet.

So the tiers are a map of how coupled the work is. Loose things go out. Things
wired into everything else stay home. That is why the model reads as sensible
rather than as a cost exercise.

The engine is doing quiet work in all of this. Unreal gives a partner a
vocabulary — plugin boundaries, asset conventions, a Blueprint interface, a
budget in milliseconds — so the thing that arrives is content to be dropped in
rather than a patch to be merged. The hard part of distributed development has
always been integration, and a shared engine is how you stop paying for it
twice.

## The bill

None of which is free, and the cost lands in a place that does not show up on
an org chart.

Every asset that comes back from an outsourcer needs a senior pair of eyes
in-house: silhouette, scale, material response, does it read at speed, does it
sit next to the thing shipped last month. At 1,100 credited roles the inbound
volume is enormous, and the people qualified to review it are the same small
group doing the work that could not be sent out. That review layer is where
distributed productions quietly fail. It is also, I suspect, part of why
reviewers kept reporting that the canyons blur together at full throttle — a
complaint that sits right on the seam between art direction and asset volume.

What travels well across a dozen partners is a number. Fuse had one, and
[held a 60fps floor on every machine the game ships on](/blog/galactic-racer-60fps-physics-tick-rate/),
including Series S, with the vehicle physics tick pinned to 60 as well. A
target like that can be written into a brief and checked on delivery by someone
who has never met the art director. "Make it feel like Star Wars" cannot.

And the structure buys something real that single-studio production does not.
Compare it with Capcom handing each episode of its animated anthology to a
different house, where
[nine studios each pay the character setup cost from scratch](/blog/resident-evil-fragments-nine-studios-nine-pipelines/).
There, nothing carries forward between segments. Here, one core team owns the
spine and the partners hang work off it, so the expensive decisions get made
once. Same instinct about distributing labour, opposite answer about where the
centre sits.

## About those 1,100 names

The credits argument deserves its own line, because Aftermath's point stands
and the pipeline reading does not dissolve it.

Seventy-five is a true statement about who Fuse employs. It is also the number
that gets repeated when a debut studio ships a well-reviewed game, and it
collects admiration on behalf of a thousand people who are not in the sentence.
Everyone in the outer tiers did real work — the rock kit, the decals, the mode
you use to take the screenshot — and the shorthand erases them from the story
of how it got made.

That is worth being precise about, because it is the artists in those tiers who
are hired per project and who need the line on the CV more than anyone at the
centre does. The game is good. Reviewers made it the best-received Star Wars
game in over two decades. It took about 1,100 people, arranged in rings, and
75 of them had the studio's name on their contract.
