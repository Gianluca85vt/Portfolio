---
title: The Long Dark 2 shows 20 minutes of one fire
date: 2026-12-18
category: Games
excerpt: Hinterland's first Blackfrost footage spends twenty minutes on one campfire. For a small studio holding 36 square kilometres, that is a sharp choice.
cover: /img/blog/blackfrost-long-dark-2-fire-system-reveal/shot-01.jpg
sources:
  - outlet: Rock Paper Shotgun
    url: https://www.rockpapershotgun.com/the-long-dark-2s-new-fire-system-is-a-cut-above-most-survival-games-and-i-already-adore-it-even-though-its-going-to-get-me-killed
  - outlet: PC Gamer
    url: https://www.pcgamer.com/games/survival-crafting/hinterland-just-released-the-first-gameplay-footage-of-the-long-dark-2-and-building-a-fire-looks-so-complicated-that-im-definitely-going-to-freeze-to-death/
artistView:
  take: "Opening a sequel reveal with twenty minutes of one campfire is a confident read of what this series actually sells. It is also the most efficient footage a small studio can produce, because a fire in a dark forest lights itself and hides everything outside the clearing."
  works:
    - "Art direction: the original's flat, hand-painted shading is what makes 36 square kilometres of conifer affordable, because there is no texture noise for the eye to catch a repeated tree on."
    - "Systems design: staging a fire through tinder, kindling and fuel gives the player a state they can diagnose instead of a progress bar, which is the harder choice and the better one."
  misses:
    - "World reveal: the Columbia Basin got a name and a number rather than a tour, so there is still nothing public to judge the 36 square kilometres on."
    - "Scope signalling: twenty minutes about one mechanic says nothing about how many hours the early access build will hold, which is the first question any Long Dark player will ask."
draft: true
---

Hinterland premiered its first real look at Blackfrost: The Long Dark 2 on the
studio's own YouTube channel on Wednesday 16 December 2026, at 2pm Pacific. It
runs a little over twenty minutes. Almost all of it is one person building one
fire.

That is the reveal. A safehouse system turns up briefly, and the first region
gets a name and a number — the Columbia Basin, 36 square kilometres of forest
and abandoned buildings, sitting on the frontier of the game's world, per
[Rock Paper Shotgun's account](https://www.rockpapershotgun.com/the-long-dark-2s-new-fire-system-is-a-cut-above-most-survival-games-and-i-already-adore-it-even-though-its-going-to-get-me-killed)
of the video. The rest is tinder, kindling, wind and wet wood.

I have not watched the twenty minutes myself. What follows is read off the
coverage and off Hinterland's own premiere announcement on Steam, so take the
shot-by-shot detail from the people who sat through it.

## A campfire is the cheapest beautiful shot in games

<figure>
  <img src="/img/blog/blackfrost-long-dark-2-fire-system-reveal/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Hinterland Studio, via the official BLACKFROST: The Long Dark 2 Steam page</figcaption>
</figure>

A fire in a dark boreal forest is the most efficient thing an environment team
can put on screen. One light source. Hard falloff. Everything past about four
metres goes black, so nothing past about four metres has to be finished. A
particle system and a point light buy you colour contrast, moving light,
volumetric haze and a focal point the eye cannot leave, and the budget never
leaves the clearing.

Every artist who has ever had to make a vertical slice look good at two weeks'
notice knows this trick. The fire is genuinely what this series is about, and a
studio that opens on its own subject rather than on a sizzle montage is being
straight with people. The economics are still worth naming, because they are why
the footage looks as good as it does.

## The fire is a state machine, and the flame has to say so

The hard production problem in what they showed is legibility.

If a fire runs through stages — tinder catching, kindling taking, fuel
sustaining — and degrades under wind and damp wood and the wrong fuel, the
player has to read which state they are in from across a clearing, at night,
while a cold meter drains. That reading should come from the flame. Size and
colour do part of it. The behaviour does the rest: how the flame moves, the
ratio of smoke to flame, whether it gutters or stands up straight.

A fire thirty seconds from failing and a fire good for the next hour look
nearly identical in a screenshot. In motion they must not. Most survival games
give up and draw a bar. From what the coverage describes, Hinterland is trying
to do it with the fire, which means the VFX and the audio are carrying design
information rather than decoration — and that is a much tighter brief for
whoever is authoring those flame shaders.

## Where 36 square kilometres actually costs money

The trees are not the expensive part. Boreal forest is the most forgiving biome
in games, because real boreal forest is repetitive — the same three conifers and
the same understorey for kilometres at a stretch. A scatter system running off a
handful of hero assets covers enormous ground before anyone clocks the
duplicates, and the original's flat, hand-painted shading helps again: strip out
the texture detail and you strip out the thing that makes a repeated asset
obvious. The blog has been round this before, on the other side of the problem,
with [a procedural generator that builds a city from sliders](/blog/downtown-generator-procedural-city-blender/).

The abandoned buildings are where the number gets expensive. Every interior is
its own lighting setup, its own collision pass, its own prop set, and its own
answer to the question of why a player should walk in and what they find when
they do. Exteriors scale with a scatter brush. Interiors scale with people.

Which is the thing to watch here. Hinterland is not a large studio, and 36
square kilometres is only the first region — RPS has it as the frontier of the
world rather than the whole of it. Teams that size do ship open worlds: the
dozen people at Wolf Haus are
[building one while refusing generative tooling entirely](/blog/join-us-wolf-haus-12-person-no-generative-ai/).
It is just that the way they do it is by being ruthless about which parts of the
map earn hand-authoring, and a reveal about fire tells you nothing about where
those lines were drawn.

The original spent three years in early access before its 1.0 in 2017, and kept
getting episodes for years after. Blackfrost goes into early access first as
well, in 2027; RPS says 2027 flatly, PC Games in Germany describes a late-2027
window, and I could not confirm a date on the Steam listing itself. Treat the
window as open.
