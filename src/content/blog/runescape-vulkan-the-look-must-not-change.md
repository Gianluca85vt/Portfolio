---
title: "RuneScape on Vulkan: the look must not change"
date: 2026-12-08
category: 3D
excerpt: Jagex is replacing an OpenGL path that stopped getting new spec in 2017. The hard part is fixing the stutter while Gielinor looks exactly as it did.
cover: /img/blog/runescape-vulkan-the-look-must-not-change/shot-01.jpg
sources:
  - outlet: 80.lv
    url: https://80.lv/articles/how-jagex-is-updating-runescape-without-losing-its-old-school-charm/
  - outlet: MMORPG.com
    url: https://www.mmorpg.com/news/runescapes-pc-beta-for-vulkan-engine-upgrade-is-open-and-jagex-shares-more-on-what-an-upgrade-makes-possible-2000138902
  - outlet: Khronos Group
    url: https://www.khronos.org/news/archives/runescape-ships-vulkan-open-beta
artistView:
  take: "A renderer swap on a live MMO is the least glamorous work in graphics and one of the hardest to get signed off, because the brief is that nobody should be able to tell. Jagex has twenty-five years of assets authored against one backend's quirks, and the Vulkan build has to reproduce those quirks, including the wrong-looking ones."
  works:
    - "Pipeline: shipping it as an opt-in Graphics Mode with OpenGL still in the box is the right call — the old path stays the reference image you diff against, instead of a build you have to go and recover."
    - "Performance: attacking stutter rather than average frame rate is the honest target. In a city full of other players the frame you notice is the slow one, not the mean."
  misses:
    - "Lighting: the path-traced indirect lighting Jagex is dangling is the part that will visibly change Gielinor, and the roadmap talks about capability long before it talks about art direction."
    - "Platform: Android next and Apple through a translation layer means three graphics paths to QA against a 2001 art style. Someone is going to own that matrix for years."
draft: true
---

Somewhere in RuneScape's startup options there is now a dropdown called
Graphics Mode, and if you switch it from OpenGL to Vulkan the launcher goes
and fetches a different client. That is the whole user-facing surface of
several years of engine work. Jagex opened the beta on Windows on
**7 September 2026**, opt-in, with the old renderer left exactly where it was.

I have a lot of time for this kind of release. It is the sort of thing that
gets no trailer.

## What OpenGL was doing to the frame times

<figure>
  <img src="/img/blog/runescape-vulkan-the-look-must-not-change/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Jagex, via the official RuneScape Steam page</figcaption>
</figure>

Jagex's own explanation, in the TekTalk post that trailed the beta, is
blunter than most studios manage: the stuttering players have complained
about for years comes down to OpenGL's threading model not being up to the
job. That is a specific complaint, not a vague one. OpenGL hands you a single
context that owns the GPU, and work submitted from other threads has to queue
up behind whatever that context is doing. A world that streams in geometry,
textures and other players' equipment while you run through it will hitch at exactly the
moments you notice. Every time.

The other half of the argument is that the spec stopped moving. OpenGL 4.6
landed in 2017 and nothing has been added since. Vulkan 1.0 shipped in
February 2016 and has been where Khronos puts new hardware features ever
since. RuneScape's current client — NXT, the C++ one that replaced the Java
client around a decade ago — was born onto a backend that was already at the
end of its life.

So the pitch is lower CPU overhead, real multi-threaded submission, and faster
loading and streaming. Nothing about pixels.

## The constraint that makes it an art problem

Here is where it stops being a graphics-programming story and becomes one
about the art department.

A renderer swap on a running game is a parity exercise. Twenty-five years of
assets were authored by people looking at an OpenGL frame, and a lot of what
they authored is a reaction to how that frame came out. A texture made a shade
darker because the old blend looked washed. A particle that reads correctly
only because of a sorting order nobody wrote down. An alpha-tested fence that
has been fine for a decade and turns into a shimmering mess the moment
something changes about how it is sampled. None of that is in a design doc. It is in the files, and the only way to find it is for someone to stand in
the same spot in both clients and look. By eye. For months.

Which is the real cost of this work and the reason it takes years. The fun part
is making Vulkan draw Gielinor. The long part is making it draw Gielinor
*wrong* in all the same ways.

Leaving OpenGL in as a fallback is the detail I would defend hardest. Jagex has
said it stays for devices that cannot run Vulkan, and that Vulkan only becomes
the default once the major issues are gone. Keeping the old path alive also
keeps a reference renderer alive. You can put the two side by side. Studios
that delete the old backend on the day the new one boots end up arguing from
memory about what a scene used to look like.

## Then they want to change the look anyway

The same TekTalk makes a promise that sits awkwardly next to all of that:
Vulkan gives the engine access to the hardware ray and path tracing on modern
GPUs, which Jagex says will let it make major improvements to RuneScape's
indirect lighting.

Indirect lighting is the single biggest lever on how a place feels. Put real bounce into Gielinor and the baked, flat,
slightly stagey light that *is* the memory people have of that world goes away.
Varrock's streets have looked a particular way for a very long time, and some of that look is the absence of global illumination. Fix the light and
you lose it.

This is the tension the 80.lv interview published this morning circles, with
lead game designer Kyle Robson talking about why the team kept Tutorial Island
and what it costs to update the visuals of a world this old. Preserving the
charm and fitting a modern lighting model are jobs that pull against each
other, and the part of the roadmap I would want to read is the one about art
direction, not capability. That part has not been written in public yet.

## Two companies' worth of engine work at once

Worth holding both Jagex projects in view. In October the studio announced
RuneScape 4 at RuneFest, built on Unreal — and as I wrote when that landed,
[the engine move had already happened with Dragonwilds, and the persistent
world on that stack is the untested
part](/blog/runescape-4-unreal-engine-mmo/). So the same company is paying for
a new renderer on a 2001 game and a new MMO on someone else's engine in the
same financial year. The Vulkan work is what keeps the old one shippable on hardware and driver
stacks that stopped caring about OpenGL a while ago. That is the unglamorous
half of the bill.

The platform plan is Android next, then Apple hardware through a
Vulkan-to-Metal translation layer. Three paths, one art style. Anyone who has watched a Vulkan-only mobile
build come together will recognise what that costs: when Blender's Android
port went up, [Vulkan was required, arm64 only, and the dependency set arrived
short a denoiser](/blog/blender-android-port-bcon26/). Mobile Vulkan is not
desktop Vulkan with a smaller screen. Extension support is patchy per vendor,
and the moment you are translating to Metal on top of that you own a third set
of behaviours.

## Where it stands

Confirmed: the Vulkan beta is live on Windows, opt-in through Graphics Mode in
the startup options or the beta branch on Steam; OpenGL remains the default and
the fallback; the stated goals are CPU overhead, threading and streaming;
Android is next and Apple platforms come via translation.

Not confirmed: when Vulkan becomes the default, what the measured stutter
improvement is in numbers, and anything at all about what path-traced indirect
lighting will do to the art.

---

*Beta date, opt-in path, platform plans and Jagex's reasoning from its own
TekTalk posts and the coverage above. The interview detail is 80.lv's,
published 8 December 2026. OpenGL 4.6 (2017) and Vulkan 1.0 (February 2016)
are Khronos release dates. Jagex has not published before-and-after frame-time
figures, so the performance claims here are the studio's own.*
