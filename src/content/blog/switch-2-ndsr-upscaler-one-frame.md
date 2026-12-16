---
title: "Switch 2 NDSR upscaler: one frame, no motion data"
date: 2026-12-10
category: Tech
excerpt: A dataminer found Nintendo's own upscaler running in ten Switch 2 games. It gets a single frame and no motion vectors, and that choice shapes the art.
cover: /img/blog/switch-2-ndsr-upscaler-one-frame/shot-01.jpg
sources:
  - outlet: Eurogamer
    url: https://www.eurogamer.net/nintendo-switch-2-ndsr-tech-revealed-games-list
  - outlet: TweakTown
    url: https://www.tweaktown.com/news/115191/nintendos-own-upscaler-for-switch-2-called-ndsr-is-already-out/index.html
  - outlet: Tom's Hardware
    url: https://www.tomshardware.com/video-games/nintendo/nintendo-switch-2-supports-two-different-types-of-nvidia-dlss-a-second-light-version-for-upscaling-beyond-1080p-along-with-the-standard-pc-like-cnn-model
artistView:
  take: "Nintendo's first-party art has always been built from big silhouettes, flat-ish colour and restrained surface noise, and a single-frame upscaler is a comfortable fit for exactly that kind of image. The launch pixel-counting says the result holds up in Mario Kart World and Donkey Kong Bananza. It also says Cyberpunk 2077 could never have shipped this way."
  works:
    - "Art direction: large readable shapes and low-frequency surfaces give a spatial upscaler almost nothing to crawl on, which is why Bananza survives being enlarged from one frame of information."
    - "Performance: running the network on the tensor cores keeps the upscale off the shader units, so the cost lands on silicon that a first-party game using no DLSS would otherwise leave idle."
  misses:
    - "Rendering: with no history buffer there is no free temporal anti-aliasing, and SMAA in front of the network is a thin answer to thin geometry. Railings, wires and distant foliage are where captured footage still shimmers."
    - "Pipeline: Nintendo has published nothing about NDSR, so a third-party team sizing up a Switch 2 port picks between two DLSS variants with no idea what first-party is actually doing."
draft: true
---

Monday's find is the kind only a dataminer goes looking for. OatmealDome, who
has been pulling Nintendo binaries apart for years, reported on **8 December
2026** that Switch 2 games have been running an upscaler nobody outside the
company had a name for. He calls it NDSR. Nintendo has said nothing about it,
before the find or since.

What he describes is short enough to fit in a paragraph. NDSR takes one frame.
It runs SMAA over that frame, then hands it to a small neural network which
enlarges it by whatever multiplier the game asked for, and the network executes
on the Switch 2's tensor cores. No motion vectors. No history buffer. No
jittered projection. By his reading it sits in ten games he could get at, among
them Mario Kart World, Donkey Kong Bananza, Splatoon Raiders and the Ocarina of
Time remake. One early write-up counted six titles rather than ten, and the gap
is most likely just which games he had on hand.

Worth saying plainly before any of what follows: this is read off shipped code.
The word "neural" is his inference from what the shaders are doing, not a label
Nintendo has ever applied, and nobody has reproduced his dump publicly yet. If
it turns out to be a hand-tuned filter with a convolution in it rather than a
trained network, most of the argument below survives intact, because the
single frame is what reshapes the pipeline, whatever maths does the enlarging.

<figure>
  <button class="video-embed" data-video="9uQ5CMfFc7c" data-title="Nintendo Switch 2 - DF Hardware Review - A Satisfying Upgrade... But Display Issues Are Problematic" type="button">
    <img src="/img/blog/switch-2-ndsr-upscaler-one-frame/video-thumb.jpg" loading="lazy" width="1440" height="810" alt="Still from Digital Foundry's Switch 2 hardware review" />
    <span class="play" aria-hidden="true"></span>
  </button>
  <figcaption>Digital Foundry's hardware review of the Switch 2, which did the original pixel counting on the launch line-up — including games now thought to be using NDSR. It predates the find and does not mention it.</figcaption>
