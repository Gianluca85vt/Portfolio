---
title: "Basement To The Sky: what xQc's AI clone left out"
date: 2026-12-26
category: AI
excerpt: A streamer rebuilt a solo dev's rocket game on air in twenty minutes. The demo he copied has a part system, a paint table and a programmable rocket computer.
cover: /img/blog/xqc-ai-clone-basement-to-the-sky/shot-01.jpg
sources:
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/tech-industry/artificial-intelligence/streamer-clones-unreleased-indie-game-with-claude-in-20-minutes-spurring-backlash-what-if-i-stole-this-guys-game-dev-fears-more-ai-copycats-will-follow
  - outlet: GamesRadar
    url: https://www.gamesradar.com/games/after-cloning-a-game-live-on-stream-xqc-tells-the-indie-dev-he-plagiarized-that-his-ai-generated-version-is-better-so-you-have-to-lock-in/
artistView:
  take: "A rocket builder lives or dies on its part schema — meshes with attach points that line up, masses that make the physics behave, icons that read at thumbnail size. The demo's own patch notes describe that half of the work, and it is the half a prompt does not touch."
  works:
    - "Systems design: a Rocket Computer that lets the player script parachute and fin behaviour turns a sandbox into an authoring tool, which is where this genre keeps people past the first hour."
    - "Scope control: adjustable body dimensions and a paint table buy variety out of one set of meshes, which is the right trade when the art department is one person."
  misses:
    - "Demo strategy: a playable demo is the only marketing a solo developer has, and the same build is now the most legible spec sheet a copyist could ask for, six months before release."
draft: true
---

On 21 December, live on Kick, Félix Lengyel opened the Steam page of a game he
had enjoyed and asked his chat whether he should steal it. Chat said do it. Some
fifteen to twenty minutes of prompting later — Tom's Hardware puts the session
at about twenty, other accounts at fifteen — he had a bottle rocket going up out
of a basement.

The game he was looking at is **Basement To The Sky**, by a solo developer who
goes by Orange3000K, published by Pretty Soon and dated Q2 2027 on Steam. Its
free demo has been up since the spring, on Steam and on itch.io. You build
rockets out of household junk, light them, and try to get them high. Lengyel
said at the time that he would feel terrible about it and that he had no plans
to release what he made, and he has since said he was testing a new model. The
developer posted about it the next day, having emailed asking for credit and
heard nothing back.

## The cheap half of a builder game

<figure>
  <img src="/img/blog/xqc-ai-clone-basement-to-the-sky/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Orange3000K / Pretty Soon, via the official Steam page</figcaption>
</figure>

What a session like that produces is a flight toy, and a flight toy is the part
of a rocket game an engine mostly hands you. You need a mass, a thrust value
over time, some approximation of drag, a collider, and a camera that keeps the
thing in frame while it climbs. The solver is already in the box. Any engine
from the last fifteen years will give you a rigidbody that goes up when you push
it, and the prompting work is wiring, not invention. A designer with a clear
head gets to the same place in an afternoon, which is why studios build these as
greyboxes before anyone commits to the idea.

The expensive half is the parts.

Every component in a builder game is a mesh with an attach socket that has to
meet its neighbour's socket without a visible seam, a pivot that stays put when
the piece is rotated, a mass the physics can live with, a collider simple enough
to not cost a frame when forty of them are bolted together, a build-menu icon
that reads at a hundred pixels, and a silhouette distinct enough that a player
can tell a nose cone from a nozzle at a glance. One part is an afternoon.
A credible parts bin is dozens of afternoons, and then the whole set has to be
rebalanced every time the flight model moves a decimal place.

Look at what the demo's 0.1.1 update actually shipped: adjustable rocket body
dimensions, a paint table, and a Rocket Computer that lets the player program
how the parachute and the fins behave. That last one is a small scripting
environment handed to the player. It is also a direct answer to the problem the
genre has — a sandbox with no authoring runs out after the fourth launch — and
nothing about it falls out of a description of the game. You get it by watching
people play your demo and noticing what they wish they could do.

This is the same optimism Epic's COO was selling at industrial scale when he
called a GTA-sized world [decomposable into tasks agents could
ship](/blog/epic-ai-gta-6-claim-decomposable/), leaving people to test whether
it was fun. A parts bin is not a list either. It is a set of objects that have
to agree with each other, and the agreement is the work.

## The demo as a spec sheet

The developer's stated worry is not the clone that exists. Lengyel says that one
stays shelved. The worry is the next person, who has fewer scruples and a
storefront account, and who now knows that twenty minutes of prompting gets
something close enough to a build page to screenshot.

That is a nasty position for a solo developer, because the demo is the whole
marketing plan. No publicist, no preview tour, no booth. You put a playable
slice up and hope a few thousand people try it and wishlist the thing. The same
slice is a complete, legible description of your mechanics, free to download,
sitting there for the six months until Q2 2027.

Storefronts have started to notice the shape of this from the other end.
Nintendo's eShop rules from January target games showing [substantial asset
repetition](/blog/nintendo-eshop-rules-asset-reuse-january/), which is aimed at
the volume end of the market rather than at copies specifically, and which runs
straight into the fact that modular art is repetition by design. Nobody has
written the rule that catches a game assembled from somebody else's published
design in an afternoon. The mechanics themselves have never been
copyrightable — that is settled, and it is why the genre has forty Kerbal
descendants already. What has changed is the cost of making one.

Lengyel's own answer to the complaint, per GamesRadar, was that his version was
better and the developer needed to lock in. The developer's answer was that the
architecture of his game was built by hand and that he does not work this way.
Both of those are true statements about different things, which is roughly where
this argument always ends up.

The demo is still up. So is the Steam page, and the release window on it still
says Q2 2027.

---

*Stream date, the developer's response and Lengyel's reply as reported by Tom's
Hardware and GamesRadar on 25 December 2026. Release window, publisher and demo
contents from the game's own Steam listing and its 0.1.1 demo announcement. The
length of the prompting session varies between accounts and no build of the
clone has been published, so its fidelity rests on what was shown on stream.*
