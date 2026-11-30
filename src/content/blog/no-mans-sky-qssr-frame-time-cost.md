---
title: "No Man's Sky gets QSSR: 1.8ms off the budget"
date: 2026-11-30
category: Tech
excerpt: Sony's QSSR upscaler reaches No Man's Sky within weeks. Digital Foundry measured the bill — 1.5 to 1.8ms a frame at 1440p, around 4.4ms at 4K.
cover: /img/blog/no-mans-sky-qssr-frame-time-cost/shot-01.jpg
sources:
  - outlet: VGC
    url: https://www.videogameschronicle.com/news/6-more-games-receive-ps5-performance-updates-via-qssr-including-arc-raiders-and-control-resonant/
  - outlet: Eurogamer
    url: https://www.eurogamer.net/no-mans-sky-qssr-ps5-upscaling-hello-games
  - outlet: TechRadar
    url: https://techradar.com/gaming/sony-has-revealed-its-new-qssr-upscaling-tech-for-the-base-ps5-with-tech-analysts-confirming-an-exceptional-quality-boost-for-marvels-wolverine-while-ghost-of-yotei-saw-less-dramatic-improvements
  - outlet: Wccftech
    url: https://wccftech.com/sony-playstation-5-qssr-drop-in-pssr-replacement-retrofits-easy/
artistView:
  take: "QSSR is a reconstruction pass billed in milliseconds on a console that has no spare silicon to hide it in, which makes it the first PS5 image-quality feature an art team has to argue about in a budget meeting rather than tick on. The wins Digital Foundry describes are real and they are not evenly distributed: it rescues games that were already starved of pixels and barely moves games that were not."
  works:
    - "Reconstruction: lifting a 864p source to a clean 1440p is the single cheapest way left to buy back detail on five-year-old hardware, because nothing in the renderer has to change to get it."
    - "Pipeline: Sony describing it as a drop-in swap for a PSSR path means the integration cost lands on engineering, not on the artists who would otherwise be asked to cut something."
  misses:
    - "Performance: around 4.4ms at 4K output, per Digital Foundry's Wolverine testing, is a quarter of a 60fps frame spent on pixels that were never rendered."
    - "Consistency: Ghost of Yotei's performance mode reportedly came out almost level with its stock FSR 3 path, so a studio cannot promise the upgrade in advance of testing it."
draft: true
---

Upscaling is never free, and on a base PS5 you can now see the invoice. Digital
Foundry spent around six hours with Sony's new QSSR and put a stopwatch on it in
Marvel's Wolverine: taking an 864p internal image up to a 1440p output ran
roughly **1.5 to 1.8ms slower** than Insomniac's existing upscaler. Push the
same game's fidelity mode to a 4K output and the figure went to about 4.4ms.

A 60fps frame is 16.67ms long. The 1440p case spends a tenth of it on
reconstruction. The 4K case spends a quarter.

Hello Games is next in the queue. Sony listed No Man's Sky among six more PS5
games getting QSSR — alongside Spider-Man 2, Control Resonant, The Finals, Arc
Raiders and Hell Let Loose: Vietnam — with Sean Murray saying it renders the
universe in sharper, cleaner detail while still delivering the best possible
framerate. On 28 November a Hello Games developer went further and called the
difference "night and day", per Eurogamer. The patch has not shipped as I write
this on 30 November 2026; Sony's own listing said "in the next few weeks".

## What Sony built, and what it did not get

<figure>
  <img src="/img/blog/no-mans-sky-qssr-frame-time-cost/shot-02.jpg" loading="lazy" width="1440" height="810" alt="" />
  <figcaption>Hello Games, via the official No Man's Sky Steam page</figcaption>
</figure>

QSSR arrived at the start of October 2026 for the standard PS5, first in Marvel's
Wolverine and Ghost of Yotei. It is the smaller sibling of PSSR, the upscaler
that shipped with the PS5 Pro.

The split matters because of what is missing from the box. The Pro has dedicated
machine-learning silicon; PSSR runs its network there, which is a large part of
why the Pro could afford it at all. A base PS5 has no such unit. Whatever QSSR's
network is doing, it is doing it on the same compute units that are already
rasterising your geometry, shading it and resolving your post stack. That is
where the milliseconds come from, and it is why they show up as a frame-time
delta instead of quietly disappearing into idle hardware.

Coverage has been loose about calling it AI upscaling, PSSR lite and a spectral
reconstruction filter more or less interchangeably, and Sony has published no
architecture detail to settle it. Treat the label as unconfirmed. The frame-time
numbers are measurements and they are the part worth reasoning from.

## Why 1440p keeps coming up

Reconstruction cost scales with the pixels you are producing, not the pixels you
started from. Going from 864p to 1440p is 2.8x the pixel count; going to 4K is
six times the source. The measured cost roughly tripled between the two, which
tracks.

Digital Foundry's reading of the numbers is that 1440p is the natural target for
this technique on a standard PS5. Sony has published no such specification. It
also happens to be the resolution the biggest game on the
console already settled on: [PS5 and PS5 Pro both render GTA 6 at native
1440p](/blog/gta-6-30fps-ps5-pro-same-1440p/), with the Pro's extra GPU spent
elsewhere. A 1440p-shaped console is a 1440p-shaped upscaler market.

The other finding is the one that will not make headlines. Ghost of Yotei's
uncapped performance mode with VRR came out running almost identically to its
stock FSR 3 implementation. Wolverine gained a lot; Yotei gained close to
nothing. The games that benefit are the ones that were already rendering at an
internal resolution low enough to look soft, and a game that was not starved of
pixels has nothing to buy back.

## The 1.8ms has to come from somewhere

This is the part that lands on an art team rather than a graphics programmer.

A frame budget is a zero-sum sheet. Spend 1.8ms reconstructing and that is 1.8ms
not spent on another shadow cascade, a denser particle pass, a second bounce,
more draw calls. Insomniac's own numbers are the sharpest illustration available,
because that studio had already fought this fight once —
[ray tracing at 60fps as the default mode on a base PS5](/blog/marvels-wolverine-ray-tracing-60fps-base-ps5/)
was a budget assembled millisecond by millisecond. Adding a reconstruction pass
to a sheet like that is a conversation, not a toggle.

Which is why the trade only works when the image gain is large. At 864p source
it plainly is. At 4K output, 4.4ms for pixels nobody rendered is a hard sell on
a machine with this CPU.

## No Man's Sky is close to the ideal candidate

Procedural terrain, alien foliage with a lot of thin geometry, and a sky full of
individually visible stars. High-frequency detail of exactly the kind temporal
reconstruction either rescues or ruins, with nothing hand-authored to hide
behind. If a Hello Games developer is calling it night and day, the before
picture was probably softer than the studio wanted to admit.

Hello Games has also done the hard version of this work already. When the Pro
launched in 2024 a developer there described PS5 Pro support as four to five
months of his time spread over a year, though that covered the whole Pro build
rather than the upscaler alone. Sony's pitch for QSSR is the opposite end of
that: a drop-in replacement for an existing PSSR path, needing days of tuning.
One outlet has that claim so far, and it is Sony describing its own SDK, so hold
it loosely. If it survives contact with six studios at once, it explains the
shape of the rollout better than anything else — a platform feature arriving in
batches, retrofitted into shipped games by small teams, five years into a
console's life.

What I want from the patch notes is the mode breakdown. Performance mode only, or
fidelity too, and at what internal resolution. That one line will say whether
Hello Games bought the image quality with frame time or found it lying around.
