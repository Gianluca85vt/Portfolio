---
title: "Thick as Thieves open source: engine not included"
date: 2027-01-01
category: Games
excerpt: OtherSide put Thick as Thieves on GitHub under MIT. Building it needs Epic's UE 5.5.4 source, the studio's own engine patches and a separate content download.
cover: /img/blog/thick-as-thieves-open-source-unreal/shot-01.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/thick-as-thieves-open-source-warren-spector-otherside
  - outlet: OtherSide Entertainment (Steam news)
    url: https://store.steampowered.com/news/app/3341000/view/617719704881989621
  - outlet: GitHub
    url: https://github.com/othersideentertainment/thick-as-thieves
artistView:
  take: "OtherSide gave away everything it was legally able to give away, which is more than most studios manage when a project dies quietly. What it could not hand over is the part that makes the game look like itself."
  works:
    - "Pipeline: a shipped UE5 project with its mission scripting and gear systems intact is a better teaching object than most tutorials, and this one is licensed for reuse rather than just for reading."
    - "Licensing: MIT on the code and CC BY 4.0 on the studio's own assets sits at the permissive end of this, so a fork can ship rather than merely exist."
  misses:
    - "Content: the repository holds code and not levels, and an immersive sim's design lives in its maps - nav volumes, audio occlusion, AI perception tuned room by room - rather than in its classes."
    - "Assets: pulling third-party material out of an Unreal project breaks references downstream, so whoever forks this spends the first weeks clearing material and redirector errors before building anything."
draft: true
---

Somewhere in the last week of December 2026, OtherSide Entertainment pushed
`thick-as-thieves` to GitHub and stopped working on the game. The code is MIT
licensed. The studio's own art and audio are Creative Commons Attribution 4.0.
The trademark is not included, so you can build the thing, you just cannot call
it what it is called.

Then you read the build instructions and the scale of it arrives.

## What you need before the project will open

<figure>
  <img src="/img/blog/thick-as-thieves-open-source-unreal/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>OtherSide Entertainment / Megabit Publishing, via the official Steam page</figcaption>
</figure>

The repository is code. Not the game — the code. Content ships separately,
through the releases page, and the reports on how big that download is do not
agree with each other: one puts it above 250GB of development assets, another
at a 27.5GB archive. Those are different objects. The first sounds like an
uncooked project with source textures and full-resolution meshes; the second
sounds like something already cooked down. Nobody outside the studio has said
which, and neither figure comes from the announcement itself, so treat both as
unconfirmed until someone clones it and posts a directory listing.

Past that, the engine. Thick as Thieves runs on Unreal Engine 5.5.4, and
OtherSide modified it. Epic does not let anybody redistribute engine source in a
public repo, so what you get is the studio's diff against Epic's tree, not the
tree. To apply it you need a GitHub account linked to an Epic account, access to
the UE source, Visual Studio 2022, and — depending on what got swapped out —
your own Wwise licence, because audio middleware is licensed per company and per
project and a fork inherits nothing.

That modified-engine detail is the one that decides whether a community fork
survives its second year. A patched engine is a permanent tax: every time Epic
ships 5.6, 5.7, 5.8, somebody has to carry OtherSide's changes forward by hand
and work out which of them are still needed. Fan projects die of exactly this,
long after the enthusiasm runs out.

## The game it came from

Thick as Thieves launched on Steam on 20 May 2026 at five dollars, which was
honest pricing for what it was: an introductory campaign, sixteen missions
across two replayable maps, six pieces of gear to unlock, about four hours by the
developer's own estimate, playable alone or with one other thief. The plan was
to grow it. In July 2026 OtherSide said there would be no more content, after
losing a large part of its staff.

A few write-ups this week are calling the game cancelled. It shipped. It stopped
being developed seven months ago, which is a different thing and a more common
one, and the Steam build stays up and playable in single-player and co-op. What
ends now is official support. The studio says it will keep an FAQ for the usual
technical problems and nothing beyond that.

Warren Spector founded OtherSide and is its studio director, and his name is on
every headline about this. He also [retired from game development in August
2026](/blog/warren-spector-retirement-immersive-sim-environments/), after 44
years, so read "Warren Spector's Thick as Thieves" as a lineage rather than a
byline on the code drop.

## Why the content split matters more than the licence

Here is the part that should interest anyone who builds levels for a living.

An immersive sim is not really expressed in its C++. The classes give you a
guard with perception, a lockpick that takes time, a noise that propagates. What
makes a Looking Glass-shaped level work is everything placed around those
classes: where the nav mesh narrows so a patrol has to commit, which surfaces
carry which footstep material, how the audio occlusion volumes are cut so a
player can hear a conversation through a wall but not locate it, the lighting
that says *this way* without a waypoint. That work lives in the map. It is
authored by hand, in the editor, by people who iterate on it for months.

So a repository of code with the content hanging off a separate download is a
generous thing and a lopsided one. The systems are reusable. The design is
sitting in a 250GB — or 27.5GB — zip that nobody has audited in public yet.

And the third-party strip makes it worse before it makes it better. Removing
licensed material from an Unreal project does not leave neat holes. It leaves
broken references: materials that lost their textures, Blueprints pointing at
classes that are gone, redirectors resolving to nothing, meshes that open grey.
Whoever picks this up will spend their first fortnight in the Output Log rather
than in a level. OtherSide had no legal room to do otherwise; the licences on
that material were never the studio's to give. Still, that cleanup is the real
cost of entry, and it is nowhere in the coverage.

## The good version of this has happened before

Looking Glass shipped [DromEd with Thief Gold in 1999 because fans asked for
it](/blog/dromed-thief-level-editor-fan-petition/), and hundreds of fan missions
came out of that decision, some of them better than the campaign. That is the
outcome OtherSide is reaching for, and the precedent is encouraging.

The difference is the shape of the gift. DromEd was a tool with a working engine
and a working game behind it, handed to people whose only barrier was learning
it. This is a codebase that requires an Epic account, an engine checkout, a
compiler toolchain, a possible audio licence and a quarter-terabyte download
before anyone sees a first-person view. The people who can clear that bar are
already professionals. The teenager who made a Thief mission in their bedroom in
2001 is not getting in this way.

Which does not make it worthless. A fork with six competent engineers could do a
great deal with sixteen missions' worth of working stealth systems, and the MIT
licence means they could sell the result. It does mean the community this serves
is small, technical, and has to want it badly enough to spend a month on setup.

Somebody should mirror that content archive while it is still there. Studios
close, release pages go with them, and the code on GitHub is the half that was
never the problem.