</figure>

## The hardware was never what stopped them

In October I wrote about AMD taking FSR 4.1 to
[Xbox Series consoles that have no matrix hardware to run it on](/blog/fsr-4-1-xbox-series-no-ai-cores/),
where the inference has to eat the same shader units doing your rendering.
Switch 2 is the mirror of that machine. It has tensor cores sitting right there,
it is the only mainstream console with Nvidia silicon inside, and it ships with
Nvidia's upscaler already licensed and integrated.

Digital Foundry established a while back that the console carries two DLSS
variants: a PC-style CNN model, and a lighter one aimed at output above 1080p.
Both are in use. Cyberpunk 2077 and Street Fighter 6 take the heavier model;
Hogwarts Legacy uses the light one to land at 1440p. Every one of those is a
port.

Nintendo's own studios took neither.

## What a temporal upscaler charges the art department

DLSS is cheap at the moment of resolve and expensive everywhere behind it. To
feed a temporal upscaler properly, a renderer has to be honest about motion for
every single thing on screen:

- skinned characters, vertex-animated foliage, anything moved in a shader
- scrolling UVs and panners, which move pixels without moving geometry
- particles and billboards, which usually write nothing at all
- alpha-tested surfaces, where depth and coverage disagree by design
- the projection jitter itself, plus a resolve that knows which history to throw away

Any of that lying to the motion buffer ghosts. And ghosting is not a subtle
failure. It is a smear behind a moving leaf that shows up in the first
side-by-side a reviewer records, and tracking down which effect caused it is a
long afternoon with a debug view and a list of suspects.

A single-frame upscaler asks for none of it. Hand it a frame, get a bigger
frame, and every effect in the game behaves identically whether the upscale is
on or off. For a company that ships handheld and docked modes of the same build
and expects both to look like a Nintendo game, that predictability is worth
real money.

The bill comes due in anti-aliasing. No accumulated history means no free TAA,
so thin high-frequency detail crawls as the camera moves, which is exactly why
SMAA is bolted on in front — doing what it can within one frame, which is not
very much on a wire or a railing.

## The art was already built for it

Look at which games are on the list. Mario Kart World and Donkey Kong Bananza
are made of large clean silhouettes, broad colour, and surfaces that do not
carry much normal-map noise. There is very little high-frequency detail in those
frames for a spatial upscaler to chew on, so it does not chew on much. The
upscaler and the art direction agree with each other, and I suspect that
agreement was designed rather than discovered — Nintendo has been drawing like
this since long before it had tensor cores to feed.

Cyberpunk 2077 cannot do that. Wet asphalt, neon with moving speculars,
chain-link, dense foliage: an image made almost entirely of the frequencies a
one-frame upscaler ruins. That game needs history, which is why it has the
heavier DLSS model on the same box.

The Ocarina of Time remake is the one on the list I keep turning over. We
[called it gorgeous and safe at 9.5](/blog/ocarina-of-time-remake-review/) when
nine verdicts landed in November, and part of that gorgeousness was how clean the
image read on a television. Some of that cleanliness, it now appears, is
Nintendo's own upscaler doing the last step — on a rebuild whose assets were
authored to look right after exactly that step. Which is a more deliberate piece
of pipeline work than "remake looks nice" gave anyone credit for.

## The patent everybody read backwards

OatmealDome points at US patent 12,182,966. When it surfaced, that document was
widely taken as evidence the Switch 2 would lean on DLSS, and the reading went
largely unchallenged. Against NDSR it looks like it was describing this instead.

I have no sympathy to offer there, having read patents the same optimistic way
myself. A filing tells you what a company thought about, in language written to
be broad. It does not tell you which of the things it thought about shipped.

What I would like next is dull and specific: whether NDSR is exposed in the
public Switch 2 SDK, or whether it is a first-party tool. A third-party studio
choosing an upscaler for a Switch 2 port is making a decision that reaches back
into how its particles and its foliage get authored, and right now it is making
that decision without knowing the option Nintendo picked for itself.
